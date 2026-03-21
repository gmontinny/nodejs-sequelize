const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Customer = sequelize.define('Customer', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  first_name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  last_name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  phone: DataTypes.STRING,
  address_id: {
    type: DataTypes.INTEGER,
    references: {
      model: 'addresses',
      key: 'id',
    }
  }
}, {
  tableName: 'customers',
  createdAt: 'inserted_at',
  updatedAt: 'updated_at',
});

module.exports = Customer;
