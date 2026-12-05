const dns = require("dns");
const { Sequelize } = require("sequelize");

dns.setDefaultResultOrder("ipv4first");

const isProduction = process.env.NODE_ENV === "production";
const isServerless = Boolean(process.env.VERCEL);
const postgresHost = process.env.POSTGRES_HOST;
const isLocalHost = ["localhost", "127.0.0.1", "db"].includes(postgresHost);

const ssl = {
  ssl: {
    require: true,
    rejectUnauthorized: false,
  },
};

const pool = {
  max: isServerless ? 1 : 2,
  min: 0,
  acquire: 15000,
  idle: 10000,
};

function createSequelize() {
  const productionUrl =
    process.env.POSTGRES_DATABASE_URL_POOLED ||
    process.env.POSTGRES_URL ||
    process.env.POSTGRES_DATABASE_URL;

  if (isProduction) {
    if (!productionUrl) {
      throw new Error(
        "URL de banco de produção não configurada (POSTGRES_DATABASE_URL_POOLED)"
      );
    }

    return new Sequelize(productionUrl, {
      dialect: "postgres",
      dialectModule: require("pg"),
      logging: false,
      dialectOptions: ssl,
      pool,
    });
  }

  if (
    !postgresHost ||
    !process.env.POSTGRES_USERNAME ||
    !process.env.POSTGRES_DATABASE
  ) {
    throw new Error(
      `Variáveis POSTGRES_* não configuradas para ${process.env.NODE_ENV}`
    );
  }

  return new Sequelize(
    process.env.POSTGRES_DATABASE,
    process.env.POSTGRES_USERNAME,
    process.env.POSTGRES_PASSWORD,
    {
      host: postgresHost,
      port: 5432,
      dialect: "postgres",
      dialectModule: require("pg"),
      logging: false,
      dialectOptions: isLocalHost ? {} : ssl,
      pool,
    }
  );
}

module.exports = createSequelize();
