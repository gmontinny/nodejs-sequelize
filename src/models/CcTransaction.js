const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const CcTransaction = sequelize.define('CcTransaction', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  code: {
    type: DataTypes.STRING,
  },
  order_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  transdate: {
    type: DataTypes.DATE,
  },
  processor: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  processor_trans_id: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  cc_num: {
    type: DataTypes.STRING,
  },
  cc_type: {
    type: DataTypes.STRING,
  },
  response: {
    type: DataTypes.TEXT,
  }
}, {
  tableName: 'cc_transactions'
});

module.exports = CcTransaction;
