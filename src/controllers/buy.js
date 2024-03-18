const { buyService, buySubscriptionService } = require("../services/buy");
const createLogs = require("../services/specifics/createLogs");

const buyController = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({ error: "Body não encontrado" });
    }
    const order = await buyService(req.body);

    res.status(200).json({ message: "Pedido gravado com sucesso", order });
  } catch (error) {
    await createLogs("buyController", error);

    res.status(400).json({ error: "Erro durante a gravação do pedido" });
  }
};

const buySubController = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({ error: "Body não encontrado" });
    }
    const ip = req.ip || req.connection?.remoteAddress;
    const order = await buySubscriptionService(req.body, ip);

    res.status(200).json({ message: "Pedido gravado com sucesso", order });
  } catch (error) {
    await createLogs("buyController", error);

    res.status(400).json({ error: "Erro durante a gravação do pedido" });
  }
};

module.exports = { buyController, buySubController };
