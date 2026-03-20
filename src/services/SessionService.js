const { Session, SalesOrder } = require('../models');

class SessionService {
  async getAll() {
    return await Session.findAll();
  }

  async getById(id) {
    return await Session.findByPk(id, { include: SalesOrder });
  }

  async create(data) {
    return await Session.create(data);
  }

  async update(id, data) {
    const session = await Session.findByPk(id);
    if (!session) return null;
    return await session.update(data);
  }

  async delete(id) {
    const session = await Session.findByPk(id);
    if (!session) return false;
    await session.destroy();
    return true;
  }
}

module.exports = new SessionService();
