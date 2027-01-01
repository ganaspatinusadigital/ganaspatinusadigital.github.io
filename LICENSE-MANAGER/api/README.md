# License Manager API — Starter

Backend awal untuk NusaDigital License Manager.

## Endpoint yang tersedia

### GET /health

Contoh respons:

```json
{
  "status": "ok",
  "service": "nusadigital-license-manager-api",
  "timestamp": "2027-01-01T00:00:00.000Z"
}
```

### GET /api/v1/meta

Menampilkan nama service, versi, tahap implementasi, dan kemampuan yang tersedia.

## Belum tersedia

Endpoint customer, order, payment, license issuance, device activation, subscription, dan admin authentication belum diimplementasikan. Jangan menganggap starter ini sebagai sistem lisensi siap produksi.

## Run lokal

```bash
npm install
cp .env.example .env
npm start
```

Gunakan Node.js 20+. Sebelum produksi, tambahkan validasi input, autentikasi admin, otorisasi, rate limiting, database migration, audit log, observability, test, dan secret management.
