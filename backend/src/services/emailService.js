const nodemailer = require('nodemailer');

// In-memory store for sent emails during test mode
const inMemoryTestMailbox = [];

function getTransporter() {
  const isTest =
    process.env.NODE_ENV === 'test' ||
    process.env.npm_lifecycle_event === 'test' ||
    Boolean(process.env.TEST_MODE);

  if (isTest) {
    return {
      isMock: true,
      sendMail: async (mailOptions) => {
        inMemoryTestMailbox.push({
          ...mailOptions,
          sentAt: new Date()
        });
        return {
          messageId: `test-msg-${Date.now()}@gujarattourism.mock`,
          response: '250 Mock email accepted'
        };
      }
    };
  }

  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = parseInt(process.env.SMTP_PORT || '465', 10);
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user,
      pass
    },
    tls: {
      rejectUnauthorized: process.env.NODE_ENV === 'production'
    }
  });
}

function buildHtmlTemplate({ name, otp, ttlMinutes }) {
  const recipientName = name ? name.trim() : 'Valued Traveler';
  const validity = ttlMinutes || 5;

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Gujarat Tourism Verification Code</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      background-color: #f4efe6;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      color: #1a2530;
    }
    .wrapper {
      max-width: 600px;
      margin: 30px auto;
      background: #ffffff;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 20px rgba(13, 30, 58, 0.1);
      border: 1px solid #e5d8b8;
    }
    .header {
      background: linear-gradient(135deg, #0d1e3a 0%, #061124 100%);
      padding: 35px 25px;
      text-align: center;
      border-bottom: 3px solid #d4af37;
    }
    .header-logo {
      font-size: 40px;
      margin-bottom: 8px;
    }
    .brand-title {
      color: #ffffff;
      font-size: 24px;
      letter-spacing: 2px;
      text-transform: uppercase;
      font-weight: 700;
      margin: 0;
    }
    .brand-tagline {
      color: #d4af37;
      font-size: 13px;
      text-transform: uppercase;
      letter-spacing: 3px;
      margin-top: 6px;
      font-weight: 500;
    }
    .content {
      padding: 35px 30px;
      line-height: 1.6;
    }
    .greeting {
      font-size: 20px;
      font-weight: 700;
      color: #0d1e3a;
      margin-top: 0;
      margin-bottom: 12px;
    }
    .desc {
      font-size: 15px;
      color: #4a5568;
      margin-bottom: 25px;
    }
    .otp-card {
      background: #fdfaf3;
      border: 2px dashed #d4af37;
      border-radius: 10px;
      padding: 24px 20px;
      text-align: center;
      margin: 25px 0;
    }
    .otp-label {
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 2px;
      color: #718096;
      font-weight: 600;
      margin-bottom: 8px;
    }
    .otp-code {
      font-size: 38px;
      font-weight: 800;
      letter-spacing: 8px;
      color: #0d1e3a;
      font-family: 'Courier New', Courier, monospace;
      margin: 0;
      padding-left: 8px;
    }
    .otp-expiry {
      font-size: 13px;
      color: #b7791f;
      margin-top: 8px;
      font-weight: 600;
    }
    .warning-box {
      background: #fff8e6;
      border-left: 4px solid #d4af37;
      padding: 12px 16px;
      border-radius: 4px;
      margin: 20px 0;
      font-size: 13px;
      color: #744210;
    }
    .footer {
      background: #0d1e3a;
      padding: 22px 25px;
      text-align: center;
      font-size: 12px;
      color: #cbd5e0;
      border-top: 1px solid #1a2e4c;
    }
    .footer a {
      color: #d4af37;
      text-decoration: none;
    }
    .footer p {
      margin: 4px 0;
    }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="header">
      <div class="header-logo">🦚</div>
      <h1 class="brand-title">Gujarat Tourism</h1>
      <div class="brand-tagline">Land of Legends & Vibrant Heritage</div>
    </div>
    <div class="content">
      <h2 class="greeting">Namaste, ${recipientName}!</h2>
      <p class="desc">
        Thank you for starting your registration with Gujarat Tourism. To complete your account creation and verify your email address, please use the 6-digit one-time verification code below:
      </p>

      <div class="otp-card">
        <div class="otp-label">Your One-Time Verification Code</div>
        <div class="otp-code">${otp}</div>
        <div class="otp-expiry">⏱ Valid for the next ${validity} minutes</div>
      </div>

      <div class="warning-box">
        <strong>🔒 Security Advisory:</strong> This code is confidential. Never share this OTP with anyone, including Gujarat Tourism representatives. Our team will never ask for your verification code.
      </div>

      <p class="desc" style="font-size: 13px; color: #718096; margin-top: 20px;">
        If you did not request to register an account with Gujarat Tourism, please ignore this email or contact support if you suspect unauthorized activity.
      </p>
    </div>
    <div class="footer">
      <p><strong>Tourism Corporation of Gujarat Limited (TCGL)</strong></p>
      <p>Udyog Bhavan, Block No. 16/17, 4th Floor, Sector 11, Gandhinagar - 382017</p>
      <p>Official Portal: <a href="https://www.gujarattourism.com" target="_blank">www.gujarattourism.com</a> | Helpline: 1800 200 5080</p>
      <p style="margin-top: 10px; color: #a0aec0; font-size: 11px;">&copy; ${new Date().getFullYear()} Gujarat Tourism. All rights reserved.</p>
    </div>
  </div>
</body>
</html>
  `.trim();
}

function buildPlainTextTemplate({ name, otp, ttlMinutes }) {
  const recipientName = name ? name.trim() : 'Valued Traveler';
  const validity = ttlMinutes || 5;

  return `
Namaste ${recipientName},

Thank you for registering with Gujarat Tourism — Official Portal.

Your 6-Digit Email Verification Code:
[ ${otp} ]

This code is valid for ${validity} minutes.

SECURITY ADVISORY:
- Never share this code with anyone.
- Gujarat Tourism staff will NEVER ask for your verification code.
- If you did not initiate this registration request, please disregard this email.

Tourism Corporation of Gujarat Limited (TCGL)
Udyog Bhavan, Sector 11, Gandhinagar - 382017
Helpline: 1800 200 5080
Official Portal: https://www.gujarattourism.com
  `.trim();
}

/**
 * Send OTP Verification Email to recipient.
 * @param {Object} options
 * @param {string} options.to - Recipient email address
 * @param {string} options.name - Recipient full name
 * @param {string} options.otp - 6-digit OTP code
 * @param {number} [options.ttlMinutes] - Expiration time in minutes (default 5)
 */
async function sendOtpEmail({ to, name, otp, ttlMinutes = 5 }) {
  const transporter = getTransporter();

  if (!transporter) {
    console.warn(
      `[EmailService] ⚠️ SMTP credentials not configured in backend/.env. ` +
        `Real email delivery skipped for recipient: ${to}. ` +
        `Please configure SMTP_USER and SMTP_PASS to enable live delivery.`
    );
    return {
      delivered: false,
      reason: 'unconfigured_smtp',
      message: 'SMTP credentials pending local configuration in backend/.env'
    };
  }

  const from = process.env.MAIL_FROM || 'Gujarat Tourism <no-reply@gujarattourism.gov.in>';
  const subject = `Gujarat Tourism — Your Registration Verification Code: ${otp}`;
  const html = buildHtmlTemplate({ name, otp, ttlMinutes });
  const text = buildPlainTextTemplate({ name, otp, ttlMinutes });

  try {
    const info = await transporter.sendMail({
      from,
      to,
      subject,
      text,
      html
    });

    return {
      delivered: true,
      messageId: info.messageId,
      envelope: info.envelope
    };
  } catch (error) {
    console.error(`[EmailService] Failed to dispatch OTP email to ${to}:`, error.message);
    throw error;
  }
}

/**
 * Helper to retrieve test emails sent during automated test execution.
 */
function getTestMailbox() {
  return [...inMemoryTestMailbox];
}

function clearTestMailbox() {
  inMemoryTestMailbox.length = 0;
}

function getLastSentEmailFor(email) {
  const normalized = String(email).toLowerCase().trim();
  for (let i = inMemoryTestMailbox.length - 1; i >= 0; i--) {
    if (inMemoryTestMailbox[i].to.toLowerCase().trim() === normalized) {
      return inMemoryTestMailbox[i];
    }
  }
  return null;
}

module.exports = {
  sendOtpEmail,
  getTestMailbox,
  clearTestMailbox,
  getLastSentEmailFor
};
