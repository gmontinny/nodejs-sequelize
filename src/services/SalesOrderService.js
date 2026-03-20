const { SalesOrder, User, Coupon, Session, OrderProduct, CcTransaction } = require('../models');

class SalesOrderService {
  async getAll() {
    return await SalesOrder.findAll({
      include: [
        { model: User, attributes: ['id', 'first_name', 'last_name', 'email'] },
        { model: Coupon }
      ]
    });
  }

  async getById(id) {
    return await SalesOrder.findByPk(id, {
      include: [
        { model: User, attributes: ['id', 'first_name', 'last_name', 'email'] },
        { model: Coupon },
        { model: Session },
        { model: OrderProduct },
        { model: CcTransaction }
      ]
    });
  }

  async create(data) {
    return await SalesOrder.create(data);
  }

  async update(id, data) {
    const order = await SalesOrder.findByPk(id);
    if (!order) return null;
    return await order.update(data);
  }

  async delete(id) {
    const order = await SalesOrder.findByPk(id);
    if (!order) return false;
    await order.destroy();
    return true;
  }
}

module.exports = new SalesOrderService();
