const DETIK_PER_MENIT = 60;
const DETIK_PER_JAM = 3600;
const DETIK_PER_HARI = 86400;
const DETIK_PER_BULAN = 2592000; // 30 hari
const DETIK_PER_TAHUN = 31536000; // 365 hari

export const SKENARIO_SERANGAN = [
  {
    id: 'online-throttled',
    nama: 'Serangan Online (Dibatasi)',
    deskripsi: 'Upaya login web dengan pembatasan laju (rate limit)',
    kecepatan: 100,
    labelKecepatan: '100 tebakan/detik'
  },
  {
    id: 'offline-lambat',
    nama: 'Offline Hash Lambat (bcrypt)',
    deskripsi: 'Basis data bocor dengan fungsi hash lambat seperti bcrypt/Argon2',
    kecepatan: 10000,
    labelKecepatan: '10.000 tebakan/detik'
  },
  {
    id: 'offline-cepat',
    nama: 'Offline Hash Cepat (MD5/SHA1 GPU)',
    deskripsi: 'Basis data bocor dengan hash cepat pada klaster GPU modern',
    kecepatan: 10000000000,
    labelKecepatan: '10 miliar tebakan/detik'
  }
];

export const DISCLAIMER_ESTIMASI =
  'Catatan: Estimasi waktu retas ini merupakan perhitungan kasar berbasis entropi untuk tujuan edukasi, bukan jaminan keamanan absolut.';

/**
 * Memformat durasi rata-rata dalam Bahasa Indonesia menggunakan log10(detik)
 * agar tetap akurat tanpa overflow pada entropi sangat besar.
 */
export function formatDurasiDariLog10(log10Detik) {
  if (!Number.isFinite(log10Detik) || log10Detik < 0) {
    return 'kurang dari 1 detik';
  }

  // Di bawah 1 triliun detik (~31.700 tahun), nilai numerik JS presisi penuh
  if (log10Detik < 12) {
    const detik = Math.pow(10, log10Detik);

    if (detik < 1) return 'kurang dari 1 detik';
    if (detik < DETIK_PER_MENIT) {
      return `${Math.max(1, Math.round(detik))} detik`;
    }
    if (detik < DETIK_PER_JAM) {
      return `${Math.max(1, Math.round(detik / DETIK_PER_MENIT))} menit`;
    }
    if (detik < DETIK_PER_HARI) {
      return `${Math.max(1, Math.round(detik / DETIK_PER_JAM))} jam`;
    }
    if (detik < DETIK_PER_BULAN) {
      return `${Math.max(1, Math.round(detik / DETIK_PER_HARI))} hari`;
    }
    if (detik < DETIK_PER_TAHUN) {
      return `${Math.max(1, Math.round(detik / DETIK_PER_BULAN))} bulan`;
    }

    const tahun = detik / DETIK_PER_TAHUN;
    if (tahun < 1000) {
      return `${Math.max(1, Math.round(tahun))} tahun`;
    }
    if (tahun < 1000000) {
      return 'ribuan tahun';
    }
    return 'jutaan tahun';
  }

  const log10Tahun = log10Detik - Math.log10(DETIK_PER_TAHUN);
  if (log10Tahun < 6) {
    return 'ribuan tahun';
  }
  if (log10Tahun < 9) {
    return 'jutaan tahun';
  }
  return 'lebih dari miliaran tahun';
}

/**
 * Menghitung estimasi waktu rata-rata untuk menebak kata sandi pada satu kecepatan.
 * waktuRataRata = (2^entropiEfektif) / 2 / kecepatan = 2^(entropiEfektif - 1) / kecepatan
 */
export function hitungWaktuRetas(entropiEfektif, kecepatan) {
  if (entropiEfektif <= 0 || kecepatan <= 0) {
    return 'kurang dari 1 detik';
  }

  const log10Detik = (entropiEfektif - 1) * Math.LOG10E * Math.LN2 - Math.log10(kecepatan);
  return formatDurasiDariLog10(log10Detik);
}

/**
 * Mengembalikan daftar hasil estimasi untuk seluruh skenario serangan.
 */
export function estimasiSemuaSkenario(entropiEfektif) {
  return SKENARIO_SERANGAN.map((skenario) => ({
    ...skenario,
    estimasi: hitungWaktuRetas(entropiEfektif, skenario.kecepatan)
  }));
}
