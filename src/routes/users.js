const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { validateUserCreate, validateUserUpdate } = require('../middlewares/validateUserPayload');
const pagination = require('../middlewares/pagination');
const validateUserEmail = require('../middlewares/validateUserEmail');

router.get('/', pagination, userController.getAll);
router.get('/:email', validateUserEmail, userController.getByEmail);
router.post('/', validateUserCreate, userController.create);
router.put('/:email', validateUserEmail, validateUserUpdate, userController.update);
router.delete('/:email', validateUserEmail, userController.remove);

module.exports = router;
