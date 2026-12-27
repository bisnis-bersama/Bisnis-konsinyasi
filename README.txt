PARTS HUB – MULTI ADMIN, OWNER, LISENSI TOKEN & RESELLER

ISI PAKET
- Halaman lama: login, register, dashboard, daftar stok, input stok, ringkasan, keuangan.
- Halaman baru: superadmin.html (panel Super Admin), admin-owner.html (pendaftaran/pengelolaan Owner), reseller.html (saldo & pembelian token), aktivasi.html (aktivasi token).
- firestore.rules: rancangan rules untuk model multi-tenant/lisensi. JANGAN dipasang sebelum migrasi data dan penyesuaian semua query halaman lama selesai.
- firestore.rules.legacy-backup: rules versi proyek lama sebagai referensi.

MODEL AKUN
- Super Admin role: superadmin.
- Admin role: admin. Trial 90 hari dibuat saat profil Admin dibuat.
- Owner role: owner, dibuat oleh Admin dan memiliki adminId yang menunjuk Admin induknya.
- Data bisnis harus memiliki adminId. Untuk data yang sudah ada, migrasikan adminId sebelum rules baru diaktifkan.

LISENSI
- Trial Admin baru: 90 hari satu kali.
- Token 3 bulan: Rp30.000 (90 hari).
- Token 6 bulan: Rp50.000 (180 hari).
- Token 12 bulan: Rp100.000 (365 hari).
- Admin mengajukan pembelian token. Super Admin menyetujui. Saat disetujui, saldo deposit Admin berkurang, pendapatan Super Admin bertambah, token dialokasikan ke Admin.
- Token status: available, allocated, used, cancelled. Token yang dialokasikan ke reseller diberi allocatedTo/resellerId dan status allocated; setelah dipakai status used.
- Owner mengikuti masa aktif Admin induk.

PENTING / BATASAN INTEGRASI
Paket ini menggabungkan file halaman lama dan menambahkan halaman panel baru. Halaman lama berasal dari arsitektur satu Admin/Owner dan belum seluruhnya dimigrasikan ke filter adminId. Karena itu paket ini adalah paket pengembangan/migrasi, BUKAN versi aman untuk langsung dipublikasikan dengan rules baru.
Jangan mengganti Firestore Rules produksi sampai:
1. Ekspor/backup Firestore.
2. Tetapkan UID Super Admin secara manual pada users/{uid} dengan role=superadmin.
3. Migrasikan users, products, activity, withdrawals lama dengan adminId yang benar.
4. Sesuaikan query dan penulisan pada halaman lama agar selalu memfilter/menyimpan adminId.
5. Uji akses menggunakan akun Super Admin, Admin A, Owner A, Admin B, Owner B.

CARA BOOTSTRAP SUPER ADMIN
Buat akun melalui Firebase Authentication. Setelah itu, di Firestore Console buat users/{UID} dengan field:
role: "superadmin"
name: "Super Admin"
email: "email-login-superadmin"
createdAt: (timestamp)
Jangan sediakan pendaftaran Super Admin publik.

KONFIGURASI
Firebase config proyek lama masih tertanam pada halaman lama dan halaman baru. Ganti konfigurasi bila memakai proyek Firebase berbeda. Hosting wajib HTTPS.

CATATAN KEAMANAN
Halaman browser bukan batas keamanan. Semua validasi saldo, token, status, kepemilikan, dan masa aktif wajib ditegakkan oleh Firestore Security Rules atau Cloud Functions tepercaya. Untuk penggunaan komersial, proses persetujuan pembelian dan kredit pendapatan Super Admin idealnya dipindahkan ke Cloud Functions callable/transaction dengan Admin SDK agar pengguna tidak dapat memalsukan saldo.
