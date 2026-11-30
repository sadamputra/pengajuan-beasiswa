function validatePendaftar(body) {
  body = body || {};
  var errors = [];
  if (!body.nim || String(body.nim).trim() === '') errors.push('NIM wajib diisi');
  else if (!/^[0-9]{8,15}$/.test(String(body.nim).trim())) errors.push('NIM harus 8-15 digit angka');
  if (!body.nama || String(body.nama).trim() === '') errors.push('Nama wajib diisi');
  if (!body.email || String(body.email).trim() === '') errors.push('Email wajib diisi');
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(body.email).trim())) errors.push('Format email tidak valid');
  if (body.status && ['baru','diproses','diterima','ditolak'].indexOf(body.status) === -1) errors.push('Status tidak valid');
  return errors;
}
module.exports = { validatePendaftar };
