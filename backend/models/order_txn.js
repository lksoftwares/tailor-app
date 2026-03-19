'use strict';
const {
  Model,
  DATE
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Order_txn extends Model {
    static associate(models) {
      Order_txn.belongsTo(models.User, {
        foreignKey: "userId",
        as: "user"
      });
      Order_txn.hasMany(models.Order_txn_images, {
        foreignKey: "orderId",
        as: "images",
        onDelete: "CASCADE"
      });
      Order_txn.belongsTo(models.Customers, {
        foreignKey: "customerId",
        as: "customer"
      });
    }
  }
  Order_txn.init({
    bookingDate: {
      type: DataTypes.DATE,
      allowNull: false
    },
    orderNo: {
      type: DataTypes.INTEGER,
    },
    trialDate: {
      type: DataTypes.DATE
    },
    deliveryDate: {
      type: DataTypes.DATE,
      allowNull: false
    },
    remarks: {
      type: DataTypes.STRING
    },
    customerId: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    deliveredAt: {
      type: DataTypes.DATE
    },
    status: {
      type: DataTypes.ENUM('pending', 'delivered', 'cancelled'),
      defaultValue: 'pending'
    }
  }, {
    sequelize,
    modelName: 'Order_txn',
    tableName: `Order_txns${process.env.FIN_YEAR}`
  });
  return Order_txn;
};