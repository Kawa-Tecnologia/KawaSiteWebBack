const TrainingDevs = require("../models/training_devs");

const trainingDevService = async (query) => {
  return await TrainingDevs.findAll({ where: query });
};

const trainingDevCreateService = async (body) => {
  const training = await TrainingDevs.findOne({
    where: {
      url_video: body.url_video,
      user_id: body.user_id,
    },
  });
  if (!training) {
    await TrainingDevs.create(body);
  } else {
    await TrainingDevs.update(body, {
      where: {
        url_video: body.url_video,
        user_id: body.user_id,
      },
    });
  }
  return "ok";
};

const trainingDevDeleteService = async (id) => {
  await TrainingDevs.update(
    { active: false },
    {
      where: {
        id: id,
      },
    }
  );
  return "ok";
};

module.exports = {
  trainingDevService,
  trainingDevCreateService,
  trainingDevDeleteService,
};
