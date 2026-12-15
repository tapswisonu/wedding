function stripControlChars(text) {
  let out = '';
  for (let i = 0; i < text.length; i += 1) {
    const code = text.charCodeAt(i);
    out += code <= 31 || code === 127 ? ' ' : text[i];
  }
  return out;
}

/**
 * Sanitizes a guest name coming from URL query parameters or user input.
 */
export function sanitizeClientGuestName(rawValue) {
  if (typeof rawValue !== 'string') return '';

  const cleaned = stripControlChars(rawValue)
    .replace(/[<>{}`]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 80);

  if (cleaned.length < 2 || !/[\p{L}\p{N}]/u.test(cleaned)) {
    return '';
  }

  return cleaned;
}

/**
 * Parses current browser location to determine active view, invite token, or `?name=` query param.
 */
export function getRouteContext(loc = window.location) {
  const pathname = (loc?.pathname || '/').replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(loc?.search || '');
  const queryName = sanitizeClientGuestName(params.get('name') || '');

  if (pathname === '/admin') {
    return { view: 'admin', token: null, queryName: '' };
  }

  const inviteMatch = pathname.match(/^\/invite\/([a-zA-Z0-9_-]{3,32})$/);
  if (inviteMatch) {
    return {
      view: 'invitation',
      token: inviteMatch[1].toLowerCase(),
      queryName,
    };
  }

  return {
    view: 'invitation',
    token: null,
    queryName,
  };
}

/**
 * Returns a clean display name with "Guest" fallback when no name is resolved.
 */
export function getGuestDisplayName(guestName) {
  return sanitizeClientGuestName(guestName) || 'Guest';
}

/**
 * Builds the full personalized invitation link for a guest token.
 */
export function buildInviteUrl(token, origin = window.location.origin) {
  return `${origin}/invite/${token}`;
}

/**
 * Generates the exact WhatsApp invitation sharing message for a guest.
 */
export function buildWhatsAppShareMessage(guestName, inviteUrl) {
  const safeName = getGuestDisplayName(guestName);
  return [
    `Hello ${safeName}! ❤️`,
    '',
    'You are specially invited to celebrate our wedding.',
    '',
    'We would be delighted to have you with us on our special day.',
    '',
    'Open your personalized invitation here:',
    inviteUrl,
    '',
    'With love ❤️',
  ].join('\n');
}

/**
 * Builds a ready-to-open WhatsApp URL (`wa.me`) pre-populated with the invitation text.
 */
export function buildWhatsAppShareHref(guestName, inviteUrl) {
  const text = buildWhatsAppShareMessage(guestName, inviteUrl);
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
