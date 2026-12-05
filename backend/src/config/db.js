const path = require('path');
const mongoose = require('mongoose');

// Point MongoMemoryServer directly to the local mongod binary
const localMongodPath = 'C:\\Users\\Rudra\\.cache\\mongodb-binaries\\mongod-x64-win32-8.2.6.exe';
process.env.MONGOMS_SYSTEM_BINARY = localMongodPath;

let memoryServerInstance = null;

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/gujarat_tourism';
  
  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2000,
    });
    console.log(`[Database] MongoDB Connected: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (err) {
    console.warn(`[Database] Local port 27017 not available (${err.message}).`);
    
    try {
      console.log('[Database] Starting In-Memory MongoDB Server using local engine...');
      const { MongoMemoryServer } = require('mongodb-memory-server');
      memoryServerInstance = await MongoMemoryServer.create({
        binary: {
          systemBinary: localMongodPath
        },
        instance: { dbName: 'gujarat_tourism' }
      });
      const memUri = memoryServerInstance.getUri();
      const conn = await mongoose.connect(memUri);
      console.log(`[Database] ✅ Embedded MongoDB Connected Successfully: ${memUri}`);
      return conn;
    } catch (fallbackErr) {
      console.error('[Database] Failed to initialize embedded MongoDB:', fallbackErr.message);
      throw fallbackErr;
    }
  }
};

const disconnectDB = async () => {
  await mongoose.disconnect();
  if (memoryServerInstance) {
    await memoryServerInstance.stop();
  }
};

module.exports = { connectDB, disconnectDB };
