const { OrderProduct, SalesOrder } = require('../models');

class OrderProductService {
  async getAll() {
    return await OrderProduct.findAll({ include: SalesOrder });
  }

  async getById(id) {
    return await OrderProduct.findByPk(id, { include: SalesOrder });
  }

  async create(data) {
    return await OrderProduct.create(data);
  }

  async update(id, data) {
    const orderProduct = await OrderProduct.findByPk(id);
    if (!orderProduct) return null;
    return await orderProduct.update(data);
  }

  async delete(id) {
    const orderProduct = await OrderProduct.findByPk(id);
    if (!orderProduct) return false;
    await orderProduct.destroy();
    return true;
  }
}

module.exports = new OrderProductService();
