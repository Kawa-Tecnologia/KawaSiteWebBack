const {
    subscriptionsService,
    subscriptionsIdService,
    subscriptionsCreateService,
    subscriptionsUpdateService,
    subscriptionsDeleteService
  } = require("../services/subscriptions");
  const createLogs = require("../services/specifics/createLogs");
  const subscriptionsController = async (req, res) => {
    try {
      if (!req.params?.user_id) {
        return res.status(400).json({
          message: "User não encontrado",
        });
      }
      const { user_id } = req.params;
      const subscriptions = await subscriptionsService(user_id, req.query);
      res.status(200).json({ message: "Assinaturas encontradas", subscriptions });
    } catch (error) {
      await createLogs("subscriptionsController", error);
  
      res.status(400).json({ message: error.message });
    }
  };
  
  const subscriptionsIdController = async (req, res) => {
    try {
      if (!req.params?.id) {
        return res.status(400).json({
          message: "Id não encontrado",
        });
      }
      const { id } = req.params;
      const subscription = await subscriptionsIdService(id);
      res.status(200).json({ message: "Assinatura encontrada", subscription });
    } catch (error) {
      await createLogs("subscriptionsIdController", error);
  
      res.status(400).json({ message: error.message });
    }
  };
  
  const subscriptionsCreateController = async (req, res) => {
    try {
      if (!req.body) {
        return res.status(400).json({
          message: "Body não encontrado",
        });
      }
      const body = req.body;
      await subscriptionsCreateService(body);
      res.status(200).json({ message: "Assinatura criada com sucesso" });
    } catch (error) {
      await createLogs("subscriptionsCreateController", error);
  
      res.status(400).json({ message: error.message });
    }
  };
  
  const subscriptionsUpdateController = async (req, res) => {
    try {
      if (!req.params?.id) {
        return res.status(400).json({
          message: "Id não encontrado",
        });
      }
      if (!req.body) {
        return res.status(400).json({
          message: "Body não encontrado",
        });
      }
      const { id } = req.params;
      const body = req.body;
      await subscriptionsUpdateService(id, body);
      res.status(200).json({ message: "Assinatura atualizada com sucesso" });
    } catch (error) {
      await createLogs("subscriptionsUpdateController", error);
  
      res.status(400).json({ message: error.message });
    }
  };
  
  const subscriptionsDeleteController = async (req, res) => {
    try {
      if (!req.params?.id) {
        return res.status(400).json({
          message: "Id não encontrado",
        });
      }
      await subscriptionsDeleteService(req.params?.id);
      res.status(200).json({ message: "Assinatura cancelada com sucesso" });
    } catch (error) {
      await createLogs("subscriptionsDeleteController", error);
  
      res.status(400).json({ message: error.message });
    }
  };

  module.exports = {
    subscriptionsController,
    subscriptionsIdController,
    subscriptionsCreateController,
    subscriptionsUpdateController,
    subscriptionsDeleteController
  };
  