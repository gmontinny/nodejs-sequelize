const rateLimit = require('express-rate-limit');

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // Limita cada IP a 100 requisições por janela (por 15 minutos)
  message: {
    status: 429,
    message: 'Muitas requisições originadas deste IP, por favor tente novamente após 15 minutos.'
  },
  standardHeaders: true, // Retorna informações do limite nos headers `RateLimit-*`
  legacyHeaders: false, // Desativa os headers `X-RateLimit-*`
});

// Limiter mais rigoroso para rotas de autenticação
const authLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hora
  max: 10, // Limita cada IP a 10 tentativas de login/registro por hora
  message: {
    status: 429,
    message: 'Muitas tentativas de login/registro a partir deste IP, tente novamente após uma hora.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

module.exports = {
  apiLimiter,
  authLimiter
};
