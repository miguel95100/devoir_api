const express = require('express');
const router = express.Router();
const reservationController = require('../controllers/reservationController');
const isAuthenticated = require('../middlewares/isAuthenticated');

// Protéger les routes de réservation en exigeant l'authentification
router.get('/', isAuthenticated, reservationController.index);
router.post('/', isAuthenticated, reservationController.create);

module.exports = router;
