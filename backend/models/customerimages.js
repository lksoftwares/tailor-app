'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class CustomerImages extends Model {
    static associate(models) {
      CustomerImages.belongsTo(models.Customers, {
      foreignKey: "customerId",
      as: "customer",
      onDelete: "CASCADE"
    });
    }
  }
  CustomerImages.init({
    customerId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Customers",
        key: "customerId"
      }
    },
    imageUrl: {
      type: DataTypes.STRING,
      allowNull: true
    }
  }, {
    sequelize,
    modelName: 'CustomerImages',
  });
  return CustomerImages;
};