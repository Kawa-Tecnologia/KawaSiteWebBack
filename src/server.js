const express = require("express");
const http = require("http");
const helmet = require("helmet");
const cors = require("cors");
const socketIo = require("socket.io");
const dotenv = require("dotenv");
const tooBusyCheck = require("./too-busy");

dotenv.config();
const app = express();
const server = http.createServer(app);
const io = socketIo(server);

const PORT = process.env.PORT || 3001;
app.use(tooBusyCheck);
app.use(helmet());
app.use(express.json(), function (req, res, next) {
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
  const maxLength = 1024;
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
    origin: `${process.env.URL_FRONT}`,
  })
);
const routes = require("./routes");
const verifyToken = require("./middlewares/auth");

app.use("/api", routes);

app.get("/recurso-protegido", verifyToken, (req, res) => {
  res.json({ message: "Este é um recurso protegido", user: req.user });
});
io.on("connection", (socket) => {
  console.log("Novo cliente conectado");

  socket.on("disconnect", () => {
    console.log("Cliente desconectado");
  });
});

server.listen(PORT, () => {
  require("./databases/postgres/initialize");
  console.log(`Servidor rodando na porta ${PORT}`);
});
