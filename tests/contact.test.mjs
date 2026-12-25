import { test } from 'node:test';
import assert from 'node:assert/strict';
import contact from '../api/contact.mjs';

const origin = 'https://react-frontend-production.vercel.app';
const message = { name: 'Test', email: 'test@example.com', message: 'Hello' };
let id = 0;
async function post(body, ip = String(++id), overrides = {}) {
  const req = { method: 'POST', body,
    headers: { origin, 'content-type': 'application/json', 'x-vercel-forwarded-for': ip }, ...overrides };
  const res = { setHeader() {}, status(code) { this.code = code; return this; },
    json(payload) { return { code: this.code, ...payload }; } };
  return contact(req, res);
}

test('rejects invalid requests before contacting the mail provider', async t => {
  const fetch = t.mock.method(globalThis, 'fetch', () => { throw new Error(); });
  for (const input of [null, '{', { name: 'A\nB' }, { email: 'bad' }, { website: 'spam' },
    { message: '  ' }, { message: 'a'.repeat(1201) }]) {
    assert.equal((await post(input && typeof input === 'object' ? { ...message, ...input } : input)).code, 400);
  }
  assert.equal((await post(message, 'x', { method: 'GET' })).code, 405);
  assert.equal((await post(message, 'x', { headers: { origin: 'https://example.com' } })).code, 403);
  assert.equal((await post(message, 'x', { headers: { origin } })).code, 415);
  assert.equal(fetch.mock.callCount(), 0);
});

test('forwards only allowed fields to the portfolio inbox and limits repeats', async t => {
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json({ success: 'true' }));
  assert.deepEqual(await post({ ...message, _cc: 'test@example.com', _subject: 'spam' }, 'a'), { code: 200, sent: true });
  assert.equal((await post(message, 'a')).code, 429);
  assert.equal(fetch.mock.callCount(), 1);
  const [url, opts] = fetch.mock.calls[0].arguments;
  assert.equal(url, 'https://formsubmit.co/ajax/ahmednuman3044@gmail.com');
  assert.deepEqual(JSON.parse(opts.body), { ...message, _subject: 'New portfolio message', _url: origin + '/' });
});

test('unverified, rejected and offline requests never report success', async t => {
  let reply = { success: 'false', message: 'This form needs Activation.' };
  t.mock.method(globalThis, 'fetch', async () => {
    if (!reply) throw new Error();
    return Response.json(reply);
  });
  assert.equal((await post(message)).error, 'inactive');
  reply = { success: 'false' };
  assert.equal((await post(message)).code, 502);
  reply = null;
  assert.equal((await post(message)).code, 502);
});
