import { describe, it, expect, vi } from 'vitest';
import { WORDLIST } from '../data/wordlist';
import { generatePassword, SYMBOLS } from '../utils/generator';
import { generatePassphrase } from '../utils/passphrase';
import { hitungEntropi } from '../utils/entropy';
import { deteksiPola } from '../utils/patterns';

describe('Generator Password & Passphrase (generator.js & passphrase.js)', () => {
  it('menghasilkan password dengan panjang tepat dan memenuhi semua kategori aktif', () => {
    for (const panjang of [8, 16, 32, 64]) {
      const hasil = generatePassword({
        panjang,
        hurufBesar: true,
        hurufKecil: true,
        angka: true,
        simbol: true
      });
      expect(hasil.password).toHaveLength(panjang);
      expect(/[A-Z]/.test(hasil.password)).toBe(true);
      expect(/[a-z]/.test(hasil.password)).toBe(true);
      expect(/[0-9]/.test(hasil.password)).toBe(true);
      expect(hasil.password.split('').some((ch) => SYMBOLS.includes(ch))).toBe(true);
      expect(hasil.poolUkuran).toBe(62 + SYMBOLS.length);

      const temuan = deteksiPola(hasil.password);
      const analisis = hitungEntropi(hasil.password, temuan);
      expect(analisis.pool).toBe(hasil.poolUkuran);
      expect(analisis.entropiEfektif).toBeLessThanOrEqual(analisis.entropiDasar);
    }
  });

  it('mengecualikan karakter mirip (O0Il1|) saat opsi kecualikanMirip aktif', () => {
    for (let i = 0; i < 15; i += 1) {
      const hasil = generatePassword({
        panjang: 32,
        hurufBesar: true,
        hurufKecil: true,
        angka: true,
        simbol: true,
        kecualikanMirip: true
      });
      expect(/[O0Il1|]/.test(hasil.password)).toBe(false);
    }
  });

  it('melempar galat jika tidak ada kategori karakter yang dipilih', () => {
    expect(() =>
      generatePassword({
        panjang: 12,
        hurufBesar: false,
        hurufKecil: false,
        angka: false,
        simbol: false
      })
    ).toThrow();
  });

  it('memiliki wordlist minimal 512 kata unik huruf kecil 4-8 karakter', () => {
    expect(WORDLIST.length).toBeGreaterThanOrEqual(512);
    expect(new Set(WORDLIST).size).toBe(WORDLIST.length);
    for (const kata of WORDLIST) {
      expect(kata).toMatch(/^[a-z]{4,8}$/);
    }
  });

  it('menghasilkan passphrase sesuai jumlah kata, pemisah, kapitalisasi, dan angka tambahan', () => {
    const denganHubung = generatePassphrase({ jumlahKata: 6, pemisah: '-', kapitalisasi: true });
    const potongan = denganHubung.passphrase.split('-');
    expect(potongan).toHaveLength(6);
    for (const kata of potongan) {
      expect(kata[0]).toBe(kata[0].toUpperCase());
    }

    const tanpaPemisah = generatePassphrase({ jumlahKata: 4, pemisah: '', kapitalisasi: false });
    expect(tanpaPemisah.kata).toHaveLength(4);
    expect(tanpaPemisah.passphrase).toBe(tanpaPemisah.kata.join(''));

    const denganAngka = generatePassphrase({ jumlahKata: 5, pemisah: '_', tambahAngka: true });
    const bagianAngka = denganAngka.passphrase.split('_');
    expect(bagianAngka).toHaveLength(6);
    expect(bagianAngka[5]).toMatch(/^\d{2}$/);
    expect(denganAngka.entropi).toBeGreaterThan(denganHubung.entropi - 10);
  });

  it('tidak pernah memanggil Math.random saat membuat password atau passphrase', () => {
    const spyMathRandom = vi.spyOn(Math, 'random');
    generatePassword({ panjang: 24 });
    generatePassphrase({ jumlahKata: 5, tambahAngka: true });
    expect(spyMathRandom).not.toHaveBeenCalled();
    spyMathRandom.mockRestore();
  });
});
