# Catatan Perubahan (Changelog)

Semua perubahan penting pada proyek **SecPass Toolkit** dicatat di dokumen ini.

## [1.0.0] - 2026-12-08

### Ditambahkan
- Fondasi aplikasi statis menggunakan Vite, React 18, dan `HashRouter` yang kompatibel dengan GitHub Pages.
- Dukungan tema terang/gelap (mengikuti `prefers-color-scheme` dan disimpan hanya di state memori) serta desain responsif mobile-first yang memenuhi standar kontras WCAG AA.
- Mesin analisis kekuatan kata sandi (`entropy.js`, `patterns.js`, `crackTime.js`, `scoring.js`):
  - Perhitungan entropi dasar dan entropi efektif setelah penalti.
  - Deteksi 9 kategori kelemahan pola (200 kata sandi umum global & Indonesia, substring kata umum, urutan berurutan, keyboard walk maju/mundur, pengulangan karakter/pola, tahun/tanggal, leetspeak, keragaman rendah/pola klasik, dan panjang kurang).
  - Estimasi waktu retas untuk 3 skenario serangan (online throttled, bcrypt, dan MD5/SHA1 GPU) dengan penanganan angka besar berbasis logaritma.
  - Skoring 0–4 dengan pembatasan skor maksimal 1 bila terdapat temuan kritis.
- Generator password acak dan generator passphrase berbasis `crypto.getRandomValues` dengan *rejection sampling* bebas bias modulo serta *Fisher-Yates shuffle*.
- Wordlist berisi lebih dari 512 kata unik campuran bahasa Indonesia dan Inggris (4–8 huruf kecil).
- Halaman lengkap: Analisis, Generator Password, Generator Passphrase, Tips & FAQ, Tentang, dan Halaman 404.
- Riwayat sesi di memori (maksimal 10 entri) dengan penyamaran kata sandi otomatis tanpa mengakses penyimpanan browser.
- Rangkaian unit test Vitest dan workflow deployment GitHub Pages.
