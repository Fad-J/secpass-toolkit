import { describe, it, expect } from 'vitest';
import {
  estimasiSemuaSkenario,
  formatDurasiDariLog10,
  hitungWaktuRetas
} from '../utils/crackTime';
import { hitungSkor } from '../utils/scoring';

describe('Estimasi Waktu Retas & Skoring (crackTime.js & scoring.js)', () => {
  it('memformat durasi waktu dari detik hingga miliaran tahun tanpa overflow', () => {
    expect(formatDurasiDariLog10(-2)).toBe('kurang dari 1 detik');
    expect(formatDurasiDariLog10(Math.log10(180))).toBe('3 menit');
    expect(formatDurasiDariLog10(Math.log10(12 * 86400))).toBe('12 hari');
    expect(formatDurasiDariLog10(Math.log10(4 * 31536000))).toBe('4 tahun');
    expect(formatDurasiDariLog10(Math.log10(50000 * 31536000))).toBe('ribuan tahun');
    expect(formatDurasiDariLog10(Math.log10(5000000 * 31536000))).toBe('jutaan tahun');
    expect(formatDurasiDariLog10(50)).toBe('lebih dari miliaran tahun');
  });

  it('menghitung estimasi untuk 3 skenario serangan termasuk entropi ekstrem', () => {
    expect(hitungWaktuRetas(0, 100)).toBe('kurang dari 1 detik');

    const lemah = estimasiSemuaSkenario(10);
    expect(lemah).toHaveLength(3);
    expect(lemah[2].estimasi).toBe('kurang dari 1 detik');

    const kuat = estimasiSemuaSkenario(128);
    expect(kuat[0].estimasi).toBe('lebih dari miliaran tahun');
    expect(kuat[2].estimasi).toBe('lebih dari miliaran tahun');
  });

  it('menghitung batas skor 0-4 dengan benar sesuai ambang entropi', () => {
    expect(hitungSkor(27.9, []).skor).toBe(0);
    expect(hitungSkor(28, []).skor).toBe(1);
    expect(hitungSkor(35.9, []).skor).toBe(1);
    expect(hitungSkor(36, []).skor).toBe(2);
    expect(hitungSkor(59.9, []).skor).toBe(2);
    expect(hitungSkor(60, []).skor).toBe(3);
    expect(hitungSkor(79.9, []).skor).toBe(3);
    expect(hitungSkor(80, []).skor).toBe(4);
  });

  it('membatasi skor maksimal 1 apabila terdapat temuan kritis', () => {
    const temuanKritis = [{ id: 'leetspeak', tingkat: 'kritis', penalti: 25 }];
    const hasil = hitungSkor(95, temuanKritis);
    expect(hasil.skor).toBe(1);
    expect(hasil.label).toBe('Lemah');
  });
});
