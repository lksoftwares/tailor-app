'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('RoleMenuMappings', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      roleId: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      menuId: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      checkView: {
        type: Sequelize.BOOLEAN,
        defaultValue: true
      },
      checkCreate: {
        type: Sequelize.BOOLEAN,
        defaultValue: true
      },
      checkAlter: {
        type: Sequelize.BOOLEAN,
        defaultValue: true
      },
      checkDelete: {
        type: Sequelize.BOOLEAN,
        defaultValue: true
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
    await queryInterface.dropTable('RoleMenuMappings');
  }
};