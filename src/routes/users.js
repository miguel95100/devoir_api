/**
 * @openapi
 * tags:
 *   - name: Users
 *     description: Opérations CRUD sur les utilisateurs
 */
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { validateUserCreate, validateUserUpdate } = require('../middlewares/validateUserPayload');
const pagination = require('../middlewares/pagination');
const validateUserEmail = require('../middlewares/validateUserEmail');

/**
 * @openapi
 * /users:
 *   get:
 *     tags:
 *       - Users
 *     summary: Liste paginée des utilisateurs
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *     responses:
 *       200:
 *         description: Liste des utilisateurs
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     meta:
 *                       type: object
 *                     users:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/User'
 */
router.get('/', pagination, userController.getAll);

/**
 * @openapi
 * /users/{email}:
 *   get:
 *     tags:
 *       - Users
 *     summary: Récupère un utilisateur par email
 *     parameters:
 *       - in: path
 *         name: email
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Utilisateur trouvé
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
 *       404:
 *         description: Utilisateur introuvable
 */
router.get('/:email', validateUserEmail, userController.getByEmail);

/**
 * @openapi
 * /users:
 *   post:
 *     tags:
 *       - Users
 *     summary: Crée un nouvel utilisateur
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserCreate'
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
 *                 data:
 *                   $ref: '#/components/schemas/User'
 *       400:
 *         description: Requête invalide
 */
router.post('/', validateUserCreate, userController.create);

/**
 * @openapi
 * /users/{email}:
 *   put:
 *     tags:
 *       - Users
 *     summary: Met à jour un utilisateur existant
 *     parameters:
 *       - in: path
 *         name: email
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserUpdate'
 *     responses:
 *       200:
 *         description: Utilisateur mis à jour
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/User'
 *       404:
 *         description: Utilisateur introuvable
 */
router.put('/:email', validateUserEmail, validateUserUpdate, userController.update);

/**
 * @openapi
 * /users/{email}:
 *   delete:
 *     tags:
 *       - Users
 *     summary: Supprime un utilisateur existant
 *     parameters:
 *       - in: path
 *         name: email
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Utilisateur supprimé
 *       404:
 *         description: Utilisateur introuvable
 */
router.delete('/:email', validateUserEmail, userController.remove);

module.exports = router;
