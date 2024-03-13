const {
  recommendationsService,
  recommendationsIdService,
  recommendationsCreateService,
  recommendationsUpdateService,
} = require("../services/recommendations");
const createLogs = require("../services/specifics/createLogs");
const recommendationsController = async (req, res) => {
  try {
    if (!req.params?.user_id) {
      return res.status(400).json({
        message: "User não encontrado",
      });
    }
    const { user_id } = req.params;
    const recommendations = await recommendationsService(user_id);
    res
      .status(200)
      .json({ message: "recommendations Encontradas", recommendations });
  } catch (error) {
    await createLogs("recommendationsController", error);

    res.status(400).json({ message: error.message });
  }
};

const recommendationsIdController = async (req, res) => {
  try {
    if (!req.params?.email) {
      return res.status(400).json({
        message: "Email não encontrado",
      });
    }
    const { email } = req.params;
    const recommendation = await recommendationsIdService(email);
    res
      .status(200)
      .json({ message: "Recomendação Encontrada", recommendation });
  } catch (error) {
    await createLogs("recommendationsIdController", error);

    res.status(400).json({ message: error.message });
  }
};

const recommendationsCreateController = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({
        message: "Body não encontrado",
      });
    }
    const body = req.body;

    await recommendationsCreateService(body);
    res.status(201).json({ message: "Order criada" });
  } catch (error) {
    await createLogs("recommendationsCreateController", error);

    res.status(400).json({ message: error.message });
  }
};

const recommendationsUpdateController = async (req, res) => {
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
    await recommendationsUpdateService(id, body);
    res.status(200).json({ message: "Order atualizada" });
  } catch (error) {
    await createLogs("recommendationsUpdateController", error);

    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  recommendationsController,
  recommendationsIdController,
  recommendationsCreateController,
  recommendationsUpdateController,
};
