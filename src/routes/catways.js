const express = require('express');
const router = express.Router();
const catwayController = require('../controllers/catwayController');

router.get('/', catwayController.index);
router.get('/:id', catwayController.show);

module.exports = router;
