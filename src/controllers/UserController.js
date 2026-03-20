const UserService = require('../services/UserService');

class UserController {
  async index(req, res) {
    try {
      const users = await UserService.getAll();
      return res.json(users);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async show(req, res) {
    try {
      const { id } = req.params;
      const user = await UserService.getById(id);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      return res.json(user);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async store(req, res) {
    try {
      const user = await UserService.create(req.body);
      const { id, first_name, last_name, email, active } = user;
      return res.status(201).json({ id, first_name, last_name, email, active });
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const user = await UserService.update(id, req.body);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      const { first_name, last_name, email, active } = user;
      return res.json({ id, first_name, last_name, email, active });
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      const deleted = await UserService.delete(id);
      if (!deleted) {
        return res.status(404).json({ error: 'User not found' });
      }
      return res.status(204).send();
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new UserController();
