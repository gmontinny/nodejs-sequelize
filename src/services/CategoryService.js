const { Category, Product } = require('../models');

class CategoryService {
  async getAll() {
    return await Category.findAll({
      include: [
        { model: Category, as: 'subcategories' },
        { model: Category, as: 'parentCategory' }
      ]
    });
  }

  async getById(id) {
    return await Category.findByPk(id, {
      include: [
        { model: Category, as: 'subcategories' },
        { model: Category, as: 'parentCategory' },
        { model: Product }
      ]
    });
  }

  async create(data) {
    return await Category.create(data);
  }

  async update(id, data) {
    const category = await Category.findByPk(id);
    if (!category) return null;
    return await category.update(data);
  }

  async delete(id) {
    const category = await Category.findByPk(id);
    if (!category) return false;
    await category.destroy();
    return true;
  }
}

module.exports = new CategoryService();
