const sequelize = require("./index");
const User = require("../../models/users");
const Tag = require("../../models/tags");
const Address = require("../../models/addresses");
const Project = require("../../models/projects");
const Review = require("../../models/reviews");
const Order = require("../../models/orders");
const Receipt = require("../../models/receipts");
const Payment = require("../../models/payments");
const ProfessionalInfo = require("../../models/professional");
const Plans = require("../../models/plans");
const Points = require("../../models/points");
// Sincronize os modelos com o banco de dados
async function syncModels() {
  try {
    await sequelize.authenticate();
    console.log("Conexão com o banco de dados estabelecida com sucesso.");
    // Verifique se o banco de dados já existe
    const databaseExists = await sequelize.query(
      `SHOW DATABASES LIKE 'Developers'`
    );
    if (databaseExists[0].length === 0) {
      // Se o banco de dados não existir, crie-o
      await sequelize.query(`CREATE DATABASE Developers`);
    }
    await sequelize.query(`USE Developers`);
    // Sincronize os modelos com o banco de dados
    await sequelize.sync({ alter: true });
    console.log("Modelos sincronizados com o banco de dados.");
  } catch (error) {
    console.error(
      "Erro ao conectar e sincronizar com o banco de dados:",
      error
    );
  }
}

// Inicie a sincronização dos modelos
syncModels();
