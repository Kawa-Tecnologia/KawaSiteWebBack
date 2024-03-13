const RequestDevRecords = require("../models/requests_devs_records");
const Review = require("../models/reviews");
const reviewService = async (query) => {
  const whereClause = {};

  for (const key in query) {
    const valueInteger = parseInt(query[key]);
    whereClause[key] = valueInteger;
  }
  return await Review.findAll({
    where: whereClause,
  });
};

const reviewIdService = async (id) => {
  return await Review.findOne({
    where: {
      id: id,
    },
  });
};

const reviewCreateService = async (body) => {
  if (body.receive_user_id === 0) {
    const project = await RequestDevRecords.findOne({
      where: {
        request_dev_id: body.project_id,
      },
    });

    body.receive_user_id = project.user_id;
  }
  return await Review.create(body);
};

const reviewUpdateService = async (id, body) => {
  return await Review.update(body, {
    where: {
      id: id,
    },
  });
};

module.exports = {
  reviewService,
  reviewIdService,
  reviewCreateService,
  reviewUpdateService,
};
