const endpoint = 'https://formsubmit.co/ajax/ahmednuman3044@gmail.com';

export async function sendContact(fields) {
  const name = fields.name?.trim();
  const email = fields.email?.trim();
  const message = fields.message?.trim();
  if (fields.website || !name || name.length > 100 || /[\r\n]/.test(name) ||
      !message || message.length > 1200 || !email || email.length > 254 ||
      !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) {
    return 'invalid';
  }

  try {
    // The AJAX endpoint accepts public form fields without a client secret.
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name, email, message,
        _subject: 'New portfolio message',
        _url: 'https://react-frontend-production.vercel.app/',
      }),
      signal: AbortSignal.timeout(18000),
    });
    if (response.status === 429) return 'slow_down';
    const result = await response.json();
    if (/activat/i.test(result.message || '')) return 'inactive';
    if (response.ok && [true, 'true'].includes(result.success)) return 'sent';
  } catch {
    // A timeout or non-JSON response is not proof of delivery.
  }
  return 'unconfirmed';
}
