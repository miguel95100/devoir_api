const util = require('util');
const logger = {
  info: (...args) => console.log('[info]', util.format(...args)),
  warn: (...args) => console.warn('[warn]', util.format(...args)),
  error: (...args) => console.error('[error]', util.format(...args))
};

module.exports = logger;
