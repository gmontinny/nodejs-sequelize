const { Role, User } = require('../models');

class RoleService {
  async getAll() {
    return await Role.findAll({
      include: { model: User, attributes: ['id', 'email', 'first_name', 'last_name'] }
    });
  }

  async getById(id) {
    return await Role.findByPk(id, {
      include: { model: User, attributes: ['id', 'email', 'first_name', 'last_name'] }
    });
  }

  async create(data) {
    return await Role.create(data);
  }

  async update(id, data) {
    const role = await Role.findByPk(id);
    if (!role) return null;
    return await role.update(data);
  }

  async delete(id) {
    const role = await Role.findByPk(id);
    if (!role) return false;
    await role.destroy();
    return true;
  }
}

module.exports = new RoleService();
