const { ordersCreateService } = require("./orders");
const { paymentsCreateService } = require("./payments");
const sendMail = require("./specifics/mail");
const path = require("path");
const fs = require("fs");
const { userCreateService } = require("./user");
const buyService = async (body) => {
  const order = await ordersCreateService(body);

  body.order_id = order.id;
  const payment = await paymentsCreateService(body);

  await order.update(
    { payment_id: payment.id },
    {
      where: {
        id: order.id,
      },
    }
  );

  const subject = `[Kawa Tecnologia] Solicitação de compra de pontos na plataforma: OrderID ${order.id}`;
  // gerar nfe
  const filePath = path.join(
    __dirname,
    "../assets/templates/payment-requested.html"
  );

  let html = fs.readFileSync(filePath, "utf8");

  await sendMail(process.env.ADMIN_EMAIL, subject, html);
};

const buySubscriptionService = async (body, ip) => {
  if (!body.user_id) {
    const user = await userCreateService(body, ip);
    body.user_id = user.id;
  }
  const order = await ordersCreateService(body);

  body.order_id = order.id;
  const payment = await paymentsCreateService(body);

  await order.update(
    { payment_id: payment.id },
    {
      where: {
        id: order.id,
      },
    }
  );

  const subject = `[Kawa Tecnologia] Solicitação de compra de assinatura Open to Work: OrderID ${order.id}`;
  // gerar nfe
  const filePath = path.join(
    __dirname,
    "../assets/templates/payment-requested.html"
  );

  let html = fs.readFileSync(filePath, "utf8");

  await sendMail(process.env.ADMIN_EMAIL, subject, html);
};
module.exports = {
  buyService,
  buySubscriptionService,
};
