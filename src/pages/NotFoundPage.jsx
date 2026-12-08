import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Halaman 404 ketika rute tidak ditemukan.
 */
export default function NotFoundPage() {
  return (
    <section aria-labelledby="not-found-title" className="doc-body">
      <div className="page-header">
        <span className="kicker-label mono" style={{ marginBottom: '0.35rem' }}>
          HTTP 404
        </span>
        <h1 id="not-found-title" className="page-title">
          404 - Halaman Tidak Ditemukan
        </h1>
        <p className="page-subtitle">
          Halaman yang Anda cari tidak tersedia atau alamat tautan salah.
        </p>
      </div>

      <Link to="/" className="btn btn-primary">
        Kembali ke Beranda
      </Link>
    </section>
  );
}
