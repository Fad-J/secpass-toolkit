import React from 'react';

const LABEL_TINGKAT = {
  kritis: 'KRITIS',
  peringatan: 'PERINGATAN',
  info: 'INFO'
};

/**
 * Daftar temuan kelemahan bergaya ledger dengan penanda teks tingkat berwarna (tanpa ikon).
 */
export default function FindingsList({ temuan, hasInput = true }) {
  if (!hasInput) {
    return null;
  }

  return (
    <div className="ledger-section">
      <h2 className="section-heading">Temuan Pola &amp; Kelemahan ({temuan.length})</h2>
      {temuan.length === 0 ? (
        <ul className="findings-ledger">
          <li className="finding-row">
            <span className="finding-tag sev-info">BERSIH</span>
            <div>
              <p className="finding-title">Tidak ditemukan pola kelemahan umum</p>
              <p className="finding-desc">
                Kata sandi tidak cocok dengan daftar populer, urutan berurutan, keyboard walk,
                pengulangan, maupun pola tahun atau tanggal.
              </p>
            </div>
          </li>
        </ul>
      ) : (
        <ul className="findings-ledger">
          {temuan.map((item) => (
            <li key={item.id} className="finding-row">
              <span className={`finding-tag sev-${item.tingkat}`}>
                {LABEL_TINGKAT[item.tingkat] || item.tingkat.toUpperCase()}
              </span>
              <div>
                <p className="finding-title">{item.judul}</p>
                <p className="finding-desc">{item.penjelasan}</p>
                <p className="finding-advice">Saran: {item.saran}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
