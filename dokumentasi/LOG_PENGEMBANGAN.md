# Log pengembangan

**Buku Tamu Yayasan Lan Tabur OKU Timur · Bu Leny**

## Konteks awal

- Persetujuan rancangan diperoleh pada 11 Desember 2026.
- Alamat dan identitas Yayasan Lan Tabur OKU Timur telah dipilih. Rancangan landing, formulir, bukti, rekap, serta pemakaian lambang yayasan disetujui. SMP IT Boarding School dicantumkan sebagai tujuan yang dapat diatur pada demo.
- Kondisi saat kit dibuat adalah spesifikasi, aset, contoh layar, dan fixture telah disiapkan. Implementasi React di Google AI Studio akan dicatat pada T01.
- Pada revisi 1.1, agent ditugaskan menyiapkan dependensi dan akun UAS serta menguji fitur. Status awal tetap mengikuti pekerjaan yang benar-benar dilakukan.

- Versi untuk impor GitHub dilengkapi kerangka React/Vite. `npm ci` dan `npm run build` berhasil pada kerangka lokal. Pengembangan fitur tetap dimulai dari T01.

## Status tahap

| Tahap | Status awal | Bukti yang perlu diisi agent |
| --- | --- | --- |
| T01 · React dan demo | Belum dimulai | Build, akun simulasi, dan hasil uji alur |
| T02 · Firestore dan akun | Belum dimulai | Seed, akses akun, uji persistensi, dan hasil verifikasi role |
| T03 · Rilis dan daftar akses | Belum dimulai | URL Publish, hasil uji sesi bersih, laporan, dan daftar akun |

## Format entri tahap atau perubahan

Gunakan `T01`, `T02`, dan `T03`. Penyesuaian dan pengujian ulang memakai nomor seperti `T02-R01`. Pertahankan riwayat.

```md
## [ID] · [judul]

- Tanggal dan waktu
- Prompt atau tugas tahap
- Fitur, perubahan, atau perbaikan
- Dependensi, versi, dan berkas yang berubah
- Akun demo yang dibuat dan mode penyimpanan
- Perintah build dan uji, serta hasil aktual
- Bukti uji yang dapat diperiksa
- Kendala platform yang nyata dan tindakan pihak terkait
- Status serta tindak lanjut
```

Catat **Lulus**, **Gagal**, atau **Belum diuji** untuk setiap pemeriksaan. Catat perubahan kredensial demo di `DAFTAR_AKUN_UAS.md` dan ulangi uji login setelah ada perubahan. Gunakan **Selesai dan teruji**, **Perlu verifikasi**, atau **Terhambat** sesuai bukti. Setelah laporan tahap, tunggu prompt berikutnya.
