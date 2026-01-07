# CRUD Alat Elektromedis (API + Web UI)

Panduan singkat penggunaan CRUD untuk `AlatElektromedis`.

## Struktur terkait
- Model: `app/Models/AlatElektromedis.php`
- Migration: `database/migrations/*create_alat_elektromedis_table.php`
- API Controller: `app/Http/Controllers/Api/AlatElektromedisController.php`
- API routes: `routes/api.php` -> `Route::apiResource('alat', AlatElektromedisController::class);`
- Web page (Inertia/React): `resources/js/pages/alats/index.tsx`
- Web route: `routes/web.php` -> `Route::get('alat', ...)->name('alat.index');`

## Endpoint (REST API)
Base URL: `/api/alat`

- GET /api/alat
  - Deskripsi: Ambil semua data alat
  - Response: { success: true, data: [ ... ] }

- POST /api/alat
  - Deskripsi: Tambah alat baru
  - Body (JSON): {
    "kode_alat": "ALAT-001",
    "nama_alat": "Monitor Jantung",
    "jenis_alat": "Monitor",
    "lokasi": "Ruangan A",
    "status": "aktif"
  }
  - Response: 201, { success: true, message: ..., data: { ... } }

- GET /api/alat/{id}
  - Deskripsi: Ambil detail alat (termasuk relasi `sensorData`)

- PUT /api/alat/{id}
  - Deskripsi: Update data alat
  - Body: fields yang diizinkan di model (lihat `fillable`)

- DELETE /api/alat/{id}
  - Deskripsi: Hapus data alat

## Web UI (Inertia + React)
- Buka halaman `http://your-app.test/alat` setelah login
- Fitur: menampilkan tabel alat, form tambah / edit, tombol hapus
- Validasi: error dari Laravel ditampilkan di bawah field
- Notifikasi singkat muncul setelah create/update/delete

## Testing
- Terdapat test feature di `tests/Feature/AlatApiTest.php` menggunakan `RefreshDatabase`

## Catatan
- Pastikan migration sudah dijalankan (`php artisan migrate`)
- Jika perlu autentikasi API, Anda bisa menambahkan middleware pada `routes/api.php`

Jika Anda ingin, saya dapat menambahkan fitur lanjutan seperti pagination, pencarian, atau halaman detail per alat.