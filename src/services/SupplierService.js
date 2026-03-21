const { Supplier } = require('../models');

class SupplierService {
  async getAll() {
    return await Supplier.findAll({ include: { all: true } });
  }

  async getById(id) {
    return await Supplier.findByPk(id, { include: { all: true } });
  }

  async create(data) {
    return await Supplier.create(data);
  }

  async update(id, data) {
    const supplier = await Supplier.findByPk(id);
    if (!supplier) return null;
    return await supplier.update(data);
  }

  async delete(id) {
    const supplier = await Supplier.findByPk(id);
    if (!supplier) return false;
    await supplier.destroy();
    return true;
  }
}

module.exports = new SupplierService();
