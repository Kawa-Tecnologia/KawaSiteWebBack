const {
  requestDevsCreateService,
  requestDevsUpdateService,
} = require("../services/request-devs");
const createLogs = require("../services/specifics/createLogs");

const requestDevsCreateController = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({
        message: "Body não encontrado",
      });
    }
    const body = req.body;
    const ip = req.ip || req.connection?.remoteAddress;
    await requestDevsCreateService(body, ip);
    res.status(201).json({
      message: "Solicitação criada com sucesso",
    });
  } catch (error) {
    console.error("POST /api/request-devs 400:", error.message, error);
    await createLogs("requestDevsCreateController", error);

    res.status(400).json({ message: error.message });
  }
};

const requestDevsUpdateController = async (req, res) => {
  try {
    if (!req.params?.id) {
      return res.status(400).json({
        message: "Id não encontrado",
      });
    }
    const { id } = req.params;
    const bodyUpdate = req.body;
    await requestDevsUpdateService(id, bodyUpdate);
    res.status(200).json({
      message: "Solicitação atualizada com sucesso",
    });
  } catch (error) {
    await createLogs("requestDevsUpdateController", error);

    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  requestDevsCreateController,
  requestDevsUpdateController,
};
