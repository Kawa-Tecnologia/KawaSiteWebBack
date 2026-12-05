require("dotenv").config();

const isLocalHost = ["localhost", "127.0.0.1", "db"].includes(
  process.env.POSTGRES_HOST
);

const ssl = {
  ssl: {
    require: true,
    rejectUnauthorized: false,
  },
};

const splitVars = {
  username: process.env.POSTGRES_USERNAME,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DATABASE,
  host: process.env.POSTGRES_HOST,
  port: 5432,
  dialect: "postgres",
  logging: false,
};

const productionUrlVar = process.env.POSTGRES_DATABASE_URL
  ? "POSTGRES_DATABASE_URL"
  : null;

module.exports = {
  development: {
    ...splitVars,
    dialectOptions: isLocalHost ? {} : ssl,
  },

  test: {
    ...splitVars,
  },

  production: productionUrlVar
    ? {
        use_env_variable: productionUrlVar,
        dialect: "postgres",
        logging: false,
        dialectOptions: ssl,
      }
    : {
        ...splitVars,
        dialectOptions: ssl,
      },
};
