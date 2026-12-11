# PRD · Buku Tamu Yayasan Lan Tabur OKU Timur

Versi 1.1 · UAS PSIMK Bu Leny · Rancangan disetujui 11 Desember 2026

## Tujuan

Tamu mencatat kunjungan dari ponsel dan menerima nomor bukti. Petugas melihat kunjungan yang masuk untuk mengetahui siapa yang datang, unit tujuan, dan keperluannya. Nilai utama saat demo adalah satu kunjungan yang dibuat tamu muncul pada rekap yang sama.

Lokasi pada landing adalah Jl. Merdeka, Desa Purwodadi, Kecamatan Belitang Mulya, Kabupaten Ogan Komering Ulu Timur. TK Islam Terpadu Lan Tabur dan SDIT Lan Tabur tercatat di profil yayasan. Kantor Yayasan menjadi tujuan administrasi. SMP IT Boarding School dimasukkan sebagai opsi tujuan yang aktif pada demo berdasarkan lembar logo dan persetujuan rancangan. Status aktif tiap tujuan bisa diubah melalui konfigurasi.

## Pengguna dan hasil

| Pengguna | Tindakan | Hasil |
| --- | --- | --- |
| Tamu | Isi dan kirim formulir kunjungan | Nomor kunjungan, unit tujuan, dan waktu pencatatan |
| Petugas | Lihat rekap, saring tanggal atau unit, cari nama | Entri yang sesuai beserta waktu dan keperluan |
| Dosen | Coba formulir sebagai tamu dan masuk dengan akun Petugas UAS | Demonstrasi lengkap dengan data fiktif dan akses sesuai peran |

## Layar dan fungsi

| ID | Layar | Kriteria penerimaan |
| --- | --- | --- |
| LT-01 | Landing | Header memakai logo yayasan. Ada alamat, daftar tujuan aktif, tombol Isi Buku Tamu, akses petugas, dan jalur Mode Demo. |
| LT-02 | Formulir | Nama, tujuan, dan keperluan wajib. Asal atau instansi dan catatan opsional. Tombol simpan terkunci selama permintaan berlangsung. Formulir tetap terisi bila penyimpanan gagal. |
| LT-03 | Bukti | Muncul setelah simpan berhasil. Menampilkan nomor kunjungan, unit, keperluan, dan waktu, serta tindakan Kembali ke Beranda atau Isi Kunjungan Lain. |
| LT-04 | Rekap | Menampilkan waktu terbaru lebih dahulu, nama, asal, unit, dan keperluan. Filter tanggal dan unit bisa digunakan bersama pencarian nama. Ada kondisi kosong, memuat, dan gagal. |
| LT-05 | Akses UAS | Formulir tamu tersedia dari landing. Rekap meminta login Petugas UAS. Reset oleh petugas memulihkan fixture UAS. |

Fokus UAS mencakup empat layar utama dan akses penilaian. Rekap cukup berupa daftar yang dapat disaring.

## Data dan aturan

- Gunakan `data/identitas.json` untuk identitas, tujuan, dan pilihan keperluan. Simpan `tujuanId` dan `keperluanId` dari daftar yang berlaku. Rekap historis tetap dapat menampilkan nama tujuan lama walau tujuan tersebut dinonaktifkan.
- Gunakan `data/demo.json` sebagai fixture. Tiga entri awal memiliki ID demo LT-001 sampai LT-003. Tambahan dengan tombol Isi Data Contoh menghasilkan LT-004.
- Model kunjungan memuat ID, nomor bukti, nama, asal, `tujuanId`, label tujuan, `keperluanId`, catatan, dan waktu pencatatan. Untuk data terhubung, waktu berasal dari server dan ditampilkan dalam WIB.
- Batasi nama dan asal hingga 65 karakter, serta catatan hingga 250 karakter. Hilangkan spasi di tepi dan anggap isian yang hanya berisi spasi sebagai kosong.
- Entri terhubung mempunyai kunci pengiriman acak per percobaan. Pengiriman ulang setelah gangguan memakai kunci yang sama dan mengembalikan nomor bukti yang sama. Simpan hanya satu entri untuk satu kunci.
- Formulir fokus pada keperluan kunjungan. Fixture dan rilis penilaian memakai data fiktif. Rekap dibatasi ke data dalam ruang lingkup UAS.

