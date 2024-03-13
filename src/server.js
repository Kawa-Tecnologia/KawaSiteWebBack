const express = require('express');
const http = require('http');
const helmet = require('helmet');
const cors = require('cors');
const socketIo = require('socket.io');
const dotenv = require("dotenv");

dotenv.config();
const app = express();
const server = http.createServer(app);
const io = socketIo(server);

const PORT = process.env.PORT || 3001;

app.use(helmet());
app.use(cors()); // Removido o uso manual dos cabeçalhos CORS

  app.use(cors({
    origin: 'https://kawa-site-web-ten.vercel.app'
  }));
const routes = require('./routes');
const verifyToken = require('./middlewares/auth');

app.use('/api', routes);

app.get('/recurso-protegido', verifyToken, (req, res) => {
    res.json({ message: 'Este é um recurso protegido', user: req.user });
});
io.on('connection', (socket) => {
    console.log('Novo cliente conectado');

    socket.on('disconnect', () => {
        console.log('Cliente desconectado');
    });
});

server.listen(PORT, () => {
    require("./databases/postgres/initialize");
    console.log(`Servidor rodando na porta ${PORT}`);
});