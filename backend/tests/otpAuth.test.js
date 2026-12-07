process.env.NODE_ENV = 'test';
const test = require('node:test');
const assert = require('node:assert');
const http = require('http');
require('../src/utils/envLoader');
const app = require('../src/app');
const { setupTestDB, teardownTestDB } = require('./testDb');
const User = require('../src/models/User');
const PendingRegistration = require('../src/models/PendingRegistration');
const {
  sendOtpEmail,
  getLastSentEmailFor,
  clearTestMailbox
} = require('../src/services/emailService');

let server;
let baseUrl;

test.before(async () => {
  await setupTestDB();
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
  await teardownTestDB();
});

test.beforeEach(() => {
  clearTestMailbox();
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
        let parsed = null;
        try {
          parsed = JSON.parse(data);
        } catch (e) {
          parsed = data;
        }
        resolve({ status: res.statusCode, data: parsed, headers: res.headers });
      });
    });

    req.on('error', reject);
    if (options.body) {
      req.write(JSON.stringify(options.body));
    }
    req.end();
  });
}

function extractOtpFromMail(mail) {
  if (!mail || !mail.text) return null;
  const match = mail.text.match(/\[\s*(\d{6})\s*\]/);
  return match ? match[1] : null;
}

test('OTP-1: Valid registration creates pending registration and sends OTP email', async () => {
  const email = `test_otp1_${Date.now()}@example.com`;

  const res = await makeRequest('/auth/register', {
    method: 'POST',
    body: {
      name: 'Ananya Sharma',
      email,
      password: 'RoyalGujarat@2026',
      confirmPassword: 'RoyalGujarat@2026',
      phone: '+91 9988776655'
    }
  });

  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.data.success, true);
  assert.strictEqual(res.data.pendingVerification, true);
  assert.ok(res.data.email.includes('*'), 'Returned email should be partially masked');
  assert.strictEqual(res.data.otp, undefined, 'Plaintext OTP must NOT be returned in API response');

  // Verify email dispatch
  const mail = getLastSentEmailFor(email);
  assert.ok(mail, 'Email should be dispatched');
  assert.ok(mail.subject.includes('Gujarat Tourism'), 'Subject should contain branding');
  const otp = extractOtpFromMail(mail);
  assert.ok(otp && otp.length === 6, 'Email text should contain 6-digit OTP');

  // Verify pending registration record in database
  const pending = await PendingRegistration.findOne({ normalizedEmail: email }).select(
    '+passwordHash +otpVerifier'
  );
  assert.ok(pending, 'PendingRegistration record must exist');
  assert.strictEqual(pending.name, 'Ananya Sharma');
  assert.notStrictEqual(pending.passwordHash, 'RoyalGujarat@2026', 'Password must NOT be plaintext');
  assert.notStrictEqual(pending.otpVerifier, otp, 'OTP must NOT be stored in plaintext');
  assert.strictEqual(pending.failedAttempts, 0);
  assert.strictEqual(pending.resendCount, 0);

  // User should not yet exist in User collection
  const user = await User.findOne({ email });
  assert.strictEqual(user, null, 'User account must not be created before verification');
});

test('OTP-2: Missing required registration fields are rejected with 400', async () => {
  // Missing name
  const resNoName = await makeRequest('/auth/register', {
    method: 'POST',
    body: { email: 'bad@example.com', password: 'ValidPassword123!' }
  });
  assert.strictEqual(resNoName.status, 400);
  assert.strictEqual(resNoName.data.success, false);

  // Missing email
  const resNoEmail = await makeRequest('/auth/register', {
    method: 'POST',
    body: { name: 'Bad User', password: 'ValidPassword123!' }
  });
  assert.strictEqual(resNoEmail.status, 400);

  // Missing password
  const resNoPass = await makeRequest('/auth/register', {
    method: 'POST',
    body: { name: 'Bad User', email: 'bad@example.com' }
  });
  assert.strictEqual(resNoPass.status, 400);
});

test('OTP-3: Invalid email addresses are rejected with 400', async () => {
  const invalidEmails = ['plainaddress', '@missingusername.com', 'user@.com', 'user@domain..com'];

  for (const badEmail of invalidEmails) {
    const res = await makeRequest('/auth/register', {
      method: 'POST',
      body: {
        name: 'Test Bad Email',
        email: badEmail,
        password: 'ValidPassword123!'
      }
    });
    assert.strictEqual(res.status, 400, `Expected 400 for invalid email: ${badEmail}`);
    assert.strictEqual(res.data.success, false);
  }
});

