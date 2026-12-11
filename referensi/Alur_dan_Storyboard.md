# Buku Tamu Yayasan Lan Tabur OKU Timur

**Akses versi UAS.** Tautan Petugas mengarah ke login akun demo yang dibuat agent. Daftar akses untuk dosen ada di `dokumentasi/DAFTAR_AKUN_UAS.md`.

### Flowchart tamu dan petugas

```mermaid
flowchart TD
    A["Buka buku tamu"] --> B["Isi kunjungan"]
    B --> C{"Isian valid?"}
    C -->|Periksa kembali| B
    C -->|Ya| D["Simpan kunjungan"]
    D --> E{"Tersimpan?"}
    E -->|Coba lagi| B
    E -->|Ya| F["Tampilkan bukti kunjungan"]
    D -.-> G["Rekap petugas"]
    H["Petugas masuk"] --> G
    G --> I["Filter tanggal atau unit"]
```

### Storyboard

| Layar | Pengguna dan tujuan | Elemen utama | Tindakan dan respons |
| --- | --- | --- | --- |
| LT-01 · Landing | Tamu mencari cara mencatat kunjungan | Identitas, alamat, unit layanan, tombol Isi Buku Tamu | Tamu membuka formulir dengan satu ketukan |
| LT-02 · Form | Tamu mencatat dirinya dan tujuan | Nama, asal atau instansi, unit, keperluan, catatan opsional | Kirim. Isian yang kurang ditandai di kolom. Isian tetap terlihat bila penyimpanan gagal |
| LT-03 · Bukti | Tamu memastikan kiriman diterima | Nomor kunjungan, unit, dan waktu pencatatan | Selesai atau kembali untuk kunjungan baru |
| LT-04 · Rekap | Petugas melihat kunjungan masuk | Daftar kunjungan, pencarian, filter tanggal dan unit | Petugas memilih cakupan. Daftar menampilkan hasil atau pesan kosong |

**Arah visual.** Gunakan hijau hutan `#153E34` dan permukaan gading `#F7F4EB`. Judul serif memberi kesan institusional, sementara formulir memakai sans-serif. Desktop menyeimbangkan ajakan mengisi dan foto lokasi. Pada ponsel, tombol Isi Buku Tamu tampil segera setelah judul. Foto berada di bawahnya.

**Lambang.** Header memakai lambang Yayasan Lan Tabur OKU Timur, kedua dari kiri pada lembar PNG yang dikirim Pak Naufal. Lembar juga memuat SMP IT Boarding School. SMP IT diperlakukan sebagai tujuan yang aktif pada konfigurasi demo.

**Identitas yayasan.** Yayasan Lan Tabur OKU Timur berada di Desa Purwodadi, Kecamatan Belitang Mulya, Kabupaten Ogan Komering Ulu Timur. Dua unit pendidikan yang tercatat adalah TK Islam Terpadu Lan Tabur dan SDIT Lan Tabur. Pratinjau memakai foto lokasi dari profil Verval dan mengusulkan Kantor Yayasan sebagai tujuan kunjungan administrasi. [Profil Yayasan Lan Tabur OKU Timur](https://vervalyayasan.data.kemendikdasmen.go.id/index.php/Chome/profil?yayasan_id=936BD237-16F9-4A85-8004-3737E6EBFDE6)
