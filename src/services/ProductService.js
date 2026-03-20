const { Product } = require('../models');

class ProductService {
  async getAll() {
    return await Product.findAll({ include: { all: true } });
  }

  async getById(id) {
    return await Product.findByPk(id, { include: { all: true } });
  }

  async create(data) {
    return await Product.create(data);
  }

  async update(id, data) {
    const product = await Product.findByPk(id);
    if (!product) return null;
    return await product.update(data);
  }

  async delete(id) {
    const product = await Product.findByPk(id);
    if (!product) return false;
    await product.destroy();
    return true;
  }
}

module.exports = new ProductService();
