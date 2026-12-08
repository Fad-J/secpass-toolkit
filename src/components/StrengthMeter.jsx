import React from 'react';

/**
 * Pengukur kekuatan 5 segmen tegas dengan skor numerik besar dalam font mono.
 */
export default function StrengthMeter({ skorInfo, aktif = true }) {
  const skor = aktif ? skorInfo.skor : -1;
  const jumlahSegmenAktif = aktif ? skor + 1 : 0;
  const levelClass = aktif ? `level-${skor}` : '';

  return (
    <div aria-live="polite" aria-atomic="true">
      <div className="meter-header">
        <span className={`meter-score-big ${levelClass}`}>
          {aktif ? `${skor}/4 — ${skorInfo.label}` : '— / 4'}
        </span>
        <span className="kicker-label">Indeks Kekuatan</span>
      </div>

      <div
        className="meter-bars"
        role="progressbar"
        aria-label="Indikator kekuatan kata sandi"
        aria-valuemin={0}
        aria-valuemax={5}
        aria-valuenow={jumlahSegmenAktif}
        aria-valuetext={aktif ? `${skorInfo.label} (skor ${skor} dari 4)` : 'Belum ada masukan'}
      >
        {[0, 1, 2, 3, 4].map((idx) => (
          <div
            key={idx}
            className={`meter-segment ${levelClass} ${idx < jumlahSegmenAktif ? 'is-active' : ''}`}
          >
            <div className="meter-segment-fill" />
          </div>
        ))}
      </div>

      <p className="meter-summary">
        {aktif
          ? skorInfo.ringkasan
          : 'Masukkan kata sandi pada panel kiri untuk memulai audit entropi dan pola.'}
      </p>
    </div>
  );
}
