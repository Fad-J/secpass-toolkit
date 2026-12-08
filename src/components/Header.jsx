import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

const NAV_ITEMS = [
  { to: '/', label: 'Analisis', end: true },
  { to: '/password', label: 'Password' },
  { to: '/passphrase', label: 'Passphrase' },
  { to: '/tips', label: 'Tips' },
  { to: '/tentang', label: 'Tentang' }
];

/**
 * Header aplikasi dengan wordmark mono di kiri, navigasi teks bergaris bawah, dan toggle tema.
 */
export default function Header({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleCloseMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand-link" onClick={handleCloseMenu}>
          SecPass Toolkit
        </Link>

        <nav
          id="primary-navigation"
          aria-label="Navigasi utama"
          className={`main-nav ${menuOpen ? 'is-open' : ''}`}
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={handleCloseMenu}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? 'Tutup' : 'Menu'}
          </button>
        </div>
      </div>
    </header>
  );
}
