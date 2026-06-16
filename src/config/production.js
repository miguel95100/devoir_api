module.exports = function applyProductionSettings(app) {
  // Trust first proxy (Render/Railway sit behind a proxy)
  app.set('trust proxy', 1);

  // Redirect HTTP to HTTPS when proxied (X-Forwarded-Proto)
  app.use((req, res, next) => {
    const proto = req.headers['x-forwarded-proto'] || req.protocol;
    if (proto && proto.includes('https')) return next();
    // Allow health checks or internal paths to remain HTTP if needed
    if (req.path === '/.well-known/health') return next();
    // Redirect to https
    const host = req.headers.host;
    if (host) {
      return res.redirect(301, `https://${host}${req.originalUrl}`);
    }
    next();
  });

  // In production we recommend disabling detailed error traces (handled by errorHandler already)
};
