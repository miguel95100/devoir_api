const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

module.exports = function validateUserEmail(req, res, next) {
  const email = req.params.email;
  if (!email || typeof email !== 'string' || !emailPattern.test(email)) {
    return res.status(400).json({ success: false, error: 'Email invalide dans l\'URL' });
  }

  req.params.email = email.toLowerCase();
  next();
};
