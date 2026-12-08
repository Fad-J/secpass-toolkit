import { COMMON_PASSWORDS, COMMON_PASSWORD_SET } from '../data/commonPasswords';
import { KEYBOARD_ROWS } from '../data/keyboardRows';

const URUTAN_TINGKAT = {
  kritis: 0,
  peringatan: 1,
  info: 2
};

// Urutkan kata umum dari terpanjang ke terpendek untuk menghindari kecocokan parsial yang tumpang tindih
const COMMON_SUBSTRINGS = COMMON_PASSWORDS.filter((w) => w.length >= 4).sort(
  (a, b) => b.length - a.length
);

/**
 * Mencari urutan 3+ karakter naik atau turun berturut-turut (huruf a-z atau digit 0-9).
 */
function cariUrutanBerurutan(password) {
  const lower = password.toLowerCase();
  const hasil = [];
  let i = 0;

  while (i < lower.length) {
    const ch = lower[i];
    const isLetter = ch >= 'a' && ch <= 'z';
    const isDigit = ch >= '0' && ch <= '9';

    if (!isLetter && !isDigit) {
      i += 1;
      continue;
    }

    let j = i + 1;
    let direction = 0;

    while (j < lower.length) {
      const prev = lower[j - 1];
      const curr = lower[j];
      const sameCategory =
        (isLetter && curr >= 'a' && curr <= 'z') || (isDigit && curr >= '0' && curr <= '9');

      if (!sameCategory) break;

      const diff = curr.charCodeAt(0) - prev.charCodeAt(0);
      if (diff !== 1 && diff !== -1) break;

      if (direction === 0) {
        direction = diff;
      } else if (diff !== direction) {
        break;
      }
      j += 1;
    }

    if (j - i >= 3) {
      hasil.push(password.slice(i, j));
      i = j;
    } else {
      i += 1;
    }
  }

  return hasil;
}

/**
 * Mencari pola keyboard walk sepanjang minimal 3 karakter (maju atau mundur).
 */
function cariKeyboardWalk(password) {
  const lower = password.toLowerCase();
  const ditemukan = new Set();

  for (const row of KEYBOARD_ROWS) {
    const reversed = row.split('').reverse().join('');
    const variants = [row, reversed];

    for (const seq of variants) {
      // Cari kecocokan terpanjang terlebih dahulu agar tidak berulang
      for (let len = Math.min(seq.length, lower.length); len >= 3; len -= 1) {
        for (let start = 0; start <= seq.length - len; start += 1) {
          const sub = seq.slice(start, start + len);
          if (lower.includes(sub)) {
            const sudahTercakup = Array.from(ditemukan).some((existing) => existing.includes(sub));
            if (!sudahTercakup) {
              ditemukan.add(sub);
            }
          }
        }
      }
    }
  }

  return Array.from(ditemukan);
}

/**
 * Normalisasi leetspeak sesuai aturan: @->a, 0->o, 1->l/i, 3->e, 5->s, $->s, 7->t.
 * Mengembalikan daftar kandidat hasil normalisasi.
 */
function normalisasiLeetspeak(password) {
  const lower = password.toLowerCase();
  const base = lower
    .replace(/@/g, 'a')
    .replace(/0/g, 'o')
    .replace(/3/g, 'e')
    .replace(/5/g, 's')
    .replace(/\$/g, 's')
    .replace(/7/g, 't');

  if (!base.includes('1')) {
    return [base];
  }

  return [base.replace(/1/g, 'l'), base.replace(/1/g, 'i')];
}

/**
 * Mendeteksi kelemahan pola pada kata sandi.
 * Mengembalikan array temuan yang diurutkan berdasarkan tingkat keparahan.
 */
