# NusaDigital License Manager

> Pusat pengelolaan lisensi untuk seluruh produk digital NusaDigital.

License Manager adalah project terpisah di dalam monorepo NusaDigital. Sistem ini dirancang sebagai **web admin dashboard + backend API + database + signing service**. Ini bukan APK dan bukan bagian dari aplikasi kasir.

## Tujuan

- Mengelola pelanggan, pesanan, paket, lisensi, dan aktivasi perangkat dari satu tempat.
- Menerbitkan file lisensi bertanda tangan digital untuk aplikasi Android.
- Mendukung model **Lifetime Core + Subscription Add-ons**.
- Mengatur kuota perangkat sesuai paket.
- Memungkinkan aktivasi manual melalui WhatsApp.
- Memungkinkan aplikasi memverifikasi lisensi secara offline.

## Struktur

```text
LICENSE-MANAGER/
├── api/                  # Backend API (starter)
├── dashboard/            # Web admin dashboard (tahap berikutnya)
├── signing-service/      # Layanan penandatanganan lisensi (tahap berikutnya)
├── database/             # Skema dan migrasi database (tahap berikutnya)
└── docs/                 # Dokumentasi arsitektur
```

## Status implementasi

| Bagian | Status |
|---|---|
| API starter + health endpoint | Tersedia |
| Dashboard admin | Belum dibangun |
| Database dan migrasi | Belum dibangun |
| Penerbitan lisensi Ed25519 | Belum dibangun |
| Integrasi MADURA POS | Tahap berikutnya |
| Aktivasi WhatsApp manual | Alur desain |

**Catatan:** starter API ini belum menerbitkan lisensi sungguhan dan belum boleh dipakai untuk transaksi produksi. Private signing key tidak boleh disimpan di repository atau APK.

## Menjalankan API starter

Persyaratan: Node.js 20 atau lebih baru.

```bash
cd LICENSE-MANAGER/api
npm install
cp .env.example .env
npm start
```

Default: `http://localhost:4100`

- `GET /health` — pemeriksaan server.
- `GET /api/v1/meta` — metadata versi API.

## Deployment

GitHub menyimpan source code. GitHub Pages hanya untuk konten statis; API harus dijalankan pada hosting/server yang mendukung Node.js. Simpan secrets di environment variables/secret manager hosting.

## Prinsip keamanan

1. Private signing key hanya berada di signing service yang dilindungi.
2. APK hanya membawa public verification key.
3. Gunakan Ed25519 dan dukung rotasi key melalui `key_id`.
4. Jangan mengandalkan IMEI/MAC sebagai identitas perangkat.
5. Lisensi offline tidak dapat menerima pencabutan jarak jauh secara instan.
6. Audit setiap penerbitan, pemindahan, dan penonaktifan perangkat.
