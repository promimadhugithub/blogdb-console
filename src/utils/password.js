const crypto = require('crypto');

// Passwords are stored as "salt:hash" (hex) using Node's built-in scrypt,
// so no plain-text passwords are ever saved and no extra package is needed.

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password, stored) {
  const [salt, hash] = String(stored).split(':');
  if (!salt || !hash) return false;
  const attempt = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(hash, 'hex');
  return expected.length === attempt.length && crypto.timingSafeEqual(attempt, expected);
}

module.exports = { hashPassword, verifyPassword };
