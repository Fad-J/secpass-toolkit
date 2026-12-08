import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CopyButton from '../components/CopyButton';
import StrengthMeter from '../components/StrengthMeter';
import { generatePassword } from '../utils/generator';
import { deteksiPola } from '../utils/patterns';
import { hitungEntropi } from '../utils/entropy';
import { hitungSkor } from '../utils/scoring';
import { formatEntropi } from '../utils/format';

/**
 * Halaman Generator Password Acak menggunakan crypto.getRandomValues.
 */
export default function PasswordGeneratorPage({ onAnalyzePassword, onNotify }) {
  const navigate = useNavigate();

  const [panjang, setPanjang] = useState(16);
  const [hurufBesar, setHurufBesar] = useState(true);
  const [hurufKecil, setHurufKecil] = useState(true);
  const [angka, setAngka] = useState(true);
  const [simbol, setSimbol] = useState(true);
  const [kecualikanMirip, setKecualikanMirip] = useState(false);
  const [hasil, setHasil] = useState(() =>
    generatePassword({
      panjang: 16,
      hurufBesar: true,
      hurufKecil: true,
      angka: true,
      simbol: true,
      kecualikanMirip: false
    })
  );

  const jumlahKategoriAktif = [hurufBesar, hurufKecil, angka, simbol].filter(Boolean).length;

  const buatPasswordBaru = useCallback(() => {
    const baru = generatePassword({
      panjang,
      hurufBesar,
      hurufKecil,
      angka,
      simbol,
      kecualikanMirip
    });
    setHasil(baru);
  }, [panjang, hurufBesar, hurufKecil, angka, simbol, kecualikanMirip]);

  useEffect(() => {
    buatPasswordBaru();
  }, [buatPasswordBaru]);

  const toggleKategori = (setter, currentValue) => {
    if (currentValue && jumlahKategoriAktif <= 1) {
      if (typeof onNotify === 'function') {
        onNotify('Minimal satu jenis karakter harus dipilih');
      }
      return;
    }
    setter(!currentValue);
  };

  const evaluasiHasil = useMemo(() => {
    const temuan = deteksiPola(hasil.password);
    const entropiAnalisis = hitungEntropi(hasil.password, temuan);
    const skor = hitungSkor(entropiAnalisis.entropiEfektif, temuan);
    return { skor, entropiAnalisis };
  }, [hasil.password]);

  const handleAnalisis = () => {
    onAnalyzePassword(hasil.password);
    navigate('/');
  };

  return (
    <section aria-labelledby="pwgen-title">
      <div className="page-header">
        <h1 id="pwgen-title" className="page-title">
          Generator Password Acak
        </h1>
        <p className="page-subtitle">
          Dibangkitkan dengan <code className="mono">crypto.getRandomValues</code> dan rejection
          sampling bebas bias modulo.
        </p>
      </div>

      <div className="generator-grid">
        {/* Kiri: Blok Output Mono Besar + Laporan Ledger */}
        <div className="surface-box">
          <div className="ledger-section">
            <span className="section-heading">Keluaran Kata Sandi</span>
            <div className="output-block" role="region" aria-label="Kata sandi yang dihasilkan">
              {hasil.password}
            </div>

            <div className="btn-group">
              <CopyButton
                text={hasil.password}
                label="Salin"
                onCopied={onNotify}
                className="btn btn-primary"
              />
              <button type="button" className="btn" onClick={buatPasswordBaru}>
                Buat Ulang
              </button>
              <button type="button" className="btn" onClick={handleAnalisis}>
                Analisis Password Ini
              </button>
            </div>
          </div>

          <div className="ledger-section">
            <StrengthMeter skorInfo={evaluasiHasil.skor} aktif={true} />
          </div>

          <div className="ledger-section">
            <h2 className="section-heading">Spesifikasi Hasil</h2>
            <dl className="ledger-kv-list">
              <div className="ledger-kv-row">
                <dt className="ledger-kv-label">Panjang</dt>
                <dd className="ledger-kv-value" style={{ margin: 0 }}>
                  {hasil.panjang} karakter
                </dd>
              </div>
              <div className="ledger-kv-row">
                <dt className="ledger-kv-label">Ukuran Pool</dt>
                <dd className="ledger-kv-value" style={{ margin: 0 }}>
                  {hasil.poolUkuran}
                </dd>
              </div>
              <div className="ledger-kv-row">
                <dt className="ledger-kv-label">Entropi Generasi</dt>
                <dd className="ledger-kv-value" style={{ margin: 0 }}>
                  {formatEntropi(hasil.entropi)}
                </dd>
              </div>
              <div className="ledger-kv-row">
                <dt className="ledger-kv-label">Entropi Efektif (Audit)</dt>
                <dd className="ledger-kv-value" style={{ margin: 0 }}>
                  {formatEntropi(evaluasiHasil.entropiAnalisis.entropiEfektif)}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Kanan: Kontrol Generator */}
        <div className="surface-box">
          <h2 className="section-heading">Parameter Generator</h2>

          <div className="control-group">
            <div className="control-header">
              <label htmlFor="pw-length-slider" className="control-label">
                Panjang Kata Sandi (8–64)
              </label>
              <span className="control-value">{panjang}</span>
            </div>
            <input
              id="pw-length-slider"
              type="range"
              min={8}
              max={64}
              value={panjang}
              onChange={(e) => setPanjang(Number(e.target.value))}
            />
          </div>

          <div className="checkbox-stack">
            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={hurufBesar}
                onChange={() => toggleKategori(setHurufBesar, hurufBesar)}
              />
              <span>Huruf Besar (A–Z)</span>
            </label>
            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={hurufKecil}
                onChange={() => toggleKategori(setHurufKecil, hurufKecil)}
              />
              <span>Huruf Kecil (a–z)</span>
            </label>
            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={angka}
                onChange={() => toggleKategori(setAngka, angka)}
              />
              <span>Angka (0–9)</span>
            </label>
            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={simbol}
                onChange={() => toggleKategori(setSimbol, simbol)}
              />
              <span>Simbol (!@#$%...)</span>
            </label>
            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={kecualikanMirip}
                onChange={(e) => setKecualikanMirip(e.target.checked)}
              />
              <span>Kecualikan karakter mirip (O, 0, I, l, 1, |)</span>
            </label>
          </div>
        </div>
      </div>
    </section>
  );
}
