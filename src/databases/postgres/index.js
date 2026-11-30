const { Sequelize } = require("sequelize");

const isProduction = process.env.NODE_ENV === "production";
const postgresHost = process.env.POSTGRES_HOST;
const isLocalHost = ["localhost", "127.0.0.1", "db"].includes(postgresHost);

if (
  !postgresHost ||
  !process.env.POSTGRES_USERNAME ||
  !process.env.POSTGRES_DATABASE
) {
  throw new Error(
    `Variáveis POSTGRES_* não configuradas para ${process.env.NODE_ENV}`
  );
}

const sequelize = new Sequelize(
  process.env.POSTGRES_DATABASE,
  process.env.POSTGRES_USERNAME,
  process.env.POSTGRES_PASSWORD,
  {
    host: postgresHost,
    port: 5432,
    dialect: "postgres",
    dialectModule: require("pg"),
    logging: false,
    dialectOptions:
      isProduction || !isLocalHost
        ? {
            ssl: {
              require: true,
              rejectUnauthorized: false,
            },
          }
        : {},
    pool: {
      max: 2,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  }
);

module.exports = sequelize;
