/**
 * @openapi
 * tags:
 *   - name: Reservations
 *     description: Gestion des réservations liées à un catway
 */
const express = require('express');
const router = express.Router({ mergeParams: true });
const catwayReservationController = require('../controllers/catwayReservationController');

// Route REST pour les réservations liées à un catway
/**
 * @openapi
 * /catways/{catwayId}/reservations:
 *   get:
 *     tags:
 *       - Reservations
 *     summary: Liste les réservations d'un catway
 *     parameters:
 *       - in: path
 *         name: catwayId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Liste des réservations
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Reservation'
 */
router.get('/', catwayReservationController.getAll);

/**
 * @openapi
 * /catways/{catwayId}/reservations/{reservationId}:
 *   get:
 *     tags:
 *       - Reservations
 *     summary: Récupère une réservation d'un catway
 *     parameters:
 *       - in: path
 *         name: catwayId
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: reservationId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Réservation trouvée
 *       404:
 *         description: Réservation introuvable
 */
router.get('/:reservationId', catwayReservationController.getById);

/**
 * @openapi
 * /catways/{catwayId}/reservations:
 *   post:
 *     tags:
 *       - Reservations
 *     summary: Crée une réservation pour un catway
 *     parameters:
 *       - in: path
 *         name: catwayId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ReservationCreate'
 *     responses:
 *       201:
 *         description: Réservation créée
 *       400:
 *         description: Requête invalide
 */
router.post('/', catwayReservationController.create);

/**
 * @openapi
 * /catways/{catwayId}/reservations/{reservationId}:
 *   put:
 *     tags:
 *       - Reservations
 *     summary: Met à jour une réservation
 *     parameters:
 *       - in: path
 *         name: catwayId
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: reservationId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ReservationCreate'
 *     responses:
 *       200:
 *         description: Réservation mise à jour
 *       404:
 *         description: Réservation introuvable
 */
router.put('/:reservationId', catwayReservationController.update);

/**
 * @openapi
 * /catways/{catwayId}/reservations/{reservationId}:
 *   delete:
 *     tags:
 *       - Reservations
 *     summary: Supprime une réservation d'un catway
 *     parameters:
 *       - in: path
 *         name: catwayId
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: reservationId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Réservation supprimée
 *       404:
 *         description: Réservation introuvable
 */
router.delete('/:reservationId', catwayReservationController.remove);

module.exports = router;