test('OTP-4: Short/Weak passwords are rejected according to policy', async () => {
  const res = await makeRequest('/auth/register', {
    method: 'POST',
    body: {
      name: 'Weak Pass User',
      email: `weakpass_${Date.now()}@example.com`,
      password: '123' // less than 6 chars
    }
  });
  assert.strictEqual(res.status, 400);
  assert.strictEqual(res.data.success, false);
});

test('OTP-5: Duplicate registration for already-registered email is rejected', async () => {
  const existingEmail = `existing_${Date.now()}@example.com`;
  await User.create({
    name: 'Existing Customer',
    email: existingEmail,
    password: 'ExistingPassword123!',
    role: 'customer',
    isVerified: true
  });

  const res = await makeRequest('/auth/register', {
    method: 'POST',
    body: {
      name: 'Imposter Priya',
      email: existingEmail,
      password: 'NewPassword123!'
    }
  });

  assert.strictEqual(res.status, 400);
  assert.strictEqual(res.data.success, false);
  assert.ok(res.data.message.includes('already exists') || res.data.message.includes('already registered'));
});

test('OTP-6: OTP verification succeeds with valid OTP and creates active user', async () => {
  const email = `verify_success_${Date.now()}@example.com`;

  await makeRequest('/auth/register', {
    method: 'POST',
    body: {
      name: 'Rohan Joshi',
      email,
      password: 'RohanPassword123!',
      phone: '9876543210'
    }
  });

  const mail = getLastSentEmailFor(email);
  const otp = extractOtpFromMail(mail);
  assert.ok(otp);

  const verifyRes = await makeRequest('/auth/verify-email', {
    method: 'POST',
    body: { email, otp }
  });

  assert.strictEqual(verifyRes.status, 200);
  assert.strictEqual(verifyRes.data.success, true);
  assert.ok(verifyRes.data.token, 'JWT token must be returned upon successful verification');
  assert.strictEqual(verifyRes.data.user.email, email);
  assert.strictEqual(verifyRes.data.user.name, 'Rohan Joshi');
  assert.strictEqual(verifyRes.data.user.isVerified, true);

  // PendingRegistration record should be deleted
  const pending = await PendingRegistration.findOne({ normalizedEmail: email });
  assert.strictEqual(pending, null, 'PendingRegistration should be deleted upon verification');

  // User should exist in database
  const user = await User.findOne({ email });
  assert.ok(user, 'User must exist in User collection');
  assert.strictEqual(user.isVerified, true);
});

test('OTP-7: Invalid OTP is rejected and remaining attempts decrement', async () => {
  const email = `invalid_otp_${Date.now()}@example.com`;

  await makeRequest('/auth/register', {
    method: 'POST',
    body: {
      name: 'Kavita Shah',
      email,
      password: 'KavitaPassword123!'
    }
  });

  const badRes = await makeRequest('/auth/verify-email', {
    method: 'POST',
    body: { email, otp: '000000' }
  });

  assert.strictEqual(badRes.status, 400);
  assert.strictEqual(badRes.data.success, false);
  assert.strictEqual(badRes.data.remainingAttempts, 4);

  const pending = await PendingRegistration.findOne({ normalizedEmail: email });
  assert.strictEqual(pending.failedAttempts, 1);
});

test('OTP-8: Expired OTP is rejected', async () => {
  const email = `expired_otp_${Date.now()}@example.com`;

  await makeRequest('/auth/register', {
    method: 'POST',
    body: {
      name: 'Dhaval Patel',
      email,
      password: 'DhavalPassword123!'
    }
  });

  const mail = getLastSentEmailFor(email);
  const otp = extractOtpFromMail(mail);

  // Manually expire the pending registration
  await PendingRegistration.updateOne(
    { normalizedEmail: email },
    { otpExpiresAt: new Date(Date.now() - 1000) }
  );

  const res = await makeRequest('/auth/verify-email', {
    method: 'POST',
    body: { email, otp }
  });

  assert.strictEqual(res.status, 400);
  assert.strictEqual(res.data.success, false);
  assert.strictEqual(res.data.code, 'OTP_EXPIRED');
});

