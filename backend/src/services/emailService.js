const nodemailer = require('nodemailer');

// In-memory store for sent emails during test mode
const inMemoryTestMailbox = [];

function resolveSmtpConfig() {
  const host = (process.env.SMTP_HOST || 'smtp.gmail.com').trim();
  const port = parseInt((process.env.SMTP_PORT || '465').trim(), 10) || 465;
  const secureEnv = (process.env.SMTP_SECURE || '').trim().toLowerCase();
  const secure = secureEnv === 'true' || (secureEnv !== 'false' && port === 465);
  const user = (process.env.SMTP_USER || '').trim();
  const pass = (process.env.SMTP_PASS || '').trim();

  if (!user || !pass) {
    return null;
  }

  return { host, port, secure, user, pass };
}

function buildSmtpTransport({ host, port, secure, user, pass }) {
  return nodemailer.createTransport({
    host,
    port,
    secure,
    requireTLS: !secure && port === 587,
    family: 4,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
    auth: {
      user,
      pass
    },
    tls: {
      rejectUnauthorized: process.env.NODE_ENV === 'production'
    }
  });
}

function isTransientConnectionError(error) {
  const transientCodes = new Set([
    'ETIMEDOUT',
    'ESOCKET',
    'ECONNECTION',
    'ECONNREFUSED',
    'ECONNRESET',
    'ENETUNREACH',
    'EHOSTUNREACH'
  ]);
  return (
    transientCodes.has(error?.code) ||
    /timeout|timed out|socket close|connection/i.test(error?.message || '')
  );
}

function isTestEnvironment() {
  return (
    process.env.NODE_ENV === 'test' ||
    (process.env.NODE_ENV !== 'production' &&
      (process.env.npm_lifecycle_event === 'test' || Boolean(process.env.TEST_MODE)))
  );
}

function parseSenderAddress(rawFrom, fallbackEmail) {
  const cleaned = (rawFrom || '').trim();
  const angleMatch = cleaned.match(/^(?:"?([^"<]+)"?\s*)?<([^>]+)>$/);
  if (angleMatch) {
    return {
      name: (angleMatch[1] || 'Gujarat Tourism').trim(),
      email: angleMatch[2].trim()
    };
  }
  if (cleaned.includes('@')) {
    return { name: 'Gujarat Tourism', email: cleaned };
  }
  return {
    name: 'Gujarat Tourism',
    email: fallbackEmail || 'no-reply@gujarattourism.gov.in'
  };
}

function resolveSenderDetails() {
  const smtpUser = (process.env.SMTP_USER || '').trim();
  const brevoSender = (process.env.BREVO_SENDER_EMAIL || '').trim();
  const configuredFrom = (process.env.MAIL_FROM || '').trim();
  const fallbackEmail = smtpUser || brevoSender || 'no-reply@gujarattourism.gov.in';
  const sender = parseSenderAddress(configuredFrom, fallbackEmail);
  const formattedFrom = configuredFrom || `${sender.name} <${sender.email}>`;
  return { formattedFrom, sender };
}

function resolveHttpProvider() {
  const brevoApiKey = (process.env.BREVO_API_KEY || '').trim();
  if (brevoApiKey) {
    return { mode: 'brevo', apiKey: brevoApiKey };
  }

  const resendApiKey = (process.env.RESEND_API_KEY || '').trim();
  if (resendApiKey) {
    return { mode: 'resend', apiKey: resendApiKey };
  }

  const webhookUrl = (process.env.EMAIL_WEBHOOK_URL || '').trim();
  if (webhookUrl) {
    return {
      mode: 'webhook',
      webhookUrl,
      webhookSecret: (process.env.EMAIL_WEBHOOK_SECRET || '').trim()
    };
  }

  return null;
}

function getEmailDeliveryStatus() {
  if (isTestEnvironment()) {
    return { configured: true, mode: 'test-mock' };
  }
  const httpProvider = resolveHttpProvider();
  if (httpProvider) {
    return { configured: true, mode: httpProvider.mode };
  }
  if (resolveSmtpConfig()) {
    return { configured: true, mode: 'smtp' };
  }
  return { configured: false, mode: 'unconfigured' };
}

async function postJsonWithTimeout(url, headers, payload, providerName) {
  const response = await fetch(url, {
    method: 'POST',
    redirect: 'follow',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...headers
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15000)
  });

  const rawBody = await response.text();
  let parsed = null;
  try {
    parsed = rawBody ? JSON.parse(rawBody) : null;
  } catch {
    parsed = null;
  }

  if (!response.ok) {
    const detail = parsed?.message || parsed?.error || rawBody || `HTTP ${response.status}`;
    const err = new Error(`${providerName} email API error (${response.status}): ${detail}`);
    err.statusCode = 502;
    err.code = 'EMAIL_PROVIDER_ERROR';
    throw err;
  }

  if (!parsed && rawBody && rawBody.trim().startsWith('<')) {
    const err = new Error(
      `${providerName} returned an HTML page instead of JSON. If using Google Apps Script, ensure "Who has access" is set to "Anyone" and use the /exec URL.`
    );
    err.statusCode = 502;
    err.code = 'EMAIL_PROVIDER_ERROR';
    throw err;
  }

  return parsed || {};
}

