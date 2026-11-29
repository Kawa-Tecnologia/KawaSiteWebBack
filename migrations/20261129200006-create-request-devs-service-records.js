"use strict";

const {
  createTableIfNotExists,
  dropTableIfExists,
} = require("../src/databases/postgres/migration-utils");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await createTableIfNotExists(queryInterface, "RequestDevsServiceRecords", {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      request_dev_id: {
        type: Sequelize.INTEGER,
        references: {
          model: "RequestDevs",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "SET NULL",
      },
      user_id: {
        type: Sequelize.INTEGER,
      },
      receive_user_id: {
        type: Sequelize.INTEGER,
      },
      accomplished: {
        type: Sequelize.BOOLEAN,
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
      value: {
        type: Sequelize.DOUBLE,
      },
      avaliation: {
        type: Sequelize.INTEGER,
      },
      request_comment: {
        type: Sequelize.TEXT,
      },
      status: {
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
    await dropTableIfExists(queryInterface, "RequestDevsServiceRecords");
  },
};
