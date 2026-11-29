"use strict";

const {
  createTableIfNotExists,
  dropTableIfExists,
} = require("../src/databases/postgres/migration-utils");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await createTableIfNotExists(queryInterface, "Logs", {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      jsonData: {
        type: Sequelize.JSONB,
        allowNull: false,
      },
      type: {
        type: Sequelize.STRING,
      },
      function: {
        type: Sequelize.STRING,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
    });
  },

  async down(queryInterface) {
    await dropTableIfExists(queryInterface, "Logs");
  },
};
