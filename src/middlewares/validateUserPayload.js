const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

exports.validateUserCreate = (req, res, next) => {
  const { username, email, password } = req.body;

  if (!username || typeof username !== 'string' || !username.trim()) {
    return res.status(400).json({ success: false, error: 'username requis' });
  }
  if (!email || typeof email !== 'string' || !emailPattern.test(email)) {
    return res.status(400).json({ success: false, error: 'email invalide' });
  }
  if (!password || typeof password !== 'string' || password.length < 8) {
    return res.status(400).json({ success: false, error: 'Le mot de passe doit contenir au moins 8 caractères' });
  }

  req.body.email = email.toLowerCase();
  next();
};

exports.validateUserUpdate = (req, res, next) => {
  const { email, password, username } = req.body;

  if (email !== undefined && (typeof email !== 'string' || !emailPattern.test(email))) {
    return res.status(400).json({ success: false, error: 'email invalide' });
  }

  if (password !== undefined && (typeof password !== 'string' || password.length < 8)) {
    return res.status(400).json({ success: false, error: 'Le mot de passe doit contenir au moins 8 caractères' });
  }

  if (username !== undefined && (typeof username !== 'string' || !username.trim())) {
    return res.status(400).json({ success: false, error: 'username invalide' });
  }

  if (email) req.body.email = email.toLowerCase();
  next();
};
