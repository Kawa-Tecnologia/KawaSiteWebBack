const Order = require("../models/orders");
const Payments = require("../models/payments");
const Users = require("../models/users");
const Webhooks = require("../models/webhooks");
const sendMail = require("./specifics/mail");
const fs = require("fs");
const path = require("path");
const BlockedAccess = require("../models/blocked_access");
const { pointCreateService } = require("./specifics/points");
const { default: axios } = require("axios");
const sequelize = require("../databases/postgres");
const Points = require("../models/points");
const Recommendations = require("../models/recommendations");
const RequestDev = require("../models/requests_devs");
const { Op } = require("sequelize");
const Subscriptions = require("../models/subscriptions");
const { configureSocket } = require("../socketConfig");
const webhooksCreateService = async (body) => {
  await Webhooks.create({ jsonData: body });

  const { data } = await axios.get(
    `${process.env.MERCADO_PAGO_URL}/payments/${body.id}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.ACCESS_TOKEN_MP}`,
      },
    }
  );

  if (data.payer?.identification?.number) {
    const order = await Order.findOne({
      include: [
        {
          model: Users,
          where: {
            document_number: data.payer.identification.number,
          },
        },
      ],
      where: {
        status: "REQUESTED",
        amount: data.transaction_amount,
      },
    });
    if (!order) {
      throw new Error("Order not found");
    }
    if (data.status === "approved") {
      const paymentMethod = data.payment_method.type;
      const today = new Date();
      const nextDatedPayment = new Date(today);
      nextDatedPayment.setMonth(nextDatedPayment.getMonth() + 1);
      await Order.update(
        { status: "APPROVED" },
        {
          where: {
            id: order.id,
          },
        }
      );
      await Payments.update(
        {
          status: "APPROVED",
          confirmation_date: new Date(),
          method: paymentMethod,
          next_date_payment: nextDatedPayment,
        },
        {
          where: {
            order_id: order.id,
          },
        }
      );
      if (order.type === "subscription") {
        await Subscriptions.update(
          {
            status: "ACTIVE",
            last_payment: new Date(),
            next_date_payment: nextDatedPayment,
          },
          {
            where: {
              user_id: order.user_id,
            },
          }
        );
      }
      if (order.type === "points_acquired") {
        await Users.update(
          { points: sequelize.literal(`points + ${order.points_required}`) },
          {
            where: {
              id: order.user_id,
            },
          }
        );
        await Points.create({
          user_id: order.user_id,
          points_acquired: order.points_required,
          amount_paid: data.transaction_amount,
          status: "APPROVED",
          type: "CREDIT",
          process_id: order.id,
        });

        const recommendation = await Recommendations.findOne({
          recommendation: order.User.email,
        });
        if (recommendation) {
          await Recommendations.update(
            { status: "PAID" },
            { id: recommendation.id }
          );
        }
      }
      const subject = `[Kawa Tecnologia] Pagamento aprovado na plataforma: OrderID ${order.id}`;
      // gerar nfe
      const filePath = path.join(
        __dirname,
        "../assets/templates/payment-approved.html"
      );

      let html = fs.readFileSync(filePath, "utf8");

      await generateNF();
      await sendMail(process.env.ADMIN_EMAIL, subject, html);
      await sendMail(order.User.email, subject, html);
      const io = configureSocket();
      io.emit("points", {
        user_id: order.User.id,
        pontos_acquired: order.points_required,
      });
    } else if (data.status === "refunded" || data.status === "charged_back") {
      await Order.update(
        { status: "REFUNDED" },
        {
          where: {
            id: order.id,
          },
        }
      );
      await Payments.update(
        { status: "REFUNDED" },
        {
          where: {
            order_id: order.id,
          },
        }
      );
      const user = await Users.findOne({
        where: {
          id: order.user_id,
        },
      });

      if (user.points < order.points_required) {
        await Users.update(
          { active: false },
          {
            where: {
              id: order.user_id,
            },
          }
        );
        const today = new Date();
        today.setDate(today.getDate() + 30);
        await BlockedAccess.create({
          ip: user.ip_address,
          email: user.email,
          phone: user.phone,
          reason: DataTypes.STRING,
          blocked_at: new Date(today),
          document_number: user.document_number,
          type: "points",
          analysis: "blocked",
        });
      } else {
        await Users.update(
          {
            points: sequelize.literal(`points - ${order.points_required}`),
            active: false,
          },
          {
            where: {
              id: order.user_id,
            },
          }
        );
      }
      await pointCreateService(user.id, order.points_required, "DEBIT");

      const subject = `[Kawa Tecnologia] Pagamento aprovado na plataforma: OrderID ${order.id}`;
      // gerar nfe
      const filePath = path.join(
        __dirname,
        "../assets/templates/accomplished-service.html"
      );

      let html = fs.readFileSync(filePath, "utf8");

      await sendMail(process.env.PLATFORM_EMAIL, subject, html);
      io.emit("points", {
        user_id: order.User.id,
        pontos_acquired: -order.points_required,
      });
    }
  }
};

function analisyString(developerInput) {
  const regexNumber = /^[0-9]+$/;

  if (regexNumber.test(developerInput)) {
    return {
      where: {
        id: parseInt(developerInput),
      },
    };
  } else {
    const searchValue = "%" + developerInput + "%";

    return {
      where: {
        fullname: {
          [Op.iLike]: searchValue,
        },
      },
    };
  }
}

const webhooksRequestCreateService = async (body) => {
  const requestDevs = await RequestDev.findOne({
    where: {
      id: body.id,
    },
  });
  if (requestDevs) {
    const query = analisyString(body.developerInput);
    const user = await Users.findOne(query);
    if (user) {
      await RequestDev.update(
        {
          user_id_requested: user.id,
        },
        {
          where: {
            id: requestDevs.id,
          },
        }
      );
    }
  }
};

module.exports = {
  webhooksCreateService,
  webhooksRequestCreateService,
};
