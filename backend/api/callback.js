const { createHmac, timingSafeEqual } = require('node:crypto');

// PHP http_build_query RFC1738 encoding, as used in ayeT documentation.
function encode(value) {
  return encodeURIComponent(value).replace(/%20/g, '+').replace(/[!'()*~]/g,
    c => '%' + c.charCodeAt(0).toString(16).toUpperCase());
}
function canonicalQuery(rawUrl) {
  const pairs = [...new URL(rawUrl, 'https://example.invalid').searchParams];
  const seen = new Set();
  for (const [key] of pairs) {
    if (!/^[A-Za-z0-9_-]+$/.test(key) || seen.has(key)) throw new Error('invalid_parameters');
    seen.add(key);
  }
  if (!pairs.length) throw new Error('missing_parameters');
  return pairs.sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)
    .map(([k, v]) => encode(k) + '=' + encode(v)).join('&');
}
function verify(rawUrl, signature, secret) {
  if (typeof signature !== 'string' || !/^[a-f0-9]{64}$/i.test(signature)) return false;
  const expected = createHmac('sha256', secret).update(canonicalQuery(rawUrl)).digest();
  return timingSafeEqual(expected, Buffer.from(signature, 'hex'));
}
module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ accepted: false, credited: false });
  }
  const secret = process.env.AYET_API_KEY;
  if (!secret || process.env.VERCEL_ENV === 'production') {
    return res.status(503).json({ accepted: false, reason: 'test_only', credited: false });
  }
  try {
    if (!verify(req.url, req.headers['x-ayetstudios-security-hash'], secret)) {
      return res.status(401).json({ accepted: false, reason: 'invalid_signature', credited: false });
    }
    // Verification-only. No event storage, reward, payout, or live conversion handling.
    return res.status(200).json({ verified: true, mode: 'demo', credited: false });
  } catch {
    return res.status(400).json({ accepted: false, reason: 'invalid_parameters', credited: false });
  }
};
