import { SYMBOLS } from './entropy';

const SET_HURUF_BESAR = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const SET_HURUF_KECIL = 'abcdefghijklmnopqrstuvwxyz';
const SET_ANGKA = '0123456789';
const KARAKTER_MIRIP = new Set(['O', '0', 'I', 'l', '1', '|']);

export { SYMBOLS };

/**
 * Mengembalikan bilangan bulat acak seragam dalam rentang [0, maxExclusive)
 * menggunakan crypto.getRandomValues dengan rejection sampling (bebas modulo bias).
 */
export function acakIntegerAman(maxExclusive) {
  if (!Number.isInteger(maxExclusive) || maxExclusive <= 0) {
    throw new Error('Batas acak harus berupa bilangan bulat positif.');
  }
  if (maxExclusive === 1) {
    return 0;
  }

  const cryptoObj = globalThis.crypto;
  if (!cryptoObj || typeof cryptoObj.getRandomValues !== 'function') {
    throw new Error('Web Crypto API (crypto.getRandomValues) tidak tersedia di lingkungan ini.');
  }

  const maxUint32 = 0x100000000; // 2^32
  const batasPenolakan = maxUint32 - (maxUint32 % maxExclusive);
  const buffer = new Uint32Array(1);

  while (true) {
    cryptoObj.getRandomValues(buffer);
    const nilai = buffer[0];
    if (nilai < batasPenolakan) {
      return nilai % maxExclusive;
    }
  }
}

/**
 * Mengacak isi array secara in-place menggunakan Fisher-Yates dengan sumber acak kriptografis.
 */
function shuffleAman(arr) {
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = acakIntegerAman(i + 1);
    const temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
  }
  return arr;
}

function saringKarakterMirip(charset, kecualikanMirip) {
  if (!kecualikanMirip) return charset;
  return charset
    .split('')
    .filter((ch) => !KARAKTER_MIRIP.has(ch))
    .join('');
}

/**
 * Menghasilkan kata sandi acak yang aman dengan jaminan minimal 1 karakter
 * dari setiap kategori yang diaktifkan.
 */
export function generatePassword(opsi = {}) {
  const {
    panjang = 16,
    hurufBesar = true,
    hurufKecil = true,
    angka = true,
    simbol = true,
    kecualikanMirip = false
  } = opsi;

  const panjangValid = Math.min(64, Math.max(8, Number(panjang) || 16));

  const kategoriAktif = [];
  if (hurufBesar) kategoriAktif.push(saringKarakterMirip(SET_HURUF_BESAR, kecualikanMirip));
  if (hurufKecil) kategoriAktif.push(saringKarakterMirip(SET_HURUF_KECIL, kecualikanMirip));
  if (angka) kategoriAktif.push(saringKarakterMirip(SET_ANGKA, kecualikanMirip));
  if (simbol) kategoriAktif.push(saringKarakterMirip(SYMBOLS, kecualikanMirip));

  const kategoriValid = kategoriAktif.filter((set) => set.length > 0);
  if (kategoriValid.length === 0) {
    throw new Error('Pilih minimal satu kategori karakter untuk membuat kata sandi.');
  }

  const poolGabungan = kategoriValid.join('');
  const hasilKarakter = [];

  // Wajib minimal 1 karakter dari masing-masing kategori aktif
  for (const set of kategoriValid) {
    hasilKarakter.push(set[acakIntegerAman(set.length)]);
  }

  // Lengkapi sisa panjang dari pool gabungan
  while (hasilKarakter.length < panjangValid) {
    hasilKarakter.push(poolGabungan[acakIntegerAman(poolGabungan.length)]);
  }

  shuffleAman(hasilKarakter);
  const password = hasilKarakter.join('');
  const entropi = Number((panjangValid * Math.log2(poolGabungan.length)).toFixed(2));

  return {
    password,
    panjang: panjangValid,
    poolUkuran: poolGabungan.length,
    entropi
  };
}
