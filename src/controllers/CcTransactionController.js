const CcTransactionService = require('../services/CcTransactionService');

class CcTransactionController {
  async index(req, res) {
    try {
      const transactions = await CcTransactionService.getAll();
      return res.json(transactions);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async show(req, res) {
    try {
      const { id } = req.params;
      const transaction = await CcTransactionService.getById(id);
      if (!transaction) return res.status(404).json({ error: 'CcTransaction not found' });
      return res.json(transaction);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async store(req, res) {
    try {
      const transaction = await CcTransactionService.create(req.body);
      return res.status(201).json(transaction);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const transaction = await CcTransactionService.update(id, req.body);
      if (!transaction) return res.status(404).json({ error: 'CcTransaction not found' });
      return res.json(transaction);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      const deleted = await CcTransactionService.delete(id);
      if (!deleted) return res.status(404).json({ error: 'CcTransaction not found' });
      return res.status(204).send();
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new CcTransactionController();
