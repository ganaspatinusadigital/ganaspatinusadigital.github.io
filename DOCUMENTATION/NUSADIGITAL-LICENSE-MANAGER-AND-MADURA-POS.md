# NusaDigital License Manager & MADURA POS

**Dokumen produk dan arsitektur awal — v1.0**  
**Brand:** NusaDigital  
**Produk:** MADURA POS

---

## 1. NusaDigital License Manager itu apa?

NusaDigital License Manager (NDLM) adalah pusat administrasi lisensi untuk produk-produk digital NusaDigital. Admin mengelola pelanggan, pesanan, paket, masa aktif add-on, dan kuota perangkat melalui dashboard web.

NDLM bukan aplikasi kasir dan bukan APK yang harus dipasang pelanggan. Setiap produk Android mengintegrasikan modul verifikasi lisensi agar dapat memeriksa hak penggunaan secara mandiri.

### Komponen utama

- **Admin dashboard:** antarmuka tim NusaDigital untuk mengelola data.
- **Backend API:** pintu layanan untuk dashboard dan proses administrasi.
- **Database:** menyimpan pelanggan, order, lisensi, perangkat, dan audit.
- **Signing service:** menandatangani payload lisensi.
- **Verifier di APK:** memvalidasi tanda tangan lisensi secara lokal.

GitHub adalah tempat source code dan dokumentasi. GitHub Pages tidak menjalankan backend Node.js; API membutuhkan hosting/server terpisah.

## 2. Model lisensi

Model bisnis yang dipilih adalah **Hybrid: Lifetime Core + Subscription Add-ons**.

- Fitur inti yang dibeli lifetime tetap bisa digunakan sesuai lisensi.
- Add-on berlangganan dapat berakhir tanpa menghapus data inti pelanggan.
- Jumlah perangkat mengikuti paket.
- Aktivasi awal dilakukan melalui permintaan aktivasi yang dikirim ke admin via WhatsApp.
- Admin memverifikasi transaksi lalu menerbitkan file lisensi digital.

### Alur aktivasi

1. Pelanggan membuka menu Aktivasi di APK.
2. APK membuat activation request dan identitas instalasi.
3. Pelanggan mengirim kode/berkas permintaan ke WhatsApp admin.
4. Admin memeriksa pelanggan, produk, pembayaran, dan kuota perangkat.
5. Sistem menerbitkan lisensi yang ditandatangani secara digital.
6. Pelanggan mengimpor file lisensi ke APK.
7. APK memverifikasi signature dan entitlement secara lokal.

### Keamanan

Gunakan Ed25519 atau algoritma tanda tangan modern yang didukung platform. Private key hanya berada di signing service yang aman. APK hanya menyimpan public key. Gunakan key ID untuk rotasi kunci. Jangan memakai IMEI, MAC address, atau serial perangkat sebagai satu-satunya identitas.

Aplikasi offline tidak dapat menerima pencabutan lisensi jarak jauh secara instan. Perpindahan perangkat memerlukan proses deaktifasi slot lama dan aktivasi perangkat baru. Backup data tidak otomatis memindahkan identitas private key perangkat.

## 3. Apa itu MADURA POS?

**MADURA POS adalah aplikasi kasir dan pencatatan usaha untuk toko kelontong, warung Madura, dan UMKM yang ingin operasional lebih tertata tanpa harus bergantung pada koneksi internet setiap saat.**

Bahasanya sederhana: toko tetap jalan, transaksi lebih rapi, stok lebih kebaca, dan pemilik punya gambaran usaha yang lebih jelas.

### Positioning

> **Warung boleh sederhana. Cara ngelola cuan jangan seadanya.**

MADURA POS dirancang dengan pendekatan offline-first dan alur yang ringkas. Fokusnya bukan membuat pemilik toko menjadi ahli akuntansi, tetapi membantu mencatat aktivitas penting dengan cara yang mudah dipahami.

## 4. Fitur inti yang direncanakan

1. **Kasir dan transaksi:** pencatatan penjualan dengan alur cepat.
2. **Etalase produk:** nama, foto, harga jual, kategori, dan satuan.
3. **Stok otomatis:** penjualan mengurangi stok; pembelian menambah stok.
4. **HPP:** harga pokok dihitung dengan metode rata-rata tertimbang sebagai rancangan awal.
5. **Ringkasan usaha:** omzet, estimasi laba kotor, pengeluaran, dan ringkasan kas.
6. **Bon pelanggan:** catatan piutang, pembayaran, dan saldo pelanggan.
7. **Belanja stok:** catatan pembelian barang dan dana belanja.
8. **Penyesuaian stok:** barang rusak, hilang, retur, dan hasil stok opname.
9. **Laporan:** ringkasan harian dan periode tertentu.
10. **Backup/restore lokal:** perlindungan data saat pindah perangkat atau terjadi masalah.

