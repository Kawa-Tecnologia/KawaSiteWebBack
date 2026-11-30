const { Sequelize } = require("sequelize");

const isProduction = process.env.NODE_ENV === "production";

const databaseUrl = isProduction
  ? process.env.POSTGRES_DATABASE_URL_POOLED
  : process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error(
    `Database URL não configurada para ${process.env.NODE_ENV}`
  );
}

const sequelize = new Sequelize(databaseUrl, {
  dialect: "postgres",
  dialectModule: require("pg"),
  logging: false,

  dialectOptions: isProduction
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
});

module.exports = sequelize;