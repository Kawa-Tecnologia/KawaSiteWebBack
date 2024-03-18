const {
  trainingDevCreateService,
  trainingDevService,
  trainingDevDeleteService,
} = require("../services/training-dev");

const trainingDevController = async (req, res) => {
  if (!req.query) {
    return res.status(400).json({
      message: "Query não encontrada",
    });
  }
  const trainingDev = await trainingDevService(req.query);
  res.status(200).json({
    message: "Treinamento encontrado",
    trainingDev,
  });
};

const trainingDevCreateController = async (req, res) => {
  if (!req.body) {
    res.status(400).json({
      message: "Body não encontrado",
    });
  }
  const body = req.body;
  await trainingDevCreateService(body);
  res.status(201).json({
    message: "Treinamento criado com sucesso",
  });
};

const trainingDevDeleteController = async (req, res) => {
  if (!req.params?.id) {
    return res.status(400).json({
      message: "Id não encontrado",
    });
  }
  const { id } = req.params;
  await trainingDevDeleteService(id);
  res.status(200).json({
    message: "Treinamento cancelado com sucesso",
  });
};
module.exports = {
  trainingDevController,
  trainingDevCreateController,
  trainingDevDeleteController,
};