Fitur-fitur di atas adalah ruang lingkup rancangan produk; implementasi dan hasil akhirnya perlu diuji sebelum dipasarkan sebagai fitur tersedia.

## 5. Keunggulan yang ingin ditawarkan

### Offline-first
Catat transaksi tanpa harus mengandalkan internet terus-menerus. Cocok untuk operasional toko yang membutuhkan kecepatan dan konsistensi.

### Alur sederhana
Dibuat untuk aktivitas toko sehari-hari, bukan dashboard rumit yang bikin pemilik harus belajar akuntansi dulu.

### Stok lebih terkontrol
Pergerakan stok dicatat dari pembelian, penjualan, retur, dan penyesuaian. Stok tidak perlu diedit manual setiap kali ada transaksi yang tercatat dengan benar.

### Cuan lebih kebaca
Omzet, HPP, laba kotor, dan pengeluaran dipisahkan agar pemilik tidak menyamakan uang masuk dengan keuntungan.

### Bon tidak cuma mengandalkan ingatan
Catatan piutang pelanggan membantu pemilik melihat siapa berutang dan berapa sisa tagihannya.

### Dibangun untuk berkembang
Arsitektur lisensi terpusat memungkinkan produk dan paket berkembang tanpa membuat sistem aktivasi berbeda untuk setiap aplikasi.

## 6. Copywriting Gen Z untuk promosi

### Headline

**“Warung jalan terus. Stok aman. Cuan jangan cuma feeling.”**

### Subheadline

Kenalin MADURA POS — partner digital buat warung Madura dan toko kelontong yang pengin pencatatan lebih rapi, stok lebih terkontrol, dan hasil usaha lebih kebaca. Praktis, fokus, dan dirancang untuk tetap berguna saat internet lagi tidak bersahabat.

### Selling points

- **Anti ribet:** input transaksi dibuat ringkas.
- **Anti lupa stok:** barang masuk dan keluar tercatat dari transaksi.
- **Anti ngira-ngira:** omzet dan HPP dipisahkan dari laba.
- **Bon lebih tertib:** piutang pelanggan tercatat.
- **Tetap produktif offline:** operasional inti dirancang berjalan lokal di perangkat.

### CTA

**“Upgrade cara ngelola warung. Biar yang naik bukan cuma harga barang, tapi juga kontrol atas usaha.”**

Hubungi NusaDigital untuk informasi paket, demo, dan jadwal uji coba.

## 7. Catatan transparansi produk

- Offline-first bukan berarti data otomatis aman; backup berkala tetap penting.
- Laporan laba bergantung pada kelengkapan HPP, transaksi, dan biaya yang dicatat.
- Jika penjualan dicatat sebagai total tanpa rincian produk, stok per item dan HPP tidak dapat dihitung akurat.
- Sinkronisasi antarperangkat adalah fitur terpisah dan tidak otomatis termasuk lisensi multi-device.
- Klaim fitur hanya boleh dipublikasikan setelah fitur tersebut selesai dibuat dan diuji.

## 8. Roadmap

| Tahap | Fokus |
|---|---|
| 1 | Fondasi API dan dokumentasi |
| 2 | Database, autentikasi admin, dan dashboard |
| 3 | License issuance dan verifikasi signature |
| 4 | Modul lisensi di MADURA POS |
| 5 | Pengujian offline, backup, dan perpindahan perangkat |
| 6 | Pilot UMKM, perbaikan UX, dan rilis |

## 9. Struktur repository

```text
LICENSE-MANAGER/
├── api/
│   ├── src/server.js
│   ├── package.json
│   └── .env.example
├── dashboard/
├── signing-service/
├── database/
└── docs/

DOCUMENTATION/
└── NUSADIGITAL-LICENSE-MANAGER-AND-MADURA-POS.md
```

## 10. Status dokumen

Dokumen ini merupakan spesifikasi awal dan materi positioning. Ini bukan bukti bahwa seluruh fitur telah selesai dibangun. Detail teknis, keamanan, UX, dan kompatibilitas Android harus divalidasi melalui implementasi dan pengujian.
