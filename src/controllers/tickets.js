const createLogs = require("../services/specifics/createLogs");
const {
  ticketsService,
  ticketsIdService,
  ticketsCreateService,
  ticketsUpdateService,
} = require("../services/tickets");
const ticketsController = async (req, res) => {
  try {
    if (!req.query?.user_id) {
      res.status(400).json({
        message: "Usuario nao encontrado",
      });
    }
    const { user_id } = req.query;
    const tickets = await ticketsService(user_id);
    res.status(200).json({
      message: "Ticket Encontrado",
      tickets,
    });
  } catch (error) {
    await createLogs("ticketsController", error);

    res.status(400).json({ message: error.message });
  }
};

const ticketsIdController = async (req, res) => {
  try {
    if (!req.params?.id) {
      return res.status(400).json({
        message: "Id não encontrado",
      });
    }
    const { id } = req.params;
    const ticket = await ticketsIdService(id);
    res.status(200).json({
      message: "Ticket Encontrado",
      ticket,
    });
  } catch (error) {
    await createLogs("ticketsIdController", error);

    res.status(400).json({ message: error.message });
  }
};

const ticketsCreateController = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({
        message: "Body não encontrado",
      });
    }
    const body = req.body;
    const ticket = await ticketsCreateService(body);
    res.status(201).json({ message: "Ticket criado com sucesso", ticket });
  } catch (error) {
    await createLogs("ticketsCreateController", error);

    res.status(400).json({ message: error.message });
  }
};

const ticketsUpdateController = async (req, res) => {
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
    await ticketsUpdateService(id, body);
    res.status(200).json({ message: "Ticket atualizado com sucesso" });
  } catch (error) {
    await createLogs("ticketsUpdateController", error);

    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  ticketsController,
  ticketsIdController,
  ticketsCreateController,
  ticketsUpdateController,
};
