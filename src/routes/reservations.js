/**
 * @openapi
 * tags:
 *   - name: Reservations
 *     description: Gestion des réservations globales
 */
const express = require('express');
const router = express.Router();
const reservationController = require('../controllers/reservationController');
const isAuthenticated = require('../middlewares/isAuthenticated');

/**
 * @openapi
 * /reservations:
 *   get:
 *     tags:
 *       - Reservations
 *     summary: Récupère les réservations pour l'utilisateur courant
 *     security:
 *       - cookieAuth: []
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
 *       401:
 *         description: Authentification requise
 */
router.get('/', isAuthenticated, reservationController.index);

/**
 * @openapi
 * /reservations:
 *   post:
 *     tags:
 *       - Reservations
 *     summary: Crée une réservation pour l'utilisateur courant
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [catwayId, startDate, endDate]
 *             properties:
 *               catwayId:
 *                 type: string
 *                 example: '649193b7f3e0a820f0c05c9a'
 *               startDate:
 *                 type: string
 *                 format: date-time
 *                 example: '2026-07-01T09:00:00.000Z'
 *               endDate:
 *                 type: string
 *                 format: date-time
 *                 example: '2026-07-04T18:00:00.000Z'
 *     responses:
 *       302:
 *         description: Redirection après création de réservation
 *       401:
 *         description: Authentification requise
 */
router.post('/', isAuthenticated, reservationController.create);

module.exports = router;
