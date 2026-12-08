/**
 * Set simbol standar yang digunakan bersama oleh mesin entropi dan generator kata sandi.
 */
export const SYMBOLS = '!@#$%^&*()-_=+[]{};\':",.<>?/\\|`~';
const SYMBOL_SET = new Set(SYMBOLS.split(''));

/**
 * Menganalisis komposisi kategori karakter dalam kata sandi.
 */
export function analisisKomposisi(password) {
  if (!password) {
    return {
      hurufKecil: false,
      hurufBesar: false,
      angka: false,
      simbol: false,
      karakterLain: false
    };
  }

  let hurufKecil = false;
  let hurufBesar = false;
  let angka = false;
  let simbol = false;
  let karakterLain = false;

  for (const ch of password) {
    if (ch >= 'a' && ch <= 'z') {
      hurufKecil = true;
    } else if (ch >= 'A' && ch <= 'Z') {
      hurufBesar = true;
    } else if (ch >= '0' && ch <= '9') {
      angka = true;
    } else if (SYMBOL_SET.has(ch)) {
      simbol = true;
    } else {
      karakterLain = true;
    }
  }

  return {
    hurufKecil,
    hurufBesar,
    angka,
    simbol,
    karakterLain
  };
}

/**
 * Menghitung ukuran pool karakter berdasarkan kategori yang ditemukan.
 */
export function hitungPool(password) {
  const komposisi = analisisKomposisi(password);
  let pool = 0;

  if (komposisi.hurufKecil) pool += 26;
  if (komposisi.hurufBesar) pool += 26;
  if (komposisi.angka) pool += 10;
  if (komposisi.simbol) pool += SYMBOLS.length;
  if (komposisi.karakterLain) pool += 20;

  return { pool, komposisi };
}

/**
 * Menghitung entropi dasar dan entropi efektif setelah dikurangi penalti pola.
 * Entropi efektif selalu berada dalam rentang [0, entropiDasar].
 */
export function hitungEntropi(password, temuan = []) {
  if (!password || password.length === 0) {
    return {
      entropiDasar: 0,
      entropiEfektif: 0,
      pool: 0,
      komposisi: analisisKomposisi('')
    };
  }

  const { pool, komposisi } = hitungPool(password);
  const entropiDasarRaw = pool > 0 ? password.length * Math.log2(pool) : 0;

  const totalPenalti = temuan.reduce((total, item) => total + Math.max(0, item.penalti || 0), 0);
  let entropiEfektifRaw = Math.max(0, entropiDasarRaw - totalPenalti);

  // Terapkan batas maksimum entropi jika ada temuan dengan batasEntropi (mis. password umum maks 10 bit)
  for (const item of temuan) {
    if (typeof item.batasEntropi === 'number') {
      entropiEfektifRaw = Math.min(entropiEfektifRaw, Math.max(0, item.batasEntropi));
    }
  }

  // Pastikan entropi efektif tidak pernah melebihi entropi dasar
  entropiEfektifRaw = Math.min(entropiDasarRaw, entropiEfektifRaw);

  const entropiDasar = Number(entropiDasarRaw.toFixed(2));
  const entropiEfektif = Math.min(entropiDasar, Number(entropiEfektifRaw.toFixed(2)));

  return {
    entropiDasar,
    entropiEfektif,
    pool,
    komposisi
  };
}
