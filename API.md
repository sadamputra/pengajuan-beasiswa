# Dokumentasi API - Pengajuan Beasiswa
Base URL: http://localhost:3000

## POST /api/v1/pendaftar
Request Body JSON:
{ "nim": "2341720001", "nama": "Ayu Lestari", "email": "ayu@polinema.ac.id" }

Response Sukses 201:
{ "status": "OK", "data": { "id": 1, "nim": "2341720001", "nama": "Ayu Lestari", "email": "ayu@polinema.ac.id", "status": "baru" } }

Response Gagal:
- 400 = Validasi gagal (NIM kosong / bukan 8-15 digit / Nama kosong / Email kosong / Format email salah)
- 409 = NIM atau email sudah terdaftar
- 404 = (GET detail) Pendaftar tidak ditemukan

## GET /api/v1/pendaftar?status=baru
## GET /api/v1/pendaftar/{id}
## GET /health -> { status: "OK" }

Validasi: NIM wajib 8-15 digit angka, Nama wajib, Email wajib format email valid, Status default baru.
