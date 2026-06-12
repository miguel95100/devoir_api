const User = require('../models/User');

/**
 * Réponse JSON standardisée pour les succès.
 */
function jsonSuccess(res, data, status = 200) {
  return res.status(status).json({ success: true, data });
}

/**
 * Réponse JSON standardisée pour les erreurs.
 */
function jsonError(res, message, status = 400) {
  return res.status(status).json({ success: false, error: message });
}

/**
 * GET /users
 * Liste paginée des utilisateurs.
 */
exports.getAll = async (req, res, next) => {
  try {
    const { page, limit, skip } = req.pagination;
    const [users, total] = await Promise.all([
      User.find()
        .select('-passwordHash')
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 }),
      User.countDocuments()
    ]);

    const totalPages = Math.ceil(total / limit);
    return jsonSuccess(res, {
      meta: { total, page, limit, totalPages },
      users
    });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /users/:email
 * Récupère un utilisateur par email.
 */
exports.getByEmail = async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.params.email.toLowerCase() }).select('-passwordHash');
    if (!user) return jsonError(res, 'Utilisateur introuvable', 404);
    return jsonSuccess(res, user);
  } catch (err) {
    next(err);
  }
};

/**
 * POST /users
 * Crée un nouvel utilisateur avec hashage de mot de passe.
 */
exports.create = async (req, res, next) => {
  try {
    const { username, email, password, name, role } = req.body;
    const normalizedEmail = email.toLowerCase();

    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return jsonError(res, 'Email déjà utilisé', 409);
    }

    const user = new User({ username, email: normalizedEmail, name, role });
    user.password = password;
    await user.save();

    const sanitized = user.toJSON();
    return jsonSuccess(res, sanitized, 201);
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(error => error.message);
      return jsonError(res, messages.join(', '), 400);
    }
    next(err);
  }
};

/**
 * PUT /users/:email
 * Met à jour les informations d'un utilisateur existant.
 */
exports.update = async (req, res, next) => {
  try {
    const emailParam = req.params.email.toLowerCase();
    const { username, name, password, role, email } = req.body;

    if (email && email.toLowerCase() !== emailParam) {
      return jsonError(res, 'L\'email ne peut pas être modifié via cette route', 400);
    }

    const user = await User.findOne({ email: emailParam });
    if (!user) return jsonError(res, 'Utilisateur introuvable', 404);

    if (username !== undefined) user.username = username;
    if (name !== undefined) user.name = name;
    if (role !== undefined) user.role = role;
    if (password !== undefined) user.password = password;

    await user.save();
    const sanitized = user.toJSON();
    return jsonSuccess(res, sanitized);
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(error => error.message);
      return jsonError(res, messages.join(', '), 400);
    }
    if (err.code === 11000) {
      return jsonError(res, 'Email déjà utilisé', 409);
    }
    next(err);
  }
};

/**
 * DELETE /users/:email
 * Supprime un utilisateur par email.
 */
exports.remove = async (req, res, next) => {
  try {
    const email = req.params.email.toLowerCase();
    const user = await User.findOneAndDelete({ email });
    if (!user) return jsonError(res, 'Utilisateur introuvable', 404);
    return jsonSuccess(res, { message: 'Utilisateur supprimé avec succès' });
  } catch (err) {
    next(err);
  }
};