test('OTP-9: Reused OTP is rejected because pending registration was removed', async () => {
  const email = `reused_otp_${Date.now()}@example.com`;

  await makeRequest('/auth/register', {
    method: 'POST',
    body: {
      name: 'Meera Desai',
      email,
      password: 'MeeraPassword123!'
    }
  });

  const mail = getLastSentEmailFor(email);
  const otp = extractOtpFromMail(mail);

  // First verification succeeds
  const firstRes = await makeRequest('/auth/verify-email', {
    method: 'POST',
    body: { email, otp }
  });
  assert.strictEqual(firstRes.status, 200);

  // Second verification with same OTP must be rejected
  const secondRes = await makeRequest('/auth/verify-email', {
    method: 'POST',
    body: { email, otp }
  });
  assert.strictEqual(secondRes.status, 400);
  assert.strictEqual(secondRes.data.success, false);
});

test('OTP-10: Resending OTP invalidates previous code and sends new code', async () => {
  const email = `resend_otp_${Date.now()}@example.com`;

  await makeRequest('/auth/register', {
    method: 'POST',
    body: {
      name: 'Suresh Trivedi',
      email,
      password: 'SureshPassword123!'
    }
  });

  const mail1 = getLastSentEmailFor(email);
  const otp1 = extractOtpFromMail(mail1);

  // Simulate elapsed cooldown time
  await PendingRegistration.updateOne(
    { normalizedEmail: email },
    { lastSentAt: new Date(Date.now() - 65 * 1000) }
  );

  const resendRes = await makeRequest('/auth/resend-otp', {
    method: 'POST',
    body: { email }
  });

  assert.strictEqual(resendRes.status, 200);
  assert.strictEqual(resendRes.data.success, true);

  const mail2 = getLastSentEmailFor(email);
  const otp2 = extractOtpFromMail(mail2);
  assert.ok(otp2);

  // The old OTP (otp1) must now be rejected because the verifier was replaced!
  const tryOldOtp = await makeRequest('/auth/verify-email', {
    method: 'POST',
    body: { email, otp: otp1 }
  });
  assert.strictEqual(tryOldOtp.status, 400, 'Superseded OTP must be rejected');

  // The new OTP (otp2) must succeed
  const tryNewOtp = await makeRequest('/auth/verify-email', {
    method: 'POST',
    body: { email, otp: otp2 }
  });
  assert.strictEqual(tryNewOtp.status, 200, 'Freshly issued OTP must succeed');
});

test('OTP-11: Exceeding maximum failed attempts locks verification', async () => {
  const email = `max_attempts_${Date.now()}@example.com`;

  await makeRequest('/auth/register', {
    method: 'POST',
    body: {
      name: 'Tina Varma',
      email,
      password: 'TinaPassword123!'
    }
  });

  // Submit 5 incorrect attempts
  for (let i = 0; i < 5; i++) {
    await makeRequest('/auth/verify-email', {
      method: 'POST',
      body: { email, otp: '111111' }
    });
  }

  // 6th attempt should be blocked with 429 MAX_ATTEMPTS_EXCEEDED
  const blockedRes = await makeRequest('/auth/verify-email', {
    method: 'POST',
    body: { email, otp: '111111' }
  });

  assert.strictEqual(blockedRes.status, 429);
  assert.strictEqual(blockedRes.data.code, 'MAX_ATTEMPTS_EXCEEDED');
});

test('OTP-12: Resend cooldown is strictly enforced (60s)', async () => {
  const email = `cooldown_${Date.now()}@example.com`;

  await makeRequest('/auth/register', {
    method: 'POST',
    body: {
      name: 'Kunal Dave',
      email,
      password: 'KunalPassword123!'
    }
  });

  // Immediate resend without waiting must trigger 429 COOLDOWN_ACTIVE
  const resendTooSoon = await makeRequest('/auth/resend-otp', {
    method: 'POST',
    body: { email }
  });

  assert.strictEqual(resendTooSoon.status, 429);
  assert.strictEqual(resendTooSoon.data.code, 'COOLDOWN_ACTIVE');
  assert.ok(resendTooSoon.data.retryAfterSeconds > 0);
});

