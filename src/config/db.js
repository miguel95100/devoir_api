const mongoose = require('mongoose');
const logger = require('./logger');

async function connectDB(uri) {
  if (!uri) throw new Error('MONGO_URI is required');
  await mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  });
  logger.info('MongoDB connected');
}

module.exports = connectDB;
