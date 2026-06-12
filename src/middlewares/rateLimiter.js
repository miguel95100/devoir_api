const rateLimit = require('express-rate-limit');

/**
 * Limiteur global pour toutes les routes non sensibles.
 */
const globalLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: 'Trop de requêtes, réessayez dans une minute.'
});

/**
 * Limiteur pour les pages d'authentification.
 * Protège contre les attaques par force brute sur login/register.
 */
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: 'Trop de tentatives d\'authentification, réessayez plus tard.'
});

module.exports = { globalLimiter, authLimiter };
