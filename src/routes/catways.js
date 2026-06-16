/**
 * @openapi
 * tags:
 *   - name: Catways
 *     description: Gestion des catways
 */
const express = require('express');
const router = express.Router();
const catwayController = require('../controllers/catwayController');

/**
 * @openapi
 * /catways:
 *   get:
 *     tags:
 *       - Catways
 *     summary: Récupère la liste des catways
 *     responses:
 *       200:
 *         description: Liste des catways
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
 *                     $ref: '#/components/schemas/Catway'
 */
router.get('/', catwayController.getAll);

/**
 * @openapi
 * /catways/{id}:
 *   get:
 *     tags:
 *       - Catways
 *     summary: Récupère un catway par ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Catway trouvé
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/Catway'
 *       404:
 *         description: Catway introuvable
 */
router.get('/:id', catwayController.getById);

/**
 * @openapi
 * /catways:
 *   post:
 *     tags:
 *       - Catways
 *     summary: Crée un nouveau catway
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Catway'
 *     responses:
 *       201:
 *         description: Catway créé
 *       400:
 *         description: Requête invalide
 */
router.post('/', catwayController.create);

/**
 * @openapi
 * /catways/{id}:
 *   put:
 *     tags:
 *       - Catways
 *     summary: Met à jour l'état d'un catway existant
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CatwayUpdate'
 *     responses:
 *       200:
 *         description: Catway mis à jour
 *       400:
 *         description: Requête invalide
 *       404:
 *         description: Catway introuvable
 */
router.put('/:id', catwayController.update);

/**
 * @openapi
 * /catways/{id}:
 *   delete:
 *     tags:
 *       - Catways
 *     summary: Supprime un catway
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Catway supprimé
 *       404:
 *         description: Catway introuvable
 */
router.delete('/:id', catwayController.remove);

module.exports = router;
