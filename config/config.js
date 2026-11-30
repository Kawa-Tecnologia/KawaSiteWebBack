const base = {
  use_env_variable: "POSTGRES_DATABASE_URL",
  dialect: "postgres",
  logging: false,
};

module.exports = {
  development: {
    ...base,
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