const { userProfessionalService } = require("../services/user");
const LoginService = require("../services/login");
const createLogs = require("../services/specifics/createLogs");

const LoginController = async (req, res) => {
  const { username, password } = req.body;

  try {
    if (!username || !password) {
      return res.status(400).json({ error: "Usuário não encontrado" });
    }
    const user = await userProfessionalService(username);

    if (!user) {
      return res.status(401).json({ error: "Usuário não encontrado" });
    }

    const token = await LoginService(user, password);
    user.password = null;

    res.status(200).json({ message: "Autenticação bem-sucedida", user, token });
  } catch (error) {
    await createLogs("LoginController", error);

    res.status(400).json({ error: "Erro durante a autenticação" });
  }
};

module.exports = LoginController;
