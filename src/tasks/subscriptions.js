const { Payment } = require("mercadopago");
const { buySubscriptionService } = require("../services/buy");

const subscriptions = async () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const lastHourToday = new Date(today);
  lastHourToday.setHours(23, 59, 59);
  const payments = await Payment.findAll({
    where: {
      next_dated_payment: {
        [Op.between]: [today, lastHourToday],
      },
    },
  });

  await Promise.all(
    payments.map(async (payment) => {
      const body = {
        user_id: payment.user_id,
        status: "REQUESTED",
        type: "subscription",
        points_required: 0,
        amount: payment.amount,
        date: new Date(),
      };
      await buySubscriptionService(body);
    })
  );
};

module.exports = { subscriptions };
