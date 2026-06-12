const bcrypt = require('bcrypt');
const passport = require('passport');
const User = require('../models/User');

exports.getRegister = (req, res) => res.render('auth/register');
exports.getLogin = (req, res) => res.render('auth/login');

exports.postRegister = async (req, res, next) => {
  try {
    const { email, password, name } = req.body;
    if (!email || !password) return res.status(400).render('auth/register', { error: 'Email and password required' });
    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) return res.status(400).render('auth/register', { error: 'Email already taken' });
    const hash = await bcrypt.hash(password, 12);
    const user = await User.create({ email: email.toLowerCase(), passwordHash: hash, name });
    req.login(user, err => {
      if (err) return next(err);
      return res.redirect('/');
    });
  } catch (err) {
    next(err);
  }
};

exports.postLogin = (req, res, next) => {
  passport.authenticate('local', (err, user, info) => {
    if (err) return next(err);
    if (!user) return res.status(400).render('auth/login', { error: info && info.message });
    req.login(user, err2 => {
      if (err2) return next(err2);
      return res.redirect('/');
    });
  })(req, res, next);
};

exports.logout = (req, res, next) => {
  req.logout(err => {
    if (err) return next(err);
    req.session.destroy(() => res.redirect('/'));
  });
};