test('OTP-13: Unverified accounts cannot log in', async () => {
  const email = `unverified_login_${Date.now()}@example.com`;

  // Directly create an unverified user in database to test login guard
  await User.create({
    name: 'Unverified Traveler',
    email,
    password: 'Unverified123!',
    role: 'customer',
    isVerified: false
  });

  const loginRes = await makeRequest('/auth/login', {
    method: 'POST',
    body: {
      email,
      password: 'Unverified123!'
    }
  });

  assert.strictEqual(loginRes.status, 403);
  assert.strictEqual(loginRes.data.success, false);
  assert.strictEqual(loginRes.data.requiresVerification, true);
});

test('OTP-14: Verified accounts can log in successfully', async () => {
  const email = `verified_login_${Date.now()}@example.com`;
  const password = 'VerifiedPassword123!';

  await makeRequest('/auth/register', {
    method: 'POST',
    body: {
      name: 'Aditi Solanki',
      email,
      password
    }
  });

  const mail = getLastSentEmailFor(email);
  const otp = extractOtpFromMail(mail);

  await makeRequest('/auth/verify-email', {
    method: 'POST',
    body: { email, otp }
  });

  // Login with verified credentials
  const loginRes = await makeRequest('/auth/login', {
    method: 'POST',
    body: { email, password }
  });

  assert.strictEqual(loginRes.status, 200);
  assert.strictEqual(loginRes.data.success, true);
  assert.ok(loginRes.data.token);
  assert.strictEqual(loginRes.data.user.email, email);
  assert.strictEqual(loginRes.data.user.isVerified, true);
});

test('OTP-15: Plaintext passwords are NEVER stored in database', async () => {
  const email = `security_pass_${Date.now()}@example.com`;
  const plainPassword = 'TopSecretPassword99!';

  await makeRequest('/auth/register', {
    method: 'POST',
    body: {
      name: 'Security Test User',
      email,
      password: plainPassword
    }
  });

  // Check PendingRegistration
  const pending = await PendingRegistration.findOne({ normalizedEmail: email }).select('+passwordHash');
  assert.ok(pending.passwordHash !== plainPassword, 'Pending registration password must be hashed');
  assert.ok(pending.passwordHash.includes(':'), 'Password hash must be PBKDF2 salt:hash format');

  // Verify and check User
  const mail = getLastSentEmailFor(email);
  const otp = extractOtpFromMail(mail);
  await makeRequest('/auth/verify-email', { method: 'POST', body: { email, otp } });

  const user = await User.findOne({ email }).select('+password');
  assert.ok(user.password !== plainPassword, 'User password in database must be hashed');
  assert.ok(user.password.includes(':'), 'User password must be PBKDF2 salt:hash format');
});

test('OTP-16: Plaintext OTP is NEVER stored in database', async () => {
  const email = `security_otp_${Date.now()}@example.com`;

  await makeRequest('/auth/register', {
    method: 'POST',
    body: {
      name: 'OTP Security User',
      email,
      password: 'SafePassword123!'
    }
  });

  const mail = getLastSentEmailFor(email);
  const otp = extractOtpFromMail(mail);

  const pending = await PendingRegistration.findOne({ normalizedEmail: email }).select('+otpVerifier');
  assert.notStrictEqual(pending.otpVerifier, otp, 'OTP must not be stored in plaintext');
  assert.strictEqual(pending.otpVerifier.length, 64, 'OTP verifier must be a 64-character SHA-256 HMAC hex string');
});

test('OTP-17: Verification status endpoint returns masked email and timer info', async () => {
  const email = `status_test_${Date.now()}@example.com`;

  await makeRequest('/auth/register', {
    method: 'POST',
    body: {
      name: 'Status Check User',
      email,
      password: 'StatusPassword123!'
    }
  });

  const statusRes = await makeRequest(`/auth/verification-status?email=${encodeURIComponent(email)}`);
  assert.strictEqual(statusRes.status, 200);
  assert.strictEqual(statusRes.data.success, true);
  assert.strictEqual(statusRes.data.hasPending, true);
  assert.ok(statusRes.data.maskedEmail.includes('*'));
  assert.ok(statusRes.data.remainingSeconds > 0);
});

