const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Address = sequelize.define('Address', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  cep: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  logradouro: DataTypes.STRING,
  complemento: DataTypes.STRING,
  unidade: DataTypes.STRING,
  bairro: DataTypes.STRING,
  localidade: DataTypes.STRING,
  uf: DataTypes.STRING,
  estado: DataTypes.STRING,
  regiao: DataTypes.STRING,
  ibge: DataTypes.STRING,
  gia: DataTypes.STRING,
  ddd: DataTypes.STRING,
  siafi: DataTypes.STRING,
}, {
  tableName: 'addresses',
  createdAt: 'inserted_at',
  updatedAt: 'updated_at',
});

module.exports = Address;
