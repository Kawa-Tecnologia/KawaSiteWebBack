const { plansIdService, plansService } = require("../services/plan");
const createLogs = require("../services/specifics/createLogs");
const plansIdController = async (req, res) => {
  try {
    if (!req.params?.id) {
      return res.status(400).json({
        message: "Id não encontrado",
      });
    }
    const { id } = req.params;
    const plan = await plansIdService(id);
    res.status(200).json({
      message: "Plano encontrado",
      plan: plan,
    });
  } catch (error) {
    await createLogs("plansIdController", error);

    res.status(400).json({ message: error.message });
  }
};

const plansController = async (req, res) => {
  try {
    let plans;
    if (req.query) {
      plans = await plansService(req.query);
    } else {
      plans = await plansService({
        active: true,
      });
    }
    res.status(200).json({
      message: "Planos Ativos encontrados",
      plans: plans,
    });
  } catch (error) {
    await createLogs("plansController", error);

    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  plansController,
  plansIdController,
};
