'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.removeColumn('Customers', 'imageId');
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.addColumn('Customers', 'imageId', {
      type: Sequelize.INTEGER,
      allowNull: true
    });
  }
};