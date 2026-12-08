import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CopyButton from '../components/CopyButton';
import CrackTimeTable from '../components/CrackTimeTable';
import { generatePassphrase, PEMISAH_TERSEDIA } from '../utils/passphrase';
import { estimasiSemuaSkenario } from '../utils/crackTime';
import { formatEntropi } from '../utils/format';

/**
 * Halaman Generator Passphrase dari kamus kata Indonesia & Inggris.
 */
export default function PassphraseGeneratorPage({ onAnalyzePassword, onNotify }) {
  const navigate = useNavigate();

  const [jumlahKata, setJumlahKata] = useState(5);
  const [pemisah, setPemisah] = useState('-');
  const [kapitalisasi, setKapitalisasi] = useState(true);
  const [tambahAngka, setTambahAngka] = useState(false);

  const [hasil, setHasil] = useState(() =>
    generatePassphrase({
      jumlahKata: 5,
      pemisah: '-',
      kapitalisasi: true,
      tambahAngka: false
    })
  );

  const buatPassphraseBaru = useCallback(() => {
    setHasil(
      generatePassphrase({
        jumlahKata,
        pemisah,
        kapitalisasi,
        tambahAngka
      })
    );
  }, [jumlahKata, pemisah, kapitalisasi, tambahAngka]);

  useEffect(() => {
    buatPassphraseBaru();
  }, [buatPassphraseBaru]);

  const skenarioWaktu = useMemo(() => estimasiSemuaSkenario(hasil.entropi), [hasil.entropi]);

  const handleAnalisis = () => {
    onAnalyzePassword(hasil.passphrase);
    navigate('/');
  };

  return (
    <section aria-labelledby="ppgen-title">
      <div className="page-header">
        <h1 id="ppgen-title" className="page-title">
          Generator Passphrase
        </h1>
        <p className="page-subtitle">
          Rangkaian kata acak yang mudah diingat manusia namun memiliki ruang kombinasi tinggi.
        </p>
      </div>

      <div className="generator-grid">
        {/* Kiri: Blok Output Mono Besar + Ledger + Waktu Retas */}
        <div className="surface-box">
          <div className="ledger-section">
            <span className="section-heading">Keluaran Passphrase</span>
            <div className="output-block" role="region" aria-label="Passphrase yang dihasilkan">
              {hasil.passphrase}
            </div>

            <div className="btn-group">
              <CopyButton
                text={hasil.passphrase}
                label="Salin"
                onCopied={onNotify}
                className="btn btn-primary"
              />
              <button type="button" className="btn" onClick={buatPassphraseBaru}>
                Buat Ulang
              </button>
              <button type="button" className="btn" onClick={handleAnalisis}>
                Analisis Passphrase Ini
              </button>
            </div>
          </div>

          <div className="ledger-section">
            <h2 className="section-heading">Spesifikasi Hasil</h2>
            <dl className="ledger-kv-list">
              <div className="ledger-kv-row">
                <dt className="ledger-kv-label">Jumlah Kata</dt>
                <dd className="ledger-kv-value" style={{ margin: 0 }}>
                  {hasil.jumlahKata} kata
                </dd>
              </div>
              <div className="ledger-kv-row">
                <dt className="ledger-kv-label">Panjang Total</dt>
                <dd className="ledger-kv-value" style={{ margin: 0 }}>
                  {hasil.passphrase.length} karakter
                </dd>
              </div>
              <div className="ledger-kv-row">
                <dt className="ledger-kv-label">Ukuran Kamus</dt>
                <dd className="ledger-kv-value" style={{ margin: 0 }}>
                  {hasil.ukuranWordlist} kata
                </dd>
              </div>
              <div className="ledger-kv-row">
                <dt className="ledger-kv-label">Entropi</dt>
                <dd className="ledger-kv-value" style={{ margin: 0 }}>
                  {formatEntropi(hasil.entropi)}
                </dd>
              </div>
            </dl>
          </div>

          <CrackTimeTable skenarioList={skenarioWaktu} />

          <div className="ledger-section">
            <h2 className="section-heading">Mengapa Passphrase Mudah Diingat tapi Tetap Kuat?</h2>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
              Kekuatan kata sandi ditentukan oleh luas ruang kemungkinan, bukan kerumitan simbol
              yang sulit diketik. Dengan memilih {jumlahKata} kata acak dari {hasil.ukuranWordlist}{' '}
              kata, total kombinasinya mencapai{' '}
              <code className="mono">
                {hasil.ukuranWordlist}^{jumlahKata}
              </code>
              . Kata nyata mudah divisualisasikan dan diingat, sementara mesin peretas tetap harus
              menebak seluruh ruang kombinasi secara acak.
            </p>
          </div>
        </div>

        {/* Kanan: Kontrol Passphrase */}
        <div className="surface-box">
          <h2 className="section-heading">Parameter Passphrase</h2>

          <div className="control-group">
            <div className="control-header">
              <label htmlFor="pp-words-slider" className="control-label">
                Jumlah Kata (3–8)
              </label>
              <span className="control-value">{jumlahKata}</span>
            </div>
            <input
              id="pp-words-slider"
              type="range"
              min={3}
              max={8}
              value={jumlahKata}
              onChange={(e) => setJumlahKata(Number(e.target.value))}
            />
          </div>

          <div className="control-group">
            <label
              htmlFor="pp-separator"
              className="control-label"
              style={{ display: 'block', marginBottom: '0.35rem' }}
            >
              Pemisah Antar Kata
            </label>
            <select
              id="pp-separator"
              className="select-field"
              value={pemisah}
              onChange={(e) => setPemisah(e.target.value)}
            >
              {PEMISAH_TERSEDIA.map((item) => (
                <option key={item.label} value={item.nilai}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="checkbox-stack">
            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={kapitalisasi}
                onChange={(e) => setKapitalisasi(e.target.checked)}
              />
              <span>Kapitalisasi huruf pertama tiap kata</span>
            </label>
            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={tambahAngka}
                onChange={(e) => setTambahAngka(e.target.checked)}
              />
              <span>Tambahkan angka acak di akhir (+6,6 bit)</span>
            </label>
          </div>
        </div>
      </div>
    </section>
  );
}