## Tampilan yang disetujui

- Nuansa hijau hutan `#153E34` dan gading `#F7F4EB`. Judul landing memakai serif, isi dan formulir memakai sans-serif. Tampilkan judul, teks pendek, serta tombol utama sebelum foto pada layar ponsel.
- Pakai `public/assets/logo-lan-tabur-dan-unit.png` untuk lambang yayasan. Pada sumber 1.031 × 242 piksel, tampilkan area persegi x 229, y 13, ukuran 206 × 206. Gunakan crop tampilan CSS agar PNG tetap utuh. Foto landing tersedia sebagai `public/assets/foto-lokasi-lan-tabur.jpg`.
- Pratinjau rujukan ada di `referensi/Landing_Desktop.jpg` dan `referensi/Form_Ponsel.jpg`. Gunakan ruang kosong, hirarki tipografi, dan header yang konsisten. Tampilkan peralihan ringan sekitar 180–240 ms dengan dukungan `prefers-reduced-motion`.
- Beri label pada isian, tampilkan kesalahan di dekat kolom, pertahankan fokus keyboard, dan gunakan tombol utama dengan tinggi target sentuh sekitar 44 px.

## Akun dan tanggung jawab agent

- Tamu membuka formulir tanpa akun. Petugas memakai akun demo untuk rekap, filter, pencarian, dan reset simulasi.
- Agent menggunakan `data/akun_uas.json` untuk menyiapkan kredensial demo. Akun Petugas UAS memakai `petugas@lantabur.test` dan kata sandi `LT-UAS-2026!`. Email ini adalah alias demo. Jalur siswa pada aplikasi SMK memakai kode fiktif yang tercantum di fixture dan bukan proses pembuatan akun email.
- Agent memasang dependensi yang diperlukan, membuat akun serta seed data, menjalankan build dan uji fitur, memperbaiki kegagalan yang dapat ditangani, dan mencatat hasilnya. Bapak memberikan prompt tiap tahap. Persetujuan platform hanya dilakukan pemilik akun ketika Google AI Studio meminta tindakan itu.
- Semua kredensial pengguna aplikasi untuk penilaian dicantumkan pada `dokumentasi/DAFTAR_AKUN_UAS.md`. Pembaca dengan kredensial tersebut mendapat akses ke data fiktif di namespace khusus UAS.

## Arsitektur

| Lapisan | Implementasi |
| --- | --- |
| Antarmuka | React di Google AI Studio Build. Gunakan alur, label, dan referensi visual yang disetujui. |
| Tahap 1 · Simulasi peramban | `localStorage` dengan kunci `uas-lan-tabur-demo-v1`. Login demo menjalankan skenario akses pada fixture. Beri label **Simulasi lokal**. |
| Tahap 2–3 · Mode UAS terhubung | Server Node.js Build dan Cloud Firestore pada namespace `uasLanTabur/main`. Simpan profil peran dan data simulasi secara terisolasi. |
| Login petugas | Prioritaskan Firebase Authentication Email/Password. Agent menyiapkan provider dan menjalankan seed akun melalui akses terkelola yang tersedia. Server memverifikasi ID token dan cakupan peran sebelum memproses operasi petugas. |
| Tamu | `POST /api/kunjungan` memvalidasi kiriman dan mengembalikan bukti. Data rekap dan reset membutuhkan sesi Petugas UAS. |
| Reset skenario | Hanya petugas yang dapat memulihkan fixture simulasi. Reset mengembalikan tiga entri awal untuk dosen. |
| Rilis penilaian | URL Publish membuka landing atau `?demo=1`. Hak akses tetap mengikuti peran. Tampilkan **Data fiktif · Firestore** setelah koneksi teruji. |

