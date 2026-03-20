const { User, Role } = require('../models');

class UserService {
  async getAll() {
    return await User.findAll({ 
      attributes: { exclude: ['password'] },
      include: Role 
    });
  }

  async getById(id) {
    return await User.findByPk(id, { 
      attributes: { exclude: ['password'] },
      include: Role 
    });
  }

  async create(data) {
    return await User.create(data);
  }

  async update(id, data) {
    const user = await User.findByPk(id);
    if (!user) return null;
    return await user.update(data);
  }

  async delete(id) {
    const user = await User.findByPk(id);
    if (!user) return false;
    await user.destroy();
    return true;
  }
}

module.exports = new UserService();
