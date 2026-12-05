const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const dbConfig = require('../src/config/db');

test('DB-1: preserves connectDB and disconnectDB exports', () => {
  assert.strictEqual(typeof dbConfig.connectDB, 'function');
  assert.strictEqual(typeof dbConfig.disconnectDB, 'function');
});

test('DB-2: production code has no mongodb-memory-server or Windows mongod path', () => {
  const srcRoot = path.resolve(__dirname, '../src');
  const queue = [srcRoot];
  while (queue.length > 0) {
    const dir = queue.pop();
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        queue.push(fullPath);
      } else if (entry.name.endsWith('.js')) {
        const content = fs.readFileSync(fullPath, 'utf8');
        assert.ok(
          !content.includes('mongodb-memory-server'),
          `Unexpected mongodb-memory-server reference in ${fullPath}`
        );
        assert.ok(
          !content.includes('mongod-x64-win32'),
          `Unexpected hardcoded Windows mongod path in ${fullPath}`
        );
      }
    }
  }
});

test('DB-3: fails clearly in production when MONGODB_URI is missing', async () => {
  const prevEnv = process.env.NODE_ENV;
  const prevUri = process.env.MONGODB_URI;
  await dbConfig.disconnectDB();

  try {
    process.env.NODE_ENV = 'production';
    delete process.env.MONGODB_URI;

    await assert.rejects(
      () => dbConfig.connectDB(),
      /MONGODB_URI environment variable is missing in production/
    );
  } finally {
    process.env.NODE_ENV = prevEnv;
    if (prevUri === undefined) delete process.env.MONGODB_URI;
    else process.env.MONGODB_URI = prevUri;
  }
});

test('DB-4: fails cleanly without mock fallback when MongoDB host is unreachable', async () => {
  const prevEnv = process.env.NODE_ENV;
  const prevUri = process.env.MONGODB_URI;
  await dbConfig.disconnectDB();

  try {
    process.env.NODE_ENV = 'development';
    process.env.MONGODB_URI = 'mongodb://127.0.0.1:27099/gujarat_tourism';

    await assert.rejects(() => dbConfig.connectDB(), /ECONNREFUSED|Server selection timed out|timed out/i);
  } finally {
    process.env.NODE_ENV = prevEnv;
    if (prevUri === undefined) delete process.env.MONGODB_URI;
    else process.env.MONGODB_URI = prevUri;
  }
});
