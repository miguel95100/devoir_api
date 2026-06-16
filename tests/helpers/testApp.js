const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');

module.exports = {
  async init() {
    const mongod = await MongoMemoryServer.create();
    const uri = mongod.getUri();
    process.env.MONGO_URI = uri;
    // ensure fresh require of app after setting MONGO_URI
    delete require.cache[require.resolve('../../src/app')];
    // connect DB will be called from app.js; returning app ensures it is loaded after env set
    const app = require('../../src/app');
    return { app, mongod };
  },
  async stop(mongod) {
    try {
      await mongoose.disconnect();
    } catch (e) {}
    if (mongod) await mongod.stop();
  }
};
