const { ProductStatus, Product } = require('../models');

class ProductStatusService {
  async getAll() {
    return await ProductStatus.findAll();
  }

  async getById(id) {
    return await ProductStatus.findByPk(id, { include: Product });
  }

  async create(data) {
    return await ProductStatus.create(data);
  }

  async update(id, data) {
    const status = await ProductStatus.findByPk(id);
    if (!status) return null;
    return await status.update(data);
  }

  async delete(id) {
    const status = await ProductStatus.findByPk(id);
    if (!status) return false;
    await status.destroy();
    return true;
  }
}

module.exports = new ProductStatusService();
