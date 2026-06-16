const express = require('express');
const router = express.Router();

/**
 * GET /
 * Homepage — Render index view
 */
router.get('/', (req, res) => {
  res.render('index', { title: 'Port de Plaisance Russell' });
});

module.exports = router;
