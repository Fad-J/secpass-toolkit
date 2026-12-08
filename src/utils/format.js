/**
 * Menyamarkan kata sandi agar tidak menyimpan teks asli di riwayat sesi.
 * Contoh: "Abcdefgh9!" -> "Ab••••••9!"
 */
export function samarkanPassword(password) {
  if (!password || typeof password !== 'string') {
    return '';
  }

  const len = password.length;
  if (len <= 2) {
    return '•'.repeat(len);
  }
  if (len <= 5) {
    return `${password[0]}${'•'.repeat(len - 2)}${password[len - 1]}`;
  }

  const jumlahMask = Math.min(len - 4, 8);
  return `${password.slice(0, 2)}${'•'.repeat(jumlahMask)}${password.slice(-2)}`;
}

/**
 * Memformat angka entropi dengan satuan bit.
 */
export function formatEntropi(nilai) {
  const num = Number(nilai) || 0;
  return `${num.toFixed(1)} bit`;
}

/**
 * Memformat waktu jam lokal singkat (HH:MM:SS) untuk entri riwayat sesi.
 */
export function formatJamSekarang(date = new Date()) {
  return date.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
}
