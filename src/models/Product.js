const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Product = sequelize.define('Product', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  sku: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
  },
  product_status_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  regular_price: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
  },
  discount_price: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
  },
  quantity: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  taxable: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  }
});

module.exports = Product;