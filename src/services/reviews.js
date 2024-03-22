const RequestDevRecords = require("../models/requests_devs_records");
const Review = require("../models/reviews");
const averageRating = require("./specifics/averageRating");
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
  if (!body.receive_user_id) {
    const project = await RequestDevRecords.findOne({
      where: {
        request_dev_id: body.project_id,
      },
    });
    if (!body.avaliation) {
      const numbers = [
        body.service,
        body.technical_knowledge,
        body.practicality,
        body.availability,
        body.term,
        body.resolution,
      ].filter((body) => body > 0);
      body.avaliation = averageRating(numbers);
    }
    body.receive_user_id = project.receive_user_id;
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
