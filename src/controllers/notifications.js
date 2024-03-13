const {
    notificationIdService,
    notificationsPerUserService,
    notificationCreateService,
    notificationUpdateService,
    notificationDeleteService,
  } = require("../services/notifications");
  const notificationIdController = async (req, res) => {
    if (!req.params?.id) {
      return res.status(400).json({
        message: "Id não encontrado",
      });
    }
    const { id } = req.params;
    const notification = await notificationIdService(id);
    res.status(200).json({
      message: "Recebimento encontrado",
      notification,
    });
  };
  
  const notificationsPerUserController = async (req, res) => {
    try {
      if (!req.query) {
        res.status(400).json({
          message: "Query não encontrada",
        });
      }
      const notifications = await notificationsPerUserService(req.query);
      res.status(200).json({
        message: "Recebimento atualizado com sucesso",
        notifications,
      });
    } catch (error) {
      res.status(500).json({ error: "Internal server error", error });
    }
  };
  
  const notificationCreateController = async (req, res) => {
    if (!req.body) {
      res.status(400).json({
        message: "Body não encontrado",
      });
    }
    const body = req.body;
    await notificationCreateService(body);
    res.status(201).json({
      message: "Recebimento criado com sucesso",
    });
  };
  
  const notificationUpdateController = async (req, res) => {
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
    await notificationUpdateService(id, bodyUpdate);
    res.status(200).json({
      message: "Recebimento atualizado com sucesso",
    });
  };
  
  const notificationDeleteController = async (req, res) => {
    if (!req.params?.id) {
      return res.status(400).json({
        message: "Id não encontrado",
      });
    }
    const { id } = req.params;
    await notificationDeleteService(id);
    res.status(200).json({
      message: "Recebimento cancelado com sucesso",
    });
  };
  
  module.exports = {
    notificationIdController,
    notificationCreateController,
    notificationsPerUserController,
    notificationUpdateController,
    notificationDeleteController,
  };
  