# Panduan Pengguna (Manual) - SecPass Toolkit

Dokumen ini menjelaskan cara menggunakan setiap halaman dan fitur pada aplikasi **SecPass Toolkit**, serta panduan membaca hasil analisis kekuatan kata sandi.

---

## 1. Navigasi Utama & Pengaturan Tema

- **Menu Atas**: Gunakan tautan **Analisis**, **Password**, **Passphrase**, **Tips**, dan **Tentang** untuk berpindah halaman. Pada layar ponsel, tekan tombol **Menu** di pojok kanan atas untuk membuka atau menutup daftar navigasi.
- **Tombol Tema (Terang / Gelap)**: Secara default aplikasi mengikuti tema sistem operasi Anda. Klik tombol **Gelap** atau **Terang** di header untuk mengganti tampilan. Pilihan tema hanya disimpan selama sesi aktif dan tidak menulis ke penyimpanan browser.
- **Navigasi Keyboard**: Seluruh tombol, input, slider, checkbox, dan accordion dapat dioperasikan dengan tombol `Tab`, `Shift + Tab`, `Enter`, `Space`, dan tombol panah.

---

## 2. Halaman Analisis (`/`)

Halaman utama untuk memeriksa kekuatan kata sandi yang sudah ada atau yang sedang Anda rancang.

### Langkah Penggunaan
1. Pastikan Anda melihat **Banner Privasi** di bagian atas sebagai penanda bahwa seluruh pemrosesan dilakukan lokal di browser.
2. Ketik atau tempel kata sandi ke kolom **Masukkan Kata Sandi untuk Dianalisis**.
3. Gunakan tombol **Tampilkan / Sembunyikan** untuk memeriksa ketikan Anda secara visual, tombol **Salin** untuk menyalin isi kolom, atau **Bersihkan** untuk mengosongkan kolom.
4. Hasil analisis langsung muncul secara real-time di bawah kolom input:
   - **Pengukur Kekuatan (Strength Meter)**: Bar 5 segmen berwarna beserta label skor (`0–4`) dan ringkasan singkat.
   - **Ringkasan Analisis**: Menampilkan panjang karakter, entropi dasar, entropi efektif, skor akhir, serta lencana jenis karakter yang terdeteksi.
   - **Tabel Estimasi Waktu Retas**: Perkiraan durasi serangan pada tiga skenario berbeda.
   - **Temuan Pola & Kelemahan**: Daftar celah pola yang terdeteksi beserta penjelasan dan saran.
   - **Saran Perbaikan Otomatis**: Rangkuman langkah konkret yang bisa langsung Anda terapkan.
5. *(Opsional)* Klik **Simpan ke Riwayat Sesi** untuk mencatat ringkasan perbandingan di panel **Riwayat Sesi** (maksimal 10 entri, kata sandi otomatis disamarkan misalnya `Ab••••••9!`). Gunakan tombol **Hapus Semua** untuk mengosongkan riwayat kapan saja.
6. Jika hasil masih lemah, klik **Buatkan Password Kuat** untuk berpindah ke halaman generator.

---

## 3. Halaman Generator Password (`/password`)

Digunakan untuk membuat kata sandi acak yang kuat menggunakan pembangkit acak kriptografis browser (`crypto.getRandomValues`).

