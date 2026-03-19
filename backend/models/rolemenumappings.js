'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class RoleMenuMappings extends Model {
    static associate(models) {
    }
  }
  RoleMenuMappings.init({
    roleId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    menuId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    checkView: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    checkCreate: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    checkAlter: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    checkDelete: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  }, {
    sequelize,
    modelName: 'RoleMenuMappings',
  });
  return RoleMenuMappings;
};