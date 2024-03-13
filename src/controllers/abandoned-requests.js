const {
  abandonedRequestsService,
  abandonedRequestsIdService,
  abandonedRequestsCreateService,
  abandonedRequestsUpdateService,
  abandonedRequestsDeleteService,
} = require("../services/abandoned-requests");
const createLogs = require("../services/specifics/createLogs");
const abandonedRequestsPerEmailController = async (req, res) => {
  try {
    if (!req.params?.email) {
      return res.status(400).json({
        message: "Email não encontrado",
      });
    }
    const { email } = req.params;
    const abandonedRequests = await abandonedRequestsService(email);
    res
      .status(200)
      .json({ message: "abandonedRequests Encontradas", abandonedRequests });
  } catch (error) {
    await createLogs("abandonedRequestsPerEmailController", error);
    res.status(400).json({ message: error.message });
  }
};

const abandonedRequestsIdController = async (req, res) => {
  try {
    if (!req.params?.id) {
      return res.status(400).json({
        message: "Id não encontrado",
      });
    }
    const { id } = req.params;
    const abandonedRequest = await abandonedRequestsIdService(id);
    res
      .status(200)
      .json({ message: "abandonedRequest Encontrada", abandonedRequest });
  } catch (error) {
    await createLogs("abandonedRequestsIdController", error);

    res.status(400).json({ message: error.message });
  }
};

const abandonedRequestsCreateController = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({
        message: "Body não encontrado",
      });
    }
    const body = req.body;

    await abandonedRequestsCreateService(body);
    res.status(201).json({ message: "abandonedRequest criada" });
  } catch (error) {
    await createLogs("abandonedRequestsCreateController", error);

    res.status(400).json({ message: error.message });
  }
};

const abandonedRequestsUpdateController = async (req, res) => {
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
    await abandonedRequestsUpdateService(id, body);
    res.status(200).json({ message: "abandonedRequest Atualizada" });
  } catch (error) {
    await createLogs("abandonedRequestsUpdateController", error);
    res.status(400).json({ message: error.message });
  }
};

const abandonedRequestsDeleteController = async (req, res) => {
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
    await abandonedRequestsDeleteService(id);
    res
      .status(200)
      .json({ message: "abandonedRequest Inativa", abandonedRequest });
  } catch (error) {
    await createLogs("abandonedRequestsDeleteController", error);

    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  abandonedRequestsPerEmailController,
  abandonedRequestsIdController,
  abandonedRequestsCreateController,
  abandonedRequestsUpdateController,
  abandonedRequestsDeleteController,
};
