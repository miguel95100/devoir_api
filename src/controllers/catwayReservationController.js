const mongoose = require('mongoose');
const Catway = require('../models/Catway');
const Reservation = require('../models/Reservation');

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
 * Charge le catway par son ID et renvoie une erreur standardisée si absent.
 */
async function loadCatway(catwayId, res) {
  if (!mongoose.Types.ObjectId.isValid(catwayId)) {
    jsonError(res, 'Identifiant de catway invalide', 400);
    return null;
  }

  const catway = await Catway.findById(catwayId);
  if (!catway) {
    jsonError(res, 'Catway introuvable', 404);
    return null;
  }

  return catway;
}

/**
 * Valide et convertit une valeur en Date.
 */
function parseDate(value, fieldName, res) {
  if (typeof value === 'undefined' || value === null) return null;
  const date = new Date(value);
  if (Number.isNaN(date.valueOf())) {
    jsonError(res, `La date ${fieldName} est invalide`, 400);
    return null;
  }
  return date;
}

/**
 * Vérifie s'il existe un conflit de réservation pour un catway donné.
 */
async function hasDateConflict(catwayNumber, startDate, endDate, excludeId = null) {
  const query = {
    catwayNumber,
    $and: [
      { startDate: { $lte: endDate } },
      { endDate: { $gte: startDate } }
    ]
  };

  if (excludeId) {
    query._id = { $ne: excludeId };
  }

  return Reservation.exists(query);
}

/**
 * GET /catways/:catwayId/reservations
 * Liste toutes les réservations du catway.
 */
exports.getAll = async (req, res, next) => {
  try {
    const catway = await loadCatway(req.params.catwayId, res);
    if (!catway) return;

    const reservations = await Reservation.find({ catwayNumber: catway.catwayNumber }).sort({ startDate: 1 });
    return jsonSuccess(res, reservations);
  } catch (err) {
    next(err);
  }
};

/**
 * GET /catways/:catwayId/reservations/:reservationId
 * Renvoie la réservation demandée pour ce catway.
 */
exports.getById = async (req, res, next) => {
  try {
    const catway = await loadCatway(req.params.catwayId, res);
    if (!catway) return;

    if (!mongoose.Types.ObjectId.isValid(req.params.reservationId)) {
      return jsonError(res, 'Identifiant de réservation invalide', 400);
    }

    const reservation = await Reservation.findOne({
      _id: req.params.reservationId,
      catwayNumber: catway.catwayNumber
    });

    if (!reservation) return jsonError(res, 'Réservation introuvable', 404);
    return jsonSuccess(res, reservation);
  } catch (err) {
    next(err);
  }
};

/**
 * POST /catways/:catwayId/reservations
 * Crée une nouvelle réservation si le catway existe et si les dates sont cohérentes.
 */
exports.create = async (req, res, next) => {
  try {
    const catway = await loadCatway(req.params.catwayId, res);
    if (!catway) return;

    const { clientName, boatName, startDate: startDateRaw, endDate: endDateRaw } = req.body;
    if (!clientName || !boatName || !startDateRaw || !endDateRaw) {
      return jsonError(res, 'clientName, boatName, startDate et endDate sont requis', 400);
    }

    const startDate = parseDate(startDateRaw, 'startDate', res);
    const endDate = parseDate(endDateRaw, 'endDate', res);
    if (!startDate || !endDate) return;

    if (endDate <= startDate) {
      return jsonError(res, 'La date de fin doit être strictement après la date de début', 400);
    }

    const conflict = await hasDateConflict(catway.catwayNumber, startDate, endDate);
    if (conflict) {
      return jsonError(res, 'Conflit de réservation : période déjà occupée', 409);
    }

    const reservation = new Reservation({
      catwayNumber: catway.catwayNumber,
      clientName,
      boatName,
      startDate,
      endDate
    });

    await reservation.save();
    return jsonSuccess(res, reservation, 201);
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(error => error.message);
      return jsonError(res, messages.join(', '), 400);
    }
    next(err);
  }
};

/**
 * PUT /catways/:catwayId/reservations/:reservationId
 * Met à jour les informations de la réservation en vérifiant les conflits.
 */
exports.update = async (req, res, next) => {
  try {
    const catway = await loadCatway(req.params.catwayId, res);
    if (!catway) return;

    if (!mongoose.Types.ObjectId.isValid(req.params.reservationId)) {
      return jsonError(res, 'Identifiant de réservation invalide', 400);
    }

    const reservation = await Reservation.findOne({
      _id: req.params.reservationId,
      catwayNumber: catway.catwayNumber
    });
    if (!reservation) return jsonError(res, 'Réservation introuvable', 404);

    const { clientName, boatName, startDate: startDateRaw, endDate: endDateRaw } = req.body;

    if (clientName !== undefined) reservation.clientName = clientName;
    if (boatName !== undefined) reservation.boatName = boatName;

    const startDate = startDateRaw !== undefined ? parseDate(startDateRaw, 'startDate', res) : reservation.startDate;
    const endDate = endDateRaw !== undefined ? parseDate(endDateRaw, 'endDate', res) : reservation.endDate;
    if ((startDateRaw !== undefined && !startDate) || (endDateRaw !== undefined && !endDate)) return;

    if (endDate <= startDate) {
      return jsonError(res, 'La date de fin doit être strictement après la date de début', 400);
    }

    const conflict = await hasDateConflict(
      catway.catwayNumber,
      startDate,
      endDate,
      reservation._id
    );

    if (conflict) {
      return jsonError(res, 'Conflit de réservation : période déjà occupée', 409);
    }

    reservation.startDate = startDate;
    reservation.endDate = endDate;
    await reservation.save();
    return jsonSuccess(res, reservation);
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(error => error.message);
      return jsonError(res, messages.join(', '), 400);
    }
    next(err);
  }
};

/**
 * DELETE /catways/:catwayId/reservations/:reservationId
 * Supprime une réservation existante.
 */
exports.remove = async (req, res, next) => {
  try {
    const catway = await loadCatway(req.params.catwayId, res);
    if (!catway) return;

    if (!mongoose.Types.ObjectId.isValid(req.params.reservationId)) {
      return jsonError(res, 'Identifiant de réservation invalide', 400);
    }

    const reservation = await Reservation.findOneAndDelete({
      _id: req.params.reservationId,
      catwayNumber: catway.catwayNumber
    });
    if (!reservation) return jsonError(res, 'Réservation introuvable', 404);

    return jsonSuccess(res, { message: 'Réservation supprimée avec succès' });
  } catch (err) {
    next(err);
  }
};
