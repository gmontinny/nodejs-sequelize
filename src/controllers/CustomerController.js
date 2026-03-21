const CustomerService = require('../services/CustomerService');

class CustomerController {
  async index(req, res) {
    try {
      const customers = await CustomerService.getAll();
      return res.json(customers);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async show(req, res) {
    try {
      const { id } = req.params;
      const customer = await CustomerService.getById(id);
      if (!customer) {
        return res.status(404).json({ error: 'Customer not found' });
      }
      return res.json(customer);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async store(req, res) {
    try {
      const customer = await CustomerService.create(req.body);
      return res.status(201).json(customer);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const customer = await CustomerService.update(id, req.body);
      if (!customer) {
        return res.status(404).json({ error: 'Customer not found' });
      }
      return res.json(customer);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      const deleted = await CustomerService.delete(id);
      if (!deleted) {
        return res.status(404).json({ error: 'Customer not found' });
      }
      return res.status(204).send();
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new CustomerController();
