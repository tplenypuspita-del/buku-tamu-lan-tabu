# Laporan pengembangan proyek UAS

**Buku Tamu Yayasan Lan Tabur OKU Timur**

| Identitas | Isi |
| --- | --- |
| Nama mahasiswa | [isi nama] |
| NIM | [isi NIM] |
| Mata kuliah | Pengembangan Sistem Informasi dan Manajemen Kependidikan |
| Dosen pengampu | [isi nama dosen] |
| Tautan rilis yang diuji | [isi URL setelah diuji] |
| Akses penilaian | [lihat DAFTAR_AKUN_UAS.md setelah diuji] |
| Mode penyimpanan rilis | [isi Firestore atau simulasi peramban sesuai bukti] |

## 1. Latar belakang dan tujuan

Tamu mengisi kunjungan dan menerima bukti. Petugas mendapat rekap berdasarkan waktu, unit, dan nama. Lengkapi dengan kondisi awal yang benar-benar disampaikan pengguna dan alasan pemilihan fitur UAS.

## 2. Rancangan dan implementasi

Uraikan pengguna, alur data, keputusan antarmuka, dan teknologi yang digunakan pada versi yang benar-benar rilis. Lampirkan flowchart serta tangkapan layar aktual yang tersedia. Labeli tangkapan layar rancangan dan bukti aplikasi sesuai asalnya.

## 3. Kronologi tiga tahap

| Tahap | Implementasi dan bukti | Umpan balik serta revisi | Hasil uji |
| --- | --- | --- | --- |
| 1 · Prototipe React | [isi dari T01] | [isi dari log] | [isi] |
| 2 · Penyimpanan dan akses | [isi dari T02] | [isi dari log] | [isi] |
| 3 · Rilis dan laporan | [isi dari T03] | [isi dari log] | [isi] |

## 4. Pengujian oleh agent

| Skenario | Hasil yang diharapkan | Hasil aktual dan tautan bukti |
| --- | --- | --- |
| Isian wajib kosong | Form tetap terbuka dan jumlah entri tetap 3. | [isi setelah diuji] |
| Dina Contoh dikirim | Bukti LT-004 tampil dan rekap berisi 4 kunjungan. | [isi setelah diuji] |
| Pencarian, filter, dan muat ulang | Entri dapat ditemukan sesuai filter dan tersimpan pada browser yang sama dalam demo. | [isi setelah diuji] |
| Akses petugas dan Firestore | Uji akun yang dibuat, akses tanpa sesi, pengulangan pengiriman, dan persistensi lintas sesi. | [isi setelah diuji] |
| Akses tautan dosen | URL membuka formulir dan memungkinkan login petugas dari sesi bersih. | [isi setelah diuji] |

## 5. Hasil dan cara mencoba

Isi kunjungan melalui jalur Tamu, lalu masuk sebagai Petugas UAS untuk memeriksa rekap. Agent mencatat akun aktif, jalan masuk, URL Publish, dan hasil uji aktual pada [Daftar Akun UAS](DAFTAR_AKUN_UAS.md). Jelaskan mode penyimpanan yang sudah teruji dan bagian yang masih perlu verifikasi.

## 6. Lampiran

- Flowchart dan storyboard aplikasi.
- Cuplikan layar yang benar-benar dikumpulkan.
- Catatan versi dan revisi pada `LOG_PENGEMBANGAN.md`.
- Rujukan teknis yang benar-benar dipakai.

