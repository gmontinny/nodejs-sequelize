const OrderProductService = require('../services/OrderProductService');

class OrderProductController {
  async index(req, res) {
    try {
      const orderProducts = await OrderProductService.getAll();
      return res.json(orderProducts);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async show(req, res) {
    try {
      const { id } = req.params;
      const orderProduct = await OrderProductService.getById(id);
      if (!orderProduct) return res.status(404).json({ error: 'OrderProduct not found' });
      return res.json(orderProduct);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async store(req, res) {
    try {
      const orderProduct = await OrderProductService.create(req.body);
      return res.status(201).json(orderProduct);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const orderProduct = await OrderProductService.update(id, req.body);
      if (!orderProduct) return res.status(404).json({ error: 'OrderProduct not found' });
      return res.json(orderProduct);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      const deleted = await OrderProductService.delete(id);
      if (!deleted) return res.status(404).json({ error: 'OrderProduct not found' });
      return res.status(204).send();
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new OrderProductController();
