const Plans = require("../models/plans");
const createPreference = require("./specifics/gateways/mercadoPago");
const plansIdService = async (id) => {
  return await Plans.findOne({
    where: {
      id: id,
    },
  });
};

const plansService = async (query) => {
  //await createPreference("Plano Basico Mensal", 39.99, 1)
  if (!query.recommendation) {
    query.discounted_percentage = 0;
  }
  return await Plans.findAll({
    where: query,
  });
};

module.exports = {
  plansService,
  plansIdService,
};
