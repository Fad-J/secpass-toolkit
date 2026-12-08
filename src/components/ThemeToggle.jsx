import React from 'react';

/**
 * Pengalih tema terang/gelap bergaya teks "Terang / Gelap".
 * Preferensi hanya disimpan di state memori komponen induk.
 */
export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={onToggle}
      aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
      aria-pressed={isDark}
    >
      <span className={!isDark ? 'is-active-mode' : ''}>Terang</span>
      <span aria-hidden="true">/</span>
      <span className={isDark ? 'is-active-mode' : ''}>Gelap</span>
    </button>
  );
}
