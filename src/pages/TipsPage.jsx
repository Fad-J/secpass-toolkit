import React, { useState } from 'react';

const DAFTAR_TIPS = [
  {
    judul: 'Gunakan Password Manager',
    isi: 'Simpan seluruh kata sandi unik Anda di pengelola kata sandi tepercaya sehingga Anda cukup mengingat satu kata sandi utama (master password) yang sangat kuat.'
  },
  {
    judul: 'Aktifkan MFA / 2FA',
    isi: 'Selalu aktifkan autentikasi multifaktor (aplikasi autentikator atau kunci keamanan fisik) agar akun tetap terlindungi meski kata sandi sempat bocor.'
  },
  {
    judul: 'Jangan Reuse Kata Sandi',
    isi: 'Hindari memakai kata sandi yang sama di beberapa situs. Jika satu layanan mengalami kebocoran data, penyerang akan mencoba kombinasi tersebut di akun lain (credential stuffing).'
  },
  {
    judul: 'Panjang Lebih Penting daripada Kerumitan',
    isi: 'Kata sandi 16 karakter dengan variasi wajar jauh lebih kuat dibandingkan 8 karakter penuh simbol yang mengikuti pola klasik seperti "Abc123!@".'
  },
  {
    judul: 'Waspada Phishing',
    isi: 'Periksa alamat domain situs sebelum memasukkan kata sandi. Jangan pernah mengetik kredensial dari tautan email atau pesan singkat yang mendesak.'
  },
  {
    judul: 'Cek Kebocoran Data di Situs Resmi',
    isi: 'Pantau apakah alamat email Anda pernah terdampak insiden kebocoran melalui layanan pemantauan resmi dan terpercaya.'
  },
  {
    judul: 'Hindari Informasi Pribadi',
    isi: 'Jangan gunakan nama sendiri, pasangan, anak, hewan peliharaan, nomor telepon, tanggal lahir, atau nama kota asal dalam kata sandi.'
  },
  {
    judul: 'Perbarui Berkala untuk Akun Penting Saja',
    isi: 'Fokus mengganti kata sandi secara berkala pada akun kritis (email utama, perbankan, pengelola sandi), atau segera saat ada indikasi kebocoran.'
  },
  {
    judul: 'Simpan Recovery Code dengan Aman',
    isi: 'Saat mengaktifkan 2FA, catat kode pemulihan cadangan dan simpan di tempat aman secara offline agar Anda tidak terkunci jika ponsel hilang.'
  },
  {
    judul: 'Hindari Wi-Fi Publik Tanpa VPN',
    isi: 'Jangan mengakses layanan sensitif melalui jaringan Wi-Fi publik terbuka tanpa perlindungan VPN dan pastikan koneksi selalu memakai HTTPS.'
  }
];

const DAFTAR_FAQ = [
  {
    id: 'faq-1',
    tanya: 'Apakah mengganti huruf dengan angka (seperti a menjadi @ atau o menjadi 0) sudah cukup aman?',
    jawab:
      'Tidak. Teknik tersebut disebut leetspeak dan sudah diprogram ke dalam kamus serangan modern. Kata seperti "p@ssw0rd" atau "b1sm1llah" dapat ditebak hampir secepat kata aslinya.'
  },
  {
    id: 'faq-2',
    tanya: 'Lebih baik password acak atau passphrase?',
    jawab:
      'Keduanya sangat kuat jika dibuat secara acak. Gunakan password acak 16+ karakter jika Anda memakai password manager, dan gunakan passphrase 5–6 kata acak untuk akun yang harus Anda ketik manual (seperti login perangkat atau master password).'
  },
  {
    id: 'faq-3',
    tanya: 'Mengapa skor entropi dasar dan entropi efektif berbeda?',
    jawab:
      'Entropi dasar hanya menghitung panjang dan variasi jenis karakter secara teoretis. Entropi efektif mengurangi skor apabila ditemukan pola yang dapat diprediksi manusia, seperti kata kamus, urutan angka, atau pengulangan.'
  },
  {
    id: 'faq-4',
    tanya: 'Berapa bit entropi yang dianggap aman?',
    jawab:
      'Untuk akun umum, targetkan minimal 60 bit entropi efektif. Untuk akun sensitif seperti email utama, perbankan, atau master password, usahakan 80 bit atau lebih.'
  }
];

/**
 * Halaman Tips bergaya editorial bernomor dua kolom dan FAQ accordion garis tipis.
 */
export default function TipsPage() {
  const [openFaqId, setOpenFaqId] = useState(DAFTAR_FAQ[0].id);

  const toggleFaq = (id) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section aria-labelledby="tips-title">
      <div className="page-header">
        <h1 id="tips-title" className="page-title">
          Tips Keamanan Kata Sandi
        </h1>
        <p className="page-subtitle">
          Sepuluh praktik terbaik menjaga kredensial dan melindungi akun digital Anda.
        </p>
      </div>

      <ol
        className="tips-editorial-grid"
        style={{ listStyle: 'none', padding: 0, marginTop: 0 }}
      >
        {DAFTAR_TIPS.map((tip, index) => (
          <li key={tip.judul} className="tip-entry">
            <span className="tip-num" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <h2 className="tip-title">{tip.judul}</h2>
              <p className="tip-body">{tip.isi}</p>
            </div>
          </li>
        ))}
      </ol>

      <section aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="section-heading">
          Pertanyaan yang Sering Diajukan (FAQ)
        </h2>
        <div className="faq-ledger">
          {DAFTAR_FAQ.map((item) => {
            const isOpen = openFaqId === item.id;
            const panelId = `${item.id}-panel`;
            return (
              <div key={item.id} className="faq-row">
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleFaq(item.id)}
                >
                  <span>{item.tanya}</span>
                  <span className="faq-symbol" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <div id={panelId} className="faq-panel">
                    {item.jawab}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </section>
  );
}
