const ProductStatusService = require('../services/ProductStatusService');

class ProductStatusController {
  async index(req, res) {
    try {
      const statuses = await ProductStatusService.getAll();
      return res.json(statuses);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async show(req, res) {
    try {
      const { id } = req.params;
      const status = await ProductStatusService.getById(id);
      if (!status) return res.status(404).json({ error: 'ProductStatus not found' });
      return res.json(status);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async store(req, res) {
    try {
      const status = await ProductStatusService.create(req.body);
      return res.status(201).json(status);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const status = await ProductStatusService.update(id, req.body);
      if (!status) return res.status(404).json({ error: 'ProductStatus not found' });
      return res.json(status);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      const deleted = await ProductStatusService.delete(id);
      if (!deleted) return res.status(404).json({ error: 'ProductStatus not found' });
      return res.status(204).send();
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new ProductStatusController();
