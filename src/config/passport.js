/**
 * Passport configuration using LocalStrategy.
 * - serializes user id in session
 * - deserializes by fetching user from DB (without passwordHash)
 * - uses User.comparePassword() to verify credentials
 */
const LocalStrategy = require('passport-local').Strategy;
const User = require('../models/User');

function configure(passport) {
  // serialize only the user id into the session
  passport.serializeUser((user, done) => done(null, user.id));

  // deserialize by loading the user object (exclude sensitive fields)
  passport.deserializeUser(async (id, done) => {
    try {
      // Exclude passwordHash via projection in findById
      const user = await User.findById(id).select('-passwordHash');
      done(null, user);
    } catch (err) {
      done(err);
    }
  });

  // Local strategy: authenticate using email + password
  passport.use(
    new LocalStrategy({ usernameField: 'email', passwordField: 'password' }, async (email, password, done) => {
      try {
        if (!email) return done(null, false, { message: 'Email requis' });
        // find user by lowercase email
        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user) return done(null, false, { message: 'Email ou mot de passe incorrect' });
        // use model method to compare password => abstracts bcrypt details
        const match = await user.comparePassword(password);
        if (!match) return done(null, false, { message: 'Email ou mot de passe incorrect' });
        if (!user.isActive) return done(null, false, { message: 'Compte inactif' });
        return done(null, user);
      } catch (err) {
        return done(err);
      }
    })
  );
}

module.exports = configure;
