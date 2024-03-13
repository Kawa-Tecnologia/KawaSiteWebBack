const Order = require("../models/orders");
// Rotas para usuários
const ordersService = async (userId) => {
  return await Order.findAll({
    where: {
      user_id: userId,
    },
  });
};

const ordersIdService = async (id) => {
  return await Order.findOne({
    where: {
      id: id,
    },
  });
};

const ordersCreateService = async (body) => {
  await Order.create(body);
  return "ok";
};

const ordersUpdateService = async (id, body) => {
  return await Order.update(body, {
    where: {
      id: id,
    },
  });
};

module.exports = {
  ordersService,
  ordersIdService,
  ordersCreateService,
  ordersUpdateService,
};
