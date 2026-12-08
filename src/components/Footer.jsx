import React from 'react';
import { APP_META } from '../data/meta';

/**
 * Footer minimalis satu baris.
 */
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>
          &copy; {APP_META.year} {APP_META.author} - UHAMKA
        </span>
        <span className="footer-meta">
          100% lokal di browser · Tanpa jaringan · Tanpa penyimpanan
        </span>
      </div>
    </footer>
  );
}