async function sendViaHttpProvider(provider, { to, name, subject, text, html, formattedFrom, sender }) {
  if (provider.mode === 'brevo') {
    const data = await postJsonWithTimeout(
      'https://api.brevo.com/v3/smtp/email',
      { 'api-key': provider.apiKey },
      {
        sender,
        to: [{ email: to, name: name ? name.trim() : to }],
        subject,
        htmlContent: html,
        textContent: text
      },
      'Brevo'
    );
    return {
      delivered: true,
      provider: 'brevo',
      messageId: data.messageId || `brevo-${Date.now()}`,
      envelope: { from: sender.email, to: [to] }
    };
  }

  if (provider.mode === 'resend') {
    const resendFrom = (process.env.RESEND_FROM || '').trim() || formattedFrom;
    const data = await postJsonWithTimeout(
      'https://api.resend.com/emails',
      { Authorization: `Bearer ${provider.apiKey}` },
      {
        from: resendFrom,
        to: [to],
        subject,
        html,
        text
      },
      'Resend'
    );
    return {
      delivered: true,
      provider: 'resend',
      messageId: data.id || `resend-${Date.now()}`,
      envelope: { from: resendFrom, to: [to] }
    };
  }

  const webhookHeaders = {};
  if (provider.webhookSecret) {
    webhookHeaders['x-webhook-secret'] = provider.webhookSecret;
  }
  const data = await postJsonWithTimeout(
    provider.webhookUrl,
    webhookHeaders,
    {
      to,
      name: name ? name.trim() : '',
      subject,
      html,
      text,
      from: formattedFrom,
      secret: provider.webhookSecret || undefined
    },
    'Webhook'
  );
  if (!data || data.success !== true) {
    const err = new Error(
      (data && data.message) || 'Email webhook rejected delivery without confirming success.'
    );
    err.statusCode = 502;
    err.code = 'EMAIL_PROVIDER_ERROR';
    throw err;
  }
  return {
    delivered: true,
    provider: 'webhook',
    messageId: data.messageId || `webhook-${Date.now()}`,
    envelope: { from: sender.email, to: [to] }
  };
}

function getTransporter() {
  if (isTestEnvironment()) {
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

  const smtpConfig = resolveSmtpConfig();
  if (!smtpConfig) {
    return null;
  }

  return buildSmtpTransport(smtpConfig);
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
  const { formattedFrom, sender } = resolveSenderDetails();
  const subject = `Gujarat Tourism — Your Registration Verification Code: ${otp}`;
  const html = buildHtmlTemplate({ name, otp, ttlMinutes });
  const text = buildPlainTextTemplate({ name, otp, ttlMinutes });

  if (isTestEnvironment()) {
    const mockTransporter = getTransporter();
    const info = await mockTransporter.sendMail({
      from: formattedFrom,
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
  }

  // Prefer HTTPS (port 443) email APIs when configured (required on hosts blocking outbound SMTP like Render free tier)
  const httpProvider = resolveHttpProvider();
  if (httpProvider) {
    try {
      return await sendViaHttpProvider(httpProvider, {
        to,
        name,
        subject,
        text,
        html,
        formattedFrom,
        sender
      });
    } catch (providerError) {
      console.error(
        `[EmailService] ${httpProvider.mode} API dispatch failed for ${to}:`,
        providerError.message
      );
      throw providerError;
    }
  }

  const transporter = getTransporter();

  if (!transporter) {
    if (process.env.NODE_ENV === 'production') {
      console.error(
        `[EmailService] No email provider configured in production environment; cannot deliver OTP to ${to}.`
      );
      const configError = new Error(
        'Email delivery service is not configured on the server (set BREVO_API_KEY, RESEND_API_KEY, EMAIL_WEBHOOK_URL, or SMTP_USER/SMTP_PASS).'
      );
      configError.statusCode = 503;
      configError.code = 'EMAIL_NOT_CONFIGURED';
      throw configError;
    }

    console.warn(
      `[EmailService] ⚠️ Email provider not configured in backend/.env. ` +
        `Real email delivery skipped for recipient: ${to}.`
    );
    return {
      delivered: false,
      reason: 'unconfigured_smtp',
      message: 'Email credentials pending local configuration in backend/.env'
    };
  }

  const mailOptions = { from: formattedFrom, to, subject, text, html };

  try {
    const info = await transporter.sendMail(mailOptions);

    return {
      delivered: true,
      messageId: info.messageId,
      envelope: info.envelope
    };
  } catch (error) {
    const smtpConfig = resolveSmtpConfig();
    if (
      !transporter.isMock &&
      smtpConfig &&
      smtpConfig.host === 'smtp.gmail.com' &&
      smtpConfig.port === 465 &&
      isTransientConnectionError(error)
    ) {
      console.warn(
        `[EmailService] Port 465 connection failed (${error.code || error.message}); retrying Gmail SMTP via STARTTLS port 587...`
      );
      try {
        const fallbackTransport = buildSmtpTransport({ ...smtpConfig, port: 587, secure: false });
        const fallbackInfo = await fallbackTransport.sendMail(mailOptions);
        return {
          delivered: true,
          messageId: fallbackInfo.messageId,
          envelope: fallbackInfo.envelope
        };
      } catch (fallbackError) {
        console.error(
          `[EmailService] Gmail port 587 fallback failed for ${to} (note: Render Free tier blocks outbound SMTP ports 25/465/587; use BREVO_API_KEY or EMAIL_WEBHOOK_URL over HTTPS):`,
          fallbackError.message
        );
        throw fallbackError;
      }
    }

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
  getEmailDeliveryStatus,
  getTestMailbox,
  clearTestMailbox,
  getLastSentEmailFor
};
