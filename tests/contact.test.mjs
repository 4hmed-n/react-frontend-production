import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sendContact } from '../src/app/contact.mjs';

const message = { name: 'Test', email: 'test@example.com', message: 'Hello' };

test('rejects invalid entries before contacting the provider', async t => {
  const fetch = t.mock.method(globalThis, 'fetch', () => { throw new Error(); });
  for (const input of [{ name: 'A\nB' }, { email: 'bad' }, { website: 'spam' },
    { message: '  ' }, { message: 'a'.repeat(1201) }]) {
    assert.equal(await sendContact({ ...message, ...input }), 'invalid');
  }
  assert.equal(fetch.mock.callCount(), 0);
});

test('sends only contact fields and fixed mail options', async t => {
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json({ success: 'true' }));
  assert.equal(await sendContact({ ...message, _cc: 'test@example.com', _subject: 'spam' }), 'sent');
  const [url, opts] = fetch.mock.calls[0].arguments;
  assert.equal(url, 'https://formsubmit.co/ajax/ahmednuman3044@gmail.com');
  assert.deepEqual(JSON.parse(opts.body), { ...message, _subject: 'New portfolio message',
    _url: 'https://react-frontend-production.vercel.app/' });
});

test('activation, rejection, rate limits and offline responses never report success', async t => {
  let reply = Response.json({ success: 'false', message: 'This form needs Activation.' });
  t.mock.method(globalThis, 'fetch', async () => {
    if (!reply) throw new Error();
    return reply;
  });
  assert.equal(await sendContact(message), 'inactive');
  reply = Response.json({ success: 'false' });
  assert.equal(await sendContact(message), 'unconfirmed');
  reply = Response.json({ success: 'true' }, { status: 502 });
  assert.equal(await sendContact(message), 'unconfirmed');
  reply = new Response('', { status: 429 });
  assert.equal(await sendContact(message), 'slow_down');
  reply = null;
  assert.equal(await sendContact(message), 'unconfirmed');
});
