const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  process.env.NODE_ENV === "production"
    ? {
        dialectModule: require("pg"),
        dialect: "postgres",
        host: process.env.DB_POSTGRES_HOST,
        username: process.env.DB_POSTGRES_USERNAME,
        password: process.env.DB_POSTGRES_PASSWORD,
        database: process.env.DB_POSTGRES_DATABASE,
        dialectOptions: {
          ssl: {
            require: true, // Requer uma conexão SSL
            rejectUnauthorized: false, // Desativa a verificação do certificado do servidor (use apenas em desenvolvimento)
          },
        },
      }
    : {
        dialectModule: require("pg"),
        dialect: "postgres",
        host: process.env.DB_POSTGRES_HOST,
        username: process.env.DB_POSTGRES_USERNAME,
        password: process.env.DB_POSTGRES_PASSWORD,
      }
);

module.exports = sequelize;
