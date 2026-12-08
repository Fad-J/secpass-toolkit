# SecPass Toolkit

![Versi](https://img.shields.io/badge/versi-1.0.0-0369a1)
![Lisensi](https://img.shields.io/badge/lisensi-MIT-15803d)
![Privasi](https://img.shields.io/badge/privasi-100%25%20lokal-15803d)

**SecPass Toolkit - Aplikasi Web Analisis Kekuatan Kata Sandi dan Generator Passphrase**

Aplikasi web statis yang berjalan 100% di sisi klien (browser) untuk mengevaluasi ketahanan kata sandi, memperkirakan durasi serangan *brute-force*, serta menghasilkan kata sandi acak dan *passphrase* secara kriptografis. Dirancang bebas pelacakan, bebas jaringan eksternal, dan kompatibel penuh dengan GitHub Pages.

## Demo

- URL Demo (GitHub Pages): [https://fad-j.github.io/secpass-toolkit/](https://fad-j.github.io/secpass-toolkit/)

## Fitur Utama

- **Analisis Kekuatan Kata Sandi Real-Time**: Menghitung entropi dasar dan entropi efektif, menampilkan pengukur kekuatan 5 segmen, dan memberikan ringkasan kategori karakter.
- **Deteksi 9 Kategori Pola Kelemahan**:
  1. Pencocokan persis terhadap 200 kata sandi umum global dan Indonesia (batas entropi maks 10 bit).
  2. Substring kata umum (minimal 4 huruf).
  3. Urutan karakter naik/turun berurutan (`abc`, `123`, `987`, `cba`).
  4. Pola *keyboard walk* QWERTY maju dan mundur (`qwerty`, `asdf`, `1qaz`).
  5. Pengulangan karakter berturut (`aaa`) dan blok berulang (`abcabc`, `121212`).
  6. Pola tahun (`19xx`/`20xx`) dan tanggal (`ddmmyyyy`, `ddmmyy`).
  7. Pola *leetspeak* dari kata umum (`p@ssw0rd`, `b1sm1ll@h`).
  8. Keragaman karakter tunggal atau pola klasik (`Password1!`).
  9. Panjang terlalu pendek (`< 8` kritis, `< 12` peringatan).
- **Estimasi Waktu Retas (3 Skenario)**: Simulasi serangan online (*throttled* 100 tebakan/detik), offline *hash* lambat (*bcrypt* 10.000/detik), dan offline *hash* cepat (MD5/SHA1 GPU 10 miliar/detik) menggunakan perhitungan logaritmik agar aman dari *overflow*.
- **Generator Password Acak**: Menggunakan `crypto.getRandomValues` dengan *rejection sampling* (bebas modulo bias) dan pengacakan *Fisher-Yates*, opsi panjang 8–64, serta filter karakter mirip (`O0Il1|`).
- **Generator Passphrase**: Memilih 3–8 kata acak dari kamus internal (> 512 kata unik campuran Indonesia & Inggris), pilihan pemisah (`-`, `.`, `_`, spasi, tanpa pemisah), kapitalisasi, dan angka acak tambahan.
- **Riwayat Sesi Sementara & Tersamar**: Maksimal 10 entri di memori RAM, hanya menyimpan teks tersamar (mis. `Ab••••••9!`) dan statistik, lalu terhapus otomatis saat halaman dimuat ulang.
- **Aksesibilitas & Tema**: Desain *mobile-first* responsif, kontras WCAG AA, navigasi keyboard penuh, `aria-live`, serta tema terang/gelap mengikuti `prefers-color-scheme`.

## Tech Stack

- **Framework**: React 18 (JavaScript) + Vite
- **Routing**: React Router (`HashRouter` untuk kompatibilitas GitHub Pages)
- **Styling**: CSS murni dengan CSS Variables (tanpa framework CSS eksternal, menggunakan system font stack)
- **Testing**: Vitest + jsdom
- **Keamanan Acak**: Web Crypto API (`crypto.getRandomValues`)

## Struktur Proyek

```text
secpass-toolkit/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── index.html
├── package.json
├── vite.config.js
├── LICENSE
├── MANUAL.md
├── CHANGELOG.md
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles/
    │   └── global.css
    ├── data/
    │   ├── commonPasswords.js
    │   ├── keyboardRows.js
    │   ├── meta.js
    │   └── wordlist.js
    ├── utils/
    │   ├── crackTime.js
    │   ├── entropy.js
    │   ├── format.js
    │   ├── generator.js
    │   ├── passphrase.js
    │   ├── patterns.js
    │   └── scoring.js
    ├── components/
    │   ├── CopyButton.jsx
    │   ├── CrackTimeTable.jsx
    │   ├── FindingsList.jsx
    │   ├── Footer.jsx
    │   ├── Header.jsx
    │   ├── HistoryPanel.jsx
    │   ├── PasswordInput.jsx
    │   ├── StrengthMeter.jsx
    │   ├── ThemeToggle.jsx
    │   └── Toast.jsx
    ├── pages/
    │   ├── AboutPage.jsx
    │   ├── AnalyzerPage.jsx
    │   ├── NotFoundPage.jsx
    │   ├── PassphraseGeneratorPage.jsx
    │   ├── PasswordGeneratorPage.jsx
    │   └── TipsPage.jsx
    └── tests/
        ├── app.test.js
        ├── crackTimeAndScoring.test.js
        ├── entropy.test.js
        ├── generators.test.js
        ├── patterns.test.js
        └── privacy.test.js
```

## Cara Menjalankan Secara Lokal

Pastikan Node.js (disarankan versi 20 atau lebih baru) dan npm sudah terpasang:

```bash
# 1. Pasang dependensi
npm install

# 2. Jalankan server pengembangan
npm run dev

# 3. Jalankan seluruh unit test
npm test

# 4. Bangun berkas statis untuk produksi (hasil di folder dist/)
npm run build
```

## Cara Kerja Algoritma

1. **Entropi Dasar & Efektif (`entropy.js`)**:
   - Ukuran *pool* karakter dijumlahkan berdasarkan kategori yang muncul: huruf kecil (+26), huruf besar (+26), angka (+10), simbol (`+32` sesuai konstanta `SYMBOLS`), dan karakter lain/Unicode (+20).
   - Entropi dasar dihitung dengan `panjang × log2(pool)`.
   - Total penalti dari temuan pola dikurangkan dari entropi dasar (nilai minimum `0`). Jika cocok persis dengan daftar kata sandi umum, entropi efektif dibatasi maksimal `10` bit.
2. **Deteksi Pola (`patterns.js`)**:
   - Memindai kata sandi terhadap 9 kelas kelemahan, memberikan tingkat (`kritis`, `peringatan`, atau `info`), penjelasan, saran perbaikan, dan nilai penalti, lalu mengurutkannya berdasarkan tingkat keparahan.
3. **Skoring (`scoring.js`)**:
   - Memetakan entropi efektif ke skor `0–4`: `<28` (0 - Sangat Lemah), `<36` (1 - Lemah), `<60` (2 - Cukup), `<80` (3 - Kuat), `>=80` (4 - Sangat Kuat). Apabila terdapat temuan bertingkat `kritis`, skor akhir dibatasi maksimal `1`.
4. **Estimasi Waktu Retas (`crackTime.js`)**:
   - Menghitung rata-rata waktu tebakan `(2^entropiEfektif / 2) / kecepatan` dalam skala `log10(detik)` untuk tiga skenario kecepatan serangan dan memformatnya ke satuan manusiawi Bahasa Indonesia.

## Pernyataan Privasi

- Tidak ada server backend, API eksternal, analitik, atau CDN pihak ketiga.
- Kata sandi tidak pernah dikirim melalui jaringan, tidak pernah ditulis ke `console`, dan tidak pernah disimpan di `localStorage`, `sessionStorage`, `IndexedDB`, maupun cookie.
- Riwayat sesi hanya berada di memori tab browser dan tidak pernah menyimpan kata sandi asli (hanya ringkasan statistik dan versi tersamar).

## Batasan

- Estimasi waktu retas merupakan perhitungan matematis kasar untuk edukasi dan bukan jaminan keamanan mutlak.
- Aplikasi tidak memeriksa basis data kebocoran daring (*breach lookup*) demi mempertahankan isolasi jaringan penuh.
- Daftar kata sandi umum dan kamus pola terbatas pada basis data lokal bawaan aplikasi.

## Roadmap Singkat

- Dukungan kamus kata passphrase tambahan yang dapat dipilih berdasarkan kategori.
- Penambahan profil analisis khusus kebijakan kata sandi korporat/akademik.
- Ekspor laporan ringkasan analisis non-sensitif (tanpa kata sandi asli) ke teks biasa.

## Lisensi

Proyek ini dilisensikan di bawah [MIT License](LICENSE).

## Author

**Fadwa Adly Difarry**  
Program Studi Teknik Informatika  
Universitas Muhammadiyah Prof. Dr. Hamka (UHAMKA), Jakarta
