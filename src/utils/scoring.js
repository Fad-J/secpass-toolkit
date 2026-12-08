const KONFIGURASI_SKOR = [
  {
    skor: 0,
    label: 'Sangat Lemah',
    warna: 'merah',
    ringkasan: 'Kata sandi ini dapat ditebak dengan sangat cepat. Segera ganti dengan yang jauh lebih kuat.'
  },
  {
    skor: 1,
    label: 'Lemah',
    warna: 'oranye',
    ringkasan: 'Masih memiliki celah serius atau entropi rendah. Perpanjang dan hilangkan pola yang mudah ditebak.'
  },
  {
    skor: 2,
    label: 'Cukup',
    warna: 'kuning',
    ringkasan: 'Memadai untuk akun berisiko rendah, tetapi sebaiknya diperkuat untuk akun utama.'
  },
  {
    skor: 3,
    label: 'Kuat',
    warna: 'hijau muda',
    ringkasan: 'Memberikan perlindungan yang baik terhadap sebagian besar metode serangan umum.'
  },
  {
    skor: 4,
    label: 'Sangat Kuat',
    warna: 'hijau',
    ringkasan: 'Entropi tinggi dan tidak menunjukkan pola lemah yang terdeteksi.'
  }
];

/**
 * Menghitung skor kekuatan 0-4 berdasarkan entropi efektif dan temuan kritis.
 */
export function hitungSkor(entropiEfektif, temuan = []) {
  let skor = 0;

  if (entropiEfektif >= 80) {
    skor = 4;
  } else if (entropiEfektif >= 60) {
    skor = 3;
  } else if (entropiEfektif >= 36) {
    skor = 2;
  } else if (entropiEfektif >= 28) {
    skor = 1;
  } else {
    skor = 0;
  }

  // Jika terdapat temuan kritis, skor dibatasi maksimal 1
  const adaKritis = temuan.some((item) => item.tingkat === 'kritis');
  if (adaKritis && skor > 1) {
    skor = 1;
  }

  return KONFIGURASI_SKOR[skor];
}
