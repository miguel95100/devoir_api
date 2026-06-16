/**
 * @openapi
 * tags:
 *   - name: Auth
 *     description: Gestion de l'authentification et des sessions
 */
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authLimiter } = require('../middlewares/rateLimiter');

// Appliquer un rate limiter aux routes d'authentification
router.use(authLimiter);

/**
 * @openapi
 * /auth/register:
 *   get:
 *     tags:
 *       - Auth
 *     summary: Affiche le formulaire d'inscription
 *     responses:
 *       200:
 *         description: Formulaire d'inscription retourné
 */
router.get('/register', authController.getRegister);

/**
 * @openapi
 * /auth/register:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Crée un nouvel utilisateur
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AuthRegister'
 *     responses:
 *       201:
 *         description: Utilisateur créé
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/User'
 *       400:
 *         description: Requête invalide
 */
router.post('/register', authController.postRegister);

/**
 * @openapi
 * /auth/login:
 *   get:
 *     tags:
 *       - Auth
 *     summary: Affiche le formulaire de connexion
 *     responses:
 *       200:
 *         description: Formulaire de connexion retourné
 */
router.get('/login', authController.getLogin);

/**
 * @openapi
 * /auth/login:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Authentifie un utilisateur
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AuthLogin'
 *     responses:
 *       200:
 *         description: Authentification réussie
 *       400:
 *         description: Identifiants invalides
 */
router.post('/login', authController.postLogin);

/**
 * @openapi
 * /auth/logout:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Déconnecte l'utilisateur courant
 *     responses:
 *       200:
 *         description: Déconnexion réussie
 *       401:
 *         description: Utilisateur non connecté
 */
// logout via POST pour éviter CSRF par lien simple
router.post('/logout', authController.logout);

module.exports = router;
