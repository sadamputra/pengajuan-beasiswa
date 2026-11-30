const { test, beforeEach } = require('node:test');
const assert = require('node:assert');
const { validatePendaftar } = require('../src/validators');
let store = [];
function createPendaftar(body) {
  const errors = validatePendaftar(body);
  if (errors.length) return { code: 400, errors };
  if (store.find(p => p.nim === body.nim || p.email === body.email)) return { code: 409, message: 'NIM atau email sudah terdaftar' };
  const data = { id: store.length + 1, ...body, status: 'baru' };
  store.push(data);
  return { code: 201, data };
}
beforeEach(() => { store = []; });
test('1. Input valid -> 201 OK', () => {
  const res = createPendaftar({ nim: '2341720001', nama: 'Ayu Lestari', email: 'ayu@polinema.ac.id' });
  assert.strictEqual(res.code, 201);
  assert.strictEqual(res.data.nama, 'Ayu Lestari');
  assert.strictEqual(res.data.status, 'baru');
});
test('2. NIM kosong -> 400', () => {
  const res = createPendaftar({ nim: '', nama: 'Budi', email: 'budi@mail.com' });
  assert.strictEqual(res.code, 400);
  assert.ok(res.errors.includes('NIM wajib diisi'));
});
test('3. Email format salah -> 400', () => {
  const res = createPendaftar({ nim: '2341720002', nama: 'Citra', email: 'citra-salah' });
  assert.strictEqual(res.code, 400);
  assert.ok(res.errors.includes('Format email tidak valid'));
});
test('4. NIM duplikat -> 409', () => {
  createPendaftar({ nim: '2341720003', nama: 'Dita', email: 'dita@mail.com' });
  const res = createPendaftar({ nim: '2341720003', nama: 'Dita 2', email: 'dita2@mail.com' });
  assert.strictEqual(res.code, 409);
});
test('5. Nama kosong -> 400', () => {
  const res = createPendaftar({ nim: '2341720004', nama: '', email: 'eko@mail.com' });
  assert.strictEqual(res.code, 400);
});
