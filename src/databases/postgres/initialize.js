const sequelize = require("./index");

// Importe os modelos (certifique-se de que os caminhos dos arquivos estão corretos)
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
const RequestDevsServiceRecords = require("../../models/requests_devs_records");
const RequestDevs = require("../../models/requests_devs");
const Tickets = require("../../models/tickets");
const Logs = require("../../models/logs");
const Recommendations = require("../../models/recommendations");
const Checkout = require("../../models/checkouts");
const Abandoned = require("../../models/abandoned_requests");
const Webhook = require("../../models/webhooks");
const BlockedAccess = require("../../models/blocked_access");
async function syncModels() {
  try {
    // Autentique a conexão com o PostgreSQL
    await sequelize.authenticate();
    console.log("Conexão com o banco de dados estabelecida com sucesso.");

    // Verifique se o banco de dados já existe
    const databaseExists = await sequelize.query(
      `SELECT datname FROM pg_catalog.pg_database WHERE datname = 'developers';`
    );

    if (databaseExists[0].length === 0) {
      // Se o banco de dados não existir, crie-o
      await sequelize.query(`CREATE DATABASE developers;`);
    }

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
