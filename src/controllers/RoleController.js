const RoleService = require('../services/RoleService');

class RoleController {
  async index(req, res) {
    try {
      const roles = await RoleService.getAll();
      return res.json(roles);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async show(req, res) {
    try {
      const { id } = req.params;
      const role = await RoleService.getById(id);
      if (!role) return res.status(404).json({ error: 'Role not found' });
      return res.json(role);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async store(req, res) {
    try {
      const role = await RoleService.create(req.body);
      return res.status(201).json(role);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const role = await RoleService.update(id, req.body);
      if (!role) return res.status(404).json({ error: 'Role not found' });
      return res.json(role);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      const deleted = await RoleService.delete(id);
      if (!deleted) return res.status(404).json({ error: 'Role not found' });
      return res.status(204).send();
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new RoleController();
