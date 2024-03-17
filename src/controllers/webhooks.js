const createLogs = require("../services/specifics/createLogs");
const { webhooksCreateService } = require("../services/webhooks");

const webhooksCreateController = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({
        message: "Body não encontrado",
      });
    }
    if (req.headers?.x-signature !== process.env.SECRET_SIGNATURE_MP) {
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

module.exports = {
  webhooksCreateController,
};
