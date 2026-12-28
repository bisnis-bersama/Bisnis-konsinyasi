PARTS HUB – MULTI ADMIN / MULTI OWNER

MODEL DATA BARU
- Satu Admin dapat mengelola banyak Owner.
- Setiap dokumen products, activity, withdrawals wajib memiliki adminId dan ownerId.
- adminId menunjuk Admin induk; ownerId menunjuk Owner pemilik data.
- Admin memilih Owner aktif melalui pilihan "Data Owner" di halaman operasional.
- Owner hanya dapat membaca dan mengubah data dengan ownerId sama dengan UID miliknya.
- Produk menggunakan ID unik per Owner agar nama barang yang sama tidak bertabrakan.
- Halaman admin-owner.html mendukung tambah, edit profil, reset password melalui email, dan aktif/nonaktif Owner.

PENTING SEBELUM PRODUKSI
1. Backup Firestore dan Authentication.
2. Pastikan Firebase Authentication Email/Password aktif dan domain hosting terotorisasi.
3. Profil Admin harus memiliki role=admin dan activeUntil timestamp yang masih berlaku.
4. Profil Owner dibuat dari admin-owner.html; owner mengikuti masa aktif Admin induk.
5. Dokumen lama yang hanya memiliki adminId belum otomatis terikat ke Owner. Migrasikan setiap products/activity/withdrawals lama dengan ownerId yang benar sebelum menampilkan data lama.
6. Dokumen produk lama memakai ID global; data baru memakai ID berprefiks UID Owner. Jangan menghapus data lama sebelum diverifikasi.
7. Uji dengan dua Owner: pastikan Owner A tidak dapat melihat data Owner B, dan Admin dapat berpindah Owner melalui selector.
8. Firestore Rules di paket ini menegakkan pemisahan berdasarkan adminId + ownerId. Uji Rules di Firebase Emulator sebelum deploy.

BATASAN FITUR AKUN
- Reset password mengirim tautan ke email Owner; Admin tidak melihat atau mengatur password Owner.
- Nonaktifkan Owner adalah soft-disable di profil Firestore; akun Authentication tetap ada tetapi aplikasi harus menolak aksesnya.
- Penghapusan permanen akun Authentication memerlukan backend tepercaya/Cloud Functions, tidak dilakukan dari browser.
- Pembaruan aturan Firestore dapat memutus akses ke data lama tanpa ownerId sampai migrasi selesai.

DEPLOY
- Upload file HTML dan deploy firestore.rules setelah backup, migrasi, dan pengujian.
- Jangan menganggap perubahan frontend saja cukup sebagai keamanan; Firestore Rules adalah lapisan otorisasi utama.