test('OTP-18: Concurrent verification requests do not create duplicate accounts', async () => {
  const email = `concurrent_${Date.now()}@example.com`;

  await makeRequest('/auth/register', {
    method: 'POST',
    body: {
      name: 'Concurrent User',
      email,
      password: 'ConcurrentPassword123!'
    }
  });

  const mail = getLastSentEmailFor(email);
  const otp = extractOtpFromMail(mail);

  // Send two verification requests simultaneously
  const [res1, res2] = await Promise.all([
    makeRequest('/auth/verify-email', { method: 'POST', body: { email, otp } }),
    makeRequest('/auth/verify-email', { method: 'POST', body: { email, otp } })
  ]);

  // At least one must succeed with 200, the other must fail gracefully without 500 error
  const statuses = [res1.status, res2.status];
  assert.ok(statuses.includes(200), 'At least one concurrent verification must succeed');
  assert.ok(!statuses.includes(500), 'Neither request should crash with 500');

  // Verify only 1 user exists in database
  const userCount = await User.countDocuments({ email });
  assert.strictEqual(userCount, 1, 'Exactly one user account must be created');
});

async function withTempEnv(overrides, fn) {
  const keys = Object.keys(overrides);
  const previous = {};
  for (const key of keys) {
    previous[key] = process.env[key];
    if (overrides[key] === undefined) {
      delete process.env[key];
    } else {
      process.env[key] = overrides[key];
    }
  }
  try {
    return await fn();
  } finally {
    for (const key of keys) {
      if (previous[key] === undefined) {
        delete process.env[key];
      } else {
        process.env[key] = previous[key];
      }
    }
  }
}

test('OTP-19: Production registration returns 503 instead of fake success when SMTP/HTTPS providers are unconfigured', async () => {
  await withTempEnv(
    {
      NODE_ENV: 'production',
      SMTP_USER: undefined,
      SMTP_PASS: undefined,
      BREVO_API_KEY: undefined,
      RESEND_API_KEY: undefined,
      EMAIL_WEBHOOK_URL: undefined
    },
    async () => {
      const email = `prod_unconfigured_${Date.now()}@example.com`;
      const res = await makeRequest('/auth/register', {
        method: 'POST',
        body: {
          name: 'Prod Test User',
          email,
          password: 'ProdPassword123!'
        }
      });

      assert.strictEqual(res.status, 503, 'Production must fail with 503 when email provider is unconfigured');
      assert.strictEqual(res.data.success, false);
      assert.strictEqual(res.data.code, 'EMAIL_NOT_CONFIGURED');
    }
  );
});

test('OTP-20: sendOtpEmail distinguishes production failure vs dev warning when no email provider is configured', async () => {
  await withTempEnv(
    {
      NODE_ENV: 'production',
      SMTP_USER: undefined,
      SMTP_PASS: undefined,
      BREVO_API_KEY: undefined,
      RESEND_API_KEY: undefined,
      EMAIL_WEBHOOK_URL: undefined,
      npm_lifecycle_event: undefined,
      TEST_MODE: undefined
    },
    async () => {
      await assert.rejects(
        () =>
          sendOtpEmail({
            to: 'prodcheck@example.com',
            name: 'Prod Check',
            otp: '123456'
          }),
        (err) => err && err.code === 'EMAIL_NOT_CONFIGURED' && err.statusCode === 503
      );

      process.env.NODE_ENV = 'development';
      const devResult = await sendOtpEmail({
        to: 'devcheck@example.com',
        name: 'Dev Check',
        otp: '123456'
      });
      assert.strictEqual(devResult.delivered, false);
      assert.strictEqual(devResult.reason, 'unconfigured_smtp');
    }
  );
});

