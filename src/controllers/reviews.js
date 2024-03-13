const {
  reviewService,
  reviewIdService,
  reviewCreateService,
  reviewUpdateService,
} = require("../services/reviews");
const createLogs = require("../services/specifics/createLogs");
const reviewController = async (req, res) => {
  try {
    if (!req.query) {
      return res.status(400).json({
        message: "Query não encontrado",
      });
    }
    const query = req.query;

    const reviews = await reviewService(query);
    res.status(200).json({
      message: "Reviews Encontradas",
      reviews: reviews,
    });
  } catch (error) {
    await createLogs("reviewController", error);

    res.status(400).json({ message: error.message });
  }
};

const reviewIdController = async (req, res) => {
  try {
    if (!req.params?.id) {
      return res.status(400).json({
        message: "Id não encontrado",
      });
    }
    const { id } = req.params;
    const review = await reviewIdService(id);
    res.status(200).json({
      message: "Review Encontrada",
      reviews: review,
    });
  } catch (error) {
    await createLogs("reviewIdController", error);

    res.status(400).json({ message: error.message });
  }
};

const reviewCreateController = async (req, res) => {
  try {
    const body = req.body;

    const review = await reviewCreateService(body);
    res.status(201).json({
      message: "Review criada com sucesso",
      reviews: review,
    });
  } catch (error) {
    await createLogs("reviewCreateController", error);

    res.status(400).json({ message: error.message });
  }
};

const reviewUpdateController = async (req, res) => {
  try {
    if (!req.params?.id) {
      return res.status(400).json({
        message: "Id não encontrado",
      });
    }
    const { id } = req.params;
    const body = req.body;
    await reviewUpdateService(id, body);
    res.status(200).json({
      message: "Review atualizada com sucesso",
    });
  } catch (error) {
    await createLogs("reviewUpdateController", error);

    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  reviewController,
  reviewIdController,
  reviewCreateController,
  reviewUpdateController,
};
