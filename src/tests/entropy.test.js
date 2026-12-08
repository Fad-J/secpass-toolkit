import { describe, it, expect } from 'vitest';
import { analisisKomposisi, hitungEntropi, hitungPool, SYMBOLS } from '../utils/entropy';
import { SYMBOLS as GENERATOR_SYMBOLS } from '../utils/generator';

describe('Mesin Entropi (entropy.js)', () => {
  it('menggunakan konstanta SYMBOLS yang sama antara entropy.js dan generator.js', () => {
    expect(SYMBOLS).toBe(GENERATOR_SYMBOLS);
    expect(new Set(SYMBOLS).size).toBe(SYMBOLS.length);
  });

  it('menghitung pool karakter dengan tepat untuk tiap kategori', () => {
    expect(hitungPool('').pool).toBe(0);
    expect(hitungPool('abcdef').pool).toBe(26);
    expect(hitungPool('abcDEF').pool).toBe(52);
    expect(hitungPool('abcDEF12').pool).toBe(62);
    expect(hitungPool('abcDEF12!@').pool).toBe(62 + SYMBOLS.length);
    expect(hitungPool('abcDEF12!@é').pool).toBe(62 + SYMBOLS.length + 20);
  });

  it('menganalisis komposisi kategori karakter secara akurat', () => {
    const komp = analisisKomposisi('Aa1!ö');
    expect(komp.hurufKecil).toBe(true);
    expect(komp.hurufBesar).toBe(true);
    expect(komp.angka).toBe(true);
    expect(komp.simbol).toBe(true);
    expect(komp.karakterLain).toBe(true);
  });

  it('menghitung entropi dasar = panjang * log2(pool) dan mengurangi penalti tanpa di bawah 0', () => {
    const temuan = [{ id: 'uji', tingkat: 'peringatan', penalti: 15 }];
    const poolGabungan = 62 + SYMBOLS.length;
    const hasil = hitungEntropi('Ab1!xy9z', temuan);
    const dasarEkspektasi = Number((8 * Math.log2(poolGabungan)).toFixed(2));
    expect(hasil.entropiDasar).toBe(dasarEkspektasi);
    expect(hasil.entropiEfektif).toBe(Number((dasarEkspektasi - 15).toFixed(2)));

    const penaltiBesar = [{ id: 'besar', tingkat: 'kritis', penalti: 999 }];
    const nol = hitungEntropi('abc', penaltiBesar);
    expect(nol.entropiEfektif).toBe(0);
  });

  it('membatasi entropi efektif maksimal 10 bit bila ada batasEntropi dan tidak pernah melebihi entropi dasar', () => {
    const temuan = [{ id: 'password-umum', tingkat: 'kritis', penalti: 10, batasEntropi: 10 }];
    const hasil = hitungEntropi('indonesia', temuan);
    expect(hasil.entropiEfektif).toBeLessThanOrEqual(10);
    expect(hasil.entropiEfektif).toBeLessThanOrEqual(hasil.entropiDasar);

    // Uji defensif jika ada temuan penalti negatif atau nol atau batasEntropi besar pada input pendek
    const temuanNegatif = [{ id: 'negatif', tingkat: 'info', penalti: -50, batasEntropi: 100 }];
    const pendek = hitungEntropi('a', temuanNegatif);
    expect(pendek.entropiEfektif).toBeLessThanOrEqual(pendek.entropiDasar);
    expect(pendek.entropiEfektif).toBe(pendek.entropiDasar);
  });
});
