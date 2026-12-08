import { WORDLIST } from '../data/wordlist';
import { acakIntegerAman } from './generator';

export const PEMISAH_TERSEDIA = [
  { nilai: '-', label: 'Tanda hubung (-)' },
  { nilai: '.', label: 'Titik (.)' },
  { nilai: '_', label: 'Garis bawah (_)' },
  { nilai: ' ', label: 'Spasi ( )' },
  { nilai: '', label: 'Tanpa pemisah' }
];

/**
 * Menghasilkan passphrase acak dari daftar kata menggunakan crypto.getRandomValues.
 */
export function generatePassphrase(opsi = {}) {
  const {
    jumlahKata = 5,
    pemisah = '-',
    kapitalisasi = false,
    tambahAngka = false
  } = opsi;

  const jumlahValid = Math.min(8, Math.max(3, Number(jumlahKata) || 5));
  const pemisahValid = ['-', '.', '_', ' ', ''].includes(pemisah) ? pemisah : '-';
  const ukuranWordlist = WORDLIST.length;

  const kataTerpilih = [];
  for (let i = 0; i < jumlahValid; i += 1) {
    const indeks = acakIntegerAman(ukuranWordlist);
    let kata = WORDLIST[indeks];
    if (kapitalisasi) {
      kata = kata.charAt(0).toUpperCase() + kata.slice(1);
    }
    kataTerpilih.push(kata);
  }

  let passphrase = kataTerpilih.join(pemisahValid);
  let entropi = jumlahValid * Math.log2(ukuranWordlist);
  let angkaTambahan = null;

  if (tambahAngka) {
    // Angka acak 2 digit (00-99) menambah log2(100) ≈ 6,64 bit entropi
    const nilaiAngka = acakIntegerAman(100);
    angkaTambahan = String(nilaiAngka).padStart(2, '0');
    passphrase = `${passphrase}${pemisahValid}${angkaTambahan}`;
    entropi += Math.log2(100);
  }

  return {
    passphrase,
    kata: kataTerpilih,
    jumlahKata: jumlahValid,
    angkaTambahan,
    ukuranWordlist,
    entropi: Number(entropi.toFixed(2))
  };
}
