const mongoose = require('mongoose');

const DEFAULT_DB_NAME = 'gujarat_tourism';
const DEFAULT_LOCAL_URI = `mongodb://127.0.0.1:27017/${DEFAULT_DB_NAME}`;

function extractDbNameFromUri(uri) {
  if (!uri || typeof uri !== 'string') return '';
  const cleaned = uri.split('?')[0];
  const match = cleaned.match(/^mongodb(?:\+srv)?:\/\/[^/]+\/(.+)$/);
  return match && match[1] ? match[1].trim() : '';
}

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  const isProduction = process.env.NODE_ENV === 'production';
  const configuredUri =
    typeof process.env.MONGODB_URI === 'string' ? process.env.MONGODB_URI.trim() : '';

  if (isProduction && !configuredUri) {
    const err = new Error('MONGODB_URI environment variable is missing in production.');
    console.error(`[Database] MongoDB connection error: ${err.message}`);
    throw err;
  }

  const uri = configuredUri || DEFAULT_LOCAL_URI;
  const dbName = extractDbNameFromUri(uri) || process.env.MONGODB_DB_NAME || DEFAULT_DB_NAME;

  try {
    const conn = await mongoose.connect(uri, {
      dbName,
      serverSelectionTimeoutMS: 10000
    });
    console.log(
      `[Database] MongoDB Connected Successfully: ${conn.connection.host}/${conn.connection.name}`
    );
    return conn;
  } catch (err) {
    console.error(`[Database] MongoDB connection failed: ${err.message}`);
    throw err;
  }
};

const disconnectDB = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
};

const getDatabaseStatus = () => {
  const readyStateMap = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting'
  };
  const stateCode = mongoose.connection.readyState;
  return {
    connected: stateCode === 1,
    state: readyStateMap[stateCode] || 'unknown',
    host: mongoose.connection.host || null,
    name: mongoose.connection.name || null
  };
};

module.exports = {
  connectDB,
  disconnectDB,
  getDatabaseStatus
};
