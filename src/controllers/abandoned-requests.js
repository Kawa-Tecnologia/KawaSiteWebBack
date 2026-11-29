const {
  abandonedRequestsCreateService,
} = require("../services/abandoned-requests");
const createLogs = require("../services/specifics/createLogs");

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

module.exports = {
  abandonedRequestsCreateController,
};
