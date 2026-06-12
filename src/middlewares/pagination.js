module.exports = function pagination(req, res, next) {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 20;

  if (page < 1 || limit < 1) {
    return res.status(400).json({ success: false, error: 'Paramètres de pagination invalides' });
  }

  req.pagination = {
    page,
    limit: Math.min(limit, 100),
    skip: (page - 1) * Math.min(limit, 100)
  };
  next();
};
