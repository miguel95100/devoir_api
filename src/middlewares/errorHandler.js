module.exports = function (err, req, res, next) {
  let status = err.status || 500;
  let message = err.message || 'Internal Server Error';

  if (err.code === 'EBADCSRFTOKEN') {
    status = 403;
    message = 'Formulaire expiré ou token CSRF invalide. Veuillez réessayer.';
  }

  if (req.accepts('html')) {
    res.status(status).render('error', { error: { message }, status });
  } else {
    res.status(status).json({ error: message });
  }
};
