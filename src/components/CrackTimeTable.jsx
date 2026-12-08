import React from 'react';
import { DISCLAIMER_ESTIMASI } from '../utils/crackTime';

/**
 * Tabel estimasi waktu retas bergaya ledger untuk 3 skenario serangan.
 */
export default function CrackTimeTable({ skenarioList }) {
  return (
    <div className="ledger-section">
      <h2 className="section-heading">Estimasi Waktu Retas (Rata-Rata)</h2>
      <div className="table-wrap">
        <table className="ledger-table">
          <thead>
            <tr>
              <th scope="col">Skenario Serangan</th>
              <th scope="col">Kecepatan</th>
              <th scope="col">Perkiraan Waktu</th>
            </tr>
          </thead>
          <tbody>
            {skenarioList.map((item) => (
              <tr key={item.id}>
                <td>
                  <strong>{item.nama}</strong>
                  <span className="table-sub">{item.deskripsi}</span>
                </td>
                <td className="mono">{item.labelKecepatan}</td>
                <td className="mono">
                  <strong>{item.estimasi}</strong>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="disclaimer-text">{DISCLAIMER_ESTIMASI}</p>
    </div>
  );
}
