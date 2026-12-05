const https = require('https');

/**
 * Verify Google ID Token against Google's public tokeninfo endpoint.
 * Validates cryptographic signature, issuer, expiry, and audience.
 *
 * @param {string} idToken - The JWT credential returned by Google Identity Services
 * @returns {Promise<{ googleId: string, email: string, name: string, avatar: string }>}
 */
async function verifyGoogleIdToken(idToken) {
  if (!idToken || typeof idToken !== 'string' || !idToken.trim()) {
    throw new Error('Google ID token is required.');
  }

  // Support mocked tokens for automated backend test suite
  if (process.env.NODE_ENV === 'test' && idToken.startsWith('mock-google-token-')) {
    const rawPayload = idToken.replace('mock-google-token-', '');
    try {
      const parsed = JSON.parse(Buffer.from(rawPayload, 'base64').toString('utf8'));
      if (parsed.isExpired) {
        throw new Error('Google ID token has expired.');
      }
      if (parsed.audMismatch) {
        throw new Error('Token audience mismatch: Client ID does not match backend configuration.');
      }
      if (parsed.invalidIssuer) {
        throw new Error('Token issuer is not Google.');
      }
      return {
        googleId: parsed.sub || 'google_mock_sub_12345',
        email: String(parsed.email || 'traveler@gmail.com').toLowerCase().trim(),
        name: parsed.name || 'Google Traveler',
        avatar: parsed.picture || ''
      };
    } catch (e) {
      throw new Error(e.message || 'Invalid mock Google token payload.');
    }
  }

  const tokenUrl = `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken.trim())}`;

  const payload = await new Promise((resolve, reject) => {
    const req = https.get(tokenUrl, { timeout: 8000 }, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          if (res.statusCode !== 200 || parsed.error) {
            return reject(
              new Error(parsed.error_description || parsed.error || 'Failed to verify Google ID token.')
            );
          }
          resolve(parsed);
        } catch (err) {
          reject(new Error('Malformed response from Google verification endpoint.'));
        }
      });
    });

    req.on('timeout', () => {
      req.destroy();
      reject(new Error('Timeout connecting to Google authentication servers.'));
    });

    req.on('error', (err) => {
      reject(new Error(`Network error connecting to Google servers: ${err.message}`));
    });
  });

  // 1. Validate Audience (Client ID)
  const configuredClientId = process.env.GOOGLE_CLIENT_ID;
  if (configuredClientId) {
    if (payload.aud !== configuredClientId) {
      throw new Error(
        `Token audience mismatch: Token was issued for "${payload.aud}", but server expects "${configuredClientId}".`
      );
    }
  }

  // 2. Validate Issuer
  const validIssuers = ['accounts.google.com', 'https://accounts.google.com'];
  if (!validIssuers.includes(payload.iss)) {
    throw new Error(`Invalid token issuer: "${payload.iss}". Expected Google.`);
  }

  // 3. Validate Expiry
  const currentSeconds = Math.floor(Date.now() / 1000);
  if (payload.exp && Number(payload.exp) < currentSeconds) {
    throw new Error('Google ID token has expired. Please sign in again.');
  }

  // 4. Validate Email & Email Verification
  if (!payload.email) {
    throw new Error('Google ID token did not contain an email address.');
  }

  const isEmailVerified = payload.email_verified === 'true' || payload.email_verified === true;
  if (!isEmailVerified) {
    throw new Error('Google account email is not verified by Google.');
  }

  return {
    googleId: payload.sub,
    email: String(payload.email).toLowerCase().trim(),
    name: (payload.name && payload.name.trim()) || payload.email.split('@')[0],
    avatar: payload.picture || ''
  };
}

module.exports = {
  verifyGoogleIdToken
};
