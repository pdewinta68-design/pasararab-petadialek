# Souq & Lahjah

Aplikasi web statis untuk latihan bahasa Arab. Modul Pasar Arab menyediakan keranjang, tawar-menawar, percakapan dengan dua peran, audio dan rekaman mikrofon. Modul Peta Dialek menyajikan tujuh wilayah dalam skema pembelajaran dan enam soal kuis. XP tersimpan secara lokal di peramban. Rekaman hanya berada di memori halaman dan hilang setelah halaman ditutup atau dimuat ulang. Pelafalan mengikuti suara yang tersedia di perangkat. Contoh dialek berfungsi sebagai bahan latihan dan dapat bervariasi antardaerah.

## GitHub

Buat repositori kosong. Ekstrak ZIP dan unggah semua berkas dari dalam folder hasil ekstraksi, termasuk `.gitignore`. Pastikan `index.html` dan `vercel.json` berada langsung di root repositori. Jika memakai repositori lama, pastikan pengaturan deploy dan isi root mengikuti paket ini, terutama jika repositori masih memuat `package.json` atau konfigurasi Vite dari versi lama.

## Vercel

Impor repositori GitHub sebagai proyek baru. Pilih **Other** pada Framework Preset dan gunakan root repositori sebagai Root Directory. Biarkan Build Command dan Install Command kosong. Biarkan Output Directory mengikuti pengaturan bawaan atau gunakan `.` jika proyek lama mengatur `dist`. Klik **Deploy**. Proyek ini tidak memerlukan npm, variabel lingkungan, atau basis data.

## Uji lokal

Jalankan `python -m http.server 8000` dari root proyek, lalu buka http://localhost:8000. Gunakan localhost atau HTTPS untuk mencoba rekaman mikrofon.
