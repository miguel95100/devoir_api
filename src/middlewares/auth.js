exports.ensureAuthenticated = function (req, res, next) {
  if (req.isAuthenticated && req.isAuthenticated()) return next();
  res.redirect('/auth/login');
};

exports.requireRole = function (role) {
  return (req, res, next) => {
    if (req.user && req.user.role === role) return next();
    res.status(403).send('Forbidden');
  };
};