export function deteksiPola(password) {
  if (!password || typeof password !== 'string') {
    return [];
  }

  const temuan = [];
  const lower = password.toLowerCase();

  // 1. Panjang kata sandi (<8 kritis, <12 peringatan)
  if (password.length < 8) {
    temuan.push({
      id: 'terlalu-pendek',
      tingkat: 'kritis',
      judul: 'Panjang kata sandi terlalu pendek',
      penjelasan: `Kata sandi hanya memiliki ${password.length} karakter. Panjang di bawah 8 karakter sangat rentan terhadap serangan brute-force.`,
      saran: 'Gunakan minimal 12 karakter (atau 16+ karakter untuk akun penting).',
      penalti: 20
    });
  } else if (password.length < 12) {
    temuan.push({
      id: 'panjang-kurang',
      tingkat: 'peringatan',
      judul: 'Panjang kata sandi masih di bawah rekomendasi',
      penjelasan: `Kata sandi memiliki ${password.length} karakter. Standar keamanan modern menyarankan minimal 12 karakter.`,
      saran: 'Tambahkan panjang kata sandi menjadi minimal 12–16 karakter.',
      penalti: 8
    });
  }

  // 2. Password umum (cocok persis, case-insensitive)
  const isCommonExact = COMMON_PASSWORD_SET.has(lower);
  if (isCommonExact) {
    temuan.push({
      id: 'password-umum',
      tingkat: 'kritis',
      judul: 'Termasuk kata sandi paling umum',
      penjelasan:
        'Kata sandi ini cocok persis dengan daftar kata sandi populer yang selalu dicoba pertama kali oleh penyerang.',
      saran: 'Jangan gunakan kata sandi populer. Buat kata sandi acak baru atau passphrase.',
      penalti: 40,
      batasEntropi: 10
    });
  }

  // 3. Mengandung kata umum sebagai substring (minimal 4 karakter)
  if (!isCommonExact) {
    const cocokKataUmum = [];
    for (const kata of COMMON_SUBSTRINGS) {
      if (lower.includes(kata)) {
        const sudahAda = cocokKataUmum.some((item) => item.includes(kata));
        if (!sudahAda) {
          cocokKataUmum.push(kata);
        }
        if (cocokKataUmum.length >= 2) break;
      }
    }

    if (cocokKataUmum.length > 0) {
      temuan.push({
        id: 'kata-umum',
        tingkat: 'peringatan',
        judul: 'Mengandung kata atau pola umum',
        penjelasan: `Ditemukan potongan kata umum (${cocokKataUmum.map((k) => `"${k}"`).join(', ')}) yang mempersempit ruang tebakan serangan kamus.`,
        saran: 'Hindari penggunaan kata populer, nama kota, atau istilah yang mudah ditebak.',
        penalti: 15
      });
    }
  }

  // 4. Leetspeak dari kata sandi umum
  if (!isCommonExact && /[@0135$7]/.test(lower)) {
    const kandidat = normalisasiLeetspeak(password);
    const cocokLeet = kandidat.find((k) => k !== lower && COMMON_PASSWORD_SET.has(k));
    if (cocokLeet) {
      temuan.push({
        id: 'leetspeak',
        tingkat: 'kritis',
        judul: 'Pola leetspeak dari kata sandi umum',
        penjelasan: `Penggantian huruf dengan angka/simbol (seperti @->a, 0->o, 3->e) masih dikenali sebagai kata umum "${cocokLeet}" oleh alat peretas modern.`,
        saran: 'Jangan sekadar mengganti huruf pada kata umum; gunakan karakter yang benar-benar acak.',
        penalti: 25
      });
    }
  }

  // 5. Urutan berurutan (abc, 123, 987, cba)
  const urutan = cariUrutanBerurutan(password);
  if (urutan.length > 0) {
    temuan.push({
      id: 'urutan-berurutan',
      tingkat: 'peringatan',
      judul: 'Terdapat urutan karakter berurutan',
      penjelasan: `Ditemukan urutan naik/turun seperti ${urutan.slice(0, 3).map((u) => `"${u}"`).join(', ')}.`,
      saran: 'Acak posisi karakter dan hindari deret angka atau alfabet berurutan.',
      penalti: 10
    });
  }

  // 6. Keyboard walk (qwerty, asdf, 1qaz, mundur)
  const walks = cariKeyboardWalk(password);
  if (walks.length > 0) {
    temuan.push({
      id: 'keyboard-walk',
      tingkat: 'peringatan',
      judul: 'Terdapat pola jalur keyboard (keyboard walk)',
      penjelasan: `Ditemukan urutan tombol berdekatan pada keyboard QWERTY (${walks.slice(0, 3).map((w) => `"${w}"`).join(', ')}).`,
      saran: 'Hindari mengetik tombol keyboard secara berurutan baik maju maupun mundur.',
      penalti: 12
    });
  }

  // 7. Pengulangan karakter berturut 3+ atau pola berulang (abcabc, 121212)
  const adaKarakterBerulang = /(.)\1{2,}/.test(password);
  const adaPolaBerulang = /(.{2,})\1+/.test(password);
  if (adaKarakterBerulang || adaPolaBerulang) {
    temuan.push({
      id: 'pengulangan',
      tingkat: 'peringatan',
      judul: 'Terdapat pengulangan karakter atau pola',
      penjelasan:
        'Pengulangan karakter berturut-turut (misal "aaa") atau blok berulang (misal "abcabc", "121212") menurunkan keacakan kata sandi secara drastis.',
      saran: 'Ganti pengulangan dengan karakter yang lebih bervariasi dan tidak berpola.',
      penalti: 12
    });
  }

  // 8. Tahun atau tanggal (19xx, 20xx, ddmmyyyy, ddmmyy)
  const adaTanggalPenuh = /(?:0[1-9]|[12]\d|3[01])(?:0[1-9]|1[0-2])(?:19|20)\d{2}/.test(password);
  const adaTahun = /(?:19|20)\d{2}/.test(password);
  const adaTanggalPendek = /(?:0[1-9]|[12]\d|3[01])(?:0[1-9]|1[0-2])\d{2}/.test(password);

  if (adaTanggalPenuh || adaTahun || adaTanggalPendek) {
    temuan.push({
      id: 'tahun-tanggal',
      tingkat: 'peringatan',
      judul: 'Mengandung pola tahun atau tanggal',
      penjelasan:
        'Terdeteksi angka menyerupai tahun (19xx/20xx) atau format tanggal (ddmmyyyy/ddmmyy) yang mudah ditebak jika terkait data pribadi.',
      saran: 'Hindari menggunakan tahun lahir, tanggal penting, atau tahun berjalan di dalam kata sandi.',
      penalti: 10
    });
  }

  // 9. Hanya satu jenis karakter atau pola klasik "Password1!"
  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasDigit = /[0-9]/.test(password);
  const hasSymbol = /[^a-zA-Z0-9]/.test(password);
  const jumlahJenis = [hasLower, hasUpper, hasDigit, hasSymbol].filter(Boolean).length;

  if (jumlahJenis === 1) {
    temuan.push({
      id: 'satu-jenis-karakter',
      tingkat: 'peringatan',
      judul: 'Hanya menggunakan satu jenis karakter',
      penjelasan:
        'Kata sandi hanya terdiri dari satu kategori karakter sehingga ukuran himpunan tebakan (pool) sangat terbatas.',
      saran: 'Kombinasikan huruf besar, huruf kecil, angka, dan simbol, atau perpanjang kata sandi secara signifikan.',
      penalti: 12
    });
  } else if (/^[A-Z][a-z]+[0-9\W_]+$/.test(password)) {
    temuan.push({
      id: 'pola-klasik',
      tingkat: 'info',
      judul: 'Mengikuti pola klasik (Kapital + huruf kecil + angka/simbol)',
      penjelasan:
        'Pola diawali satu huruf kapital lalu huruf kecil dan diakhiri angka/simbol (seperti "Password1!") sangat umum sehingga menjadi prioritas aturan serangan kamus.',
      saran: 'Sebarkan huruf kapital, angka, dan simbol secara acak di berbagai posisi, bukan hanya di awal dan akhir.',
      penalti: 10
    });
  }

  return temuan.sort((a, b) => URUTAN_TINGKAT[a.tingkat] - URUTAN_TINGKAT[b.tingkat]);
}
