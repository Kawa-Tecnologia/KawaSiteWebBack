const { Server } = require("socket.io");

function configureSocket(server) {
  const io = new Server(server, {
    cors: {
      origin: `${process.env.URL_FRONT}`,
    },
  });

  io.on("connection", (socket) => {
    console.log("Novo cliente conectado");

    socket.on("disconnect", () => {
      console.log("Cliente desconectado");
    });
  });

  return io;
}

module.exports = { configureSocket };
