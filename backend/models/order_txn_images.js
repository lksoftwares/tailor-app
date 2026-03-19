'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
   class Order_txn_images extends Model {
    static associate(models) {
      Order_txn_images.belongsTo(models.Order_txn, {
        foreignKey: "orderId",
        as: "order",
        onDelete: "CASCADE"
      });
    }
  }
  Order_txn_images.init({
    orderId: {
      type: DataTypes.INTEGER,
      allowNull: false,
       references: {
        model: "Order_txn",
        key: "orderId"
      }
    },
    imageUrl: {
      type: DataTypes.STRING
    }
  }, {
    sequelize,
    modelName: 'Order_txn_images',
     tableName: `Order_txn_images${process.env.FIN_YEAR}`
  });
  return Order_txn_images;
};