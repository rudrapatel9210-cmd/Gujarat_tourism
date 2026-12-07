const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const dbConfig = require('../src/config/db');
const { getJwtSecret, getOtpHmacSecret, signJwt, verifyJwt } = require('../src/utils/cryptoUtil');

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

test('JWT-1: requires JWT_SECRET in production without fallback', () => {
  const prevEnv = process.env.NODE_ENV;
  const prevSecret = process.env.JWT_SECRET;

  try {
    process.env.NODE_ENV = 'production';
    delete process.env.JWT_SECRET;

    assert.throws(
      () => getJwtSecret(),
      /JWT_SECRET environment variable is required in production/
    );
  } finally {
    process.env.NODE_ENV = prevEnv;
    if (prevSecret === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = prevSecret;
  }
});

test('JWT-2: rejects hardcoded fallback secret strings across backend/src', () => {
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
          !content.includes('gujarat_tourism_super_secret_jwt_key'),
          `Hardcoded JWT secret fallback found in ${fullPath}`
        );
        assert.ok(
          !content.includes('gujarat_tourism_otp_default_hmac_secret'),
          `Hardcoded OTP HMAC secret fallback found in ${fullPath}`
        );
      }
    }
  }
});

test('JWT-3: non-production ephemeral secret signs and verifies consistently', () => {
  const prevEnv = process.env.NODE_ENV;
  const prevSecret = process.env.JWT_SECRET;
  const prevOtpSecret = process.env.OTP_HMAC_SECRET;

  try {
    process.env.NODE_ENV = 'test';
    delete process.env.JWT_SECRET;
    delete process.env.OTP_HMAC_SECRET;

    const s1 = getJwtSecret();
    const s2 = getJwtSecret();
    assert.strictEqual(s1, s2);
    assert.ok(s1.length >= 32);

    const token = signJwt({ id: 'user_123' }, s1, 60);
    const decoded = verifyJwt(token, s2);
    assert.strictEqual(decoded.id, 'user_123');
    assert.strictEqual(getOtpHmacSecret(), s1);
  } finally {
    process.env.NODE_ENV = prevEnv;
    if (prevSecret === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = prevSecret;
    if (prevOtpSecret === undefined) delete process.env.OTP_HMAC_SECRET;
    else process.env.OTP_HMAC_SECRET = prevOtpSecret;
  }
});
