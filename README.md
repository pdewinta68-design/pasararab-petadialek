# Souq & Lahjah — Pasar Arab dan Peta Dialek

Website pembelajaran bahasa Arab interaktif yang berisi dua modul:

1. **Pasar Arab** — simulasi memilih barang, memasukkan produk ke keranjang, bertanya harga, tawar-menawar, mendengarkan ungkapan, dan merekam latihan kalam.
2. **Peta Dialek** — peta skematik wilayah dialek Arab, contoh ungkapan, kosakata, perbandingan dengan Fusha, audio ucapan browser, dan kuis tebak dialek.

## Teknologi

- React 18
- TypeScript
- Vite
- CSS responsif
- `localStorage` untuk menyimpan XP di browser

Tidak memerlukan database, Supabase, API key, atau konfigurasi environment variable.

## Menjalankan di komputer

Pastikan Node.js sudah terpasang.

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite (biasanya `http://localhost:5173`).

## Build untuk produksi

```bash
npm run build
npm run preview
```

Hasil build berada di folder `dist/`.

## Deploy ke GitHub dan Vercel

### 1. Upload ke GitHub

1. Ekstrak ZIP.
2. Buka folder `pasar-arab-peta-dialek` di VS Code.
3. Buka terminal pada folder proyek.
4. Jalankan:

```bash
git init
git add .
git commit -m "Initial Souq and Lahjah website"
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPOSITORY.git
git push -u origin main
```

Ganti `USERNAME` dan `NAMA-REPOSITORY` sesuai repository GitHub milikmu.

### 2. Deploy ke Vercel

1. Login ke Vercel menggunakan akun GitHub.
2. Pilih **Add New → Project**.
3. Import repository yang baru diunggah.
4. Pastikan pengaturan berikut terdeteksi:

| Pengaturan | Nilai |
|---|---|
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

5. Klik **Deploy**.

Tidak perlu menambahkan environment variables.

## Fitur yang sudah aktif

### Pasar Arab
- Pilihan peran pembeli atau penjual.
- Filter kategori barang.
- Tambah/kurangi kuantitas barang.
- Keranjang dan perhitungan total.
- Simulasi tawar-menawar diskon 10%.
- Percakapan Arab dengan terjemahan.
- Audio ucapan menggunakan Speech Synthesis browser.
- Rekam dan putar ulang latihan suara menggunakan mikrofon.
- Transaksi selesai memberikan 25 XP.

### Peta Dialek
- Wilayah yang dapat dipilih: Maghribi, Mesir, Sudan, Syam, Irak, Teluk, dan Yaman.
- Contoh ungkapan, transliterasi, arti, dan perbandingan dengan Fusha.
- Kosakata yang dapat diputar audionya.
- Kuis enam pertanyaan untuk menebak dialek.
- Kuis selesai memberikan 30 XP.

## Catatan penting

- XP disimpan di `localStorage`. Data hanya tersimpan di browser dan perangkat yang sama; tidak tersinkronisasi lintas perangkat.
- Audio menggunakan suara Arab yang tersedia di perangkat/browser. Kualitas dan ketersediaan suara dapat berbeda. Audio ini bukan rekaman penutur asli.
- Fitur rekam suara memerlukan izin mikrofon dan sebaiknya dijalankan melalui `localhost` atau situs HTTPS.
- Peta dialek dibuat sebagai peta skematik edukatif, bukan batas linguistik resmi. Ragam bahasa dalam satu wilayah dapat memiliki variasi lokal.
- Data contoh kosakata dan ungkapan masih dapat dikembangkan dan perlu ditinjau oleh pengajar/penutur ahli sebelum digunakan sebagai materi final.

## Struktur folder

```text
pasar-arab-peta-dialek/
├── public/
├── src/
│   ├── App.tsx
│   ├── data.ts
│   ├── main.tsx
│   └── styles.css
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md
```
