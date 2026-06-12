const express = require('express');
const router = express.Router();
const reservationController = require('../controllers/reservationController');
const { ensureAuthenticated } = require('../middlewares/auth');

router.get('/', ensureAuthenticated, reservationController.index);
router.post('/', ensureAuthenticated, reservationController.create);

module.exports = router;
