const { Address } = require('../models');

class AddressService {
  async getAll() {
    return await Address.findAll({ include: { all: true } });
  }

  async getById(id) {
    return await Address.findByPk(id, { include: { all: true } });
  }

  async create(data) {
    return await Address.create(data);
  }

  async update(id, data) {
    const address = await Address.findByPk(id);
    if (!address) return null;
    return await address.update(data);
  }

  async delete(id) {
    const address = await Address.findByPk(id);
    if (!address) return false;
    await address.destroy();
    return true;
  }
}

module.exports = new AddressService();
