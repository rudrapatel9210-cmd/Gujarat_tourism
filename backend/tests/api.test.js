process.env.NODE_ENV = 'test';
const test = require('node:test');
const assert = require('node:assert');
const http = require('http');
require('../src/utils/envLoader');
const app = require('../src/app');
const { setupTestDB, teardownTestDB } = require('./testDb');
const Package = require('../src/models/Package');
const User = require('../src/models/User');
const { getLastSentEmailFor } = require('../src/services/emailService');

let server;
let baseUrl;
let samplePackageId;

test.before(async () => {
  await setupTestDB();
  await new Promise((resolve) => {
    server = app.listen(0, () => {
      const port = server.address().port;
      baseUrl = `http://127.0.0.1:${port}/api/v1`;
      resolve();
    });
  });

  // Ensure at least one test package exists
  const existingPkg = await Package.findOne();
  if (existingPkg) {
    samplePackageId = existingPkg._id.toString();
  } else {
    const newPkg = await Package.create({
      name: 'Rann of Kutch Odyssey Test',
      slug: `kutch-test-${Date.now()}`,
      category: 'Beaches',
      durationDays: 4,
      durationNights: 3,
      durationText: '4 Days / 3 Nights',
      price: 20000,
      accommodationTiers: {
        budget: { price: 16000, hotelType: '2-Star' },
        threeStar: { price: 20000, hotelType: '3-Star' },
        fourStar: { price: 28000, hotelType: '4-Star' }
      },
      description: 'Test tour package description',
      highlights: ['Highlight 1', 'Highlight 2'],
      itinerary: [{ day: 1, title: 'Arrival', description: 'Check-in and welcome dinner' }],
      inclusions: ['Breakfast', 'Transfers'],
      exclusions: ['Flights'],
      images: ['https://images.unsplash.com/photo-1609137144822-0c9f809d3b5b'],
      availability: true
    });
    samplePackageId = newPkg._id.toString();
  }

  // Ensure admin user exists for test suite
  const existingAdmin = await User.findOne({ email: 'admin@gujarattourism.gov.in' });
  if (!existingAdmin) {
    await User.create({
      name: 'Gujarat Tourism Admin',
      email: 'admin@gujarattourism.gov.in',
      password: 'Admin@Gujarat2025!',
      role: 'admin'
    });
  }
});

test.after(async () => {
  if (server) await new Promise((resolve) => server.close(resolve));
  await teardownTestDB();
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

test('1. Health Check Endpoint', async () => {
  const res = await makeRequest('/health');
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.data.status, 'OK');
  assert.strictEqual(res.data.service, 'Gujarat Tourism REST API');
});

test('2. Destinations API - Listing, Search & Categories', async () => {
  const res = await makeRequest('/destinations');
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.data.success, true);
  assert.ok(Array.isArray(res.data.destinations));

  const catRes = await makeRequest('/destinations/categories');
  assert.strictEqual(catRes.status, 200);
  assert.strictEqual(catRes.data.success, true);
  assert.ok(Array.isArray(catRes.data.categories));
});

test('3. Tour Packages API - Listing and Accommodation Tiers', async () => {
  const res = await makeRequest('/packages');
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.data.success, true);
  assert.ok(Array.isArray(res.data.packages));

  if (res.data.packages.length > 0) {
    const first = res.data.packages[0];
    assert.ok(first.accommodationTiers);
    assert.ok(first.accommodationTiers.budget);
    assert.ok(first.accommodationTiers.threeStar);
    assert.ok(first.accommodationTiers.fourStar);
  }
});

