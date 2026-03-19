'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Menus extends Model {
   
    static associate(models) {
      // define association here
    }
  }
  Menus.init({
  menuId: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    menuName: {
      type: DataTypes.STRING,
      allowNull: false, 
    },
    description: {
      type: DataTypes.STRING
    },
    controllerName: {
      type: DataTypes.STRING,
    },
    action: {
      type: DataTypes.STRING
    },
    active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  }, {
    sequelize,
    modelName: 'Menus',
  });
  return Menus;
};