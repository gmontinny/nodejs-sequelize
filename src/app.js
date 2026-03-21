require('dotenv').config();
require('./utils/zodPortugueseErrorMap');
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const routes = require('./routes');
const sequelize = require('./config/database');
const swaggerSpec = require('./config/swagger');

// Importar modelos para garantir que o Sequelize os conheça ao sincronizar
require('./models');

class App {
  constructor() {
    this.server = express();
    this.middlewares();
    this.routes();
    this.database();
  }

  middlewares() {
    this.server.use(express.json());
    this.server.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  }

  routes() {
    this.server.use(routes);
  }

  async database() {
    try {
      await sequelize.authenticate();
      console.log('Banco de dados conectado com sucesso.');
      
      console.log('Utilize "npx sequelize-cli db:migrate" para sincronizar o banco.');
    } catch (error) {
      console.error('Erro ao conectar ao banco de dados:', error);
    }
  }
}

module.exports = new App().server;