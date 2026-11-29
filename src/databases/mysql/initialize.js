const sequelize = require("./index");
const User = require("../../models/users");
const Tag = require("../../models/tags");
const Review = require("../../models/reviews");
const Order = require("../../models/orders");
const Payment = require("../../models/payments");
const ProfessionalInfo = require("../../models/professional");
const Points = require("../../models/points");

async function syncModels() {
  try {
    await sequelize.authenticate();
    console.log("Conexão com o banco de dados estabelecida com sucesso.");
    const databaseExists = await sequelize.query(
      `SHOW DATABASES LIKE 'Developers'`
    );
    if (databaseExists[0].length === 0) {
      await sequelize.query(`CREATE DATABASE Developers`);
    }
    await sequelize.query(`USE Developers`);
    await sequelize.sync({ alter: true });
    console.log("Modelos sincronizados com o banco de dados.");
  } catch (error) {
    console.error(
      "Erro ao conectar e sincronizar com o banco de dados:",
      error
    );
  }
}

syncModels();
