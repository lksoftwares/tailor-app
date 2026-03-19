'use strict';
  require('dotenv').config({ path: '.env.development' });

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable(`Order_txns${process.env.FIN_YEAR}`, {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      bookingDate: {
        type: Sequelize.DATE,
        allowNull: false
      },
      orderNo: {
        type: Sequelize.INTEGER,
      },
      trialDate: {
        type: Sequelize.DATE
      },
      deliveryDate: {
        type: Sequelize.DATE,
        allowNull: false
      },
      deliveredAt: {
        type: Sequelize.DATE
      },
      status: {
        type: Sequelize.ENUM('pending', 'delivered', 'cancelled'),
        defaultValue: 'pending'
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn('NOW')
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn('NOW')
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Order_txns');
  }
};