/**
 * Middleware `isAuthenticated`
 * - Vérifie que l'utilisateur est connecté via `req.isAuthenticated()` (Passport)
 * - Si connecté : next()
 * - Sinon : sauvegarde l'URL demandée dans `req.session.returnTo` et redirige vers la page de login
 */
module.exports = function isAuthenticated(req, res, next) {
  if (req.isAuthenticated && req.isAuthenticated()) return next();

  // Sauvegarde l'URL demandée pour redirection après login
  if (req.session) req.session.returnTo = req.originalUrl || req.url;
  return res.redirect('/auth/login');
};
