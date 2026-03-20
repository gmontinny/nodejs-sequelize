const { CcTransaction, SalesOrder } = require('../models');

class CcTransactionService {
  async getAll() {
    return await CcTransaction.findAll({ include: SalesOrder });
  }

  async getById(id) {
    return await CcTransaction.findByPk(id, { include: SalesOrder });
  }

  async create(data) {
    return await CcTransaction.create(data);
  }

  async update(id, data) {
    const transaction = await CcTransaction.findByPk(id);
    if (!transaction) return null;
    return await transaction.update(data);
  }

  async delete(id) {
    const transaction = await CcTransaction.findByPk(id);
    if (!transaction) return false;
    await transaction.destroy();
    return true;
  }
}

module.exports = new CcTransactionService();
