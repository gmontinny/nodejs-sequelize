const { Customer } = require('../models');

class CustomerService {
  async getAll() {
    return await Customer.findAll({ include: { all: true } });
  }

  async getById(id) {
    return await Customer.findByPk(id, { include: { all: true } });
  }

  async create(data) {
    return await Customer.create(data);
  }

  async update(id, data) {
    const customer = await Customer.findByPk(id);
    if (!customer) return null;
    return await customer.update(data);
  }

  async delete(id) {
    const customer = await Customer.findByPk(id);
    if (!customer) return false;
    await customer.destroy();
    return true;
  }
}

module.exports = new CustomerService();
