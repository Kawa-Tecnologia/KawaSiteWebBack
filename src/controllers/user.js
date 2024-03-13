const createLogs = require("../services/specifics/createLogs");
const {
  userIdService,
  usersService,
  userParamService,
  userCreateService,
  userRecoveryService,
  userUpdatePasswordService,
  userUpdateService,
  userDeleteService,
} = require("../services/user");

const userIdController = async (req, res) => {
  try {
    if (!req.params?.id) {
      return res.status(400).json({
        message: "Id não encontrado",
      });
    }
    const { id } = req.params;
    const user = await userIdService(id);
    user.password = null;
    res.status(200).json({
      message: "Usuario encontrado",
      user,
    });
  } catch (error) {
    await createLogs("userIdController", error);

    res.status(400).json({ message: error.message });
  }
};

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

const userCreateController = async (req, res) => {
  try {
    const ip = req.ip || req.connection?.remoteAddress;

    if (!req.body?.email) {
      res.status(400).json({
        message: "Email não encontrado",
      });
    }
    let body = req.body;
    const user = await userParamService({ email: body.email });

    if (user) {
      return res.status(400).json({
        message: "Usuario já existe",
      });
    }
    await userCreateService(body, ip);
    res.status(201).json({
      message: "Usuario criado com sucesso",
    });
  } catch (error) {
    await createLogs("userCreateController", error);

    res.status(400).json({ message: error.message });
  }
};

const userRecoveryController = async (req, res) => {
  try {
    if (!req.body?.email) {
      return res.status(400).json({
        message: "Email não encontrado",
      });
    }
    const { email } = req.body;
    const user = await userParamService({ email: email });
    if (!user) {
      return res.status(404).json({
        message: "Usuario não encontrado",
      });
    }
    const token = await userRecoveryService(email);
    res.status(200).json({
      message: "Email enviado com sucesso",
      token,
    });
  } catch (error) {
    await createLogs("userRecoveryController", error);

    res.status(400).json({ message: error.message });
  }
};

const userUpdatePasswordController = async (req, res) => {
  try {
    const { password } = req.body;
    const { email } = req.params;

    const user = await userParamService({
      email: email,
    });

    if (!user) {
      return res.status(400).json({
        message: "Usuario não encontrado",
      });
    }

    await userUpdatePasswordService(email, password);
    res.status(201).json({
      message: "Usuario recuperado com sucesso",
    });
  } catch (error) {
    await createLogs("userUpdatePasswordController", error);

    res.status(400).json({ message: error.message });
  }
};

const userUpdateController = async (req, res) => {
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

    await userUpdateService(id, body);
    res.status(200).json({
      message: "Usuario atualizado com sucesso",
    });
  } catch (error) {
    await createLogs("userUpdateController", error);

    res.status(400).json({ message: error.message });
  }
};

const userDeleteController = async (req, res) => {
  try {
    if (req.params.id) {
      return res.status(400).json({
        message: "Id não encontrado",
      });
    }
    const { id } = req.params;
    await userDeleteService(id);
    res.status(200).json({
      message: "Usuario inativado com sucesso",
    });
  } catch (error) {
    await createLogs("userDeleteController", error);

    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  userIdController,
  userCreateController,
  userUpdateController,
  userDeleteController,
  usersController,
  userRecoveryController,
  userUpdatePasswordController,
};
