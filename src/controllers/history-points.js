const {
    historyPointsService,

  } = require("../services/history-points");
  const createLogs = require("../services/specifics/createLogs");
  
  const historyPointsController = async (req, res) => {
    try {
      if (!req.params?.userId) {
        return res.status(400).json({
          message: "userId não encontrado",
        });
      }
      const { userId } = req.params;
      const history = await historyPointsService(userId);
      res.status(200).json({
        message: "Historico encontrado",
        history,
      });
    } catch (error) {
      await createLogs("historyPointsController", error);
  
      res.status(400).json({ message: error.message });
    }
  };
  
  module.exports = {
    historyPointsController,
  };
  