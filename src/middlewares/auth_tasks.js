function verifyTokenTasks(req, res, next) {
  const token = req.headers.api_key;
  const SECRET_KEY = "1234"; // Chave secreta para assinar tokens JWT
  if (!token) {
    return res.status(401).json({ error: "Token não fornecido" });
  }

  if (token === SECRET_KEY) {
    next();
  } else {
    return res.status(401).json({ error: "Token invalido" });
  }
}

module.exports = verifyTokenTasks;
