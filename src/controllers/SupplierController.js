const SupplierService = require('../services/SupplierService');

class SupplierController {
  async index(req, res) {
    try {
      const suppliers = await SupplierService.getAll();
      return res.json(suppliers);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async show(req, res) {
    try {
      const { id } = req.params;
      const supplier = await SupplierService.getById(id);
      if (!supplier) {
        return res.status(404).json({ error: 'Supplier not found' });
      }
      return res.json(supplier);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async store(req, res) {
    try {
      const supplier = await SupplierService.create(req.body);
      return res.status(201).json(supplier);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const supplier = await SupplierService.update(id, req.body);
      if (!supplier) {
        return res.status(404).json({ error: 'Supplier not found' });
      }
      return res.json(supplier);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      const deleted = await SupplierService.delete(id);
      if (!deleted) {
        return res.status(404).json({ error: 'Supplier not found' });
      }
      return res.status(204).send();
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new SupplierController();
