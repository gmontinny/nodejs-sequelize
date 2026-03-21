'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('addresses', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      cep: { type: Sequelize.STRING, allowNull: false },
      logradouro: { type: Sequelize.STRING },
      complemento: { type: Sequelize.STRING },
      unidade: { type: Sequelize.STRING },
      bairro: { type: Sequelize.STRING },
      localidade: { type: Sequelize.STRING },
      uf: { type: Sequelize.STRING },
      estado: { type: Sequelize.STRING },
      regiao: { type: Sequelize.STRING },
      ibge: { type: Sequelize.STRING },
      gia: { type: Sequelize.STRING },
      ddd: { type: Sequelize.STRING },
      siafi: { type: Sequelize.STRING },
      inserted_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('now') },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('now') }
    });

    await queryInterface.createTable('customers', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      first_name: { type: Sequelize.STRING, allowNull: false },
      last_name: { type: Sequelize.STRING, allowNull: false },
      email: { type: Sequelize.STRING, allowNull: false, unique: true },
      phone: { type: Sequelize.STRING },
      address_id: {
        type: Sequelize.INTEGER,
        references: { model: 'addresses', key: 'id' },
        onDelete: 'SET NULL'
      },
      inserted_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('now') },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('now') }
    });

    await queryInterface.createTable('suppliers', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      name: { type: Sequelize.STRING, allowNull: false },
      cnpj: { type: Sequelize.STRING, allowNull: false, unique: true },
      email: { type: Sequelize.STRING },
      phone: { type: Sequelize.STRING },
      address_id: {
        type: Sequelize.INTEGER,
        references: { model: 'addresses', key: 'id' },
        onDelete: 'SET NULL'
      },
      inserted_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('now') },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('now') }
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('suppliers');
    await queryInterface.dropTable('customers');
    await queryInterface.dropTable('addresses');
  }
};
