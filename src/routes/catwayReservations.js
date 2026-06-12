const express = require('express');
const router = express.Router({ mergeParams: true });
const catwayReservationController = require('../controllers/catwayReservationController');

// Route REST pour les réservations liées à un catway
router.get('/', catwayReservationController.getAll);
router.get('/:reservationId', catwayReservationController.getById);
router.post('/', catwayReservationController.create);
router.put('/:reservationId', catwayReservationController.update);
router.delete('/:reservationId', catwayReservationController.remove);

module.exports = router;
