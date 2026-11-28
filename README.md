# Bunga untuk Aliaa

[![Live Demo](https://img.shields.io/badge/Live%20Demo-buka%20bunganya-ff5c8d?style=for-the-badge)](https://Muhzarx.github.io/bunga-untuk-aliaa/)

**Live demo:** https://Muhzarx.github.io/bunga-untuk-aliaa/

> Ganti `USERNAME` dengan username GitHub kamu dan `NAMA-REPO` dengan nama repository-nya (di dua tempat di atas), supaya link demonya jalan.

Website bunga mekar: batang tumbuh, kelopak terbuka satu per satu, kunang-kunang, bintang jatuh, kelopak berguguran, musik kotak musik, surat yang diketik pelan-pelan, 8 alasan acak, 5 warna bunga, penghitung waktu jadian, dan kebun yang bisa ditanami dengan mengetuk tanah.

## Cara coba
- **Online:** buka link live demo di atas (setelah langkah deploy di bawah selesai).
- **Lokal:** download repo ini, lalu buka `index.html` di browser. Tidak perlu install apa-apa.
- Klik "Mulai" dulu supaya musiknya bisa menyala (browser memblokir suara sebelum ada klik).

## Cara ubah isi
Edit `config.js`: nama, pesan surat, alasan, dan `startDate` (tanggal jadian).

## Cara deploy ke GitHub Pages
Repo ini sudah punya workflow otomatis di `.github/workflows/pages.yml`.

1. Buat repository baru, upload semua file di folder ini (termasuk folder `.github`).
2. Buka **Settings → Pages**, lalu di **Source** pilih **GitHub Actions**.
3. Buka tab **Actions**, tunggu workflow "Deploy ke GitHub Pages" selesai (sekitar 1 menit).
4. Link live demo muncul di halaman Settings → Pages. Tiap kali kamu push perubahan ke `main`, situsnya update sendiri.

Kalau folder `.github` tidak ikut ter-upload (kadang folder berawalan titik tersembunyi), pakai cara manual: di Source pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu Save.
