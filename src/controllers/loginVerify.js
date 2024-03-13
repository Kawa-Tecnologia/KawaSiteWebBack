function LoginVerify(req, res) {
  res.status(200).json({
    message: "Autenticação bem-sucedida",
    valid: true,
    token: req.headers.authorization,
  });
}

module.exports = LoginVerify;
