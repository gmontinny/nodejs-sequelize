const TagService = require('../services/TagService');

class TagController {
  async index(req, res) {
    try {
      const tags = await TagService.getAll();
      return res.json(tags);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async show(req, res) {
    try {
      const { id } = req.params;
      const tag = await TagService.getById(id);
      if (!tag) {
        return res.status(404).json({ error: 'Tag not found' });
      }
      return res.json(tag);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async store(req, res) {
    try {
      const tag = await TagService.create(req.body);
      return res.status(201).json(tag);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const tag = await TagService.update(id, req.body);
      if (!tag) {
        return res.status(404).json({ error: 'Tag not found' });
      }
      return res.json(tag);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      const deleted = await TagService.delete(id);
      if (!deleted) {
        return res.status(404).json({ error: 'Tag not found' });
      }
      return res.status(204).send();
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new TagController();
