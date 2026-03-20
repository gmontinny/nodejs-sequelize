const { Coupon, SalesOrder } = require('../models');

class CouponService {
  async getAll() {
    return await Coupon.findAll();
  }

  async getById(id) {
    return await Coupon.findByPk(id, { include: SalesOrder });
  }

  async create(data) {
    return await Coupon.create(data);
  }

  async update(id, data) {
    const coupon = await Coupon.findByPk(id);
    if (!coupon) return null;
    return await coupon.update(data);
  }

  async delete(id) {
    const coupon = await Coupon.findByPk(id);
    if (!coupon) return false;
    await coupon.destroy();
    return true;
  }
}

module.exports = new CouponService();
