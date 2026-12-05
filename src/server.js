const express = require("express");
const { createServer } = require("http");
const helmet = require("helmet");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();
const app = express();
const server = createServer(app);

const PORT = process.env.PORT || 3001;
app.use(helmet());
app.get("/", (req, res) => {
  res.status(200).json({ ok: true });
});

app.use(express.json({ limit: "1mb" }), function (req, res, next) {
  res.header("Allow", "OPTIONS, GET, POST");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.header("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.header(
    "Access-Control-Allow-Headers",
    "Access-Control-Allow-Origin, X-Requested-With, Content-Type, Accept, Authorization"
  );
  res.setHeader("Access-Control-Allow-Credentials", true);
  next();
});

app.use((req, res, next) => {
  const maxLength = 1024 * 1024;
  if (
    req.headers["content-length"] &&
    parseInt(req.headers["content-length"]) > maxLength
  ) {
    res.status(413).send("Payload too large");
  } else {
    next();
  }
});
app.use(
  cors({
    origin: [
      process.env.URL_FRONT,
      "https://kawa-site-web-ten.vercel.app",
      "https://www.kawatecnologia.com.br",
      "http://localhost:3000",
    ].filter(Boolean),
  })
);
const routes = require("./routes");
const { configureSocket } = require("./socketConfig");
configureSocket(server);

app.use("/api", routes);

require("./databases/postgres/initialize");

if (!process.env.VERCEL) {
  server.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
  });
}

module.exports = app;
