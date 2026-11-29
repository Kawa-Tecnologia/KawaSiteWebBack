"use strict";

const {
  createTableIfNotExists,
  dropTableIfExists,
} = require("../src/databases/postgres/migration-utils");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await createTableIfNotExists(queryInterface, "RequestDevs", {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      name: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      email: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      phone: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      ip_adress: {
        type: Sequelize.STRING,
      },
      type: {
        type: Sequelize.STRING,
      },
      term: {
        type: Sequelize.INTEGER,
      },
      date: {
        type: Sequelize.DATE,
      },
      active: {
        type: Sequelize.BOOLEAN,
      },
      points_required: {
        type: Sequelize.INTEGER,
      },
      accomplished: {
        type: Sequelize.BOOLEAN,
      },
      value: {
        type: Sequelize.DOUBLE,
      },
      cep: {
        type: Sequelize.STRING,
      },
      local: {
        type: Sequelize.STRING,
      },
      user_id_requested: {
        type: Sequelize.INTEGER,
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
    await dropTableIfExists(queryInterface, "RequestDevs");
  },
};
