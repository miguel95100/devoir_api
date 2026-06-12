const Catway = require('../models/Catway');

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
 * GET /catways
 * Retourne la liste des catways.
 */
exports.getAll = async (req, res, next) => {
  try {
    const catways = await Catway.find();
    return jsonSuccess(res, catways);
  } catch (err) {
    next(err);
  }
};

/**
 * GET /catways/:id
 * Retourne un catway par son identifiant.
 */
exports.getById = async (req, res, next) => {
  try {
    const catway = await Catway.findById(req.params.id);
    if (!catway) return jsonError(res, 'Catway introuvable', 404);
    return jsonSuccess(res, catway);
  } catch (err) {
    next(err);
  }
};

/**
 * POST /catways
 * Crée un nouveau catway.
 */
exports.create = async (req, res, next) => {
  try {
    const { catwayNumber, catwayType, catwayState } = req.body;

    if (typeof catwayNumber === 'undefined' || typeof catwayType === 'undefined') {
      return jsonError(res, 'catwayNumber et catwayType sont requis', 400);
    }

    const catway = new Catway({ catwayNumber, catwayType, catwayState });
    await catway.save();

    return jsonSuccess(res, catway, 201);
  } catch (err) {
    if (err.code === 11000) {
      return jsonError(res, 'catwayNumber doit être unique', 409);
    }
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(e => e.message);
      return jsonError(res, messages.join(', '), 400);
    }
    next(err);
  }
};

/**
 * PUT /catways/:id
 * Met à jour uniquement `catwayState`. catwayNumber et catwayType sont immuables.
 */
exports.update = async (req, res, next) => {
  try {
    const { catwayState, catwayNumber, catwayType, ...rest } = req.body;

    // Ne pas autoriser la modification de catwayNumber et catwayType.
    if (typeof catwayNumber !== 'undefined' || typeof catwayType !== 'undefined') {
      return jsonError(res, 'catwayNumber et catwayType ne peuvent pas être modifiés', 400);
    }

    // Rejeter tout champ supplémentaire non autorisé.
    const forbiddenFields = Object.keys(rest).filter(key => key !== 'catwayState');
    if (forbiddenFields.length > 0) {
      return jsonError(res, `Champs non autorisés à la mise à jour : ${forbiddenFields.join(', ')}`);
    }

    const catway = await Catway.findById(req.params.id);
    if (!catway) return jsonError(res, 'Catway introuvable', 404);

    if (typeof catwayState !== 'undefined') {
      catway.catwayState = catwayState;
    }

    await catway.save();
    return jsonSuccess(res, catway);
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(e => e.message);
      return jsonError(res, messages.join(', '), 400);
    }
    next(err);
  }
};

/**
 * DELETE /catways/:id
 * Supprime un catway existant.
 */
exports.remove = async (req, res, next) => {
  try {
    const catway = await Catway.findByIdAndDelete(req.params.id);
    if (!catway) return jsonError(res, 'Catway introuvable', 404);
    return jsonSuccess(res, { message: 'Catway supprimé avec succès' });
  } catch (err) {
    next(err);
  }
};
