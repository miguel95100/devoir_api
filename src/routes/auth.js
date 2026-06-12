const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authLimiter } = require('../middlewares/rateLimiter');

// Appliquer un rate limiter aux routes d'authentification
router.use(authLimiter);

// Routes d'authentification
router.get('/register', authController.getRegister);
router.post('/register', authController.postRegister);
router.get('/login', authController.getLogin);
router.post('/login', authController.postLogin);

// logout via POST pour éviter CSRF par lien simple
router.post('/logout', authController.logout);

module.exports = router;
