module.exports = function (err, req, res, next) {
  const status = err.status || 500;
  if (req.accepts('html')) {
    res.status(status).render('error', { error: err, status });
  } else {
    res.status(status).json({ error: err.message || 'Internal Server Error' });
  }
};
