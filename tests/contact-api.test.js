import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { Readable } from 'node:stream';
import test from 'node:test';
import { createContactHandler } from '../server/contact-handler.js';
import { createContactNotification, readContactNotification, validateContact } from '../server/contact-contract.js';

const data = () => ({ requestId: randomUUID(), name: 'Visitor', email: 'visitor@example.com', accountEmail: '', company: 'Example', topic: 'support', message: 'Please help.', locale: 'en' });
async function post(handler, body, origin = 'https://www.quickkol.com') {
  const req = Readable.from([JSON.stringify(body)]);
  req.method = 'POST'; req.headers = { origin, 'content-type': 'application/json' };
  let result;
  await handler(req, { setHeader() {}, end(raw) { result = { status: this.statusCode, body: JSON.parse(raw) }; } });
  return result;
}
test('contact submission validates fields, keeps optional values and rejects header injection', () => {
  assert.equal(validateContact(data()).topic, 'support');
  assert.throws(() => validateContact({ ...data(), name: 'Visitor\nBcc: other@example.com' }));
  assert.throws(() => validateContact({ ...data(), email: 'invalid' }));
  assert.throws(() => validateContact({ ...data(), message: 'x'.repeat(2001) }));
});
test('contact API delivers a submission once and rejects cross-origin requests', async () => {
  let count = 0;
  const handler = createContactHandler(async () => { count += 1; });
  const body = data();
  assert.equal((await post(handler, body)).status, 201);
  assert.equal((await post(handler, body)).status, 201);
  assert.equal(count, 1);
  assert.equal((await post(handler, body, 'https://other.example')).status, 403);
});
test('contact notifications are signed and altered messages are rejected', () => {
  const secret = 'test-signing-key-with-more-than-thirty-two-characters';
  const mail = createContactNotification(data(), secret);
  const signature = mail.headers['X-QuickKOL-Contact-Signature'];
  assert.ok(readContactNotification(mail.text, signature, secret));
  assert.equal(readContactNotification(mail.text + 'changed', signature, secret), null);
});
