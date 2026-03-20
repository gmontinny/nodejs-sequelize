const jwt = require('jsonwebtoken');
const { User, RefreshToken } = require('../models');
const { v4: uuidv4 } = require('uuid');

class AuthService {
  async register(userData) {
    const { email, first_name, last_name, password, active } = userData;
    const userExists = await User.findOne({ where: { email } });
    
    if (userExists) {
      throw new Error('Usuário já cadastrado');
    }

    const user = await User.create({
      email,
      first_name,
      last_name,
      password,
      active
    });
    return {
      id: user.id,
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
    };
  }

  async login(email, password) {
    const user = await User.findOne({ where: { email } });

    if (!user) {
      throw new Error('Usuário não encontrado');
    }

    if (!(await user.checkPassword(password))) {
      throw new Error('Senha inválida');
    }

    const { id, first_name, last_name } = user;

    const token = jwt.sign({ id }, process.env.JWT_SECRET, {
      expiresIn: '15m',
    });

    const refreshToken = uuidv4();
    const expires_at = new Date();
    expires_at.setDate(expires_at.getDate() + 7); // 7 dias

    await RefreshToken.create({
      token: refreshToken,
      user_id: id,
      expires_at
    });

    return {
      user: { id, first_name, last_name, email },
      token,
      refreshToken
    };
  }

  async refreshToken(token) {
    const refreshToken = await RefreshToken.findOne({ where: { token } });

    if (!refreshToken) {
      throw new Error('Refresh Token inválido');
    }

    if (new Date() > refreshToken.expires_at) {
      await refreshToken.destroy();
      throw new Error('Refresh Token expirado');
    }

    const user = await User.findByPk(refreshToken.user_id);

    if (!user) {
      throw new Error('Usuário não encontrado');
    }

    const { id, first_name, last_name, email } = user;

    const newToken = jwt.sign({ id }, process.env.JWT_SECRET, {
      expiresIn: '15m',
    });

    return {
      user: { id, first_name, last_name, email },
      token: newToken,
      refreshToken: refreshToken.token
    };
  }
}

module.exports = new AuthService();