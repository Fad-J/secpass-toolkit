import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PasswordInput from '../components/PasswordInput';
import StrengthMeter from '../components/StrengthMeter';
import CrackTimeTable from '../components/CrackTimeTable';
import FindingsList from '../components/FindingsList';
import HistoryPanel from '../components/HistoryPanel';
import { deteksiPola } from '../utils/patterns';
import { hitungEntropi } from '../utils/entropy';
import { estimasiSemuaSkenario } from '../utils/crackTime';
import { hitungSkor } from '../utils/scoring';
import { formatEntropi, formatJamSekarang, samarkanPassword } from '../utils/format';

/**
 * Halaman utama analisis kekuatan kata sandi dengan tata letak dua kolom asimetris (ledger).
 */
export default function AnalyzerPage({
  initialPassword = '',
  onConsumeInitial,
  history = [],
  onSaveHistory,
  onClearHistory,
  onNotify
}) {
  const [password, setPassword] = useState(initialPassword || '');
  const seqRef = useRef(0);

  useEffect(() => {
    if (initialPassword) {
      setPassword(initialPassword);
      if (typeof onConsumeInitial === 'function') {
        onConsumeInitial();
      }
    }
  }, [initialPassword, onConsumeInitial]);

  const hasilAnalisis = useMemo(() => {
    const temuan = deteksiPola(password);
    const entropi = hitungEntropi(password, temuan);
    const skor = hitungSkor(entropi.entropiEfektif, temuan);
    const skenario = estimasiSemuaSkenario(entropi.entropiEfektif);

    return { temuan, entropi, skor, skenario };
  }, [password]);

  const saranOtomatis = useMemo(() => {
    if (!password) return [];
    if (hasilAnalisis.temuan.length > 0) {
      return hasilAnalisis.temuan.map((t) => t.saran);
    }
    return [
      'Gunakan kata sandi unik ini hanya untuk satu akun dan simpan di pengelola kata sandi tepercaya.',
      'Aktifkan autentikasi dua faktor (2FA/MFA) sebagai lapisan perlindungan tambahan.'
    ];
  }, [password, hasilAnalisis.temuan]);

  const handleSimpanRiwayat = () => {
    if (!password) return;
    seqRef.current += 1;
    const entry = {
      id: `${Date.now()}-${seqRef.current}`,
      masked: samarkanPassword(password),
      panjang: password.length,
      skorLabel: hasilAnalisis.skor.label,
      skorNilai: hasilAnalisis.skor.skor,
      entropiEfektif: hasilAnalisis.entropi.entropiEfektif,
      waktu: formatJamSekarang()
    };
    onSaveHistory(entry);
    if (typeof onNotify === 'function') {
      onNotify('Ringkasan disimpan ke riwayat sesi (tersamar)');
    }
  };

  const { komposisi } = hasilAnalisis.entropi;
  const kategoriKomposisi = [
    { key: 'hurufKecil', label: 'a-z', aktif: komposisi.hurufKecil },
    { key: 'hurufBesar', label: 'A-Z', aktif: komposisi.hurufBesar },
    { key: 'angka', label: '0-9', aktif: komposisi.angka },
    { key: 'simbol', label: 'Simbol', aktif: komposisi.simbol },
    { key: 'karakterLain', label: 'Lain/Unicode', aktif: komposisi.karakterLain }
  ];

  const adaInput = password.length > 0;

  return (
    <section aria-labelledby="analyzer-title">
      <div className="page-header">
        <h1 id="analyzer-title" className="page-title">
          Audit Kekuatan Kata Sandi
        </h1>
        <p className="page-subtitle">
          Evaluasi entropi, deteksi pola kelemahan, dan estimasi ketahanan serangan secara lokal.
        </p>
      </div>

      <div className="analyzer-grid">
        {/* Kolom Kiri (±40%): Input Terminal, Aksi, Catatan Privasi */}
        <div className="surface-box">
          <PasswordInput
            value={password}
            onChange={setPassword}
            onClear={() => setPassword('')}
            onNotify={onNotify}
          />

          <p className="privacy-line">
            100% lokal di browser — tidak dikirim ke jaringan dan tidak disimpan di storage.
          </p>

          <div className="btn-group">
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleSimpanRiwayat}
              disabled={!adaInput}
            >
              Simpan ke Riwayat Sesi
            </button>
            <Link to="/password" className="btn">
              Buatkan Password Kuat
            </Link>
          </div>
        </div>

        {/* Kolom Kanan (±60%): Laporan Ledger */}
        <div className="surface-box">
          <div className="ledger-section">
            <StrengthMeter skorInfo={hasilAnalisis.skor} aktif={adaInput} />
          </div>

          <div className="ledger-section">
            <h2 className="section-heading">Ringkasan Metrik</h2>
            <dl className="ledger-kv-list">
              <div className="ledger-kv-row">
                <dt className="ledger-kv-label">Panjang Kata Sandi</dt>
                <dd className="ledger-kv-value" style={{ margin: 0 }}>
                  {adaInput ? `${password.length} karakter` : '—'}
                </dd>
              </div>
              <div className="ledger-kv-row">
                <dt className="ledger-kv-label">Ukuran Pool Karakter</dt>
                <dd className="ledger-kv-value" style={{ margin: 0 }}>
                  {adaInput ? hasilAnalisis.entropi.pool : '—'}
                </dd>
              </div>
              <div className="ledger-kv-row">
                <dt className="ledger-kv-label">Entropi Dasar</dt>
                <dd className="ledger-kv-value" style={{ margin: 0 }}>
                  {adaInput ? formatEntropi(hasilAnalisis.entropi.entropiDasar) : '—'}
                </dd>
              </div>
              <div className="ledger-kv-row">
                <dt className="ledger-kv-label">Entropi Efektif</dt>
                <dd className="ledger-kv-value" style={{ margin: 0 }}>
                  {adaInput ? formatEntropi(hasilAnalisis.entropi.entropiEfektif) : '—'}
                </dd>
              </div>
            </dl>

            <div className="char-matrix" aria-label="Komposisi jenis karakter">
              {kategoriKomposisi.map((item) => (
                <span key={item.key} className={`char-item ${item.aktif ? 'is-present' : ''}`}>
                  [{item.aktif ? 'x' : ' '}] {item.label}
                </span>
              ))}
            </div>
          </div>

          {adaInput && (
            <>
              <CrackTimeTable skenarioList={hasilAnalisis.skenario} />

              <FindingsList temuan={hasilAnalisis.temuan} hasInput={adaInput} />

              <div className="ledger-section">
                <h2 className="section-heading">Saran Perbaikan Otomatis</h2>
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: '1.15rem',
                    color: 'var(--text-secondary)',
                    fontSize: '0.9rem'
                  }}
                >
                  {saranOtomatis.map((saran, idx) => (
                    <li key={idx} style={{ marginBottom: '0.35rem' }}>
                      {saran}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Riwayat Sesi Tabel Ringkas di Bawah */}
      <HistoryPanel history={history} onClear={onClearHistory} />
    </section>
  );
}
