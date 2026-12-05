const sequelize = require("./index");

const User = require("../../models/users");
const Tag = require("../../models/tags");
const Review = require("../../models/reviews");
const Order = require("../../models/orders");
const Payment = require("../../models/payments");
const ProfessionalInfo = require("../../models/professional");
const Points = require("../../models/points");
const RequestDevsServiceRecords = require("../../models/requests_devs_records");
const RequestDevs = require("../../models/requests_devs");
const Logs = require("../../models/logs");
const Recommendations = require("../../models/recommendations");
const Abandoned = require("../../models/abandoned_requests");
const Webhook = require("../../models/webhooks");
const BlockedAccess = require("../../models/blocked_access");
const Subscriptions = require("../../models/subscriptions");

async function syncModels() {
  try {
    await sequelize.authenticate();
    console.log("Conexão com o banco de dados estabelecida com sucesso.");

    if (!process.env.VERCEL) {
      const databaseExists = await sequelize.query(
        `SELECT datname FROM pg_catalog.pg_database WHERE datname = 'developers';`
      );

      if (databaseExists[0].length === 0) {
        await sequelize.query(`CREATE DATABASE developers;`);
      }
    }

    console.log("Banco pronto. Schema via migrations (npm run migrate).");
  } catch (error) {
    console.error(
      "Erro ao conectar e sincronizar com o banco de dados:",
      error
    );
  }
}

if (!process.env.VERCEL) {
  syncModels();
}