test('OTP-21: sendOtpEmail dispatches via HTTPS Brevo/Resend API on port 443 when configured', async () => {
  const originalFetch = global.fetch;
  const requests = [];

  global.fetch = async (url, init) => {
    requests.push({ url, init, body: JSON.parse(init.body) });
    return new Response(JSON.stringify({ messageId: '<https-msg-1>', id: 'resend-msg-1' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  };

  try {
    await withTempEnv(
      {
        NODE_ENV: 'production',
        BREVO_API_KEY: 'xkeysib-test-key',
        RESEND_API_KEY: undefined,
        EMAIL_WEBHOOK_URL: undefined,
        MAIL_FROM: 'Gujarat Tourism <gujarattourism.verify@gmail.com>'
      },
      async () => {
        const result = await sendOtpEmail({
          to: 'traveler@example.com',
          name: 'Kiran Patel',
          otp: '987654'
        });
        assert.strictEqual(result.delivered, true);
        assert.strictEqual(result.provider, 'brevo');
        assert.strictEqual(requests[0].url, 'https://api.brevo.com/v3/smtp/email');
        assert.strictEqual(requests[0].init.headers['api-key'], 'xkeysib-test-key');
        assert.strictEqual(requests[0].body.sender.email, 'gujarattourism.verify@gmail.com');
        assert.strictEqual(requests[0].body.to[0].email, 'traveler@example.com');
      }
    );

    await withTempEnv(
      {
        NODE_ENV: 'production',
        BREVO_API_KEY: undefined,
        RESEND_API_KEY: 're_test_key',
        RESEND_FROM: 'Gujarat Tourism <onboarding@resend.dev>',
        EMAIL_WEBHOOK_URL: undefined
      },
      async () => {
        const result = await sendOtpEmail({
          to: 'traveler2@example.com',
          name: 'Meera Shah',
          otp: '112233'
        });
        assert.strictEqual(result.delivered, true);
        assert.strictEqual(result.provider, 'resend');
        assert.strictEqual(requests[1].url, 'https://api.resend.com/emails');
        assert.strictEqual(requests[1].init.headers.Authorization, 'Bearer re_test_key');
        assert.strictEqual(requests[1].body.to[0], 'traveler2@example.com');
      }
    );
  } finally {
    global.fetch = originalFetch;
  }
});

test('OTP-22: Failed resend dispatch does not consume resendCount or trigger cooldown', async () => {
  const email = `resend_fail_${Date.now()}@example.com`;
  const regRes = await makeRequest('/auth/register', {
    method: 'POST',
    body: {
      name: 'Retry Safe User',
      email,
      password: 'RetryPassword123!'
    }
  });
  assert.strictEqual(regRes.status, 200);

  // Backdate lastSentAt so cooldown has elapsed
  await PendingRegistration.updateOne(
    { normalizedEmail: email },
    { $set: { lastSentAt: new Date(Date.now() - 120 * 1000) } }
  );

  await withTempEnv(
    {
      NODE_ENV: 'production',
      SMTP_USER: undefined,
      SMTP_PASS: undefined,
      BREVO_API_KEY: undefined,
      RESEND_API_KEY: undefined,
      EMAIL_WEBHOOK_URL: undefined
    },
    async () => {
      const failRes = await makeRequest('/auth/resend-otp', {
        method: 'POST',
        body: { email }
      });
      assert.strictEqual(failRes.status, 503);
    }
  );

  const pending = await PendingRegistration.findOne({ normalizedEmail: email });
  assert.strictEqual(pending.resendCount, 0, 'Failed email dispatch must not increment resendCount');
});

test('OTP-23: Email webhook handles Apps Script JSON confirmation and rejects HTML login responses', async () => {
  const originalFetch = global.fetch;

  try {
    global.fetch = async () =>
      new Response('<html><body>Sign in - Google Accounts</body></html>', {
        status: 200,
        headers: { 'Content-Type': 'text/html' }
      });

    await withTempEnv(
      {
        NODE_ENV: 'production',
        BREVO_API_KEY: undefined,
        RESEND_API_KEY: undefined,
        EMAIL_WEBHOOK_URL: 'https://script.google.com/macros/s/test/exec',
        EMAIL_WEBHOOK_SECRET: 'topsecret'
      },
      async () => {
        await assert.rejects(
          () => sendOtpEmail({ to: 'user@example.com', name: 'Test User', otp: '123456' }),
          (err) => err && err.code === 'EMAIL_PROVIDER_ERROR'
        );

        global.fetch = async () =>
          new Response(JSON.stringify({ success: true }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
          });

        const okRes = await sendOtpEmail({
          to: 'user@example.com',
          name: 'Test User',
          otp: '123456'
        });
        assert.strictEqual(okRes.delivered, true);
        assert.strictEqual(okRes.provider, 'webhook');
      }
    );
  } finally {
    global.fetch = originalFetch;
  }
});
