const {
  requestDevsIdService,
  requestDevsPerParamsService,
  requestDevsCreateService,
  requestDevsUpdateService,
  requestDevsDeleteService,
} = require("../services/request-devs");
const createLogs = require("../services/specifics/createLogs");

const requestDevsIdController = async (req, res) => {
  try {
    if (!req.params?.id) {
      return res.status(400).json({
        message: "Id não encontrado",
      });
    }
    const { id } = req.params;
    const receipt = await requestDevsIdService(id);
    res.status(200).json({
      message: "Solicitação encontrada",
      receipt,
    });
  } catch (error) {
    await createLogs("requestDevsIdController", error);

    res.status(400).json({ message: error.message });
  }
};

const requestDevsPerParamsController = async (req, res) => {
  try {
    const requestDevs = await requestDevsPerParamsService();

    res.status(200).json({
      message: "Solicitação atualizada com sucesso",
      requestDevs: requestDevs,
    });
  } catch (error) {
    await createLogs("requestDevsPerParamsController", error);

    res.status(400).json({ message: error.message });
  }
};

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

const requestDevsDeleteController = async (req, res) => {
  try {
    if (!req.params?.id) {
      return res.status(400).json({
        message: "Id não encontrado",
      });
    }
    const { id } = req.params;
    await requestDevsDeleteService(id);
    res.status(200).json({
      message: "Solicitação cancelada com sucesso",
    });
  } catch (error) {
    await createLogs("requestDevsDeleteController", error);

    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  requestDevsIdController,
  requestDevsCreateController,
  requestDevsPerParamsController,
  requestDevsUpdateController,
  requestDevsDeleteController,
};
