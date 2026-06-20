const rateLimit = require('express-rate-limit');

const rateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100,
  message: { error: 'Muitas requisições, tente novamente em breve' },
  standardHeaders: true,
  legacyHeaders: false,
});

module.exports = { rateLimiter };