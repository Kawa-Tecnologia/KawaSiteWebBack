const { reviewCreateService } = require("../services/reviews");
const createLogs = require("../services/specifics/createLogs");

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

module.exports = {
  reviewCreateController,
};
