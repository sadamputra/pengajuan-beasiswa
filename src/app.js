const express = require('express');
const path = require('path');
const { validatePendaftar } = require('./validators');
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));
const pendaftarList = [];
let nextId = 1;
app.get('/health', (req, res) => res.json({ status: 'OK' }));
app.post('/api/v1/pendaftar', (req, res) => {
  const errors = validatePendaftar(req.body);
  if (errors.length > 0) return res.status(400).json({ status: 'ERROR', message: 'Validasi gagal', errors });
  const exists = pendaftarList.find(p => p.nim === String(req.body.nim).trim() || p.email === String(req.body.email).trim().toLowerCase());
  if (exists) return res.status(409).json({ status: 'ERROR', message: 'NIM atau email sudah terdaftar' });
  const baru = { id: nextId++, nim: String(req.body.nim).trim(), nama: String(req.body.nama).trim(), email: String(req.body.email).trim().toLowerCase(), status: 'baru', created_at: new Date().toISOString() };
  pendaftarList.push(baru);
  return res.status(201).json({ status: 'OK', data: baru });
});
app.get('/api/v1/pendaftar', (req, res) => {
  const data = req.query.status ? pendaftarList.filter(p => p.status === req.query.status) : pendaftarList;
  res.json({ status: 'OK', data });
});
app.get('/api/v1/pendaftar/:id', (req, res) => {
  const found = pendaftarList.find(p => p.id === Number(req.params.id));
  if (!found) return res.status(404).json({ status: 'ERROR', message: 'Pendaftar tidak ditemukan' });
  res.json({ status: 'OK', data: found });
});
app.use((err, req, res, next) => {
  const code = err.status || 500;
  if (code >= 500) console.error(err);
  res.status(code).json({ status: 'ERROR', message: code === 400 ? 'JSON tidak valid' : 'Terjadi kesalahan' });
});
module.exports = app;
