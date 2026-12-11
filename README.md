# Buku Tamu

Repositori awal untuk Google AI Studio Build. Berkas React dasar, logo, spesifikasi, fixture, dan dokumentasi UAS berada pada root repositori ini.

## Mulai setelah impor

Pilih **Build → + → Import from GitHub** lalu pilih repo `buku-tamu-lan-tabur`. Setelah proyek terbuka, tempel isi `prompt/01_TAHAP_1.txt`. Minta agent menggunakan kerangka yang ada, membaca `PRD.md`, dan mencatat uji aktual. Fitur aplikasi dikembangkan melalui tiga tahap.

## Uji kerangka lokal

```sh
npm ci
npm run build
npm run dev
```

`npm run build` menghasilkan `dist/`. Halaman awal merupakan kerangka React. Akses demo, Firestore, dan URL Publish dicatat setelah tahap masing-masing selesai.
