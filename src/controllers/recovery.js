const bcrypt = require("bcryptjs");
const User = require("../models/users"); // Importe o modelo de usuário
const jwt = require("jsonwebtoken");
const ProfessionalInfos = require("../models/professional");
const createLogs = require("../services/specifics/createLogs");
const SECRET_KEY = "secretpassword"; // Chave secreta para assinar tokens JWT

const LoginControllerRecovery = async (req, res) => {
  const { username, password } = req.body;

  try {
    // Encontre o usuário pelo nome de usuário
    const user = await User.findOne({
      where: { email: username },
      include: {
        model: ProfessionalInfos,
        required: true,
        attributes: [
          "fantasy_name",
          "user_id",
          "name",
          "job_title",
          "company",
          "document_number",
          "experience_years",
          "skills",
          "tools",
          "cv_link",
          "profile_linkedin",
          "profile_github",
          "url",
          "presentation",
          "tag_id",
          "imageSrc",
        ],
      },
    });

    // Verifique se o usuário existe
    if (!user) {
      return res.status(401).json({ error: "Usuário não encontrado" });
    }

    // Verifique se a senha está correta
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ error: "Usuário ou senha incorretos" });
    }

    // Autenticação bem-sucedida
    const token = jwt.sign(
      { id: user.id, fullname: user.fullname, email: user.email },
      SECRET_KEY,
      { expiresIn: "10m" }
    );

    res.status(200).json({ message: "Autenticação bem-sucedida", user, token });
  } catch (error) {
    await createLogs("LoginControllerRecovery", error);

    res.status(400).json({ error: "Erro durante a autenticação" });
  }
};

module.exports = LoginControllerRecovery;
