const Points = require("../models/points");

const historyPointsService = async (userId) => {
  return await Points.findAll({
    where: {
      user_id: userId,
    },
  });
};

module.exports = {
  historyPointsService,
};
