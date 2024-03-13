const jwt = require("jsonwebtoken");

function verifyTokenRecovery(req, res, next) {
  const token = req.headers.authorization;
  const SECRET_KEY = "secretpassword1"; // Chave secreta para assinar tokens JWT
  const tokenWithoutBearer = token?.replace("Bearer ", "");
  if (!token) {
    return res.status(401).json({ error: "Token não fornecido" });
  }

  jwt.verify(tokenWithoutBearer, SECRET_KEY, (err, decoded) => {
    if (err) {
      return res.status(403).json({ error: "Token inválido" });
    }
    req.user = decoded;
    next();
  });
}

module.exports = verifyTokenRecovery;
