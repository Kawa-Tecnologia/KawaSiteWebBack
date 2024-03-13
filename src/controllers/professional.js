const {
  professionalIdService,
  professionalCreateService,
  professionalUpdateService,
  professionalSearchService,
} = require("../services/professional");
const createLogs = require("../services/specifics/createLogs");

const professionalIdController = async (req, res) => {
  try {
    if (!req.params?.id) {
      return res.status(400).json({
        message: "Id não encontrado",
      });
    }
    const { id } = req.params;
    const professional = await professionalIdService(id);
    res.status(200).json({
      message: "Profissional encontrado",
      professional,
    });
  } catch (error) {
    await createLogs("professionalIdController", error);

    res.status(400).json({ message: error.message });
  }
};

const professionalCreateController = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({
        message: "Body não encontrado",
      });
    }
    const body = req.body;
    await professionalCreateService(body);
    res.status(201).json({
      message: "Profissional criado com sucesso",
    });
  } catch (error) {
    await createLogs("professionalCreateController", error);

    res.status(400).json({ message: error.message });
  }
};

const professionalUpdateController = async (req, res) => {
  try {
    if (req.params?.id) {
      res.status(400).json({
        message: "Id não encontrado",
      });
    }
    if (req.body) {
      res.status(400).json({
        message: "Body não encontrado",
      });
    }
    const { id } = req.params;
    const body = req.body;
    await professionalUpdateService(id, body);
    res.status(200).json({
      message: "Profissional atualizado com sucesso",
    });
  } catch (error) {
    await createLogs("professionalUpdateController", error);

    res.status(400).json({ message: error.message });
  }
};

const professionalSearchController = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({
        message: "Body não encontrado",
      });
    }
    const body = req.body;
    const users = await professionalSearchService(body);
    res.status(200).json({
      message: "Profissionais encontrados com sucesso",
      users,
    });
  } catch (error) {
    await createLogs("professionalSearchController", error);

    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  professionalIdController,
  professionalCreateController,
  professionalUpdateController,
  professionalSearchController,
};
