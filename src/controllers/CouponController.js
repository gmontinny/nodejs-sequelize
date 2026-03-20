const CouponService = require('../services/CouponService');

class CouponController {
  async index(req, res) {
    try {
      const coupons = await CouponService.getAll();
      return res.json(coupons);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async show(req, res) {
    try {
      const { id } = req.params;
      const coupon = await CouponService.getById(id);
      if (!coupon) return res.status(404).json({ error: 'Coupon not found' });
      return res.json(coupon);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async store(req, res) {
    try {
      const coupon = await CouponService.create(req.body);
      return res.status(201).json(coupon);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const coupon = await CouponService.update(id, req.body);
      if (!coupon) return res.status(404).json({ error: 'Coupon not found' });
      return res.json(coupon);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      const deleted = await CouponService.delete(id);
      if (!deleted) return res.status(404).json({ error: 'Coupon not found' });
      return res.status(204).send();
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new CouponController();
