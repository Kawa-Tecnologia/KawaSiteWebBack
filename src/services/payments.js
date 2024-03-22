const Payment = require("../models/payments");
const Recommendations = require("../models/recommendations");
const {
  subscriptionsCreateService,
  subscriptionsService,
} = require("./subscriptions");
const paymentsService = async (userId, queryString) => {
  let query;
  if (queryString) {
    query = {
      where: {
        user_id: userId,
        ...queryString,
      },
    };
  } else {
    query = {
      where: {
        user_id: userId,
      },
    };
  }

  return await Payment.findAll(query);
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

  if (body.type === "subscription") {
    const subscriptions = await subscriptionsService(body.user_id);
    if (!subscriptions) {
      const bodySubscription = {
        status: "WAITING",
        user_id: body.user_id,
        order_id: body.order_id,
        external_id: 0,
      };
      await subscriptionsCreateService(bodySubscription);
    }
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
