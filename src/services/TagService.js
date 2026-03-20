const { Tag, Product } = require('../models');

class TagService {
  async getAll() {
    return await Tag.findAll();
  }

  async getById(id) {
    return await Tag.findByPk(id, { include: Product });
  }

  async create(data) {
    return await Tag.create(data);
  }

  async update(id, data) {
    const tag = await Tag.findByPk(id);
    if (!tag) return null;
    return await tag.update(data);
  }

  async delete(id) {
    const tag = await Tag.findByPk(id);
    if (!tag) return false;
    await tag.destroy();
    return true;
  }
}

module.exports = new TagService();
