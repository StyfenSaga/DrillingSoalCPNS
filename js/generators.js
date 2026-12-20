// Generator Prosedural HOTS TIU & Flash Drill 15 Detik (KepmenPANRB 674/2026 + Pola TO Al Faiz)
(function () {
const LETTERS = ['A', 'B', 'C', 'D', 'E'];
    
    function randInt(min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function pick(arr) {
      return arr[Math.floor(Math.random() * arr.length)];
    }

    function shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }

    function fmtNum(n) {
      return n.toLocaleString('id-ID');
    }

    function remapOptionLetters(text, oldToNew) {
      if (typeof text !== 'string' || !text) return text;
      // Only remap explicit option references (never Kabupaten A / Kota B / Tim C)
      return text
        .replace(/\b(Opsi|opsi|Pilihan|pilihan|memilih|Memilih|Jawab:|jawab:|jawaban)\s+([A-E])(?=\b|[^A-Za-z])/g, (m, kw, ltr) => {
          return kw + ' ' + (oldToNew[ltr] || ltr);
        })
        .replace(/\(([A-E])\)/g, (m, ltr) => '(' + (oldToNew[ltr] || ltr) + ')')
        .replace(/\b(Opsi|opsi)\s+([A-E])([–-])([A-E])\b/g, (m, kw, l1, dash, l2) => {
          return kw + ' ' + (oldToNew[l1] || l1) + dash + (oldToNew[l2] || l2);
        });
    }

    function shuffleQuestionOptions(q) {
      // Jangan acak 5 opsi baku standar Kecukupan Data (A-E tetap baku seperti CAT BKN & Al Faiz)
      if (Array.isArray(q.options) && typeof q.options[0] === 'string' && q.options[0].indexOf('Pernyataan (1) SAJA cukup') === 0) {
        return { ...q };
      }
      // Acak posisi opsi A-E agar kunci/Skor 5 tidak pernah bisa ditebak dari urutan huruf
      const idxs = q.options.map((_, i) => i);
      const perm = shuffle(idxs);
      const newOpts = perm.map(i => q.options[i]);
      const oldToNew = {};
      perm.forEach((oldIdx, newIdx) => {
        oldToNew[LETTERS[oldIdx]] = LETTERS[newIdx];
      });
      const out = {
        ...q,
        options: newOpts,
        trick: remapOptionLetters(q.trick, oldToNew),
        trap: remapOptionLetters(q.trap, oldToNew),
        clue1: remapOptionLetters(q.clue1, oldToNew),
        clue2: remapOptionLetters(q.clue2, oldToNew),
        hint: remapOptionLetters(q.hint, oldToNew)
      };
      if (q.subtest === 'TKP' && Array.isArray(q.scores)) {
        out.scores = perm.map(i => q.scores[i]);
      } else if (typeof q.answer === 'number') {
        out.answer = perm.indexOf(q.answer);
      }
      return out;
    }

    function makeNumericOptions(ans, offsets) {
      const set = new Set([ans]);
      const pool = shuffle(offsets);
      for (const off of pool) {
        if (set.size >= 5) break;
        const cand = ans + off;
        if (cand > 0 && cand !== ans) set.add(cand);
      }
      let step = 1;
      while (set.size < 5) {
        if (ans + step > 0) set.add(ans + step);
        step += 1;
      }
      const sorted = Array.from(set).sort((a, b) => a - b);
      return {
        options: sorted.map(x => fmtNum(x)),
        answer: sorted.indexOf(ans)
      };
    }

    // =========================================================================
    // PROCEDURAL HOTS GENERATORS (TIU NUMERIK & MATRIKS FIGURAL 3×3)
    // =========================================================================
    function generateBoxOrTableQuestion(idx) {
      const type = idx % 8;
      if (type === 6) {
        // HOTS: Kotak I & Kotak II 2x2 (Kolom kanan = a × kiri ± b, lintas baris)
        const mult = pick([2, 3]);
        const shift = pick([4, 6, 8, 10, 12]);
        const fn = x => x * mult + shift;
        const a1 = randInt(9, 17);
        const a2 = a1 + pick([4, 5, 6]);
        const b1 = randInt(16, 25);
        const b2 = b1 + pick([4, 5, 6]);
        const ans = fn(b2);
        const { options, answer } = makeNumericOptions(ans, [-6, -4, -2, 2, 4, 6]);
        return {
          id: 'gen-box-af52-' + Date.now() + '-' + idx + '-' + randInt(10, 99),
          subtest: 'TIU',
          hint: 'Bandingkan kolom kiri ke kolom kanan pada Kotak I (pola kali lalu tambah/kurang), lalu terapkan persis sama ke Kotak II!',
          stemHtml: `
            <p class="font-medium">Perhatikan hubungan bilangan pada <strong>Kotak I</strong>. Gunakan pola yang sama untuk menentukan nilai <strong>?</strong> pada <strong>Kotak II</strong>!</p>
            <div class="flex flex-wrap gap-6 pt-1">
              <div>
                <div class="text-xs font-semibold text-slate-500 mb-1">Kotak I</div>
                <table class="math-box">
                  <tr><td>${a1}</td><td>${fn(a1)}</td></tr>
                  <tr><td>${a2}</td><td>${fn(a2)}</td></tr>
                </table>
              </div>
              <div>
                <div class="text-xs font-semibold text-slate-500 mb-1">Kotak II</div>
                <table class="math-box">
                  <tr><td>${b1}</td><td>${fn(b1)}</td></tr>
                  <tr><td>${b2}</td><td class="unknown">?</td></tr>
                </table>
              </div>
            </div>
          `,
          options,
          answer,
          trick: `Pola Kotak I: Kolom Kanan = (${mult} × Kolom Kiri) + ${shift}. Cek: (${mult}×${a1})+${shift}=${fn(a1)}, (${mult}×${a2})+${shift}=${fn(a2)}. Pada Kotak II: (${mult}×${b1})+${shift}=${fn(b1)}, maka ? = (${mult}×${b2}) + ${shift} = ${ans}.`,
          trap: 'Mencari selisih vertikal semata tanpa menguji apakah selisih baris di Kotak II ikut berubah secara proporsional.'
        };
      }
      if (type === 7) {
        // HOTS: Tabel 4x4 (Kolom 4 = (K1 × K2) ± K3)
        const minus = Math.random() < 0.5;
        const sgn = minus ? '−' : '+';
        const calc = (x, y, z) => minus ? x * y - z : x * y + z;
        const rows = [];
        for (let r = 0; r < 4; r++) {
          const x = randInt(3, 9);
          const y = randInt(4, 9);
          const z = randInt(3, 12);
          rows.push([x, y, z, calc(x, y, z)]);
        }
        const ans = rows[3][3];
        const { options, answer } = makeNumericOptions(ans, [-5, -3, -2, 2, 3, 5]);
        return {
          id: 'gen-box-af51-' + Date.now() + '-' + idx + '-' + randInt(10, 99),
          subtest: 'TIU',
          hint: 'Uji hubungan antar-kolom pada Baris 1, 2, dan 3: gabungkan Kolom 1 × Kolom 2 lalu tambah/kurang Kolom 3 untuk menghasilkan Kolom 4.',
          stemHtml: `
            <p class="font-medium">Tentukan nilai <strong>?</strong> pada tabel 4×4 berikut berdasarkan pola konsisten pada tiga baris pertama!</p>
            <table class="math-box">
              <tr><th>K1</th><th>K2</th><th>K3</th><th>K4</th></tr>
              <tr><td>${rows[0][0]}</td><td>${rows[0][1]}</td><td>${rows[0][2]}</td><td>${rows[0][3]}</td></tr>
              <tr><td>${rows[1][0]}</td><td>${rows[1][1]}</td><td>${rows[1][2]}</td><td>${rows[1][3]}</td></tr>
              <tr><td>${rows[2][0]}</td><td>${rows[2][1]}</td><td>${rows[2][2]}</td><td>${rows[2][3]}</td></tr>
              <tr><td>${rows[3][0]}</td><td>${rows[3][1]}</td><td>${rows[3][2]}</td><td class="unknown">?</td></tr>
            </table>
          `,
          options,
          answer,
          trick: `Pola tiap baris: K4 = (K1 × K2) ${sgn} K3. Cek Baris 1: (${rows[0][0]}×${rows[0][1]}) ${sgn} ${rows[0][2]} = ${rows[0][3]}. Maka Baris 4: (${rows[3][0]}×${rows[3][1]}) ${sgn} ${rows[3][2]} = ${ans}.`,
          trap: 'Mencoba menjumlahkan kolom secara vertikal yang tidak membentuk pola konsisten sehingga membuang waktu.'
        };
      }
      if (type === 0) {
        // HOTS 2x2: Diagonal × k ± m (2 operasi simultan)
        const k = pick([4, 5, 6, 7]);
        const m = pick([3, 4, 5, 7]);
        const minus = Math.random() < 0.5;
        const fn = x => minus ? x * k - m : x * k + m;
        const sgn = minus ? '−' : '+';
        const a = randInt(4, 11);
        let b = randInt(5, 12); while (b === a) b = randInt(5, 12);
        let c = randInt(6, 13); while (c === a || c === b) c = randInt(6, 13);
        let d = randInt(5, 12); while (d === c) d = randInt(5, 12);
        const ans = fn(c);
        const { options, answer } = makeNumericOptions(ans, [-4, -2, 2, 4, k, -k, m]);
        return {
          id: 'gen-box-' + Date.now() + '-' + idx,
          subtest: 'TIU',
          hint: 'Cek pola diagonal (silang), tapi kali ini disertai penggeseran konstanta (± m). Uji di kedua diagonal kotak contoh!',
          stemHtml: `
            <p class="font-medium">Tentukan nilai <strong>?</strong> pada kotak soal dengan menerapkan pola operasi dua tahap dari kotak contoh!</p>
            <div class="flex flex-wrap gap-6 pt-1">
              <div>
                <div class="text-xs font-semibold text-slate-500 mb-1">Kotak Contoh</div>
                <table class="math-box">
                  <tr><td>${a}</td><td>${b}</td></tr>
                  <tr><td>${fn(b)}</td><td>${fn(a)}</td></tr>
                </table>
              </div>
              <div>
                <div class="text-xs font-semibold text-slate-500 mb-1">Kotak Soal</div>
                <table class="math-box">
                  <tr><td>${c}</td><td>${d}</td></tr>
                  <tr><td>${fn(d)}</td><td class="unknown">?</td></tr>
                </table>
              </div>
            </div>
          `,
          options,
          answer,
          trick: `Pola Diagonal Dua Tahap = (angka silang × ${k}) ${sgn} ${m}. Cek contoh: (${b}×${k}) ${sgn} ${m} = ${fn(b)}, dan (${a}×${k}) ${sgn} ${m} = ${fn(a)}. Di kotak soal: (${d}×${k}) ${sgn} ${m} = ${fn(d)}, maka ? = (${c}×${k}) ${sgn} ${m} = ${ans}.`,
          trap: 'Berhenti mengira bukan pola diagonal hanya karena angka bawah tidak habis dibagi angka atas.'
        };
      } else if (type === 1) {
        // HOTS Tabel 3x3: c1² ± c2 (dengan posisi x di BARIS 1)
        const minus = Math.random() < 0.45;
        const sgn = minus ? '−' : '+';
        const calc = (x, y) => minus ? x * x - y : x * x + y;
        const r1 = [randInt(5, 9), randInt(4, 11)];
        let r2 = [randInt(6, 10), randInt(3, 12)]; while (r2[0] === r1[0]) r2[0] = randInt(6, 10);
        let r3 = [randInt(4, 9), randInt(3, 11)]; while (r3[0] === r1[0] || r3[0] === r2[0]) r3[0] = randInt(4, 9);
        const ans = calc(r1[0], r1[1]);
        const { options, answer } = makeNumericOptions(ans, [-3, -2, -1, 1, 2, 3, 5]);
        return {
          id: 'gen-tbl-' + Date.now() + '-' + idx,
          subtest: 'TIU',
          hint: 'Jangan terkecoh posisi x di baris pertama! Baca pola dari baris 2 dan baris 3 terlebih dahulu: uji (Kolom 1)² ± Kolom 2.',
          stemHtml: `
            <p class="font-medium">Perhatikan tabel angka HOTS berikut! Berapakah nilai <strong>x</strong>?</p>
            <table class="math-box">
              <tr><td>${r1[0]}</td><td>${r1[1]}</td><td class="unknown">x</td></tr>
              <tr><td>${r2[0]}</td><td>${r2[1]}</td><td>${calc(r2[0], r2[1])}</td></tr>
              <tr><td>${r3[0]}</td><td>${r3[1]}</td><td>${calc(r3[0], r3[1])}</td></tr>
            </table>
          `,
          options,
          answer,
          trick: `Baca dari baris 2 & 3: Kolom 3 = (Kolom 1)² ${sgn} Kolom 2. Baris 2: ${r2[0]}² ${sgn} ${r2[1]} = ${calc(r2[0], r2[1])}. Baris 3: ${r3[0]}² ${sgn} ${r3[1]} = ${calc(r3[0], r3[1])}. Maka x = ${r1[0]}² ${sgn} ${r1[1]} = ${ans}.`,
          trap: 'Mencari pola kolom atas-ke-bawah karena x diletakkan di baris 1 (jebakan khas TO BKN).'
        };
      } else if (type === 2) {
        // HOTS Tabel 3x3: (Kolom 1 × Kolom 2) − (Kolom 1 + Kolom 2)
        const calc = (a, b) => a * b - (a + b);
        const r1 = [randInt(5, 9), randInt(4, 8)];
        const r2 = [randInt(6, 10), randInt(5, 9)];
        const r3 = [randInt(4, 9), randInt(6, 10)];
        const ans = calc(r2[0], r2[1]);
        const { options, answer } = makeNumericOptions(ans, [-4, -2, 2, 4, 6, -6]);
        return {
          id: 'gen-tbl-' + Date.now() + '-' + idx,
          subtest: 'TIU',
          hint: 'Bandingkan hasil kali (K1 × K2) dengan angka di Kolom 3. Perhatikan selisihnya selalu sama dengan jumlah K1 + K2!',
          stemHtml: `
            <p class="font-medium">Tentukan nilai <strong>x</strong> yang memenuhi pola operasi antar-kolom pada tabel berikut:</p>
            <table class="math-box">
              <tr><td>${r1[0]}</td><td>${r1[1]}</td><td>${calc(r1[0], r1[1])}</td></tr>
              <tr><td>${r2[0]}</td><td>${r2[1]}</td><td class="unknown">x</td></tr>
              <tr><td>${r3[0]}</td><td>${r3[1]}</td><td>${calc(r3[0], r3[1])}</td></tr>
            </table>
          `,
          options,
          answer,
          trick: `Pola: (K1 × K2) − (K1 + K2). Cek Baris 1: (${r1[0]}×${r1[1]}) − (${r1[0]}+${r1[1]}) = ${r1[0]*r1[1]} − ${r1[0]+r1[1]} = ${calc(r1[0], r1[1])}. Baris 3: ${r3[0]*r3[1]} − ${r3[0]+r3[1]} = ${calc(r3[0], r3[1])}. Maka x = ${r2[0]*r2[1]} − ${r2[0]+r2[1]} = ${ans}.`,
          trap: 'Mengira pengurangnya konstanta tetap padahal pengurangnya bergantung pada (K1 + K2).'
        };
      } else if (type === 3) {
        // HOTS Tabel 3x3: (Kolom 1 − Kolom 2)² + c (atau |K1 - K2|² + K2)
        const c = pick([4, 5, 6, 7, 8]);
        const calc = (a, b) => (a - b) * (a - b) + c;
        const r1 = [randInt(9, 14), randInt(3, 6)];
        const r2 = [randInt(11, 16), randInt(4, 7)];
        const r3 = [randInt(8, 13), randInt(2, 5)];
        const ans = calc(r3[0], r3[1]);
        const { options, answer } = makeNumericOptions(ans, [-4, -2, -1, 2, 4, 6]);
        return {
          id: 'gen-tbl-' + Date.now() + '-' + idx,
          subtest: 'TIU',
          hint: 'Angka di Kolom 3 lebih kecil dari K1² tetapi tetap mirip kuadrat. Uji selisih (K1 − K2) lalu kuadratkan!',
          stemHtml: `
            <p class="font-medium">Berdasarkan pola bilangan pada tabel berikut, berapakah nilai <strong>x</strong>?</p>
            <table class="math-box">
              <tr><td>${r1[0]}</td><td>${r1[1]}</td><td>${calc(r1[0], r1[1])}</td></tr>
              <tr><td>${r2[0]}</td><td>${r2[1]}</td><td>${calc(r2[0], r2[1])}</td></tr>
              <tr><td>${r3[0]}</td><td>${r3[1]}</td><td class="unknown">x</td></tr>
            </table>
          `,
          options,
          answer,
          trick: `Pola: (K1 − K2)² + ${c}. Baris 1: (${r1[0]}−${r1[1]})² + ${c} = ${(r1[0]-r1[1])**2} + ${c} = ${calc(r1[0], r1[1])}. Baris 2: (${r2[0]}−${r2[1]})² + ${c} = ${calc(r2[0], r2[1])}. Maka x = (${r3[0]}−${r3[1]})² + ${c} = ${ans}.`,
          trap: 'Langsung mencoba K1×K2 atau K1² tanpa mengecek kuadrat selisih.'
        };
      } else if (type === 4) {
        // HOTS 2x2: Baris bawah kiri = (a + b) × k, kanan = |a² - b²| atau (a × b) + m
        const k = pick([3, 4, 5]);
        const a = randInt(5, 9), b = randInt(2, 4);
        const c = randInt(6, 10), d = randInt(2, 5);
        const ans = (c - d) * (c + d);
        const { options, answer } = makeNumericOptions(ans, [-6, -4, -2, 2, 4, 6]);
        return {
          id: 'gen-box-' + Date.now() + '-' + idx,
          subtest: 'TIU',
          hint: 'Perhatikan hubungan dua angka baris atas terhadap masing-masing sel di baris bawah: kiri = kelipatan jumlah, kanan = selisih kuadrat (a² − b²).',
          stemHtml: `
            <p class="font-medium">Kotak di bawah mengikuti aturan operasi gabungan dari baris atas ke baris bawah. Tentukan nilai <strong>?</strong>!</p>
            <div class="flex flex-wrap gap-6 pt-1">
              <div>
                <div class="text-xs font-semibold text-slate-500 mb-1">Kotak Contoh</div>
                <table class="math-box">
                  <tr><td>${a}</td><td>${b}</td></tr>
                  <tr><td>${(a + b) * k}</td><td>${a * a - b * b}</td></tr>
                </table>
              </div>
              <div>
                <div class="text-xs font-semibold text-slate-500 mb-1">Kotak Soal</div>
                <table class="math-box">
                  <tr><td>${c}</td><td>${d}</td></tr>
                  <tr><td>${(c + d) * k}</td><td class="unknown">?</td></tr>
                </table>
              </div>
            </div>
          `,
          options,
          answer,
          trick: `Kiri bawah = (a + b) × ${k}; Kanan bawah = a² − b² = (a − b)(a + b). Cek contoh: ${a}² − ${b}² = ${a*a} − ${b*b} = ${a*a - b*b}. Maka ? = ${c}² − ${d}² = ${c*c} − ${d*d} = ${ans}.`,
          trap: 'Mengira sel kanan bawah mengikuti pengali yang sama dengan sel kiri bawah.'
        };
      } else {
        // HOTS Tabel 3x3: Kolom 2 = (Kolom 1 + Kolom 3) ÷ k (pola menyamping ke tengah!)
        const k = pick([2, 3, 4]);
        const m1 = randInt(7, 15), m2 = randInt(8, 16), m3 = randInt(9, 17);
        const c1_1 = randInt(5, 15), c1_3 = m1 * k - c1_1;
        const c2_1 = randInt(6, 16), c2_3 = m2 * k - c2_1;
        const c3_1 = randInt(7, 17), c3_3 = m3 * k - c3_1;
        const ans = m3;
        const { options, answer } = makeNumericOptions(ans, [-3, -2, -1, 1, 2, 3, 4]);
        return {
          id: 'gen-tbl-' + Date.now() + '-' + idx,
          subtest: 'TIU',
          hint: 'Angka di KOLOM TENGAH jauh lebih kecil daripada tepi kiri & kanan. Uji (Kolom 1 + Kolom 3) ÷ konstanta!',
          stemHtml: `
            <p class="font-medium">Perhatikan tabel berikut! Nilai <strong>x</strong> berada di kolom tengah. Tentukan nilai <strong>x</strong>!</p>
            <table class="math-box">
              <tr><td>${c1_1}</td><td>${m1}</td><td>${c1_3}</td></tr>
              <tr><td>${c2_1}</td><td>${m2}</td><td>${c2_3}</td></tr>
              <tr><td>${c3_1}</td><td class="unknown">x</td><td>${c3_3}</td></tr>
            </table>
          `,
          options,
          answer,
          trick: `Pola mengarah ke tengah: Kolom 2 = (Kolom 1 + Kolom 3) ÷ ${k}. Baris 1: (${c1_1}+${c1_3}) ÷ ${k} = ${m1}. Baris 2: (${c2_1}+${c2_3}) ÷ ${k} = ${m2}. Maka x = (${c3_1}+${c3_3}) ÷ ${k} = ${ans}.`,
          trap: 'Terbiasa menganggap Kolom 3 selalu sebagai "hasil", padahal di soal BKN hasil bisa diletakkan di Kolom Tengah.'
        };
      }
    }

    function generateEquivOpQuestion(idx) {
      const mode = idx % 6;
      if (mode === 3) {
        // HOTS: Perkalian 4-digit setara (A × B = A' × B')
        const baseA = pick([1125, 1275, 1350, 1425, 1575, 1650, 1875]);
        const k = pick([2, 3, 4]);
        const baseB = pick([24, 36, 48, 60, 72]);
        const altA = Math.round(baseA / 3) * 3 === baseA && k === 3 ? baseA / 3 : baseA * 2;
        const altB = Math.round(baseA / 3) * 3 === baseA && k === 3 ? baseB * 3 : baseB / 2;
        const exact = baseA * baseB;
        const d1 = `${fmtNum(altA)} × ${fmtNum(altB)}`;
        const wrongs = [
          `${fmtNum(altA + 50)} × ${fmtNum(altB)}`,
          `${fmtNum(altA)} × ${fmtNum(altB + 2)}`,
          `${fmtNum(baseA + 125)} × ${fmtNum(baseB - 4)}`,
          `${fmtNum(baseA - 75)} × ${fmtNum(baseB + 4)}`
        ];
        return shuffleQuestionOptions({
          id: 'gen-eq-af35-' + Date.now() + '-' + idx + '-' + randInt(10, 99),
          subtest: 'TIU',
          hint: 'Jangan hitung hasil akhir sampai tuntas! Faktorisasi kedua bilangan (bagi satu sisi dengan k, kalikan sisi lain dengan k) dan cek digit satuan.',
          stemHtml: `<p class="font-medium">Manakah operasi perkalian di bawah ini yang nilainya <strong>setara</strong> dengan <strong>${fmtNum(baseA)} × ${fmtNum(baseB)}</strong>?</p>`,
          options: [d1, ...wrongs],
          answer: 0,
          trick: `Gunakan sifat asosiatif tanpa menghitung ${fmtNum(exact)}: ubah ${fmtNum(baseA)} × ${fmtNum(baseB)} dengan mengalikan/membagi pasangan faktor secara seimbang → langsung cocok dengan ${d1}!`,
          trap: 'Menghitung perkalian susun ke bawah untuk kelima opsi sehingga habis lebih dari 2 menit.'
        });
      }
      if (mode === 4) {
        // HOTS: Pembagian 4-digit setara (Q = A ÷ B = C ÷ D)
        const q = pick([48, 52, 54, 56, 62, 64]);
        const b1 = pick([38, 42, 44, 46, 48]);
        let b2 = pick([36, 42, 46, 52, 54]);
        while (b2 === b1) b2 = pick([36, 42, 46, 52, 54]);
        const a1 = q * b1;
        const a2 = q * b2;
        const correctOpt = `${fmtNum(a2)} ÷ ${b2}`;
        const wrongs = [
          `${fmtNum(a2 + b2)} ÷ ${b2}`,
          `${fmtNum(a2 - b2)} ÷ ${b2}`,
          `${fmtNum(q * (b2 + 2) + 4)} ÷ ${b2 + 2}`,
          `${fmtNum(q * (b2 - 2) - 4)} ÷ ${b2 - 2}`
        ];
        return shuffleQuestionOptions({
          id: 'gen-eq-af36-' + Date.now() + '-' + idx + '-' + randInt(10, 99),
          subtest: 'TIU',
          hint: 'Cari hasil bagi bulat q dari soal terlebih dulu (gunakan digit satuan pembagi × satuan hasil = satuan yang dibagi), lalu uji q × pembagi opsi!',
          stemHtml: `<p class="font-medium">Operasi pembagian yang memiliki hasil <strong>sama</strong> dengan <strong>${fmtNum(a1)} ÷ ${b1}</strong> adalah ....</p>`,
          options: [correctOpt, ...wrongs],
          answer: 0,
          trick: `Hitung cepat ${fmtNum(a1)} ÷ ${b1} = ${q}. Lalu cek cepat dengan perkalian balik: ${q} × ${b2} = ${fmtNum(a2)} → langsung tepat di ${correctOpt}!`,
          trap: 'Membagi satu per satu kelima opsi pakai porogapit padahal cukup cek digit satuan dari q × pembagi.'
        });
      }
      if (mode === 5) {
        // EXACT Al Faiz TO #2 No. 41 + HOTS Estimasi Pecahan Besar & Desimal ((A × B) / C ≈ ?)
        const pairs = [
          { a: '736', b: '91', c: '1.080', approx: 60, clean: '(720 × 90) ÷ 1.080 = 60' },
          { a: '487', b: '61', c: '720', approx: 40, clean: '(480 × 60) ÷ 720 = 40' },
          { a: '644', b: '89', c: '720', approx: 80, clean: '(640 × 90) ÷ 720 = 80' },
          { a: '548', b: '59', c: '450', approx: 70, clean: '(540 × 60) ÷ 450 = 72 ≈ 70' },
          { a: '892', b: '49', c: '900', approx: 50, clean: '(900 × 50) ÷ 900 = 50' },
          { a: '128,4', b: '0,489', c: '1,003', approx: 60, clean: '(128 × 0,5) ÷ 1 = 64 ≈ 60' },
          { a: '241,2', b: '0,331', c: '0,996', approx: 80, clean: '(240 × 1/3) ÷ 1 = 80' },
          { a: '358,9', b: '0,498', c: '2,004', approx: 90, clean: '(360 × 0,5) ÷ 2 = 90' }
        ];
        const p = pick(pairs);
        const { options, answer } = makeNumericOptions(p.approx, [-20, -10, 10, 20, 30]);
        return {
          id: 'gen-eq-af41-' + Date.now() + '-' + idx + '-' + randInt(10, 99),
          subtest: 'TIU',
          clue1: 'Jangan hitung persis! Bulatkan pembilang dan penyebut ke kelipatan cantik yang mudah dicoret.',
          clue2: `Coba sederhanakan bentuk pendekatan: ${p.clean.split('=')[0].trim()}.`,
          hint: 'Gunakan pembulatan ke kelipatan cantik terdekat (pola Al Faiz TO #2 No. 41) sebelum mencoret faktor!',
          stemHtml: `<p class="font-medium">Nilai yang paling mendekati hasil perhitungan <strong>(${p.a} × ${p.b}) ÷ ${p.c}</strong> adalah ....</p>`,
          options,
          answer,
          trick: `Gunakan pendekatan kelipatan cantik: ${p.clean}. Jadi jawaban paling mendekati adalah ${p.approx}. Di soal pendekatan BKN, haram menghitung eksak manual!`,
          trap: 'Menghitung perkalian dan pembagian susun ke bawah secara eksak sehingga membuang lebih dari 90 detik.'
        };
      }
      if (mode === 0) {
        // HOTS HOTS: CAMPURAN KALI & BAGI DALAM 1 SOAL!
        const correctIsMul = Math.random() < 0.5;
        let correctText = '', trickTxt = '';
        const wrongTexts = [];
        const used = new Set();

        if (correctIsMul) {
          const ratios = [[2, 3], [3, 4], [4, 5], [3, 5], [5, 6]];
          const [p, q] = pick(ratios);
          const k1 = pick([9, 12, 14, 15, 18, 21]);
          const k2 = pick([15, 25, 30, 35, 45]);
          const a = p * k1, b = q * k2, c = q * k1, d = p * k2;
          correctText = `${fmtNum(a)} × ${fmtNum(b)} sama dengan ${fmtNum(c)} × ${fmtNum(d)}`;
          trickTxt = `Trik Rasio Silang Perkalian: ${a}:${c} = ${p}:${q} dan ${b}:${d} = ${q}:${p} (persis terbalik → hasil sama = ${fmtNum(a * b)}). Cek opsi pembagian cukup kalikan balik sisi bulat untuk langsung mencoretnya.`;
        } else {
          const Q = pick([32, 35, 36, 40, 42, 45, 48, 54]);
          const d1 = pick([24, 28, 32, 36, 42, 45]);
          const d2 = pick([20, 25, 30, 40, 50]);
          const n1 = Q * d1, n2 = Q * d2;
          correctText = `${fmtNum(n1)} ÷ ${d1} sama dengan ${fmtNum(n2)} ÷ ${d2}`;
          trickTxt = `Trik Kalikan Balik: Bagi dulu sisi bulat ${fmtNum(n2)} ÷ ${d2} = ${Q}, lalu uji balik ${d1} × ${Q} = ${fmtNum(n1)} (COCOK!).`;
        }
        used.add(correctText);

        // Build 2 wrong div + 2 wrong mul with close/tail-digit traps
        while (wrongTexts.length < 4) {
          const makeMul = wrongTexts.length % 2 === 0;
          if (makeMul) {
            const [wp, wq] = pick([[2, 3], [3, 4], [4, 5], [3, 5]]);
            const wk1 = pick([12, 16, 18, 24, 28]);
            const wk2 = pick([25, 35, 45, 55, 65]);
            const wa = wp * wk1, wb = wq * wk2;
            const wc = wq * wk1, wd = wp * wk2 + pick([5, 10, -5, -10]);
            if (wd > 10 && wa * wb !== wc * wd) {
              const txt = `${fmtNum(wa)} × ${fmtNum(wb)} sama dengan ${fmtNum(wc)} × ${fmtNum(wd)}`;
              if (!used.has(txt)) { used.add(txt); wrongTexts.push(txt); }
            }
          } else {
            const wQ1 = pick([28, 32, 35, 36, 40, 42, 45, 48]);
            const wQ2 = wQ1 + pick([-5, -4, -3, 3, 4, 5]);
            const wd1 = pick([24, 28, 32, 36, 42]);
            const wd2 = pick([20, 25, 30, 35, 40]);
            if (wQ2 > 15 && wd1 !== wd2) {
              const txt = `${fmtNum(wQ1 * wd1)} ÷ ${wd1} sama dengan ${fmtNum(wQ2 * wd2)} ÷ ${wd2}`;
              if (!used.has(txt)) { used.add(txt); wrongTexts.push(txt); }
            }
          }
        }
        const all = shuffle([correctText, ...wrongTexts]);
        return {
          id: 'gen-mix-' + Date.now() + '-' + idx,
          subtest: 'TIU',
          hint: 'Opsi mencampur KALI dan BAGI persis tipe CAT BKN! Cek perkalian pakai rasio silang, cek pembagian dengan bagi sisi bulat lalu kalikan balik.',
          stemHtml: `<p class="font-medium">Sebuah gudang logistik melakukan audit kapasitas peti dengan operasi pembagian (isi per peti) dan perkalian (total barang). Pasangan operasi yang menghasilkan <strong>nilai sama</strong> adalah ....</p>`,
          options: all,
          answer: all.indexOf(correctText),
          trick: trickTxt,
          trap: 'Menghitung satu per satu dari A sampai E pakai cara bersusun/porogapit sehingga waktu habis > 90 detik.'
        };
      } else if (mode === 1) {
        // HOTS PERSEN & PECAHAN ISTIMEWA BKN (37,5%, 62,5%, 12,5%, 16 2/3%, 87,5%)
        const specials = [
          { pct: '37,5%', num: 3, den: 8, base: 480, val: 180 },
          { pct: '62,5%', num: 5, den: 8, base: 320, val: 200 },
          { pct: '87,5%', num: 7, den: 8, base: 240, val: 210 },
          { pct: '12,5%', num: 1, den: 8, base: 720, val: 90 },
          { pct: '16⅔%', num: 1, den: 6, base: 540, val: 90 },
          { pct: '33⅓%', num: 1, den: 3, base: 450, val: 150 },
          { pct: '66⅔%', num: 2, den: 3, base: 360, val: 240 },
          { pct: '83⅓%', num: 5, den: 6, base: 240, val: 200 }
        ];
        const sp = pick(specials);
        const eqPairs = [
          { rhs: `25% × ${fmtNum(sp.val * 4)}`, ok: true },
          { rhs: `15% × ${fmtNum(Math.round(sp.val / 0.15))}`, ok: (sp.val * 100) % 15 === 0 },
          { rhs: `30% × ${fmtNum(Math.round(sp.val / 0.30))}`, ok: (sp.val * 100) % 30 === 0 },
          { rhs: `40% × ${fmtNum(Math.round(sp.val / 0.40))}`, ok: (sp.val * 100) % 40 === 0 }
        ].filter(x => x.ok);
        const chosenEq = pick(eqPairs);
        const correctText = `${sp.pct} × ${fmtNum(sp.base)} sama dengan ${chosenEq.rhs}`;
        const used = new Set([correctText]);
        const wrongs = [];
        const pool = shuffle(specials);
        for (const w of pool) {
          if (wrongs.length >= 4) break;
          const fakePct = pick([20, 25, 30, 40]);
          const delta = pick([-20, -10, 10, 20, 30]);
          const fakeBase = Math.round(((w.val + delta) * 100) / fakePct);
          const txt = `${w.pct} × ${fmtNum(w.base)} sama dengan ${fakePct}% × ${fmtNum(fakeBase)}`;
          if (!used.has(txt) && Math.abs(w.val - (fakePct * fakeBase) / 100) > 1) {
            used.add(txt);
            wrongs.push(txt);
          }
        }
        const all = shuffle([correctText, ...wrongs]);
        return {
          id: 'gen-pct-' + Date.now() + '-' + idx,
          subtest: 'TIU',
          hint: 'Ubah persen istimewa ke pecahan wajib hafal: 12,5%=1/8, 37,5%=3/8, 62,5%=5/8, 87,5%=7/8, 16⅔%=1/6, 33⅓%=1/3, 66⅔%=2/3, 83⅓%=5/6.',
          stemHtml: `<p class="font-medium">Manakah pasangan perhitungan <strong>persentase dan pecahan istimewa</strong> berikut yang menghasilkan nilai <strong>setara</strong>?</p>`,
          options: all,
          answer: all.indexOf(correctText),
          trick: `Ubah ${sp.pct} menjadi pecahan ${sp.num}/${sp.den}. Maka ${sp.num}/${sp.den} × ${fmtNum(sp.base)} = ${fmtNum(sp.val)}. Cocok persis dengan ${chosenEq.rhs} = ${fmtNum(sp.val)}!`,
          trap: 'Mengalikan desimal 0,375 atau 0,625 secara manual sehingga memakan waktu lama dan rawan geser koma.'
        };
      } else {
        // HOTS DESIMAL & KOMBINASI PERKALIAN 3 DIGIT (HOTS campuran)
        const ratios = [[3, 4], [4, 5], [5, 6], [3, 5], [7, 8]];
        const [p, q] = pick(ratios);
        const k1 = pick([18, 24, 32, 36, 42]);
        const k2 = pick([45, 55, 65, 75, 85]);
        const a = p * k1, b = q * k2, c = q * k1, d = p * k2;
        const correctText = `${(a / 10).toLocaleString('id-ID')} × ${fmtNum(b)} sama dengan ${(c / 10).toLocaleString('id-ID')} × ${fmtNum(d)}`;
        const used = new Set([correctText]);
        const wrongs = [];
        while (wrongs.length < 4) {
          const [wp, wq] = pick(ratios);
          const wk1 = pick([16, 22, 26, 34, 44]);
          const wk2 = pick([35, 45, 55, 65, 75]);
          const wa = wp * wk1, wb = wq * wk2;
          const wc = wq * wk1, wd = wp * wk2 + pick([5, -5, 10, -10]);
          if (wd > 15 && wa * wb !== wc * wd) {
            const txt = `${(wa / 10).toLocaleString('id-ID')} × ${fmtNum(wb)} sama dengan ${(wc / 10).toLocaleString('id-ID')} × ${fmtNum(wd)}`;
            if (!used.has(txt)) { used.add(txt); wrongs.push(txt); }
          }
        }
        const all = shuffle([correctText, ...wrongs]);
        return {
          id: 'gen-dec-' + Date.now() + '-' + idx,
          subtest: 'TIU',
          hint: 'Abaikan tanda koma (sama-sama 1 angka di belakang koma di kiri & kanan!), lalu cek rasio silang p:q vs q:p.',
          stemHtml: `<p class="font-medium">Pada perhitungan volume pengadaan barang berskala desimal, pasangan perkalian manakah yang menghasilkan total <strong>sama persis</strong>?</p>`,
          options: all,
          answer: all.indexOf(correctText),
          trick: `Hilangkan koma dulu (kali 10 kedua sisi). Rasio ${a}:${c} = ${p}:${q}, sedangkan ${b}:${d} = ${q}:${p}. Karena rasio tepat berkebalikan, hasil kalinya pasti sama (${fmtNum((a * b) / 10)}).`,
          trap: 'Panik melihat bilangan desimal lalu menghitung perkalian 3-digit bersusun.'
        };
      }
    }

    function generateSeriesQuestion(idx) {
      const kind = idx % 7;
      if (kind === 6) {
        // HOTS 3-Larik (Triple-Track) dengan 2 suku yang dicari sekaligus!
        const a0 = randInt(5, 14), da = pick([3, 4, 5]);
        const b0 = randInt(40, 60), db = pick([-3, -4, -5]);
        const c0 = randInt(2, 5);
        const seq = [
          a0, b0, c0,
          a0 + da, b0 + db, c0 * 2,
          a0 + 2 * da, b0 + 2 * db, c0 * 4
        ];
        const next1 = a0 + 3 * da;
        const next2 = b0 + 3 * db;
        const ansStr = `${next1} dan ${next2}`;
        const wrongs = [
          `${next1 + da} dan ${next2}`,
          `${next1} dan ${next2 - db}`,
          `${next1 - 2} dan ${next2 + 2}`,
          `${next1 + 2} dan ${next2 - 2}`
        ];
        return shuffleQuestionOptions({
          id: 'gen-ser-3track-' + Date.now() + '-' + idx + '-' + randInt(10, 99),
          subtest: 'TIU',
          hint: 'Jika selisih antar-suku berdekatan tampak kacau (naik-turun drastis), langsung uji pola lompat 2 (3 larik terpisah: suku 1-4-7, 2-5-8, 3-6-9)!',
          stemHtml: `<p class="font-medium">Tentukan dua bilangan berikutnya untuk melengkapi deret berikut:<br><span class="inline-block mt-2 px-3 py-1.5 rounded-lg bg-slate-100 font-mono font-bold text-slate-900">${seq.join(', ')}, ..., ...</span></p>`,
          options: [ansStr, ...wrongs],
          answer: 0,
          trick: `Deret 3 Larik: Larik 1 (suku 1,4,7,10) naik +${da} → ${a0 + 2 * da} + ${da} = ${next1}. Larik 2 (suku 2,5,8,11) turun ${db} → ${b0 + 2 * db} ${db} = ${next2}. (Larik 3 kali 2). Jadi jawabannya ${ansStr}.`,
          trap: 'Mencari pola 1 larik atau 2 larik sehingga bingung dengan lonjakan angka dari larik ketiga.'
        });
      }
      if (kind === 5) {
        // HOTS: Tabel Suku ke-6..9 beda bertingkat -> cari Suku ke-12!
        const s6 = randInt(32, 52);
        const d0 = randInt(11, 17);
        const inc = pick([1, 2]);
        const s7 = s6 + d0;
        const s8 = s7 + (d0 + inc);
        const s9 = s8 + (d0 + 2 * inc);
        const s10 = s9 + (d0 + 3 * inc);
        const s11 = s10 + (d0 + 4 * inc);
        const s12 = s11 + (d0 + 5 * inc);
        const { options, answer } = makeNumericOptions(s12, [-4, -2, 2, 4, 6]);
        return {
          id: 'gen-ser-af46-' + Date.now() + '-' + idx + '-' + randInt(10, 99),
          subtest: 'TIU',
          hint: 'Cari selisih antar-suku (S7−S6, S8−S7, S9−S8). Jika selisihnya naik konstan (deret bertingkat 2), lanjutkan hingga Suku ke-12 dengan teliti!',
          stemHtml: `
            <p class="font-medium">Perhatikan tabel pola bilangan berikut. Tentukan nilai <strong>Suku ke-12</strong>!</p>
            <table class="math-box">
              <tr><th>Suku ke-</th><td>6</td><td>7</td><td>8</td><td>9</td><td>...</td><td class="unknown">12</td></tr>
              <tr><th>Nilai</th><td>${s6}</td><td>${s7}</td><td>${s8}</td><td>${s9}</td><td>...</td><td class="unknown">?</td></tr>
            </table>
          `,
          options,
          answer,
          trick: `Cek beda: S6→S7 (+${d0}), S7→S8 (+${d0 + inc}), S8→S9 (+${d0 + 2 * inc}) → naik konstan +${inc}. Lanjut: S10 = ${s9}+${d0 + 3 * inc} = ${s10}; S11 = ${s10}+${d0 + 4 * inc} = ${s11}; S12 = ${s11}+${d0 + 5 * inc} = ${s12}.`,
          trap: 'Berhenti menghitung di Suku ke-11 atau salah menjumlahkan kenaikan beda tingkat-2 sehingga meleset ±2 hingga ±4.'
        };
      }
      if (kind === 0) {
        // HOTS 2 LARIK CAMPURAN (Tanya 2 angka sekaligus: ..., ...)
        const a1 = randInt(3, 7);
        const seqA = [a1, a1 * 2, a1 * 4, a1 * 8];
        const b1 = randInt(55, 85), db = pick([-7, -9, -11, -13]);
        const seqB = [b1, b1 + db, b1 + 2 * db, b1 + 3 * db];
        const seq = [seqA[0], seqB[0], seqA[1], seqB[1], seqA[2], seqB[2]];
        const ans1 = seqA[3], ans2 = seqB[3];
        const correctText = `${ans1} dan ${ans2}`;
        const wrongs = [
          `${ans2} dan ${ans1}`, // Jebakan FR BKN: angka benar 100% tapi urutan ditukar!
          `${ans1} dan ${ans2 + Math.abs(db)}`,
          `${ans1 - a1 * 2} dan ${ans2}`,
          `${ans1 + a1 * 2} dan ${ans2}`
        ];
        const uniqueWrongs = [];
        const seenOpt = new Set([correctText]);
        for (const w of wrongs) {
          if (!seenOpt.has(w)) { seenOpt.add(w); uniqueWrongs.push(w); }
        }
        let padStep = 1;
        while (uniqueWrongs.length < 4) {
          const cand = `${ans1 + padStep * 2} dan ${ans2 - padStep}`;
          if (!seenOpt.has(cand)) { seenOpt.add(cand); uniqueWrongs.push(cand); }
          padStep += 1;
        }
        const all = shuffle([correctText, ...uniqueWrongs]);
        return {
          id: 'gen-ser-' + Date.now() + '-' + idx,
          subtest: 'TIU',
          hint: 'Deret naik-turun drastis + menanyakan 2 suku sekaligus = hampir pasti 2 larik! Pisahkan suku ganjil (1,3,5,7) dan genap (2,4,6,8).',
          stemHtml: `
            <p class="font-medium">Tentukan <strong>dua bilangan berikutnya</strong> yang tepat untuk melengkapi deret berikut:</p>
            <div class="text-lg font-extrabold tracking-wide bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900">
              ${seq.join(' , ')} , <span class="text-[#1D56E8]">...</span> , <span class="text-[#1D56E8]">...</span>
            </div>
          `,
          options: all,
          answer: all.indexOf(correctText),
          trick: `Larik Ganjil (×2): ${seqA.slice(0, 3).join(', ')} → ${ans1}. Larik Genap (${db}): ${seqB.slice(0, 3).join(', ')} → ${ans2}. Jadi jawabannya ${correctText}.`,
          trap: 'Mencari selisih antar suku bersebelahan pada deret campuran geometri & aritmetika.'
        };
      } else if (kind === 1) {
        // HOTS OPERASI BERGANTIAN (×2, −c, ×2, −c)
        const c = pick([3, 4, 5, 7]);
        const s0 = randInt(c + 2, c + 6);
        const seq = [s0];
        for (let i = 0; i < 5; i++) {
          const prev = seq[seq.length - 1];
          seq.push(i % 2 === 0 ? prev * 2 : prev - c);
        }
        const ans = seq[5] * 2;
        const { options, answer } = makeNumericOptions(ans, [-c, -2, 2, c, 4, -4]);
        return {
          id: 'gen-ser-' + Date.now() + '-' + idx,
          subtest: 'TIU',
          hint: 'Jika deret melonjak dua kali lipat lalu turun tipis secara bergantian, langsung cek pola operasi (×2, −c, ×2, −c).',
          stemHtml: `
            <p class="font-medium">Tentukan bilangan berikutnya yang tepat pada deret berpola operasi bergantian ini:</p>
            <div class="text-lg font-extrabold tracking-wide bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900">
              ${seq.join(' , ')} , <span class="text-[#1D56E8]">...</span>
            </div>
          `,
          options,
          answer,
          trick: `Pola bergantian (×2, −${c}): ${seq[0]} →(×2) ${seq[1]} →(−${c}) ${seq[2]} →(×2) ${seq[3]} →(−${c}) ${seq[4]} →(×2) ${seq[5]} → tunggu: langkah ke-5 adalah (−${c}), maka langkah ke-6 adalah ×2 → ${seq[5]} × 2 = ${ans}.`,
          trap: 'Salah giliran operasi (malah mengurangi lagi saat seharusnya mengali 2).'
        };
      } else if (kind === 2) {
        // HOTS FIBONACCI MODIFIKASI (Un = Un-1 + Un-2 + k)
        const k = pick([1, 2, -1, -2]);
        const sgn = k > 0 ? `+ ${k}` : `− ${Math.abs(k)}`;
        const a = randInt(3, 6), b = randInt(5, 9);
        const seq = [a, b];
        for (let i = 0; i < 4; i++) {
          seq.push(seq[seq.length - 1] + seq[seq.length - 2] + k);
        }
        const ans = seq[seq.length - 1] + seq[seq.length - 2] + k;
        const { options, answer } = makeNumericOptions(ans, [-3, -2, -1, 1, 2, 3, 4]);
        return {
          id: 'gen-ser-' + Date.now() + '-' + idx,
          subtest: 'TIU',
          hint: 'Selisih antar suku terlihat meniru deret aslinya sendiri → ciri khas Fibonacci atau Fibonacci + konstanta!',
          stemHtml: `
            <p class="font-medium">Tentukan bilangan berikutnya pada deret berikut:</p>
            <div class="text-lg font-extrabold tracking-wide bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900">
              ${seq.join(' , ')} , <span class="text-[#1D56E8]">...</span>
            </div>
          `,
          options,
          answer,
          trick: `Pola Fibonacci Modifikasi (Uₙ = Uₙ₋₁ + Uₙ₋₂ ${sgn}): ${seq[0]}+${seq[1]} ${sgn} = ${seq[2]}, ${seq[1]}+${seq[2]} ${sgn} = ${seq[3]}, dst. Maka berikutnya = ${seq[4]} + ${seq[5]} ${sgn} = ${ans}.`,
          trap: 'Menjumlahkan 2 suku terakhir secara murni tanpa menyadari ada konstanta penggeser (' + sgn + ').'
        };
      } else if (kind === 3) {
        // HOTS DERET PECAHAN (Pembilang & Penyebut beda pola!)
        const p0 = randInt(2, 5), dp = pick([3, 4, 5]);
        const q0 = randInt(3, 6), dq = pick([2, 3]);
        const frac = (i) => `${p0 + i * dp}/${q0 + i * i + i * dq}`;
        const shown = [0, 1, 2, 3, 4].map(i => frac(i));
        const ansNum = p0 + 5 * dp;
        const ansDen = q0 + 25 + 5 * dq;
        const correctText = `${ansNum}/${ansDen}`;
        const wrongs = [
          `${ansNum}/${ansDen - 2}`,
          `${ansNum + dp}/${ansDen}`,
          `${ansNum - 1}/${ansDen + 2}`,
          `${ansNum}/${ansDen + 4}`
        ];
        const all = shuffle([correctText, ...wrongs]);
        return {
          id: 'gen-ser-' + Date.now() + '-' + idx,
          subtest: 'TIU',
          hint: 'Jangan pernah samakan penyebut! Pecah menjadi 2 deret terpisah: deret PEMBILANG (atas) dan deret PENYEBUT (bawah).',
          stemHtml: `
            <p class="font-medium">Tentukan pecahan berikutnya yang tepat untuk melengkapi deret pecahan berikut:</p>
            <div class="text-lg font-extrabold tracking-wide bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900">
              ${shown.join(' , ')} , <span class="text-[#1D56E8]">...</span>
            </div>
          `,
          options: all,
          answer: all.indexOf(correctText),
          trick: `Pisahkan atas & bawah! Pembilang selalu +${dp} → ${p0 + 4*dp} + ${dp} = ${ansNum}. Penyebut bertingkat (+${1+dq}, +${3+dq}, +${5+dq}, +${7+dq}, +${9+dq}) → ${q0 + 16 + 4*dq} + ${9+dq} = ${ansDen}. Jawab: ${correctText}.`,
          trap: 'Mencoba mengubah pecahan menjadi desimal sehingga polanya hilang.'
        };
      } else {
        // HOTS TABEL DERET KUADRATIK SUKU KE-n (Format 2026)
        const a = pick([1, 2]), b = pick([1, 2, 3]), c = randInt(2, 7);
        const fn = n => a * n * n + b * n + c;
        const targetN = pick([7, 8]);
        const ans = fn(targetN);
        const { options, answer } = makeNumericOptions(ans, [-6, -4, -2, 2, 4, 6]);
        const rows = [1, 2, 3, 4, 5].map(n => `<tr><td>${n}</td><td>${fn(n)}</td></tr>`).join('');
        return {
          id: 'gen-ser-' + Date.now() + '-' + idx,
          subtest: 'TIU',
          hint: 'Ini BUKAN aritmetika biasa! Cek selisih tingkat 1, lalu cek selisih tingkat 2 (selalu konstan +' + (2 * a) + ').',
          stemHtml: `
            <p class="font-medium">Perhatikan tabel pola bilangan non-linear berikut! Berapakah nilai pada <strong>Suku ke-${targetN}</strong>?</p>
            <table class="math-box text-sm">
              <tr><th>Suku ke-n</th><th>Nilai Uₙ</th></tr>
              ${rows}
            </table>
          `,
          options,
          answer,
          trick: `Beda tingkat 1 naik konstan +${2 * a} tiap langkah (beda Suku 4→5 adalah ${fn(5) - fn(4)}). Lanjut: Suku 6 = ${fn(5)} + ${fn(6) - fn(5)} = ${fn(6)}; Suku 7 = ${fn(6)} + ${fn(7) - fn(6)} = ${fn(7)}${targetN === 8 ? `; Suku 8 = ${fn(7)} + ${fn(8) - fn(7)} = ${fn(8)}` : ''}.`,
          trap: 'Langsung memakai rumus linear U₁ + (n−1)b tanpa mengecek bahwa selisihnya terus membesar.'
        };
      }
    }

    // =========================================================================
    // PROCEDURAL HOTS SVG GENERATOR: PENALARAN MATRIKS FIGURAL 3×3 (BARU 2026)
    // =========================================================================
    function renderFigCellSvg(spec) {
      // spec: { shape: 'tri'|'sq'|'hex'|'dia', fill: 'none'|'solid'|'stripe', rot: deg, dotPos: 0..3 (-1 none), lines: [bits] }
      const size = 72;
      const cx = 36, cy = 36;
      let inner = '';

      if (spec.mode === 'xor') {
        // 8-segment star/box XOR pattern
        const segs = [
          `<line x1="16" y1="16" x2="56" y2="16" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round"/>`, // 0 top
          `<line x1="56" y1="16" x2="56" y2="56" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round"/>`, // 1 right
          `<line x1="16" y1="56" x2="56" y2="56" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round"/>`, // 2 bottom
          `<line x1="16" y1="16" x2="16" y2="56" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round"/>`, // 3 left
          `<line x1="16" y1="16" x2="56" y2="56" stroke="#b91c1c" stroke-width="2.8" stroke-linecap="round"/>`, // 4 diag1
          `<line x1="56" y1="16" x2="16" y2="56" stroke="#b91c1c" stroke-width="2.8" stroke-linecap="round"/>`, // 5 diag2
          `<line x1="36" y1="12" x2="36" y2="60" stroke="#0f766e" stroke-width="2.8" stroke-linecap="round"/>`, // 6 vert
          `<line x1="12" y1="36" x2="60" y2="36" stroke="#0f766e" stroke-width="2.8" stroke-linecap="round"/>`  // 7 horiz
        ];
        inner += `<circle cx="36" cy="36" r="3" fill="#64748b"/>`;
        spec.bits.forEach((b, i) => { if (b) inner += segs[i]; });
      } else {
        const fillVal = spec.fill === 'solid' ? '#1e293b' : (spec.fill === 'accent' ? '#b91c1c' : '#ffffff');
        const strokeVal = spec.fill === 'accent' ? '#7f1d1d' : '#1e293b';
        let shapeEl = '';
        if (spec.shape === 'tri') {
          shapeEl = `<polygon points="36,15 55,51 17,51" fill="${fillVal}" stroke="${strokeVal}" stroke-width="2.6"/>`;
        } else if (spec.shape === 'sq') {
          shapeEl = `<rect x="19" y="19" width="34" height="34" fill="${fillVal}" stroke="${strokeVal}" stroke-width="2.6"/>`;
        } else if (spec.shape === 'dia') {
          shapeEl = `<polygon points="36,14 57,36 36,58 15,36" fill="${fillVal}" stroke="${strokeVal}" stroke-width="2.6"/>`;
        } else if (spec.shape === 'arrow') {
          shapeEl = `<polygon points="36,12 52,32 42,32 42,56 30,56 30,32 20,32" fill="${fillVal}" stroke="${strokeVal}" stroke-width="2.4"/>`;
        }
        inner += `<g transform="rotate(${spec.rot || 0} ${cx} ${cy})">${shapeEl}</g>`;

        if (spec.dotPos !== undefined && spec.dotPos >= 0) {
          const coords = [[12, 12], [60, 12], [60, 60], [12, 60]];
          const [dx, dy] = coords[spec.dotPos % 4];
          inner += `<circle cx="${dx}" cy="${dy}" r="5.5" fill="#b91c1c" stroke="#ffffff" stroke-width="1.5"/>`;
        }
        if (spec.dotCount) {
          for (let k = 0; k < spec.dotCount; k++) {
            const x = 18 + k * 12;
            inner += `<circle cx="${x}" cy="64" r="3.2" fill="#0f172a"/>`;
          }
        }
      }

      return `<svg viewBox="0 0 ${size} ${size}" width="66" height="66" class="mx-auto block" aria-hidden="true">${inner}</svg>`;
    }

    function renderStripSvg(items) {
      // HOTS: 3 simbol berderet (tri/sq/circ) dengan fill hitam/putih
      const xs = [16, 40, 64];
      const parts = items.map((it, i) => {
        const cx = xs[i], cy = 40;
        const fill = it.filled ? '#1e293b' : '#ffffff';
        if (it.shape === 'tri') {
          return `<polygon points="${cx},${cy - 9} ${cx - 9},${cy + 8} ${cx + 9},${cy + 8}" fill="${fill}" stroke="#1e293b" stroke-width="2.2"/>`;
        }
        if (it.shape === 'sq') {
          return `<rect x="${cx - 8}" y="${cy - 8}" width="16" height="16" fill="${fill}" stroke="#1e293b" stroke-width="2.2"/>`;
        }
        return `<circle cx="${cx}" cy="${cy}" r="8" fill="${fill}" stroke="#1e293b" stroke-width="2.2"/>`;
      }).join('');
      return `<svg viewBox="0 0 80 80" class="w-16 h-16 mx-auto">${parts}</svg>`;
    }

    function renderDotClusterSvg(coords) {
      // HOTS: pola titik pada grid 3x3 (pencerminan horizontal)
      const pts = [18, 40, 62];
      const gridLines = `<rect x="8" y="8" width="64" height="64" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>`;
      const dots = coords.map(([r, c]) => `<circle cx="${pts[c]}" cy="${pts[r]}" r="6.2" fill="#1e293b"/>`).join('');
      return `<svg viewBox="0 0 80 80" class="w-16 h-16 mx-auto">${gridLines}${dots}</svg>`;
    }

    function renderMiniGridSvg(mask) {
      // HOTS: grid 3x3 mini dalam matriks 3x3 (aturan IRISAN / AND)
      let cells = '';
      for (let i = 0; i < 9; i++) {
        const r = Math.floor(i / 3), c = i % 3;
        const x = 10 + c * 20, y = 10 + r * 20;
        const active = (mask >> i) & 1;
        cells += `<rect x="${x}" y="${y}" width="19" height="19" fill="${active ? '#1e293b' : '#ffffff'}" stroke="#64748b" stroke-width="1.2"/>`;
      }
      return `<svg viewBox="0 0 80 80" class="w-16 h-16 mx-auto">${cells}</svg>`;
    }

    function generateMatrixFiguralQuestion(idx) {
      const ruleType = idx % 6;
      if (ruleType === 3) {
        // HOTS: 3 Simbol Berderet -> geser siklik 1 langkah + warna dibalik tiap kolom
        const shapes = shuffle(['tri', 'sq', 'circ']);
        const makeRow = (sOrder, f0) => {
          const c0 = sOrder.map((sh, i) => ({ shape: sh, filled: (i === f0) }));
          const c1 = [c0[2], c0[0], c0[1]].map(x => ({ shape: x.shape, filled: !x.filled }));
          const c2 = [c1[2], c1[0], c1[1]].map(x => ({ shape: x.shape, filled: !x.filled }));
          return [c0, c1, c2];
        };
        const r0 = makeRow(shapes, 0);
        const r1 = makeRow([shapes[1], shapes[2], shapes[0]], 1);
        const r2 = makeRow([shapes[2], shapes[0], shapes[1]], 2);
        const ans = r2[2];
        const d1 = ans.map(x => ({ shape: x.shape, filled: !x.filled }));
        const d2 = [ans[1], ans[2], ans[0]];
        const d3 = [ans[2], ans[0], ans[1]];
        const d4 = [ans[0], ans[2], ans[1]].map(x => ({ shape: x.shape, filled: !x.filled }));
        return shuffleQuestionOptions({
          id: 'gen-fig-af63-' + Date.now() + '-' + idx + '-' + randInt(10, 99),
          subtest: 'TIU',
          hint: 'Amati 2 aturan sekaligus dari kiri ke kanan: (1) urutan 3 simbol bergeser siklik 1 posisi ke kanan, (2) warna hitam↔putih tiap simbol dibalik!',
          stemHtml: `
            <p class="font-medium">Tentukan gambar yang tepat untuk mengisi kotak bertanda <strong>?</strong> pada matriks 3×3 berikut!</p>
            <table class="fig-matrix">
              <tr><td>${renderStripSvg(r0[0])}</td><td>${renderStripSvg(r0[1])}</td><td>${renderStripSvg(r0[2])}</td></tr>
              <tr><td>${renderStripSvg(r1[0])}</td><td>${renderStripSvg(r1[1])}</td><td>${renderStripSvg(r1[2])}</td></tr>
              <tr><td>${renderStripSvg(r2[0])}</td><td>${renderStripSvg(r2[1])}</td><td class="unknown">?</td></tr>
            </table>
          `,
          options: [renderStripSvg(ans), renderStripSvg(d1), renderStripSvg(d2), renderStripSvg(d3), renderStripSvg(d4)],
          answer: 0,
          isHtmlOptions: true,
          trick: 'Pola HOTS BKN: setiap melangkah ke kanan, ketiga simbol bergeser siklik 1 langkah ke kanan (simbol paling kanan pindah ke kiri) SEKALIGUS warna hitam-putih seluruh simbol dibalik.',
          trap: 'Hanya mengikuti pergeseran posisi simbol tapi lupa membalik warna hitam↔putihnya.'
        });
      }
      if (ruleType === 4) {
        // HOTS: Pola Titik (Dot Cluster) -> Kolom 3 = Pencerminan Horizontal dari Kolom 2!
        const mirrorH = coords => coords.map(([r, c]) => [r, 2 - c]);
        const mirrorV = coords => coords.map(([r, c]) => [2 - r, c]);
        const sets = [
          [[0,0],[1,0],[1,1],[2,2]],
          [[0,1],[0,2],[1,2],[2,0]],
          [[0,0],[0,1],[2,1],[2,2]],
          [[0,2],[1,0],[1,1],[2,1]],
          [[0,0],[1,1],[2,0],[2,2]]
        ];
        const chosen = shuffle(sets).slice(0, 3);
        const r0 = [mirrorV(chosen[0]), chosen[0], mirrorH(chosen[0])];
        const r1 = [mirrorV(chosen[1]), chosen[1], mirrorH(chosen[1])];
        const r2 = [mirrorV(chosen[2]), chosen[2], mirrorH(chosen[2])];
        const ans = r2[2];
        const ansSvg = renderDotClusterSvg(ans);
        const candCoords = [
          mirrorV(chosen[2]),
          chosen[2],
          chosen[2].map(([r, c]) => [2 - r, 2 - c]),
          chosen[2].map(([r, c]) => [c, r]),
          chosen[2].map(([r, c]) => [c, 2 - r]),
          chosen[2].map(([r, c]) => [2 - c, r]),
          [[0,0],[0,2],[1,1],[2,1]],
          [[0,1],[1,0],[2,1],[2,2]]
        ];
        const seenDot = new Set([ansSvg]);
        const dotOpts = [ansSvg];
        for (const coords of candCoords) {
          if (dotOpts.length >= 5) break;
          const svg = renderDotClusterSvg(coords);
          if (!seenDot.has(svg)) { seenDot.add(svg); dotOpts.push(svg); }
        }
        return shuffleQuestionOptions({
          id: 'gen-fig-af64-' + Date.now() + '-' + idx + '-' + randInt(10, 99),
          subtest: 'TIU',
          hint: 'Bandingkan Kolom 2 dan Kolom 3 pada Baris 1 dan 2: perhatikan sumbu cermin vertikal (kiri ↔ kanan)!',
          stemHtml: `
            <p class="font-medium">Tentukan pola titik yang tepat untuk menggantikan tanda <strong>?</strong> pada matriks 3×3 berikut!</p>
            <table class="fig-matrix">
              <tr><td>${renderDotClusterSvg(r0[0])}</td><td>${renderDotClusterSvg(r0[1])}</td><td>${renderDotClusterSvg(r0[2])}</td></tr>
              <tr><td>${renderDotClusterSvg(r1[0])}</td><td>${renderDotClusterSvg(r1[1])}</td><td>${renderDotClusterSvg(r1[2])}</td></tr>
              <tr><td>${renderDotClusterSvg(r2[0])}</td><td>${renderDotClusterSvg(r2[1])}</td><td class="unknown">?</td></tr>
            </table>
          `,
          options: dotOpts,
          answer: 0,
          isHtmlOptions: true,
          trick: 'Pola HOTS BKN: Kolom 3 adalah pencerminan horizontal (kiri↔kanan) dari Kolom 2 (sedangkan Kolom 1 adalah pencerminan atas↔bawah dari Kolom 2). Cerminkan Kolom 2 Baris 3 secara kiri↔kanan!',
          trap: 'Tertukar antara pencerminan horizontal (kiri↔kanan) dengan rotasi 180° atau pencerminan vertikal.'
        });
      }
      if (ruleType === 5) {
        // HOTS: Grid 3x3 Mini dalam Matriks 3x3 -> Aturan IRISAN (AND: K1 & K2 = K3)
        const genPair = () => {
          const common = shuffle([0,1,2,3,4,5,6,7,8]).slice(0, pick([2, 3]));
          const rest = [0,1,2,3,4,5,6,7,8].filter(x => !common.includes(x));
          const only1 = shuffle(rest).slice(0, 2);
          const only2 = rest.filter(x => !only1.includes(x)).slice(0, 2);
          let m1 = 0, m2 = 0, m3 = 0;
          common.forEach(i => { m1 |= (1 << i); m2 |= (1 << i); m3 |= (1 << i); });
          only1.forEach(i => { m1 |= (1 << i); });
          only2.forEach(i => { m2 |= (1 << i); });
          return [m1, m2, m3];
        };
        const r0 = genPair();
        const r1 = genPair();
        const r2 = genPair();
        const ans = r2[2];
        const xorMask = r2[0] ^ r2[1];
        const orMask = r2[0] | r2[1];
        const maskCands = [xorMask, orMask, ans ^ (1 << 4), ans ^ (1 << 0), ans ^ (1 << 8), ans ^ (1 << 2), ans ^ (1 << 6)];
        const seenMask = new Set([ans]);
        const gridOpts = [renderMiniGridSvg(ans)];
        for (const m of maskCands) {
          if (gridOpts.length >= 5) break;
          if (m > 0 && !seenMask.has(m)) { seenMask.add(m); gridOpts.push(renderMiniGridSvg(m)); }
        }
        return shuffleQuestionOptions({
          id: 'gen-fig-af65-' + Date.now() + '-' + idx + '-' + randInt(10, 99),
          subtest: 'TIU',
          hint: 'Tumpuk grid Kolom 1 dan Kolom 2 pada Baris 1 & 2! Cek apakah kotak hitam di Kolom 3 hanya berasal dari posisi yang SAMA-SAMA hitam (IRISAN/AND).',
          stemHtml: `
            <p class="font-medium">Tentukan pola kotak hitam yang tepat untuk mengisi tanda <strong>?</strong> pada matriks 3×3 berikut!</p>
            <table class="fig-matrix">
              <tr><td>${renderMiniGridSvg(r0[0])}</td><td>${renderMiniGridSvg(r0[1])}</td><td>${renderMiniGridSvg(r0[2])}</td></tr>
              <tr><td>${renderMiniGridSvg(r1[0])}</td><td>${renderMiniGridSvg(r1[1])}</td><td>${renderMiniGridSvg(r1[2])}</td></tr>
              <tr><td>${renderMiniGridSvg(r2[0])}</td><td>${renderMiniGridSvg(r2[1])}</td><td class="unknown">?</td></tr>
            </table>
          `,
          options: gridOpts,
          answer: 0,
          isHtmlOptions: true,
          trick: 'Aturan IRISAN / AND: kotak hitam yang tetap bertahan di Kolom 3 hanyalah kotak yang sama-sama hitam di Kolom 1 DAN Kolom 2.',
          trap: 'Mengira aturannya XOR (yang sama hilang) atau OR (gabungan semua kotak hitam).'
        });
      }
      if (ruleType === 0) {
        // RULE 1: LATIN SQUARE (3 Bentuk × 3 Isi) + ORBIT TITIK MERAH (+1 sudut tiap kolom & baris)
        const shapes = shuffle(['tri', 'sq', 'dia']);
        const fills = shuffle(['none', 'solid', 'accent']);
        const startDot = randInt(0, 3);
        const grid = [];
        for (let r = 0; r < 3; r++) {
          const row = [];
          for (let c = 0; c < 3; c++) {
            row.push({
              mode: 'shape',
              shape: shapes[(r + c) % 3],
              fill: fills[(r + 2 * c) % 3],
              rot: 0,
              dotPos: (startDot + r + c) % 4
            });
          }
          grid.push(row);
        }
        const ansSpec = grid[2][2];
        const distractors = [
          { ...ansSpec, dotPos: (ansSpec.dotPos + 1) % 4 },
          { ...ansSpec, fill: fills[(fills.indexOf(ansSpec.fill) + 1) % 3] },
          { ...ansSpec, shape: shapes[(shapes.indexOf(ansSpec.shape) + 1) % 3] },
          { ...ansSpec, dotPos: (ansSpec.dotPos + 2) % 4, fill: fills[(fills.indexOf(ansSpec.fill) + 2) % 3] }
        ];
        const allSpecs = shuffle([ansSpec, ...distractors]);
        const ansIdx = allSpecs.indexOf(ansSpec);
        const optHtmls = allSpecs.map(sp => `<div class="inline-flex items-center gap-3"><div class="border border-slate-300 rounded-lg p-1 bg-white">${renderFigCellSvg(sp)}</div><span class="text-xs text-slate-500 font-medium">Pola Matriks</span></div>`);

        const tblRows = grid.map((row, r) => `<tr>${row.map((cell, c) =>
          (r === 2 && c === 2) ? `<td class="unknown">?</td>` : `<td>${renderFigCellSvg(cell)}</td>`
        ).join('')}</tr>`).join('');

        return {
          id: 'gen-fig-' + Date.now() + '-' + idx,
          subtest: 'TIU',
          hint: 'Matriks 3×3 BKN selalu pakai 2–3 aturan sekaligus! Cek kelengkapan Bentuk (3 jenis/baris), Warna/Isi (3 jenis/baris), dan pergerakan Titik Merah searah jarum jam.',
          stemHtml: `
            <p class="font-medium"><strong>Penalaran Matriks 3×3 (Kisi-Kisi Baru 674/2026):</strong> Tentukan gambar yang tepat untuk melengkapi kotak <strong>?</strong>!</p>
            <table class="fig-matrix">${tblRows}</table>
          `,
          options: optHtmls,
          answer: ansIdx,
          trick: 'Tiga aturan simultan: (1) Tiap baris wajib berisi 3 bentuk berbeda (segitiga, persegi, belah ketupat); (2) Tiap baris wajib berisi 3 isi berbeda (putih, hitam, merah); (3) Titik merah bergeser 1 sudut searah jarum jam tiap melangkah ke kanan/bawah.',
          trap: 'Hanya mengecek bentuk dan warna lalu lupa mengecek posisi titik sudut yang ikut berotasi.'
        };
      } else if (ruleType === 1) {
        // RULE 2: ROTASI PANAH 90°/45° + PENJUMLAHAN TITIK (1, 2, 3)
        const stepRot = pick([90, -90]);
        const startRot = pick([0, 90, 180, 270]);
        const fillRow = shuffle(['none', 'solid', 'accent']);
        const grid = [];
        for (let r = 0; r < 3; r++) {
          const row = [];
          for (let c = 0; c < 3; c++) {
            row.push({
              mode: 'shape',
              shape: 'arrow',
              fill: fillRow[r],
              rot: (startRot + r * 90 + c * stepRot + 720) % 360,
              dotCount: ((r + c) % 3) + 1
            });
          }
          grid.push(row);
        }
        const ansSpec = grid[2][2];
        const distractors = [
          { ...ansSpec, rot: (ansSpec.rot + 90) % 360 },
          { ...ansSpec, rot: (ansSpec.rot + 180) % 360 },
          { ...ansSpec, dotCount: (ansSpec.dotCount % 3) + 1 },
          { ...ansSpec, fill: fillRow[0] }
        ];
        const allSpecs = shuffle([ansSpec, ...distractors]);
        const ansIdx = allSpecs.indexOf(ansSpec);
        const optHtmls = allSpecs.map(sp => `<div class="inline-flex items-center gap-3"><div class="border border-slate-300 rounded-lg p-1 bg-white">${renderFigCellSvg(sp)}</div><span class="text-xs text-slate-500 font-medium">Pola Rotasi</span></div>`);
        const tblRows = grid.map((row, r) => `<tr>${row.map((cell, c) =>
          (r === 2 && c === 2) ? `<td class="unknown">?</td>` : `<td>${renderFigCellSvg(cell)}</td>`
        ).join('')}</tr>`).join('');

        return {
          id: 'gen-fig-' + Date.now() + '-' + idx,
          subtest: 'TIU',
          hint: 'Perhatikan arah panah tiap pindah kolom (berputar ' + (stepRot > 0 ? 'searah' : 'berlawanan') + ' jarum jam 90°), warna tetap per baris, dan jumlah titik di bawah selalu memuat 1, 2, 3.',
          stemHtml: `
            <p class="font-medium"><strong>Penalaran Matriks 3×3:</strong> Amati rotasi arah, warna per baris, dan jumlah titik! Gambar manakah yang melengkapi <strong>?</strong>?</p>
            <table class="fig-matrix">${tblRows}</table>
          `,
          options: optHtmls,
          answer: ansIdx,
          trick: `Arah panah berputar ${stepRot > 0 ? '+90° (searah jarum jam)' : '−90° (berlawanan jarum jam)'} dari kiri ke kanan, warna konsisten di baris ke-3, dan jumlah titik di baris ke-3 melengkapi himpunan {1, 2, 3}.`,
          trap: 'Terkecoh arah rotasi berlawanan atau melewatkan jumlah titik kecil di bagian bawah.'
        };
      } else {
        // RULE 3: OPERASI XOR SEGMEN GARIS (Kolom 1 ⊕ Kolom 2 = Kolom 3)
        const randBits = () => {
          const b = Array.from({ length: 8 }, () => Math.random() < 0.5 ? 1 : 0);
          if (b.reduce((x, y) => x + y, 0) < 3) { b[0] = 1; b[4] = 1; b[6] = 1; }
          return b;
        };
        const xorBits = (a, b) => a.map((v, i) => v ^ b[i]);
        const grid = [];
        for (let r = 0; r < 3; r++) {
          const b1 = randBits();
          let b2 = randBits();
          let b3 = xorBits(b1, b2);
          if (b3.reduce((x, y) => x + y, 0) < 2) { b2[0] ^= 1; b2[2] ^= 1; b3 = xorBits(b1, b2); }
          grid.push([{ mode: 'xor', bits: b1 }, { mode: 'xor', bits: b2 }, { mode: 'xor', bits: b3 }]);
        }
        const ansSpec = grid[2][2];
        const flipOne = (bits, pos) => bits.map((v, i) => i === pos ? (v ^ 1) : v);
        const xorCandidates = [
          grid[2][0].bits.map((v, i) => v | grid[2][1].bits[i]), // OR trap!
          flipOne(ansSpec.bits, 0),
          flipOne(ansSpec.bits, 4),
          flipOne(flipOne(ansSpec.bits, 1), 6),
          flipOne(ansSpec.bits, 2),
          flipOne(ansSpec.bits, 5),
          flipOne(ansSpec.bits, 7),
          flipOne(flipOne(ansSpec.bits, 3), 4)
        ];
        const seenXor = new Set([ansSpec.bits.join('')]);
        const distractors = [];
        for (const cand of xorCandidates) {
          if (distractors.length >= 4) break;
          const key = cand.join('');
          if (!seenXor.has(key)) {
            seenXor.add(key);
            distractors.push({ mode: 'xor', bits: cand });
          }
        }
        const allSpecs = shuffle([ansSpec, ...distractors]);
        const ansIdx = allSpecs.indexOf(ansSpec);
        const optHtmls = allSpecs.map(sp => `<div class="inline-flex items-center gap-3"><div class="border border-slate-300 rounded-lg p-1 bg-white">${renderFigCellSvg(sp)}</div><span class="text-xs text-slate-500 font-medium">Pola Garis</span></div>`);
        const tblRows = grid.map((row, r) => `<tr>${row.map((cell, c) =>
          (r === 2 && c === 2) ? `<td class="unknown">?</td>` : `<td>${renderFigCellSvg(cell)}</td>`
        ).join('')}</tr>`).join('');

        return {
          id: 'gen-fig-' + Date.now() + '-' + idx,
          subtest: 'TIU',
          hint: 'Tumpuk Kolom 1 dan Kolom 2! Garis yang SAMA (muncul di keduanya) akan HILANG (aturan XOR), sedangkan garis yang hanya muncul sekali tetap bertahan di Kolom 3.',
          stemHtml: `
            <p class="font-medium"><strong>Penalaran Matriks 3×3 (Operasi Garis HOTS):</strong> Tentukan pola Kolom 3 pada baris terakhir (<strong>?</strong>)!</p>
            <table class="fig-matrix">${tblRows}</table>
          `,
          options: optHtmls,
          answer: ansIdx,
          trick: 'Aturan XOR (Tumpang-Tindih Saling Menghapus): Gabungkan Kolom 1 dan Kolom 2; garis yang muncul di KEDUANYA hilang, garis yang hanya ada di SALAH SATU dipertahankan di Kolom 3. Cukup cek 2 garis diagonal merah + 1 sisi tepi untuk langsung mengunci jawaban!',
          trap: 'Mengira aturannya penjumlahan biasa (OR / semua garis digabung) sehingga memilih opsi pengecoh yang terlalu penuh.'
        };
      }
    }

    function generateDSQuestion(idx) {
      const dsOpts = [
        'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.',
        'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.',
        'DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.',
        'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.',
        'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.'
      ];
      const type = idx % 7;
      if (type === 5) {
        // HOTS DS Geometri: Luas Persegi Panjang dari Keliling + Diagonal -> C!
        const triples = [[6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]];
        const [p, l, diag] = pick(triples);
        const kel = 2 * (p + l);
        const luas = p * l;
        return {
          id: 'gen-ds-geom-' + Date.now() + '-' + idx + '-' + randInt(10, 99),
          subtest: 'TIU',
          hint: 'Gunakan identitas aljabar (p + l)² = p² + l² + 2pl! Keliling memberi (p + l), diagonal memberi (p² + l²), sehingga luas pl bisa dicari tanpa mencari p dan l satu per satu.',
          stemHtml: `<p class="font-medium">Berapakah luas sebuah bidang tanah berbentuk persegi panjang?</p><div class="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1"><div><strong>(1)</strong> Keliling bidang tanah tersebut adalah ${kel} meter.</div><div><strong>(2)</strong> Panjang diagonal bidang tanah tersebut adalah ${diag} meter.</div></div>`,
          options: dsOpts,
          answer: 2,
          trick: '(1) saja: p + l = ' + (p + l) + ' (banyak pasangan mungkin). (2) saja: p² + l² = ' + (diag * diag) + ' (banyak pasangan mungkin). Bersama-sama: 2pl = (p+l)² − (p²+l²) = ' + ((p+l)**2) + ' − ' + (diag**2) + ' = ' + (2*luas) + ' ⇒ Luas = ' + luas + ' m² tunggal! Jawab: C.',
          trap: 'Mengira tidak cukup (E) karena malas menyelesaikan persamaan kuadrat untuk mencari p dan l.'
        };
      }
      if (type === 6) {
        // HOTS DS Statistika: Apakah rata-rata 4 bilangan > target?
        const avgTarget = pick([20, 25, 30]);
        const sum3 = avgTarget * 3 + pick([6, 9, 12]);
        const min4 = pick([avgTarget - 2, avgTarget, avgTarget + 2]);
        const totalMin = sum3 + min4;
        const ok = totalMin > avgTarget * 4;
        return {
          id: 'gen-ds-stat-' + Date.now() + '-' + idx + '-' + randInt(10, 99),
          subtest: 'TIU',
          hint: 'Ubah pertanyaan "rata-rata 4 bilangan > ' + avgTarget + '" menjadi "jumlah 4 bilangan > ' + (avgTarget * 4) + '" agar pengujian jauh lebih cepat!',
          stemHtml: `<p class="font-medium">Diketahui terdapat 4 bilangan positif yang tercatat dalam laporan evaluasi. Apakah <strong>rata-rata keempat bilangan tersebut lebih besar dari ${avgTarget}</strong>?</p><div class="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1"><div><strong>(1)</strong> Jumlah tiga bilangan terbesarnya adalah ${sum3}.</div><div><strong>(2)</strong> Bilangan terkecilnya lebih besar dari ${min4}.</div></div>`,
          options: dsOpts,
          answer: ok ? 2 : 4,
          trick: 'Target jumlah 4 bilangan > ' + (avgTarget * 4) + '. (1) saja tidak tahu bilangan ke-4 (bisa sangat kecil). (2) saja hanya tahu batas bawah bilangan terkecil. Gabungan (1)+(2): total > ' + sum3 + ' + ' + min4 + ' = ' + totalMin + (ok ? ' > ' + (avgTarget * 4) + ' (PASTI YA → C).' : ' ≤ ' + (avgTarget * 4) + ' (bisa Ya atau Tidak → E).'),
          trap: 'Lupa mengalikan rata-rata dengan banyaknya data (4) sehingga salah membandingkan.'
        };
      }
      if (type === 0) {
        // HOTS: Apakah P > 2Q? (1) P^2 = a^2, (2) k^2 Q^2 = b^2 -> E!
        const a = pick([4, 5, 6, 8]);
        const b = pick([3, 4, 5]);
        const k = pick([4, 5, 6]);
        return {
          id: 'gen-ds-af47-' + Date.now() + '-' + idx + '-' + randInt(10, 99),
          subtest: 'TIU',
          hint: 'Waspada jebakan persamaan kuadrat! Persamaan kuadrat selalu punya akar positif DAN negatif (+ dan −).',
          stemHtml: `<p class="font-medium">Diketahui <strong>P</strong> dan <strong>Q</strong> adalah bilangan real. Apakah <strong>P &gt; 2Q</strong>?</p><div class="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1"><div><strong>(1)</strong> P² = ${a * a}</div><div><strong>(2)</strong> ${k * k}Q² = ${b * b}</div></div>`,
          options: dsOpts,
          answer: 4,
          trick: '(1) P = ±' + a + '. (2) Q = ±' + b + '/' + k + '. Jika P = +' + a + ', maka P > 2Q (Ya). Namun jika P = −' + a + ', maka P < 2Q (Tidak)! Karena jawaban bisa Ya atau Tidak meski keduanya digabung → (1) dan (2) TIDAK CUKUP (E).',
          trap: 'Langsung menganggap P = +' + a + ' tanpa menguji nilai negatif P = −' + a + '!'
        };
      }
      if (type === 1) {
        // HOTS: Proyek pekerja tanpa total panjang pagar -> E!
        const w1 = pick([6, 8, 10]);
        const w2 = w1 + pick([4, 6]);
        const d1 = pick([4, 5, 6]);
        const m1 = pick([120, 150, 180, 240]);
        return {
          id: 'gen-ds-af50-' + Date.now() + '-' + idx + '-' + randInt(10, 99),
          subtest: 'TIU',
          hint: 'Cek apakah TOTAL target pekerjaan seluruh proyek diketahui! Tanpa panjang total pagar, waktu penyelesaian proyek tidak bisa dihitung.',
          stemHtml: `<p class="font-medium">Berapa hari waktu yang dibutuhkan untuk menyelesaikan seluruh proyek pembangunan pagar taman kota tersebut?</p><div class="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1"><div><strong>(1)</strong> ${w1} pekerja mampu membangun ${m1} meter pagar dalam waktu ${d1} hari dengan kecepatan kerja sama.</div><div><strong>(2)</strong> Proyek tersebut akan dikerjakan oleh ${w2} pekerja sejak hari pertama.</div></div>`,
          options: dsOpts,
          answer: 4,
          trick: 'Pola HOTS BKN: Dari (1) kita tahu laju kerja per pekerja, dan dari (2) tahu jumlah pekerja. Namun PANJANG TOTAL pagar keseluruhan proyek tidak pernah disebutkan! Jadi (1) dan (2) tidak cukup (E).',
          trap: `Mengira ${m1} meter pada pernyataan (1) adalah total panjang seluruh proyek lalu menjawab C.`
        };
      }
      if (type === 2) {
        // HOTS: Kecepatan rata-rata perjalanan dengan jeda istirahat -> C!
        const dist = pick([150, 180, 210, 240]);
        const jam = pick([3, 4]);
        const rest = pick([30, 45, 60]);
        return {
          id: 'gen-ds-af44-' + Date.now() + '-' + idx + '-' + randInt(10, 99),
          subtest: 'TIU',
          hint: 'Untuk menghitung kecepatan rata-rata berkendara murni (v = s / t_gerak), kita perlu jarak DAN waktu tempuh efektif tanpa jeda istirahat.',
          stemHtml: `<p class="font-medium">Fajar menempuh perjalanan antarkota dari Kota A ke Kota B. Berapakah kecepatan rata-rata mobil Fajar <strong>selama melaju</strong>?</p><div class="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1"><div><strong>(1)</strong> Jarak Kota A ke Kota B adalah ${dist} km dan total waktu dari berangkat hingga tiba adalah ${jam} jam.</div><div><strong>(2)</strong> Di tengah perjalanan, Fajar berhenti istirahat selama ${rest} menit di rest area.</div></div>`,
          options: dsOpts,
          answer: 2,
          trick: '(1) saja belum cukup karena belum tahu berapa lama berhenti. (2) saja tidak punya jarak maupun total waktu. Bersama-sama (1)+(2), waktu melaju = ' + jam + ' jam − ' + rest + ' menit, sehingga v = ' + dist + ' / t_melaju dapat dihitung tunggal → C.',
          trap: 'Menganggap (1) saja sudah cukup dengan mengabaikan kalimat "selama melaju" atau potensi istirahat.'
        };
      }
      if (type === 3) {
        // HOTS: BBM Truk / Pakan Ikan Berbanding Lurus (info harga = distraktor!) -> A!
        const d1 = pick([60, 80, 90, 120]);
        const l1 = pick([10, 12, 15]);
        const d2 = d1 * pick([2, 3]) + d1 / 2;
        const harga = pick([10000, 12500, 13500]);
        return {
          id: 'gen-ds-af41-' + Date.now() + '-' + idx + '-' + randInt(10, 99),
          subtest: 'TIU',
          hint: 'Pertanyaan menanyakan LITER BBM, bukan rupiah biaya! Uji pernyataan (1) sendirian terlebih dulu.',
          stemHtml: `<p class="font-medium">Sebuah truk logistik akan menempuh jarak <strong>${fmtNum(d2)} km</strong> dengan konsumsi bahan bakar konstan. Berapa liter solar yang dibutuhkan?</p><div class="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1"><div><strong>(1)</strong> Untuk menempuh jarak ${d1} km, truk tersebut menghabiskan ${l1} liter solar.</div><div><strong>(2)</strong> Harga solar bersubsidi di rute tersebut adalah Rp${fmtNum(harga)} per liter.</div></div>`,
          options: dsOpts,
          answer: 0,
          trick: `Dari (1) saja langsung didapat rasio konsumsi (${d1} km / ${l1} L) sehingga kebutuhan untuk ${fmtNum(d2)} km langsung ketemu tunggal (${fmtNum((d2 / d1) * l1)} L). Pernyataan (2) soal harga tidak relevan untuk mencari liter → A.`,
          trap: 'Terkecoh menggabungkan (1) dan (2) padahal soal tidak menanyakan biaya rupiah.'
        };
      }
      // HOTS: Perbandingan Aljabar X = 2a - 6b - c vs Y = d
      const k = pick([4, 5, 6, 7]);
      const c = pick([1, 3, 5]);
      const valX = 2 * k - c;
      const valY = valX - pick([2, 3, 4]);
      return {
        id: 'gen-ds-af49-' + Date.now() + '-' + idx + '-' + randInt(10, 99),
        subtest: 'TIU',
        hint: 'Faktorkan X = 2a − 6b − ' + c + ' menjadi 2(a − 3b) − ' + c + '! Bandingkan langsung dengan nilai Y.',
        stemHtml: `<p class="font-medium">Diketahui <strong>X = 2a − 6b − ${c}</strong> dan <strong>Y = ${valY}</strong>. Jika diketahui <strong>a − 3b = ${k}</strong>, manakah hubungan yang benar antara X dan Y?</p>`,
        options: ['X > Y', 'X < Y', 'X = Y', 'X = 2Y', 'Hubungan antara X dan Y tidak dapat ditentukan.'],
        answer: 0,
        trick: `Pola HOTS BKN: Faktorkan X = 2(a − 3b) − ${c} = 2(${k}) − ${c} = ${valX}. Karena Y = ${valY}, jelas X > Y (${valX} > ${valY})!`,
        trap: 'Mengira tidak dapat ditentukan karena nilai a dan b masing-masing tidak diketahui, padahal X cukup butuh nilai (a − 3b).'
      };
    }

    // =========================================================================
    // CURATED HOTS BKN BANKS (10 SOAL PER TOPIK · 100% KEPMENPANRB 674/2026)
    // =========================================================================
    

    // =========================================================================
    // NEW v3.0 GENERATORS: AL FAIZ & KEPMENPANRB 674/2026 PATTERNS
    // =========================================================================

    function makeSignedNumericOptions(ans, offsets) {
      const set = new Set([ans]);
      const pool = shuffle(offsets);
      for (const off of pool) {
        if (set.size >= 5) break;
        const cand = ans + off;
        if (cand !== ans) set.add(cand);
      }
      let step = 1;
      while (set.size < 5) {
        set.add(ans + step * 11);
        step += 1;
      }
      const sorted = Array.from(set).sort((a, b) => a - b);
      return {
        options: sorted.map(x => (x < 0 ? "−" + fmtNum(Math.abs(x)) : fmtNum(x))),
        answer: sorted.indexOf(ans)
      };
    }

    // Wrap generateSeriesQuestion to include Pattern 7: Tabel Urutan Menurun hingga Negatif (TO Al Faiz No. 50)
    const _origGenerateSeriesQuestion = generateSeriesQuestion;
    function generateSeriesQuestionV3(idx) {
      if (idx % 8 === 7) {
        const startPos = randInt(18, 25);
        const step = pick([7, 9, 11, 13]);
        const v0 = randInt(7, 11) * step;
        const targetPos = startPos + randInt(16, 21);
        const ans = v0 - (targetPos - startPos) * step;
        const { options, answer } = makeSignedNumericOptions(ans, [-2 * step, -step, step, 2 * step, -step + 2]);
        const rows = [0, 1, 2, 3].map(i => `<tr><td>${startPos + i}</td><td>${v0 - i * step}</td></tr>`).join("");
        return {
          id: "gen-ser-neg-" + Date.now() + "-" + idx + "-" + randInt(10, 99),
          subtest: "TIU",
          clue1: "Cari beda konstan (b) antar urutan berdekatan terlebih dahulu—perhatikan nilainya terus menurun!",
          clue2: `Gunakan rumus cepat Uₙ = Uₖ + (n − k) × b: hitung selisih posisi (${targetPos} − ${startPos}) lalu kalikan beda (−${step}).`,
          hint: `Gunakan rumus Uₙ = Uₖ + (n − k) × (−${step}) tanpa mengurutkan satu per satu!`,
          stemHtml: `
            <p class="font-medium">Perhatikan tabel pola bilangan menurun berikut! Jika aturan berlanjut sama, berapakah nilai pada <strong>urutan ke-${targetPos}</strong>?</p>
            <table class="math-box text-sm">
              <tr><th>Urutan Ke-</th><th>Nilai</th></tr>
              ${rows}
              <tr><td>...</td><td>...</td></tr>
              <tr><td class="unknown">${targetPos}</td><td class="unknown">?</td></tr>
            </table>
          `,
          options,
          answer,
          trick: `Beda konstan b = −${step}. Selisih langkah = ${targetPos} − ${startPos} = ${targetPos - startPos}. Maka U${targetPos} = ${v0} + (${targetPos - startPos} × −${step}) = ${v0} − ${(targetPos - startPos) * step} = ${ans < 0 ? "−" + Math.abs(ans) : ans}.`,
          trap: "Salah menghitung jumlah lompatan (terpeleset ±1 langkah) atau lupa tanda negatif saat melewati nol."
        };
      }
      return _origGenerateSeriesQuestion(idx % 7);
    }

    // SVG helper for Figural Analogi 4 Kotak & Serial Rotasi Ganda
    function renderAnalogyCellSvg(spec) {
      const { shape, fill, rot = 0, dotPos = 0, inner = "none", barCount = 0 } = spec;
      const fillCol = fill === "solid" ? "#181C24" : (fill === "cobalt" ? "#1D56E8" : "#FFFFFF");
      const strokeCol = "#181C24";
      let shapeSvg = "";
      if (shape === "tri") shapeSvg = `<polygon points="36,15 56,52 16,52" fill="${fillCol}" stroke="${strokeCol}" stroke-width="2.4" stroke-linejoin="round"/>`;
      else if (shape === "sq") shapeSvg = `<rect x="19" y="19" width="34" height="34" rx="2" fill="${fillCol}" stroke="${strokeCol}" stroke-width="2.4"/>`;
      else if (shape === "pent") shapeSvg = `<polygon points="36,14 57,29 49,53 23,53 15,29" fill="${fillCol}" stroke="${strokeCol}" stroke-width="2.4" stroke-linejoin="round"/>`;
      else if (shape === "hex") shapeSvg = `<polygon points="36,14 55,25 55,47 36,58 17,47 17,25" fill="${fillCol}" stroke="${strokeCol}" stroke-width="2.4" stroke-linejoin="round"/>`;
      else if (shape === "arrow") shapeSvg = `<path d="M36 14 L54 34 L43 34 L43 56 L29 56 L29 34 L18 34 Z" fill="${fillCol}" stroke="${strokeCol}" stroke-width="2.3" stroke-linejoin="round"/>`;
      else if (shape === "bowtie") shapeSvg = `<polygon points="18,18 36,36 18,54" fill="${fillCol}" stroke="${strokeCol}" stroke-width="2.2"/><polygon points="54,18 36,36 54,54" fill="${fill === "solid" ? "#FFFFFF" : "#1D56E8"}" stroke="${strokeCol}" stroke-width="2.2"/>`;

      let innerSvg = "";
      if (inner === "dot") innerSvg = `<circle cx="36" cy="36" r="5" fill="${fill === "solid" ? "#FFFFFF" : "#1D56E8"}" stroke="${strokeCol}" stroke-width="1.5"/>`;
      else if (inner === "cross") innerSvg = `<line x1="30" y1="36" x2="42" y2="36" stroke="${fill === "solid" ? "#FFFFFF" : "#181C24"}" stroke-width="2.2"/><line x1="36" y1="30" x2="36" y2="42" stroke="${fill === "solid" ? "#FFFFFF" : "#181C24"}" stroke-width="2.2"/>`;

      const corners = [[13,13],[59,13],[59,59],[13,59]];
      const [dx, dy] = corners[dotPos % 4];
      const dotSvg = dotPos !== null ? `<circle cx="${dx}" cy="${dy}" r="4.5" fill="#1D56E8" stroke="#181C24" stroke-width="1.2"/>` : "";

      let barsSvg = "";
      for (let b = 0; b < barCount; b++) {
        barsSvg += `<line x1="${14 + b * 7}" y1="64" x2="${14 + b * 7}" y2="56" stroke="#181C24" stroke-width="2.4" stroke-linecap="round"/>`;
      }

      return `<svg viewBox="0 0 72 72" width="66" height="66" class="mx-auto block" aria-hidden="true">
        <g transform="rotate(${rot} 36 36)">${shapeSvg}${innerSvg}</g>
        ${dotSvg}${barsSvg}
      </svg>`;
    }

    function generateFiguralAnalogySerialQuestion(idx) {
      const mode = idx % 6;
      const optWrap = (svg, lbl) => `<div class="inline-flex items-center gap-3"><div class="border border-slate-300 rounded-lg p-1 bg-white">${svg}</div><span class="text-xs text-slate-500 font-medium">${lbl}</span></div>`;

      if (mode === 0) {
        // Analogi 4 Kotak (termasuk varian Al Faiz TO #1 No. 60: "?" di posisi (3)!)
        const reverseAsk = (idx % 2 === 1);
        const shapes = shuffle(["arrow", "tri", "bowtie"]);
        const s1 = { shape: shapes[0], fill: "none", rot: pick([0, 90]), dotPos: randInt(0, 3), inner: "none" };
        const s2 = { ...s1, fill: "solid", rot: (s1.rot + 90) % 360, dotPos: (s1.dotPos + 1) % 4 };
        const s3 = { shape: shapes[1], fill: "none", rot: pick([90, 180, 270]), dotPos: randInt(0, 3), inner: "none" };
        const s4 = { ...s3, fill: "solid", rot: (s3.rot + 90) % 360, dotPos: (s3.dotPos + 1) % 4 };
        const ans = reverseAsk ? s3 : s4;
        const cands = [
          { ...ans, rot: (ans.rot + 90) % 360 },
          { ...ans, dotPos: (ans.dotPos + 1) % 4 },
          { ...ans, fill: reverseAsk ? "solid" : "none" },
          { ...ans, rot: (ans.rot + 180) % 360 },
          { ...ans, fill: "cobalt", dotPos: (ans.dotPos + 2) % 4 }
        ];
        const seen = new Set([renderAnalogyCellSvg(ans)]);
        const opts = [ans];
        for (const c of cands) {
          if (opts.length >= 5) break;
          const sv = renderAnalogyCellSvg(c);
          if (!seen.has(sv)) { seen.add(sv); opts.push(c); }
        }
        const sh = shuffle(opts);
        const slot3Html = reverseAsk
          ? `<div class="border-2 border-[#1D56E8] rounded-lg p-1.5 bg-[#EEF4FF] w-[78px] h-[78px] flex items-center justify-center font-extrabold text-2xl text-[#1D56E8]">?</div>`
          : `<div class="border-2 border-[#181C24] rounded-lg p-1.5 bg-white">${renderAnalogyCellSvg(s3)}</div>`;
        const slot4Html = reverseAsk
          ? `<div class="border-2 border-[#181C24] rounded-lg p-1.5 bg-white">${renderAnalogyCellSvg(s4)}</div>`
          : `<div class="border-2 border-[#1D56E8] rounded-lg p-1.5 bg-[#EEF4FF] w-[78px] h-[78px] flex items-center justify-center font-extrabold text-2xl text-[#1D56E8]">?</div>`;
        return {
          id: "gen-fig-ana-" + Date.now() + "-" + idx + "-" + randInt(10, 99),
          subtest: "TIU",
          clue1: reverseAsk
            ? "Waspada posisi tanda tanya di (3)! Temukan dulu aturan (1)→(2), lalu BALIKKAN arahnya dari (4) mundur ke (3)!"
            : "Jangan amati seluruh gambar sekaligus! Cek 1 elemen paling mencolok dulu (arah rotasi 90° searah jarum jam) dari (1) ke (2).",
          clue2: reverseAsk
            ? "Karena (1)→(2) putar +90°, putih→hitam, titik +1 sudut; maka mundur (4)→(3): putar −90° (berlawanan jarum jam), hitam→putih, titik mundur −1 sudut!"
            : "Setelah mencoret opsi yang arahnya salah, cek 2 aturan sisanya: warna terbalik (putih → hitam) dan titik biru bergeser +1 sudut searah jarum jam.",
          hint: reverseAsk
            ? "Pola Al Faiz TO #1 No. 60: balikkan transformasi (4) → (3) (putar −90°, balik warna, mundur 1 sudut titik)."
            : "Cek rotasi +90° searah jarum jam, warna terbalik, dan pergeseran titik biru 1 sudut.",
          stemHtml: `
            <p class="font-medium"><strong>Analogi Gambar 4 Kotak (674/2026):</strong> Tentukan gambar <strong>(${reverseAsk ? '3' : '4'})</strong> agar pasangan (3)→(4) memiliki hubungan sama dengan (1)→(2)!</p>
            <div class="flex flex-wrap items-center gap-2 pt-1">
              <div class="text-center"><div class="border-2 border-[#181C24] rounded-lg p-1.5 bg-white">${renderAnalogyCellSvg(s1)}</div><div class="text-[11px] font-bold mt-1">(1)</div></div>
              <span class="font-extrabold text-lg text-[#1D56E8]">→</span>
              <div class="text-center"><div class="border-2 border-[#181C24] rounded-lg p-1.5 bg-white">${renderAnalogyCellSvg(s2)}</div><div class="text-[11px] font-bold mt-1">(2)</div></div>
              <span class="font-extrabold text-xl px-1 text-[#181C24]">=</span>
              <div class="text-center">${slot3Html}<div class="text-[11px] font-bold mt-1">(3)</div></div>
              <span class="font-extrabold text-lg text-[#1D56E8]">→</span>
              <div class="text-center">${slot4Html}<div class="text-[11px] font-bold mt-1">(4)</div></div>
            </div>
          `,
          options: sh.map(sp => optWrap(renderAnalogyCellSvg(sp), reverseAsk ? "Gambar (3)" : "Gambar (4)")),
          answer: sh.indexOf(ans),
          trick: reverseAsk
            ? "Pola Analogi Terbalik (Al Faiz TO #1 No. 60): (1)→(2) berputar +90° searah jarum jam, putih→hitam, titik +1 sudut. Karena yang ditanya (3), BALIKKAN dari (4): putar −90°, hitam→putih, titik mundur −1 sudut!"
            : "Trik Eliminasi 1-Elemen: (1)→(2) berputar +90° searah jarum jam, isi berubah putih→hitam, dan titik sudut biru bergeser 1 sudut searah jarum jam. Terapkan ke (3) langsung mengunci 1 opsi!",
          trap: reverseAsk
            ? "Lupa membalik arah transformasi sehingga malah memutar (4) maju +90° lagi!"
            : "Hanya mengecek arah rotasi bentuk utama tapi lupa memeriksa posisi titik biru di sudut."
        };
      } else if (mode === 1) {
        // Analogi 4 Kotak: +1 Sisi Poligon (tri->sq, pent->hex) + Inner Symbol muncul + Titik pindah diagonal (+2)
        const f1 = pick(["none", "cobalt"]);
        const s1 = { shape: "tri", fill: f1, rot: 0, dotPos: randInt(0, 3), inner: "none" };
        const s2 = { shape: "sq", fill: f1 === "none" ? "cobalt" : "none", rot: 0, dotPos: (s1.dotPos + 2) % 4, inner: "dot" };
        const s3 = { shape: "pent", fill: f1, rot: 0, dotPos: randInt(0, 3), inner: "none" };
        const ans = { shape: "hex", fill: f1 === "none" ? "cobalt" : "none", rot: 0, dotPos: (s3.dotPos + 2) % 4, inner: "dot" };
        const cands = [
          { ...ans, shape: "pent" },
          { ...ans, dotPos: (ans.dotPos + 1) % 4 },
          { ...ans, inner: "none" },
          { ...ans, fill: f1 },
          { ...ans, inner: "cross" }
        ];
        const seen = new Set([renderAnalogyCellSvg(ans)]);
        const opts = [ans];
        for (const c of cands) {
          if (opts.length >= 5) break;
          const sv = renderAnalogyCellSvg(c);
          if (!seen.has(sv)) { seen.add(sv); opts.push(c); }
        }
        const sh = shuffle(opts);
        return {
          id: "gen-fig-poly-" + Date.now() + "-" + idx + "-" + randInt(10, 99),
          subtest: "TIU",
          clue1: "Hitung jumlah sisi bangun di (1) vs (2): segitiga (3 sisi) berubah menjadi persegi (4 sisi).",
          clue2: "Segilima (5 sisi) pasti menjadi segienam (6 sisi), warna dibalik, titik sudut lompat diagonal (+2), dan muncul titik pusat!",
          hint: "Cek pertambahan +1 sisi poligon, perpindahan diagonal titik sudut, dan kemunculan titik tengah.",
          stemHtml: `
            <p class="font-medium"><strong>Analogi Gambar 4 Kotak (674/2026):</strong> Tentukan gambar (4) yang tepat mengikuti perubahan (1) → (2)!</p>
            <div class="flex flex-wrap items-center gap-2 pt-1">
              <div class="text-center"><div class="border-2 border-[#181C24] rounded-lg p-1.5 bg-white">${renderAnalogyCellSvg(s1)}</div><div class="text-[11px] font-bold mt-1">(1)</div></div>
              <span class="font-extrabold text-lg text-[#1D56E8]">→</span>
              <div class="text-center"><div class="border-2 border-[#181C24] rounded-lg p-1.5 bg-white">${renderAnalogyCellSvg(s2)}</div><div class="text-[11px] font-bold mt-1">(2)</div></div>
              <span class="font-extrabold text-xl px-1 text-[#181C24]">=</span>
              <div class="text-center"><div class="border-2 border-[#181C24] rounded-lg p-1.5 bg-white">${renderAnalogyCellSvg(s3)}</div><div class="text-[11px] font-bold mt-1">(3)</div></div>
              <span class="font-extrabold text-lg text-[#1D56E8]">→</span>
              <div class="text-center"><div class="border-2 border-[#1D56E8] rounded-lg p-1.5 bg-[#EEF4FF] w-[78px] h-[78px] flex items-center justify-center font-extrabold text-2xl text-[#1D56E8]">?</div><div class="text-[11px] font-bold mt-1">(4)</div></div>
            </div>
          `,
          options: sh.map(sp => optWrap(renderAnalogyCellSvg(sp), "Gambar (4)")),
          answer: sh.indexOf(ans),
          trick: "Perubahan (1)→(2): jumlah sisi +1 (3→4), warna terbalik, titik sudut berpindah ke sudut diagonal seberangnya (+2), dan muncul titik di tengah. Maka segilima (5 sisi) berubah menjadi segienam (6 sisi) dengan aturan identik.",
          trap: "Terkecoh memilih segienam yang posisi titik sudutnya hanya geser 1 langkah alih-alih diagonal."
        };
      } else if (mode === 2 || mode === 3) {
        // Serial 4 Langkah: Rotasi 90°/45° + Orbit Titik berlawanan + Warna bergantian
        const rotStep = mode === 2 ? 90 : -90;
        const startRot = pick([0, 90, 180, 270]);
        const startDot = randInt(0, 3);
        const shape = pick(["arrow", "bowtie", "tri"]);
        const fills = ["none", "solid", "cobalt", "none"];
        const seq = [0, 1, 2, 3].map(k => ({
          shape,
          fill: fills[k],
          rot: (startRot + k * rotStep + 720) % 360,
          dotPos: (startDot + k * (mode === 2 ? 3 : 1)) % 4,
          inner: k % 2 === 1 ? "dot" : "none"
        }));
        const ans = seq[3];
        const cands = [
          { ...ans, rot: (ans.rot + 90) % 360 },
          { ...ans, dotPos: (ans.dotPos + 1) % 4 },
          { ...ans, fill: "solid" },
          { ...ans, inner: "none" },
          { ...ans, rot: (ans.rot + 180) % 360, fill: "cobalt" }
        ];
        const seen = new Set([renderAnalogyCellSvg(ans)]);
        const opts = [ans];
        for (const c of cands) {
          if (opts.length >= 5) break;
          const sv = renderAnalogyCellSvg(c);
          if (!seen.has(sv)) { seen.add(sv); opts.push(c); }
        }
        const sh = shuffle(opts);
        return {
          id: "gen-fig-ser-" + Date.now() + "-" + idx + "-" + randInt(10, 99),
          subtest: "TIU",
          clue1: `Lacak arah rotasi bentuk utama dari langkah (1)→(2)→(3): berputar ${rotStep > 0 ? "+90° searah" : "−90° berlawanan"} jarum jam.`,
          clue2: "Cocokkan warna pola (putih → hitam → biru → putih) dan arah gerak titik sudut yang konstan!",
          hint: "Pisahkan aturan rotasi objek utama, siklus warna (3 warna berulang), dan gerak titik sudut.",
          stemHtml: `
            <p class="font-medium"><strong>Serial Gambar (674/2026):</strong> Tentukan gambar ke-4 yang melanjutkan pola perubahan berikut!</p>
            <div class="flex flex-wrap items-center gap-2 pt-1">
              ${[0, 1, 2].map(k => `<div class="text-center"><div class="border-2 border-[#181C24] rounded-lg p-1.5 bg-white">${renderAnalogyCellSvg(seq[k])}</div><div class="text-[11px] font-bold mt-1">(${k + 1})</div></div><span class="font-bold text-slate-400">→</span>`).join("")}
              <div class="text-center"><div class="border-2 border-[#1D56E8] rounded-lg p-1.5 bg-[#EEF4FF] w-[78px] h-[78px] flex items-center justify-center font-extrabold text-2xl text-[#1D56E8]">?</div><div class="text-[11px] font-bold mt-1">(4)</div></div>
            </div>
          `,
          options: sh.map(sp => optWrap(renderAnalogyCellSvg(sp), "Lanjutan (4)")),
          answer: sh.indexOf(ans),
          trick: `Objek berputar ${rotStep > 0 ? "90° searah" : "90° berlawanan"} jarum jam tiap langkah, warna berulang siklus 3 (putih→hitam→biru→putih), simbol tengah muncul bergantian (kosong→titik→kosong→titik), dan titik sudut bergerak teratur.`,
          trap: "Terkecoh arah rotasi berlawanan atau melewatkan titik kecil di tengah bangun."
        };
      } else {
        // Serial 4 Langkah: Pertambahan Bilah (1,2,3,4) + Pergeseran Poligon (tri->sq->pent->hex)
        const shapes = ["tri", "sq", "pent", "hex"];
        const startDot = randInt(0, 3);
        const seq = [0, 1, 2, 3].map(k => ({
          shape: shapes[k],
          fill: k % 2 === 0 ? "none" : "cobalt",
          rot: 0,
          dotPos: (startDot + k) % 4,
          inner: "none",
          barCount: k + 1
        }));
        const ans = seq[3];
        const cands = [
          { ...ans, barCount: 3 },
          { ...ans, fill: "none" },
          { ...ans, dotPos: (ans.dotPos + 1) % 4 },
          { ...ans, shape: "pent" },
          { ...ans, fill: "solid", barCount: 2 }
        ];
        const seen = new Set([renderAnalogyCellSvg(ans)]);
        const opts = [ans];
        for (const c of cands) {
          if (opts.length >= 5) break;
          const sv = renderAnalogyCellSvg(c);
          if (!seen.has(sv)) { seen.add(sv); opts.push(c); }
        }
        const sh = shuffle(opts);
        return {
          id: "gen-fig-bar-" + Date.now() + "-" + idx + "-" + randInt(10, 99),
          subtest: "TIU",
          clue1: "Hitung dua pertambahan serentak: jumlah sisi bangun (3→4→5→?) dan jumlah garis vertikal di bawah (1→2→3→?).",
          clue2: "Pastikan warna bergantian (putih→biru→putih→biru) dan posisi titik sudut bergeser +1 searah jarum jam.",
          hint: "Cek 3 progres sekaligus: sisi bangun (+1), garis bawah (+1), dan warna selang-seling.",
          stemHtml: `
            <p class="font-medium"><strong>Serial Gambar Progresif (674/2026):</strong> Tentukan gambar ke-4 yang tepat!</p>
            <div class="flex flex-wrap items-center gap-2 pt-1">
              ${[0, 1, 2].map(k => `<div class="text-center"><div class="border-2 border-[#181C24] rounded-lg p-1.5 bg-white">${renderAnalogyCellSvg(seq[k])}</div><div class="text-[11px] font-bold mt-1">(${k + 1})</div></div><span class="font-bold text-slate-400">→</span>`).join("")}
              <div class="text-center"><div class="border-2 border-[#1D56E8] rounded-lg p-1.5 bg-[#EEF4FF] w-[78px] h-[78px] flex items-center justify-center font-extrabold text-2xl text-[#1D56E8]">?</div><div class="text-[11px] font-bold mt-1">(4)</div></div>
            </div>
          `,
          options: sh.map(sp => optWrap(renderAnalogyCellSvg(sp), "Lanjutan (4)")),
          answer: sh.indexOf(ans),
          trick: "Jumlah sisi naik 3→4→5→6 (segienam), garis bawah bertambah 1→2→3→4, warna bergantian putih-biru-putih-biru, dan titik sudut geser 1 langkah searah jarum jam.",
          trap: "Tidak menghitung jumlah garis kecil di bagian bawah (terjebak memilih 3 garis alih-alih 4)."
        };
      }
    }

    // NEW: TIU Analitis Prosedural (Kotak Angka Al Faiz No. 55, Tabel Seleksi 2 Syarat No. 56, Urutan 5 Orang No. 53, Silogisme Ganda)
    function generateAnalitisProseduralQuestion(idx) {
      const kind = idx % 4;
      if (kind === 0) {
        // Exact Al Faiz TO #2 No. 55 pattern: Angka 1..8 ke 3 Kotak dengan kata kunci "hanya"
        const variant = Math.random() < 0.5 ? 0 : 1;
        if (variant === 0) {
          // 1..8: C hanya terkecil (1) & genap terbesar (8); B = 4, 6, & ganjil terbesar (7); A = 2 & dua ganjil sisa (3, 5)
          const ans = "2, 3, 5";
          const opts = shuffle([ans, "1, 7, 8", "4, 6, 8", "2, 4, 6", "3, 6, 7"]);
          return {
            id: "gen-ana-box-" + Date.now() + "-" + idx + "-" + randInt(10, 99),
            subtest: "TIU",
            clue1: 'Kunci dulu kotak bersyarat mutlak "HANYA": Kotak C hanya berisi 2 angka (terkecil = 1 dan genap terbesar = 8), lalu tutup Kotak C!',
            clue2: "Tentukan Kotak B (4, 6, dan ganjil terbesar = 7), maka seluruh sisa angka {2, 3, 5} otomatis masuk Kotak A.",
            hint: "Tutup Kotak C (1, 8) dulu, lalu isi Kotak B (4, 6, 7), sisanya pasti Kotak A!",
            stemHtml: `<p class="font-medium">Dari angka <strong>1 sampai 8</strong> akan dimasukkan ke dalam 3 kotak dengan aturan: <strong>Kotak A</strong> berisi angka 2 dan dua angka ganjil. <strong>Kotak B</strong> berisi angka 4, 6, serta satu angka ganjil terbesar. <strong>Kotak C</strong> <em>hanya</em> berisi angka terkecil dan angka genap terbesar. Manakah pilihan yang seluruhnya berada dalam <strong>satu kotak yang sama</strong>?</p>`,
            options: opts,
            answer: opts.indexOf(ans),
            trick: "Tulis di kertas buram: Semesta {1,2,3,4,5,6,7,8}. Kotak C (HANYA 2 angka) = {1, 8}. Kotak B = {4, 6, 7} (ganjil terbesar = 7). Sisa angka {2, 3, 5} = Kotak A! Jadi anggota satu kotak adalah 2, 3, 5.",
            trap: 'Memilih 1, 7, 8 karena terlewat kata "hanya" di Kotak C (jebakan persis di TO Al Faiz No. 55!).'
          };
        } else {
          // 1..9: C hanya genap terkecil (2) & ganjil terbesar (9); B = 3, 5, & genap terbesar (8); A = 1, 4, 6, 7 -> cek grup Kotak B = 3, 5, 8
          const ans = "3, 5, 8";
          const opts = shuffle([ans, "2, 8, 9", "1, 3, 5", "4, 6, 8", "2, 4, 9"]);
          return {
            id: "gen-ana-box2-" + Date.now() + "-" + idx + "-" + randInt(10, 99),
            subtest: "TIU",
            clue1: 'Tutup dulu Kotak C yang bersyarat "HANYA": genap terkecil (2) dan ganjil terbesar (9).',
            clue2: "Setelah 2 dan 9 keluar dari semesta {1..9}, isi Kotak B dengan 3, 5, dan genap terbesar (8).",
            hint: "Kunci Kotak C = {2, 9} dulu, lalu tentukan angka genap terbesar untuk Kotak B.",
            stemHtml: `<p class="font-medium">Dari angka <strong>1 sampai 9</strong> akan dibagi ke 3 kotak tanpa pengulangan: <strong>Kotak C</strong> <em>hanya</em> berisi angka genap terkecil dan angka ganjil terbesar. <strong>Kotak B</strong> berisi angka 3, 5, serta angka genap terbesar. Sisanya masuk ke <strong>Kotak A</strong>. Manakah kombinasi yang merupakan isi lengkap <strong>Kotak B</strong>?</p>`,
            options: opts,
            answer: opts.indexOf(ans),
            trick: "Semesta {1..9}: Kotak C (HANYA 2 angka) = {2, 9}. Genap terbesar dari 1–9 adalah 8, maka Kotak B = {3, 5, 8}. Sisanya {1, 4, 6, 7} masuk Kotak A.",
            trap: "Menggabungkan 8 ke Kotak C menjadi {2, 8, 9} padahal Kotak C hanya memuat 2 angka."
          };
        }
      } else if (kind === 1) {
        // Exact Al Faiz TO #1 No. 56 pattern: Tabel 6 Peserta 2 Tahap + 2 Syarat Filter + Ranking Peningkatan
        const names = shuffle(["Adit", "Bima", "Celine", "Dito", "Elma", "Faris", "Gita", "Hadi"]).slice(0, 6);
        // Construct guaranteed unique gains among passing candidates
        const minT2 = 80, minGain = 5;
        const gains = shuffle([12, 10, 8, 6]); // 4 pass both
        const rows = [
          { n: names[0], t1: 80 - gains[0] + randInt(1, 3), g: gains[0] },
          { n: names[1], t1: 80 - gains[1] + randInt(1, 4), g: gains[1] },
          { n: names[2], t1: 80 - gains[2] + randInt(2, 5), g: gains[2] },
          { n: names[3], t1: 80 - gains[3] + randInt(1, 3), g: gains[3] },
          // 1 fails minGain (high t2, small gain +3)
          { n: names[4], t1: 81, g: 3 },
          // 1 fails minT2 (huge gain +14, but t2 = 78 < 80 -> classic trap!)
          { n: names[5], t1: 64, g: 14 }
        ].map(r => ({ n: r.n, t1: r.t1, t2: r.t1 + r.g, g: r.g }));
        const displayRows = shuffle(rows);
        const passed = rows.filter(r => r.t2 >= minT2 && r.g >= minGain).sort((a, b) => b.g - a.g);
        const top3 = passed.slice(0, 3).map(r => r.n);
        const trapBigGain = rows.find(r => r.t2 < minT2).n;
        const ansStr = top3.join(" – ");
        const wrongs = [
          [trapBigGain, top3[0], top3[1]].join(" – "),
          [top3[0], top3[2], top3[1]].join(" – "),
          [top3[1], top3[0], top3[2]].join(" – "),
          [top3[0], top3[1], passed[3].n].join(" – ")
        ];
        const opts = shuffle([ansStr, ...wrongs]);
        const trHtml = displayRows.map(r => `<tr><td class="text-left">${r.n}</td><td>${r.t1}</td><td>${r.t2}</td></tr>`).join("");
        return {
          id: "gen-ana-tbl2-" + Date.now() + "-" + idx + "-" + randInt(10, 99),
          subtest: "TIU",
          clue1: "Filter syarat pertama DULU sebelum hitung selisih: langsung coret peserta yang nilai Tahap II < 80!",
          clue2: "Untuk yang lolos Tahap II ≥ 80, hitung selisih (Tahap II − Tahap I), buang yang < 5, lalu urutkan dari terbesar.",
          hint: "Coret dulu baris dengan Tahap II < 80 (jebakan kenaikan besar tapi gagal batas nilai!).",
          stemHtml: `
            <p class="font-medium">Enam peserta mengikuti dua tahap simulasi. Peserta lolos apabila nilai <strong>Tahap II minimal 80</strong> DAN mengalami <strong>peningkatan minimal 5 poin</strong> dari Tahap I. Tiga peserta lolos dengan <strong>prioritas peningkatan tertinggi ke terendah</strong> adalah...</p>
            <table class="math-box text-sm">
              <tr><th>Peserta</th><th>Tahap I</th><th>Tahap II</th></tr>
              ${trHtml}
            </table>
          `,
          options: opts,
          answer: opts.indexOf(ansStr),
          trick: `Filter Tahap II ≥ 80 langsung menggugurkan ${trapBigGain} (meski naik +14 tapi Tahap II = 78 < 80!). Hitung kenaikan peserta lolos: ${passed.map(r => r.n + " (+" + r.g + ")").join(", ")}. Urutan 3 besar: ${ansStr}.`,
          trap: `Langsung mengurutkan kenaikan terbesar sehingga memasukkan ${trapBigGain} (+14) padahal nilai Tahap II-nya di bawah 80!`
        };
      } else if (kind === 2) {
        // EXACT Al Faiz TO #1 No. 53 Partial-Order DAG HOTS Pattern: Urutan Parsial 5 Peserta
        const ppl = shuffle(["Radit", "Lili", "Ayu", "Raden", "Dodi", "Nadia", "Bintang", "Gita", "Farhan"]).slice(0, 5);
        const [b1, a1, ext, d1, e1] = ppl;
        const askLast = (idx % 2 === 0);
        // If askLast: b1 < a1 < ext AND d1 < e1 < ext -> unique last = ext (no explicit "pertama/terakhir"!)
        // If !askLast: ext < a1 < b1 AND ext < e1 < d1 -> unique first = ext!
        const ans = ext;
        const opts = shuffle(ppl);
        const stem = askLast
          ? `Dalam sebuah acara terdapat lima peserta, yaitu <strong>${shuffle(ppl).join(", ")}</strong> yang akan tampil secara berurutan. <strong>${a1}</strong> tampil setelah <strong>${b1}</strong> dan sebelum <strong>${ext}</strong>. Selain itu, <strong>${d1}</strong> tampil sebelum <strong>${e1}</strong>, sedangkan <strong>${e1}</strong> tampil sebelum <strong>${ext}</strong>. Siapakah peserta yang <strong>PASTI tampil terakhir</strong>?`
          : `Dalam sebuah seleksi presentasi terdapat lima peserta, yaitu <strong>${shuffle(ppl).join(", ")}</strong> yang akan tampil secara berurutan. <strong>${a1}</strong> tampil sebelum <strong>${b1}</strong> dan setelah <strong>${ext}</strong>. Selain itu, <strong>${d1}</strong> tampil setelah <strong>${e1}</strong>, sedangkan <strong>${e1}</strong> tampil setelah <strong>${ext}</strong>. Siapakah peserta yang <strong>PASTI tampil pertama</strong>?`;
        const chain1 = askLast ? `${b1} → ${a1} → ${ext}` : `${ext} → ${a1} → ${b1}`;
        const chain2 = askLast ? `${d1} → ${e1} → ${ext}` : `${ext} → ${e1} → ${d1}`;
        return {
          id: "gen-ana-ord-" + Date.now() + "-" + idx + "-" + randInt(10, 99),
          subtest: "TIU",
          clue1: "Jangan mencari urutan lengkap semua 5 orang! Tulis dua rantai panah terpisah di kertas buram, lalu cari 1 nama yang menjadi muara akhir/awal kedua rantai.",
          clue2: `Rantai 1: ${chain1}. Rantai 2: ${chain2}. Lihat peserta mana yang selalu berada di ujung ${askLast ? 'kanan (setelah semua)' : 'kiri (sebelum semua)'}!`,
          hint: "Pola Al Faiz TO #1 No. 53: ubah syarat menjadi 2 rantai tanda panah (A → B) dan temukan simpul ujung tunggal!",
          stemHtml: `<p class="font-medium">${stem}</p>`,
          options: opts,
          answer: opts.indexOf(ans),
          trick: `Tulis 2 rantai urutan: (1) ${chain1} dan (2) ${chain2}. Meski urutan di tengah bisa bertukar, keempat peserta lain (${b1}, ${a1}, ${d1}, ${e1}) semuanya berada ${askLast ? 'SEBELUM' : 'SETELAH'} ${ext}. Maka ${ext} PASTI tampil paling ${askLast ? 'terakhir' : 'pertama'}!`,
          trap: 'Mencoba memaksakan urutan tunggal 1–5 padahal informasi sengaja dibuat parsial, lalu keliru menebak peserta di ujung rantai lain.'
        };
      } else {
        // Exact FR CPNS 2024 Silogisme Syarat Ganda (A DAN B)
        const scenarios = [
          { subj: "pegawai teladan", cond1: "hadir tepat waktu", cond2: "menyelesaikan laporan sebelum tenggat", grp: "pegawai Unit A" },
          { subj: "peserta lulus seleksi", cond1: "memenuhi ambang batas TIU", cond2: "mengunggah berkas asli tepat waktu", grp: "pelamar gelombang II" },
          { subj: "dokumen sah", cond1: "memiliki nomor registrasi resmi", cond2: "ditandatangani pejabat berwenang", grp: "arsip divisi operasional" }
        ];
        const sc = pick(scenarios);
        const ans = `Sebagian ${sc.grp} bukan ${sc.subj}.`;
        const wrongs = [
          `Semua ${sc.grp} bukan ${sc.subj}.`,
          `Sebagian ${sc.grp} tidak ${sc.cond1}.`,
          `Semua ${sc.grp} adalah ${sc.subj} yang ${sc.cond1}.`,
          `Tidak ada ${sc.grp} yang ${sc.cond2}.`
        ];
        const opts = shuffle([ans, ...wrongs]);
        return {
          id: "gen-ana-sil-" + Date.now() + "-" + idx + "-" + randInt(10, 99),
          subtest: "TIU",
          clue1: "Ubah premis 1 ke logika simbol: P → (Q ∧ R). Ingat hukum De Morgan: gagal salah satu syarat saja sudah menggugurkan P!",
          clue2: 'Karena premis 2 hanya menyebut "Sebagian", langsung coret semua opsi yang memakai kuantor "Semua" atau "Tidak ada".',
          hint: 'Syarat "DAN" wajib terpenuhi keduanya; premis "Sebagian" tidak boleh menghasilkan simpulan "Semua".',
          stemHtml: `<p class="font-medium">Premis 1: Semua <strong>${sc.subj}</strong> selalu ${sc.cond1} <strong>dan</strong> ${sc.cond2}.<br>Premis 2: Sebagian <strong>${sc.grp}</strong> tidak ${sc.cond2}, meskipun mereka ${sc.cond1}.<br>Simpulan logis yang <strong>pasti benar</strong> adalah...</p>`,
          options: opts,
          answer: opts.indexOf(ans),
          trick: `Hukum kontraposisi syarat ganda: P → (Q ∧ R) ekuivalen dengan (¬Q ∨ ¬R) → ¬P. Gagal 1 syarat (tidak ${sc.cond2}) pada sebagian ${sc.grp} pasti berarti sebagian ${sc.grp} bukan ${sc.subj}.`,
          trap: 'Mengira karena syarat pertama terpenuhi maka masih tergolong subjek, atau menggeneralisasi "sebagian" menjadi "semua".'
        };
      }
    }

    // NEW: TIU Soal Cerita HOTS Generator (FR CPNS 2024 & Sekdin 2025/2026)
    function generateWordProblemQuestion(idx) {
      const kind = idx % 5;
      if (kind === 0) {
        // Berpapasan (exact FR CPNS 2024!)
        const v1 = pick([45, 50, 55, 60]);
        const v2 = pick([35, 40, 45, 50]);
        const vTot = v1 + v2;
        const hrs = pick([1.5, 2, 2.4, 2.5, 3]);
        const dist = Math.round(vTot * hrs);
        const startH = pick([7, 8, 9]);
        const totMin = Math.round(hrs * 60);
        const endH = startH + Math.floor(totMin / 60);
        const endM = totMin % 60;
        const fmtT = (h, m) => `${String(h).padStart(2, "0")}.${String(m).padStart(2, "0")} WIB`;
        const ans = fmtT(endH, endM);
        const wrongs = [-30, -15, 15, 30, 45].map(dm => {
          const mm = startH * 60 + totMin + dm;
          return fmtT(Math.floor(mm / 60), mm % 60);
        }).filter(x => x !== ans).slice(0, 4);
        const opts = shuffle([ans, ...wrongs]);
        return {
          id: "gen-wp-papas-" + Date.now() + "-" + idx + "-" + randInt(10, 99),
          subtest: "TIU",
          clue1: "Dua kendaraan bergerak saling mendekat (berpapasan) pada jam yang sama → kecepatan DIJUMLAHKAN (v₁ + v₂).",
          clue2: `Hitung t = Jarak / (v₁ + v₂) = ${dist} / ${vTot} jam, lalu ubah pecahan jam ke menit (× 60) dan tambahkan ke ${fmtT(startH, 0)}.`,
          hint: "Rumus cepat berpapasan waktu sama: t = Jarak ÷ (v₁ + v₂).",
          stemHtml: `<p class="font-medium">Jarak kota A dan kota B adalah <strong>${dist} km</strong>. Pukul <strong>${fmtT(startH, 0)}</strong>, mobil A berangkat menuju B dengan kecepatan <strong>${v1} km/jam</strong>. Pada saat yang sama, mobil B berangkat dari B menuju A dengan kecepatan <strong>${v2} km/jam</strong> melalui jalur sama. Pukul berapakah keduanya berpapasan?</p>`,
          options: opts,
          answer: opts.indexOf(ans),
          trick: `t = ${dist} ÷ (${v1} + ${v2}) = ${dist} ÷ ${vTot} = ${hrs} jam = ${Math.floor(totMin/60)} jam ${endM} menit. ${fmtT(startH, 0)} + ${Math.floor(totMin/60)}j ${endM}m = ${ans}.`,
          trap: "Salah mengubah desimal jam ke menit (misal 2,4 jam dikira 2 jam 40 menit, padahal 0,4 × 60 = 24 menit!)."
        };
      } else if (kind === 1) {
        // Proyek terhenti / tambahan pekerja (exact FR Sekdin!)
        const pAwal = pick([12, 15, 18, 20, 24]);
        const targetHari = pick([20, 24, 30]);
        const jalan = pick([6, 8, 10]);
        const sisaRencana = targetHari - jalan;
        const stop = pick([2, 3, 4, 5]);
        const sisaEfektif = sisaRencana - stop;
        // Ensure clean integer pBaru
        const beban = pAwal * sisaRencana;
        if (beban % sisaEfektif !== 0) {
          // Safe guaranteed clean set
          const p0 = 15, t0 = 24, j0 = 8, st0 = 4; // sisaR=16, sisaE=12 -> 15*16/12 = 20 -> tambah 5
          const ans = 5;
          const { options, answer } = makeNumericOptions(ans, [-2, -1, 1, 2, 4]);
          return {
            id: "gen-wp-proy-" + Date.now() + "-" + idx + "-" + randInt(10, 99),
            subtest: "TIU",
            clue1: "Abaikan hari yang sudah dikerjakan—langsung hitung sisa beban kerja: Pekerja Awal × Sisa Hari Rencana.",
            clue2: "Trik kilat Tambahan Pekerja = (Pekerja Awal × Hari Berhenti) ÷ Sisa Hari Efektif!",
            hint: "Rumus kilat: Tambahan = (Pekerja × Hari Stop) ÷ Sisa Hari Efektif.",
            stemHtml: `<p class="font-medium">Suatu proyek ditargetkan selesai dalam <strong>${t0} hari</strong> oleh <strong>${p0} pekerja</strong>. Setelah berjalan <strong>${j0} hari</strong>, proyek terhenti selama <strong>${st0} hari</strong> karena cuaca. Agar proyek tetap selesai tepat waktu, berapa <strong>tambahan pekerja</strong> yang dibutuhkan?</p>`,
            options: options.map(x => x + " orang"),
            answer,
            trick: `Sisa hari rencana = ${t0} − ${j0} = 16 hari; sisa efektif = 16 − ${st0} = 12 hari. Tambahan = (${p0} × ${st0}) ÷ 12 = 60 ÷ 12 = 5 orang (total 20 orang).`,
            trap: "Menjawab total pekerja akhir (20 orang) padahal yang ditanyakan adalah TAMBAHAN pekerja (5 orang)!"
          };
        }
        const pBaru = beban / sisaEfektif;
        const ans = pBaru - pAwal;
        const { options, answer } = makeNumericOptions(ans, [-3, -2, -1, 2, 3, pBaru - ans]);
        return {
          id: "gen-wp-proy-" + Date.now() + "-" + idx + "-" + randInt(10, 99),
          subtest: "TIU",
          clue1: "Hitung sisa hari rencana (Target − Jalan) dan sisa hari efektif (Sisa Rencana − Hari Berhenti).",
          clue2: `Pakai rumus kilat Tambahan = (${pAwal} × ${stop}) ÷ ${sisaEfektif} — pastikan bukan total pekerja akhir!`,
          hint: "Tambahan Pekerja = (Pekerja Awal × Hari Stop) ÷ Sisa Hari Efektif.",
          stemHtml: `<p class="font-medium">Sebuah proyek direncanakan selesai dalam <strong>${targetHari} hari</strong> oleh <strong>${pAwal} pekerja</strong>. Setelah bekerja <strong>${jalan} hari</strong>, pekerjaan terhenti <strong>${stop} hari</strong>. Agar selesai sesuai jadwal semula, berapa <strong>tambahan pekerja</strong> yang diperlukan?</p>`,
          options: options.map(x => x + " orang"),
          answer,
          trick: `Sisa rencana = ${targetHari} − ${jalan} = ${sisaRencana} hari; sisa efektif = ${sisaRencana} − ${stop} = ${sisaEfektif} hari. Tambahan = (${pAwal} × ${stop}) ÷ ${sisaEfektif} = ${ans} orang.`,
          trap: `Memilih total pekerja akhir (${pBaru} orang) padahal soal menanyakan tambahan pekerja (${ans} orang).`
        };
      } else if (kind === 2) {
        // Diskon Ganda (Aritmetika Sosial)
        const harga = pick([200000, 250000, 400000, 500000, 800000]);
        const d1 = pick([20, 25, 30, 40]);
        const d2 = pick([10, 20]);
        const after1 = harga * (100 - d1) / 100;
        const ans = after1 * (100 - d2) / 100;
        const trapSum = harga * (100 - (d1 + d2)) / 100;
        const { options, answer } = makeNumericOptions(ans, [trapSum - ans, -20000, -10000, 10000, 20000]);
        return {
          id: "gen-wp-disc-" + Date.now() + "-" + idx + "-" + randInt(10, 99),
          subtest: "TIU",
          clue1: `Diskon bertingkat ${d1}% + ${d2}% BUKAN berarti diskon total ${d1 + d2}%! Hitung bertahap.`,
          clue2: `Kalikan langsung sisa bayarnya: Harga × ${100 - d1}% × ${100 - d2}%.`,
          hint: "Harga Akhir = Harga Awal × (100% − d₁) × (100% − d₂).",
          stemHtml: `<p class="font-medium">Sebuah perangkat kerja seharga <strong>Rp${fmtNum(harga)}</strong> mendapat diskon bertingkat <strong>${d1}% + ${d2}%</strong>. Berapa harga akhir yang harus dibayar?</p>`,
          options: options.map(x => "Rp" + x),
          answer,
          trick: `Jangan dijumlahkan! Harga bayar = Rp${fmtNum(harga)} × ${(100-d1)/100} × ${(100-d2)/100} = Rp${fmtNum(after1)} × ${(100-d2)/100} = Rp${fmtNum(ans)}.`,
          trap: `Langsung menjumlahkan diskon menjadi ${d1 + d2}% sehingga mendapat jawaban jebakan Rp${fmtNum(trapSum)}.`
        };
      } else if (kind === 3) {
        // Rata-rata gabungan (Statistika Cepat)
        const n1 = pick([10, 12, 15, 20]);
        const n2 = pick([5, 6, 10]);
        const avg1 = pick([72, 74, 76, 78, 80]);
        const diff = pick([6, 9, 12]);
        const avg2 = avg1 + diff;
        const tot = n1 * avg1 + n2 * avg2;
        const avgGab = tot / (n1 + n2);
        const ans = Number(avgGab.toFixed(1));
        const candNums = [ans, Number((ans + 0.5).toFixed(1)), Number((ans - 0.5).toFixed(1)), Number(((avg1 + avg2) / 2).toFixed(1)), Number((ans + 1).toFixed(1)), Number((ans - 1).toFixed(1))];
        const uniq = Array.from(new Set(candNums)).slice(0, 5).sort((a, b) => a - b);
        return {
          id: "gen-wp-avg-" + Date.now() + "-" + idx + "-" + randInt(10, 99),
          subtest: "TIU",
          clue1: "Jangan langsung merata-ratakan dua angka rata-rata karena jumlah peserta kedua kelompok berbeda!",
          clue2: `Pakai rasio beban: selisih ${avg2} − ${avg1} = ${diff}, dibagi proporsi ${n2} / (${n1} + ${n2}), lalu tambahkan ke ${avg1}.`,
          hint: "Rata-rata gabungan = x₁ + [n₂ / (n₁ + n₂)] × (x₂ − x₁).",
          stemHtml: `<p class="font-medium">Rata-rata nilai TIU dari <strong>${n1} peserta</strong> Kelas A adalah <strong>${avg1}</strong>, sedangkan rata-rata dari <strong>${n2} peserta</strong> Kelas B adalah <strong>${avg2}</strong>. Berapakah rata-rata nilai gabungan kedua kelas?</p>`,
          options: uniq.map(x => String(x).replace(".", ",")),
          answer: uniq.indexOf(ans),
          trick: `Trik cepat tanpa kali besar: selisih = ${diff}. Kenaikan dari ${avg1} = (${n2}/${n1 + n2}) × ${diff} = ${Number(((n2 / (n1 + n2)) * diff).toFixed(1))}. Maka rata-rata gabungan = ${String(ans).replace(".", ",")}.`,
          trap: `Langsung menghitung (${avg1} + ${avg2}) ÷ 2 = ${String((avg1 + avg2) / 2).replace(".", ",")} tanpa memperhitungkan bobot jumlah peserta!`
        };
      } else {
        // Kecepatan Menyusul
        const v1 = pick([40, 45, 50]);
        const dv = pick([15, 20, 25]);
        const v2 = v1 + dv;
        const headStartMin = pick([30, 45, 60]);
        const headDist = (v1 * headStartMin) / 60;
        // t = headDist / dv hours
        const tMin = Math.round((headDist / dv) * 60);
        const start2H = 8;
        const start1Min = start2H * 60 - headStartMin;
        const catchMin = start2H * 60 + tMin;
        const fmtT = m => `${String(Math.floor(m / 60)).padStart(2, "0")}.${String(m % 60).padStart(2, "0")} WIB`;
        const ans = fmtT(catchMin);
        const wrongs = [-30, -15, 15, 30, 45].map(d => fmtT(catchMin + d)).filter(x => x !== ans).slice(0, 4);
        const opts = shuffle([ans, ...wrongs]);
        return {
          id: "gen-wp-susul-" + Date.now() + "-" + idx + "-" + randInt(10, 99),
          subtest: "TIU",
          clue1: "Kendaraan kedua MENYUSUL dari belakang → cari dulu selisih jarak awal saat kendaraan ke-2 berangkat, lalu bagi dengan SELISIH kecepatan (v₂ − v₁).",
          clue2: `Jarak awal = ${v1} × (${headStartMin}/60) = ${headDist} km. Waktu susul = ${headDist} ÷ (${v2} − ${v1}) jam, tambahkan ke jam berangkat kendaraan KE-2 (${fmtT(start2H * 60)})!`,
          hint: "t_susul = Jarak Awal ÷ (v₂ − v₁), lalu tambahkan ke jam berangkat kendaraan ke-2.",
          stemHtml: `<p class="font-medium">Kurir A berangkat pukul <strong>${fmtT(start1Min)}</strong> dengan kecepatan <strong>${v1} km/jam</strong>. Pada pukul <strong>${fmtT(start2H * 60)}</strong>, Kurir B menyusul dari titik dan jalur yang sama dengan kecepatan <strong>${v2} km/jam</strong>. Pukul berapakah Kurir B tepat menyusul Kurir A?</p>`,
          options: opts,
          answer: opts.indexOf(ans),
          trick: `Selisih jarak awal = ${v1} × ${headStartMin}/60 = ${headDist} km. t_susul = ${headDist} ÷ (${v2} − ${v1}) = ${headDist} ÷ ${dv} jam = ${tMin} menit. Jam susul = ${fmtT(start2H * 60)} + ${tMin} menit = ${ans}.`,
          trap: "Menambahkan waktu susul ke jam berangkat Kurir A (seharusnya ke jam berangkat Kurir B!)."
        };
      }
    }

    // NEW: Klinik Hitung Kilat 15 Detik (Flash Drill TIU Reflex)
    function generateFlashDrillQuestion(idx) {
      const kind = idx % 4;
      if (kind === 0) {
        // Pecahan Istimewa <-> Persen / Desimal
        const table = [
          { frac: "1/8", pct: "12,5%", dec: "0,125" },
          { frac: "3/8", pct: "37,5%", dec: "0,375" },
          { frac: "5/8", pct: "62,5%", dec: "0,625" },
          { frac: "7/8", pct: "87,5%", dec: "0,875" },
          { frac: "1/6", pct: "16,67%", dec: "0,167" },
          { frac: "5/6", pct: "83,33%", dec: "0,833" },
          { frac: "1/3", pct: "33,33%", dec: "0,333" },
          { frac: "2/3", pct: "66,67%", dec: "0,667" },
          { frac: "1/12", pct: "8,33%", dec: "0,083" }
        ];
        const chosen = pick(table);
        const mult = pick([24, 48, 72, 96]);
        const [num, den] = chosen.frac.split("/").map(Number);
        const ans = Math.round((num / den) * mult);
        const { options, answer } = makeNumericOptions(ans, [-6, -4, -2, 2, 4, 6]);
        return {
          id: "flash-frac-" + Date.now() + "-" + idx + "-" + randInt(10, 99),
          subtest: "TIU",
          clue1: `Konversi kilat: ${chosen.pct} adalah pecahan istimewa ${chosen.frac}!`,
          clue2: `Langsung bagi ${mult} dengan ${den}, lalu kalikan ${num}.`,
          hint: `${chosen.pct} = ${chosen.frac}.`,
          stemHtml: `<p class="font-medium">Hitung kilat dalam <strong>≤ 15 detik</strong>: <span class="font-mono font-extrabold text-xl text-[#1D56E8]">${chosen.pct} × ${mult}</span> = ...</p>`,
          options,
          answer,
          trick: `Ubah ${chosen.pct} = ${chosen.frac}. Lalu (${mult} ÷ ${den}) × ${num} = ${mult / den} × ${num} = ${ans}.`,
          trap: "Mengalikan desimal secara manual bersusun ke bawah sehingga menghabiskan > 40 detik."
        };
      } else if (kind === 1) {
        // Perkalian Cantik (x125, x25, x5)
        const mode = pick([125, 25]);
        const base = mode === 125 ? pick([16, 24, 28, 32, 36, 44, 48, 56]) : pick([16, 24, 28, 36, 44, 48, 52, 64]);
        const ans = base * mode;
        const { options, answer } = makeNumericOptions(ans, [-250, -125, 125, 250, 500, -500]);
        return {
          id: "flash-mul-" + Date.now() + "-" + idx + "-" + randInt(10, 99),
          subtest: "TIU",
          clue1: mode === 125 ? "Trik ×125 = bagi 8 lalu kali 1.000 (atau bagi 4 kali 500)!" : "Trik ×25 = bagi 4 lalu kali 100!",
          clue2: `Hitung ${base} ÷ ${mode === 125 ? 8 : 4} = ${base / (mode === 125 ? 8 : 4)}, lalu tempelkan nolnya!`,
          hint: mode === 125 ? "×125 = ÷8 × 1.000" : "×25 = ÷4 × 100",
          stemHtml: `<p class="font-medium">Hitung kilat tanpa coret panjang: <span class="font-mono font-extrabold text-xl text-[#1D56E8]">${base} × ${mode}</span> = ...</p>`,
          options,
          answer,
          trick: mode === 125
            ? `${base} × 125 = (${base} ÷ 8) × 1.000 = ${base / 8} × 1.000 = ${fmtNum(ans)}.`
            : `${base} × 25 = (${base} ÷ 4) × 100 = ${base / 4} × 100 = ${fmtNum(ans)}.`,
          trap: "Menghitung perkalian 3 digit bersusun ke bawah saat trik ÷8 × 1.000 selesai dalam 5 detik."
        };
      } else if (kind === 2) {
        // Selisih Kuadrat a² - b² = (a-b)(a+b)
        const a = randInt(32, 68);
        const d = pick([2, 3, 4, 5]);
        const b = a - d;
        const ans = (a - b) * (a + b);
        const { options, answer } = makeNumericOptions(ans, [-20, -10, 10, 20, 4]);
        return {
          id: "flash-sq-" + Date.now() + "-" + idx + "-" + randInt(10, 99),
          subtest: "TIU",
          clue1: "Jangan pernah mengkuadratkan satu per satu! Pakai identitas aljabar a² − b² = (a − b)(a + b).",
          clue2: `(${a} − ${b}) × (${a} + ${b}) = ${d} × ${a + b}.`,
          hint: "a² − b² = (a − b)(a + b).",
          stemHtml: `<p class="font-medium">Hitung kilat identitas kuadrat: <span class="font-mono font-extrabold text-xl text-[#1D56E8]">${a}² − ${b}²</span> = ...</p>`,
          options,
          answer,
          trick: `Pakai a² − b² = (a − b)(a + b) = (${a} − ${b})(${a} + ${b}) = ${d} × ${a + b} = ${fmtNum(ans)}.`,
          trap: `Menghitung ${a}² dan ${b}² secara manual lalu mengurangkannya.`
        };
      } else {
        // Kuadrat Cepat 11²..29²
        const n = randInt(13, 29);
        const ans = n * n;
        const { options, answer } = makeNumericOptions(ans, [-20, -10, -4, 4, 10, 20]);
        return {
          id: "flash-q2-" + Date.now() + "-" + idx + "-" + randInt(10, 99),
          subtest: "TIU",
          clue1: `Cek digit satuan dulu: ${n % 10}² berakhiran ${(n * n) % 10} — langsung coret opsi yang satuannya salah!`,
          clue2: `Pecah (${Math.floor(n/10)*10} + ${n%10})² atau hafalan wajib kuadrat 11–30.`,
          hint: "Cek digit satuan dulu untuk eliminasi instan!",
          stemHtml: `<p class="font-medium">Refleks kuadrat wajib TIU: <span class="font-mono font-extrabold text-xl text-[#1D56E8]">${n}²</span> = ...</p>`,
          options,
          answer,
          trick: `${n}² = ${ans}. Digit satuan ${n%10}² = ${(n*n)%10} langsung mengeliminasi sebagian besar pengecoh.`,
          trap: "Lupa hafalan kuadrat 13–29 sehingga buang waktu mengalikan manual."
        };
      }
    }

    // Ensure every procedural question also exposes clue1 & clue2
    function enrichProceduralClues(q) {
      if (!q.clue1) q.clue1 = q.hint || "Scan pola hubungan angka/gambar di 5 detik pertama sebelum menghitung.";
      if (!q.clue2) q.clue2 = "Tulis langkah awal di kertas buram lalu eliminasi opsi yang jelas menyimpang (cek satuan / tanda / 1 elemen kunci).";
      return q;
    }

    function buildProceduralSet(genFn, n, numPatterns) {
      const deck = [];
      while (deck.length < n) {
        const batch = shuffle(Array.from({ length: numPatterns }, (_, k) => k));
        deck.push(...batch);
      }
      return deck.slice(0, n).map((patIdx, i) => {
        const q = enrichProceduralClues(genFn(patIdx));
        q.id = q.id + "-" + i;
        return q;
      });
    }

    window.DRILL_GENERATORS = {
      LETTERS,
      randInt,
      pick,
      shuffle,
      fmtNum,
      shuffleQuestionOptions,
      makeNumericOptions,
      buildProceduralSet,
      generateBoxOrTableQuestion,
      generateEquivOpQuestion,
      generateSeriesQuestion: generateSeriesQuestionV3,
      generateMatrixFiguralQuestion,
      generateFiguralAnalogySerialQuestion,
      generateDSQuestion,
      generateAnalitisProseduralQuestion,
      generateWordProblemQuestion,
      generateFlashDrillQuestion
    };

})();
