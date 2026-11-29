const createLogs = require("../services/specifics/createLogs");
const { usersService } = require("../services/user");

const usersController = async (req, res) => {
  try {
    if (!req.query) {
      res.status(400).json({
        message: "Query não encontrado",
      });
    }
    const query = req.query;
    const users = await usersService(query);

    res.status(200).json({
      message: "Usuario encontrado",
      users,
    });
  } catch (error) {
    await createLogs("usersController", error);

    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  usersController,
};
