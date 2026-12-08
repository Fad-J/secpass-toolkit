import React from 'react';
import { formatEntropi } from '../utils/format';

/**
 * Tabel riwayat sesi ringkas di memori (maksimal 10 entri, kata sandi tersamar).
 */
export default function HistoryPanel({ history, onClear }) {
  return (
    <section className="ledger-section" aria-labelledby="history-heading">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.5rem',
          marginBottom: '0.65rem'
        }}
      >
        <h2 id="history-heading" className="section-heading" style={{ margin: 0 }}>
          Riwayat Sesi Memori ({history.length}/10)
        </h2>
        {history.length > 0 && (
          <button type="button" className="btn-text btn-danger-text" onClick={onClear}>
            Hapus Semua
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
          Belum ada ringkasan disimpan. Gunakan tombol &ldquo;Simpan ke Riwayat Sesi&rdquo; untuk
          membandingkan kandidat kata sandi selama tab ini terbuka.
        </p>
      ) : (
        <div className="table-wrap">
          <table className="ledger-table">
            <thead>
              <tr>
                <th scope="col">Kata Sandi Tersamar</th>
                <th scope="col">Panjang</th>
                <th scope="col">Skor</th>
                <th scope="col">Entropi Efektif</th>
                <th scope="col">Waktu</th>
              </tr>
            </thead>
            <tbody>
              {history.map((item) => (
                <tr key={item.id}>
                  <td className="mono history-masked">{item.masked}</td>
                  <td className="mono">{item.panjang} kar</td>
                  <td className="mono">
                    {item.skorNilai}/4 ({item.skorLabel})
                  </td>
                  <td className="mono">{formatEntropi(item.entropiEfektif)}</td>
                  <td className="mono">{item.waktu}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
