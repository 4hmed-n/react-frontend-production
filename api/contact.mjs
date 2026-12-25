const site = 'https://react-frontend-production.vercel.app';
const recipient = 'ahmednuman3044@gmail.com';

// Best-effort burst protection per warm function instance.
const lastAttempt = new Map();
function throttled(ip) {
  const now = Date.now();
  for (const [key, time] of lastAttempt) {
    if (now - time >= 15000) lastAttempt.delete(key);
  }
  if (lastAttempt.has(ip) || lastAttempt.size >= 1000) return true;
  lastAttempt.set(ip, now);
  return false;
}

export default async function contact(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const fail = (status, error) => res.status(status).json({ error });
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return fail(405, 'method');
  }
  if (req.headers.origin !== site) return fail(403, 'origin');
  if (!/^application\/json(?:;|$)/i.test(req.headers['content-type'] || '')) {
    return fail(415, 'format');
  }
  if (Number(req.headers['content-length']) > 10000) return fail(413, 'size');

  let fields;
  try {
    fields = req.body;
    if (typeof fields === 'string') fields = JSON.parse(fields);
  } catch {
    return fail(400, 'invalid');
  }
  const read = key => typeof fields?.[key] === 'string' ? fields[key].trim() : '';
  const name = read('name');
  const email = read('email');
  const message = read('message');
  if (fields?.website || !name || name.length > 100 || /[\r\n]/.test(name) ||
      !message || message.length > 1200 || email.length > 254 ||
      !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) {
    return fail(400, 'invalid');
  }
  const ip = req.headers['x-vercel-forwarded-for'] || req.socket.remoteAddress;
  if (throttled(ip)) return fail(429, 'slow_down');

  try {
    // Only forward public contact fields. Visitors cannot set recipients or mail options.
    const response = await fetch('https://formsubmit.co/ajax/' + recipient, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: site,
        Referer: site + '/',
      },
      body: JSON.stringify({ name, email, message, _subject: 'New portfolio message', _url: site + '/' }),
      signal: AbortSignal.timeout(9000),
    });
    const result = await response.json();
    if (/activat/i.test(result.message || '')) return fail(503, 'inactive');
    if (!response.ok || ![true, 'true'].includes(result.success)) return fail(502, 'unconfirmed');
    return res.status(200).json({ sent: true });
  } catch {
    return fail(502, 'unconfirmed');
  }
}
