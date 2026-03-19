'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Customers extends Model {
    static associate(models) {
      Customers.belongsTo(models.User, {
        foreignKey: "userId",
        as: "user"
      });
      Customers.hasMany(models.CustomerImages, {
        foreignKey: "customerId",
        as: "images",
        onDelete: "CASCADE"
      });
      Customers.hasMany(models.Order_txn, {
        foreignKey: "customerId",
        as: "orders"
      });
    }
  }
  Customers.init({
    customerId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    phoneNo: {
      type: DataTypes.STRING,
      allowNull: false,

    },
    address: {
      type: DataTypes.STRING
    }
  }, {
    sequelize,
    modelName: 'Customers',
  });
  return Customers;
};