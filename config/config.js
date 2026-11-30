require("dotenv").config();

const base = {
  username: process.env.DB_POSTGRES_USERNAME,
  password: process.env.DB_POSTGRES_PASSWORD,
  database: process.env.DB_POSTGRES_DATABASE,
  host: process.env.DB_POSTGRES_HOST,
  dialect: "postgres",
};

module.exports = {
  development: base,
  test: base,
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
