const { Server } = require("socket.io");

let io;

function configureSocket(server) {
  io = new Server(server, {
    cors: {
      origin: `${process.env.URL_FRONT}`,
    },
  });

  io.on("connection", (socket) => {
    console.log("Novo cliente conectado");
  });

  return io;
}

function sendPointsUpdated(userId, pointsTotal) {
  io.emit("pointsUpdated", { userId, pointsTotal });
}

module.exports = { configureSocket, sendPointsUpdated };
