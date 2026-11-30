require("dotenv").config();

const isLocalHost = ["localhost", "127.0.0.1", "db"].includes(
  process.env.POSTGRES_HOST
);

const base = {
  username: process.env.POSTGRES_USERNAME,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DATABASE,
  host: process.env.POSTGRES_HOST,
  port: 5432,
  dialect: "postgres",
  logging: false,
};

module.exports = {
  development: {
    ...base,
    dialectOptions: isLocalHost
      ? {}
      : {
          ssl: {
            require: true,
            rejectUnauthorized: false,
          },
        },
  },

  test: {
    ...base,
  },

  production: {
    ...base,
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      },
    },
  },
};