Buat seed yang idempoten. Gunakan ID stabil untuk akun, role, dan fixture. Ulangi seed untuk memeriksa duplikasi. Jalankan melalui jalur tepercaya pada lingkungan pengembangan atau rilis dengan izin yang sudah tersedia. Pertahankan rules aplikasi lain bila basis data dipakai bersama. Rahasia layanan dikelola oleh konfigurasi platform.

Pilih satu jalur autentikasi untuk satu rilis. Bila platform membatasi provisioning Firebase Auth sementara Firestore dapat diakses server, agent dapat membuat login demo di server dengan kata sandi ter-hash dan sesi HTTP-only. Jalur ini tetap menguji peran dan persistensi Firestore. Jika Firestore belum dapat diaktifkan pada akun yang tersedia, pertahankan jalur simulasi peramban yang berlabel dan laporkan status Firestore sesuai bukti. Agent menyelesaikan pekerjaan yang dapat dikerjakan sambil mencatat tindakan platform yang tersisa.

## Tiga tahap

| Tahap | Pekerjaan | Uji oleh agent sebelum melaporkan |
| --- | --- | --- |
| 1 · Prototipe React dan akses demo | Bangun semua alur demo, setelan akun fixture, dan tampilan ponsel. Pasang dependensi dan mulai log. | Login salah ditolak. Login demo berhasil. Kirim Dina Contoh, verifikasi bukti LT-004 dan 4 entri, cari Dina, filter, muat ulang, lalu logout. |
| 2 · Firestore dan akun UAS | Hubungkan data, buat akun serta seed data melalui agent, pasang akses peran, dan cek persistensi. | Seed ulang tanpa duplikasi. Kirim kunjungan dan cek dari sesi petugas lain. Pengiriman ulang tetap satu entri. Uji akses rekap dengan serta tanpa sesi petugas. |
| 3 · Publish dan serah terima | Selesaikan temuan, siapkan rilis, uji akun dan URL, isi laporan serta daftar akun. | Uji alur tamu dan login petugas dari URL publik dalam sesi bersih, termasuk reset data fiktif dan pembacaan rekap setelah reset. |

Kerjakan tahap yang diminta. Agent menjalankan dan mencatat uji yang dapat dilakukan dengan alat yang tersedia. Jika uji gagal, benahi dan ulangi. Tandai **Selesai dan teruji**, **Perlu verifikasi**, atau **Terhambat** sesuai bukti. Tunggu instruksi tahap berikutnya. Revisi tetap berada pada tahap yang sama.

## Dokumentasi dan serah terima

- `dokumentasi/LOG_PENGEMBANGAN.md` mencatat prompt, dependensi dan versi yang dipasang, perubahan, perintah uji, bukti, serta revisi. Gunakan entri `T01`, `T02`, dan `T03`, dengan revisi seperti `T02-R01`.
- `dokumentasi/LAPORAN_PENGEMBANGAN.md` diisi dari pekerjaan dan hasil uji aktual. Laporkan keadaan Firestore, login, dan akses rilis.
- `dokumentasi/DAFTAR_AKUN_UAS.md` harus memuat URL Publish yang telah diuji, jalur masuk, identitas dan kata sandi atau kode, peran, fitur yang dapat dicoba, mode penyimpanan, dan hasil uji setiap akun. Agent menguji daftar ini dari sesi baru sebelum menandai siap untuk dosen.

[Rujukan identitas Verval Yayasan](https://vervalyayasan.data.kemendikdasmen.go.id/index.php/Chome/profil?yayasan_id=936BD237-16F9-4A85-8004-3737E6EBFDE6) · [Google AI Studio Build](https://aistudio.google.com/docs/aistudio-build-mode) · [Publikasi Google AI Studio](https://aistudio.google.com/docs/aistudio-deploying) · [Verifikasi token Firebase](https://firebase.google.com/docs/auth/admin/verify-id-tokens) · [Pengelolaan akun Firebase Admin](https://firebase.google.com/docs/auth/admin/manage-users) · [Firebase Email/Password](https://firebase.google.com/docs/auth/web/password-auth)
