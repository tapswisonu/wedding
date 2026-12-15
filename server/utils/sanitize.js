import crypto from 'node:crypto';

const TOKEN_ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789';
const TOKEN_LENGTH = 7;

function stripControlChars(text) {
  let out = '';
  for (let i = 0; i < text.length; i += 1) {
    const code = text.charCodeAt(i);
    out += code <= 31 || code === 127 ? ' ' : text[i];
  }
  return out;
}

/**
 * Sanitizes a guest name by removing HTML angle brackets, braces, control characters,
 * and collapsing extra whitespace while preserving Unicode/Hindi characters.
 */
export function sanitizeGuestName(rawValue) {
  if (typeof rawValue !== 'string') return '';

  return stripControlChars(rawValue)
    .replace(/[<>{}`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Validates and returns sanitized guest name or an error message.
 */
export function validateGuestName(rawValue) {
  const sanitized = sanitizeGuestName(rawValue);

  if (!sanitized || sanitized.length < 2) {
    return { valid: false, error: 'Guest name must be at least 2 characters long.' };
  }

  if (sanitized.length > 80) {
    return { valid: false, error: 'Guest name must be 80 characters or fewer.' };
  }

  if (!/[\p{L}\p{N}]/u.test(sanitized)) {
    return { valid: false, error: 'Guest name must include valid letters or numbers.' };
  }

  return { valid: true, name: sanitized };
}

/**
 * Generates a short URL-safe invitation token using cryptographically strong randomness.
 */
export function generateInviteToken(length = TOKEN_LENGTH) {
  const bytes = crypto.randomBytes(length);
  let token = '';
  for (let i = 0; i < length; i += 1) {
    token += TOKEN_ALPHABET[bytes[i] % TOKEN_ALPHABET.length];
  }
  return token;
}

/**
 * Checks whether an invitation token matches the expected safe URL format.
 */
export function isValidTokenFormat(token) {
  return typeof token === 'string' && /^[a-z0-9]{4,24}$/i.test(token.trim());
}

/**
 * Escapes special RegExp characters for safe MongoDB search filters.
 */
export function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
