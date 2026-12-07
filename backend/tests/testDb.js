const { MongoMemoryServer } = require('mongodb-memory-server');
const { connectDB, disconnectDB } = require('../src/config/db');

let mongod = null;

async function setupTestDB() {
  if (process.env.TEST_MONGODB_URI) {
    process.env.MONGODB_URI = process.env.TEST_MONGODB_URI;
    return connectDB();
  }

  mongod = await MongoMemoryServer.create({
    binary: { version: process.env.MONGOMS_VERSION || '8.2.6' },
    instance: { dbName: 'gujarat_tourism_test' }
  });
  process.env.MONGODB_URI = mongod.getUri();
  return connectDB();
}

async function teardownTestDB() {
  await disconnectDB();
  if (mongod) {
    await mongod.stop();
    mongod = null;
  }
}

module.exports = {
  setupTestDB,
  teardownTestDB
};
