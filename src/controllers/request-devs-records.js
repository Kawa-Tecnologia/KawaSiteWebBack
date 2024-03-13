const {
  requestDevsRecordsIdService,
  requestDevsRecordsPerParamsService,
  requestDevsRecordsCreateService,
  requestDevsRecordsUpdateService,
  requestDevsRecordsDeleteService,
} = require("../services/request-dev-records");
const createLogs = require("../services/specifics/createLogs");
const requestDevsRecordsIdController = async (req, res) => {
  try {
    if (!req.params?.id) {
      return res.status(400).json({
        message: "Id não encontrado",
      });
    }
    const { id } = req.params;
    const record = await requestDevsRecordsIdService(id);
    res.status(200).json({
      message: "Solicitação encontrada",
      record,
    });
  } catch (error) {
    await createLogs("requestDevsRecordsIdController", error);

    res.status(400).json({ message: error.message });
  }
};

const requestDevsRecordsPerParamsController = async (req, res) => {
  try {
    if (!req.query) {
      return res.status(400).json({
        message: "Query não encontrada",
      });
    }
    const query = req.query;
    const records = await requestDevsRecordsPerParamsService(query);

    res.status(200).json({
      message: "Solicitações encontradas",
      records,
    });
  } catch (error) {
    await createLogs("requestDevsRecordsPerParamsController", error);

    res.status(400).json({ message: error.message });
  }
};

const requestDevsRecordsCreateController = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({
        message: "Body não encontrado",
      });
    }
    const body = req.body;

    await requestDevsRecordsCreateService(body);
    res.status(201).json({
      message: "Solicitação criada com sucesso",
    });
  } catch (error) {
    await createLogs("requestDevsRecordsCreateController", error);

    res.status(400).json({ message: error.message });
  }
};

const requestDevsRecordsUpdateController = async (req, res) => {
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
    const bodyUpdate = req.body;

    await requestDevsRecordsUpdateService(id, bodyUpdate);
    res.status(200).json({
      message: "Solicitação atualizada com sucesso",
    });
  } catch (error) {
    await createLogs("requestDevsRecordsUpdateController", error);

    res.status(400).json({ message: error.message });
  }
};

const requestDevsRecordsDeleteController = async (req, res) => {
  try {
    if (!req.params?.id) {
      return res.status(400).json({
        message: "Id não encontrado",
      });
    }
    const { id } = req.params;
    await requestDevsRecordsDeleteService(id);
    res.status(200).json({
      message: "Solicitação cancelada com sucesso",
    });
  } catch (error) {
    await createLogs("requestDevsRecordsDeleteController", error);

    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  requestDevsRecordsIdController,
  requestDevsRecordsCreateController,
  requestDevsRecordsPerParamsController,
  requestDevsRecordsUpdateController,
  requestDevsRecordsDeleteController,
};
