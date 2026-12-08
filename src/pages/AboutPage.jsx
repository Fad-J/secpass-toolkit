import React from 'react';
import { APP_META } from '../data/meta';

/**
 * Halaman informasi bergaya dokumen teknis dengan tabel metadata.
 */
export default function AboutPage() {
  return (
    <section aria-labelledby="about-title" className="doc-body">
      <div className="page-header">
        <h1 id="about-title" className="page-title">
          Tentang {APP_META.name}
        </h1>
        <p className="page-subtitle">{APP_META.fullTitle}</p>
      </div>

      <div className="doc-section">
        <h2 className="doc-h2">Deskripsi Aplikasi</h2>
        <p className="doc-p">
          <strong>{APP_META.name}</strong> adalah aplikasi web statis berbasis browser untuk
          menganalisis kekuatan kata sandi, memperkirakan waktu serangan brute-force, serta membuat
          kata sandi dan passphrase yang kuat secara acak. Seluruh proses berlangsung sepenuhnya di
          perangkat pengguna tanpa komunikasi ke server eksternal.
        </p>

        <h3 style={{ margin: '1rem 0 0.45rem', fontSize: '0.96rem' }}>Fitur Utama</h3>
        <ul
          style={{
            margin: 0,
            paddingLeft: '1.2rem',
            color: 'var(--text-secondary)',
            fontSize: '0.93rem'
          }}
        >
          <li>Analisis entropi dasar dan entropi efektif berdasarkan penalti pola.</li>
          <li>
            Deteksi 9 kategori pola lemah: 200 kata sandi populer global &amp; Indonesia, substring
            kata umum, urutan berurutan, keyboard walk, pengulangan, tahun/tanggal, leetspeak,
            keragaman rendah, dan panjang terlalu pendek.
          </li>
          <li>Estimasi waktu retas untuk 3 skenario (online throttled, bcrypt, dan MD5/SHA1 GPU).</li>
          <li>
            Generator kata sandi acak dan generator passphrase memakai{' '}
            <code className="mono">crypto.getRandomValues</code> dengan rejection sampling bebas bias
            modulo.
          </li>
          <li>Riwayat sesi sementara di memori dengan penyamaran kata sandi otomatis.</li>
        </ul>
      </div>

      <div className="doc-section">
        <h2 className="doc-h2">Cara Kerja Singkat</h2>
        <p className="doc-p">
          Mesin analisis terlebih dahulu menghitung ukuran himpunan karakter (pool) dari kategori
          yang muncul (huruf kecil, huruf besar, angka, simbol, dan karakter lainnya) untuk
          mendapatkan entropi dasar menggunakan rumus{' '}
          <code className="mono">panjang × log2(pool)</code>. Selanjutnya, pemindai pola memeriksa
          kelemahan struktural dan mengurangi entropi sesuai bobot penalti. Nilai entropi efektif
          tersebut dipakai untuk menghitung skor (0–4) dan perkiraan durasi serangan rata-rata.
        </p>

        <h2 className="doc-h2" style={{ marginTop: '1.15rem' }}>
          Batasan
        </h2>
        <p className="doc-p">
          Hasil analisis dan estimasi waktu retas bersifat edukatif dan merupakan pendekatan kasar.
          Aplikasi tidak mengetahui konteks pribadi pengguna (seperti nama keluarga atau nomor induk)
          dan tidak melakukan pengecekan ke database kebocoran daring demi menjaga isolasi jaringan
          penuh.
        </p>

        <h2 className="doc-h2" style={{ marginTop: '1.15rem' }}>
          Pernyataan Privasi
        </h2>
        <p className="doc-p">
          Tidak ada pengiriman data jaringan, tidak ada analitik, dan tidak ada penyimpanan ke{' '}
          <code className="mono">localStorage</code>, <code className="mono">sessionStorage</code>,{' '}
          <code className="mono">IndexedDB</code>, maupun cookie. Seluruh masukan dan riwayat sesi
          hanya tinggal di memori tab browser dan terhapus otomatis ketika halaman dimuat ulang atau
          ditutup.
        </p>
      </div>

      <div className="doc-section">
        <h2 className="doc-h2">Metadata Rilis &amp; Pengembang</h2>
        <div className="table-wrap">
          <table className="ledger-table">
            <tbody>
              <tr>
                <th scope="row" style={{ width: '180px' }}>
                  Pembuat
                </th>
                <td>{APP_META.author}</td>
              </tr>
              <tr>
                <th scope="row">Institusi</th>
                <td>{APP_META.affiliation}</td>
              </tr>
              <tr>
                <th scope="row">Versi</th>
                <td className="mono">{APP_META.version}</td>
              </tr>
              <tr>
                <th scope="row">Tanggal Rilis</th>
                <td className="mono">{APP_META.releaseDate}</td>
              </tr>
              <tr>
                <th scope="row">Lisensi</th>
                <td>MIT License</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
