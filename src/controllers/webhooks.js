const createLogs = require("../services/specifics/createLogs");
const {
  webhooksCreateService,
  webhooksRequestCreateService,
} = require("../services/webhooks");

const webhooksCreateController = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({
        message: "Body não encontrado",
      });
    }
    if (req.headers?.["x-signature"] !== process.env.SECRET_SIGNATURE_MP) {
      return res.status(400).json({
        message: "Requisição invalida",
      });
    }
    const body = req.body;
    await webhooksCreateService(body);
    res.status(201).json({ message: "Webhhook criado com sucesso" });
  } catch (error) {
    await createLogs("webhooksCreateController", error);

    res.status(400).json({ message: error.message });
  }
};
const webhooksRequestCreateController = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({
        message: "Body não encontrado",
      });
    }
    if (req.headers?.["x-api-key"] !== process.env.API_KEY_WEBHOOK) {
      return res.status(400).json({
        message: "Requisição invalida",
      });
    }
    const body = req.body;
    await webhooksRequestCreateService(body);
    res.status(201).json({ message: "Webhhook criado com sucesso" });
  } catch (error) {
    await createLogs("webhooksCreateController", error);

    res.status(400).json({ message: error.message });
  }
};
webhooksRequestCreateController;
module.exports = {
  webhooksCreateController,
  webhooksRequestCreateController,
};
