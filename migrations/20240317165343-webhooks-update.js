'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.changeColumn('Webhooks', 'jsonData', {
      type: Sequelize.TEXT,
      allowNull: false,
    });

    await queryInterface.addColumn('Webhooks', 'status', {
      type: Sequelize.STRING,
      allowNull: true,
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.changeColumn('Webhooks', 'jsonData', {
      type: Sequelize.JSONB,
      allowNull: false,
    });

    await queryInterface.removeColumn('Webhooks', 'status');
  }
};

