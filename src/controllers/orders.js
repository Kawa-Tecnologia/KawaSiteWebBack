const {
  ordersService,
  ordersIdService,
  ordersCreateService,
  ordersUpdateService,
} = require("../services/orders");
const createLogs = require("../services/specifics/createLogs");
const ordersController = async (req, res) => {
  try {
    if (!req.params?.user_id) {
      return res.status(400).json({
        message: "User não encontrado",
      });
    }
    const { user_id } = req.params;
    const orders = await ordersService(user_id);
    res.status(200).json({ message: "Orders Encontradas", orders });
  } catch (error) {
    await createLogs("ordersController", error);

    res.status(400).json({ message: error.message });
  }
};

const ordersIdController = async (req, res) => {
  try {
    if (!req.params?.id) {
      return res.status(400).json({
        message: "Id não encontrado",
      });
    }
    const { id } = req.params;
    const order = await ordersIdService(id);
    res.status(200).json({ message: "Order Encontrada", order });
  } catch (error) {
    await createLogs("ordersIdController", error);

    res.status(400).json({ message: error.message });
  }
};

const ordersCreateController = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({
        message: "Body não encontrado",
      });
    }
    const body = req.body;

    await ordersCreateService(body);
    res.status(201).json({ message: "Order criada" });
  } catch (error) {
    await createLogs("ordersCreateController", error);

    res.status(400).json({ message: error.message });
  }
};

const ordersUpdateController = async (req, res) => {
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
    await ordersUpdateService(id, body);
    res.status(200).json({ message: "Order atualizada" });
  } catch (error) {
    await createLogs("ordersUpdateController", error);

    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  ordersController,
  ordersIdController,
  ordersCreateController,
  ordersUpdateController,
};
