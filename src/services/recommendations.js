const Recommendations = require("../models/recommendations");

const recommendationsService = async (userId) => {
  return await Recommendations.findAll({
    where: {
      user_id: userId,
    },
  });
};

const recommendationsIdService = async (email) => {
  return await Recommendations.findOne({
    where: {
      recommendation: email,
    },
  });
};

const recommendationsCreateService = async (body) => {
  await Recommendations.create(body);
  return "ok";
};

const recommendationsUpdateService = async (id, body) => {
  return await Recommendations.update(body, {
    where: {
      id: id,
    },
  });
};

module.exports = {
  recommendationsService,
  recommendationsIdService,
  recommendationsCreateService,
  recommendationsUpdateService,
};
