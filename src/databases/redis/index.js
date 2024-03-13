const Redis = require('ioredis');

const redisConfig = {
  host: process.env.REDIS_HOST || 'localhost', // Endereço do servidor Redis
  port: process.env.REDIS_PORT || 6379, // Porta padrão do Redis
  password: process.env.REDIS_PASSWORD || null, // Senha do Redis, se necessário
  db: process.env.REDIS_DB || 0, // Número do banco de dados Redis a ser usado
};

const redis = new Redis(redisConfig);

// Testar a conexão
redis.ping((err, result) => {
  if (err) {
    console.error('Erro ao conectar ao Redis:', err);
  } else {
    console.log('Conexão bem-sucedida ao Redis:', result);
  }
});

module.exports = redis;