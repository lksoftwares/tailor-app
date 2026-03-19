'use strict';
require('dotenv').config({ path: '.env.development' });

module.exports = {
  async up(queryInterface, Sequelize) {

    await queryInterface.addColumn(`Order_txns${process.env.FIN_YEAR}`, 'remarks', {
      type: Sequelize.TEXT,
      allowNull: true
    });

    await queryInterface.addColumn(`Order_txns${process.env.FIN_YEAR}`, 'customerId', {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: {
        model: 'Customers',
        key: 'customerId'
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL'
    });

  },

  async down(queryInterface, Sequelize) {

    await queryInterface.removeColumn(`Order_txns${process.env.FIN_YEAR}`, 'remarks');
    await queryInterface.removeColumn(`Order_txns${process.env.FIN_YEAR}`, 'customerId');

  }
};