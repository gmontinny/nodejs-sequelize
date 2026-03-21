const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Supplier = sequelize.define('Supplier', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  cnpj: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  email: DataTypes.STRING,
  phone: DataTypes.STRING,
  address_id: {
    type: DataTypes.INTEGER,
    references: {
      model: 'addresses',
      key: 'id',
    }
  }
}, {
  tableName: 'suppliers',
  createdAt: 'inserted_at',
  updatedAt: 'updated_at',
});

module.exports = Supplier;
