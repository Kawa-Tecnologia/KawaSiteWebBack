const { Sequelize } = require('sequelize');
const pg = require('pg'); // Importe o pacote pg

// Configure o cliente do PostgreSQL para usar UUIDs nativos (opcional)
pg.defaults.parseInt8 = true;
const sequelize = new Sequelize(process.env.NODE_ENV === "production" ? {
  dialect: 'postgres', 
  host: process.env.POSTGRES_HOST,
  username: process.env.POSTGRES_USERNAME,
  password: process.env.POSTGRES_PASSWORD,
 database: process.env.POSTGRES_DATABASE,
  dialectOptions: {
    ssl: {
      require: true, // Requer uma conexão SSL
      rejectUnauthorized: false // Desativa a verificação do certificado do servidor (use apenas em desenvolvimento)
    }
  }
} : {
    dialect: 'postgres', 
    host: process.env.POSTGRES_HOST,
    username: process.env.POSTGRES_USERNAME,
    password: process.env.POSTGRES_PASSWORD,
  });

module.exports = sequelize;