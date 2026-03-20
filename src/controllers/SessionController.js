const SessionService = require('../services/SessionService');

class SessionController {
  async index(req, res) {
    try {
      const sessions = await SessionService.getAll();
      return res.json(sessions);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async show(req, res) {
    try {
      const { id } = req.params;
      const session = await SessionService.getById(id);
      if (!session) return res.status(404).json({ error: 'Session not found' });
      return res.json(session);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async store(req, res) {
    try {
      const session = await SessionService.create(req.body);
      return res.status(201).json(session);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const session = await SessionService.update(id, req.body);
      if (!session) return res.status(404).json({ error: 'Session not found' });
      return res.json(session);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      const deleted = await SessionService.delete(id);
      if (!deleted) return res.status(404).json({ error: 'Session not found' });
      return res.status(204).send();
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new SessionController();
