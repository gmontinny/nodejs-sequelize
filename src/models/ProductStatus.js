const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ProductStatus = sequelize.define('ProductStatus', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  }
}, {
  tableName: 'product_statuses'
});

module.exports = ProductStatus;
