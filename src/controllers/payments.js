const {
  paymentsService,
  paymentsIdService,
  paymentsCreateService,
  paymentsUpdateService,
} = require("../services/payments");
const createLogs = require("../services/specifics/createLogs");
const paymentsController = async (req, res) => {
  try {
    if (!req.params?.user_id) {
      return res.status(400).json({
        message: "User não encontrado",
      });
    }
    const { user_id } = req.params;
    const payments = await paymentsService(user_id, req.query);
    res.status(200).json({ message: "Pagamentos encontrados", payments });
  } catch (error) {
    await createLogs("paymentsController", error);

    res.status(400).json({ message: error.message });
  }
};

const paymentsIdController = async (req, res) => {
  try {
    if (!req.params?.id) {
      return res.status(400).json({
        message: "Id não encontrado",
      });
    }
    const { id } = req.params;
    const payment = await paymentsIdService(id);
    res.status(200).json({ message: "Pagamento encontrado", payment });
  } catch (error) {
    await createLogs("paymentsIdController", error);

    res.status(400).json({ message: error.message });
  }
};

const paymentsCreateController = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({
        message: "Body não encontrado",
      });
    }
    const body = req.body;
    await paymentsCreateService(body);
    res.status(200).json({ message: "Pagamento criado com sucesso" });
  } catch (error) {
    await createLogs("paymentsCreateController", error);

    res.status(400).json({ message: error.message });
  }
};

const paymentsUpdateController = async (req, res) => {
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
    await paymentsUpdateService(id, body);
    res.status(200).json({ message: "Pagamento atualizado com sucesso" });
  } catch (error) {
    await createLogs("paymentsUpdateController", error);

    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  paymentsController,
  paymentsIdController,
  paymentsCreateController,
  paymentsUpdateController,
};
