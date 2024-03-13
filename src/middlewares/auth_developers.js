const jwt = require("jsonwebtoken");

function verifyTokenDev(req, res, next) {
  const token = req.headers.authorization;
  const SECRET_KEY = "1234"; // Chave secreta para assinar tokens JWT
  const tokenWithoutBearer = token?.replace("Bearer ", "");
  if (!token) {
    return res.status(401).json({ error: "Token não fornecido" });
  }

  if (tokenWithoutBearer === SECRET_KEY) {
    next();
  } else {
    return res.status(401).json({ error: "Token invalido" });
  }
}

module.exports = verifyTokenDev;
