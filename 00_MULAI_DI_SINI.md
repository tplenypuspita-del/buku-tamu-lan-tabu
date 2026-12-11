# Mulai di Google AI Studio

**Buku Tamu Yayasan Lan Tabur OKU Timur · Bu Leny · Revisi akun dan pengujian UAS**

## Jalankan tahap pertama

1. Ekstrak ZIP ke folder terpisah dan buka satu proyek aplikasi web pada [Google AI Studio Build](https://aistudio.google.com/apps).
2. Lampirkan `PRD.md` dan `data/akun_uas.json` jika opsi lampiran tersedia. Data lainnya ada di `data/` dan aset ada di `public/assets/`.
3. Salin isi `prompt/01_TAHAP_1.txt` ke Build. Prompt memuat spesifikasi inti, akun, dan uji yang bisa dimulai bila lampiran belum terbaca.
4. Setelah agent memberi laporan, tempel `prompt/02_TAHAP_2.txt`. Setelah itu gunakan `prompt/03_TAHAP_3.txt`. Untuk koreksi, kirim temuan pada tahap yang sedang dikerjakan.

Agent memasang dependensi, membuat akses demo, menjalankan uji, dan memperbaiki kegagalan yang dapat ditangani. Bapak memberi prompt untuk memindahkan tahap. Jika Google AI Studio meminta persetujuan platform atau tombol Publish yang membutuhkan tindakan pemilik, agent mencatat tindakan spesifik dan kembali menguji setelah tindakan selesai.

## Akses yang disiapkan

Tamu mengisi formulir publik. Dosen membuka rekap dengan akun Petugas UAS. Akun Petugas UAS dirancang memakai `petugas@lantabur.test` dan kata sandi `LT-UAS-2026!`. Agent membuat dan memverifikasi akun ini pada fase aplikasi yang relevan. Seluruh akses ini menggunakan fixture fiktif.

## Isi paket

| Berkas atau folder | Isi |
| --- | --- |
| `PRD.md` | Lingkup, aturan data dan akun, serta kriteria uji |
| `prompt/` | Tiga instruksi yang dijalankan berurutan |
| `data/` | Identitas, data demo, dan konfigurasi akun UAS |
| `public/assets/` | Logo dan aset identitas yang digunakan |
| `referensi/` | Flowchart, storyboard, dan tangkapan layar desain |
| `dokumentasi/` | Log, laporan, dan daftar akses dosen |

## Jika perlu revisi di tahap yang sama

```text
Perbaiki Tahap [nomor] sesuai temuan berikut.
[Langkah atau hasil yang perlu diperbaiki.]
Jalankan ulang uji terkait dan tambah entri revisi pada log.
```

## Pengumpulan

Pada Tahap 3, agent melakukan Publish jika lingkungan mengizinkan dan menguji URL dari sesi bersih. Agent mengisi `dokumentasi/DAFTAR_AKUN_UAS.md` dengan URL, daftar akun dan kode yang berhasil diuji, fitur tiap peran, dan mode penyimpanan. Gunakan ringkasan dari berkas itu untuk kolom link dan akses akun pada spreadsheet. [Panduan Build](https://aistudio.google.com/docs/aistudio-build-mode) · [Panduan Publish](https://aistudio.google.com/docs/aistudio-deploying)
