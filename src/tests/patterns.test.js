import { describe, it, expect } from 'vitest';
import { deteksiPola } from '../utils/patterns';
import { COMMON_PASSWORDS } from '../data/commonPasswords';

describe('Deteksi Pola Kelemahan (patterns.js)', () => {
  it('memiliki daftar 200 kata sandi populer global dan Indonesia', () => {
    expect(COMMON_PASSWORDS.length).toBeGreaterThanOrEqual(200);
    expect(COMMON_PASSWORDS).toContain('indonesia');
    expect(COMMON_PASSWORDS).toContain('bismillah');
    expect(COMMON_PASSWORDS).toContain('qwerty');
  });

  it('mendeteksi password umum persis (positif & negatif)', () => {
    const positif = deteksiPola('BiSmIlLaH');
    expect(positif.some((t) => t.id === 'password-umum' && t.tingkat === 'kritis')).toBe(true);

    const negatif = deteksiPola('k9!mP#2xQ7@vL4$n');
    expect(negatif.some((t) => t.id === 'password-umum')).toBe(false);
  });

  it('mendeteksi substring kata umum minimal 4 huruf (positif & negatif)', () => {
    const positif = deteksiPola('Zx9!indonesia#7Q');
    expect(positif.some((t) => t.id === 'kata-umum' && t.tingkat === 'peringatan')).toBe(true);

    const negatif = deteksiPola('k9!mP#2xQ7@vL4$n');
    expect(negatif.some((t) => t.id === 'kata-umum')).toBe(false);
  });

  it('mendeteksi urutan berurutan naik dan turun (positif & negatif)', () => {
    const naik = deteksiPola('Kx!abc9#Mp2@');
    const turun = deteksiPola('Kx!987#Mp2@Lz');
    const negatif = deteksiPola('Kx!a9c#Mp2@Lz');

    expect(naik.some((t) => t.id === 'urutan-berurutan')).toBe(true);
    expect(turun.some((t) => t.id === 'urutan-berurutan')).toBe(true);
    expect(negatif.some((t) => t.id === 'urutan-berurutan')).toBe(false);
  });

  it('mendeteksi keyboard walk maju dan mundur (positif & negatif)', () => {
    const maju = deteksiPola('Kx9!qwerty#Mp');
    const mundur = deteksiPola('Kx9!ytrewq#Mp');
    const diagonal = deteksiPola('Kx9!1qaz#Mp2@');
    const negatif = deteksiPola('Kx9!mP2#vL7@');

    expect(maju.some((t) => t.id === 'keyboard-walk')).toBe(true);
    expect(mundur.some((t) => t.id === 'keyboard-walk')).toBe(true);
    expect(diagonal.some((t) => t.id === 'keyboard-walk')).toBe(true);
    expect(negatif.some((t) => t.id === 'keyboard-walk')).toBe(false);
  });

  it('mendeteksi pengulangan karakter dan pola berulang (positif & negatif)', () => {
    const berturut = deteksiPola('Kx9!aaa#Mp2@');
    const blokBerulang = deteksiPola('Kx9!1212#Mp2@');
    const negatif = deteksiPola('Kx9!mP2#vL7@');

    expect(berturut.some((t) => t.id === 'pengulangan')).toBe(true);
    expect(blokBerulang.some((t) => t.id === 'pengulangan')).toBe(true);
    expect(negatif.some((t) => t.id === 'pengulangan')).toBe(false);
  });

  it('mendeteksi pola tahun dan tanggal (positif & negatif)', () => {
    const tahun = deteksiPola('Kx!mP2024@vL');
    const tanggal = deteksiPola('Kx!mP17081945@');
    const negatif = deteksiPola('Kx!mP8392@vL94');

    expect(tahun.some((t) => t.id === 'tahun-tanggal')).toBe(true);
    expect(tanggal.some((t) => t.id === 'tahun-tanggal')).toBe(true);
    expect(negatif.some((t) => t.id === 'tahun-tanggal')).toBe(false);
  });

  it('mendeteksi leetspeak dari kata umum (positif & negatif)', () => {
    const leet = deteksiPola('p@ssw0rd');
    const leetIndo = deteksiPola('b1sm1ll@h');
    const negatif = deteksiPola('k9@mP0#xQ7$vL');

    expect(leet.some((t) => t.id === 'leetspeak' && t.tingkat === 'kritis')).toBe(true);
    expect(leetIndo.some((t) => t.id === 'leetspeak' && t.tingkat === 'kritis')).toBe(true);
    expect(negatif.some((t) => t.id === 'leetspeak')).toBe(false);
  });

  it('mendeteksi satu jenis karakter dan pola klasik Password1!', () => {
    const satuJenis = deteksiPola('mkvpqrzxbtwn');
    const klasik = deteksiPola('Kambing9!');
    const acak = deteksiPola('k9Am!b2In#gQ');

    expect(satuJenis.some((t) => t.id === 'satu-jenis-karakter')).toBe(true);
    expect(klasik.some((t) => t.id === 'pola-klasik')).toBe(true);
    expect(acak.some((t) => t.id === 'satu-jenis-karakter' || t.id === 'pola-klasik')).toBe(false);
  });

  it('mendeteksi panjang terlalu pendek (<8 kritis, 8-11 peringatan, >=12 aman) dan mengurutkan tingkat', () => {
    const sangatPendek = deteksiPola('Kx9!mP');
    const kurangPanjang = deteksiPola('Kx9!mP2@vL');
    const cukupPanjang = deteksiPola('k9!mP#2xQ7@vL4$n');

    expect(sangatPendek.some((t) => t.id === 'terlalu-pendek' && t.tingkat === 'kritis')).toBe(true);
    expect(kurangPanjang.some((t) => t.id === 'panjang-kurang' && t.tingkat === 'peringatan')).toBe(true);
    expect(cukupPanjang.some((t) => t.id === 'terlalu-pendek' || t.id === 'panjang-kurang')).toBe(false);

    // Pastikan temuan selalu terurut: kritis -> peringatan -> info
    const campuran = deteksiPola('Abc123!');
    const bobot = { kritis: 0, peringatan: 1, info: 2 };
    for (let i = 1; i < campuran.length; i += 1) {
      expect(bobot[campuran[i].tingkat]).toBeGreaterThanOrEqual(bobot[campuran[i - 1].tingkat]);
    }
  });
});