### Langkah Penggunaan
1. Atur panjang kata sandi melalui slider **Panjang Kata Sandi (8–64)** (standar disarankan: 16 karakter atau lebih).
2. Centang kategori karakter yang diinginkan:
   - **Huruf Besar (A–Z)**
   - **Huruf Kecil (a–z)**
   - **Angka (0–9)**
   - **Simbol (!@#$%...)**
   *(Minimal satu kategori harus tetap aktif).*
3. Centang **Kecualikan karakter mirip** jika kata sandi akan dibaca atau diketik ulang secara manual agar karakter `O`, `0`, `I`, `l`, `1`, dan `|` tidak muncul.
4. Klik **Buat Ulang** untuk menghasilkan kombinasi baru kapan saja.
5. Klik **Salin** untuk menyalin kata sandi (indikator **Tersalin** akan kembali normal setelah 2 detik), atau klik **Analisis Password Ini** untuk langsung mengirimkannya ke halaman Analisis.

---

## 4. Halaman Generator Passphrase (`/passphrase`)

Digunakan untuk membuat rangkaian kata acak (*passphrase*) yang jauh lebih mudah diingat dan diketik manusia tanpa mengorbankan kekuatan.

### Langkah Penggunaan
1. Atur **Jumlah Kata (3–8)** menggunakan slider (disarankan minimal 5 kata).
2. Pilih **Pemisah Antar Kata** (`-`, `.`, `_`, spasi, atau tanpa pemisah).
3. Aktifkan **Kapitalisasi huruf pertama tiap kata** bila layanan mensyaratkan huruf kapital.
4. Aktifkan **Tambahkan angka acak di akhir** bila layanan mensyaratkan digit angka (menambah sekitar 6,6 bit entropi).
5. Periksa estimasi waktu retas di bagian bawah, lalu klik **Salin** atau **Analisis Passphrase Ini**.

---

## 5. Halaman Tips (`/tips`) & Tentang (`/tentang`)

- **Tips (`/tips`)**: Berisi 10 praktik terbaik keamanan kata sandi dalam bentuk kartu ringkas serta bagian **FAQ** berbentuk *accordion* yang bisa diklik untuk membuka/menutup jawaban.
- **Tentang (`/tentang`)**: Menampilkan deskripsi lengkap, ringkasan algoritma, batasan aplikasi, pernyataan privasi, versi rilis, serta informasi pembuat.

---

## Memahami Hasil Analisis

| Istilah | Arti dan Cara Membaca |
| :--- | :--- |
| **Entropi Dasar (bit)** | Ukuran ruang kemungkinan teoretis berdasarkan panjang dan ragam jenis karakter (`panjang × log2(pool)`). Semakin tinggi bit, semakin besar kombinasi yang harus dicoba. |
| **Entropi Efektif (bit)** | Entropi setelah dikurangi penalti dari pola yang mudah ditebak manusia (misal kata umum, urutan angka, atau tanggal). Nilai inilah yang menentukan skor akhir. |
| **Skor 0 — Sangat Lemah** | Entropi efektif `< 28 bit`. Dapat ditebak sangat cepat; segera ganti. |
| **Skor 1 — Lemah** | Entropi efektif `28–35,9 bit`, atau memiliki **temuan kritis** (meski panjang). Tidak aman untuk akun penting. |
| **Skor 2 — Cukup** | Entropi efektif `36–59,9 bit`. Memadai untuk akun berisiko rendah, sebaiknya diperpanjang. |
| **Skor 3 — Kuat** | Entropi efektif `60–79,9 bit`. Aman untuk sebagian besar layanan modern. |
| **Skor 4 — Sangat Kuat** | Entropi efektif `>= 80 bit` dan bebas temuan kritis. Ideal untuk email utama, perbankan, dan *master password*. |
| **Tingkat Kritis / Peringatan / Info** | **Kritis** menandakan celah fatal (seperti password populer atau terlalu pendek), **Peringatan** menandakan pola yang melemahkan keamanan, dan **Info** memberi catatan penguatan tambahan. |

---

## FAQ Singkat Pengguna

- **Apakah aman mengetik kata sandi asli saya di aplikasi ini?**  
  Ya, secara arsitektur aplikasi tidak memiliki server dan tidak mengirimkan data keluar dari tab browser Anda. Namun sebagai kebiasaan keamanan terbaik, Anda disarankan tetap menguji variasi atau kata sandi acak dan selalu menutup tab setelah selesai.
- **Mengapa riwayat sesi hilang ketika saya menekan Refresh (F5)?**  
  Hal tersebut memang disengaja demi privasi. SecPass Toolkit tidak menyimpan data apa pun ke `localStorage`, `sessionStorage`, `IndexedDB`, maupun cookie.
- **Mengapa kata sandi panjang seperti `B1sm1ll@h2025` tetap mendapat skor rendah?**  
  Karena mesin mendeteksi substitusi *leetspeak* dari kata umum (`bismillah`) ditambah pola tahun (`2025`), yang merupakan target utama kamus peretas modern.
