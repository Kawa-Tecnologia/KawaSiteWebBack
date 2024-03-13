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
const webhooksCreateService = async (body) => {
  await Webhooks.create(body);

  const { data } = await axios.get(
    `${process.env.MERCADO_PAGO_URL}/payments/${body.id}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.ACCESS_TOKEN_MP}`,
      },
    }
  );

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
    await Order.update(
      { status: "APPROVED" },
      {
        where: {
          id: order.id,
        },
      }
    );
    await Payments.update(
      { status: "APPROVED" },
      {
        where: {
          order_id: order.id,
        },
      }
    );
    await Users.update(
      { points: sequelize.literal(`points + ${order.points_required}`) },
      {
        where: {
          id: order.user_id,
        },
      }
    );
    const subject = `[Kawa Tecnologia] Pagamento aprovado na plataforma: OrderID ${order.id}`;
    // gerar nfe
    const filePath = path.join(
      __dirname,
      "../assets/templates/acomplished-service.html"
    );

    let html = fs.readFileSync(filePath, "utf8");

    await sendMail(process.env.ADMIN_EMAIL, subject, html);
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
      "../assets/templates/acomplished-service.html"
    );

    let html = fs.readFileSync(filePath, "utf8");

    await sendMail(process.env.PLATFORM_EMAIL, subject, html);
  }
};

module.exports = {
  webhooksCreateService,
};
