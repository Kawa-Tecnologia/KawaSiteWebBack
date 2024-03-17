const Payment = require("../models/payments");
const Recommendations = require("../models/recommendations");
const paymentsService = async (userId) => {
  return await Payment.findAll({
    where: {
      user_id: userId,
    },
  });
};

const paymentsIdService = async (id) => {
  return await Payment.findOne({
    where: {
      id: id,
    },
  });
};

const paymentsCreateService = async (body) => {
  const recommendation = await Recommendations.findOne({
    user_id: body.user_id,
    status: "REQUESTED",
  });
  if (recommendation) {
    await Recommendations.update(
      { status: "APPROVED" },
      {
        where: {
          id: recommendation.id,
        },
      }
    );
  }
  return await Payment.create(body);
};

const paymentsUpdateService = async (id, body) => {
  return await Payment.update(body, {
    where: {
      id: id,
    },
  });
};

module.exports = {
  paymentsService,
  paymentsIdService,
  paymentsCreateService,
  paymentsUpdateService,
};
