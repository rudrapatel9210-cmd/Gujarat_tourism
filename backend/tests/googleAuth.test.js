process.env.NODE_ENV = 'test';
const test = require('node:test');
const assert = require('node:assert');
const http = require('http');
require('../src/utils/envLoader');
const app = require('../src/app');
const { connectDB, disconnectDB } = require('../src/config/db');
const User = require('../src/models/User');

let server;
let baseUrl;

test.before(async () => {
  await connectDB();
  await new Promise((resolve) => {
    server = app.listen(0, () => {
      const port = server.address().port;
      baseUrl = `http://127.0.0.1:${port}/api/v1`;
      resolve();
    });
  });
});

test.after(async () => {
  if (server) await new Promise((resolve) => server.close(resolve));
  await disconnectDB();
});

function makeRequest(path, options = {}) {
  return new Promise((resolve, reject) => {
    const url = new URL(baseUrl + path);
    const reqOptions = {
      method: options.method || 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {})
      }
    };

    const req = http.request(url, reqOptions, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        let json;
        try {
          json = JSON.parse(data);
        } catch {
          json = data;
        }
        resolve({ status: res.statusCode, data: json });
      });
    });

    req.on('error', reject);
    if (options.body) {
      req.write(typeof options.body === 'string' ? options.body : JSON.stringify(options.body));
    }
    req.end();
  });
}

function createMockToken(payload) {
  const jsonStr = JSON.stringify(payload);
  const base64 = Buffer.from(jsonStr).toString('base64');
  return `mock-google-token-${base64}`;
}

test('Google-1: Missing ID token is rejected with 400', async () => {
  const res = await makeRequest('/auth/google', {
    method: 'POST',
    body: {}
  });

  assert.strictEqual(res.status, 400);
  assert.strictEqual(res.data.success, false);
  assert.match(res.data.message, /Google ID token is required/i);
});

test('Google-2: Expired Google ID token is rejected with 401', async () => {
  const token = createMockToken({ isExpired: true });
  const res = await makeRequest('/auth/google', {
    method: 'POST',
    body: { idToken: token }
  });

  assert.strictEqual(res.status, 401);
  assert.strictEqual(res.data.success, false);
  assert.match(res.data.message, /expired/i);
});

test('Google-3: New user signing in with Google creates active verified customer', async () => {
  const googleId = `google_sub_${Date.now()}`;
  const email = `traveler_${Date.now()}@gmail.com`;
  const name = 'Somnath Pilgrim';
  const avatar = 'https://lh3.googleusercontent.com/a/mock-pic';

  const token = createMockToken({ sub: googleId, email, name, picture: avatar });
  const res = await makeRequest('/auth/google', {
    method: 'POST',
    body: { idToken: token }
  });

  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.data.success, true);
  assert.ok(res.data.token, 'JWT token should be returned');
  assert.strictEqual(res.data.user.email, email);
  assert.strictEqual(res.data.user.name, name);
  assert.strictEqual(res.data.user.isVerified, true);

  // Check in database
  const savedUser = await User.findOne({ email });
  assert.ok(savedUser, 'User must exist in MongoDB');
  assert.strictEqual(savedUser.googleId, googleId);
  assert.strictEqual(savedUser.authProvider, 'google');
  assert.strictEqual(savedUser.isVerified, true);
  assert.strictEqual(savedUser.avatar, avatar);

  // Verify authenticated endpoint with issued JWT
  const meRes = await makeRequest('/auth/me', {
    headers: { Authorization: `Bearer ${res.data.token}` }
  });
  assert.strictEqual(meRes.status, 200);
  assert.strictEqual(meRes.data.user.email, email);
});

test('Google-4: Existing local user signs in with Google links account without duplication', async () => {
  const email = `local_user_${Date.now()}@test.com`;
  // Create existing local user
  const localUser = await User.create({
    name: 'Existing Gir Explorer',
    email,
    password: 'Password@123',
    role: 'customer',
    isVerified: true,
    authProvider: 'local'
  });

  const googleId = `google_sub_linked_${Date.now()}`;
  const token = createMockToken({
    sub: googleId,
    email,
    name: 'Gir Explorer',
    picture: 'https://lh3.googleusercontent.com/avatar.jpg'
  });

  const res = await makeRequest('/auth/google', {
    method: 'POST',
    body: { idToken: token }
  });

  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.data.success, true);
  assert.strictEqual(res.data.user.id, localUser._id.toString());

  // Confirm in database that googleId was linked
  const updatedUser = await User.findById(localUser._id);
  assert.strictEqual(updatedUser.googleId, googleId);
  assert.strictEqual(updatedUser.isVerified, true);

  // Confirm no duplicate user was created
  const totalUsersWithEmail = await User.countDocuments({ email });
  assert.strictEqual(totalUsersWithEmail, 1);
});

test('Google-5: Subsequent Google sign-ins reuse the existing record', async () => {
  const googleId = `google_sub_repeat_${Date.now()}`;
  const email = `repeat_${Date.now()}@gmail.com`;
  const token = createMockToken({ sub: googleId, email, name: 'Repeat User' });

  // First sign-in
  const res1 = await makeRequest('/auth/google', { method: 'POST', body: { idToken: token } });
  assert.strictEqual(res1.status, 200);
  const userId1 = res1.data.user.id;

  // Second sign-in
  const res2 = await makeRequest('/auth/google', { method: 'POST', body: { idToken: token } });
  assert.strictEqual(res2.status, 200);
  const userId2 = res2.data.user.id;

  assert.strictEqual(userId1, userId2, 'Same user ID must be returned on subsequent sign-ins');
  const count = await User.countDocuments({ googleId });
  assert.strictEqual(count, 1, 'Only one user record must exist');
});
