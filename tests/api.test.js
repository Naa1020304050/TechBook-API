const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const app = require('../index');

test('TechBook API endpoints', async (t) => {
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const url = `http://127.0.0.1:${server.address().port}`;
  t.after(() => new Promise((resolve) => server.close(resolve)));

  const list = await fetch(`${url}/api/bookings`);
  assert.equal(list.status, 200);
  assert.ok(Array.isArray(await list.json()));

  const invalid = await fetch(`${url}/api/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ studentName: ' ', deviceType: 'حاسب' })
  });
  assert.equal(invalid.status, 400);

  const created = await fetch(`${url}/api/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ studentName: 'اختبار', deviceType: 'حاسب محمول' })
  });
  assert.equal(created.status, 201);
  const booking = await created.json();
  assert.ok(Number.isInteger(booking.id));

  const deleted = await fetch(`${url}/api/bookings/${booking.id}`, { method: 'DELETE' });
  assert.equal(deleted.status, 200);

  const missing = await fetch(`${url}/api/bookings/${booking.id}`, { method: 'DELETE' });
  assert.equal(missing.status, 404);
});
