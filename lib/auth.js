export const SESSION_COOKIE = 'admin_session';
const SESSION_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours

function getSecret() {
  const secret = process.env.AUTH_SECRET;
  if (!secret) {
    throw new Error('AUTH_SECRET is not set');
  }
  return secret;
}

function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i++) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}

function toHex(buffer) {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

// Web Crypto / btoa / atob are all available in both the Node and Edge
// runtimes, which keeps this module usable from middleware.js (Edge).
function base64UrlEncode(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlDecode(str) {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/').padEnd(str.length + ((4 - (str.length % 4)) % 4), '=');
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

async function sign(value) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(getSecret()),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(value));
  return toHex(signature);
}

// session = { id, email, role }. role is 'admin' (full access) or
// 'leads' (restricted to the lead pages — enforced in middleware.js).
export async function createSessionToken(session) {
  const expires = Date.now() + SESSION_TTL_MS;
  const claims = base64UrlEncode(JSON.stringify({ ...session, expires }));
  const signature = await sign(claims);
  return `${claims}.${signature}`;
}

// Returns the session payload ({ id, email, role, expires }) or null.
// Stateless by design (no DB lookup) so it stays usable from Edge
// middleware — note this means revoking/demoting a user takes effect on
// their next login, not instantly, since the signed token itself is still
// valid until it expires (max 8 hours).
export async function verifySession(token) {
  if (!token) return null;

  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [claims, signature] = parts;
  const expectedSignature = await sign(claims);
  if (!timingSafeEqual(signature, expectedSignature)) return null;

  let payload;
  try {
    payload = JSON.parse(base64UrlDecode(claims));
  } catch {
    return null;
  }

  if (!payload || !payload.role || !Number.isFinite(payload.expires)) return null;
  if (Date.now() > payload.expires) return null;

  return payload;
}

export async function getSession(req) {
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  return verifySession(token);
}

// Back-compat boolean helper — used throughout the existing API routes
// that only need to know "is someone logged in", not who.
export async function isAuthenticated(req) {
  const session = await getSession(req);
  return Boolean(session);
}