test('4. End-to-End User Auth, Booking, Calculation & Ownership Verification', async () => {
  const uniqueEmail = `traveler_${Date.now()}@test.com`;

  // A. Register (initiates OTP verification)
  const regRes = await makeRequest('/auth/register', {
    method: 'POST',
    body: {
      name: 'Pooja Varma',
      email: uniqueEmail,
      password: 'TravelerPassword123!',
      phone: '9876543210'
    }
  });
  assert.strictEqual(regRes.status, 200);
  assert.strictEqual(regRes.data.success, true);
  assert.strictEqual(regRes.data.pendingVerification, true);

  // Retrieve dispatched test OTP
  const sentMail = getLastSentEmailFor(uniqueEmail);
  assert.ok(sentMail, 'OTP email should be sent');
  const otpMatch = sentMail.text.match(/\[\s*(\d{6})\s*\]/);
  assert.ok(otpMatch, 'OTP code should be in email text');
  const otp = otpMatch[1];

  // Verify OTP to complete registration & receive token
  const verifyRes = await makeRequest('/auth/verify-email', {
    method: 'POST',
    body: {
      email: uniqueEmail,
      otp
    }
  });
  assert.strictEqual(verifyRes.status, 200);
  assert.strictEqual(verifyRes.data.success, true);
  const token = verifyRes.data.token;
  assert.ok(token);

  // B. Get Me
  const meRes = await makeRequest('/auth/me', {
    headers: { Authorization: `Bearer ${token}` }
  });
  assert.strictEqual(meRes.status, 200);
  assert.strictEqual(meRes.data.user.email, uniqueEmail);

  // C. Create Booking with 2 travellers
  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + 20);

  const bookRes = await makeRequest('/bookings', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: {
      packageId: samplePackageId,
      travelDate: futureDate.toISOString(),
      accommodationTier: 'threeStar',
      travellers: [
        { fullName: 'Pooja Varma', age: 29, gender: 'Female' },
        { fullName: 'Karan Varma', age: 31, gender: 'Male' }
      ],
      contactInfo: {
        contactName: 'Pooja Varma',
        contactEmail: uniqueEmail,
        contactPhone: '9876543210'
      },
      specialRequests: 'Window seat preference'
    }
  });
  assert.strictEqual(bookRes.status, 201);
  assert.strictEqual(bookRes.data.success, true);
  const booking = bookRes.data.booking;
  assert.ok(booking.bookingReference.startsWith('GUJ-'));
  assert.strictEqual(booking.travellerCount, 2);
  assert.strictEqual(booking.bookingStatus, 'confirmed');
  assert.strictEqual(booking.totalAmount, booking.subtotal + booking.taxAmount);

  // D. Verify Booking in My History
  const myRes = await makeRequest('/bookings/my', {
    headers: { Authorization: `Bearer ${token}` }
  });
  assert.strictEqual(myRes.status, 200);
  assert.strictEqual(myRes.data.success, true);
  assert.ok(myRes.data.bookings.some((b) => b.bookingReference === booking.bookingReference));

  // E. Cancel Booking with 20% deduction policy check
  const cancelRes = await makeRequest(`/bookings/${booking._id}/cancel`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}` },
    body: { reason: 'Personal scheduling conflict' }
  });
  assert.strictEqual(cancelRes.status, 200);
  assert.strictEqual(cancelRes.data.success, true);
  assert.strictEqual(cancelRes.data.booking.bookingStatus, 'cancelled');
  assert.strictEqual(cancelRes.data.booking.cancellation.deductionPercentage, 20);
  assert.strictEqual(
    cancelRes.data.booking.cancellation.deductionAmount,
    Math.round(booking.totalAmount * 0.2)
  );

  // F. User cannot access protected Admin APIs
  const adminDashRes = await makeRequest('/admin/dashboard', {
    headers: { Authorization: `Bearer ${token}` }
  });
  assert.strictEqual(adminDashRes.status, 403);
});

test('5. Admin Operations - Login, Dashboard Metrics, Management', async () => {
  // A. Admin Login
  const loginRes = await makeRequest('/auth/login', {
    method: 'POST',
    body: {
      email: 'admin@gujarattourism.gov.in',
      password: 'Admin@Gujarat2025!'
    }
  });
  assert.strictEqual(loginRes.status, 200);
  assert.strictEqual(loginRes.data.success, true);
  assert.strictEqual(loginRes.data.user.role, 'admin');
  const adminToken = loginRes.data.token;

  // B. Admin Dashboard Stats
  const statsRes = await makeRequest('/admin/dashboard', {
    headers: { Authorization: `Bearer ${adminToken}` }
  });
  assert.strictEqual(statsRes.status, 200);
  assert.strictEqual(statsRes.data.success, true);
  assert.ok(statsRes.data.stats.totalPackages >= 0);
  assert.ok(statsRes.data.stats.totalBookings >= 0);

  // C. Admin Booking List
  const allBookingsRes = await makeRequest('/admin/bookings', {
    headers: { Authorization: `Bearer ${adminToken}` }
  });
  assert.strictEqual(allBookingsRes.status, 200);
  assert.strictEqual(allBookingsRes.data.success, true);
  assert.ok(Array.isArray(allBookingsRes.data.bookings));

  // D. Admin Customer List
  const customersRes = await makeRequest('/admin/customers', {
    headers: { Authorization: `Bearer ${adminToken}` }
  });
  assert.strictEqual(customersRes.status, 200);
  assert.strictEqual(customersRes.data.success, true);
  assert.ok(Array.isArray(customersRes.data.customers));
});

test('6. Contact Enquiry Submission & Admin Management', async () => {
  // Submit enquiry
  const enqRes = await makeRequest('/enquiries', {
    method: 'POST',
    body: {
      name: 'Nikhil Trivedi',
      email: 'nikhil@example.com',
      phone: '9822334455',
      subject: 'Inquiry regarding Dholavira guided tour',
      message: 'Hello, are there licensed guides available in Gujarati for senior citizens?'
    }
  });
  assert.strictEqual(enqRes.status, 201);
  assert.strictEqual(enqRes.data.success, true);
  assert.ok(enqRes.data.enquiry._id);
});
