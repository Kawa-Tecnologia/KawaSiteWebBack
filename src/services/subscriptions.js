const Subscriptions = require("../models/subscriptions");
const {
  updateSubscriptions,
  getSubscriptions,
} = require("./specifics/gateways/mercadoPago");
const subscriptionsService = async (userId, queryString) => {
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

  return await Subscriptions.findOne(query);
};

const subscriptionsIdService = async (id) => {
  return await Subscriptions.findOne({
    where: {
      id: id,
    },
  });
};

const subscriptionsCreateService = async (body) => {
  return await Subscriptions.create(body);
};

const subscriptionsUpdateService = async (id, body) => {
  const status = body.status === "ACTIVE" ? "authorized" : body.status.toLowerCase();
  if (body.external_id) {
    await updateSubscriptions(body.external_id, status);
  } else {
    const id = await getSubscriptions(null, body.email);
    if (id) {
      await updateSubscriptions(id, status);
    }
  }
  return await Subscriptions.update(body, {
    where: {
      id: id,
    },
  });
};

const subscriptionsDeleteService = async (id) => {
  if (body.external_id) {
    await updateSubscriptions(body.external_id, "cancelled");
  } else {
    const id = await getSubscriptions(null, body.email);
    await updateSubscriptions(id, "cancelled");
  }
  return await Subscriptions.update(
    {
      status: "CANCELED",
    },
    {
      where: {
        id: id,
      },
    }
  );
};
module.exports = {
  subscriptionsService,
  subscriptionsIdService,
  subscriptionsCreateService,
  subscriptionsUpdateService,
  subscriptionsDeleteService,
};
