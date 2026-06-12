const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

// Nombre de rounds pour bcrypt (coût). 12 est un bon compromis sécurité / perf.
const SALT_ROUNDS = 12;

/**
 * Schéma User
 * - `username` : obligatoire
 * - `email` : obligatoire, unique, validé
 * - `passwordHash` : stocke le hash bcrypt (ne pas stocker le mot de passe en clair)
 */
const UserSchema = new mongoose.Schema(
  {
    username: { type: String, required: [true, 'Le username est requis'], trim: true },
    email: {
      type: String,
      required: [true, 'L\'email est requis'],
      unique: true,
      lowercase: true,
      trim: true,
      // validation simple du format email
      match: [/.+@.+\..+/, 'Email invalide']
    },
    // passwordHash contient le hash bcrypt; champs requis géré via validation
    passwordHash: { type: String },
    name: { type: String, default: '' },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    isActive: { type: Boolean, default: true },
    profile: {
      phone: String,
      avatarUrl: String
    }
  },
  { timestamps: true }
);

/**
 * Champ virtuel `password` :
 * - Permet de définir le mot de passe en clair via `user.password = '...'`.
 * - Le mot de passe n'est pas stocké; il est validé et haché dans un hook pre-save.
 */
UserSchema.virtual('password')
  .set(function (pwd) {
    // stocke temporairement le mot de passe en mémoire pour validation + hash
    this._password = pwd;
  })
  .get(function () {
    return this._password;
  });

/**
 * Validation avant sauvegarde :
 * - Le mot de passe est obligatoire pour les nouveaux utilisateurs
 * - Le mot de passe doit faire au moins 8 caractères
 */
UserSchema.pre('validate', function (next) {
  // si le document est nouveau et qu'aucun password n'est fourni, invalide
  if (this.isNew && !this._password && !this.passwordHash) {
    this.invalidate('password', 'Le mot de passe est requis');
  }

  if (this._password && this._password.length < 8) {
    this.invalidate('password', 'Le mot de passe doit contenir au moins 8 caractères');
  }

  next();
});

/**
 * Hook pre-save : si un mot de passe clair a été fourni, le hacher avant sauvegarde.
 */
UserSchema.pre('save', async function (next) {
  try {
    // si aucun mot de passe en clair fourni ou pas modifié, rien à faire
    if (!this._password) return next();

    // génère le hash et le stocke dans passwordHash
    const hash = await bcrypt.hash(this._password, SALT_ROUNDS);
    this.passwordHash = hash;

    // ne conserve pas le mot de passe en clair
    this._password = undefined;
    next();
  } catch (err) {
    next(err);
  }
});

/**
 * Méthode d'instance pour comparer un mot de passe en clair au hash stocké.
 * Retourne une Promise<boolean>.
 */
UserSchema.methods.comparePassword = async function (candidatePassword) {
  if (!this.passwordHash) return false;
  return bcrypt.compare(candidatePassword, this.passwordHash);
};

/**
 * toJSON : supprime les champs sensibles lors de la sérialisation (ex : envoi au client)
 */
UserSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.passwordHash;
  return obj;
};

module.exports = mongoose.model('User', UserSchema);
