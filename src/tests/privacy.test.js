import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import App from '../App';
import { samarkanPassword } from '../utils/format';

describe('Privasi & Isolasi Penyimpanan', () => {
  let container;
  let root;

  beforeEach(() => {
    globalThis.IS_REACT_ACT_ENVIRONMENT = true;
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    if (root) {
      act(() => {
        root.unmount();
      });
    }
    if (container && container.parentNode) {
      container.parentNode.removeChild(container);
    }
    vi.restoreAllMocks();
  });

  it('menyamarkan password asli sebelum masuk ke ringkasan riwayat sesi', () => {
    expect(samarkanPassword('Abcdefgh9!')).toBe('Ab••••••9!');
    expect(samarkanPassword('Abc9!')).toBe('A•••!');
    expect(samarkanPassword('ab')).toBe('••');
  });

  it('tidak pernah memanggil localStorage atau sessionStorage saat render dan interaksi', async () => {
    const setLocalSpy = vi.spyOn(Storage.prototype, 'setItem');
    const getLocalSpy = vi.spyOn(Storage.prototype, 'getItem');
    const removeLocalSpy = vi.spyOn(Storage.prototype, 'removeItem');
    const clearLocalSpy = vi.spyOn(Storage.prototype, 'clear');

    await act(async () => {
      root = createRoot(container);
      root.render(React.createElement(App));
    });

    const input = container.querySelector('#password-input');
    expect(input).not.toBeNull();

    await act(async () => {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      setter.call(input, 'RahasiaKuat2026!');
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });

    // Klik simpan ke riwayat sesi
    const tombolSimpan = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent.includes('Simpan ke Riwayat Sesi')
    );
    expect(tombolSimpan).toBeDefined();

    await act(async () => {
      tombolSimpan.click();
    });

    // Pastikan password tersamar tampil di DOM riwayat, bukan teks asli
    const riwayatMasked = container.querySelector('.history-masked');
    expect(riwayatMasked).not.toBeNull();
    expect(riwayatMasked.textContent).not.toContain('RahasiaKuat2026!');
    expect(riwayatMasked.textContent).toContain('•');

    // Pastikan tidak ada akses penyimpanan browser sama sekali
    expect(setLocalSpy).not.toHaveBeenCalled();
    expect(getLocalSpy).not.toHaveBeenCalled();
    expect(removeLocalSpy).not.toHaveBeenCalled();
    expect(clearLocalSpy).not.toHaveBeenCalled();
  });
});
