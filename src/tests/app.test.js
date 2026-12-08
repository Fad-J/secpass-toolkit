import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import App from '../App';
import { APP_META } from '../data/meta';

describe('Aplikasi & Rute SecPass Toolkit', () => {
  let container;
  let root;

  beforeEach(() => {
    globalThis.IS_REACT_ACT_ENVIRONMENT = true;
    container = document.createElement('div');
    document.body.appendChild(container);
    window.location.hash = '#/';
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
  });

  it('memiliki metadata resmi proyek dan versi v1.0.0', () => {
    expect(APP_META.name).toBe('SecPass Toolkit');
    expect(APP_META.version).toBe('v1.0.0');
    expect(APP_META.author).toBe('Fadwa Adly Difarry');
  });

  it('menampilkan halaman 404 pada rute yang tidak dikenal dan mendukung toggle tema', async () => {
    window.location.hash = '#/rute-tidak-ada';

    await act(async () => {
      root = createRoot(container);
      root.render(React.createElement(App));
    });

    expect(container.textContent).toContain('404 - Halaman Tidak Ditemukan');
    expect(container.textContent).toContain('Kembali ke Beranda');

    const themeBtn = container.querySelector('.theme-toggle');
    expect(themeBtn).not.toBeNull();
    const initialTheme = document.documentElement.getAttribute('data-theme');

    await act(async () => {
      themeBtn.click();
    });

    const updatedTheme = document.documentElement.getAttribute('data-theme');
    expect(updatedTheme).not.toBe(initialTheme);
  });
});
