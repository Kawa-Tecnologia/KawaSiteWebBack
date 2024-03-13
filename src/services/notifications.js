const Notifications = require("../models/notifications");

const notificationIdService = async (req, res) => {
  if (!req.params?.id) {
    return res.status(400).json({
      message: "Id não encontrado",
    });
  }
  const { id } = req.params;
  return await Notifications.findOne({ where: id });
};

const notificationsPerUserService = async (req, res) => {
  if (!req.query?.user_id) {
    res.status(400).json({
      message: "User não encontrada",
    });
  }
  const notifications = await Notifications.findAll({
    where: {
      user_id: req.query.user_id,
    },
  });
  return notifications;
};

const notificationCreateService = async (req, res) => {
  if (!req.body) {
    res.status(400).json({
      message: "Body não encontrado",
    });
  }
  const body = req.body;
  await Notifications.create(body);
  return "ok";
};

const notificationUpdateService = async (req, res) => {
  if (!req.params?.id) {
    return res.status(400).json({
      message: "Id não encontrado",
    });
  }
  if (!req.body) {
    res.status(400).json({
      message: "Body não encontrado",
    });
  }
  const { id } = req.params;
  const bodyUpdate = req.body;
  return await Notifications.update(bodyUpdate, {
    where: {
      id: id,
    },
  });
};

const notificationDeleteService = async (req, res) => {
  if (!req.params?.id) {
    return res.status(400).json({
      message: "Id não encontrado",
    });
  }
  const { id } = req.params;
  return await Notifications.update(
    { active: false },
    {
      where: {
        id: id,
      },
    }
  );
};

module.exports = {
  notificationIdService,
  notificationCreateService,
  notificationsPerUserService,
  notificationUpdateService,
  notificationDeleteService,
};
