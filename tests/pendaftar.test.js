const { test, before, after } = require('node:test');
const assert = require('node:assert');
const app = require('../src/app');

let server, url;
before(() => new Promise(done => {
  server = app.listen(0, () => {
    url = `http://localhost:${server.address().port}/api/v1/pendaftar`;
    done();
  });
}));
after(() => server.close());

const post = body => fetch(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: typeof body === 'string' ? body : JSON.stringify(body)
});
const ayu = { nim: '2341720001', nama: 'Ayu Lestari', email: 'ayu@polinema.ac.id' };

test('input valid -> 201, status selalu baru', async () => {
  const res = await post({ ...ayu, status: 'diterima' });
  assert.strictEqual(res.status, 201);
  assert.strictEqual((await res.json()).data.status, 'baru');
});
test('duplikat -> 409', async () => {
  assert.strictEqual((await post(ayu)).status, 409);
});
test('NIM kosong -> 400', async () => {
  assert.strictEqual((await post({ ...ayu, nim: '' })).status, 400);
});
test('email salah -> 400', async () => {
  assert.strictEqual((await post({ ...ayu, email: 'salah' })).status, 400);
});
test('nama kosong -> 400', async () => {
  assert.strictEqual((await post({ ...ayu, nama: '' })).status, 400);
});
test('JSON rusak -> 400', async () => {
  assert.strictEqual((await post('{rusak')).status, 400);
});
