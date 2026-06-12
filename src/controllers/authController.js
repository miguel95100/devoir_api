const passport = require('passport');
const User = require('../models/User');

/**
 * Affiche le formulaire d'inscription
 */
exports.getRegister = (req, res) => res.render('auth/register');

/**
 * Affiche le formulaire de login
 */
exports.getLogin = (req, res) => res.render('auth/login');

/**
 * POST /auth/register
 * - crée un utilisateur
 * - utilise la virtual `password` du modèle User (hook pre-save hachera le mot de passe)
 * - connecte l'utilisateur après création
 */
exports.postRegister = async (req, res, next) => {
  try {
    const { email, password, name, username } = req.body;
    if (!email || !password || !username) {
      return res.status(400).render('auth/register', { error: 'Username, email et password requis' });
    }

    // vérifier unicité email
    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) return res.status(400).render('auth/register', { error: 'Email déjà utilisé' });

    // construire l'utilisateur et affecter la propriété virtuelle `password`
    const user = new User({ email: email.toLowerCase(), name, username });
    user.password = password; // déclenchera le hash dans le hook pre-save
    await user.save();

    // login automatique après inscription
    req.login(user, err => {
      if (err) return next(err);
      // rediriger vers l'URL demandée initialement si présente
      const redirectTo = (req.session && req.session.returnTo) || '/';
      if (req.session) delete req.session.returnTo;
      return res.redirect(redirectTo);
    });
  } catch (err) {
    // handle duplicate key (email unique) errors
    if (err && err.code === 11000) {
      return res.status(400).render('auth/register', { error: 'Email déjà utilisé' });
    }
    next(err);
  }
};

/**
 * POST /auth/login
 * - authentifie via Passport Local
 * - sur succès : redirige vers `req.session.returnTo` si présent
 */
exports.postLogin = (req, res, next) => {
  passport.authenticate('local', (err, user, info) => {
    if (err) return next(err);
    if (!user) return res.status(400).render('auth/login', { error: info && info.message });
    req.login(user, err2 => {
      if (err2) return next(err2);
      const redirectTo = (req.session && req.session.returnTo) || '/';
      if (req.session) delete req.session.returnTo;
      return res.redirect(redirectTo);
    });
  })(req, res, next);
};

/**
 * POST /auth/logout
 * - déconnecte l'utilisateur et détruit la session
 */
exports.logout = (req, res, next) => {
  // passport 0.6: logout accepte un callback
  req.logout(err => {
    if (err) return next(err);
    if (req.session) {
      req.session.destroy(() => {
        res.clearCookie('connect.sid');
        return res.redirect('/');
      });
    } else {
      return res.redirect('/');
    }
  });
};
