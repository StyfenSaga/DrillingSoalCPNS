// =============================================================================
// BANK SOAL KURASI 100% PURE HOTS SKD CPNS 2027 (AL FAIZ TO × KEPMENPANRB 674/2026)
// Total: 245 soal HOTS terkurasi (ZERO filler hafalan, ZERO label aspek TKP)
// =============================================================================
window.CURATED_BANKS = {
  "tiu-ds": [
    {
      "id": "ds-v2-01",
      "subtest": "TIU",
      "clue1": "Uji Pernyataan (1) apakah menghasilkan tepat 1 nilai x atau 2 nilai (±).",
      "clue2": "Tutup Pernyataan (1) total saat menguji Pernyataan (2): cek daftar faktor prima dari 35.",
      "hint": "Hati-hati persamaan kuadrat menghasilkan dua akar (±), sedangkan faktor prima selalu positif.",
      "stemHtml": "<p class=\"font-medium\">Berapakah nilai bilangan bulat <strong>x</strong>?</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1\"><div><strong>(1)</strong> x² = 25</div><div><strong>(2)</strong> x adalah faktor prima dari 35 yang lebih kecil dari 7</div></div>",
      "options": [
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
        "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
        "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
        "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."
      ],
      "answer": 1,
      "trick": "Pernyataan (1): x² = 25 → x = 5 atau x = −5 (tidak tunggal, TIDAK cukup). Pernyataan (2): faktor prima 35 adalah {5, 7}; yang kurang dari 7 hanya x = 5 (tunggal, CUKUP). Jadi (2) SAJA cukup.",
      "trap": "Mengira x² = 25 pasti x = 5 lalu memilih opsi D (keduanya cukup sendiri)."
    },
    {
      "id": "ds-v2-02",
      "subtest": "TIU",
      "clue1": "Periksa syarat apakah a > b dari (1) dengan menguji bilangan positif dan negatif.",
      "clue2": "Jika (1) dan (2) digabung, a² > b² dengan b > 0 dan a > 0 memaksa a > b.",
      "hint": "Uji nilai negatif (misal a = −5, b = 3) pada pertidaksamaan kuadrat!",
      "stemHtml": "<p class=\"font-medium\">Apakah <strong>a &gt; b</strong>?</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1\"><div><strong>(1)</strong> a² &gt; b²</div><div><strong>(2)</strong> a &gt; 0 dan b &gt; 0</div></div>",
      "options": [
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
        "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
        "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
        "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."
      ],
      "answer": 2,
      "trick": "Pernyataan (1) saja: bisa a = −5, b = 2 (a < b) atau a = 5, b = 2 (a > b) → tidak cukup. Pernyataan (2) saja tidak membandingkan besar a dan b. Gabungan (1) & (2): karena keduanya positif, a² > b² pasti a > b → BERSAMA-SAMA cukup.",
      "trap": "Langsung mencoret pangkat dua pada a² > b² tanpa mengecek kemungkinan bilangan negatif."
    },
    {
      "id": "ds-v2-03",
      "subtest": "TIU",
      "clue1": "Sederhanakan pertanyaan: xy > 0 artinya x dan y bertanda SAMA (sama-sama + atau sama-sama −).",
      "clue2": "Uji Pernyataan (2): apakah x + y > 0 menjamin tanda keduanya sama? Coba x = 5, y = −2.",
      "hint": "Ingat: x/y > 0 ekuivalen dengan xy > 0 untuk y ≠ 0.",
      "stemHtml": "<p class=\"font-medium\">Apakah hasil kali <strong>x × y &gt; 0</strong>?</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1\"><div><strong>(1)</strong> x / y &gt; 0</div><div><strong>(2)</strong> x + y &gt; 0</div></div>",
      "options": [
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
        "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
        "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
        "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."
      ],
      "answer": 0,
      "trick": "Pernyataan (1): x/y > 0 hanya terjadi jika x dan y bertanda sama (keduanya + atau keduanya −), sehingga x × y PASTI > 0 (CUKUP). Pernyataan (2): x = 5, y = −1 memberi x+y > 0 tapi xy < 0 (TIDAK cukup).",
      "trap": "Mengira x/y > 0 hanya berlaku saat x > 0 dan y > 0, padahal sama-sama negatif juga menghasilkan xy > 0."
    },
    {
      "id": "ds-v2-04",
      "subtest": "TIU",
      "clue1": "Faktorkan selisih kuadrat: p² − q² = (p − q)(p + q).",
      "clue2": "Untuk mengetahui nilai tunggal (p − q)(p + q), periksa apakah kita butuh kedua faktor sekaligus.",
      "hint": "Jika hanya salah satu dari (p + q) atau (p − q) yang diketahui, apakah hasil kalinya bisa ditentukan?",
      "stemHtml": "<p class=\"font-medium\">Berapakah nilai dari <strong>p² − q²</strong>?</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1\"><div><strong>(1)</strong> p + q = 14</div><div><strong>(2)</strong> p − q = 4</div></div>",
      "options": [
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
        "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
        "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
        "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."
      ],
      "answer": 2,
      "trick": "Gunakan identitas p² − q² = (p + q)(p − q). Masing-masing pernyataan saja hanya memberi 1 faktor (tidak cukup). Bersama-sama langsung dapat 14 × 4 = 56 tanpa perlu mencari p dan q satu per satu!",
      "trap": "Terlalu lama mencari p = 9 dan q = 5 secara manual padahal cukup kalikan 14 × 4."
    },
    {
      "id": "ds-v2-05",
      "subtest": "TIU",
      "clue1": "Cek apakah k bisa bernilai 0 pada Pernyataan (1)!",
      "clue2": "Pada Pernyataan (2), bilangan bulat antara −1 dan 2 hanya {0, 1} — cek apakah keduanya memenuhi.",
      "hint": "Selalu uji angka batas: 0, 1, dan bilangan negatif.",
      "stemHtml": "<p class=\"font-medium\">Jika <strong>k</strong> adalah bilangan bulat, apakah <strong>k &gt; 0</strong>?</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1\"><div><strong>(1)</strong> k² = k</div><div><strong>(2)</strong> k³ = 1</div></div>",
      "options": [
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
        "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
        "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
        "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."
      ],
      "answer": 1,
      "trick": "Pernyataan (1): k² − k = 0 → k(k − 1) = 0 → k = 0 (tidak > 0) atau k = 1 (> 0) → TIDAK cukup. Pernyataan (2): k³ = 1 hanya punya satu akar real k = 1, sehingga PASTI k > 0 → (2) SAJA cukup.",
      "trap": "Lupa menguji k = 0 pada persamaan k² = k."
    },
    {
      "id": "ds-v2-06",
      "subtest": "TIU",
      "clue1": "Ingat rumus rata-rata gabungan tidak membutuhkan jumlah siswa persis, cukup RASIO jumlah siswa pria dan wanita!",
      "clue2": "Bandingkan informasi (1) dan (2): apakah keduanya memberi rasio, atau hanya salah satu?",
      "hint": "Ubah persentase siswa perempuan menjadi rasio L : P.",
      "stemHtml": "<p class=\"font-medium\">Di suatu kelas, rata-rata nilai peserta laki-laki adalah <strong>76</strong> dan peserta perempuan adalah <strong>84</strong>. Berapakah rata-rata nilai seluruh kelas?</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1\"><div><strong>(1)</strong> Jumlah seluruh peserta di kelas adalah 40 orang.</div><div><strong>(2)</strong> Banyaknya peserta perempuan adalah 25% dari total peserta kelas.</div></div>",
      "options": [
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
        "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
        "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
        "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."
      ],
      "answer": 1,
      "trick": "Rata-rata gabungan hanya bergantung pada rasio (bobot) kelompok, bukan total 40 orang! Pernyataan (1) tanpa rasio tidak cukup. Pernyataan (2) memberi bobot 25% (1 bagian) perempuan & 75% (3 bagian) laki-laki → rata-rata = (3×76 + 1×84)/4 = 78. Jadi (2) SAJA cukup!",
      "trap": "Mengira total peserta (40 orang) wajib diketahui untuk menghitung rata-rata gabungan sehingga memilih C."
    },
    {
      "id": "ds-v2-07",
      "subtest": "TIU",
      "clue1": "Ubah ke perbandingan 3 data (P, Q, R) sesuai kisi-kisi 674/2026: ubah semua ke pecahan atau desimal 3 angka.",
      "clue2": "Gunakan pendekatan cepat: 5/8 = 0,625; 62% = 0,620; bandingkan R = 11/18.",
      "hint": "Jangan hitung panjang; gunakan pecahan istimewa 1/8 = 0,125 dan 1/9 = 0,111.",
      "stemHtml": "<p class=\"font-medium\"><strong>Perbandingan Kuantitatif 3 Data (674/2026):</strong><br>Diketahui tiga nilai kuantitatif berikut:<br><strong>P</strong> = 5/8 &nbsp;&middot;&nbsp; <strong>Q</strong> = 62% &nbsp;&middot;&nbsp; <strong>R</strong> = 11/18.<br>Manakah hubungan urutan yang paling tepat?</p>",
      "options": [
        "Q < R < P",
        "R < Q < P",
        "Q < P < R",
        "P < R < Q",
        "R < P < Q"
      ],
      "answer": 1,
      "trick": "Ubah ke desimal: P = 5/8 = 0,625; Q = 62% = 0,620; R = 11/18 = 0,611... Urutan dari terkecil ke terbesar: R (0,611) < Q (0,620) < P (0,625).",
      "trap": "Mengira 11/18 lebih besar dari 5/8 karena pembilang dan penyebutnya lebih besar."
    },
    {
      "id": "ds-v2-08",
      "subtest": "TIU",
      "clue1": "Gunakan sifat perbandingan 3 variabel (P, Q, R): uji dengan substitusi angka nyata yang memenuhi syarat.",
      "clue2": "Substitusi a = 3, b = 2 (memenuhi a > b > 0) lalu cek apakah urutan tetap sama untuk pecahan kecil (a = 0,5, b = 0,2).",
      "hint": "Selalu uji 2 tipe angka: bilangan bulat > 1 dan pecahan antara 0 dan 1.",
      "stemHtml": "<p class=\"font-medium\"><strong>Perbandingan Kuantitatif 3 Data:</strong><br>Diketahui <strong>a &gt; b &gt; 1</strong>. Didefinisikan:<br><strong>P</strong> = (a + b) / a &nbsp;&middot;&nbsp; <strong>Q</strong> = (a + b) / b &nbsp;&middot;&nbsp; <strong>R</strong> = 2.<br>Manakah hubungan yang PASTI benar?</p>",
      "options": [
        "P < R < Q",
        "R < P < Q",
        "P < Q < R",
        "Q < R < P",
        "Hubungan P, Q, dan R tidak dapat ditentukan"
      ],
      "answer": 0,
      "trick": "Pecah masing-masing: P = 1 + b/a. Karena b < a, maka b/a < 1 → P < 2 (P < R). Sementara Q = a/b + 1. Karena a > b, maka a/b > 1 → Q > 2 (Q > R). Maka PASTI P < R < Q!",
      "trap": "Tidak memecah pecahan (a+b)/a menjadi 1 + b/a sehingga ragu apakah berlaku untuk semua bilangan."
    },
    {
      "id": "ds-v2-09",
      "subtest": "TIU",
      "clue1": "Hati-hati kata \"sisa\": diskon bertingkat tidak dijumlahkan langsung (20% + 25% ≠ 45%)!",
      "clue2": "Bandingkan faktor pengali harga akhir untuk P, Q, dan R.",
      "hint": "Harga setelah diskon d% adalah (100% − d%) × harga awal.",
      "stemHtml": "<p class=\"font-medium\"><strong>Perbandingan Kuantitatif 3 Data:</strong><br>Sebuah toko menawarkan tiga skema potongan untuk barang berharga sama:<br><strong>P</strong> = harga akhir setelah diskon 30% lalu diskon 20%.<br><strong>Q</strong> = harga akhir setelah diskon tunggal 45%.<br><strong>R</strong> = harga akhir setelah diskon 25% lalu diskon 25%.<br>Manakah urutan harga akhir dari yang PALING MURAH?</p>",
      "options": [
        "Q < P < R",
        "P < Q < R",
        "R < Q < P",
        "Q < R < P",
        "P = Q < R"
      ],
      "answer": 0,
      "trick": "Pakai harga dasar 100: P = 100 × 0,7 × 0,8 = 56; Q = 100 × 0,55 = 55; R = 100 × 0,75 × 0,75 = 56,25. Paling murah: Q (55) < P (56) < R (56,25).",
      "trap": "Mengira diskon 30% + 20% = 50% (lebih murah dari 45%) padahal diskon kedua dihitung dari harga sisa."
    },
    {
      "id": "ds-v2-10",
      "subtest": "TIU",
      "clue1": "Cek apakah jumlah n bilangan berurutan selalu kelipatan n untuk n ganjil.",
      "clue2": "Uji Pernyataan (2): bilangan ganjil berurutan bisa bernilai 3, 5, 7 (kelipatan 3) atau 1, 3, 5 (kelipatan 3) — cek jumlahnya selalu 3× tengah!",
      "hint": "Tulis 3 bilangan berurutan sebagai (m − d), m, (m + d). Jumlahnya = 3m!",
      "stemHtml": "<p class=\"font-medium\">Apakah jumlah tiga bilangan bulat positif <strong>a + b + c</strong> habis dibagi <strong>3</strong>?</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1\"><div><strong>(1)</strong> a, b, dan c merupakan tiga bilangan bulat berurutan.</div><div><strong>(2)</strong> a, b, dan c membentuk barisan aritmetika dengan beda 2.</div></div>",
      "options": [
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
        "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
        "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
        "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."
      ],
      "answer": 3,
      "trick": "Setiap 3 suku barisan aritmetika (m − d) + m + (m + d) = 3m, yang PASTI habis dibagi 3 berapapun bedanya d! Baik (1) dengan d = 1 maupun (2) dengan d = 2 masing-masing SUDAH CUKUP menjawab \"Ya\".",
      "trap": "Tidak menyederhanakan ke bentuk simetris (m−d, m, m+d) sehingga ragu pada Pernyataan (2)."
    },
    {
      "id": "ds-v2-11",
      "subtest": "TIU",
      "clue1": "Perhatikan apakah harga masing-masing item bisa ditentukan jika kedua persamaan ternyata kelipatan satu sama lain!",
      "clue2": "Kalikan Persamaan (1) dengan 2 dan bandingkan dengan Persamaan (2).",
      "hint": "Waspada sistem persamaan dependen (identik secara aljabar)!",
      "stemHtml": "<p class=\"font-medium\">Berapakah harga <strong>1 buku tulis</strong> di koperasi sekolah?</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1\"><div><strong>(1)</strong> Harga 2 buku tulis dan 3 pulpen adalah Rp23.000.</div><div><strong>(2)</strong> Harga 4 buku tulis dan 6 pulpen adalah Rp46.000.</div></div>",
      "options": [
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
        "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
        "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
        "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."
      ],
      "answer": 4,
      "trick": "Jebakan klasik Al Faiz! Persamaan (2): 4B + 6P = 46.000 hanyalah 2 × Persamaan (1) (2B + 3P = 23.000). Karena kedua persamaan identik, kita tetap punya 1 persamaan dengan 2 variabel → (1) dan (2) TIDAK cukup!",
      "trap": "Melihat ada 2 persamaan dan 2 variabel lalu refleks memilih C tanpa mengecek apakah persamaan kedua hanya kelipatan persamaan pertama."
    },
    {
      "id": "ds-v2-12",
      "subtest": "TIU",
      "clue1": "Hitung P dengan rumus cepat kecepatan rata-rata pulang-pergi (bukan rata-rata aritmetika biasa!).",
      "clue2": "Kecepatan rata-rata jarak sama = 2·v₁·v₂ / (v₁ + v₂) selalu LEBIH KECIL dari (v₁ + v₂)/2.",
      "hint": "Ingat rata-rata harmonik selalu lebih kecil daripada rata-rata aritmetika jika v₁ ≠ v₂.",
      "stemHtml": "<p class=\"font-medium\"><strong>Perbandingan Kuantitatif 3 Data:</strong><br>Sebuah kendaraan menempuh rute A ke B dengan kecepatan 60 km/jam, lalu kembali B ke A lewat rute sama dengan kecepatan 40 km/jam.<br><strong>P</strong> = kecepatan rata-rata seluruh perjalanan (km/jam)<br><strong>Q</strong> = 50 km/jam &nbsp;&middot;&nbsp; <strong>R</strong> = 48 km/jam.<br>Manakah hubungan yang benar?</p>",
      "options": [
        "P = R < Q",
        "R < P = Q",
        "P < R < Q",
        "R < P < Q",
        "Q < P = R"
      ],
      "answer": 0,
      "trick": "Kecepatan rata-rata jarak sama = (2 × 60 × 40) / (60 + 40) = 4.800 / 100 = 48 km/jam. Jadi P = 48 = R, dan keduanya kurang dari Q (50) → P = R < Q.",
      "trap": "Menghitung (60 + 40)/2 = 50 sehingga terkecoh memilih P = Q."
    },
    {
      "id": "ds-v2-13",
      "subtest": "TIU",
      "clue1": "Ubah perbandingan menjadi 1 variabel dasar: misalkan umur C = x, lalu nyatakan A dan B dalam x.",
      "clue2": "Cek apakah jumlah A + B + C dibutuhkan, atau selisih A − C sudah cukup mencari x.",
      "hint": "Tulis A : B : C dalam satu rasio gabungan terlebih dahulu.",
      "stemHtml": "<p class=\"font-medium\">Perbandingan usia <strong>Andi : Budi = 3 : 4</strong> dan <strong>Budi : Citra = 2 : 5</strong>. Berapakah usia Budi saat ini?</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1\"><div><strong>(1)</strong> Selisih usia Citra dan Andi adalah 21 tahun.</div><div><strong>(2)</strong> Jumlah usia ketiganya adalah 51 tahun.</div></div>",
      "options": [
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
        "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
        "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
        "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."
      ],
      "answer": 3,
      "trick": "Samakan rasio Budi: A : B : C = 3 : 4 : 10 (total 17 bagian, selisih C − A = 7 bagian). Dari (1): 7 bagian = 21 → 1 bagian = 3 → Budi = 12 (CUKUP). Dari (2): 17 bagian = 51 → 1 bagian = 3 → Budi = 12 (CUKUP). Jadi (1) SAJA cukup dan (2) SAJA cukup!",
      "trap": "Mengira butuh kedua pernyataan sekaligus padahal rasio 3 variabel cukup dikunci oleh 1 angka nyata saja."
    },
    {
      "id": "ds-v2-14",
      "subtest": "TIU",
      "clue1": "Gunakan selisih kuadrat a² − b² = (a − b)(a + b) pada nilai P dan Q.",
      "clue2": "Bandingkan nilai eksak P, Q, dan R tanpa mengkuadratkan manual.",
      "hint": "99² − 97² = (99 − 97)(99 + 97) = 2 × 196.",
      "stemHtml": "<p class=\"font-medium\"><strong>Perbandingan Kuantitatif 3 Data:</strong><br>Diketahui:<br><strong>P</strong> = 99² − 97² &nbsp;&middot;&nbsp; <strong>Q</strong> = 20² − 2² &nbsp;&middot;&nbsp; <strong>R</strong> = 4 × 98.<br>Manakah pernyataan yang tepat?</p>",
      "options": [
        "P = R < Q",
        "P = R > Q",
        "Q < P < R",
        "R < P < Q",
        "P = Q = R"
      ],
      "answer": 0,
      "trick": "P = (99 − 97)(99 + 97) = 2 × 196 = 392. Q = 400 − 4 = 396. R = 4 × 98 = 392. Maka P = R (392) < Q (396)!",
      "trap": "Salah mengalikan 2 × 196 atau mengira 99² − 97² lebih besar dari 400."
    },
    {
      "id": "ds-v2-15",
      "subtest": "TIU",
      "clue1": "Periksa syarat luas persegi panjang = p × l dan keliling = 2(p + l).",
      "clue2": "Apakah mengetahui diagonal d saja cukup mencari luas? Cek d² = p² + l² (masih 2 variabel).",
      "hint": "Gunakan identitas (p + l)² = p² + l² + 2pl!",
      "stemHtml": "<p class=\"font-medium\">Berapakah <strong>luas</strong> sebuah persegi panjang?</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1\"><div><strong>(1)</strong> Keliling persegi panjang tersebut adalah 28 cm.</div><div><strong>(2)</strong> Panjang diagonal persegi panjang tersebut adalah 10 cm.</div></div>",
      "options": [
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
        "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
        "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
        "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."
      ],
      "answer": 2,
      "trick": "Dari (1): p + l = 14 (banyak pasangan luas berbeda → tidak cukup). Dari (2): p² + l² = 100 (tidak cukup). Gabungkan keduanya: 2pl = (p + l)² − (p² + l²) = 196 − 100 = 96 → luas pl = 48 cm²! Jadi BERSAMA-SAMA cukup.",
      "trap": "Mengira luas tidak bisa dihitung karena p dan l tidak disebutkan masing-masing."
    },
    {
      "id": "ds-v2-16",
      "subtest": "TIU",
      "clue1": "Uji bilangan pecahan antara 0 dan 1 (misal x = 1/2) terhadap pertidaksamaan x² < x.",
      "clue2": "Kapan x² < x terjadi? Hanya saat 0 < x < 1!",
      "hint": "Pindahkan ke satu ruas: x² − x < 0 → x(x − 1) < 0.",
      "stemHtml": "<p class=\"font-medium\">Apakah <strong>0 &lt; x &lt; 1</strong>?</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1\"><div><strong>(1)</strong> x² &lt; x</div><div><strong>(2)</strong> x³ &lt; x</div></div>",
      "options": [
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
        "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
        "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
        "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."
      ],
      "answer": 0,
      "trick": "Pernyataan (1): x(x − 1) < 0 HANYA dipenuhi saat 0 < x < 1 → PASTI \"Ya\" (CUKUP). Pernyataan (2): x(x² − 1) < 0 dipenuhi oleh 0 < x < 1 DAN x < −1 (misal x = −2 memberi −8 < −2) → TIDAK cukup!",
      "trap": "Mengira x³ < x juga hanya berlaku untuk pecahan 0 < x < 1, lupa menguji x = −2."
    },
    {
      "id": "ds-v2-17",
      "subtest": "TIU",
      "clue1": "Hitung P dan Q dengan sifat logika persen: a% dari b SAMA DENGAN b% dari a!",
      "clue2": "Bandingkan 18% × 250 vs 25% × 180 vs 45.",
      "hint": "Ubah persen menjadi pecahan sederhana: 25% = 1/4.",
      "stemHtml": "<p class=\"font-medium\"><strong>Perbandingan Kuantitatif 3 Data:</strong><br>Diketahui:<br><strong>P</strong> = 18% dari 250 &nbsp;&middot;&nbsp; <strong>Q</strong> = 25% dari 180 &nbsp;&middot;&nbsp; <strong>R</strong> = 3/8 dari 128.<br>Manakah hubungan yang tepat?</p>",
      "options": [
        "P = Q < R",
        "P < Q < R",
        "R < P = Q",
        "P = Q = R",
        "Q < P < R"
      ],
      "answer": 0,
      "trick": "P = 0,18 × 250 = 45. Q = 1/4 × 180 = 45 (sifat simetris a% × b = b% × a!). R = 3/8 × 128 = 3 × 16 = 48. Jadi P = Q < R.",
      "trap": "Menghitung manual 18 × 250 lalu keliru menaruh koma desimal."
    },
    {
      "id": "ds-v2-18",
      "subtest": "TIU",
      "clue1": "Perhatikan syarat bilangan prima: 2 adalah SATU-SATUNYA bilangan prima genap!",
      "clue2": "Uji n = 2 pada Pernyataan (1) dan Pernyataan (2).",
      "hint": "Jangan pernah melupakan angka 2 saat soal menyebut \"bilangan prima\"!",
      "stemHtml": "<p class=\"font-medium\">Jika <strong>n</strong> adalah bilangan prima, apakah <strong>n</strong> bilangan ganjil?</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1\"><div><strong>(1)</strong> n &gt; 2</div><div><strong>(2)</strong> n + 1 adalah bilangan genap</div></div>",
      "options": [
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
        "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
        "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
        "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."
      ],
      "answer": 3,
      "trick": "Pernyataan (1): semua bilangan prima > 2 (3, 5, 7, ...) pasti ganjil → CUKUP. Pernyataan (2): jika n + 1 genap, maka n pasti ganjil → CUKUP. Keduanya cukup sendiri (D)!",
      "trap": "Mengira harus menggabungkan kedua pernyataan atau ragu pada n + 1 genap."
    },
    {
      "id": "ds-v2-19",
      "subtest": "TIU",
      "clue1": "Uji batas: apakah 2x + 3y selalu genap jika x dan y bulat?",
      "clue2": "2x PASTI genap untuk sembarang x bulat! Maka sifat ganjil/genap 2x + 3y HANYA bergantung pada y.",
      "hint": "Abaikan suku 2x karena 2 × (bilangan bulat) selalu genap.",
      "stemHtml": "<p class=\"font-medium\">Jika <strong>x</strong> dan <strong>y</strong> adalah bilangan bulat, apakah <strong>2x + 3y</strong> merupakan bilangan genap?</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1\"><div><strong>(1)</strong> x adalah bilangan ganjil.</div><div><strong>(2)</strong> y adalah bilangan genap.</div></div>",
      "options": [
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
        "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
        "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
        "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."
      ],
      "answer": 1,
      "trick": "2x selalu genap berapapun nilai x. Jadi paritas (2x + 3y) 100% ditentukan oleh 3y (yaitu y sendiri). Pernyataan (1) tidak memberi info tentang y (TIDAK cukup). Pernyataan (2): y genap → 3y genap → genap + genap = genap (CUKUP)!",
      "trap": "Terjebak mengira x harus diketahui untuk memastikan nilai 2x + 3y."
    },
    {
      "id": "ds-v2-20",
      "subtest": "TIU",
      "clue1": "Gunakan sifat perbandingan berbalik nilai pada P, Q, dan R untuk pekerjaan yang sama.",
      "clue2": "Total beban kerja = Pekerja × Hari. Bandingkan hari selesai pada skenario P, Q, R.",
      "hint": "Hitung total orang-hari terlebih dahulu: 12 × 20 = 240 orang-hari.",
      "stemHtml": "<p class=\"font-medium\"><strong>Perbandingan Kuantitatif 3 Data:</strong><br>Suatu pekerjaan selesai dalam 20 hari oleh 12 pekerja.<br><strong>P</strong> = jumlah hari jika dikerjakan 15 pekerja.<br><strong>Q</strong> = jumlah hari jika 12 pekerja ditambah 4 pekerja baru.<br><strong>R</strong> = 15 hari.<br>Manakah urutan yang benar?</p>",
      "options": [
        "Q = R < P",
        "R < Q < P",
        "P < Q = R",
        "Q < R < P",
        "P = Q > R"
      ],
      "answer": 0,
      "trick": "Total beban = 12 × 20 = 240 orang-hari. P = 240 / 15 = 16 hari. Q = 240 / (12 + 4) = 240 / 16 = 15 hari. R = 15 hari. Maka Q = R (15) < P (16)!",
      "trap": "Salah membaca \"ditambah 4 pekerja baru\" menjadi 4 pekerja saja, atau memakai perbandingan senilai."
    },
    {
      "id": "ds-h1",
      "subtest": "TIU",
      "hint": "Uji kedua persamaan secara terpisah. Ingat persamaan kuadrat dan nilai mutlak masing-masing memiliki dua akar!",
      "stemHtml": "<p class=\"font-medium\">Diketahui <strong>x</strong> adalah bilangan real. Berapakah nilai tunggal dari <strong>x</strong>?</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1\"><div><strong>(1)</strong> x² − 5x + 6 = 0</div><div><strong>(2)</strong> |2x − 4| = 2</div></div>",
      "options": [
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
        "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
        "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
        "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."
      ],
      "answer": 2,
      "trick": "(1) (x−2)(x−3)=0 ⇒ x ∈ {2, 3} (belum unik). (2) 2x−4 = ±2 ⇒ x ∈ {3, 1} (belum unik). Irisan (1) ∩ (2) menghasilkan nilai tunggal x = 3 → DUA pernyataan bersama-sama cukup.",
      "trap": "Lupa bahwa nilai mutlak |2x − 4| = 2 memiliki dua solusi (3 dan 1) sehingga mengira (2) saja cukup.",
      "clue1": "Uji kedua persamaan secara terpisah. Ingat persamaan kuadrat dan nilai mutlak masing-masing memiliki dua akar!",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ds-h2",
      "subtest": "TIU",
      "hint": "Jebakan FR BKN klasik: untuk x > 0, wajib uji 3 wilayah sekaligus: 0 < x < 1 (pecahan), x = 1, dan x > 1!",
      "stemHtml": "<p class=\"font-medium\"><strong>Perbandingan Kuantitatif (FR BKN):</strong> Diketahui bilangan real <strong>x &gt; 0</strong>. Jika <strong>P = x² + 1</strong> dan <strong>Q = x + 1</strong>, hubungan yang tepat antara P dan Q adalah ....</p>",
      "options": [
        "P > Q",
        "P < Q",
        "P = Q",
        "P = 2Q − 1",
        "Hubungan antara P dan Q tidak dapat ditentukan dari informasi yang tersedia."
      ],
      "answer": 4,
      "trick": "Kurangkan 1 di kedua sisi → cukup bandingkan x² vs x! Jika x = 0,5 (0 < x < 1) maka x² = 0,25 < 0,5 (P < Q). Jika x = 1 maka P = Q. Jika x = 2 maka x² = 4 > 2 (P > Q). Karena berubah-ubah → tidak dapat ditentukan!",
      "trap": "Peserta pintar secara refleks hanya menguji bilangan bulat x = 2, 3, ... sehingga terjebak memilih P > Q.",
      "clue1": "Jebakan FR BKN klasik: untuk x > 0, wajib uji 3 wilayah sekaligus: 0 < x < 1 (pecahan), x = 1, dan x > 1!",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ds-h3",
      "subtest": "TIU",
      "hint": "Uji nilai pecahan negatif seperti a = −1/2! Perhatikan tanda pangkat genap vs ganjil vs kebalikan 1/a.",
      "stemHtml": "<p class=\"font-medium\"><strong>Perbandingan Kuantitatif 3 Data (674/2026):</strong> Diketahui bilangan real <strong>a</strong> memenuhi <strong>−1 &lt; a &lt; 0</strong>. Jika P = a², Q = a³, dan R = 1/a, urutan nilai dari yang <strong>terbesar hingga terkecil</strong> adalah ....</p>",
      "options": [
        "P > Q > R",
        "P > R > Q",
        "Q > P > R",
        "R > P > Q",
        "Q > R > P"
      ],
      "answer": 0,
      "trick": "Substitusi a = −1/2: P = +1/4, Q = −1/8, R = −2. Jelas +1/4 > −1/8 > −2 ⇒ P > Q > R!",
      "trap": "Menyamakan dengan rentang 0 < a < 1 (yang membuat 1/a paling besar).",
      "clue1": "Uji nilai pecahan negatif seperti a = −1/2! Perhatikan tanda pangkat genap vs ganjil vs kebalikan 1/a.",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ds-h4",
      "subtest": "TIU",
      "hint": "FR Susul-Menyusul Beda Jam Berangkat: hitung dulu jarak head-start kendaraan A sebelum B berangkat, lalu bagi dengan selisih kecepatan!",
      "stemHtml": "<p class=\"font-medium\">Mobil dinas A berangkat dari Kota X menuju Kota Y pukul <strong>07.30</strong> dengan kecepatan rata-rata <strong>60 km/jam</strong>. Melalui rute yang sama, Mobil B berangkat pukul <strong>08.15</strong> dengan kecepatan rata-rata <strong>80 km/jam</strong>. Pada pukul berapakah Mobil B tepat menyusul Mobil A?</p>",
      "options": [
        "10.00",
        "10.15",
        "10.30",
        "10.45",
        "11.00"
      ],
      "answer": 2,
      "trick": "Selisih waktu berangkat = 45 menit = 3/4 jam. Jarak head-start A = 60 × 3/4 = 45 km. Waktu menyusul = 45 ÷ (80 − 60) = 45 ÷ 20 = 2,25 jam = 2 jam 15 menit. Tambah dari jam berangkat B (08.15 + 2 jam 15 menit) = 10.30!",
      "trap": "Jebakan hasil antara: menambahkan 2 jam 15 menit ke jam berangkat A (07.30 → 09.45) atau salah ubah 0,25 jam jadi 25 menit!",
      "clue1": "FR Susul-Menyusul Beda Jam Berangkat: hitung dulu jarak head-start kendaraan A sebelum B berangkat, lalu bagi dengan selisih kecepatan!",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ds-h5",
      "subtest": "TIU",
      "hint": "Samakan satuan ketiga data (674/2026: Perbandingan 3 Data)! Konversi semua ke satuan yang sama atau persen/desimal.",
      "stemHtml": "<p class=\"font-medium\"><strong>Perbandingan 3 Data (674/2026):</strong> Tiga tim menyelesaikan target pemeriksaan berkas dengan produktivitas:<br>• Tim P: 36 berkas dalam 45 menit.<br>• Tim Q: 0,9 berkas per menit.<br>• Tim R: 51 berkas per jam.<br>Urutan tim dari yang <strong>paling cepat hingga paling lambat</strong> adalah ....</p>",
      "options": [
        "Q > R > P",
        "Q > P > R",
        "R > Q > P",
        "P > Q > R",
        "R > P > Q"
      ],
      "answer": 0,
      "trick": "Samakan ke berkas/jam (×60): Tim P = (36/45)×60 = 48 berkas/jam; Tim Q = 0,9×60 = 54 berkas/jam; Tim R = 51 berkas/jam. Jadi urutan tercepat: Q (54) > R (51) > P (48)!",
      "trap": "Membandingkan angka mentah tanpa menyamakan satuan menit dan jam.",
      "clue1": "Samakan satuan ketiga data (674/2026: Perbandingan 3 Data)! Konversi semua ke satuan yang sama atau persen/desimal.",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ds-h6",
      "subtest": "TIU",
      "hint": "Jebakan Carry-Over Bias di Kecukupan Data: tutup (1) saat mengecek (2), dan cek apakah keliling persegi panjang saja menentukan luas!",
      "stemHtml": "<p class=\"font-medium\">Sebuah ruang arsip berbentuk persegi panjang memiliki keliling <strong>28 meter</strong>. Berapakah <strong>luas</strong> ruang arsip tersebut?</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1\"><div><strong>(1)</strong> Salah satu sisinya berukuran 8 meter.</div><div><strong>(2)</strong> Panjang diagonal ruang arsip tersebut adalah 10 meter.</div></div>",
      "options": [
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
        "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
        "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
        "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."
      ],
      "answer": 3,
      "trick": "Dari stem: p + l = 14. Cek (1) saja: satu sisi 8 → sisi lain 6 → Luas = 48 (CUKUP!). Tutup (1), cek (2) saja: p² + l² = 10² = 100. Pakai identitas (p+l)² = p² + l² + 2pl ⇒ 196 = 100 + 2pl ⇒ pl = 48 (CUKUP JUGA!). Jadi (1) SAJA cukup DAN (2) SAJA cukup!",
      "trap": "Lupa identitas aljabar (p+l)² − (p²+l²) = 2pl sehingga mengira (2) tidak cukup lalu memilih A!",
      "clue1": "Jebakan Carry-Over Bias di Kecukupan Data: tutup (1) saat mengecek (2), dan cek apakah keliling persegi panjang saja menentukan luas!",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ds-h7",
      "subtest": "TIU",
      "hint": "Ingat: x·y > 0 berarti x dan y BERTANDA SAMA (bisa keduanya positif ATAU keduanya negatif)!",
      "stemHtml": "<p class=\"font-medium\">Diketahui <strong>x</strong> dan <strong>y</strong> bilangan real tak nol. Apakah <strong>x/y &gt; 1</strong>?</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1\"><div><strong>(1)</strong> x &gt; y</div><div><strong>(2)</strong> x · y &gt; 0</div></div>",
      "options": [
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
        "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
        "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
        "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."
      ],
      "answer": 4,
      "trick": "Gabung (1)&(2): jika x=4, y=2 → x/y = 2 > 1 (YA). Jika x=−1, y=−2 → x>y dan (−1)(−2)=2>0, tapi x/y = 0,5 < 1 (TIDAK!). Keduanya tetap tidak cukup!",
      "trap": "Mengira x·y > 0 menjamin x dan y positif.",
      "clue1": "Ingat: x·y > 0 berarti x dan y BERTANDA SAMA (bisa keduanya positif ATAU keduanya negatif)!",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ds-h8",
      "subtest": "TIU",
      "hint": "Himpunan / Diagram Venn 2 lingkaran: Total = A + B − Irisan + Tidak Keduanya.",
      "stemHtml": "<p class=\"font-medium\">Dari <strong>60 peserta</strong> pelatihan audit, diketahui <strong>38 orang</strong> lulus modul Keuangan, <strong>32 orang</strong> lulus modul Kepatuhan, dan jumlah peserta yang lulus <strong>keduanya</strong> adalah <strong>dua kali</strong> jumlah peserta yang <strong>tidak lulus keduanya</strong>. Berapakah peserta yang lulus <strong>hanya satu modul</strong>?</p>",
      "options": [
        "20 orang",
        "24 orang",
        "30 orang",
        "36 orang",
        "40 orang"
      ],
      "answer": 2,
      "trick": "Misal tidak lulus keduanya = t, maka lulus keduanya = 2t. Rumus: 60 = 38 + 32 − 2t + t ⇒ 60 = 70 − t ⇒ t = 10, sehingga lulus keduanya = 20. Lulus HANYA satu modul = (38−20) + (32−20) = 18 + 12 = 30 orang!",
      "trap": "Jebakan hasil antara: berhenti menjawab 20 orang (yang merupakan lulus keduanya, bukan hanya satu modul!).",
      "clue1": "Himpunan / Diagram Venn 2 lingkaran: Total = A + B − Irisan + Tidak Keduanya.",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ds-h9",
      "subtest": "TIU",
      "hint": "Kombinatorika BKN: bedakan syarat angka BOLEH berulang vs TIDAK BOLEH berulang, serta syarat bilangan GENAP!",
      "stemHtml": "<p class=\"font-medium\">Dari angka <strong>{1, 2, 3, 4, 5, 6}</strong> akan disusun kode registrasi <strong>3 digit berbeda</strong> yang bernilai <strong>lebih dari 300</strong> dan <strong>genap</strong>. Berapa banyak kode berbeda yang dapat dibentuk?</p>",
      "options": [
        "36 kode",
        "40 kode",
        "42 kode",
        "48 kode",
        "52 kode"
      ],
      "answer": 1,
      "trick": "Pecah 2 kasus ratusan (>300 → {3,4,5,6}) agar tidak bentrok dengan satuan genap {2,4,6}: Kasus 1 (ratusan ganjil {3,5} = 2 cara): satuan genap {2,4,6} = 3 cara, puluhan sisa = 4 cara → 2×4×3 = 24. Kasus 2 (ratusan genap {4,6} = 2 cara): satuan genap tersisa = 2 cara, puluhan sisa = 4 cara → 2×4×2 = 16. Total = 24 + 16 = 40 kode!",
      "trap": "Mengalikan langsung 4 × 4 × 3 = 48 tanpa memecah kasus saat ratusan dan satuan sama-sama menggunakan angka genap {4, 6}!",
      "clue1": "Kombinatorika BKN: bedakan syarat angka BOLEH berulang vs TIDAK BOLEH berulang, serta syarat bilangan GENAP!",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ds-h10",
      "subtest": "TIU",
      "hint": "Gunakan aturan komplemen: P(minimal 1 wanita) = 1 − P(semua pria), lalu samakan penyebut ke C(8,2) = 28.",
      "stemHtml": "<p class=\"font-medium\"><strong>Perbandingan 3 Data:</strong> Dari 5 auditor pria dan 3 auditor wanita dipilih 2 orang secara acak. Diketahui P = peluang terpilih minimal 1 wanita, Q = peluang terpilih 1 pria dan 1 wanita, serta R = 5/8. Urutan yang benar adalah ....</p>",
      "options": [
        "P > R > Q",
        "R > P > Q",
        "P > Q > R",
        "Q > P > R",
        "R > Q > P"
      ],
      "answer": 0,
      "trick": "Penyebut = C(8,2) = 28. P = 1 − C(5,2)/28 = 18/28; Q = (5×3)/28 = 15/28; R = 5/8 = 17,5/28. Bandingkan pembilang: 18 > 17,5 > 15 ⇒ P > R > Q!",
      "trap": "Lupa memasukkan kasus terpilih 2 wanita sekaligus ke dalam P.",
      "clue1": "Gunakan aturan komplemen: P(minimal 1 wanita) = 1 − P(semua pria), lalu samakan penyebut ke C(8,2) = 28.",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ds-af11",
      "subtest": "TIU",
      "hint": "Cek apakah pernyataan (1) atau (2) menghasilkan nilai unik untuk bilangan bulat positif n.",
      "stemHtml": "<p class=\"font-medium\">Diketahui <strong>n</strong> adalah bilangan bulat positif. Apakah <strong>n</strong> habis dibagi 6?</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1\"><div><strong>(1)</strong> n habis dibagi 3.</div><div><strong>(2)</strong> n + 1 adalah bilangan ganjil.</div></div>",
      "options": [
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
        "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
        "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
        "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."
      ],
      "answer": 2,
      "trick": "Syarat habis dibagi 6 = habis dibagi 2 DAN 3. (1) saja → n bisa 3 (tidak) atau 6 (ya). (2) n+1 ganjil ⇒ n genap (habis dibagi 2), tapi bisa 2 (tidak) atau 6 (ya). Gabungan (1)+(2) ⇒ n genap & kelipatan 3 ⇒ PASTI habis dibagi 6 → C.",
      "trap": "Lupa menerjemahkan 'n + 1 ganjil' menjadi 'n genap (kelipatan 2)' sehingga menjawab E.",
      "clue1": "Cek apakah pernyataan (1) atau (2) menghasilkan nilai unik untuk bilangan bulat positif n.",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ds-af12",
      "subtest": "TIU",
      "hint": "Pada perbandingan berbalik nilai (tukang cat / pakan), cek apakah stok pakan/luas dinding tetap sama.",
      "stemHtml": "<p class=\"font-medium\">Sebuah kolam memiliki persediaan pakan ikan yang cukup untuk <strong>40 ekor ikan selama 18 hari</strong>. Setelah 6 hari berjalan, pemilik kolam menjual <strong>10 ekor ikan</strong>. Berapa hari lagi sisa pakan tersebut akan habis?</p>",
      "options": [
        "14 hari",
        "15 hari",
        "16 hari",
        "18 hari",
        "20 hari"
      ],
      "answer": 2,
      "trick": "Perbandingan Berbalik Nilai: Sisa hari rencana awal = 18 − 6 = 12 hari untuk 40 ekor. Sisa ikan = 40 − 10 = 30 ekor. Perbandingan berbalik nilai: (40 × 12) ÷ 30 = 480 ÷ 30 = 16 hari!",
      "trap": "Menggunakan 18 hari (bukan sisa 12 hari) atau lupa mengurangi jumlah ikan menjadi 30 ekor.",
      "clue1": "Pada perbandingan berbalik nilai (tukang cat / pakan), cek apakah stok pakan/luas dinding tetap sama.",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ds-af13",
      "subtest": "TIU",
      "hint": "Tentukan nilai P, Q, dan R secara berurutan untuk kasus 3 variabel (KepmenPANRB 674/2026).",
      "stemHtml": "<p class=\"font-medium\"><strong>Perbandingan 3 Data (674/2026):</strong> Diketahui <strong>P = 37,5% × 64</strong>, <strong>Q = (5/6) × 30</strong>, dan <strong>R = √529</strong>. Urutan dari nilai terbesar ke terkecil adalah ....</p>",
      "options": [
        "Q > P > R",
        "P > Q > R",
        "Q > R > P",
        "R > Q > P",
        "P > R > Q"
      ],
      "answer": 0,
      "trick": "Ubah ke pecahan istimewa: P = (3/8)×64 = 24; Q = 5×5 = 25; R = √529 = 23. Maka urutan terbesar ke terkecil: Q (25) > P (24) > R (23).",
      "trap": "Salah menghafal √529 = 23 (terkecoh mengira 27) atau tidak hafal 37,5% = 3/8.",
      "clue1": "Tentukan nilai P, Q, dan R secara berurutan untuk kasus 3 variabel (KepmenPANRB 674/2026).",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ds-af14",
      "subtest": "TIU",
      "hint": "Waspada pertidaksamaan dikalikan bilangan negatif! Cek tanda a dan b dari pernyataan (1) dan (2).",
      "stemHtml": "<p class=\"font-medium\">Apakah <strong>ab &gt; 0</strong>?</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1\"><div><strong>(1)</strong> a + b &gt; 0</div><div><strong>(2)</strong> a²b &gt; 0</div></div>",
      "options": [
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
        "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
        "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
        "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
        "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."
      ],
      "answer": 4,
      "trick": "(2) a²b > 0 ⇒ a ≠ 0 dan b > 0, namun tanda a belum jelas (+ atau −). Gabungkan dengan (1) a + b > 0: jika b = 10, a bisa +2 (ab > 0) ATAU a = −3 (tetap a+b = 7 > 0, tapi ab = −30 < 0)! Jadi keduanya tetap TIDAK CUKUP (E).",
      "trap": "Mengira a + b > 0 dengan b > 0 otomatis membuat a > 0.",
      "clue1": "Waspada pertidaksamaan dikalikan bilangan negatif! Cek tanda a dan b dari pernyataan (1) dan (2).",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ds-af15",
      "subtest": "TIU",
      "hint": "Gunakan rumus cepat kerja bersama 3 pihak: 1/T = 1/A + 1/B + 1/C, namun perhatikan pihak yang berhenti di tengah jalan.",
      "stemHtml": "<p class=\"font-medium\">Tim A dapat menyelesaikan audit dokumen dalam 12 hari dan Tim B dalam 18 hari. Keduanya bekerja bersama selama 4 hari, lalu Tim A dipindah tugas sehingga sisa pekerjaan diselesaikan Tim B sendirian. Berapa hari <strong>total</strong> waktu penyelesaian dari awal hingga selesai?</p>",
      "options": [
        "10 hari",
        "12 hari",
        "14 hari",
        "15 hari",
        "16 hari"
      ],
      "answer": 1,
      "trick": "KPK(12, 18) = 36 unit kerja → kecepatan A = 3 unit/hari, B = 2 unit/hari. Dalam 4 hari bersama: 4×(3+2) = 20 unit selesai. Sisa = 16 unit dikerjakan B (2 unit/hari) → butuh 8 hari lagi. TOTAL = 4 + 8 = 12 hari!",
      "trap": "Menjawab 8 hari (hanya sisa waktu Tim B) karena tidak membaca kata 'total waktu dari awal hingga selesai'.",
      "clue1": "Gunakan rumus cepat kerja bersama 3 pihak: 1/T = 1/A + 1/B + 1/C, namun perhatikan pihak yang berhenti di tengah jalan.",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    }
  ],
  "tiu-induktif": [
    {
      "id": "ind-v2-01",
      "subtest": "TIU",
      "clue1": "Fokus pada arah soal: mencari pernyataan yang MEMPERLEMAH klaim sebab-akibat (seperti pola Al Faiz No. 31).",
      "clue2": "Klaim: \"Jika sistem antrean online diterapkan, waktu tunggu warga akan turun drastis.\" Cari kendala yang membuat waktu tunggu TETAP lama!",
      "hint": "Pernyataan pelemah memutus hubungan sebab → akibat dengan faktor penghambat nyata.",
      "stemHtml": "<p class=\"font-medium\"><strong>Penalaran Induktif (Memperlemah Pernyataan · 674/2026):</strong><br>Pemerintah daerah menyatakan bahwa penerapan pendaftaran antrean daring akan memangkas waktu tunggu warga di kantor layanan hingga separuhnya.<br>Manakah pernyataan berikut yang paling <strong>MEMPERLEMAH</strong> pernyataan tersebut?</p>",
      "options": [
        "Sebagian besar keterlambatan layanan selama ini terjadi di tahap verifikasi berkas fisik di loket, bukan saat pengambilan nomor antrean.",
        "Aplikasi antrean daring dapat diunduh secara gratis melalui ponsel pintar berbagai merek.",
        "Warga yang mendaftar daring dapat memantau sisa nomor antrean sebelum berangkat dari rumah.",
        "Beberapa kota besar lain melaporkan berkurangnya kepadatan ruang tunggu setelah memakai sistem serupa.",
        "Petugas loket telah mendapatkan pelatihan penggunaan dasbor pemanggil antrean daring."
      ],
      "answer": 0,
      "trick": "Opsi A langsung memutus hubungan sebab-akibat: jika sumber lama menunggu ada di verifikasi berkas (bukan pengambilan nomor), maka antrean daring tidak otomatis memangkas waktu tunggu hingga separuhnya. Opsi B–E justru mendukung/netral.",
      "trap": "Memilih opsi yang terdengar positif tentang manfaat aplikasi padahal soal meminta yang MEMPERLEMAH."
    },
    {
      "id": "ind-v2-02",
      "subtest": "TIU",
      "clue1": "Cari pernyataan yang paling MEMPERKUAT hubungan antara kebijakan dan hasil yang diklaim.",
      "clue2": "Klaim: \"Jam kerja fleksibel meningkatkan produktivitas pegawai.\" Cari bukti pembanding yang langsung mendukung kenaikan output.",
      "hint": "Pernyataan penguat memberi data empiris atau mekanisme langsung yang menguatkan klaim.",
      "stemHtml": "<p class=\"font-medium\"><strong>Penalaran Induktif (Memperkuat Pernyataan):</strong><br>Sebuah kajian internal menyimpulkan bahwa penerapan jam kerja fleksibel pada unit analis data meningkatkan ketepatan waktu penyelesaian laporan bulanan.<br>Manakah informasi yang paling <strong>MEMPERKUAT</strong> simpulan kajian tersebut?</p>",
      "options": [
        "Unit analis data dengan jam kerja fleksibel mencatat tingkat keterlambatan laporan 40% lebih rendah dibanding unit serupa berjam kerja kaku pada beban kerja sama.",
        "Sebagian besar pegawai menyukai kebebasan memilih jam berangkat kerja karena menghindari macet.",
        "Biaya listrik gedung kantor sedikit menurun karena tidak semua ruangan dipakai bersamaan.",
        "Pimpinan berencana mengevaluasi kebijakan jam kerja fleksibel pada akhir semester.",
        "Jumlah analis data di instansi tersebut bertambah lima orang dibanding tahun lalu."
      ],
      "answer": 0,
      "trick": "Opsi A memberikan bukti pembanding terkontrol (beban kerja sama, keterlambatan turun 40%) yang langsung menguatkan klaim ketepatan waktu laporan. Opsi B & C hanya membahas kenyamanan/listrik (bukan ketepatan laporan).",
      "trap": "Memilih opsi B karena terdengar positif, padahal \"menyukai\" tidak membuktikan laporan lebih tepat waktu."
    },
    {
      "id": "ind-v2-03",
      "subtest": "TIU",
      "clue1": "Tarik kesimpulan deduktif TANPA menambah asumsi di luar dua premis yang diberikan (kisi-kisi 674/2026).",
      "clue2": "Premis 1: Semua A → B. Premis 2: Tidak ada B yang C. Maka tidak ada A yang C!",
      "hint": "Ubah menjadi rantai: Anggota Satgas → Lulus Uji Integritas → Tidak Pernah Terlibat Sanksi.",
      "stemHtml": "<p class=\"font-medium\"><strong>Silogisme Deduktif (674/2026):</strong><br>Premis 1: Semua anggota tim verifikasi pengadaan wajib lulus uji integritas tahunan.<br>Premis 2: Tidak ada pegawai yang pernah menerima sanksi disiplin berat yang dapat lulus uji integritas tahunan.<br>Simpulan yang PASTI benar adalah...</p>",
      "options": [
        "Tidak ada anggota tim verifikasi pengadaan yang pernah menerima sanksi disiplin berat.",
        "Semua pegawai yang tidak pernah menerima sanksi disiplin berat adalah anggota tim verifikasi pengadaan.",
        "Sebagian anggota tim verifikasi pengadaan pernah menerima sanksi disiplin ringan.",
        "Semua pegawai yang lulus uji integritas tahunan pasti ditugaskan di tim verifikasi pengadaan.",
        "Pegawai yang belum pernah mendapat sanksi disiplin berat pasti lulus uji integritas tahunan."
      ],
      "answer": 0,
      "trick": "Rantai logika: Anggota Tim → Lulus Uji Integritas → Bukan penerima sanksi berat. Jadi 100% pasti tidak ada anggota tim yang pernah menerima sanksi berat. Opsi B, D, E membalik implikasi (sesat pikir konversi); opsi C menambah info \"sanksi ringan\" di luar premis.",
      "trap": "Terkecoh opsi E yang terdengar masuk akal di dunia nyata, padahal membalik arah premis!"
    },
    {
      "id": "ind-v2-04",
      "subtest": "TIU",
      "clue1": "Gunakan hukum Kontraposisi: (P → Q) ekuivalen dengan (~Q → ~P).",
      "clue2": "Premis 1: Jika anggaran disetujui DAN vendor siap, maka proyek dimulai Mei. Premis 2: Proyek TIDAK dimulai Mei.",
      "hint": "Ingat hukum De Morgan: ingkaran dari (A DAN B) adalah (~A ATAU ~B)!",
      "stemHtml": "<p class=\"font-medium\"><strong>Silogisme Implikasi &amp; De Morgan:</strong><br>Jika dokumen anggaran disetujui dan penyedia jasa telah ditetapkan, maka pembangunan jembatan dimulai bulan Mei.<br>Kenyataannya, pembangunan jembatan tidak dimulai pada bulan Mei.<br>Simpulan yang paling tepat adalah...</p>",
      "options": [
        "Dokumen anggaran belum disetujui atau penyedia jasa belum ditetapkan.",
        "Dokumen anggaran belum disetujui dan penyedia jasa belum ditetapkan.",
        "Dokumen anggaran sudah disetujui, tetapi penyedia jasa belum ditetapkan.",
        "Pembangunan jembatan pasti ditunda hingga tahun anggaran berikutnya.",
        "Penyedia jasa mengundurkan diri meskipun anggaran sudah disetujui."
      ],
      "answer": 0,
      "trick": "Bentuk logika: (A ∧ B) → C. Karena ~C terjadi, maka ~(A ∧ B) ≡ ~A ∨ ~B (\"anggaran belum disetujui ATAU penyedia belum ditetapkan\"). Opsi B terlalu kuat (\"dan\"), opsi C/D/E menambah asumsi tak berdasar.",
      "trap": "Memilih \"belum disetujui DAN belum ditetapkan\" karena lupa hukum De Morgan mengubah DAN menjadi ATAU."
    },
    {
      "id": "ind-v2-05",
      "subtest": "TIU",
      "clue1": "Pola Penalaran Induktif: amati tren pada 3 data berbeda untuk merumuskan prinsip umum paling berpeluang benar.",
      "clue2": "Cek persamaan di ketiga kabupaten: apa variabel yang selalu naik seiring peningkatan literasi keuangan?",
      "hint": "Jangan membuat klaim mutlak (\"selalu 100%\"), pilih generalisasi yang paling didukung pola data.",
      "stemHtml": "<p class=\"font-medium\"><strong>Penalaran Induktif (Generalisasi Tren Data · 674/2026):</strong><br>Data tiga kabupaten selama 3 tahun terakhir menunjukkan: di Kabupaten A, pelatihan pembukuan UMKM diikuti penurunan kredit macet sebesar 18%; di Kabupaten B, pendampingan pencatatan kas menurunkan kredit macet 22%; di Kabupaten C, klinik manajemen keuangan usaha menurunkan kredit macet 15%.<br>Generalisasi yang paling berpeluang benar berdasarkan tren tersebut adalah...</p>",
      "options": [
        "Peningkatan kemampuan pengelolaan keuangan pelaku UMKM berkontribusi menurunkan risiko kredit macet.",
        "Seluruh kasus kredit macet UMKM di Indonesia disebabkan semata-mata oleh ketiadaan buku kas.",
        "Kabupaten B memiliki jumlah pelaku UMKM paling banyak dibandingkan Kabupaten A dan C.",
        "Bantuan modal tanpa bunga lebih efektif daripada pelatihan pembukuan bagi UMKM.",
        "Setelah tahun keempat, kredit macet di ketiga kabupaten tersebut pasti mencapai nol persen."
      ],
      "answer": 0,
      "trick": "Penalaran induktif mencari pola umum paling masuk akal dari fakta terpisah: ketiga intervensi sama-sama meningkatkan literasi/pengelolaan keuangan dan diikuti turunnya kredit macet. Opsi B & E terlalu ekstrem (\"seluruh\", \"pasti nol\"), C & D di luar data.",
      "trap": "Terjebak klaim terlalu mutlak (\"seluruh\", \"pasti\") atau menyimpulkan hal di luar data (jumlah UMKM)."
    },
    {
      "id": "ind-v2-06",
      "subtest": "TIU",
      "clue1": "Perhatikan kata kuantifier \"Sebagian\" — jangan pernah mengubahnya menjadi \"Semua\" atau mengira \"Sebagian X adalah Y\" berarti \"Sebagian X bukan Y\"!",
      "clue2": "Premis 1: Semua peserta diklat wajib menyusun makalah. Premis 2: Sebagian penyusun makalah memilih topik layanan digital.",
      "hint": "Uji dengan diagram Venn: apakah \"sebagian penyusun makalah\" pasti peserta diklat? Bisa jadi ada penyusun makalah di luar peserta diklat!",
      "stemHtml": "<p class=\"font-medium\"><strong>Silogisme Jebakan Diagram Venn:</strong><br>Premis 1: Semua peserta diklat kepemimpinan wajib menyusun proyek perubahan.<br>Premis 2: Sebagian pegawai yang menyusun proyek perubahan memanfaatkan kecerdasan buatan.<br>Manakah simpulan yang paling sah secara logika?</p>",
      "options": [
        "Belum tentu ada peserta diklat kepemimpinan yang memanfaatkan kecerdasan buatan.",
        "Sebagian peserta diklat kepemimpinan pasti memanfaatkan kecerdasan buatan.",
        "Semua pegawai yang memanfaatkan kecerdasan buatan adalah peserta diklat kepemimpinan.",
        "Tidak ada peserta diklat kepemimpinan yang memanfaatkan kecerdasan buatan.",
        "Sebagian peserta diklat kepemimpinan tidak wajib menyusun proyek perubahan."
      ],
      "answer": 0,
      "trick": "Hati-hati jebakan klasik! Himpunan Peserta Diklat ⊂ Penyusun Proyek Perubahan. Irisan \"Memanfaatkan AI\" berada di dalam \"Penyusun Proyek\", tetapi bisa saja seluruh irisan itu ada di luar lingkaran Peserta Diklat. Maka kita TIDAK bisa menyimpulkan \"pasti sebagian peserta diklat pakai AI\" — yang sah justru opsi A!",
      "trap": "Refleks memilih opsi B karena mengira dua lingkaran pasti beririsan (kesalahan middle term tak terdistribusi)."
    },
    {
      "id": "ind-v2-07",
      "subtest": "TIU",
      "clue1": "Cari penjelasan alternatif yang paling masuk akal terhadap anomali data (Penalaran Induktif 674/2026).",
      "clue2": "Fakta: Jumlah laporan pengaduan warga naik 2× lipat sejak kanal WhatsApp resmi dibuka, padahal hasil survei kepuasan warga justru NAIK.",
      "hint": "Mengapa aduan masuk naik sementara kepuasan justru ikut membaik? Pikirkan kemudahan akses pelaporan!",
      "stemHtml": "<p class=\"font-medium\"><strong>Penalaran Induktif (Penjelasan Terbaik):</strong><br>Setelah dinas meluncurkan kanal pengaduan lewat pesan singkat yang aktif 24 jam, jumlah laporan warga yang masuk melonjak dua kali lipat dalam tiga bulan. Namun, pada periode yang sama, indeks kepuasan masyarakat justru naik dari 78 menjadi 86.<br>Penjelasan yang paling logis untuk kedua fakta tersebut adalah...</p>",
      "options": [
        "Kemudahan akses membuat keluhan yang sebelumnya tidak terlaporkan kini masuk dan segera ditindaklanjuti.",
        "Kualitas pelayanan dinas menurun drastis sehingga warga menyampaikan protes secara serentak.",
        "Hasil survei kepuasan masyarakat pasti keliru karena jumlah keluhan meningkat.",
        "Warga mengirim pesan singkat hanya untuk mencoba fitur baru tanpa memiliki keluhan nyata.",
        "Petugas layanan mengurangi jam operasional loket fisik sejak kanal pesan singkat dibuka."
      ],
      "answer": 0,
      "trick": "Kenaikan jumlah laporan saat kanal baru dibuka mencerminkan kemudahan melapor (reporting bias), bukan memburuknya layanan — dan tindak lanjut yang cepat justru menaikkan kepuasan! Opsi B–E bertentangan dengan fakta atau berspekulasi liar.",
      "trap": "Langsung mengasumsikan \"laporan naik = pelayanan memburuk\" tanpa mendamaikan kedua fakta."
    },
    {
      "id": "ind-v2-08",
      "subtest": "TIU",
      "clue1": "Perhatikan pola \"Hanya jika\": \"P hanya jika Q\" artinya (P → Q), BUKAN (Q → P)!",
      "clue2": "Syarat mendapat insentif: lulus evaluasi kinerja. Bima tidak mendapat insentif — apakah Bima pasti tidak lulus evaluasi?",
      "hint": "Hati-hati sesat pikir ingkaran anteseden (~P tidak otomatis ~Q)!",
      "stemHtml": "<p class=\"font-medium\"><strong>Silogisme \"Hanya Jika\":</strong><br>Seorang pegawai mendapatkan tunjangan kinerja penuh <em>hanya jika</em> kehadirannya di atas 95% dan target bulanan tercapai.<br>Bulan ini, Rani mendapatkan tunjangan kinerja penuh.<br>Simpulan yang PASTI benar adalah...</p>",
      "options": [
        "Kehadiran Rani di atas 95% dan target bulanannya tercapai.",
        "Kehadiran Rani di atas 95%, tetapi target bulanannya belum tentu tercapai.",
        "Rani merupakan pegawai dengan kinerja terbaik di unit kerjanya.",
        "Jika kehadiran pegawai lain di atas 95%, maka ia pasti mendapat tunjangan penuh.",
        "Pegawai yang tidak mendapat tunjangan penuh pasti kehadirannya di bawah 95%."
      ],
      "answer": 0,
      "trick": "\"Tunjangan penuh HANYA JIKA (hadir > 95% ∧ target tercapai)\" berarti: Tunjangan Penuh → (Hadir > 95% ∧ Target Tercapai). Karena Rani mendapat tunjangan penuh, maka KEDUA syarat mutlak tersebut pasti terpenuhi!",
      "trap": "Tertukar arah implikasi \"hanya jika\" atau memilih opsi E yang melupakan syarat kedua."
    },
    {
      "id": "ind-v2-09",
      "subtest": "TIU",
      "clue1": "Analisis konsistensi argumen: bandingkan argumen Peneliti A dan Peneliti B terhadap data yang sama.",
      "clue2": "Cari titik ketidaksepakatan INTI antara kedua pernyataan.",
      "hint": "Fokus pada penyebab utama yang diperdebatkan, bukan pada tujuan akhir yang sama-sama mereka setujui.",
      "stemHtml": "<p class=\"font-medium\"><strong>Evaluasi 2 Argumen (Induktif HOTS):</strong><br><strong>Pengamat A:</strong> \"Minat baca generasi muda menurun karena harga buku cetak makin mahal; subsidi buku cetak adalah solusi utama.\"<br><strong>Pengamat B:</strong> \"Di perpustakaan digital gratis sekalipun, durasi membaca rata-rata tetap rendah karena pengguna terdistraksi video pendek.\"<br>Pernyataan Pengamat B terutama berfungsi untuk...</p>",
      "options": [
        "Memperlemah anggapan bahwa harga buku cetak merupakan penyebab utama rendahnya minat baca.",
        "Menolak pentingnya keberadaan perpustakaan digital gratis bagi masyarakat.",
        "Membuktikan bahwa generasi muda lebih menyukai buku cetak daripada buku digital.",
        "Mendukung pemberian subsidi harga buku cetak secara lebih luas.",
        "Menunjukkan bahwa video pendek meningkatkan minat baca secara tidak langsung."
      ],
      "answer": 0,
      "trick": "Pengamat B memberi bukti pembanding (perpustakaan digital GRATIS pun durasi baca tetap rendah) untuk menggugurkan diagnosis utama Pengamat A (harga buku mahal) dan mengajukan faktor lain (distraksi video pendek).",
      "trap": "Mengira Pengamat B menentang perpustakaan digital (opsi B), padahal ia memakainya sebagai bukti uji."
    },
    {
      "id": "ind-v2-10",
      "subtest": "TIU",
      "clue1": "Gunakan aturan silogisme disjungtif: (P ∨ Q) dan ~P → pasti Q.",
      "clue2": "Gabungkan 3 premis berantai: (1) Jika hujan → upacara di aula; (2) Upacara di aula ATAU di lapangan; (3) Upacara tidak di lapangan → hati-hati, apakah pasti hujan?!",
      "hint": "Waspada! \"Jika hujan maka di aula\" TIDAK berarti \"jika di aula maka pasti hujan\"!",
      "stemHtml": "<p class=\"font-medium\"><strong>Silogisme Jebakan Arah Implikasi:</strong><br>Premis 1: Jika turun hujan lebat, maka rapat koordinasi dipindahkan ke ruang aula.<br>Premis 2: Jika rapat dipindahkan ke ruang aula, maka siaran langsung daring diaktifkan.<br>Premis 3: Hari ini siaran langsung daring tidak diaktifkan.<br>Simpulan yang PASTI benar adalah...</p>",
      "options": [
        "Hari ini tidak turun hujan lebat.",
        "Hari ini turun hujan lebat, tetapi rapat tetap berlangsung di lapangan.",
        "Rapat koordinasi hari ini dibatalkan karena gangguan jaringan.",
        "Rapat koordinasi hari ini berlangsung di ruang aula tanpa siaran daring.",
        "Jika tidak turun hujan lebat, maka siaran langsung daring tidak pernah diaktifkan."
      ],
      "answer": 0,
      "trick": "Rantai silogisme: Hujan Lebat → Ruang Aula → Siaran Daring Aktif. Karena Siaran Daring TIDAK aktif (~R), maka lewat modus tollens mundur: ~Aula → ~Hujan Lebat! Jadi pasti hari ini tidak turun hujan lebat.",
      "trap": "Memilih opsi E (ingkaran anteseden) yang keliru menyimpulkan \"tidak hujan → pasti tidak siaran\"."
    },
    {
      "id": "ind-v2-11",
      "subtest": "TIU",
      "clue1": "Cari opsi yang paling MEMPERLEMAH rekomendasi kebijakan pemerintah kota.",
      "clue2": "Kebijakan: menaikkan tarif parkir pusat kota agar warga pindah ke bus kota. Kapan kebijakan ini gagal mencapai tujuannya?",
      "hint": "Pikirkan apakah bus kota sudah memadai atau apakah pengendara punya alternatif parkir lain.",
      "stemHtml": "<p class=\"font-medium\"><strong>Penalaran Induktif (Memperlemah Rekomendasi):</strong><br>Untuk mengurangi kemacetan di kawasan perkantoran, dinas mengusulkan kenaikan tarif parkir tepi jalan hingga tiga kali lipat agar pengendara beralih ke bus kota.<br>Fakta manakah yang paling <strong>MEMPERLEMAH</strong> efektivitas usulan tersebut?</p>",
      "options": [
        "Rute bus kota saat ini hanya menjangkau seperempat kawasan permukiman pekerja dan kerap tidak tepat waktu.",
        "Tarif parkir tepi jalan di kota tersebut belum pernah disesuaikan selama lima tahun terakhir.",
        "Pendapatan asli daerah dari retribusi parkir berpotensi meningkat dalam jangka pendek.",
        "Sebagian gedung perkantoran menyediakan area parkir khusus sepeda di lantai dasar.",
        "Beberapa kota di negara maju menerapkan tarif parkir progresif di pusat bisnis."
      ],
      "answer": 0,
      "trick": "Agar pengendara pindah ke bus kota, bus kota harus tersedia dan andal. Jika rute bus hanya menjangkau 25% permukiman dan tidak tepat waktu, warga tetap terpaksa membawa kendaraan pribadi meski tarif parkir naik — melemahkan efektivitas kebijakan!",
      "trap": "Memilih opsi C karena membahas dampak tarif, padahal kenaikan pendapatan tidak melemahkan tujuan mengurangi macet."
    },
    {
      "id": "ind-v2-12",
      "subtest": "TIU",
      "clue1": "Wacana Analitis: buat 6 slot kursi/jadwal lalu kunci syarat yang berdekatan (\"tepat di sebelah\") lebih dulu!",
      "clue2": "Tentukan pasangan wajib berdampingan dan posisi yang dilarang berada di ujung.",
      "hint": "Tulis [1][2][3][4][5][6] di kertas buram lalu uji posisi pasangan tetap.",
      "stemHtml": "<p class=\"font-medium\"><strong>Analitis Barisan 6 Peserta (674/2026):</strong><br>Enam peserta wawancara — <strong>A, B, C, D, E, F</strong> — duduk berderet di kursi 1 sampai 6 dengan syarat:<br>(1) <strong>A</strong> duduk di kursi nomor 2.<br>(2) <strong>C</strong> duduk tepat di antara <strong>A</strong> dan <strong>D</strong>.<br>(3) <strong>E</strong> tidak boleh duduk di ujung (kursi 1 atau 6).<br>(4) <strong>F</strong> duduk tepat di sebelah kanan <strong>E</strong>.<br>Siapakah yang duduk di kursi nomor <strong>1</strong>?</p>",
      "options": [
        "B",
        "D",
        "E",
        "F",
        "C"
      ],
      "answer": 0,
      "trick": "Slot [2] = A. Karena C tepat di antara A dan D, satu-satunya arah adalah [3] = C dan [4] = D (tidak mungkin ke kiri karena hanya ada 1 kursi [1]). Sisa kursi: [1], [5], [6]. Karena E bukan ujung dan F tepat di kanan E, pasangan (E, F) wajib di [5] dan [6]. Maka kursi [1] pasti B!",
      "trap": "Melewatkan syarat \"F di sebelah kanan E\" sehingga menaruh B di ujung kanan [6]."
    },
    {
      "id": "ind-v2-13",
      "subtest": "TIU",
      "clue1": "Perhatikan kata \"Sementara / Sebagian\" yang muncul di Premis 2.",
      "clue2": "Premis 1: Semua inovasi pelayanan harus melalui uji coba. Premis 2: Sebagian program unit X adalah inovasi pelayanan.",
      "hint": "Gabungkan: Sebagian program unit X → inovasi pelayanan → harus melalui uji coba.",
      "stemHtml": "<p class=\"font-medium\"><strong>Silogisme Kategoris:</strong><br>Premis 1: Semua inovasi layanan publik wajib melalui tahap uji coba terbatas sebelum diluncurkan nasional.<br>Premis 2: Sebagian program unggulan instansi Y tahun ini merupakan inovasi layanan publik.<br>Simpulan yang PASTI benar adalah...</p>",
      "options": [
        "Sebagian program unggulan instansi Y tahun ini wajib melalui tahap uji coba terbatas sebelum diluncurkan nasional.",
        "Semua program unggulan instansi Y tahun ini wajib melalui tahap uji coba terbatas.",
        "Sebagian program unggulan instansi Y tidak perlu melalui tahap uji coba terbatas.",
        "Semua yang melalui tahap uji coba terbatas adalah program unggulan instansi Y.",
        "Tidak ada program unggulan instansi Y yang dapat langsung diluncurkan nasional."
      ],
      "answer": 0,
      "trick": "Jika \"Sebagian P adalah Q\" dan \"Semua Q adalah R\", maka simpulan sah tunggal adalah \"Sebagian P adalah R\" (opsi A). Opsi C adalah jebakan klasik: \"sebagian adalah\" TIDAK berarti \"sebagian lainnya bukan\"!",
      "trap": "Memilih opsi C karena mengira kata \"sebagian\" otomatis menyiratkan ada bagian lain yang tidak."
    },
    {
      "id": "ind-v2-14",
      "subtest": "TIU",
      "clue1": "Identifikasi asumsi tersembunyi (penalaran induktif): syarat tak tertulis yang WAJIB benar agar argumen masuk akal.",
      "clue2": "Argumen: \"Karena jumlah lulusan sarjana teknologi meningkat 30%, maka kekurangan tenaga ahli keamanan siber akan segera teratasi.\" Apa lompatan logikanya?",
      "hint": "Cek apakah \"sarjana teknologi\" otomatis berarti \"ahli keamanan siber\"!",
      "stemHtml": "<p class=\"font-medium\"><strong>Penalaran Induktif (Asumsi Tersembunyi):</strong><br>Seorang pejabat berpendapat: \"Jumlah lulusan perguruan tinggi di bidang informatika meningkat 35% tahun ini, sehingga kekurangan tenaga ahli keamanan siber di instansi pemerintah akan segera teratasi.\"<br>Argumen tersebut bergantung pada asumsi bahwa...</p>",
      "options": [
        "Sebagian memadai dari lulusan informatika tersebut memiliki kompetensi keamanan siber dan berminat bekerja di instansi pemerintah.",
        "Seluruh perguruan tinggi di Indonesia telah membuka program studi keamanan siber khusus.",
        "Gaji tenaga ahli keamanan siber di sektor swasta lebih rendah daripada di instansi pemerintah.",
        "Ancaman serangan siber terhadap situs pemerintah akan menurun secara otomatis tahun depan.",
        "Semua instansi pemerintah sudah memiliki pusat data mandiri di setiap daerah."
      ],
      "answer": 0,
      "trick": "Lompatan dari \"lulusan informatika naik\" ke \"kekurangan ahli siber di pemerintah teratasi\" mensyaratkan dua jembatan: (1) lulusannya punya kompetensi siber, dan (2) bersedia berkarier di instansi pemerintah (opsi A).",
      "trap": "Memilih opsi B (\"seluruh perguruan tinggi\") yang terlalu ekstrem padahal cukup \"sebagian memadai\"."
    },
    {
      "id": "ind-v2-15",
      "subtest": "TIU",
      "clue1": "Perhatikan syarat pemilihan 3 orang dari 5 kandidat dengan 2 larangan (\"jika... maka tidak...\").",
      "clue2": "Uji setiap opsi jawaban terhadap 3 syarat sekaligus — teknik eliminasi opsi jauh lebih cepat!",
      "hint": "Coret langsung opsi yang melanggar 1 syarat saja.",
      "stemHtml": "<p class=\"font-medium\"><strong>Analitis Kombinasi Keputusan (674/2026):</strong><br>Akan dipilih tepat <strong>3 orang</strong> dari lima staf — <strong>K, L, M, N, O</strong> — untuk tim audit dengan ketentuan:<br>(1) Jika <strong>K</strong> dipilih, maka <strong>L</strong> harus ikut dipilih.<br>(2) <strong>M</strong> dan <strong>N</strong> tidak boleh dipilih bersamaan.<br>(3) Jika <strong>O</strong> tidak dipilih, maka <strong>N</strong> harus dipilih.<br>Komposisi tim manakah yang <strong>TIDAK MUNGKIN</strong> terbentuk?</p>",
      "options": [
        "L, N, dan O",
        "K, L, dan M",
        "K, L, dan N",
        "K, L, dan O",
        "L, M, dan O"
      ],
      "answer": 1,
      "trick": "Uji tiap opsi terhadap 3 syarat: semua opsi selain {K, L, M} memenuhi ketiga syarat. Pada {K, L, M}, O tidak dipilih sehingga menurut syarat (3) N WAJIB dipilih — padahal N tidak ada di {K, L, M}! Jadi {K, L, M} satu-satunya yang mustahil.",
      "trap": "Lupa mengecek syarat (3) dalam bentuk \"jika O tidak dipilih, maka N wajib dipilih\"."
    },
    {
      "id": "ind-v2-16",
      "subtest": "TIU",
      "clue1": "Perhatikan kata \"Tidak semua\" = \"Ada sebagian yang tidak\".",
      "clue2": "Ingkaran dari \"Semua pegawai yang disiplin mendapat penghargaan\" adalah \"Ada pegawai disiplin yang tidak mendapat penghargaan\".",
      "hint": "Ingat: negasi dari (∀x, P → Q) adalah (∃x, P ∧ ~Q).",
      "stemHtml": "<p class=\"font-medium\"><strong>Silogisme Ingkaran Pernyataan:</strong><br>Pernyataan: \"Semua daerah yang menerapkan sistem pengadaan elektronik bebas dari keterlambatan penyerapan anggaran.\"<br>Manakah pernyataan yang menjadi <strong>INGKARAN (NEGASI)</strong> yang tepat dari pernyataan tersebut?</p>",
      "options": [
        "Ada daerah yang menerapkan sistem pengadaan elektronik tetapi mengalami keterlambatan penyerapan anggaran.",
        "Tidak ada daerah yang menerapkan sistem pengadaan elektronik yang bebas dari keterlambatan penyerapan anggaran.",
        "Semua daerah yang tidak menerapkan sistem pengadaan elektronik mengalami keterlambatan penyerapan anggaran.",
        "Ada daerah yang tidak menerapkan sistem pengadaan elektronik dan bebas dari keterlambatan penyerapan anggaran.",
        "Semua daerah yang mengalami keterlambatan penyerapan anggaran menerapkan sistem pengadaan elektronik."
      ],
      "answer": 0,
      "trick": "Negasi dari \"Semua P adalah Q\" bukan \"Tidak ada P yang Q\" (opsi B terlalu ekstrem!), melainkan cukup menemukan minimal satu pengecualian: \"Ada P yang BUKAN Q\" (opsi A).",
      "trap": "Mengira lawan dari \"Semua\" adalah \"Tidak ada satu pun\" (opsi B)."
    },
    {
      "id": "ind-v2-17",
      "subtest": "TIU",
      "clue1": "Pola Penalaran Induktif: memprediksi akibat paling mungkin dari kombinasi 2 fakta empiris.",
      "clue2": "Fakta 1: Konsumsi energi gedung naik 30% tiap suhu luar melebihi 33°C. Fakta 2: Bulan depan diprediksi gelombang panas 35°C selama 3 pekan tanpa penambahan panel surya.",
      "hint": "Pilih prediksi paling terukur dan langsung sesuai premis tanpa melebih-lebihkan.",
      "stemHtml": "<p class=\"font-medium\"><strong>Penalaran Induktif (Perkiraan Paling Berpeluang Benar):</strong><br>Catatan tiga tahun terakhir menunjukkan konsumsi listrik gedung perkantoran meningkat rata-rata 25% setiap kali suhu harian melampaui 33°C. Prakiraan cuaca menyebutkan suhu bulan depan akan bertahan di kisaran 34–36°C selama tiga pekan, sementara kapasitas pembangkit cadangan gedung belum berubah.<br>Perkiraan yang paling berpeluang benar adalah...</p>",
      "options": [
        "Beban penggunaan listrik dan biaya operasional pendingin gedung bulan depan berpotensi meningkat signifikan.",
        "Gedung perkantoran tersebut pasti mengalami pemadaman listrik total sepanjang bulan depan.",
        "Kinerja seluruh pegawai di gedung tersebut akan menurun drastis selama tiga pekan.",
        "Pemerintah daerah akan meliburkan seluruh aktivitas perkantoran selama gelombang panas.",
        "Konsumsi listrik gedung akan turun karena pegawai memilih bekerja dari rumah."
      ],
      "answer": 0,
      "trick": "Berdasarkan tren historis (+25% saat >33°C) dan prakiraan 34–36°C tanpa perubahan infrastruktur, perkiraan paling kuat dan proporsional adalah meningkatnya beban listrik & biaya operasional pendingin (opsi A). Opsi B–E melompat terlalu jauh.",
      "trap": "Memilih opsi B karena terdengar dramatis, padahal tidak ada info soal pemadaman total."
    },
    {
      "id": "ind-v2-18",
      "subtest": "TIU",
      "clue1": "Analitis Meja Melingkar 6 Orang: gambar lingkaran dengan 6 titik berhadapan (1↔4, 2↔5, 3↔6).",
      "clue2": "Kunci pasangan berhadapan dulu, baru syarat \"tepat di kiri/kanan\".",
      "hint": "Dalam meja bundar 6 kursi, \"berhadapan\" berarti selisih 3 kursi!",
      "stemHtml": "<p class=\"font-medium\"><strong>Analitis Meja Bundar 6 Orang:</strong><br>Enam ketua tim — <strong>P, Q, R, S, T, U</strong> — duduk mengelilingi meja bundar dengan 6 kursi berjarak sama:<br>(1) <strong>P</strong> duduk berhadapan langsung dengan <strong>S</strong>.<br>(2) <strong>Q</strong> duduk tepat di sebelah kanan <strong>P</strong>.<br>(3) <strong>T</strong> duduk berhadapan langsung dengan <strong>Q</strong>.<br>(4) <strong>R</strong> duduk tepat di sebelah kiri <strong>P</strong>.<br>Siapakah yang duduk tepat di sebelah kanan <strong>S</strong>?</p>",
      "options": [
        "R",
        "T",
        "U",
        "Q",
        "P"
      ],
      "answer": 1,
      "trick": "Susun searah jarum jam (menghadap pusat meja, kanan = berlawanan jarum jam): taruh P di bawah (jam 6) → S di atas (jam 12). Kanan P = Q (jam 4), maka T berhadapan Q (jam 10). Kiri P = R (jam 8), maka sisa U berhadapan R (jam 2). Sekarang lihat dari sudut pandang S (jam 12, menghadap ke pusat/bawah): kanan S adalah jam 10 = T!",
      "trap": "Salah menentukan arah \"kanan S\" karena lupa S duduk menghadap ke pusat meja (arah kebalikan dari P)."
    },
    {
      "id": "ind-v2-19",
      "subtest": "TIU",
      "clue1": "Cek pola silogisme ekuivalensi: \"Jika tidak A, maka B\" ekuivalen dengan \"A atau B\" dan \"Jika tidak B, maka A\".",
      "clue2": "Premis 1: Jika berkas tidak lengkap, maka permohonan ditolak. Premis 2: Permohonan diterima (tidak ditolak).",
      "hint": "Gunakan kontraposisi langsung dari Premis 1.",
      "stemHtml": "<p class=\"font-medium\"><strong>Silogisme Ekuivalensi Kontraposisi:</strong><br>Premis 1: Jika pemohon tidak melampirkan surat domisili, maka berkas permohonan dikembalikan.<br>Premis 2: Berkas permohonan milik Pak Arman tidak dikembalikan.<br>Simpulan yang PASTI benar adalah...</p>",
      "options": [
        "Pak Arman melampirkan surat domisili.",
        "Berkas permohonan Pak Arman pasti langsung disetujui hari ini.",
        "Pak Arman melampirkan surat domisili dan kartu keluarga asli.",
        "Jika Pak Arman melampirkan surat domisili, berkasnya tidak mungkin dikembalikan.",
        "Sebagian pemohon yang tidak melampirkan surat domisili tetap diproses."
      ],
      "answer": 0,
      "trick": "Bentuk: (~Domisili → Kembali). Kontraposisinya: (~Kembali → Domisili). Karena berkas Pak Arman tidak dikembalikan (~Kembali), maka PASTI Pak Arman melampirkan surat domisili! Opsi D adalah jebakan konversi (berkas bisa dikembalikan karena alasan lain).",
      "trap": "Memilih opsi D karena mengira syarat domisili adalah satu-satunya syarat agar berkas tidak dikembalikan."
    },
    {
      "id": "ind-v2-20",
      "subtest": "TIU",
      "clue1": "Evaluasi kelemahan argumen statistik (Induktif HOTS): cek ukuran basis/persentase vs jumlah absolut!",
      "clue2": "Klaim: \"Kecelakaan sepeda motor turun 50% di Jalan Melati setelah rambu baru dipasang (dari 2 kasus menjadi 1 kasus).\" Mengapa klaim ini lemah?",
      "hint": "Persentase besar pada sampel sangat kecil (n = 2) mudah dipengaruhi kebetulan acak!",
      "stemHtml": "<p class=\"font-medium\"><strong>Penalaran Induktif (Bias Data &amp; Sampel Kecil):</strong><br>Sebuah laporan menyebut: \"Pemasangan lampu hias di Jalan Mawar sangat efektif menekan kecelakaan lalu lintas sebesar 50% dalam sebulan terakhir, yakni turun dari 2 kejadian menjadi 1 kejadian.\"<br>Kelemahan logis paling mendasar dari kesimpulan laporan tersebut adalah...</p>",
      "options": [
        "Jumlah kejadian dan rentang waktu pengamatan terlalu kecil untuk memastikan penurunan bukan sekadar fluktuasi acak.",
        "Lampu hias seharusnya dipasang di seluruh jalan utama kota secara serentak.",
        "Penurunan 50% secara matematis keliru jika dihitung dari 2 menjadi 1.",
        "Laporan tersebut tidak mencantumkan merek lampu hias yang digunakan.",
        "Kecelakaan lalu lintas hanya terjadi pada malam hari sehingga lampu hias tidak relevan."
      ],
      "answer": 0,
      "trick": "Secara hitung, 2 → 1 memang turun 50%, tetapi jumlah kejadian (n = 2) dan durasi 1 bulan terlalu kecil untuk membuktikan efektivitas sebab-akibat secara statistik (bisa murni kebetulan acak).",
      "trap": "Mengira kesalahannya ada di perhitungan 50% (opsi C) atau menyalahkan merek lampu."
    },
    {
      "id": "ind-h1",
      "subtest": "TIU",
      "hint": "Jebakan Diagram Himpunan BKN (FR 2024–2026): \"Semua A adalah B\" + \"Sebagian B adalah C\" TIDAK menjamin ada irisan antara A dan C!",
      "stemHtml": "<p class=\"font-medium\"><strong>Silogisme HOTS (Diagram Himpunan):</strong><br>Premis 1: Semua auditor pemerintah wajib mengikuti pelatihan kode etik.<br>Premis 2: Sebagian peserta pelatihan kode etik berasal dari konsultan swasta.<br>Manakah simpulan yang <strong>PASTI BENAR</strong> murni berdasarkan kedua premis di atas?</p>",
      "options": [
        "Sebagian auditor pemerintah berasal dari konsultan swasta.",
        "Sebagian konsultan swasta adalah auditor pemerintah.",
        "Tidak ada auditor pemerintah yang tidak mengikuti pelatihan kode etik.",
        "Semua peserta pelatihan kode etik adalah auditor pemerintah atau konsultan swasta.",
        "Sebagian auditor pemerintah tidak berasal dari konsultan swasta."
      ],
      "answer": 2,
      "trick": "Premis 1 (A → B) ekuivalen dengan \"Tidak ada A yang bukan B\" → Tidak ada auditor pemerintah yang tidak mengikuti pelatihan kode etik! Irisan \"konsultan swasta\" di lingkaran B bisa seluruhnya berada di luar A (sehingga opsi A dan B salah), dan kita tidak tahu apakah ada peserta dari luar A∪C (opsi D salah).",
      "trap": "Jebakan paling mematikan di FR TIU: peserta secara refleks memilih \"Sebagian auditor berasal dari konsultan swasta\" tanpa menggambar diagram Venn!",
      "clue1": "Jebakan Diagram Himpunan BKN (FR 2024–2026): \"Semua A adalah B\" + \"Sebagian B adalah C\" TIDAK menjamin ada irisan antara A dan C!",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ind-h2",
      "subtest": "TIU",
      "hint": "Penalaran Induktif 674/2026: Tolak kata mutlak (\"pasti\", \"selalu\") DAN tolak klaim sebab-akibat (\"menyebabkan\") jika data hanya menunjukkan korelasi!",
      "stemHtml": "<p class=\"font-medium\"><strong>Penalaran Induktif (Kisi-Kisi Baru 674/2026):</strong> Jumlah pemohon surat keterangan daring pada sebuah dinas tercatat: Agustus 120, September 150, Oktober 180, dan November 210 pemohon. Pada periode yang sama, dinas tersebut menambah jam layanan loket setiap bulannya. Simpulan induktif yang <strong>paling berpeluang benar</strong> adalah ....</p>",
      "options": [
        "Pada bulan Desember jumlah pemohon surat keterangan daring pasti mencapai tepat 240 orang.",
        "Penambahan jam layanan loket merupakan penyebab langsung naiknya jumlah pemohon surat daring setiap bulan.",
        "Jumlah pemohon cenderung meningkat sekitar 30 orang per bulan sehingga pada Desember diperkirakan mendekati 240 pemohon.",
        "Kenaikan jumlah pemohon akan terus berlanjut tanpa batas pada seluruh bulan sepanjang tahun berikutnya.",
        "Jika jam layanan loket dikurangi pada Desember, jumlah pemohon surat daring otomatis turun kembali menjadi 180 orang."
      ],
      "answer": 2,
      "trick": "Ciri khas Penalaran Induktif 674/2026: memilih generalisasi proporsional (\"cenderung / diperkirakan mendekati\"). Opsi A & D gugur karena klaim mutlak (\"pasti / tanpa batas\"); Opsi B & E gugur karena jebakan korelasi ≠ kausalitas!",
      "trap": "Terkecoh opsi \"pasti 240\" (over-claim deduktif) atau opsi \"penambahan jam menyebabkan kenaikan\" (korelasi disangka sebab-akibat).",
      "clue1": "Penalaran Induktif 674/2026: Tolak kata mutlak (\"pasti\", \"selalu\") DAN tolak klaim sebab-akibat (\"menyebabkan\") jika data hanya menunjukkan korelasi!",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ind-h3",
      "subtest": "TIU",
      "hint": "Gunakan Hukum De Morgan pada 3 premis + kontraposisi: P → (Q ∨ R) setara dengan (~Q ∧ ~R) → ~P.",
      "stemHtml": "<p class=\"font-medium\">Jika laporan keuangan daerah terlambat diserahkan, maka dana transfer ditunda <strong>atau</strong> inspektorat melakukan pemeriksaan khusus. Jika dana transfer ditunda, maka belanja modal tidak dapat dicairkan. Kenyataan menunjukkan belanja modal tetap dicairkan dan inspektorat tidak melakukan pemeriksaan khusus. Simpulan yang sah adalah ....</p>",
      "options": [
        "Laporan keuangan daerah terlambat diserahkan namun mendapat dispensasi khusus.",
        "Laporan keuangan daerah tidak terlambat diserahkan.",
        "Dana transfer sempat ditunda sebelum belanja modal dicairkan.",
        "Inspektorat akan melakukan pemeriksaan khusus pada triwulan berikutnya.",
        "Tidak dapat ditarik simpulan mengenai ketepatan penyerahan laporan keuangan."
      ],
      "answer": 1,
      "trick": "Belanja modal dicairkan → kontraposisi Premis 2: dana transfer TIDAK ditunda (~Q). Fakta lain: inspektorat TIDAK memeriksa (~R). Maka ~Q ∧ ~R ≡ ~(Q ∨ R). Kontraposisi Premis 1: ~P → Laporan keuangan daerah TIDAK terlambat diserahkan!",
      "trap": "Bingung merangkai dua lapis kontraposisi sekaligus lalu menyerah memilih \"tidak dapat disimpulkan\".",
      "clue1": "Gunakan Hukum De Morgan pada 3 premis + kontraposisi: P → (Q ∨ R) setara dengan (~Q ∧ ~R) → ~P.",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ind-h4",
      "subtest": "TIU",
      "hint": "FR Analitis Multi-Susunan: cari pernyataan yang PASTI BENAR pada SEMUA kemungkinan susunan valid (bukan yang hanya mungkin benar pada 1 susunan)!",
      "stemHtml": "<p class=\"font-medium\"><strong>Penalaran Analitis HOTS (Multi-Susunan):</strong> Lima berkas (A, B, C, D, E) disusun berurutan pada rak 1 sampai 5:<br>• Berkas C berada tepat di antara A dan E (A–C–E atau E–C–A).<br>• Berkas D berada tepat di sebelah kanan E.<br>• Berkas B diletakkan pada salah satu ujung rak (rak 1 atau rak 5).<br>Manakah pernyataan yang <strong>PASTI BENAR</strong> untuk seluruh kemungkinan susunan yang valid?</p>",
      "options": [
        "Berkas A pasti berada pada rak 1.",
        "Berkas B pasti berada pada rak 5.",
        "Berkas C pasti berada pada rak 3.",
        "Berkas E pasti berada pada rak 3 atau rak 4.",
        "Berkas D pasti berada pada rak 5."
      ],
      "answer": 3,
      "trick": "Karena D tepat di kanan E dan C di antara A & E, urutannya tidak mungkin E–C–A (kanan E bukan D), sehingga WAJIB membentuk 4-blok A–C–E–D! Hanya ada 2 susunan valid: (1) A–C–E–D–B (E di rak 3) dan (2) B–A–C–E–D (E di rak 4). Jadi satu-satunya yang PASTI BENAR di kedua susunan adalah: Berkas E berada pada rak 3 atau rak 4!",
      "trap": "Memilih opsi yang hanya benar pada satu susunan tanpa mengecek susunan alternatif lainnya.",
      "clue1": "FR Analitis Multi-Susunan: cari pernyataan yang PASTI BENAR pada SEMUA kemungkinan susunan valid (bukan yang hanya mungkin benar pada 1 susunan)!",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ind-h5",
      "subtest": "TIU",
      "hint": "Penalaran Induktif Memperlemah Argumen: cari penjelasan alternatif (variabel pengganggu) yang memutus lompatan \"laporan naik = kinerja turun\".",
      "stemHtml": "<p class=\"font-medium\"><strong>Penalaran Induktif (674/2026):</strong> <em>\"Jumlah laporan dugaan pelanggaran pelayanan publik pada portal Kementerian X naik 48% di tahun 2026 dibanding 2025. Oleh karena itu, kepatuhan petugas layanan Kementerian X mengalami penurunan drastis.\"</em><br>Pernyataan manakah yang paling <strong>MEMPERLEMAH</strong> simpulan tersebut?</p>",
      "options": [
        "Sebagian besar laporan tahun 2026 telah diselesaikan lebih cepat dibandingkan standar waktu tahun 2025.",
        "Pada awal 2026, kementerian membuka kanal pelaporan langsung via pesan singkat tanpa registrasi akun sehingga warga yang dulu enggan melapor kini aktif melapor.",
        "Jumlah total pengunjung loket seluruh kantor cabang meningkat sebesar 10% pada semester pertama 2026.",
        "Survei internal menunjukkan beban kerja petugas loket meningkat selama penerapan aplikasi layanan baru.",
        "Kementerian X sebelumnya meraih predikat kepatuhan standar pelayanan kategori baik pada tahun 2025."
      ],
      "answer": 1,
      "trick": "Lonjakan 48% laporan bisa disebabkan perubahan metode/kemudahan pelaporan (reporting bias), bukan turunnya kepatuhan petugas! Kenaikan pengunjung 10% terlalu kecil untuk menjelaskan lonjakan 48%.",
      "trap": "Terkecoh opsi kecepatan penyelesaian atau kenaikan pengunjung 10%.",
      "clue1": "Penalaran Induktif Memperlemah Argumen: cari penjelasan alternatif (variabel pengganggu) yang memutus lompatan \"laporan naik = kinerja turun\".",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ind-h6",
      "subtest": "TIU",
      "hint": "Asumsi Tersembunyi (Hidden Assumption): jembatan kausal yang WAJIB benar agar data korelasi melahirkan kesimpulan rekomendasi.",
      "stemHtml": "<p class=\"font-medium\"><strong>Asumsi Argumen:</strong> <em>\"Sebanyak 82% peserta SKD peraih skor di atas 430 tahun lalu rutin membuat catatan evaluasi soal salah (error log). Maka, mewajibkan pembuatan error log bagi peserta bimbingan tahun ini akan menaikkan peluang mereka menembus skor 430.\"</em><br>Asumsi tersembunyi yang <strong>paling diperlukan</strong> agar argumen tersebut valid adalah ....</p>",
      "options": [
        "Tidak ada peserta tahun lalu yang menembus skor 430 tanpa membuat error log.",
        "Pembuatan error log secara aktif berkontribusi meningkatkan kemampuan peserta, bukan sekadar kebiasaan yang kebetulan dimiliki peserta berkemampuan awal tinggi.",
        "Tingkat kesulitan soal SKD tahun ini akan identik dengan soal SKD tahun sebelumnya.",
        "Peserta bimbingan tahun ini memiliki waktu luang minimal dua jam per hari untuk mengulas catatan.",
        "Error log paling banyak menyumbang kenaikan skor pada subtes TIU dibandingkan TWK dan TKP."
      ],
      "answer": 1,
      "trick": "Argumen melompat dari korelasi ke kausalitas. Asumsi jembatan wajibnya: error log memang penyebab peningkatan performa (bukan sekadar selection bias).",
      "trap": "Memilih opsi \"tidak ada yang lulus tanpa error log\" (kontradiktif dengan 18% lainnya).",
      "clue1": "Asumsi Tersembunyi (Hidden Assumption): jembatan kausal yang WAJIB benar agar data korelasi melahirkan kesimpulan rekomendasi.",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ind-h7",
      "subtest": "TIU",
      "hint": "Gambar jam 6 kursi (12, 2, 4, 6, 8, 10) menghadap pusat meja! Berdiri di jam 12 menghadap pusat → kirimu jam 2, kananmu jam 10.",
      "stemHtml": "<p class=\"font-medium\"><strong>Meja Bundar 6 Kursi:</strong> Enam pejabat (P, Q, R, S, T, U) duduk melingkar menghadap pusat meja (posisi jam 12, 2, 4, 6, 8, 10):<br>• P duduk tepat berhadapan dengan S.<br>• Q duduk tepat di sebelah kanan P.<br>• T duduk tepat berhadapan dengan Q.<br>• U duduk di antara S dan Q.<br>Jika R bertukar tempat duduk dengan U, siapakah yang kini duduk tepat di <strong>sebelah kiri S</strong>?</p>",
      "options": [
        "P",
        "Q",
        "R",
        "T",
        "U"
      ],
      "answer": 2,
      "trick": "P=jam 6, S=jam 12. Kanan P(6) menghadap pusat = jam 4 (Q). Berhadapan Q(4) = jam 10 (T). Di antara S(12) & Q(4) = jam 2 (U). Sisa jam 8 = R. Setelah R(8) bertukar dengan U(2), R berada di jam 2. Menghadap pusat dari jam 12 (S), sebelah kiri S adalah jam 2 → R!",
      "trap": "Tertukar arah kiri-kanan saat duduk menghadap pusat meja bundar.",
      "clue1": "Gambar jam 6 kursi (12, 2, 4, 6, 8, 10) menghadap pusat meja! Berdiri di jam 12 menghadap pusat → kirimu jam 2, kananmu jam 10.",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ind-h8",
      "subtest": "TIU",
      "hint": "Evaluasi kualitas sampel (Penalaran Induktif 674/2026): identifikasi bias seleksi sampel sebelum menerima generalisasi!",
      "stemHtml": "<p class=\"font-medium\"><strong>Evaluasi Sampel Induktif (674/2026):</strong> Sebuah dinas menyimpulkan bahwa <em>\"91% warga daerah puas terhadap layanan aplikasi digital perizinan\"</em> berdasarkan survei pop-up yang hanya muncul bagi pengguna yang berhasil menyelesaikan pengajuan hingga tahap akhir di aplikasi.<br>Kelemahan utama dari simpulan induktif tersebut adalah ....</p>",
      "options": [
        "Persentase 91% belum mencapai 100% sehingga layanan digital belum dapat dikatakan berhasil.",
        "Sampel survei mengalami bias seleksi karena warga yang gagal mengakses atau berhenti di tengah proses aplikasi tidak pernah menerima survei.",
        "Survei dilakukan secara daring sehingga membutuhkan koneksi internet yang stabil bagi responden.",
        "Dinas tidak mencantumkan perbandingan tingkat kepuasan dengan dinas di provinsi lain.",
        "Jumlah pertanyaan dalam survei pop-up terlalu sedikit untuk mengukur seluruh aspek pelayanan."
      ],
      "answer": 1,
      "trick": "Survivorship / Selection Bias: responden yang gagal login atau menyerah karena aplikasi error tidak pernah sampai ke layar akhir → sampel tidak representatif!",
      "trap": "Terkecoh opsi tidak membandingkan dengan provinsi lain atau opsi belum 100%.",
      "clue1": "Evaluasi kualitas sampel (Penalaran Induktif 674/2026): identifikasi bias seleksi sampel sebelum menerima generalisasi!",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ind-h9",
      "subtest": "TIU",
      "hint": "Ekuivalensi implikasi: P → (Q ∧ R) setara dengan ~P ∨ (Q ∧ R). Waspadai jebakan Converse & Inverse!",
      "stemHtml": "<p class=\"font-medium\">Pernyataan: <em>\"Jika laporan keuangan daerah meraih opini WTP, maka sistem pengendalian internalnya memadai dan kepatuhan regulasinya terjaga.\"</em><br>Pernyataan yang <strong>ekuivalen secara logika</strong> dengan pernyataan tersebut adalah ....</p>",
      "options": [
        "Jika sistem pengendalian internal memadai dan kepatuhan regulasi terjaga, maka laporan keuangan meraih opini WTP.",
        "Laporan keuangan daerah tidak meraih opini WTP, atau sistem pengendalian internalnya memadai dan kepatuhan regulasinya terjaga.",
        "Jika laporan keuangan daerah tidak meraih opini WTP, maka sistem pengendalian internalnya belum memadai atau kepatuhan regulasinya lemah.",
        "Jika sistem pengendalian internal tidak memadai dan kepatuhan regulasi tidak terjaga, maka laporan keuangan tetap meraih opini WTP.",
        "Laporan keuangan daerah meraih opini WTP namun sistem pengendalian internalnya belum memadai."
      ],
      "answer": 1,
      "trick": "Rumus wajib: (P → X) ≡ (~P ∨ X). Jadi \"Tidak meraih WTP, ATAU (pengendalian internal memadai dan kepatuhan terjaga)\". Opsi C adalah Inverse Error (~P → ~X)!",
      "trap": "Sangat banyak peserta tertipu memilih Inverse Error (C) karena terdengar paling logis secara bahasa sehari-hari.",
      "clue1": "Ekuivalensi implikasi: P → (Q ∧ R) setara dengan ~P ∨ (Q ∧ R). Waspadai jebakan Converse & Inverse!",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ind-h10",
      "subtest": "TIU",
      "hint": "Penguat argumen kausal terbaik selalu menghadirkan kelompok pembanding (control group) yang setara pada kondisi uji identik.",
      "stemHtml": "<p class=\"font-medium\"><strong>Memperkuat Argumen:</strong> <em>\"Pelatihan audit berbasis analitik data selama dua pekan secara nyata meningkatkan ketajaman auditor dalam mendeteksi anomali transaksi keuangan.\"</em><br>Temuan manakah yang paling <strong>MEMPERKUAT</strong> klaim tersebut?</p>",
      "options": [
        "Sebanyak 94% peserta pelatihan memberikan penilaian sangat puas terhadap penguasaan materi narasumber.",
        "Kelompok auditor yang mengikuti pelatihan mendeteksi 42% lebih banyak anomali dibanding kelompok auditor berpengalaman setara yang tidak ikut pelatihan pada dataset uji identik.",
        "Tiga instansi pengawasan lain telah menandatangani kerja sama untuk mengadopsi modul pelatihan tersebut tahun depan.",
        "Rata-rata waktu pemeriksaan dokumen keuangan secara keseluruhan di kantor tersebut menurun 15% dibanding tahun lalu.",
        "Seluruh peserta pelatihan lulus ujian teori analitik data dengan nilai di atas ambang batas kelulusan."
      ],
      "answer": 1,
      "trick": "Kelompok kontrol setara pada dataset uji identik mengisolasi efek pelatihan terhadap kemampuan deteksi anomali secara langsung.",
      "trap": "Memilih penurunan waktu 15% (lebih cepat ≠ lebih tajam mendeteksi anomali) atau nilai ujian teori.",
      "clue1": "Penguat argumen kausal terbaik selalu menghadirkan kelompok pembanding (control group) yang setara pada kondisi uji identik.",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ind-af11",
      "subtest": "TIU",
      "hint": "Pola HOTS BKN: Evaluasi ketepatan Argumen 1 dan Argumen 2 secara terpisah berdasarkan data wacana, bukan asumsi pribadi!",
      "stemHtml": "<p class=\"font-medium\">Sebuah kota menerapkan tarif parkir progresif di pusat perbelanjaan sejak Januari. Data Dinas Perhubungan menunjukkan jumlah mobil pribadi yang masuk pusat kota turun 22%, sedangkan jumlah penumpang bus kota naik 18%.</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1.5\"><div><strong>Argumen 1:</strong> Kebijakan parkir progresif berpotensi mendorong sebagian pengendara beralih ke transportasi umum.</div><div><strong>Argumen 2:</strong> Seluruh penurunan 22% pengguna mobil pribadi dipastikan pindah menggunakan bus kota.</div></div><p class=\"font-medium\">Penilaian paling tepat terhadap kedua argumen tersebut adalah ....</p>",
      "options": [
        "Argumen 1 tepat, sedangkan Argumen 2 tidak tepat.",
        "Argumen 2 tepat, sedangkan Argumen 1 tidak tepat.",
        "Kedua argumen tepat berdasarkan data wacana.",
        "Kedua argumen tidak tepat berdasarkan data wacana.",
        "Argumen 1 dan Argumen 2 saling bertentangan sehingga tidak dapat dinilai."
      ],
      "answer": 0,
      "trick": "Pola HOTS BKN: Argumen 1 hati-hati ('berpotensi mendorong sebagian') → TEPAT. Argumen 2 memakai kata ekstrem 'seluruh... dipastikan' padahal angka turun 22% ≠ naik 18% dan ada moda lain → TIDAK TEPAT.",
      "trap": "Menganggap kedua argumen benar karena sama-sama membahas perpindahan dari mobil ke bus kota.",
      "clue1": "Pola HOTS BKN: Evaluasi ketepatan Argumen 1 dan Argumen 2 secara terpisah berdasarkan data wacana, bukan asumsi pribadi!",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ind-af12",
      "subtest": "TIU",
      "hint": "Pola HOTS BKN: Cari fakta baru yang secara spesifik MEMPERLEMAH Argumen 1 namun TIDAK menyentuh Argumen 2 (atau sebaliknya).",
      "stemHtml": "<p class=\"font-medium\">Perhatikan dua argumen tentang program makan siang bergizi di sekolah:</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1.5\"><div><strong>Argumen 1:</strong> Program ini meningkatkan konsentrasi belajar siswa pada jam pelajaran siang.</div><div><strong>Argumen 2:</strong> Program ini menekan pengeluaran harian orang tua siswa untuk uang jajan.</div></div><p class=\"font-medium\">Jika ditemukan fakta bahwa <em>\"rata-rata nilai ujian jam siang di sekolah penerima program tidak berbeda signifikan dengan sekolah nonpenerima\"</em>, dampak fakta tersebut adalah ....</p>",
      "options": [
        "Memperlemah Argumen 1, tetapi tidak relevan terhadap Argumen 2.",
        "Memperkuat Argumen 1, sekaligus memperlemah Argumen 2.",
        "Memperlemah Argumen 2, tetapi tidak relevan terhadap Argumen 1.",
        "Memperlemah kedua argumen secara bersamaan.",
        "Tidak memengaruhi kebenaran Argumen 1 maupun Argumen 2."
      ],
      "answer": 0,
      "trick": "Pola HOTS BKN: Fakta tentang nilai/konsentrasi belajar jam siang langsung menguji klaim Argumen 1 (dan memperlemahnya), namun tidak membahas biaya uang jajan orang tua sama sekali (tidak relevan ke Argumen 2).",
      "trap": "Mengira fakta negatif otomatis memperlemah kedua argumen sekaligus.",
      "clue1": "Pola HOTS BKN: Cari fakta baru yang secara spesifik MEMPERLEMAH Argumen 1 namun TIDAK menyentuh Argumen 2 (atau sebaliknya).",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ind-af13",
      "subtest": "TIU",
      "hint": "Induktif Memperlemah Pendapat: cari opsi yang mematahkan hubungan sebab-akibat di pernyataan utama!",
      "stemHtml": "<p class=\"font-medium\">Seorang pengamat menyatakan bahwa <em>\"tingginya tingkat kehadiran wajib pajak pada seminar perpajakan di aula kantor pajak membuktikan bahwa kesadaran pajak masyarakat kota tersebut telah meningkat drastis.\"</em> Pernyataan manakah yang paling <strong>memperlemah</strong> pendapat pengamat tersebut?</p>",
      "options": [
        "Mayoritas peserta yang hadir diwajibkan oleh perusahaannya sebagai syarat administrasi perpanjangan izin usaha, bukan atas inisiatif pribadi.",
        "Aula kantor pajak memang baru direnovasi tahun ini sehingga kapasitas kursinya bertambah 50%.",
        "Beberapa wajib pajak di kota tersebut juga mengikuti kelas perpajakan secara daring setiap akhir pekan.",
        "Panitia seminar menyediakan sertifikat kehadiran dan konsumsi bagi seluruh peserta yang mendaftar.",
        "Sosialisasi jadwal seminar telah disebarkan melalui media sosial resmi kantor pajak sejak dua pekan sebelumnya."
      ],
      "answer": 0,
      "trick": "Pola HOTS BKN: Klaimnya adalah 'hadir seminar = bukti kesadaran meningkat'. Jika mayoritas hadir karena DIWAJIBKAN syarat izin usaha (bukan kesadaran sukarela), maka hubungan sebab-akibat pengamat langsung runtuh!",
      "trap": "Memilih opsi fasilitas aula/konsumsi yang hanya faktor pendukung, bukan pematah langsung klaim 'kesadaran'.",
      "clue1": "Induktif Memperlemah Pendapat: cari opsi yang mematahkan hubungan sebab-akibat di pernyataan utama!",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ind-af14",
      "subtest": "TIU",
      "hint": "Pengelompokan Angka 1–9 ke 3 Kotak Bersyarat: masukkan angka yang syaratnya paling ketat terlebih dulu!",
      "stemHtml": "<p class=\"font-medium\">Angka <strong>1 sampai 9</strong> akan dimasukkan ke tiga kotak (Kotak A, B, dan C), masing-masing berisi <strong>3 angka berbeda</strong>, dengan aturan:</p><ul class=\"list-disc list-inside text-sm space-y-1 bg-slate-50 border border-slate-200 rounded-xl p-3.5\"><li>Jumlah angka di setiap kotak sama besar.</li><li>Kotak A berisi angka <strong>1</strong> dan <strong>8</strong>.</li><li>Kotak B berisi angka <strong>3</strong> dan tidak berisi angka <strong>7</strong>.</li><li>Angka <strong>9</strong> dan <strong>4</strong> berada di kotak yang berbeda, dan <strong>9</strong> tidak di Kotak C.</li></ul><p class=\"font-medium\">Angka ketiga yang pasti berada di <strong>Kotak A</strong> adalah ....</p>",
      "options": [
        "6",
        "5",
        "4",
        "7",
        "2"
      ],
      "answer": 0,
      "trick": "Pola HOTS BKN: Total angka 1+2+...+9 = 45 → tiap kotak jumlahnya 45 ÷ 3 = 15! Karena Kotak A sudah berisi 1 dan 8 (jumlah 9), maka angka ketiga di Kotak A PASTI 15 − 9 = 6! (Trik 10 detik tanpa perlu memetakan Kotak B & C).",
      "trap": "Sibuk memetakan syarat Kotak B dan C terlebih dulu padahal syarat 'jumlah tiap kotak sama = 15' langsung mengunci Kotak A!",
      "clue1": "Pengelompokan Angka 1–9 ke 3 Kotak Bersyarat: masukkan angka yang syaratnya paling ketat terlebih dulu!",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ind-af15",
      "subtest": "TIU",
      "hint": "2 Baris Kursi 8 Orang Berhadapan: gambar 2×4 slot (Utara 1-2-3-4 dan Selatan 1-2-3-4) lalu pasang jangkar ujung!",
      "stemHtml": "<p class=\"font-medium\">Delapan peserta rapat (A, B, C, D, E, F, G, H) duduk di dua baris kursi yang saling berhadapan (Baris Utara 4 kursi, Baris Selatan 4 kursi):</p><ul class=\"list-disc list-inside text-sm space-y-1 bg-slate-50 border border-slate-200 rounded-xl p-3.5\"><li>A, B, C, D duduk di Baris Utara; E, F, G, H di Baris Selatan.</li><li>A duduk di ujung paling kiri Baris Utara dan berhadapan langsung dengan E.</li><li>C duduk tepat di sebelah kanan A, sedangkan D di ujung paling kanan Baris Utara.</li><li>F berhadapan langsung dengan B, dan H tidak duduk di ujung mana pun.</li></ul><p class=\"font-medium\">Siapakah yang duduk berhadapan langsung dengan <strong>D</strong>?</p>",
      "options": [
        "G",
        "H",
        "F",
        "E",
        "C"
      ],
      "answer": 0,
      "trick": "Pola HOTS BKN: Utara (kiri→kanan): [1:A, 2:C, 3:B, 4:D]. Selatan: E hadap A (slot 1), F hadap B (slot 3). Tersisa slot 2 dan 4 untuk G dan H. Karena H tidak di ujung (bukan slot 4), maka H di slot 2 (hadap C) dan G di slot 4 (hadap D)!",
      "trap": "Salah menaruh B di slot 2 atau keliru membaca arah kiri-kanan Baris Utara.",
      "clue1": "2 Baris Kursi 8 Orang Berhadapan: gambar 2×4 slot (Utara 1-2-3-4 dan Selatan 1-2-3-4) lalu pasang jangkar ujung!",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ind-af16",
      "subtest": "TIU",
      "hint": "Tabel Profit 4 Cabang: hitung Profit = Pendapatan − (Biaya Operasional + Biaya Bahan) lalu urutkan terbesar!",
      "stemHtml": "<p class=\"font-medium\">Perhatikan tabel laporan bulanan (dalam juta rupiah) empat cabang usaha berikut:</p><table class=\"math-box text-sm\"><tr><th>Cabang</th><th>Pendapatan</th><th>Operasional</th><th>Bahan</th></tr><tr><td>Utara</td><td>145</td><td>48</td><td>52</td></tr><tr><td>Selatan</td><td>160</td><td>55</td><td>58</td></tr><tr><td>Timur</td><td>138</td><td>42</td><td>46</td></tr><tr><td>Barat</td><td>152</td><td>51</td><td>59</td></tr></table><p class=\"font-medium\">Urutan cabang dari <strong>profit bersih terbesar ke terkecil</strong> adalah ....</p>",
      "options": [
        "Timur, Selatan, Utara, Barat",
        "Selatan, Timur, Utara, Barat",
        "Timur, Utara, Selatan, Barat",
        "Selatan, Barat, Utara, Timur",
        "Timur, Selatan, Barat, Utara"
      ],
      "answer": 0,
      "trick": "Pola HOTS BKN: Hitung cepat Profit = Pendapatan − Total Biaya: Utara = 145−100 = 45; Selatan = 160−113 = 47; Timur = 138−88 = 50; Barat = 152−110 = 42. Urutan: Timur (50) > Selatan (47) > Utara (45) > Barat (42).",
      "trap": "Mengurutkan berdasarkan Pendapatan tertinggi (Selatan) tanpa mengurangi total biaya.",
      "clue1": "Tabel Profit 4 Cabang: hitung Profit = Pendapatan − (Biaya Operasional + Biaya Bahan) lalu urutkan terbesar!",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ind-af17",
      "subtest": "TIU",
      "hint": "Gunakan diagram Venn cepat: 'Semua X bukan Y' berarti lingkaran X dan Y terpisah total.",
      "stemHtml": "<p class=\"font-medium\">Diketahui premis-premis berikut:</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1\"><div>• Sebagian auditor lapangan adalah pegawai bersertifikasi forensik.</div><div>• Semua pegawai bersertifikasi forensik wajib mengikuti pelatihan anti-pencucian uang.</div><div>• Tidak ada peserta pelatihan anti-pencucian uang yang dibebaskan dari ujian tahunan.</div></div><p class=\"font-medium\">Simpulan yang paling tepat dan pasti benar adalah ....</p>",
      "options": [
        "Sebagian auditor lapangan tidak dibebaskan dari ujian tahunan.",
        "Semua auditor lapangan wajib mengikuti ujian tahunan.",
        "Sebagian pegawai yang tidak dibebaskan dari ujian tahunan bukan auditor lapangan.",
        "Tidak ada auditor lapangan yang dibebaskan dari ujian tahunan.",
        "Semua peserta ujian tahunan adalah pegawai bersertifikasi forensik."
      ],
      "answer": 0,
      "trick": "Rantai logika: Sebagian auditor → forensik → ikut pelatihan → TIDAK dibebaskan ujian tahunan. Karena diawali kuantor 'Sebagian', simpulan sah wajib berkuantor 'Sebagian': Sebagian auditor lapangan tidak dibebaskan dari ujian tahunan.",
      "trap": "Tergoda menggeneralisasi menjadi 'Semua' atau 'Tidak ada auditor' padahal premis pertama hanya 'Sebagian'.",
      "clue1": "Gunakan diagram Venn cepat: 'Semua X bukan Y' berarti lingkaran X dan Y terpisah total.",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ind-af18",
      "subtest": "TIU",
      "hint": "Waspadai kekeliruan logika (logical fallacy) 'korelasi dianggap kausalitas' atau 'faktor ketiga'!",
      "stemHtml": "<p class=\"font-medium\">Data kota menunjukkan bahwa pada bulan-bulan ketika penjualan payung melonjak tinggi, angka keterlambatan kereta komuter juga meningkat 30%. Seorang warganet menyimpulkan bahwa tingginya pembelian payung menyebabkan kereta komuter terlambat. Kelemahan utama penalaran tersebut adalah ....</p>",
      "options": [
        "Mengabaikan variabel ketiga (hujan lebat) yang memengaruhi kedua kejadian secara bersamaan.",
        "Menggunakan sampel data keterlambatan kereta yang terlalu sedikit untuk satu kota.",
        "Tidak membandingkan harga payung sebelum dan sesudah musim hujan tiba.",
        "Menyamakan perilaku penumpang kereta komuter dengan pembeli payung di pasar.",
        "Tidak menyebutkan persentase pasti lonjakan penjualan payung per bulannya."
      ],
      "answer": 0,
      "trick": "Korelasi ≠ kausalitas (common cause fallacy): keduanya sama-sama dipicu faktor ketiga, yaitu curah hujan tinggi/cuaca buruk.",
      "trap": "Memilih kelemahan teknis data (sampel/persentase) padahal cacat utamanya adalah cacat kausalitas.",
      "clue1": "Waspadai kekeliruan logika (logical fallacy) 'korelasi dianggap kausalitas' atau 'faktor ketiga'!",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ind-af19",
      "subtest": "TIU",
      "hint": "Analitis jadwal 6 hari (Senin–Sabtu): kunci posisi hari tetap terlebih dahulu, lalu pasang pasangan berurutan.",
      "stemHtml": "<p class=\"font-medium\">Enam modul pelatihan (K, L, M, N, O, P) dijadwalkan satu modul per hari dari Senin hingga Sabtu dengan syarat:</p><ul class=\"list-disc list-inside text-sm space-y-1 bg-slate-50 border border-slate-200 rounded-xl p-3.5\"><li>Modul M selalu dilaksanakan pada hari Rabu.</li><li>Modul K harus dilaksanakan tepat satu hari sebelum Modul O.</li><li>Modul P dilaksanakan setelah Modul M, namun bukan pada hari Sabtu.</li><li>Modul N dilaksanakan lebih awal daripada Modul L.</li></ul><p class=\"font-medium\">Jika Modul K dilaksanakan pada hari <strong>Jumat</strong>, modul yang pasti dilaksanakan pada hari <strong>Selasa</strong> adalah ....</p>",
      "options": [
        "L",
        "N",
        "P",
        "O",
        "K"
      ],
      "answer": 0,
      "trick": "Kunci: Rabu=M. Karena K=Jumat dan K tepat sebelum O → O=Sabtu. P setelah M & bukan Sabtu → P=Kamis! Tersisa Senin & Selasa untuk N dan L. Karena N lebih awal dari L → Senin=N, Selasa=L!",
      "trap": "Terbalik menempatkan N di Selasa dan L di Senin karena kurang teliti membaca 'N lebih awal daripada L'.",
      "clue1": "Analitis jadwal 6 hari (Senin–Sabtu): kunci posisi hari tetap terlebih dahulu, lalu pasang pasangan berurutan.",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ind-af20",
      "subtest": "TIU",
      "hint": "Ingat ekuivalensi implikasi (p → q ≡ ~q → ~p) dan negasi (p → q) ≡ p ∧ ~q!",
      "stemHtml": "<p class=\"font-medium\">Jika anggaran daerah disahkan tepat waktu <strong>dan</strong> sistem e-katalog berjalan normal, maka proyek infrastruktur tidak mengalami keterlambatan. Faktanya, proyek infrastruktur <strong>mengalami keterlambatan</strong>. Simpulan yang secara logis pasti benar adalah ....</p>",
      "options": [
        "Anggaran daerah tidak disahkan tepat waktu atau sistem e-katalog tidak berjalan normal.",
        "Anggaran daerah tidak disahkan tepat waktu dan sistem e-katalog tidak berjalan normal.",
        "Anggaran daerah disahkan tepat waktu, tetapi sistem e-katalog tidak berjalan normal.",
        "Proyek infrastruktur tetap dapat selesai apabila kontraktor menambah pekerja.",
        "Anggaran daerah belum tentu bermasalah selama sistem e-katalog berjalan normal."
      ],
      "answer": 0,
      "trick": "Modus Tollens + De Morgan: (A ∧ B) → ~C, dengan fakta C → menghasilkan ~(A ∧ B) ≡ ~A ∨ ~B ('tidak disahkan tepat waktu ATAU e-katalog tidak berjalan normal').",
      "trap": "Memilih kata hubung 'DAN' (opsi B) padahal negasi dari (A ∧ B) wajib menggunakan 'ATAU'.",
      "clue1": "Ingat ekuivalensi implikasi (p → q ≡ ~q → ~p) dan negasi (p → q) ≡ p ∧ ~q!",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ind-h21",
      "subtest": "TIU",
      "hint": "Susun rantai implikasi dari awal sampai akhir, lalu tarik kontraposisinya dari fakta terakhir!",
      "stemHtml": "<p class=\"font-medium\">Perhatikan keempat premis berikut:</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1\"><div>• Jika audit sistem keamanan lolos, maka aplikasi layanan diluncurkan tepat waktu.</div><div>• Jika aplikasi layanan diluncurkan tepat waktu, maka antrean manual di loket berkurang.</div><div>• Jika antrean manual berkurang, maka jam lembur petugas tidak perlu ditambah.</div><div>• Pada bulan ini, jam lembur petugas <strong>terpaksa ditambah</strong>.</div></div><p class=\"font-medium\">Simpulan yang secara logis pasti benar adalah ....</p>",
      "options": [
        "Audit sistem keamanan tidak lolos.",
        "Aplikasi layanan diluncurkan tepat waktu namun antrean tetap ramai.",
        "Sebagian petugas menolak penerapan aplikasi layanan baru.",
        "Audit sistem keamanan lolos, tetapi jam lembur tetap bertambah.",
        "Antrean manual di loket berkurang namun tidak signifikan."
      ],
      "answer": 0,
      "trick": "Rantai silogisme: Audit lolos (A) → Diluncurkan (B) → Antrean berkurang (C) → Lembur tidak ditambah (~D). Fakta: D (lembur ditambah). Dengan Modus Tollens berantai: D → ~C → ~B → ~A (Audit sistem keamanan tidak lolos)!",
      "trap": "Berhenti menarik kesimpulan di tengah rantai atau menambahkan penjelasan faktual yang tidak ada di premis.",
      "clue1": "Susun rantai implikasi dari awal sampai akhir, lalu tarik kontraposisinya dari fakta terakhir!",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ind-h22",
      "subtest": "TIU",
      "hint": "Analitis distribusi 5 pegawai ke 3 kota (maks 2 orang/kota): kunci pasangan wajib bersama (P & Q) dulu untuk melihat kota mana yang tersisa kosong!",
      "stemHtml": "<p class=\"font-medium\">Lima auditor (P, Q, R, S, T) ditugaskan ke tiga kota (Kota X, Y, Z) dengan ketentuan:</p><ul class=\"list-disc list-inside text-sm space-y-1 bg-slate-50 border border-slate-200 rounded-xl p-3.5\"><li>Setiap kota mendapat minimal 1 auditor dan maksimal 2 auditor.</li><li>P dan Q wajib bertugas di kota yang sama.</li><li>T ditugaskan di Kota X, sedangkan R ditugaskan di Kota Z.</li><li>S tidak boleh bertugas di kota yang sama dengan R.</li></ul><p class=\"font-medium\">Siapakah yang pasti bertugas bersama <strong>T</strong> di Kota X?</p>",
      "options": [
        "S",
        "P",
        "Q",
        "R",
        "Tidak ada seorang pun"
      ],
      "answer": 0,
      "trick": "Kota X sudah ada T dan Kota Z sudah ada R. Karena maksimal 2 orang/kota, pasangan wajib bersama (P, Q) tidak mungkin masuk X atau Z (akan jadi 3 orang), sehingga {P, Q} PASTI di Kota Y (penuh 2 orang)! Tersisa S yang tidak boleh bersama R (Z) dan Y sudah penuh → S PASTI di Kota X bersama T!",
      "trap": "Tidak langsung menyadari batas maksimal 2 orang/kota otomatis mengunci pasangan (P, Q) ke Kota Y.",
      "clue1": "Analitis distribusi 5 pegawai ke 3 kota (maks 2 orang/kota): kunci pasangan wajib bersama (P & Q) dulu untuk melihat kota mana yang tersisa kosong!",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ind-h23",
      "subtest": "TIU",
      "hint": "Cari asumsi tersembunyi (hidden assumption): syarat tak terucap yang WAJIB benar agar kesimpulan kebijakan itu masuk akal!",
      "stemHtml": "<p class=\"font-medium\"><em>\"Karena angka pelanggaran lalu lintas di persimpangan utama turun 40% setelah pemasangan kamera tilang elektronik, pemerintah kota berencana memasang kamera serupa di seluruh jalan lingkungan perumahan agar angka pelanggaran di kawasan tersebut juga turun tajam.\"</em><br>Asumsi tersembunyi yang paling mendasari rencana tersebut adalah ....</p>",
      "options": [
        "Jenis pelanggaran dan perilaku pengendara di jalan perumahan dapat dideteksi serta ditekan secara efektif oleh kamera tilang elektronik seperti di persimpangan utama.",
        "Harga pembelian kamera tilang elektronik untuk jalan perumahan lebih murah dibanding persimpangan utama.",
        "Seluruh warga perumahan sebelumnya sudah mengetahui keberadaan kamera tilang di persimpangan utama.",
        "Petugas kepolisian tidak lagi diperlukan untuk berpatroli setelah seluruh kamera terpasang.",
        "Penurunan 40% di persimpangan utama hanya terjadi pada jam berangkat kerja."
      ],
      "answer": 0,
      "trick": "Asumsi tersembunyi menghubungkan bukti (berhasil di persimpangan utama) ke kesimpulan (akan berhasil di jalan perumahan): karakteristik pelanggaran di kedua lokasi harus sebanding agar instrumen yang sama bekerja efektif.",
      "trap": "Memilih opsi biaya/anggaran (B) yang tidak menjamin keberhasilan penurunan angka pelanggaran.",
      "clue1": "Cari asumsi tersembunyi (hidden assumption): syarat tak terucap yang WAJIB benar agar kesimpulan kebijakan itu masuk akal!",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ind-h24",
      "subtest": "TIU",
      "hint": "Hati-hati! Pertanyaan menanyakan EFISIENSI (Biaya per Dokumen = Total Biaya ÷ Jumlah Dokumen), bukan biaya terkecil atau jumlah dokumen terbanyak!",
      "stemHtml": "<p class=\"font-medium\">Perhatikan tabel capaian layanan empat unit kerja dalam sebulan berikut:</p><table class=\"math-box text-sm\"><tr><th>Unit</th><th>Biaya Operasional (Rp Juta)</th><th>Dokumen Selesai</th></tr><tr><td>Unit A</td><td>45</td><td>150</td></tr><tr><td>Unit B</td><td>56</td><td>200</td></tr><tr><td>Unit C</td><td>39</td><td>120</td></tr><tr><td>Unit D</td><td>64</td><td>250</td></tr></table><p class=\"font-medium\">Unit kerja dengan tingkat <strong>efisiensi biaya tertinggi</strong> (biaya per dokumen paling rendah) adalah ....</p>",
      "options": [
        "Unit D",
        "Unit B",
        "Unit A",
        "Unit C",
        "Unit A dan B sama efisien"
      ],
      "answer": 0,
      "trick": "Hitung Biaya/Dokumen (dalam ribu rupiah): A = 45.000/150 = 300 rb; B = 56.000/200 = 280 rb; C = 39.000/120 = 325 rb; D = 64.000/250 = 256 rb! Biaya per dokumen terendah = Unit D (256 ribu/dokumen).",
      "trap": "Langsung memilih Unit C karena total biaya operasionalnya paling kecil (39 juta), padahal output-nya juga kecil.",
      "clue1": "Hati-hati! Pertanyaan menanyakan EFISIENSI (Biaya per Dokumen = Total Biaya ÷ Jumlah Dokumen), bukan biaya terkecil atau jumlah dokumen terbanyak!",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    },
    {
      "id": "ind-h25",
      "subtest": "TIU",
      "hint": "Ingat hukum negasi kuantor: ingkaran dari 'Semua X adalah Y' adalah 'Ada/Beberapa X bukan Y' (BUKAN 'Semua X bukan Y')!",
      "stemHtml": "<p class=\"font-medium\">Pernyataan <em>\"Tidak benar bahwa semua peserta diklat yang lulus ujian tertulis memiliki pengalaman kerja di atas tiga tahun\"</em> secara logis ekuivalen dengan ....</p>",
      "options": [
        "Ada peserta diklat yang lulus ujian tertulis, tetapi pengalaman kerjanya tidak di atas tiga tahun.",
        "Semua peserta diklat yang lulus ujian tertulis memiliki pengalaman kerja di bawah tiga tahun.",
        "Tidak ada peserta diklat yang lulus ujian tertulis yang berpengalaman di atas tiga tahun.",
        "Sebagian peserta diklat yang tidak lulus ujian tertulis berpengalaman di atas tiga tahun.",
        "Semua peserta diklat yang berpengalaman di atas tiga tahun tidak lulus ujian tertulis."
      ],
      "answer": 0,
      "trick": "Negasi dari ∀x (P(x) → Q(x)) adalah ∃x (P(x) ∧ ~Q(x)): 'Ada peserta yang lulus ujian tertulis DAN pengalaman kerjanya tidak di atas 3 tahun' (bisa ≤ 3 tahun).",
      "trap": "Mengubah 'Tidak benar bahwa semua...' menjadi 'Semua... tidak...' (opsi B/C) yang terlalu ekstrem.",
      "clue1": "Ingat hukum negasi kuantor: ingkaran dari 'Semua X adalah Y' adalah 'Ada/Beberapa X bukan Y' (BUKAN 'Semua X bukan Y')!",
      "clue2": "Tulis syarat mutlak/variabel kunci di kertas buram lalu eliminasi opsi yang melanggar 1 syarat saja."
    }
  ],
  "twk-eyd": [
    {
      "id": "eyd-v2-01",
      "subtest": "TWK",
      "clue1": "Baca kalimat (1) sampai (5) lalu cari kalimat yang merangkum SEMUA kalimat lain — jangan terkecoh kalimat penjelas/contoh!",
      "clue2": "Kalimat (2)–(5) menjelaskan rincian dan contoh dari persoalan utama yang sudah dibuka di kalimat (1).",
      "hint": "Gagasan utama selalu bersifat paling umum dan menaungi seluruh kalimat penjelas.",
      "stemHtml": "<p class=\"font-medium\">Bacalah paragraf berikut dengan saksama!<br>(1) Transformasi layanan kesehatan berbasis rekam medis elektronik menuntut kesiapan literasi keamanan data di seluruh fasilitas kesehatan. (2) Tanpa pemahaman prosedur enkripsi dan batas akses, kebocoran data pasien dapat terjadi justru dari kelalaian internal. (3) Di beberapa puskesmas, petugas masih berbagi satu kata sandi akun untuk mempercepat pergantian sif. (4) Kebiasaan tersebut menyulitkan penelusuran jejak audit apabila terjadi perubahan data tanpa izin. (5) Oleh karena itu, pelatihan keamanan siber berkala menjadi syarat mutlak pendamping digitalisasi.<br><strong>Gagasan utama paragraf tersebut adalah...</strong></p>",
      "options": [
        "Tuntutan kesiapan literasi keamanan data dalam transformasi rekam medis elektronik.",
        "Kebiasaan petugas puskesmas berbagi satu kata sandi saat pergantian sif.",
        "Kesulitan penelusuran jejak audit ketika terjadi perubahan data tanpa izin.",
        "Kelalaian internal sebagai satu-satunya sumber kebocoran data di fasilitas kesehatan.",
        "Kewajiban mengganti seluruh perangkat komputer di puskesmas dengan sistem baru."
      ],
      "answer": 0,
      "trick": "Pola Al Faiz No. 25 (Deduktif-Variatif): Kalimat (1) menyatakan inti topik secara menyeluruh (kesiapan literasi keamanan data dalam transformasi rekam medis elektronik), sedangkan kalimat (2)–(4) adalah rincian penyebab/contoh dan (5) penegasan solusinya. Opsi B & C hanyalah kalimat penjelas!",
      "trap": "Memilih kalimat (3) atau (4) karena rincian contohnya terasa paling konkret di ingatan."
    },
    {
      "id": "eyd-v2-02",
      "subtest": "TWK",
      "clue1": "Cek keberadaan Subjek (S) dan Predikat (P): awalan preposisi \"Bagi / Dalam / Untuk / Kepada\" membuat subjek hilang!",
      "clue2": "Uji tiap kalimat: siapa/apa Subjeknya dan apa Predikatnya?",
      "hint": "Kalimat efektif minimal wajib memiliki Subjek dan Predikat yang jelas tanpa preposisi di depan subjek.",
      "stemHtml": "<p class=\"font-medium\">Manakah kalimat berikut yang merupakan <strong>kalimat efektif sesuai kaidah EYD V</strong>?</p>",
      "options": [
        "Rapat koordinasi lintas kementerian kemarin membahas percepatan sertifikasi produk UMKM.",
        "Dalam rapat koordinasi lintas kementerian kemarin membahas percepatan sertifikasi produk UMKM.",
        "Bagi para peserta seleksi yang telah mengunggah berkas wajib mencetak kartu ujian mandiri.",
        "Berdasarkan dari hasil evaluasi lapangan menyatakan bahwa distribusi bantuan sudah merata.",
        "Untuk meningkatkan kualitas layanan publik, maka seluruh loket pengaduan diperpanjang jam operasionalnya."
      ],
      "answer": 0,
      "trick": "Opsi A memiliki S jelas (\"Rapat koordinasi lintas kementerian kemarin\") dan P jelas (\"membahas\"). Opsi B, C, D kehilangan Subjek karena diawali preposisi (\"Dalam\", \"Bagi\", \"Berdasarkan dari\"); opsi E pleonasme ganda (\"Untuk..., maka...\").",
      "trap": "Terbiasa mendengar kalimat \"Dalam rapat membahas...\" di percakapan sehari-hari padahal secara baku tidak bersubjek."
    },
    {
      "id": "eyd-v2-03",
      "subtest": "TWK",
      "clue1": "Cek kaidah peluluhan awalan meN- + kata dasar K-P-T-S: 1 konsonan + vokal LULUH, klaster 2 konsonan TIDAK luluh!",
      "clue2": "Uji kata: memengaruhi (pengaruh → p+e → luluh), mengkritik (kritik → kr → klaster, tidak luluh), memproses (proses → pr → tidak luluh).",
      "hint": "Bedakan: pesona → memesona (luluh), tetapi praktik → mempraktikkan (tidak luluh).",
      "stemHtml": "<p class=\"font-medium\">Manakah kalimat berikut yang seluruh bentukan kata berimbuhannya <strong>BAKU sesuai EYD V</strong>?</p>",
      "options": [
        "Kebijakan tersebut memengaruhi daya beli masyarakat sehingga pemerintah memprioritaskan subsidi pangan.",
        "Kebijakan tersebut mempengaruhi daya beli masyarakat sehingga pemerintah memrioritaskan subsidi pangan.",
        "Tim humas mengkomunikasikan program baru sekaligus mensosialisasikan aturan tata kelola data.",
        "Inovasi pelayanan itu sangat mempesona warga karena berhasil memroses dokumen dalam satu hari.",
        "Para peneliti mengkaji ulang temuan awal sebelum menterapkan metode uji di tingkat daerah."
      ],
      "answer": 0,
      "trick": "Opsi A 100% baku: pengaruh (p+e) → memengaruhi (luluh); prioritas (pr = klaster) → memprioritaskan (tidak luluh). Cek kesalahan lain: mempengaruhi/memrioritaskan (B), mengkomunikasikan/mensosialisasikan seharusnya mengomunikasikan/menyosialisasikan (C), mempesona/memroses (D), menterapkan seharusnya menerapkan (E).",
      "trap": "Mengira \"mensosialisasikan\" dan \"mempengaruhi\" baku karena sering muncul di berita media."
    },
    {
      "id": "eyd-v2-04",
      "subtest": "TWK",
      "clue1": "Periksa penggunaan tanda koma (,) sebelum kata penghubung intrakalimat: \"sedangkan\", \"melainkan\", \"tetapi\" WAJIB didahului koma; \"bahwa\" TIDAK boleh diikuti koma!",
      "clue2": "Periksa juga koma setelah anak kalimat yang mendahului induk kalimat.",
      "hint": "Ingat pasangan wajib koma: ..., tetapi ... | ..., melainkan ... | ..., sedangkan ...",
      "stemHtml": "<p class=\"font-medium\">Manakah kalimat berikut yang menggunakan <strong>tanda koma (,) secara tepat sesuai EYD V</strong>?</p>",
      "options": [
        "Meskipun anggaran daerah terbatas, pemerintah tetap memprioritaskan perbaikan jembatan penghubung desa.",
        "Kepala dinas menegaskan bahwa, seluruh proses perizinan usaha tidak dipungut biaya tambahan.",
        "Tim pertama meninjau kesiapan logistik sedangkan tim kedua menyusun laporan evaluasi mingguan.",
        "Ia tidak menunda penyelesaian berkas itu melainkan, meminta klarifikasi data yang belum lengkap.",
        "Para peserta ujian yang membawa perangkat elektronik, wajib menitipkannya di loker panitia."
      ],
      "answer": 0,
      "trick": "Opsi A benar: anak kalimat (\"Meskipun anggaran daerah terbatas\") mendahului induk kalimat, sehingga wajib dipisahkan koma. Kesalahan opsi lain: koma sesudah \"bahwa\" (B), tanpa koma sebelum \"sedangkan\" (C), koma sesudah \"melainkan\" bukan sebelumnya (D), koma memisahkan Subjek dan Predikat (E).",
      "trap": "Terjebak opsi E karena kalimatnya panjang sehingga terasa perlu jeda napas, padahal S dan P haram dipisah koma!"
    },
    {
      "id": "eyd-v2-05",
      "subtest": "TWK",
      "clue1": "Cari 1 kalimat yang TIDAK PADU (keluar dari topik utama paragraf) di antara kalimat bernomor (1)–(5).",
      "clue2": "Topik paragraf: upaya konservasi mangrove untuk mencegah abrasi pesisir. Cari kalimat yang membahas hal melenceng.",
      "hint": "Kalimat sumbang tetap menyebut kata terkait (\"pantai/wisata\"), tetapi tidak mendukung gagasan utama paragraf.",
      "stemHtml": "<p class=\"font-medium\">Perhatikan paragraf berikut!<br>(1) Penanaman mangrove di sepanjang garis pantai utara efektif meredam energi gelombang dan menahan abrasi. (2) Akar tunjang mangrove mampu mengikat sedimen lumpur sehingga garis pantai tetap stabil. (3) Selain itu, ekosistem mangrove menjadi tempat pemijahan alami berbagai jenis ikan dan kepiting bakau. (4) Tarif tiket masuk wisata bahari di kota tersebut meningkat tipis pada masa libur sekolah. (5) Oleh sebab itu, pelestarian sabuk hijau mangrove perlu melibatkan masyarakat pesisir secara berkelanjutan.<br><strong>Kalimat yang mengganggu kepaduan (kalimat sumbang) paragraf tersebut adalah kalimat nomor...</strong></p>",
      "options": [
        "(1)",
        "(2)",
        "(3)",
        "(4)",
        "(5)"
      ],
      "answer": 3,
      "trick": "Kalimat (1), (2), (3), dan (5) membicarakan fungsi ekologis dan pelestarian mangrove. Kalimat (4) tiba-tiba membahas tarif tiket wisata bahari saat libur sekolah — keluar dari alur kepaduan paragraf!",
      "trap": "Mengira kalimat (3) sumbang karena menyebut ikan/kepiting, padahal itu masih fungsi ekosistem mangrove."
    },
    {
      "id": "eyd-v2-06",
      "subtest": "TWK",
      "clue1": "Uji ketepatan seluruh pasangan kata baku (EYD V / KBBI) dalam satu kalimat utuh.",
      "clue2": "Cek kata kunci rawan salah: risiko (bukan resiko), sistem (bukan sistim), analisis (bukan analisa), jadwal (bukan jadual), kualitas (bukan kwalitas).",
      "hint": "Cukup temukan 1 kata tidak baku pada sebuah opsi untuk langsung mencoretnya!",
      "stemHtml": "<p class=\"font-medium\">Manakah kalimat berikut yang seluruh ejaan katanya <strong>100% BAKU menurut KBBI &amp; EYD V</strong>?</p>",
      "options": [
        "Tim melakukan analisis risiko secara menyeluruh sebelum memperbarui sistem layanan publik.",
        "Tim melakukan analisa resiko secara menyeluruh sebelum memperbarui sistim layanan publik.",
        "Kwalitas pelayanan di apotik daerah meningkat setelah diterapkan jadual antrean digital.",
        "Para atlit nasional mengikuti pelatihan tehnik pemulihan fisik sesuai standard internasional.",
        "Sekedar informasi, kuitansi pembayaran pajak telah dikirim melalui surat elektronik resmi."
      ],
      "answer": 0,
      "trick": "Opsi A 100% baku (analisis, risiko, sistem). Kesalahan lain: analisa/resiko/sistim (B), kwalitas/apotik/jadual (C), atlit/tehnik/standard (D), sekedar seharusnya sekadar (E).",
      "trap": "Terjebak opsi E karena \"kuitansi\" sudah benar, sehingga luput melihat \"sekedar\" (baku: sekadar)."
    },
    {
      "id": "eyd-v2-07",
      "subtest": "TWK",
      "clue1": "Cek penulisan huruf kapital pada nama jabatan, geografi, dan istilah undang-undang sesuai EYD V.",
      "clue2": "Ingat: nama geografi sebagai jenis produk (\"gula jawa\", \"batik pekalongan\") TIDAK kapital; nama jabatan tanpa nama orang/instansi spesifik juga TIDAK kapital.",
      "hint": "Bedakan \"Gubernur Jawa Tengah\" (kapital) vs \"seorang gubernur\" (kecil), serta \"Selat Sunda\" (kapital) vs \"menyeberangi selat\" (kecil).",
      "stemHtml": "<p class=\"font-medium\">Manakah kalimat berikut yang menggunakan <strong>huruf kapital secara tepat sesuai EYD V</strong>?</p>",
      "options": [
        "Kapal patroli itu melintasi Selat Makassar sebelum berlabuh di Pelabuhan Soekarno-Hatta.",
        "Pemerintah daerah sedang menata kembali sentra pengrajin Batik Pekalongan dan Kacang Bogor.",
        "Setiap Gubernur wajib menyampaikan laporan kinerja tahunan kepada Presiden melalui Menteri.",
        "Warga desa tersebut bergotong royong membersihkan Sungai yang melintasi perbatasan Kabupaten.",
        "Rapat pembahasan Rancangan Undang-Undang itu dipimpin oleh seorang Ketua Komisi."
      ],
      "answer": 0,
      "trick": "Opsi A tepat: Selat Makassar dan Pelabuhan Soekarno-Hatta adalah nama geografi/tempat spesifik. Kesalahan lain: Batik Pekalongan/Kacang Bogor sebagai jenis produk harus huruf kecil (B), Gubernur/Menteri tanpa nama diri/instansi lengkap harus kecil (C), Sungai/Kabupaten tanpa nama spesifik harus kecil (D), Ketua Komisi tanpa nama/instansi harus kecil (E).",
      "trap": "Mengira semua nama jabatan (\"Gubernur\", \"Menteri\") selalu ditulis kapital meski tidak diikuti nama orang atau wilayah."
    },
    {
      "id": "eyd-v2-08",
      "subtest": "TWK",
      "clue1": "Soal evaluasi & refleksi informasi (kisi-kisi 674/2026): temukan simpulan tersirat yang PALING SESUAI dengan isi wacana.",
      "clue2": "Bandingkan pernyataan tiap opsi dengan fakta eksplisit di paragraf — coret yang bertentangan atau terlalu ekstrem.",
      "hint": "Jangan memilih opsi yang hanya benar menurut opini pribadi tapi tidak didukung teks.",
      "stemHtml": "<p class=\"font-medium\">Bacalah teks berikut!<br>Penggunaan kecerdasan buatan dalam penyusunan draf surat dinas memang mempercepat pekerjaan administratif hingga dua kali lipat. Namun, hasil kajian kementerian menunjukkan bahwa 34% draf yang dihasilkan tanpa penyuntingan manusia masih memuat rujukan pasal yang keliru atau nada bahasa yang tidak sesuai tata naskah dinas. Oleh sebab itu, kecerdasan buatan diposisikan semata sebagai alat bantu awal, bukan pengganti tanggung jawab verifikasi pegawai.<br><strong>Simpulan reflektif yang paling tepat sesuai isi teks adalah...</strong></p>",
      "options": [
        "Pemanfaatan kecerdasan buatan di kantor harus diimbangi verifikasi aktif pegawai agar kecepatan tidak mengorbankan akurasi hukum.",
        "Instansi pemerintah sebaiknya melarang total penggunaan kecerdasan buatan dalam pekerjaan administratif.",
        "Sebagian besar draf surat dinas yang dibuat kecerdasan buatan selalu keliru merujuk pasal hukum.",
        "Tata naskah dinas harus diubah agar menyesuaikan gaya bahasa bawaan kecerdasan buatan.",
        "Pegawai tidak lagi perlu memahami pasal peraturan jika menggunakan kecerdasan buatan versi terbaru."
      ],
      "answer": 0,
      "trick": "Teks menekankan keseimbangan: AI mempercepat kerja (positif), tetapi 34% butuh koreksi pasal & tata naskah sehingga tetap memerlukan verifikasi pegawai (opsi A). Opsi B terlalu ekstrem (\"melarang total\"), C keliru (\"sebagian besar\" padahal 34%).",
      "trap": "Terjebak opsi C karena angka 34% tampak besar padahal kurang dari 50% (bukan \"sebagian besar\")."
    },
    {
      "id": "eyd-v2-09",
      "subtest": "TWK",
      "clue1": "Periksa penggunaan kata depan \"di\" (menunjukkan tempat → dipisah) vs awalan \"di-\" (kata kerja pasif → digabung)!",
      "clue2": "Uji dengan mengubah ke bentuk aktif me-: \"dikelola\" ↔ \"mengelola\" (digabung), \"di antara\" (tempat/posisi → dipisah).",
      "hint": "Perhatikan juga kata \"di mana\" yang sering dipakai keliru sebagai kata hubung bahasa Inggris \"where\".",
      "stemHtml": "<p class=\"font-medium\">Manakah kalimat berikut yang menggunakan <strong>\"di\" dan struktur konjungsi secara tepat</strong>?</p>",
      "options": [
        "Di antara berbagai usulan yang diterima panitia, program pendampingan desa terpilih sebagai prioritas utama.",
        "Diantara berbagai usulan yang di terima panitia, program pendampingan desa terpilih sebagai prioritas utama.",
        "Gedung arsip itu merupakan tempat dimana seluruh dokumen bersejarah negara di simpan secara digital.",
        "Seluruh berkas pengajuan harus diserahkan di loket dua atau diunggah diportal resmi instansi.",
        "Pelayanan terpadu satu pintu dilaksanakan didaerah terpencil untuk memudahkan masyarakat."
      ],
      "answer": 0,
      "trick": "Opsi A 100% tepat: \"Di antara\" (preposisi, dipisah) dan \"diterima\" (pasif, digabung). Kesalahan lain: Diantara/di terima (B), \"dimana\" sebagai konjungsi & di simpan (C), diportal (D), didaerah (E).",
      "trap": "Tidak teliti membedakan \"di antara\" (dipisah) dan \"diterima\" (digabung) saat membaca cepat."
    },
    {
      "id": "eyd-v2-10",
      "subtest": "TWK",
      "clue1": "Deteksi penyakit PLEONASME (pengulangan makna yang mubazir dalam satu kalimat).",
      "clue2": "Contoh pleonasme klasik: \"agar supaya\", \"para hadirin sekalian\", \"naik ke atas\", \"hanya ... saja\", \"saling bantu-membantu\".",
      "hint": "Pilih kalimat yang ringkas, lugas, dan bebas dari dua kata bermakna ganda.",
      "stemHtml": "<p class=\"font-medium\">Manakah kalimat berikut yang <strong>BEBAS dari pleonasme (pemborosan kata)</strong>?</p>",
      "options": [
        "Seluruh anggota tim bekerja sama menyelesaikan laporan evaluasi tepat pada waktunya.",
        "Para hadirin sekalian dimohon untuk segera memasuki ruang rapat utama.",
        "Kita harus saling bantu-membantu demi agar supaya target pelayanan tercapai.",
        "Pemohon hanya cukup membawa kartu identitas asli saja saat verifikasi berkas.",
        "Sejak dari awal tahun, jumlah pengguna layanan digital terus meningkat naik."
      ],
      "answer": 0,
      "trick": "Opsi A ringkas dan tepat. Pemborosan di opsi lain: \"Para hadirin sekalian\" (B), \"saling bantu-membantu\" & \"demi agar supaya\" (C), \"hanya cukup ... saja\" (D), \"Sejak dari\" & \"meningkat naik\" (E).",
      "trap": "Menganggap \"Para hadirin sekalian\" baku karena sering diucapkan pembawa acara formal."
    },
    {
      "id": "eyd-v2-11",
      "subtest": "TWK",
      "clue1": "Perhatikan penggunaan kata hubung antarkalimat (\"Namun,\", \"Oleh karena itu,\", \"Meskipun demikian,\") — WAJIB diikuti koma!",
      "clue2": "Bedakan \"Sedangkan\" (intrakalimat, tidak boleh di awal kalimat!) vs \"Sementara itu,\" (antarkalimat, boleh di awal kalimat).",
      "hint": "\"Sedangkan\", \"melainkan\", dan \"sehingga\" tidak boleh menjadi kata pertama sebuah kalimat baku.",
      "stemHtml": "<p class=\"font-medium\">Manakah pasangan kalimat berikut yang menggunakan <strong>konjungsi antarkalimat secara tepat sesuai EYD V</strong>?</p>",
      "options": [
        "Target penerimaan daerah tahun ini cukup tinggi. Meskipun demikian, seluruh unit tetap optimistis dapat mencapainya.",
        "Target penerimaan daerah tahun ini cukup tinggi. Namun seluruh unit tetap optimistis dapat mencapainya.",
        "Unit A telah menyelesaikan audit internal. Sedangkan unit B masih menyusun berita acara pemeriksaan.",
        "Seluruh jaringan komputer sempat terganggu pagi tadi. Sehingga pelayanan dialihkan ke pencatatan manual.",
        "Anggaran operasional telah dicairkan pekan lalu. Oleh karena itu proyek perbaikan segera dimulai tanpa jeda."
      ],
      "answer": 0,
      "trick": "Konjungsi antarkalimat (\"Meskipun demikian,\", \"Namun,\", \"Oleh karena itu,\") WAJIB diikuti tanda koma (opsi A benar; B & E lupa koma!). Sementara \"Sedangkan\" (C) dan \"Sehingga\" (D) adalah konjungsi intrakalimat sehingga tidak boleh mengawali kalimat baru.",
      "trap": "Terbiasa menulis \"Sehingga...\" atau \"Sedangkan...\" di awal kalimat pada esai sehari-hari."
    },
    {
      "id": "eyd-v2-12",
      "subtest": "TWK",
      "clue1": "Cek kesejajaran bentuk (paralelisme) dalam rincian kalimat efektif!",
      "clue2": "Jika rincian dimulai dengan kata benda berimbuhan pe-an (\"perencanaan, pelaksanaan...\"), maka unsur terakhir juga harus pe-an (\"pengawasan\"), BUKAN \"mengawasi\"!",
      "hint": "Samakan kelas kata dan pola imbuhan pada seluruh unsur yang dirinci.",
      "stemHtml": "<p class=\"font-medium\">Manakah kalimat berikut yang memenuhi syarat <strong>kesejajaran bentuk (paralelisme)</strong> secara tepat?</p>",
      "options": [
        "Keberhasilan program desa digital bergantung pada perencanaan yang matang, pelaksanaan yang konsisten, dan pengawasan yang transparan.",
        "Keberhasilan program desa digital bergantung pada perencanaan yang matang, melaksanakan secara konsisten, dan diawasi secara transparan.",
        "Tugas utama tim verifikasi adalah memeriksa kelengkapan berkas, pencatatan nomor antrean, dan menghubungi pemohon.",
        "Pelatihan ini bertujuan meningkatkan kompetensi teknis, memperkuat etika pelayanan, serta pembentukan karakter kolaboratif.",
        "Langkah mitigasi bencana meliputi pemetaan wilayah rawan, membangun jalur evakuasi, dan simulasi rutin."
      ],
      "answer": 0,
      "trick": "Opsi A sejajar sempurna: nomina pe-an semua (\"perencanaan\", \"pelaksanaan\", \"pengawasan\"). Opsi B–E mencampur nomina (pe-an) dengan verba (me-/di-).",
      "trap": "Membaca sekilas opsi D dan mengira enak didengar, padahal \"meningkatkan, memperkuat, serta pembentukan\" tidak paralel."
    },
    {
      "id": "eyd-v2-13",
      "subtest": "TWK",
      "clue1": "Cek penulisan gabungan kata + imbuhan (awalan saja, akhiran saja, atau awalan + akhiran serentak)!",
      "clue2": "Aturan EYD V: gabungan kata + awalan SAJA tetap dipisah (\"bertanggung jawab\"); gabungan kata + awalan DAN akhiran digabung (\"mempertanggungjawabkan\")!",
      "hint": "Ingat pasangan emas: bertanggung jawab (pisah) vs pertanggungjawaban (gabung); menyebarluaskan (gabung) vs sebar luas (pisah).",
      "stemHtml": "<p class=\"font-medium\">Manakah kalimat berikut yang penulisan <strong>gabungan katanya 100% sesuai EYD V</strong>?</p>",
      "options": [
        "Setiap pejabat pengadaan bertanggung jawab penuh dan wajib mempertanggungjawabkan setiap rupiah anggaran.",
        "Setiap pejabat pengadaan bertanggungjawab penuh dan wajib mempertanggung jawabkan setiap rupiah anggaran.",
        "Panitia bekerja sama dengan media lokal untuk menyebar luaskan informasi jadwal seleksi terbuka.",
        "Surat keputusan itu telah ditanda tangani pimpinan dan diserah terimakan kepada kepala bidang.",
        "Karyawan tersebut berterimakasih atas kesempatan mengikuti kegiatan uji coba lintas wilayah."
      ],
      "answer": 0,
      "trick": "Kaidah EYD V: \"bertanggung jawab\" (hanya awalan ber- → dipisah), \"mempertanggungjawabkan\" (awalan memper- + akhiran -kan → digabung serentak). Opsi C salah \"menyebar luaskan\" (harus digabung), D salah \"ditanda tangani/diserah terimakan\" (konfiks di-...-i/-kan harus digabung), E salah \"berterimakasih\" (harus \"berterima kasih\").",
      "trap": "Menulis \"bertanggungjawab\" digabung atau \"mempertanggung jawabkan\" dipisah."
    },
    {
      "id": "eyd-v2-14",
      "subtest": "TWK",
      "clue1": "Analisis paragraf bernomor (1)–(5): bedakan mana KALIMAT FAKTA (objektif, terukur) dan mana KALIMAT OPINI (penilaian/saran/spekulasi).",
      "clue2": "Cari kata penanda opini (\"seharusnya\", \"sangat efektif\", \"diyakini\", \"paling tepat\") untuk langsung menyaringnya.",
      "hint": "Kalimat fakta memuat data, peristiwa, atau angka yang dapat diverifikasi tanpa kata penilaian subjektif.",
      "stemHtml": "<p class=\"font-medium\">Cermati paragraf berikut!<br>(1) Badan Pusat Statistik mencatat tingkat partisipasi angkatan kerja pada kuartal kedua mencapai 69,4 persen. (2) Sektor jasa logistik dan perdagangan daring menyerap tambahan 420 ribu tenaga kerja baru dibanding tahun sebelumnya. (3) Pertumbuhan ini seharusnya mendorong pemerintah daerah mempercepat pembangunan pusat pelatihan vokasi. (4) Tanpa penyesuaian kurikulum yang cepat, lulusan sekolah kejuruan dikhawatirkan kalah bersaing di pasar kerja modern. (5) Kolaborasi antara dinas ketenagakerjaan dan industri lokal menjadi langkah paling bijak saat ini.<br><strong>Kalimat yang berisi FAKTA pada paragraf tersebut ditunjukkan oleh nomor...</strong></p>",
      "options": [
        "(1) dan (2)",
        "(1) dan (3)",
        "(2) dan (4)",
        "(3) dan (5)",
        "(4) dan (5)"
      ],
      "answer": 0,
      "trick": "Kalimat (1) dan (2) memuat data terukur yang dapat diverifikasi (69,4% dan 420 ribu tenaga kerja). Kalimat (3) memuat \"seharusnya\", (4) \"dikhawatirkan\", dan (5) \"paling bijak\" — ketiganya opini!",
      "trap": "Mengira kalimat (5) fakta karena terdengar seperti pernyataan resmi yang benar."
    },
    {
      "id": "eyd-v2-15",
      "subtest": "TWK",
      "clue1": "Periksa penggunaan tanda hubung (-) dan tanda pisah (—) serta penulisan bilangan tingkat (ke-2 / II) sesuai EYD V.",
      "clue2": "Ingat: \"ke-21\" benar, \"ke-XXI\" SALAH (angka Romawi tidak pakai \"ke-\"); \"se-Indonesia\" pakai tanda hubung sebelum huruf kapital!",
      "hint": "Cek pasangan: HUT ke-81 RI (benar) vs HUT RI ke-81 (keliru makna: seolah RI-nya ada 81!).",
      "stemHtml": "<p class=\"font-medium\">Manakah penulisan <strong>unsur serapan, tanda hubung, dan bilangan tingkat</strong> yang tepat sesuai EYD V?</p>",
      "options": [
        "Peringatan HUT ke-81 RI diikuti perwakilan pelajar se-Indonesia pada abad ke-21 ini.",
        "Peringatan HUT RI ke-81 diikuti perwakilan pelajar se Indonesia pada abad ke-XXI ini.",
        "Kegiatan tingkat Provinsi itu digelar sejak tahun 1990an hingga era pasca-pandemi.",
        "Para peserta non ASN wajib mengunggah ijasah asli sebelum tanggal 15 Agustus.",
        "Diskusi antar-instansi tersebut membahas pemanfaatan teknologi anti korupsi di daerah."
      ],
      "answer": 0,
      "trick": "Opsi A 100% tepat: \"HUT ke-81 RI\" (ulang tahun yang ke-81), \"se-Indonesia\" (tanda hubung sebelum kapital), \"abad ke-21\". Kesalahan lain: HUT RI ke-81 & ke-XXI (B), 1990an (harus 1990-an) & pasca-pandemi (harus pascapandemi) (C), non ASN (harus non-ASN) & ijasah (D), antar-instansi (harus antarinstansi) & anti korupsi (harus antikorupsi) (E).",
      "trap": "Terbiasa menulis \"HUT RI ke-81\" atau memisahkan \"anti korupsi\" dan \"antar instansi\"."
    },
    {
      "id": "eyd-h1",
      "subtest": "TWK",
      "hint": "TWK Bahasa Indonesia gaya UTBK/PBM: buang keterangan preposisional (\"Dalam...\", \"Melalui...\") dan perluasan \"yang...\" untuk menemukan Kalimat Inti (S–P–O)!",
      "stemHtml": "<p class=\"font-medium\">Perhatikan kalimat berikut:<br><em>\"Dalam rangka memperkuat tata kelola keuangan negara yang transparan dan akuntabel di era digital, tim pemeriksa independen yang ditugaskan sejak awal semester lalu mengevaluasi efektivitas sistem pengendalian internal seluruh satuan kerja daerah secara menyeluruh.\"</em><br><strong>Kalimat inti</strong> dari kalimat luas tersebut adalah ....</p>",
      "options": [
        "Tata kelola keuangan negara memperkuat sistem pengendalian internal.",
        "Tim pemeriksa mengevaluasi efektivitas sistem pengendalian internal.",
        "Tim pemeriksa independen ditugaskan sejak awal semester lalu.",
        "Efektivitas sistem pengendalian internal dievaluasi secara menyeluruh.",
        "Seluruh satuan kerja daerah memperkuat tata kelola keuangan negara."
      ],
      "answer": 1,
      "trick": "Buang keterangan awal (\"Dalam rangka...\"), perluasan subjek (\"yang ditugaskan...\"), dan keterangan cara (\"secara menyeluruh\"). Tersisa S = Tim pemeriksa, P = mengevaluasi, O = efektivitas sistem pengendalian internal!",
      "trap": "Terkecoh mengubah kalimat aktif menjadi pasif (opsi D) atau mengambil anak kalimat perluasan (opsi C).",
      "clue1": "TWK Bahasa Indonesia gaya UTBK/PBM: buang keterangan preposisional (\"Dalam...\", \"Melalui...\") dan perluasan \"yang...\" untuk menemukan Kalimat Inti (S–P–O)!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "eyd-h2",
      "subtest": "TWK",
      "hint": "Peluluhan K-P-T-S EYD V: huruf tunggal luluh (memengaruhi, menyosialisasikan, mengoordinasikan), tetapi KLUSTER dua konsonan TIDAK luluh (mempraktikkan, mengkritik, menstabilkan)!",
      "stemHtml": "<p class=\"font-medium\">Manakah kalimat naskah dinas berikut yang menerapkan <strong>kaidah peluluhan imbuhan meN- dan kata baku KBBI</strong> secara <strong>seluruhnya tepat</strong>?</p>",
      "options": [
        "Kementerian berupaya mensosialisasikan kebijakan baru yang mempengaruhi pola belanja serta memraktekkan transparansi.",
        "Kementerian berupaya menyosialisasikan kebijakan baru yang memengaruhi pola belanja serta mempraktikkan transparansi.",
        "Kementerian berupaya menyosialisasikan kebijakan baru yang mempengaruhi pola belanja serta mempraktikkan transparansi.",
        "Kementerian berupaya mensosialisasikan kebijakan baru yang memengaruhi pola belanja serta mempraktikkan transparansi.",
        "Kementerian berupaya menyosialisasikan kebijakan baru yang memengaruhi pola belanja serta mempraktekkan transparansi."
      ],
      "answer": 1,
      "trick": "Semua 5 opsi panjang dan kalimatnya IDENTIK — bedanya hanya 1 huruf! Wajib kuasai: meN-+sosialisasi = menyosialisasikan (s luluh), meN-+pengaruh = memengaruhi (p luluh), meN-+praktik = mempraktikkan (kluster pr TIDAK luluh, baku: praktik bukan praktek)!",
      "trap": "Jebakan 1 huruf gaya CAT BKN asli: peserta sering tergelincir di \"mempengaruhi\" atau \"mensosialisasikan\".",
      "clue1": "Peluluhan K-P-T-S EYD V: huruf tunggal luluh (memengaruhi, menyosialisasikan, mengoordinasikan), tetapi KLUSTER dua konsonan TIDAK luluh (mempraktikkan, mengkritik, menstabilkan)!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "eyd-h3",
      "subtest": "TWK",
      "hint": "EYD V Bentuk Terikat: non- + singkatan/kapital pakai tanda hubung (non-ASN, pasca-Proklamasi); Maha + kata dasar (Mahakuasa) digabung, Maha + kata berimbuhan / Maha Esa dipisah!",
      "stemHtml": "<p class=\"font-medium\">Penulisan <strong>bentuk terikat dan gabungan kata</strong> yang <strong>seluruhnya tepat sesuai EYD V</strong> terdapat pada kalimat ....</p>",
      "options": [
        "Tenaga non ASN yang bekerja pasca reformasi tetap menjunjung tinggi tanggungjawab kepada Tuhan Yang Mahakuasa.",
        "Tenaga non-ASN yang bekerja pascareformasi tetap menjunjung tinggi tanggung jawab kepada Tuhan Yang Maha Pengasih.",
        "Tenaga non-ASN yang bekerja pasca-reformasi tetap menjunjung tinggi tanggung jawab kepada Tuhan Yang Mahapengasih.",
        "Tenaga nonASN yang bekerja pascareformasi tetap menjunjung tinggi pertanggung jawaban kepada Tuhan Yang Maha Esa.",
        "Tenaga non-ASN yang bekerja pasca reformasi tetap menjunjung tinggi tanggung jawab kepada Tuhan Yang MahaKuasa."
      ],
      "answer": 1,
      "trick": "EYD V presisi: \"non-ASN\" (pakai tanda hubung sebelum kapital/singkatan), \"pascareformasi\" (digabung sebelum huruf kecil), \"tanggung jawab\" (dipisah tanpa apitan), \"Maha Pengasih\" (dipisah karena \"pengasih\" kata berimbuhan)!",
      "trap": "Opsi sangat mirip (hanya beda 1 tanda hubung/spasi) — jebakan klasik di \"pascareformasi\" vs \"pasca-reformasi\" dan \"Maha Pengasih\" vs \"Mahakuasa\".",
      "clue1": "EYD V Bentuk Terikat: non- + singkatan/kapital pakai tanda hubung (non-ASN, pasca-Proklamasi); Maha + kata dasar (Mahakuasa) digabung, Maha + kata berimbuhan / Maha Esa dipisah!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "eyd-h4",
      "subtest": "TWK",
      "hint": "Cek aturan tanda koma EYD V: wajib sebelum \"melainkan/sedangkan/tetapi\"; TIDAK boleh memisahkan subjek-predikat atau sebelum \"bahwa/karena\" pada pola induk–anak kalimat.",
      "stemHtml": "<p class=\"font-medium\">Manakah kalimat berikut yang menerapkan <strong>tanda koma (,)</strong> secara <strong>paling tepat</strong> sesuai kaidah EYD V?</p>",
      "options": [
        "Inspektur Jenderal menegaskan, bahwa seluruh temuan pemeriksaan tahun ini wajib ditindaklanjuti dalam enam puluh hari.",
        "Audit kinerja menilai efektivitas capaian program sedangkan, audit kepatuhan menilai ketaatan terhadap peraturan perundang-undangan.",
        "Pemeriksaan keuangan negara bukan ditujukan untuk mencari kesalahan individu, melainkan untuk memperbaiki sistem pengendalian internal.",
        "Karena sistem pelaporan sedang menjalani pemeliharaan rutin maka, batas unggah dokumen diperpanjang hingga esok sore.",
        "Kepala bagian keuangan tidak menghadiri rapat koordinasi tersebut, karena sedang mendampingi tim pemeriksa di lapangan."
      ],
      "answer": 2,
      "trick": "Koma WAJIB mendahului konjungsi pertentangan intrakalimat (\"melainkan\", \"sedangkan\", \"tetapi\"). Tidak ada koma sebelum \"bahwa\", sesudah \"sedangkan/maka\", maupun sebelum \"karena\" saat induk kalimat di depan.",
      "trap": "Kebiasaan memberi jeda koma sebelum \"bahwa\" atau \"karena\".",
      "clue1": "Cek aturan tanda koma EYD V: wajib sebelum \"melainkan/sedangkan/tetapi\"; TIDAK boleh memisahkan subjek-predikat atau sebelum \"bahwa/karena\" pada pola induk–anak kalimat.",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "eyd-h5",
      "subtest": "TWK",
      "hint": "Deteksi 4 penyakit halus kalimat dinas: \"membahas mengenai\", \"di mana\" non-tanya, \"daripada\" salah fungsi, dan konjungsi ganda \"Meskipun..., tetapi...\".",
      "stemHtml": "<p class=\"font-medium\">Manakah kalimat laporan dinas berikut yang <strong>paling baku dan efektif</strong>?</p>",
      "options": [
        "Rapat koordinasi tersebut membahas mengenai mekanisme penyaluran dana desa di mana pengawasannya melibatkan masyarakat.",
        "Tujuan daripada pemeriksaan kinerja ini adalah untuk menilai efektivitas program bantuan sosial secara objektif.",
        "Pemeriksaan kinerja ini bertujuan menilai efektivitas penyaluran bantuan sosial yang pengawasannya melibatkan partisipasi masyarakat.",
        "Dalam penyusunan laporan keuangan daerah ini telah mengacu kepada standar akuntansi pemerintahan yang berlaku.",
        "Meskipun anggaran operasional terbatas, tetapi seluruh target layanan publik dapat diselesaikan sebelum batas waktu."
      ],
      "answer": 2,
      "trick": "Hanya opsi C yang bebas dari pleonasme, subjek hilang karena preposisi (\"Dalam...\"), konjungsi ganda (\"Meskipun..., tetapi...\"), serta salah pakai \"di mana / daripada\".",
      "trap": "Frasa \"di mana\" dan \"Meskipun..., tetapi...\" sangat sering dipakai di surat kantor sehingga terasa akrab namun tidak baku.",
      "clue1": "Deteksi 4 penyakit halus kalimat dinas: \"membahas mengenai\", \"di mana\" non-tanya, \"daripada\" salah fungsi, dan konjungsi ganda \"Meskipun..., tetapi...\".",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "eyd-h6",
      "subtest": "TWK",
      "hint": "Evaluasi Wacana (674/2026): tolak simpulan terlalu sempit, terlalu luas, atau kata mutlak (\"seluruh/satu-satunya\").",
      "stemHtml": "<p class=\"font-medium\">Bacalah paragraf berikut!<br><em>\"Digitalisasi pengadaan barang dan jasa pemerintah memangkas interaksi tatap muka antara panitia dan penyedia sehingga ruang negosiasi tertutup semakin sempit. Namun, tanpa integrasi referensi harga pasar secara waktu nyata, celah penggelembungan harga tetap dapat tersembunyi di balik katalog elektronik. Oleh sebab itu, transparansi berbasis sistem elektronik harus diimbangi mekanisme pengawasan pembandingan harga yang objektif.\"</em><br>Gagasan utama yang paling tepat mewakili isi paragraf tersebut adalah ....</p>",
      "options": [
        "Digitalisasi pengadaan barang dan jasa telah berhasil menghapus seluruh peluang praktik korupsi pengadaan pemerintah.",
        "Katalog elektronik pemerintah terbukti lebih rawan terhadap penggelembungan harga dibandingkan mekanisme lelang manual.",
        "Pencegahan kecurangan pengadaan secara efektif menuntut paduan sistem elektronik dan pengawasan pembandingan harga objektif.",
        "Interaksi tatap muka antara panitia pengadaan dan penyedia barang merupakan satu-satunya sumber negosiasi tertutup.",
        "Integrasi referensi harga pasar secara waktu nyata memerlukan biaya pemeliharaan teknologi yang sangat tinggi."
      ],
      "answer": 2,
      "trick": "Paragraf induktif (\"Oleh sebab itu...\"): simpulan utamanya menyatukan sistem elektronik + pengawasan pembandingan harga objektif.",
      "trap": "Mengambil kalimat 1 saja tanpa membaca kontras \"Namun\" pada kalimat 2.",
      "clue1": "Evaluasi Wacana (674/2026): tolak simpulan terlalu sempit, terlalu luas, atau kata mutlak (\"seluruh/satu-satunya\").",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "eyd-h7",
      "subtest": "TWK",
      "hint": "Konteks UU Nomor 24 Tahun 2009 tentang Bendera, Bahasa, dan Lambang Negara, serta Lagu Kebangsaan!",
      "stemHtml": "<p class=\"font-medium\">Sebuah perusahaan properti milik badan hukum Indonesia membangun kawasan hunian dan pusat perbelanjaan baru di ibu kota provinsi. Pimpinan proyek berencana menamai seluruh gedung, rambu penunjuk arah, serta dokumen perjanjian jual beli dengan pembeli domestik seluruhnya dalam bahasa asing demi citra modern. Berdasarkan <strong>UU No. 24 Tahun 2009</strong>, evaluasi yang paling tepat adalah ....</p>",
      "options": [
        "Rencana tersebut sepenuhnya dibenarkan karena kawasan komersial swasta tidak tunduk pada aturan penggunaan bahasa negara.",
        "Bahasa Indonesia wajib digunakan pada nama bangunan/kawasan milik badan hukum Indonesia, rambu ruang publik, dan perjanjian yang melibatkan pihak Indonesia; bahasa asing hanya dapat menjadi padanan.",
        "Bahasa Indonesia hanya diwajibkan pada akta notaris, sedangkan nama gedung dan rambu fasilitas umum bebas memakai bahasa asing semata.",
        "Penggunaan bahasa asing pada rambu dan nama bangunan dilarang mutlak meskipun sebagai padanan di bawah bahasa Indonesia.",
        "Kewajiban bahasa Indonesia hanya berlaku untuk instansi pemerintah pusat dan BUMN, tidak mengikat badan hukum swasta nasional."
      ],
      "answer": 1,
      "trick": "UU 24/2009 Pasal 31, 36, 38: Bahasa Indonesia WAJIB digunakan pada MoU/perjanjian melibatkan pihak Indonesia, nama bangunan/gedung/kawasan milik WNI/badan hukum Indonesia, serta rambu/fasilitas umum; bahasa asing boleh sebagai padanan!",
      "trap": "Mengira UU 24/2009 melarang total bahasa asing sebagai padanan (opsi D) atau mengira tidak mengikat swasta (opsi A/E).",
      "clue1": "Konteks UU Nomor 24 Tahun 2009 tentang Bendera, Bahasa, dan Lambang Negara, serta Lagu Kebangsaan!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "eyd-h8",
      "subtest": "TWK",
      "hint": "Deteksi kalimat sumbang halus: kalimat pengecoh tetap menyebut kata \"pemerintah/teknologi\", tetapi menyimpang dari ide pokok paragraf!",
      "stemHtml": "<p class=\"font-medium\">Bacalah paragraf berikut!<br><em>(1) Penerapan sistem pemerintahan berbasis elektronik (SPBE) mempercepat integrasi data kependudukan dan layanan antarinstansi. (2) Melalui pertukaran data terhubung, masyarakat tidak perlu lagi mengunggah salinan dokumen berulang kali pada setiap loket. (3) Selain itu, jejak transaksi elektronik mempermudah auditor menelusuri akuntabilitas aliran belanja publik secara cepat. (4) Di sisi lain, pemerintah juga tengah mendorong investasi pembangunan pabrik semikonduktor untuk memperkuat ekspor industri manufaktur nasional. (5) Dengan demikian, penguatan SPBE sekaligus meningkatkan kualitas layanan warga dan transparansi keuangan negara.</em><br>Kalimat yang <strong>merusak kepaduan (koherensi)</strong> paragraf tersebut adalah ....</p>",
      "options": [
        "Kalimat (1)",
        "Kalimat (2)",
        "Kalimat (3)",
        "Kalimat (4)",
        "Kalimat (5)"
      ],
      "answer": 3,
      "trick": "Kalimat (1), (2), (3), dan (5) membicarakan manfaat SPBE (layanan warga & akuntabilitas audit). Kalimat (4) menyimpang ke investasi pabrik semikonduktor untuk ekspor manufaktur.",
      "trap": "Mengira kalimat (3) menyimpang padahal kalimat (5) secara langsung merangkum kalimat (2) dan (3).",
      "clue1": "Deteksi kalimat sumbang halus: kalimat pengecoh tetap menyebut kata \"pemerintah/teknologi\", tetapi menyimpang dari ide pokok paragraf!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "eyd-h9",
      "subtest": "TWK",
      "hint": "Huruf kapital nama geografi vs nama jenis (jeruk bali, gula jawa = kecil; batik Pekalongan = batik kecil, Pekalongan kapital; Sungai Musi = kapital semua).",
      "stemHtml": "<p class=\"font-medium\">Penulisan <strong>huruf kapital</strong> yang <strong>seluruhnya benar</strong> sesuai EYD V terdapat pada kalimat ....</p>",
      "options": [
        "Gubernur Jawa Tengah memimpin rapat koordinasi pengendalian inflasi bersama para Bupati dan Wali Kota se-Jawa Tengah.",
        "Tim pemeriksa menyusuri Sungai Musi dan membeli batik Pekalongan serta jeruk bali di pasar tradisional setempat.",
        "Komoditas unggulan daerah seperti Batik Pekalongan dan Kacang Bogor mulai dipasarkan menembus pasar Asia Tenggara.",
        "Peraturan Pemerintah Nomor 94 Tahun 2021 mengatur kewajiban disiplin Pegawai Negeri Sipil di seluruh Kementerian.",
        "Berdasarkan Undang-Undang tersebut, setiap Warga Negara berhak memperoleh akses pelayanan publik yang setara."
      ],
      "answer": 1,
      "trick": "EYD V: Sungai Musi (nama diri geografi → kapital), batik Pekalongan (ciri khas asal daerah → batik kecil, Pekalongan kapital), jeruk bali (nama jenis → kecil semua)!",
      "trap": "Terkecoh mengira \"jeruk bali\" harus memakai \"Bali\" kapital atau \"para Bupati\" ditulis kapital.",
      "clue1": "Huruf kapital nama geografi vs nama jenis (jeruk bali, gula jawa = kecil; batik Pekalongan = batik kecil, Pekalongan kapital; Sungai Musi = kapital semua).",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "eyd-h10",
      "subtest": "TWK",
      "hint": "EYD V penulisan bilangan awal kalimat, rincian berurutan, dan format mata uang Rupiah (tanpa titik dan tanpa spasi).",
      "stemHtml": "<p class=\"font-medium\">Penulisan <strong>bilangan dan mata uang</strong> yang seluruhnya tepat sesuai EYD V adalah ....</p>",
      "options": [
        "15 auditor diterjunkan memeriksa proyek senilai Rp. 750.000.000,- di 3 kabupaten dan dua kota.",
        "Lima belas auditor diterjunkan memeriksa proyek senilai Rp750.000.000,00 di 3 kabupaten dan 2 kota.",
        "Sebanyak lima belas auditor memeriksa 3 kabupaten, 12 kecamatan, dan empat puluh desa pada tahun 2.026.",
        "Rapat anggaran dihadiri oleh 2 orang direktur, 5 orang kepala bagian, dan sepuluh orang staf keuangan.",
        "Realisasi belanja daerah meningkat sebesar lima belas % dengan pagu Rp 750.000.000,00."
      ],
      "answer": 1,
      "trick": "Awal kalimat wajib huruf (\"Lima belas\"), rincian sejenis konsisten angka (\"3 kabupaten dan 2 kota\"), dan format Rupiah tanpa titik & spasi (\"Rp750.000.000,00\").",
      "trap": "Terbiasa menulis \"Rp 750.000.000,00\" (memakai spasi) atau \"Rp. 750.000.000,-\".",
      "clue1": "EYD V penulisan bilangan awal kalimat, rincian berurutan, dan format mata uang Rupiah (tanpa titik dan tanpa spasi).",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "eyd-af11",
      "subtest": "TWK",
      "hint": "Gagasan Utama Paragraf Panjang: baca kalimat (1) dan kalimat terakhir, bedakan ide payung dengan rincian contoh!",
      "stemHtml": "<p class=\"font-medium\">Bacalah paragraf berikut dengan saksama!</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm leading-relaxed\">(1) Digitalisasi arsip pemerintahan daerah tidak sekadar memindahkan dokumen kertas ke format elektronik, melainkan mengubah tata kelola bukti akuntabilitas secara menyeluruh. (2) Melalui sistem temu balik berbasis indeks, auditor dapat menelusuri riwayat transaksi anggaran dalam hitungan menit. (3) Selain itu, jejak audit digital meminimalkan risiko manipulasi tanggal maupun hilangnya lampiran fisik. (4) Meski demikian, keberhasilan transformasi ini sangat ditentukan oleh disiplin penginputan data sejak unit layanan terbawah. (5) Tanpa standar penamaan berkas yang seragam, arsip elektronik justru berpotensi menumpuk menjadi gudang data yang sulit diverifikasi.</div><p class=\"font-medium\">Gagasan utama paragraf tersebut adalah ....</p>",
      "options": [
        "Digitalisasi arsip daerah mengubah tata kelola bukti akuntabilitas secara menyeluruh.",
        "Auditor dapat menelusuri riwayat transaksi anggaran lebih cepat berkat indeks digital.",
        "Jejak audit digital mencegah hilangnya lampiran fisik pada dokumen pemerintahan.",
        "Standar penamaan berkas yang seragam menjadi satu-satunya syarat digitalisasi arsip.",
        "Arsip elektronik berisiko menjadi gudang data yang sulit diverifikasi jika tidak teratur."
      ],
      "answer": 0,
      "trick": "Pola HOTS BKN: Kalimat (1) merupakan kalimat utama (deduktif) yang menaungi kalimat (2)–(3) (manfaat akuntabilitas) serta (4)–(5) (syarat keberhasilannya). Opsi lain hanya rincian kalimat penjelas.",
      "trap": "Terkecoh memilih kalimat terakhir (5) yang sebenarnya hanya konsekuensi penjelas dari kalimat (4).",
      "clue1": "Gagasan Utama Paragraf Panjang: baca kalimat (1) dan kalimat terakhir, bedakan ide payung dengan rincian contoh!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "eyd-af12",
      "subtest": "TWK",
      "hint": "Kata Bercetak Tebal Tidak Baku: hafalkan pasangan baku KBBI: standardisasi, aktivitas, analisis, praktik, risiko!",
      "stemHtml": "<p class=\"font-medium\">Perhatikan paragraf berikut!</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm leading-relaxed\">(1) Pemerintah pusat terus mempercepat <strong>standardisasi</strong> layanan perizinan berbasis daring. (2) Upaya tersebut menuntut <strong>analisis</strong> mendalam terhadap hambatan <strong>birokrasi</strong> di daerah terpencil. (3) Dalam <strong>praktek</strong> di lapangan, masih ditemukan ketimpangan <strong>infrastruktur</strong> jaringan antarwilayah.</div><p class=\"font-medium\">Kata bercetak tebal yang <strong>tidak baku</strong> menurut KBBI terdapat pada kata ....</p>",
      "options": [
        "praktek",
        "standardisasi",
        "analisis",
        "birokrasi",
        "infrastruktur"
      ],
      "answer": 0,
      "trick": "Pola HOTS BKN: Bentuk baku menurut KBBI adalah 'praktik' (bukan 'praktek'), sedangkan 'standardisasi' (pakai d, bukan standarisasi), 'analisis' (bukan analisa), 'birokrasi', dan 'infrastruktur' sudah baku!",
      "trap": "Mengira 'standardisasi' salah karena terbiasa membaca bentuk tidak baku 'standarisasi' di media.",
      "clue1": "Kata Bercetak Tebal Tidak Baku: hafalkan pasangan baku KBBI: standardisasi, aktivitas, analisis, praktik, risiko!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "eyd-af13",
      "subtest": "TWK",
      "hint": "Identifikasi Kalimat Efektif: buang kalimat yang punya preposisi di depan subjek, pleonasme ('agar supaya', 'para ... sekalian'), atau subjek hilang!",
      "stemHtml": "<p class=\"font-medium\">Manakah di antara kalimat berikut yang merupakan <strong>kalimat efektif</strong> sesuai kaidah Bahasa Indonesia?</p>",
      "options": [
        "Tim pemeriksa menyerahkan laporan hasil evaluasi kinerja anggaran kepada pimpinan daerah kemarin sore.",
        "Bagi seluruh peserta pelatihan wajib mengunggah formulir kehadiran sebelum pukul 17.00 WIB.",
        "Dalam rapat koordinasi tersebut membahas strategi percepatan penyerapan dana desa tahun anggaran 2027.",
        "Agar supaya distribusi bantuan tepat sasaran, petugas melakukan verifikasi data penerima secara berlapis.",
        "Peningkatan mutu layanan publik itu sangat penting sekali demi menumbuhkan kepercayaan masyarakat."
      ],
      "answer": 0,
      "trick": "Pola HOTS BKN: Cek struktur S-P-O-K! (B) salah karena 'Bagi' membuat kalimat tanpa Subjek; (C) salah karena 'Dalam... membahas' tanpa Subjek; (D) pleonasme 'Agar supaya'; (E) pleonasme 'sangat ... sekali'. Hanya (A) efektif sempurna!",
      "trap": "Merasa kalimat 'Dalam rapat tersebut membahas...' sudah wajar karena sering dipakai dalam bahasa lisan.",
      "clue1": "Identifikasi Kalimat Efektif: buang kalimat yang punya preposisi di depan subjek, pleonasme ('agar supaya', 'para ... sekalian'), atau subjek hilang!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "eyd-af14",
      "subtest": "TWK",
      "hint": "Kesimpulan Paragraf: simpulan harus merangkum esensi keseluruhan paragraf, tidak boleh terlalu sempit atau menambah klaim baru.",
      "stemHtml": "<p class=\"font-medium\">Bacalah paragraf berikut!</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm leading-relaxed\">Penggunaan kendaraan listrik di kawasan perkotaan dinilai mampu menekan emisi gas buang secara signifikan. Namun, peralihan secara massal masih terkendala oleh harga beli awal yang relatif tinggi dan sebaran stasiun pengisian daya yang belum merata di luar kota besar. Oleh karena itu, insentif pembelian saja belum cukup tanpa percepatan pembangunan infrastruktur pengisian daya secara bersamaan.</div><p class=\"font-medium\">Simpulan yang paling tepat untuk paragraf di atas adalah ....</p>",
      "options": [
        "Percepatan adopsi kendaraan listrik memerlukan kombinasi insentif harga dan pemerataan infrastruktur pengisian daya.",
        "Kendaraan listrik tidak akan pernah diminati masyarakat luar kota besar karena harganya terlalu mahal.",
        "Emisi gas buang di kawasan perkotaan hanya dapat diturunkan dengan melarang kendaraan berbahan bakar fosil.",
        "Pembangunan stasiun pengisian daya jauh lebih penting sehingga insentif pembelian sebaiknya dihentikan.",
        "Masyarakat perkotaan sudah siap beralih sepenuhnya ke kendaraan listrik dalam waktu dekat."
      ],
      "answer": 0,
      "trick": "Pola HOTS BKN: Perhatikan penanda simpulan 'Oleh karena itu...' di kalimat terakhir: kuncinya ada dua pilar yang harus berjalan bersamaan (insentif + infrastruktur). Eliminasi opsi ekstrem ('tidak akan pernah', 'hanya dapat', 'sebaiknya dihentikan').",
      "trap": "Memilih opsi yang hanya menyoroti salah satu sisi kendala atau menggunakan nada ekstrem.",
      "clue1": "Kesimpulan Paragraf: simpulan harus merangkum esensi keseluruhan paragraf, tidak boleh terlalu sempit atau menambah klaim baru.",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "eyd-af15",
      "subtest": "TWK",
      "hint": "Nomor Kalimat Utama: jangan tertipu kalimat terakhir jika kalimat terakhir hanya penutup/contoh, sementara kalimat (1) adalah pernyataan umum!",
      "stemHtml": "<p class=\"font-medium\">Bacalah paragraf berikut dengan teliti!</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm leading-relaxed\">(1) Ketahanan pangan nasional tidak hanya bertumpu pada luas lahan tanam, tetapi juga pada efisiensi rantai distribusi pascapanen. (2) Di sejumlah sentra produksi, petani kerap mengalami kerugian akibat keterlambatan pengangkutan hasil panen ke pasar utama. (3) Kondisi jalan penghubung yang terbatas serta minimnya fasilitas pendingin mempercepat penurunan mutu komoditas hortikultura. (4) Akibatnya, harga di tingkat petani jatuh sementara harga di tingkat konsumen perkotaan justru melambung. (5) Perbaikan logistik pertanian di wilayah sentra produksi pun menjadi agenda mendesak pemerintah daerah.</div><p class=\"font-medium\">Kalimat utama paragraf tersebut terdapat pada kalimat nomor ....</p>",
      "options": [
        "(1)",
        "(2)",
        "(3)",
        "(4)",
        "(5)"
      ],
      "answer": 0,
      "trick": "Pola HOTS BKN: Kalimat (1) bersifat umum dan menjadi topik seluruh paragraf (ketahanan pangan = lahan + distribusi pascapanen). Kalimat (2)–(4) merinci masalah distribusi, dan (5) hanyalah implikasi spesifik bagi pemda (tidak merangkum keseluruhan konsep luas lahan + distribusi di kalimat 1).",
      "trap": "Langsung memilih kalimat terakhir (5) karena melihat kata 'menjadi agenda mendesak' tanpa mengecek apakah kalimat (1) lebih luas dan menaungi seluruh isi.",
      "clue1": "Nomor Kalimat Utama: jangan tertipu kalimat terakhir jika kalimat terakhir hanya penutup/contoh, sementara kalimat (1) adalah pernyataan umum!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "eyd-af16",
      "subtest": "TWK",
      "hint": "Uji peluluhan K-P-T-S: kata dasar 1 suku kata (bom, cat) atau diawali gugus konsonan (kr-, pr-, tr-, st-) TIDAK luluh saat mendapat meN-!",
      "stemHtml": "<p class=\"font-medium\">Manakah kelompok kata berimbuhan <strong>meN-</strong> berikut yang <strong>seluruhnya baku</strong> sesuai kaidah peluluhan bunyi K-P-T-S?</p>",
      "options": [
        "mengkritik, memproduksi, memengaruhi, menyukseskan",
        "mengkonsumsi, mempesona, mengkritik, menerjemahkan",
        "mempengaruhi, menyukseskan, mentransfer, memproses",
        "mengkritik, mempopulerkan, mensukseskan, memproduksi",
        "mengkaji, memedulikan, memrogram, mengritik"
      ],
      "answer": 0,
      "trick": "Aturan K-P-T-S: 'kritik' (kr-) → mengkritik (tidak luluh); 'produksi' (pr-) → memproduksi (tidak luluh); 'pengaruh' (p + vokal) → memengaruhi (LULUH!); 'sukses' (s + vokal) → menyukseskan (LULUH!). Hanya opsi A yang 4/4 benar!",
      "trap": "Mengira 'mempengaruhi' atau 'mensukseskan' baku, padahal p/s diikuti vokal wajib luluh menjadi memengaruhi & menyukseskan.",
      "clue1": "Uji peluluhan K-P-T-S: kata dasar 1 suku kata (bom, cat) atau diawali gugus konsonan (kr-, pr-, tr-, st-) TIDAK luluh saat mendapat meN-!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "eyd-af17",
      "subtest": "TWK",
      "hint": "Cek aturan EYD V tentang bentuk terikat (pasca-, non-, antar-, semi-, sub-): ditulis SERANGKAI kecuali bertemu kata berkapital (pakai tanda hubung)!",
      "stemHtml": "<p class=\"font-medium\">Penulisan bentuk terikat dan gabungan kata yang <strong>seluruhnya tepat</strong> menurut EYD Edisi V adalah ....</p>",
      "options": [
        "pascasarjana, nonformal, antarkota, bertanggung jawab, pertanggungjawaban",
        "pasca sarjana, non-formal, antar kota, bertanggungjawab, pertanggung jawaban",
        "pascasarjana, non-formal, antarkota, bertanggung jawab, pertanggung jawaban",
        "pasca-sarjana, nonformal, antar-kota, bertanggungjawab, pertanggungjawaban",
        "pascasarjana, nonformal, antar kota, bertanggung jawab, pertanggungjawaban"
      ],
      "answer": 0,
      "trick": "EYD V: Bentuk terikat (pasca-, non-, antar-) ditulis serangkai dengan kata dasar nonkapital (pascasarjana, nonformal, antarkota). Gabungan kata 'tanggung jawab' hanya serangkai jika mendapat awalan SEKALIGUS akhiran ('pertanggungjawaban'), sedangkan 'bertanggung jawab' tetap dipisah!",
      "trap": "Menulis 'bertanggungjawab' serangkai atau memberi tanda hubung pada 'non-formal' yang bukan huruf kapital.",
      "clue1": "Cek aturan EYD V tentang bentuk terikat (pasca-, non-, antar-, semi-, sub-): ditulis SERANGKAI kecuali bertemu kata berkapital (pakai tanda hubung)!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "eyd-af18",
      "subtest": "TWK",
      "hint": "Cari kalimat inti (Subjek Inti + Predikat Inti + Objek Inti) dengan membuang seluruh keterangan tempat, waktu, dan perluasan 'yang...'!",
      "stemHtml": "<p class=\"font-medium\">Perhatikan kalimat panjang berikut:<br><em>\"Laporan keuangan pemerintah daerah yang telah diaudit oleh tim pemeriksa independen selama tiga bulan berturut-turut menunjukkan peningkatan transparansi belanja publik secara konsisten.\"</em><br>Inti kalimat tersebut adalah ....</p>",
      "options": [
        "Laporan keuangan menunjukkan peningkatan transparansi.",
        "Tim pemeriksa independen mengaudit laporan keuangan pemerintah daerah.",
        "Laporan keuangan pemerintah daerah telah diaudit selama tiga bulan.",
        "Peningkatan transparansi belanja publik terjadi secara konsisten.",
        "Pemerintah daerah menunjukkan peningkatan belanja publik."
      ],
      "answer": 0,
      "trick": "Buang perluasan 'yang telah diaudit ... berturut-turut' dan keterangan 'secara konsisten'. Tersisa Subjek inti = 'Laporan keuangan', Predikat inti = 'menunjukkan', Objek inti = 'peningkatan transparansi'.",
      "trap": "Mengambil anak kalimat 'tim pemeriksa independen mengaudit...' sebagai inti kalimat.",
      "clue1": "Cari kalimat inti (Subjek Inti + Predikat Inti + Objek Inti) dengan membuang seluruh keterangan tempat, waktu, dan perluasan 'yang...'!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "eyd-af19",
      "subtest": "TWK",
      "hint": "Cek penggunaan tanda koma EYD V: koma WAJIB sebelum 'tetapi, melainkan, sedangkan', dan TIDAK dipakai sebelum 'bahwa, karena, agar' pada induk-anak kalimat normal.",
      "stemHtml": "<p class=\"font-medium\">Kalimat manakah yang menggunakan <strong>tanda baca koma</strong> secara tepat sesuai EYD Edisi V?</p>",
      "options": [
        "Anggaran riset tahun ini meningkat tajam, sedangkan alokasi perjalanan dinas dipangkas sebesar 20 persen.",
        "Kepala dinas menegaskan, bahwa seluruh layanan pengaduan warga harus dituntaskan dalam tiga hari kerja.",
        "Petugas lapangan tidak datang terlambat karena macet, melainkan, karena adanya pengalihan rute resmi.",
        "Meskipun cuaca kurang bersahabat tim survei tetap melanjutkan pendataan di wilayah pesisir.",
        "Buku pedoman itu tidak hanya dibaca oleh staf baru, tetapi juga oleh pejabat struktural yang bertugas di daerah,"
      ],
      "answer": 0,
      "trick": "EYD V: Koma wajib mendahului kata penghubung intrakalimat 'sedangkan, melainkan, tetapi' → (A) tepat! (B) salah koma sebelum 'bahwa'; (C) salah koma setelah 'melainkan'; (D) lupa koma setelah anak kalimat di awal; (E) salah tanda koma di akhir kalimat.",
      "trap": "Mengira 'menegaskan, bahwa...' benar karena sering terdengar jeda saat diucapkan.",
      "clue1": "Cek penggunaan tanda koma EYD V: koma WAJIB sebelum 'tetapi, melainkan, sedangkan', dan TIDAK dipakai sebelum 'bahwa, karena, agar' pada induk-anak kalimat normal.",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "eyd-af20",
      "subtest": "TWK",
      "hint": "Cari kalimat sumbang (tidak padu) yang melenceng dari pokok pembicaraan utama paragraf!",
      "stemHtml": "<p class=\"font-medium\">Perhatikan paragraf berikut!</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm leading-relaxed\">(1) Pengelolaan sampah berbasis sumber di tingkat rumah tangga terbukti mengurangi beban tempat pemrosesan akhir hingga 35 persen. (2) Pemilahan sampah organik dan anorganik sejak dari dapur memudahkan pengolahan kompos maupun daur ulang plastik bernilai ekonomi. (3) Selain itu, bank sampah di tingkat rukun warga mampu meningkatkan partisipasi masyarakat melalui insentif tabungan. (4) Tarif retribusi parkir kendaraan niaga di pasar tradisional juga direncanakan naik pada kuartal mendatang. (5) Dengan sinergi rumah tangga dan bank sampah, kota dapat menekan biaya angkut sampah secara berkelanjutan.</div><p class=\"font-medium\">Kalimat yang <strong>tidak padu</strong> dalam paragraf tersebut adalah kalimat nomor ....</p>",
      "options": [
        "(4)",
        "(2)",
        "(3)",
        "(5)",
        "(1)"
      ],
      "answer": 0,
      "trick": "Kalimat (1), (2), (3), dan (5) fokus membahas pengelolaan sampah rumah tangga & bank sampah. Kalimat (4) tiba-tiba membahas tarif retribusi parkir kendaraan niaga di pasar tradisional → jelas tidak padu!",
      "trap": "Membaca terlalu cepat tanpa memverifikasi keterkaitan topik tiap nomor kalimat.",
      "clue1": "Cari kalimat sumbang (tidak padu) yang melenceng dari pokok pembicaraan utama paragraf!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "eyd-h21",
      "subtest": "TWK",
      "hint": "Uji penulisan unsur serapan baku KBBI: fokus pada akhiran -itas (bukan -ifitas), gugus konsonan, dan vokal serapan!",
      "stemHtml": "<p class=\"font-medium\">Kelompok kata serapan yang <strong>seluruhnya ditulis baku</strong> sesuai KBBI dan EYD Edisi V adalah ....</p>",
      "options": [
        "efektivitas, objektivitas, hierarki, karier, sistem",
        "efektifitas, obyektivitas, hirarki, karir, sistim",
        "efektivitas, objektivitas, hirarki, karier, sistem",
        "efektifitas, objektivitas, hierarki, karier, sistem",
        "efektivitas, obyektivitas, hierarki, karir, sistem"
      ],
      "answer": 0,
      "trick": "Hafalan wajib KBBI: efektivitas (v, bukan f), objektivitas (j & v, bukan y/f), hierarki (ie, bukan i), karier (ie, bukan i), sistem (e, bukan i). Hanya opsi A yang 5/5 baku!",
      "trap": "Terkecoh 'hirarki' atau 'karir' yang sangat sering muncul di dokumen tidak resmi.",
      "clue1": "Uji penulisan unsur serapan baku KBBI: fokus pada akhiran -itas (bukan -ifitas), gugus konsonan, dan vokal serapan!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "eyd-h22",
      "subtest": "TWK",
      "hint": "Identifikasi hubungan antarparagraf: cek apakah Paragraf 2 memberikan solusi, pertentangan, rincian sebab, atau contoh dari Paragraf 1!",
      "stemHtml": "<p class=\"font-medium\">Bacalah dua paragraf singkat berikut!</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm leading-relaxed space-y-2\"><p><strong>Paragraf 1:</strong> Rasio pajak terhadap PDB di sejumlah negara berkembang kerap stagnan akibat dominasi sektor informal yang belum tercatat dalam sistem administrasi fiskal.</p><p><strong>Paragraf 2:</strong> Untuk mengatasi kebuntuan tersebut, integrasi nomor induk kependudukan dengan basis data perpajakan serta penyederhanaan tarif bagi usaha mikro mulai diterapkan secara bertahap.</p></div><p class=\"font-medium\">Hubungan isi antara Paragraf 2 terhadap Paragraf 1 adalah ....</p>",
      "options": [
        "Paragraf 2 memaparkan upaya penyelesaian atas permasalahan yang dikemukakan pada Paragraf 1.",
        "Paragraf 2 membantah seluruh penyebab stagnasi rasio pajak pada Paragraf 1.",
        "Paragraf 2 menjelaskan dampak lanjutan jika sektor informal terus dibiarkan.",
        "Paragraf 2 membandingkan sistem perpajakan negara maju dengan negara berkembang.",
        "Paragraf 2 mengulang gagasan Paragraf 1 menggunakan istilah ekonomi yang berbeda."
      ],
      "answer": 0,
      "trick": "Frasa penghubung 'Untuk mengatasi kebuntuan tersebut...' secara eksplisit menandai Paragraf 2 sebagai solusi/upaya penyelesaian atas masalah di Paragraf 1.",
      "trap": "Tidak memperhatikan konjungsi antarparagraf sehingga tertukar antara solusi dan dampak.",
      "clue1": "Identifikasi hubungan antarparagraf: cek apakah Paragraf 2 memberikan solusi, pertentangan, rincian sebab, atau contoh dari Paragraf 1!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "eyd-h23",
      "subtest": "TWK",
      "hint": "Kenali kalimat ambigu (bermakna ganda): cek frasa bertingkat yang tidak jelas menerangkan kata benda pertama atau kedua!",
      "stemHtml": "<p class=\"font-medium\">Kalimat <em>\"Kepala kantor baru menyerahkan berkas evaluasi kepada staf pengadaan\"</em> tergolong tidak efektif karena menimbulkan ketaksaan (ambiguitas). Perbaikan kalimat paling tepat jika yang dimaksud adalah <strong>pejabat kepala kantor yang baru dilantik</strong> adalah ....</p>",
      "options": [
        "Kepala kantor yang baru menyerahkan berkas evaluasi kepada staf pengadaan.",
        "Kepala kantor baru saja menyerahkan berkas evaluasi kepada staf pengadaan.",
        "Baru kepala kantor yang menyerahkan berkas evaluasi kepada staf pengadaan.",
        "Kepala kantor menyerahkan berkas evaluasi baru kepada staf pengadaan.",
        "Kepala kantor menyerahkan berkas evaluasi kepada staf pengadaan yang baru."
      ],
      "answer": 0,
      "trick": "Kata 'baru' di antara S dan P bisa bermakna 'baru saja' (keterangan waktu) atau 'pejabat baru' (atribut subjek). Penambahan 'yang' ('Kepala kantor yang baru') mengunci makna sebagai pejabat yang baru dilantik!",
      "trap": "Memilih opsi B ('baru saja') yang justru mengubah makna menjadi keterangan waktu penyerahan.",
      "clue1": "Kenali kalimat ambigu (bermakna ganda): cek frasa bertingkat yang tidak jelas menerangkan kata benda pertama atau kedua!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "eyd-h24",
      "subtest": "TWK",
      "hint": "Cek EYD V huruf kapital untuk nama geografi: nama jenis (teluk, selat, pulau, sungai) dikapitalisasi HANYA jika diikuti nama diri geografisnya, dan TIDAK jika menjadi nama jenis produk/khas (gula jawa, batik pekalongan)!",
      "stemHtml": "<p class=\"font-medium\">Penggunaan huruf kapital yang <strong>tepat seluruhnya</strong> sesuai EYD Edisi V terdapat pada kalimat ....</p>",
      "options": [
        "Tim survei menyeberangi Selat Sunda sambil membawa oleh-oleh gula jawa untuk rekan di Lampung.",
        "Tim survei menyeberangi selat Sunda sambil membawa oleh-oleh Gula Jawa untuk rekan di Lampung.",
        "Tim survei menyeberangi Selat Sunda sambil membawa oleh-oleh Gula Jawa untuk rekan di Lampung.",
        "Tim survei menyeberangi selat sunda sambil membawa oleh-oleh gula Jawa untuk rekan di Lampung.",
        "Tim survei menyeberangi Selat sunda sambil membawa oleh-oleh gula jawa untuk rekan di lampung."
      ],
      "answer": 0,
      "trick": "EYD V: 'Selat Sunda' = nama diri geografi → kapital keduanya. 'gula jawa' = nama jenis produk (bukan asal geografi spesifik) → huruf kecil semua! 'Lampung' = nama provinsi → kapital.",
      "trap": "Menulis 'Gula Jawa' atau 'gula Jawa' dengan huruf kapital padahal EYD V menetapkan nama jenis makanan/produk pakai huruf kecil.",
      "clue1": "Cek EYD V huruf kapital untuk nama geografi: nama jenis (teluk, selat, pulau, sungai) dikapitalisasi HANYA jika diikuti nama diri geografisnya, dan TIDAK jika menjadi nama jenis produk/khas (gula jawa, batik pekalongan)!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "eyd-h25",
      "subtest": "TWK",
      "hint": "Uji paralelisme (kesejajaran bentuk kata) dalam perincian kalimat efektif: jika rincian pertama pakai imbuhan peN-an, rincian berikutnya juga harus peN-an!",
      "stemHtml": "<p class=\"font-medium\">Manakah kalimat berikut yang memenuhi syarat <strong>kesejajaran bentuk (paralelisme)</strong> dalam kalimat efektif?</p>",
      "options": [
        "Tahapan pemeriksaan meliputi perencanaan audit, pengumpulan bukti lapangan, dan penyusunan laporan hasil.",
        "Tahapan pemeriksaan meliputi merencanakan audit, pengumpulan bukti lapangan, dan disusunnya laporan hasil.",
        "Tahapan pemeriksaan meliputi perencanaan audit, mengumpulkan bukti lapangan, serta pelaporan hasil.",
        "Tahapan pemeriksaan meliputi direncanakannya audit, pengumpulan bukti, dan menyusun laporan hasil.",
        "Tahapan pemeriksaan meliputi perencana audit, pengumpulan bukti lapangan, dan penyusunan laporan hasil."
      ],
      "answer": 0,
      "trick": "Kesejajaran nomina proses (peN-an): perencanaan — pengumpulan — penyusunan! Opsi E menjebak dengan kata 'perencana' (pelaku, bukan proses); opsi B–D mencampur verba aktif/pasif dengan nomina.",
      "trap": "Melewatkan perbedaan 2 huruf antara 'perencana' (orang) vs 'perencanaan' (proses) pada opsi E.",
      "clue1": "Uji paralelisme (kesejajaran bentuk kata) dalam perincian kalimat efektif: jika rincian pertama pakai imbuhan peN-an, rincian berikutnya juga harus peN-an!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    }
  ],
  "twk-konsensus": [
    {
      "id": "kon-v2-01",
      "subtest": "TWK",
      "clue1": "Pola Al Faiz TO #1 No. 17 (Kesetaraan Bhinneka Tunggal Ika): bedakan kesetaraan berbasis merit/kriteria adil vs kuota bergantian vs dominasi mayoritas!",
      "clue2": "Nilai kesetaraan berarti setiap warga punya peluang dan standar penilaian yang SAMA tanpa diskriminasi asal daerah.",
      "hint": "Jangan memilih opsi yang mengistimewakan kelompok terbesar maupun memaksa giliran tanpa melihat kompetensi.",
      "stemHtml": "<p class=\"font-medium\">Sebuah instansi akan memilih ketua panitia program nasional dari pegawai yang berasal dari beragam daerah dan latar belakang. Muncul usulan agar kandidat dari unit dengan jumlah pegawai terbanyak diprioritaskan agar koordinasi lebih mudah. <strong>Keputusan yang paling mencerminkan nilai kesetaraan dalam Bhinneka Tunggal Ika adalah...</strong></p>",
      "options": [
        "Menetapkan ketua panitia berdasarkan kompetensi, rekam jejak, dan kriteria objektif yang disepakati tanpa membedakan asal daerah atau besar kecilnya unit.",
        "Menetapkan sistem giliran asal daerah setiap tahun agar seluruh perwakilan daerah pasti pernah menjabat.",
        "Mengutamakan kandidat dari unit terbanyak sambil tetap memberi posisi wakil kepada perwakilan daerah lain.",
        "Memprioritaskan kandidat dari daerah yang paling jarang terwakili meskipun belum memenuhi syarat teknis utama.",
        "Memilih beberapa kandidat dari latar belakang berbeda lalu menentukan pemenang semata berdasarkan suara terbanyak unit asal."
      ],
      "answer": 0,
      "trick": "Persis pola Al Faiz TO #1 No. 17! Kesetaraan dalam Bhinneka Tunggal Ika berarti perlakuan adil dan setara berdasarkan kriteria/kemampuan objektif tanpa diskriminasi maupun privilese asal daerah/jumlah massa (opsi A). Opsi B–E masih menyandarkan keputusan pada identitas/jumlah kelompok.",
      "trap": "Terkecoh opsi B (giliran tiap daerah) atau D (afirmasi tanpa syarat) yang tampak ramah keberagaman namun mengabaikan kesetaraan merit."
    },
    {
      "id": "kon-v2-02",
      "subtest": "TWK",
      "clue1": "Pola Al Faiz TO #2 No. 13 (Kombinasi 5 Sikap 1–5): saring 3 sikap yang KHUSUS mencerminkan Nasionalisme dalam menjaga persatuan & kesatuan!",
      "clue2": "Bedakan: inovasi teknologi (profesionalisme/daya saing) & produk dalam negeri (ekonomi cinta tanah air) vs kerukunan, menghargai keberagaman, & musyawarah persatuan.",
      "hint": "Cocokkan tiap pernyataan dengan indikator verbatim Nasionalisme di KepmenPANRB 674/2026!",
      "stemHtml": "<p class=\"font-medium\">Perhatikan beberapa sikap warga negara berikut:<br>1) Menjaga kerukunan antartetangga meskipun berbeda agama, suku, dan bahasa daerah.<br>2) Menggunakan aplikasi produktivitas terbaru untuk mempercepat pekerjaan pribadi di kantor.<br>3) Menolak penyebaran ujaran kebencian bermuatan SARA di media sosial demi keutuhan bangsa.<br>4) Mengutamakan musyawarah bersama untuk meredam konflik kepentingan antarwarga desa.<br>5) Mengikuti kursus bahasa asing agar mudah diterima bekerja di perusahaan multinasional.<br><strong>Sikap yang paling mencerminkan nasionalisme dalam menjaga persatuan dan kesatuan bangsa ditunjukkan oleh nomor...</strong></p>",
      "options": [
        "1, 3, dan 4",
        "1, 2, dan 3",
        "2, 3, dan 5",
        "1, 4, dan 5",
        "2, 4, dan 5"
      ],
      "answer": 0,
      "trick": "Nomor (1) kerukunan lintas SARA, (3) menolak ujaran kebencian demi keutuhan bangsa, dan (4) musyawarah menjaga harmoni kolektif secara langsung memperkuat persatuan nasional. Nomor (2) dan (5) berorientasi efisiensi/karier pribadi.",
      "trap": "Memasukkan nomor (2) karena terdengar positif bagi kinerja, padahal fokus soal adalah persatuan dan kesatuan bangsa."
    },
    {
      "id": "kon-v2-03",
      "subtest": "TWK",
      "clue1": "Pola Al Faiz TO #1 No. 20 (Analisis Makna Sejarah Ketatanegaraan): jangan sekadar hafal tanggal, pahami ARTI PENTING konstitusionalnya!",
      "clue2": "Fokus pada peristiwa Dekrit Presiden 5 Juli 1959 atau Sidang PPKI 18 Agustus 1945 — apa dampak langsungnya terhadap bentuk dan dasar hukum negara?",
      "hint": "Hubungkan keputusan sejarah dengan stabilitas sistem ketatanegaraan Indonesia.",
      "stemHtml": "<p class=\"font-medium\">Pada 17 Agustus 1950, Indonesia kembali dari bentuk Republik Indonesia Serikat (RIS) menjadi Negara Kesatuan Republik Indonesia (NKRI) melalui mosi integral Mohammad Natsir dan kesepakatan negara-negara bagian. <strong>Arti penting keputusan sejarah tersebut bagi ketatanegaraan Indonesia adalah...</strong></p>",
      "options": [
        "Mengembalikan keutuhan kedaulatan bangsa dalam satu negara kesatuan sesuai cita-cita Proklamasi 1945.",
        "Menghapus seluruh kewenangan pemerintahan daerah agar seluruh kebijakan terpusat di ibu kota.",
        "Membubarkan seluruh partai politik agar parlemen bekerja tanpa perbedaan pandangan.",
        "Mengganti dasar negara Pancasila menjadi sistem parlementer murni bergaya Eropa.",
        "Menolak kerja sama ekonomi internasional dengan negara-negara bekas penjajah."
      ],
      "answer": 0,
      "trick": "Mosi Integral Natsir (1950) secara damai dan konstitusional menyatukan kembali negara-negara bagian bentukan Belanda (RIS) menjadi NKRI yang utuh sesuai amanat Proklamasi 1945 (opsi A). Opsi B keliru karena NKRI tetap mengenal otonomi daerah.",
      "trap": "Mengira kembali ke NKRI berarti menghapus seluruh otonomi daerah (opsi B)."
    },
    {
      "id": "kon-v2-04",
      "subtest": "TWK",
      "clue1": "Pola Al Faiz TO #2 No. 1 (Adu Sila 2+3 vs Sila 4): baca dengan teliti nilai apa yang diminta soal!",
      "clue2": "Sila 2 = kemanusiaan/empati/martabat; Sila 3 = persatuan/solidaritas lintas golongan; Sila 4 = musyawarah/mufakat/demokrasi.",
      "hint": "Jangan tertukar antara gotong royong kemanusiaan (Sila 2 & 3) dengan rapat musyawarah (Sila 4)!",
      "stemHtml": "<p class=\"font-medium\">Ketika banjir bandang melanda sebuah kabupaten, relawan dari berbagai suku dan agama langsung menggalang logistik bersama, mendirikan dapur umum, dan memprioritaskan evakuasi lansia serta anak-anak tanpa membedakan asal kelompok. <strong>Tindakan tersebut paling kuat mencerminkan perpaduan nilai Pancasila sila...</strong></p>",
      "options": [
        "Kemanusiaan yang Adil dan Beradab serta Persatuan Indonesia (Sila 2 dan Sila 3)",
        "Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan serta Keadilan Sosial (Sila 4 dan Sila 5)",
        "Ketuhanan Yang Maha Esa serta Kerakyatan dalam Permusyawaratan (Sila 1 dan Sila 4)",
        "Persatuan Indonesia serta Kerakyatan dalam Permusyawaratan (Sila 3 dan Sila 4)",
        "Ketuhanan Yang Maha Esa semata (Sila 1)"
      ],
      "answer": 0,
      "trick": "Prioritas evakuasi lansia/anak & dapur umum = empati kemanusiaan (Sila 2). Kolaborasi lintas suku & agama tanpa sekat = solidaritas kebangsaan (Sila 3). Tidak ada proses rapat/voting/musyawarah sehingga BUKAN Sila 4!",
      "trap": "Memilih Sila 4 karena melihat kata \"bersama\", padahal kolaborasi kemanusiaan lintas kelompok adalah Sila 2 + Sila 3."
    },
    {
      "id": "kon-v2-05",
      "subtest": "TWK",
      "clue1": "Pola Al Faiz TO #1 No. 23 (Integritas Mutlak vs Kompromi): pengembalian uang/permintaan maaf TIDAK menghapus pelanggaran disiplin!",
      "clue2": "Integritas (674/2026) = keselarasan pikiran, perkataan, sikap, dan tindakan berdasarkan kejujuran, konsistensi aturan, & keteguhan moral.",
      "hint": "Tolak segala bentuk penyelesaian \"damai di bawah meja\" untuk pelanggaran kecurangan/manipulasi.",
      "stemHtml": "<p class=\"font-medium\">Seorang bendahara kegiatan ketahuan memalsukan kuitansi perjalanan dinas senilai Rp8 juta. Setelah diketahui atasan, ia langsung mengembalikan seluruh uang tersebut dan memohon agar kasusnya ditutup demi menjaga nama baik instansi. <strong>Sikap pimpinan yang paling mencerminkan nilai integritas adalah...</strong></p>",
      "options": [
        "Menerima pengembalian uang negara tersebut dan tetap memproses pelanggaran disiplin sesuai ketentuan hukum yang berlaku.",
        "Menutup kasus secara internal karena kerugian negara telah dikembalikan penuh sebelum pemeriksaan auditor.",
        "Memindahkan pegawai tersebut ke bagian lain tanpa catatan sanksi agar reputasi instansi tetap bersih.",
        "Memberi teguran lisan secara pribadi dengan syarat pegawai tersebut tidak mengulanginya lagi.",
        "Menunda pemeriksaan hingga akhir tahun anggaran sambil melihat apakah kinerjanya membaik."
      ],
      "answer": 0,
      "trick": "Prinsip emas Integritas (seperti TO #1 No. 23 & UU Tipikor Pasal 4): pengembalian kerugian negara tidak menghapus sifat melawan hukum / pelanggaran integritas! Pimpinan wajib memprosesnya sesuai prosedur disiplin secara konsisten (opsi A).",
      "trap": "Memilih opsi B atau C karena alasan \"menjaga nama baik instansi\", padahal menutupi kecurangan justru merusak integritas lembaga."
    },
    {
      "id": "kon-v2-06",
      "subtest": "TWK",
      "clue1": "Bedakan BELA NEGARA vs NASIONALISME vs INTEGRITAS pada kasus ancaman non-militer (674/2026)!",
      "clue2": "Bela negara berfokus pada kesiapan menghadapi ANCAMAN terhadap kedaulatan, keutuhan wilayah, atau keselamatan bangsa sesuai profesi.",
      "hint": "Kewaspadaan terhadap serangan siber/kebocoran data strategis negara = Bela Negara sesuai profesi!",
      "stemHtml": "<p class=\"font-medium\">Sebagai pranata komputer di instansi pemerintah, Anda menemukan celah keamanan pada server layanan publik yang berpotensi dimanfaatkan peretas asing untuk melumpuhkan sistem dan mencuri data kependudukan. Anda segera melaporkan temuan tersebut ke tim tanggap insiden siber nasional (CSIRT) dan membantu menambal celah hingga tuntas di luar jam kerja. <strong>Tindakan Anda paling tepat mencerminkan pengamalan nilai...</strong></p>",
      "options": [
        "Bela negara melalui kemampuan awal menghadapi ancaman non-militer sesuai profesi dan aturan.",
        "Nasionalisme sempit untuk membanggakan keahlian teknologi dalam negeri.",
        "Keadilan sosial dalam pemerataan akses internet bagi seluruh warga.",
        "Kebebasan berpendapat sesuai jaminan hak asasi manusia.",
        "Otonomi daerah dalam pengelolaan anggaran infrastruktur digital."
      ],
      "answer": 0,
      "trick": "Sesuai KepmenPANRB 674/2026, Bela Negara mencakup kemampuan awal bela negara sesuai peran, tanggung jawab, dan aturan guna menjaga kedaulatan & keselamatan bangsa — termasuk menghadapi ancaman non-militer seperti serangan siber!",
      "trap": "Mengira Bela Negara hanya identik dengan angkat senjata/militer, sehingga ragu memilih opsi A."
    },
    {
      "id": "kon-v2-07",
      "subtest": "TWK",
      "clue1": "Analisis Pasal UUD 1945 (bukan hafalan mentah): bedakan wewenang Mahkamah Konstitusi (Pasal 24C) vs Mahkamah Agung (Pasal 24A)!",
      "clue2": "UU terhadap UUD → MK! Peraturan di bawah UU (PP, Perpres, Perda) terhadap UU → MA!",
      "hint": "Ingat patokan cepat: \"UU vs UUD = MK\", \"Di bawah UU vs UU = MA\".",
      "stemHtml": "<p class=\"font-medium\">Sejumlah pelaku usaha menilai sebuah <strong>Peraturan Pemerintah (PP)</strong> bertentangan dengan Undang-Undang di atasnya dan ingin mengajukan uji materiil (<em>judicial review</em>). <strong>Berdasarkan UUD NRI Tahun 1945, lembaga yang berwenang memutus permohonan tersebut adalah...</strong></p>",
      "options": [
        "Mahkamah Agung berdasarkan Pasal 24A UUD NRI Tahun 1945.",
        "Mahkamah Konstitusi berdasarkan Pasal 24C UUD NRI Tahun 1945.",
        "Dewan Perwakilan Rakyat bersama Presiden melalui sidang paripurna.",
        "Komisi Yudisial sebagai pengawas perilaku dan kewenangan hakim.",
        "Majelis Permusyawaratan Rakyat sebagai lembaga pengubah konstitusi."
      ],
      "answer": 0,
      "trick": "Jebakan paling sering di TWK! Peraturan di bawah UU (PP, Perpres, Perda) diuji terhadap UU oleh MAHKAMAH AGUNG (Pasal 24A ayat 1). Mahkamah Konstitusi (Pasal 24C) HANYA menguji Undang-Undang terhadap UUD 1945!",
      "trap": "Melihat istilah \"judicial review / uji materiil\" lalu langsung refleks memilih Mahkamah Konstitusi."
    },
    {
      "id": "kon-v2-08",
      "subtest": "TWK",
      "clue1": "Kombinasi 5 Pernyataan (ala TO #2 No. 13): pilih 3 tindakan yang mencerminkan BELA NEGARA di bidang ekonomi & sosial!",
      "clue2": "Saring pernyataan yang berdampak pada ketahanan/kedaulatan bangsa, bukan sekadar tren gaya hidup.",
      "hint": "Cek hubungan tiap tindakan dengan kemandirian ekonomi, ketaatan hukum, dan ketahanan informasi bangsa.",
      "stemHtml": "<p class=\"font-medium\">Perhatikan tindakan warga negara berikut:<br>1) Melaporkan praktik penyelundupan barang ilegal di wilayah perbatasan kepada aparat berwenang.<br>2) Memverifikasi kebenaran berita krisis pangan sebelum membagikannya agar tidak memicu kepanikan massal.<br>3) Membeli barang impor bermerek agar penampilan terlihat lebih profesional di forum bisnis.<br>4) Taat membayar pajak tepat waktu sebagai wujud kontribusi pembiayaan pembangunan dan pertahanan negara.<br>5) Mengabaikan imbauan evakuasi bencana karena yakin lingkungan rumah sudah aman.<br><strong>Tindakan yang mencerminkan implementasi bela negara ditunjukkan oleh nomor...</strong></p>",
      "options": [
        "1, 2, dan 4",
        "1, 3, dan 4",
        "2, 3, dan 5",
        "1, 2, dan 5",
        "2, 4, dan 5"
      ],
      "answer": 0,
      "trick": "(1) menjaga kedaulatan ekonomi perbatasan, (2) menangkal ancaman disinformasi/hoaks terhadap stabilitas nasional, dan (4) kerelaan berkorban/kontribusi melalui pajak untuk ketahanan negara — ketiganya wujud nyata Bela Negara non-militer!",
      "trap": "Menganggap membayar pajak (4) hanya urusan ekonomi biasa bukan bagian dari bela negara."
    },
    {
      "id": "kon-v2-09",
      "subtest": "TWK",
      "clue1": "Analisis Batas HAM dalam UUD 1945 (Pasal 28E vs Pasal 28J ayat 2)!",
      "clue2": "Kebebasan berpendapat dijamin Pasal 28E, tetapi WAJIB menghormati hak orang lain dan tunduk pada pembatasan undang-undang (Pasal 28J).",
      "hint": "Di Indonesia tidak ada kebebasan yang mutlak tanpa batas hak orang lain dan ketertiban umum.",
      "stemHtml": "<p class=\"font-medium\">Sekelompok warga menggelar unjuk rasa menyampaikan kritik terhadap kebijakan pemerintah, tetapi menutup total akses masuk instalasi gawat darurat rumah sakit umum sehingga ambulans tidak dapat melintas. Ketika aparat meminta membuka jalur ambulans, mereka menolak dengan alasan kebebasan berpendapat dijamin konstitusi. <strong>Berdasarkan UUD NRI Tahun 1945, penilaian yang paling tepat adalah...</strong></p>",
      "options": [
        "Kebebasan berpendapat tetap dijamin, tetapi pelaksanaannya wajib menghormati hak hidup orang lain dan tunduk pada pembatasan undang-undang sesuai Pasal 28J.",
        "Unjuk rasa harus dibubarkan total karena konstitusi melarang kritik terhadap kebijakan pemerintah di ruang publik.",
        "Penutupan akses rumah sakit dapat dibenarkan sementara karena kebebasan berpendapat bersifat mutlak tanpa batas.",
        "Hak berpendapat hanya berlaku di dalam forum resmi lembaga legislatif, bukan di ruang terbuka.",
        "Pasien rumah sakit harus dialihkan ke fasilitas lain hingga penyampaian pendapat selesai."
      ],
      "answer": 0,
      "trick": "Pasal 28E menjamin kebebasan berpendapat, namun Pasal 28J ayat (1)–(2) menegaskan setiap orang wajib menghormati HAM orang lain (hak hidup pasien) dan tunduk pada pembatasan UU demi ketertiban umum (opsi A).",
      "trap": "Terjebak memilih opsi B yang terlalu otoriter (melarang kritik), padahal kritik tetap sah selama tidak melanggar hak orang lain."
    },
    {
      "id": "kon-v2-10",
      "subtest": "TWK",
      "clue1": "Pahami konsep Negara Kesatuan dengan Otonomi Daerah (Pasal 18 & 18A UUD 1945) — mana urusan yang MUTLAK milik Pemerintah Pusat?",
      "clue2": "6 urusan absolut Pemerintah Pusat: Politik luar negeri, Pertahanan, Keamanan, Yustisi, Moneter & Fiskal nasional, Agama!",
      "hint": "Ingat singkatan \"Po-Per-Ke-Yu-Mo-Ag\" — Pemda TIDAK boleh membuat mata uang atau kebijakan luar negeri sendiri!",
      "stemHtml": "<p class=\"font-medium\">Dalam rangka mendorong perdagangan daerah perbatasan, sebuah pemerintah provinsi berencana menerbitkan alat pembayaran resmi lokal pengganti rupiah serta menjalin perjanjian pertahanan keamanan langsung dengan negara tetangga. <strong>Dalam kerangka NKRI dan UUD 1945, rencana tersebut keliru karena...</strong></p>",
      "options": [
        "Urusan moneter, pertahanan, dan politik luar negeri merupakan kewenangan absolut Pemerintah Pusat dalam negara kesatuan.",
        "Pemerintah daerah sama sekali tidak memiliki kewenangan mengatur perdagangan maupun ekonomi lokal.",
        "Kerja sama lintas daerah hanya dapat dilakukan apabila Indonesia kembali ke bentuk negara federal.",
        "Setiap peraturan daerah harus disetujui terlebih dahulu oleh seluruh provinsi lain di Indonesia.",
        "Bank daerah tidak diperbolehkan melayani transaksi masyarakat di wilayah perbatasan."
      ],
      "answer": 0,
      "trick": "Dalam sistem NKRI (Pasal 18 UUD 1945 & UU Pemda), otonomi daerah sangat luas KECUALI 6 urusan absolut Pemerintah Pusat: politik luar negeri, pertahanan, keamanan, yustisi, moneter/fiskal nasional, dan agama (opsi A).",
      "trap": "Memilih opsi B yang menyangkal seluruh kewenangan ekonomi daerah."
    },
    {
      "id": "kon-v2-11",
      "subtest": "TWK",
      "clue1": "Adu Kasus Integritas — Benturan Kepentingan (Conflict of Interest): apa tindakan paling tepat saat saudara kandung ikut tender yang Anda nilai?",
      "clue2": "Sekalipun Anda merasa bisa bersikap objektif, keterlibatan keluarga inti WAJIB dideklarasikan dan Anda harus menarik diri dari panel penilai!",
      "hint": "Integritas mencakup pencegahan konflik kepentingan sebelum kecurangan terjadi.",
      "stemHtml": "<p class=\"font-medium\">Anda ditunjuk sebagai anggota panitia seleksi pengadaan barang di instansi. Saat membuka daftar peserta, Anda mendapati salah satu perusahaan yang mendaftar dimiliki oleh kakak kandung Anda. Kakak Anda tidak meminta bantuan apa pun dan Anda yakin dapat menilai secara objektif. <strong>Tindakan paling tepat sesuai prinsip integritas ASN adalah...</strong></p>",
      "options": [
        "Melaporkan potensi benturan kepentingan tersebut secara tertulis kepada pimpinan dan mengajukan pengunduran diri dari tim penilai paket tersebut.",
        "Tetap menjadi anggota tim penilai karena Anda yakin mampu menjaga objektivitas dan tidak berkomunikasi dengan kakak Anda.",
        "Meminta kakak Anda menarik berkas perusahaannya secara diam-diam tanpa melapor ke pimpinan.",
        "Memberikan nilai yang sedikit lebih rendah kepada perusahaan kakak Anda agar tidak dicurigai melakukan nepotisme.",
        "Tetap menilai semua peserta dan baru melapor jika perusahaan kakak Anda ternyata keluar sebagai pemenang."
      ],
      "answer": 0,
      "trick": "Standar integritas tinggi (conflict of interest): transparansi & recusal (menyatakan benturan kepentingan dan mundur dari penilaian) wajib dilakukan sejak awal agar legitimasi keputusan tidak cacat (opsi A). Opsi B & D tetap melanggar etika benturan kepentingan!",
      "trap": "Terjebak opsi B (\"yakin objektif\") atau D (\"sengaja merendahkan nilai\"), padahal keduanya tidak etis secara tata kelola."
    },
    {
      "id": "kon-v2-12",
      "subtest": "TWK",
      "clue1": "Analisis Hubungan Pancasila sebagai Ideologi Terbuka: bedakan nilai DASAR (tetap), nilai INSTRUMENTAL (peraturan/kebijakan), dan nilai PRAKSIS (perilaku nyata)!",
      "clue2": "Adaptasi UU Perlindungan Data Pribadi untuk menjaga martabat warga di era digital adalah contoh dinamika nilai apa?",
      "hint": "Nilai dasar (5 sila) tidak berubah; nilai instrumental (UU/kebijakan) berkembang mengikuti zaman.",
      "stemHtml": "<p class=\"font-medium\">Pancasila disebut sebagai ideologi terbuka karena mampu menjawab tantangan perkembangan teknologi dan ekonomi digital tanpa mengubah lima sila dasarnya, misalnya melalui penyusunan Undang-Undang Pelindungan Data Pribadi untuk melindungi hak warga negara. <strong>Dalam dimensi ideologi terbuka, penyusunan undang-undang tersebut mencerminkan...</strong></p>",
      "options": [
        "Penjabaran nilai instrumental yang dinamis untuk mengoperasionalkan nilai dasar Pancasila sesuai perkembangan zaman.",
        "Perubahan nilai dasar Pancasila agar menyesuaikan ideologi negara-negara maju di bidang teknologi.",
        "Penghapusan nilai praksis karena seluruh perilaku warga cukup diatur melalui sanksi pidana.",
        "Penggantian kedudukan UUD 1945 oleh peraturan teknis di bidang informatika.",
        "Kompromi terhadap nilai-nilai dasar bangsa demi menarik investasi perusahaan teknologi asing."
      ],
      "answer": 0,
      "trick": "3 dimensi nilai Pancasila sebagai ideologi terbuka: (1) Nilai Dasar = 5 Sila (tetap); (2) Nilai Instrumental = UUD, UU, PP, kebijakan yang terus diperbarui menjawab zaman (opsi A); (3) Nilai Praksis = pelaksanaan sehari-hari.",
      "trap": "Tertukar antara nilai dasar (tetap) dengan nilai instrumental (dinamis/peraturan)."
    },
    {
      "id": "kon-v2-13",
      "subtest": "TWK",
      "clue1": "Analisis Sejarah Pergerakan Nasional (Arti Penting Sumpah Pemuda 1928 — gaya Al Faiz TO #1 No. 20)!",
      "clue2": "Fokus pada pergeseran sifat perjuangan: dari kedaerahan/primordial menjadi kesadaran kebangsaan yang satu!",
      "hint": "Apa perubahan strategis terbesar yang lahir dari Kongres Pemuda II 28 Oktober 1928?",
      "stemHtml": "<p class=\"font-medium\">Sebelum tahun 1928, berbagai organisasi pemuda seperti Jong Java, Jong Sumatranen Bond, dan Jong Celebes bergerak membawa semangat daerah masing-masing. Kongres Pemuda II melahirkan ikrar Sumpah Pemuda yang menyatukan seluruh elemen tersebut. <strong>Makna strategis paling mendasar dari peristiwa tersebut bagi pembentukan bangsa Indonesia adalah...</strong></p>",
      "options": [
        "Mengubah orientasi perjuangan dari solidaritas kedaerahan menjadi identitas kebangsaan yang satu dengan bahasa persatuan.",
        "Menghapus seluruh bahasa daerah dan budaya lokal agar digantikan satu budaya seragam.",
        "Membentuk angkatan bersenjata modern untuk segera merebut kekuasaan kolonial secara serentak.",
        "Menetapkan sistem pemerintahan presidensial beserta susunan kabinet pertama Indonesia.",
        "Memisahkan peran kaum terpelajar dari perjuangan rakyat di pedesaan."
      ],
      "answer": 0,
      "trick": "Sumpah Pemuda 1928 adalah tonggak lahirnya kesadaran nasional (nation-building) yang melampaui sekat kedaerahan tanpa menghapus budaya lokal (opsi A). Opsi B keliru karena bahasa daerah tetap dihormati sebagai kekayaan budaya.",
      "trap": "Mengira ikrar \"berbahasa satu\" berarti menghapus bahasa daerah (opsi B)."
    },
    {
      "id": "kon-v2-14",
      "subtest": "TWK",
      "clue1": "Bedakan peran BPK (Pasal 23E) vs KPK vs BPKP vs DPR dalam pengawasan keuangan negara!",
      "clue2": "Pemeriksaan eksternal yang bebas dan mandiri atas pengelolaan & tanggung jawab keuangan negara, hasilnya diserahkan ke DPR/DPD/DPRD → lembaga mana?",
      "hint": "Kata kunci Pasal 23E UUD 1945: \"bebas dan mandiri\", \"diserahkan kepada DPR, DPD, dan DPRD\".",
      "stemHtml": "<p class=\"font-medium\">Untuk memastikan APBN dan APBD dikelola secara akuntabel, UUD NRI Tahun 1945 membentuk lembaga negara yang bertugas memeriksa pengelolaan dan tanggung jawab keuangan negara secara bebas dan mandiri, lalu menyerahkan hasilnya kepada DPR, DPD, dan DPRD. <strong>Lembaga dan makna pengaturannya tersebut adalah...</strong></p>",
      "options": [
        "Badan Pemeriksa Keuangan (BPK), untuk menjamin audit eksternal yang independen dalam sistem checks and balances.",
        "Komisi Pemberantasan Korupsi (KPK), untuk menyusun rancangan APBN setiap awal tahun anggaran.",
        "Kementerian Keuangan, untuk mengadili langsung pejabat yang menyalahgunakan anggaran daerah.",
        "Mahkamah Agung, untuk menetapkan besaran pajak dan belanja kementerian setiap tahun.",
        "Dewan Perwakilan Daerah, untuk melakukan penangkapan terhadap pelaku tindak pidana korupsi."
      ],
      "answer": 0,
      "trick": "Pasal 23E UUD 1945 secara eksplisit menugaskan BPK sebagai auditor eksternal yang bebas dan mandiri, dan hasilnya diserahkan ke DPR, DPD, dan DPRD (opsi A).",
      "trap": "Tertukar antara BPK (auditor konstitusional Pasal 23E) dengan KPK (penegak hukum tindak pidana korupsi)."
    },
    {
      "id": "kon-v2-15",
      "subtest": "TWK",
      "clue1": "Nasionalisme di era globalisasi (674/2026): \"mewujudkan cita-cita nasional dengan tetap mempertahankan identitas nasional\"!",
      "clue2": "Tolak dua ekstrem: chauvinisme (anti-asing buta) DAN westernisasi tanpa filter (kehilangan jati diri).",
      "hint": "Pilih sikap terbuka terhadap kemajuan global sambil tetap berakar pada jati diri dan kepentingan nasional.",
      "stemHtml": "<p class=\"font-medium\">Di tengah derasnya arus budaya pop dan produk digital global, generasi muda Indonesia sangat mudah mengakses tren luar negeri setiap hari. <strong>Sikap yang paling tepat mencerminkan nasionalisme konstruktif sesuai kepribadian bangsa adalah...</strong></p>",
      "options": [
        "Menyerap ilmu pengetahuan dan inovasi global secara selektif untuk memajukan karya lokal tanpa kehilangan jati diri budaya bangsa.",
        "Menolak seluruh penggunaan teknologi dan referensi ilmu dari luar negeri demi menjaga kemurnian tradisi.",
        "Mengadopsi seluruh nilai dan gaya hidup negara maju agar Indonesia segera dianggap setara secara global.",
        "Menganggap budaya bangsa sendiri lebih unggul secara mutlak dibanding seluruh peradaban bangsa lain.",
        "Membatasi pergaulan internasional warga negara agar tidak terpengaruh perkembangan dunia."
      ],
      "answer": 0,
      "trick": "Nasionalisme Pancasila bersifat terbuka dan tidak chauvinistis: selektif menyerap kemajuan global untuk memperkuat daya saing & identitas nasional (opsi A). Opsi B & D adalah chauvinisme/isolasionisme; opsi C kehilangan identitas nasional.",
      "trap": "Mengira sikap nasionalis berarti menolak semua hal dari luar negeri (opsi B)."
    },
    {
      "id": "kon-v2-16",
      "subtest": "TWK",
      "clue1": "Analisis Pasal 33 UUD 1945 (Demokrasi Ekonomi & Penguasaan Negara atas SDA): apa arti \"dikuasai oleh negara\"?",
      "clue2": "\"Dikuasai oleh negara\" bukan berarti swasta dilarang total, melainkan negara memegang kendali regulasi, pengelolaan, & pengawasan demi sebesar-besarnya kemakmuran rakyat!",
      "hint": "Hubungkan Pasal 33 ayat (2)–(3) dengan prinsip keadilan sosial dan peran regulatif negara.",
      "stemHtml": "<p class=\"font-medium\">Pasal 33 ayat (3) UUD NRI Tahun 1945 menegaskan bahwa bumi, air, dan kekayaan alam yang terkandung di dalamnya dikuasai oleh negara dan dipergunakan untuk sebesar-besar kemakmuran rakyat. <strong>Implementasi kebijakan yang paling selaras dengan semangat pasal tersebut adalah...</strong></p>",
      "options": [
        "Negara mengatur, mengelola, dan mengawasi pemanfaatan sumber daya strategis agar manfaat ekonominya dinikmati adil oleh masyarakat luas dan berkelanjutan.",
        "Menyerahkan sepenuhnya kepemilikan dan penetapan harga seluruh sumber daya vital kepada mekanisme pasar bebas tanpa regulasi.",
        "Melarang seluruh kerja sama teknologi dan investasi mitra swasta dalam pengolahan sumber daya alam.",
        "Membagikan langsung seluruh lahan tambang kepada individu tanpa syarat izin lingkungan.",
        "Memusatkan seluruh hasil sumber daya alam hanya untuk pembangunan wilayah tempat tambang berada."
      ],
      "answer": 0,
      "trick": "Putusan MK menafsirkan \"dikuasai negara\" (Pasal 33) mencakup fungsi kebijakan, pengurusan, pengaturan, pengelolaan, dan pengawasan demi kemakmuran rakyat seluruh Indonesia (opsi A). Bukan pasar bebas liar (B) dan bukan menutup kolaborasi yang adil (C).",
      "trap": "Mengira \"dikuasai negara\" berarti swasta tidak boleh terlibat sama sekali dalam bentuk kerja sama apa pun (opsi C)."
    },
    {
      "id": "kon-v2-17",
      "subtest": "TWK",
      "clue1": "Kombinasi 5 Sikap (ala Al Faiz TO #2 No. 13): pilih 3 perilaku yang mencerminkan INTEGRITAS ASN (bukan sekadar keramahan atau kreativitas)!",
      "clue2": "Integritas = jujur, konsisten aturan, menolak gratifikasi, berani mengakui kekeliruan, tidak menyalahgunakan wewenang.",
      "hint": "Cek tiap poin apakah terkait kejujuran/konsistensi moral & aturan.",
      "stemHtml": "<p class=\"font-medium\">Perhatikan lima perilaku aparatur negara berikut:<br>1) Menolak bingkisan bernilai besar dari pemohon izin meskipun berkasnya sudah selesai diproses secara sah.<br>2) Mendesain ulang poster pengumuman loket dengan warna yang lebih menarik.<br>3) Melaporkan secara jujur kesalahan input data anggaran meskipun belum terdeteksi pimpinan.<br>4) Tetap memproses antrean sesuai nomor urut walaupun ada kerabat dekat yang meminta didahulukan.<br>5) Mengikuti lomba olahraga antarinstansi untuk mempererat keakraban pegawai.<br><strong>Perilaku yang paling mencerminkan nilai integritas ditunjukkan oleh nomor...</strong></p>",
      "options": [
        "1, 3, dan 4",
        "1, 2, dan 3",
        "2, 3, dan 4",
        "1, 4, dan 5",
        "2, 4, dan 5"
      ],
      "answer": 0,
      "trick": "(1) menolak gratifikasi, (3) jujur & bertanggung jawab atas kesalahan walau tak diawasi, dan (4) adil/konsisten aturan tanpa nepotisme — ketiganya inti murni Integritas! Nomor (2) kreativitas layanan, (5) jejaring/keakraban.",
      "trap": "Mengira bingkisan setelah berkas selesai sah diterima sehingga mencoret nomor (1), padahal tetap termasuk gratifikasi terkait jabatan!"
    },
    {
      "id": "kon-v2-18",
      "subtest": "TWK",
      "clue1": "Pahami sistem Sishankamrata (Pasal 30 ayat 2 UUD 1945): bedakan KEKUATAN UTAMA vs KEKUATAN PENDUKUNG!",
      "clue2": "TNI & Polri = kekuatan utama (TNI pertahanan, Polri keamanan/ketertiban); Rakyat = kekuatan pendukung!",
      "hint": "Jangan tertukar antara tugas pertahanan (TNI) dan keamanan/ketertiban masyarakat (Polri).",
      "stemHtml": "<p class=\"font-medium\">Dalam Sistem Pertahanan dan Keamanan Rakyat Semesta (Sishankamrata) menurut Pasal 30 UUD NRI Tahun 1945, peran rakyat sebagai kekuatan pendukung dalam menghadapi ancaman non-militer di masa damai paling tepat diwujudkan melalui...</strong></p>",
      "options": [
        "Kewaspadaan terhadap disinformasi, kepatuhan hukum, serta keterlibatan aktif menjaga ketahanan sosial dan lingkungan sesuai profesi masing-masing.",
        "Pembentukan kelompok bersenjata mandiri di setiap kecamatan tanpa koordinasi aparat negara.",
        "Pengambilalihan tugas penegakan hukum pidana oleh warga di ruang publik.",
        "Penolakan seluruh warga sipil untuk berpartisipasi karena pertahanan sepenuhnya tugas TNI dan Polri.",
        "Pembatasan kebebasan bergerak antarprovinsi bagi warga di luar profesi keamanan."
      ],
      "answer": 0,
      "trick": "Pasal 30 UUD 1945 menempatkan TNI & Polri sebagai kekuatan utama dan rakyat sebagai kekuatan pendukung — pada masa damai diwujudkan secara sah melalui ketahanan sosial, ketaatan hukum, dan menangkal ancaman non-militer sesuai profesi (opsi A), bukan main hakim sendiri (B/C).",
      "trap": "Memilih opsi D yang menganggap warga sipil tidak punya peran apa pun dalam Sishankamrata."
    },
    {
      "id": "kon-v2-19",
      "subtest": "TWK",
      "clue1": "Analisis Pengamalan Sila 4 vs Sila 5 dalam pengambilan keputusan publik!",
      "clue2": "Sila 4 = proses demokratis (musyawarah, mendengar aspirasi, menghormati keputusan bersama); Sila 5 = hasil berkeadilan sosial (pemerataan, hak publik, keseimbangan hak & kewajiban).",
      "hint": "Lihat fokus soal: apakah menanyakan PROSES musyawarah atau HASIL pemerataan keadilan?",
      "stemHtml": "<p class=\"font-medium\">Dalam forum musyawarah perencanaan pembangunan desa (Musrenbangdes), usulan perbaikan irigasi yang Anda ajukan tidak terpilih sebagai prioritas utama karena mayoritas warga menyepakati perbaikan sarana air bersih yang lebih mendesak bagi seluruh dusun. <strong>Sikap yang paling mencerminkan pengamalan Sila Keempat Pancasila adalah...</strong></p>",
      "options": [
        "Menerima keputusan musyawarah dengan lapang dada dan ikut mengawal pelaksanaannya secara bertanggung jawab.",
        "Menolak menandatangani berita acara rapat karena usulan dusun Anda tidak terakomodasi.",
        "Menggalang warga dusun Anda untuk memboikot kerja bakti pembangunan sarana air bersih.",
        "Meminta kepala desa mengubah hasil keputusan secara sepihak setelah forum selesai.",
        "Tetap menerima keputusan secara lisan namun tidak mau terlibat sedikit pun dalam pelaksanaannya."
      ],
      "answer": 0,
      "trick": "Inti Sila 4 (Kerakyatan dalam Permusyawaratan): berani menyampaikan pendapat secara santun, menghormati keputusan bersama yang sah, dan ikut melaksanakannya dengan iktikad baik dan penuh tanggung jawab (opsi A). Opsi E gagal karena pasif/setengah hati.",
      "trap": "Memilih opsi E karena mengira \"tidak menolak\" saja sudah cukup, padahal Sila 4 menuntut tanggung jawab melaksanakan hasil musyawarah."
    },
    {
      "id": "kon-v2-20",
      "subtest": "TWK",
      "clue1": "Analisis Netralitas ASN dalam menjaga persatuan NKRI (Empat Konsensus + UU ASN)!",
      "clue2": "ASN memiliki hak pilih di bilik suara, tetapi DILARANG berkampanye, memberi simbol dukungan di medsos, atau memakai fasilitas negara untuk pasangan calon!",
      "hint": "Ingat: \"Klik like/share kampanye di media sosial\" pun melanggar netralitas ASN!",
      "stemHtml": "<p class=\"font-medium\">Menjelang pemilihan kepala daerah, salah satu kandidat yang merupakan teman lama Anda mengunggah materi kampanye di media sosial dan menandai akun pribadi Anda sambil meminta dukungan komentar positif. <strong>Sikap yang paling mencerminkan profesionalitas dan komitmen menjaga persatuan bangsa sebagai ASN adalah...</strong></p>",
      "options": [
        "Menjaga netralitas dengan tidak memberikan tanda suka, komentar dukungan, maupun membagikan materi kampanye tersebut, serta tetap menggunakan hak pilih secara rahasia saat pemungutan suara.",
        "Memberikan komentar dukungan sebatas pertemanan karena dilakukan melalui akun pribadi di luar jam kerja.",
        "Memilih tidak menggunakan hak pilih sama sekali (golput) untuk membuktikan ketidakberpihakan.",
        "Membagikan unggahan seluruh kandidat secara bergantian agar terlihat seimbang di ruang publik.",
        "Menghapus pertemanan dan memblokir seluruh warga yang membicarakan topik pemilu."
      ],
      "answer": 0,
      "trick": "Netralitas ASN berlaku 24 jam termasuk di media sosial pribadi (tidak like/komen/share kampanye), namun ASN tetap wajib menjaga hak konstitusionalnya dengan memilih secara LUBER JURDIL di bilik suara (opsi A — bukan golput seperti opsi C!).",
      "trap": "Terjebak opsi B (mengira akun pribadi di luar jam kerja bebas berkampanye) atau opsi C (mengira netral berarti golput)."
    },
    {
      "id": "kon-h1",
      "subtest": "TWK",
      "hint": "Konteks Aktual 2026 (PHTC / KDKMP + Pasal 33 ayat 1 UUD 1945): Koperasi berasaskan kekeluargaan (one member one vote), BUKAN dominasi suara berbasis modal seperti PT!",
      "stemHtml": "<p class=\"font-medium\"><strong>Empat Konsensus Kebangsaan (Konteks PHTC 2026):</strong> Sebuah korporasi swasta besar bersedia menyuntikkan modal besar bagi pengembangan Koperasi Desa Merah Putih (KDKMP) dengan syarat hak suara dalam Rapat Anggota Tahunan (RAT) diubah menjadi proporsional berdasarkan besarnya saham modal agar pengambilan keputusan lebih cepat. Sikap pengurus yang paling sesuai dengan ruh <strong>Pasal 33 ayat (1) UUD 1945</strong> adalah ....</p>",
      "options": [
        "Menerima persyaratan tersebut demi mempercepat pertumbuhan ekonomi desa dan meningkatkan skala usaha koperasi secara instan.",
        "Menolak seluruh bentuk kerja sama bisnis dengan perusahaan swasta besar agar koperasi desa tetap murni dimiliki warga setempat.",
        "Menjaga prinsip asas kekeluargaan dan hak suara setara setiap anggota (one member one vote) dalam RAT, sembari menawarkan skema kemitraan usaha yang sah tanpa mengubah kendali demokrasi koperasi.",
        "Mengubah anggaran dasar koperasi secara sementara selama lima tahun sampai pinjaman modal korporasi tersebut lunas seluruhnya.",
        "Menyerahkan keputusan perubahan hak suara RAT sepenuhnya kepada kepala desa agar selaras dengan kebijakan pemerintah daerah."
      ],
      "answer": 2,
      "trick": "Pasal 33 ayat (1) UUD 1945: perekonomian disusun sebagai usaha bersama berdasar asas kekeluargaan. Menjaga demokrasi ekonomi koperasi (one member one vote) + tetap terbuka pada kemitraan usaha yang sehat adalah kunci HOTS 2026!",
      "trap": "Terkecoh opsi pragmatis (\"terima demi pertumbuhan cepat\") atau opsi kaku ekstrem (\"tolak semua kerja sama swasta\").",
      "clue1": "Konteks Aktual 2026 (PHTC / KDKMP + Pasal 33 ayat 1 UUD 1945): Koperasi berasaskan kekeluargaan (one member one vote), BUKAN dominasi suara berbasis modal seperti PT!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "kon-h2",
      "subtest": "TWK",
      "hint": "Irisan Tajam Nasionalisme vs Bela Negara (FR 2024–2026): kerelaan berkorban meninggalkan kenyamanan demi mengabdi di wilayah 3T / menjaga eksistensi negara sesuai profesi = Bela Negara!",
      "stemHtml": "<p class=\"font-medium\"><strong>Irisan Nilai (Full Penalaran):</strong> Seorang dokter spesialis muda lulusan beasiswa negara mendapat tawaran gaji empat kali lipat dari rumah sakit ternama di luar negeri. Di saat yang sama, pemerintah membutuhkan tenaga medis di pulau terluar perbatasan yang mengalami krisis layanan kesehatan. Ia memilih melepas tawaran luar negeri dan berangkat bertugas ke pulau perbatasan sesuai penugasan negara. Sikap tersebut paling kuat dan presisi mencerminkan ....</p>",
      "options": [
        "Nasionalisme kultural, karena ia mempromosikan nilai budaya gotong royong Indonesia kepada masyarakat perbatasan.",
        "Bela Negara, karena ia mengaktualisasikan rela berkorban dan pengabdian sesuai profesi demi menjaga keselamatan dan keutuhan wilayah perbatasan negara.",
        "Integritas birokrasi, karena ia memenuhi kewajiban administratif pengisian daftar hadir pada fasilitas kesehatan pemerintah.",
        "Bhinneka Tunggal Ika, karena ia bersedia berinteraksi dengan pasien dari beragam latar belakang suku di pulau terluar.",
        "Chauvinisme positif, karena ia memandang sistem layanan kesehatan dalam negeri lebih unggul daripada luar negeri."
      ],
      "answer": 1,
      "trick": "Semua opsi terdengar positif, tetapi kata kunci \"rela berkorban (melepas tawaran 4× lipat) + pengabdian sesuai profesi + wilayah perbatasan\" adalah indikator presisi BELA NEGARA (KepmenPANRB 674/2026)!",
      "trap": "Peserta sering tertukar antara Nasionalisme dan Bela Negara; bedakan: Nasionalisme = identitas/cinta tanah air/persatuan; Bela Negara = rela berkorban/aksi nyata melindungi kedaulatan & keselamatan bangsa sesuai peran.",
      "clue1": "Irisan Tajam Nasionalisme vs Bela Negara (FR 2024–2026): kerelaan berkorban meninggalkan kenyamanan demi mengabdi di wilayah 3T / menjaga eksistensi negara sesuai profesi = Bela Negara!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "kon-h3",
      "subtest": "TWK",
      "hint": "Konflik HAM Pasal 28E ayat (3) vs Pasal 28J ayat (2) UUD 1945: kebebasan berpendapat BUKAN kebebasan absolut tanpa batas!",
      "stemHtml": "<p class=\"font-medium\">Sekelompok warga mengkritik kebijakan tata ruang daerah dengan memblokade akses utama rumah sakit daerah serta menyebarkan alamat rumah dan nomor telepon pribadi keluarga pejabat di media sosial atas nama kebebasan berpendapat. Penilaian konstitusional yang paling tepat berdasarkan <strong>UUD 1945</strong> adalah ....</p>",
      "options": [
        "Tindakan tersebut dilindungi penuh oleh Pasal 28E ayat (3) UUD 1945 karena penyampaian kritik terhadap pejabat publik tidak boleh dibatasi.",
        "Kebebasan berpendapat tetap dijamin Pasal 28E ayat (3), namun pelaksanaannya dibatasi Pasal 28J UUD 1945 untuk menghormati hak asasi orang lain, ketertiban umum, dan ketentuan undang-undang.",
        "Pemerintah berhak melarang seluruh bentuk kritik dan unjuk rasa di wilayah daerah tersebut demi menjaga stabilitas pelayanan publik.",
        "Pemblokadean akses fasilitas umum dapat dibenarkan selama bertujuan memperjuangkan kepentingan masyarakat luas.",
        "Penyebaran data pribadi pejabat merupakan bagian sah dari asas keterbukaan informasi publik."
      ],
      "answer": 1,
      "trick": "Pasal 28E ayat (3) menjamin kebebasan berpendapat, namun Pasal 28J ayat (1)–(2) menegaskan wajib menghormati hak orang lain (pasien RS & privasi keluarga) dan tunduk pada pembatasan undang-undang!",
      "trap": "Opsi A ekstrem permisif (mengabaikan Pasal 28J), sedangkan Opsi C ekstrem represif (melanggar Pasal 28E).",
      "clue1": "Konflik HAM Pasal 28E ayat (3) vs Pasal 28J ayat (2) UUD 1945: kebebasan berpendapat BUKAN kebebasan absolut tanpa batas!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "kon-h4",
      "subtest": "TWK",
      "hint": "Otonomi Daerah dalam kerangka NKRI: Perda tidak boleh diskriminatif memecah persatuan ekonomi/sosial maupun bertentangan dengan UU nasional!",
      "stemHtml": "<p class=\"font-medium\">Sebuah pemerintah daerah penghasil tambang bernilai tinggi merancang peraturan daerah yang melarang tenaga kerja dan pemasok logistik dari provinsi lain beroperasi di wilayahnya dengan alasan melindungi pendapatan penduduk asli daerah. Analisis yang paling tepat dalam perspektif <strong>NKRI dan Wawasan Nusantara</strong> adalah ....</p>",
      "options": [
        "Kebijakan tersebut sah sebagai wujud pelaksanaan otonomi daerah seluas-luasnya untuk menyejahterakan putra daerah.",
        "Kebijakan tersebut bertentangan dengan prinsip NKRI dan Wawasan Nusantara yang memandang wilayah Indonesia sebagai satu kesatuan ekonomi, hukum, dan sosial tanpa sekat diskriminatif antarprovinsi.",
        "Pemerintah daerah berhak menutup arus perdagangan lintas provinsi selama mendapat persetujuan DPRD setempat.",
        "Masalah tersebut menandakan bahwa kewenangan otonomi daerah sebaiknya dicabut dan seluruh urusan ditarik kembali ke pemerintah pusat.",
        "Kebijakan tersebut sesuai dengan Bhinneka Tunggal Ika karena memberi keistimewaan ekonomi berdasarkan keragaman wilayah."
      ],
      "answer": 1,
      "trick": "Otonomi daerah dijalankan DALAM bingkai NKRI dan Wawasan Nusantara (satu kesatuan ekonomi & sosial). Opsi D salah karena solusi bukan mencabut otonomi (ekstrem sentralistis).",
      "trap": "Terkecoh opsi A yang memakai narasi \"melindungi kesejahteraan putra daerah\".",
      "clue1": "Otonomi Daerah dalam kerangka NKRI: Perda tidak boleh diskriminatif memecah persatuan ekonomi/sosial maupun bertentangan dengan UU nasional!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "kon-h5",
      "subtest": "TWK",
      "hint": "Irisan Tajam Sila 4 vs Sila 5 Pancasila: bedakan keadilan proporsional/pendataan tepat sasaran (Sila 5) vs proses musyawarah mufakat (Sila 4)!",
      "stemHtml": "<p class=\"font-medium\">Dalam rapat penyaluran bantuan pangan desa, sebagian warga mengusulkan agar bantuan dibagi rata kepada seluruh kepala keluarga—termasuk keluarga mampu—agar tidak menimbulkan kecemburuan sosial. Namun, kepala desa bersama tokoh masyarakat memilih memverifikasi ulang data warga miskin dan menyalurkan bantuan secara proporsional hanya kepada keluarga rentan yang berhak. Keputusan penyaluran proporsional tersebut paling presisi mencerminkan ....</p>",
      "options": [
        "Sila ke-5 Pancasila, karena keadilan sosial bermakna pemenuhan hak secara proporsional sesuai tingkat kebutuhan, bukan sekadar membagi sama rata.",
        "Sila ke-4 Pancasila, karena kepala desa menolak usulan suara terbanyak warga demi menjaga stabilitas desa.",
        "Sila ke-3 Pancasila, karena pembagian kepada keluarga rentan saja dilakukan untuk menghapus seluruh kecemburuan sosial.",
        "Sila ke-2 Pancasila semata, karena bantuan diberikan tanpa memerlukan dasar pendataan administratif.",
        "Sila ke-1 Pancasila, karena didasari kewajiban bersedekah menurut keyakinan masing-masing."
      ],
      "answer": 0,
      "trick": "Konsep kunci BKN untuk Sila ke-5: ADIL ≠ SAMA RATA, melainkan proporsional sesuai hak dan kebutuhan (keadilan distributif)!",
      "trap": "Terkecoh mengira \"bagi rata\" adalah Sila 5, atau memilih Sila 4 karena ada kata \"rapat desa\".",
      "clue1": "Irisan Tajam Sila 4 vs Sila 5 Pancasila: bedakan keadilan proporsional/pendataan tepat sasaran (Sila 5) vs proses musyawarah mufakat (Sila 4)!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "kon-h6",
      "subtest": "TWK",
      "hint": "Pasal 23E UUD 1945: BPK bebas dan mandiri; hasil pemeriksaan diserahkan kepada DPR, DPD, dan DPRD sesuai kewenangannya!",
      "stemHtml": "<p class=\"font-medium\">Dalam sistem ketatanegaraan Indonesia pasca-amandemen UUD 1945, Badan Pemeriksa Keuangan (BPK) menemukan indikasi ketidakefisienan dan kerugian keuangan daerah. Sesuai <strong>Pasal 23E UUD 1945</strong>, mekanisme penyerahan dan tindak lanjut hasil pemeriksaan BPK yang tepat adalah ....</p>",
      "options": [
        "Diserahkan kepada Presiden dan Menteri Keuangan untuk segera dilakukan pemotongan dana transfer daerah pada tahun anggaran berikutnya.",
        "Diserahkan kepada DPR, DPD, dan DPRD sesuai kewenangannya, lalu ditindaklanjuti oleh lembaga perwakilan dan/atau badan sesuai undang-undang.",
        "Diserahkan kepada Mahkamah Agung dan Kejaksaan Agung secara langsung agar segera diproses melalui peradilan tindak pidana korupsi.",
        "Diserahkan kepada MPR dalam sidang tahunan lembaga negara untuk menetapkan sanksi pemberhentian kepala daerah terkait.",
        "Diserahkan kepada DPR dan Presiden secara bersamaan agar pemerintah pusat dapat mengambil alih pengelolaan anggaran daerah."
      ],
      "answer": 1,
      "trick": "Pasal 23E ayat (2)–(3) UUD 1945: Hasil pemeriksaan BPK diserahkan kepada DPR, DPD, dan DPRD sesuai kewenangannya dan ditindaklanjuti oleh lembaga perwakilan dan/atau badan sesuai UU.",
      "trap": "Mengira laporan BPK diserahkan ke Presiden/Kemenkeu (eksekutif).",
      "clue1": "Pasal 23E UUD 1945: BPK bebas dan mandiri; hasil pemeriksaan diserahkan kepada DPR, DPD, dan DPRD sesuai kewenangannya!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "kon-h7",
      "subtest": "TWK",
      "hint": "Cek kewenangan MA (uji peraturan di bawah UU terhadap UU) vs MK (uji UU/Perppu terhadap UUD 1945)!",
      "stemHtml": "<p class=\"font-medium\">Asosiasi profesi menilai sebuah <strong>Peraturan Menteri</strong> bertentangan dengan Undang-Undang di atasnya, sementara sekelompok akademisi menilai sebuah <strong>Peraturan Pemerintah Pengganti Undang-Undang (Perppu)</strong> bertentangan dengan UUD 1945. Jalur pengujian konstitusional yang tepat adalah ....</p>",
      "options": [
        "Keduanya diajukan ke Mahkamah Konstitusi karena sama-sama menyangkut pengujian materiil norma hukum nasional.",
        "Pengujian Peraturan Menteri terhadap UU diajukan ke Mahkamah Agung, sedangkan pengujian Perppu terhadap UUD 1945 diajukan ke Mahkamah Konstitusi.",
        "Pengujian Peraturan Menteri diajukan ke DPR melalui hak angket, sedangkan pengujian Perppu diajukan ke Mahkamah Agung.",
        "Pengujian Peraturan Menteri diajukan ke Mahkamah Konstitusi, sedangkan pengujian Perppu diajukan ke MPR sebagai pemegang kedaulatan.",
        "Keduanya diajukan ke Mahkamah Agung terlebih dahulu sebelum dapat dimintakan peninjauan ulang ke Mahkamah Konstitusi."
      ],
      "answer": 1,
      "trick": "MA menguji peraturan di bawah UU terhadap UU (Pasal 24A); MK menguji UU dan Perppu (derajat setara UU) terhadap UUD 1945 (Pasal 24C).",
      "trap": "Mengira Perppu tidak dapat diuji di MK atau mengira semua uji materiil masuk ke MK.",
      "clue1": "Cek kewenangan MA (uji peraturan di bawah UU terhadap UU) vs MK (uji UU/Perppu terhadap UUD 1945)!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "kon-h8",
      "subtest": "TWK",
      "hint": "Integritas Dilematis (Target vs Etika): jangan tertipu opsi utilitarian (\"biarkan sekali demi target layanan\") maupun opsi pasif (\"tidak ikut tapi diam\")!",
      "stemHtml": "<p class=\"font-medium\"><strong>Integritas Dilematis:</strong> Saat meninjau laporan pengadaan obat darurat rumah sakit daerah, Anda menemukan selisih harga wajar (mark-up) sebesar 8% yang dilakukan rekan divisi lain. Rekan tersebut beralasan selisih itu dipakai untuk mempercepat distribusi ke puskesmas terpencil agar warga segera tertolong dan target serapan tercapai. Sikap berintegritas yang paling tepat adalah ....</p>",
      "options": [
        "Membiarkan selisih tersebut sekali ini saja karena tujuannya mulia untuk mempercepat pertolongan medis warga terpencil.",
        "Tidak ikut menandatangani berkas tersebut namun memilih tidak melaporkannya agar tidak menghambat distribusi obat yang sedang berjalan.",
        "Menolak kompromi atas penyimpangan anggaran, mencatat temuan secara objektif, dan melaporkannya melalui mekanisme pengawasan internal yang berwenang sembari memastikan jalur distribusi sah tetap berjalan.",
        "Segera mengunggah bukti dugaan mark-up tersebut ke media sosial publik agar mendapat perhatian luas sebelum verifikasi internal selesai.",
        "Meminta rekan tersebut mengembalikan selisih harga secara pribadi ke kas tim agar laporan keuangan tetap terlihat rapi tanpa temuan."
      ],
      "answer": 2,
      "trick": "Integritas (KepmenPANRB 674/2026) = keselarasan pikiran-perkataan-tindakan & keteguhan moral sesuai prosedur! Opsi A (utilitarian keliru), Opsi B (pasif), Opsi D (overreach tanpa verifikasi), Opsi E (menutupi pelanggaran).",
      "trap": "Terkecoh opsi B (\"tidak ikut campur tapi diam\") atau opsi E (\"suruh kembalikan diam-diam agar rapi\").",
      "clue1": "Integritas Dilematis (Target vs Etika): jangan tertipu opsi utilitarian (\"biarkan sekali demi target layanan\") maupun opsi pasif (\"tidak ikut tapi diam\")!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "kon-h9",
      "subtest": "TWK",
      "hint": "Checks and Balances Pasal 14 & Fungsi DPR: Grasi/Rehabilitasi → pertimbangan MA; Amnesti/Abolisi → pertimbangan DPR; Hak Angket/Interpelasi = fungsi pengawasan DPR.",
      "stemHtml": "<p class=\"font-medium\">Dalam mekanisme <em>checks and balances</em> UUD 1945, pasangan kewenangan lembaga negara yang <strong>seluruhnya tepat</strong> adalah ....</p>",
      "options": [
        "Grasi dan rehabilitasi oleh Presiden memperhatikan pertimbangan DPR; amnesti dan abolisi memperhatikan pertimbangan MA.",
        "Grasi dan rehabilitasi oleh Presiden memperhatikan pertimbangan MA; amnesti dan abolisi memperhatikan pertimbangan DPR.",
        "Hak angket DPR merupakan bagian dari fungsi legislasi; penetapan Perppu menjadi UU memerlukan persetujuan Mahkamah Konstitusi.",
        "Pernyataan keadaan bahaya oleh Presiden memerlukan persetujuan MA; pengangkatan duta memerlukan persetujuan DPD.",
        "Pengujian Perda terhadap UU dilakukan oleh MK; pemakzulan Presiden diputuskan langsung oleh DPR."
      ],
      "answer": 1,
      "trick": "Pasal 14 UUD 1945: Grasi & Rehabilitasi (yudisial) → pertimbangan MA; Amnesti & Abolisi (politis) → pertimbangan DPR!",
      "trap": "Opsi A menukar MA dan DPR; opsi C mengira hak angket masuk fungsi legislasi (seharusnya fungsi pengawasan!).",
      "clue1": "Checks and Balances Pasal 14 & Fungsi DPR: Grasi/Rehabilitasi → pertimbangan MA; Amnesti/Abolisi → pertimbangan DPR; Hak Angket/Interpelasi = fungsi pengawasan DPR.",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "kon-h10",
      "subtest": "TWK",
      "hint": "Integritas vs Perintah Atasan Melawan Hukum: surat jaminan pribadi atasan maupun catatan kaki TIDAK menghapus tanggung jawab hukum penanda tangan dokumen fiktif!",
      "stemHtml": "<p class=\"font-medium\">Menjelang tutup buku anggaran, atasan langsung meminta Anda menandatangani berita acara serah terima barang fiktif agar serapan anggaran unit mencapai 98%, dengan janji barang dikirim vendor bulan depan disertai surat jaminan tanggung jawab pribadi bermeterai dari atasan. Sikap berintegritas yang paling tepat adalah ....</p>",
      "options": [
        "Menandatangani berita acara setelah atasan menyerahkan surat jaminan tanggung jawab pribadi bermeterai agar posisi hukum Anda terlindungi.",
        "Menolak menandatangani secara tegas dan santun dengan mengacu pada ketentuan hukum pengelolaan keuangan negara, serta mengusulkan pelaporan realisasi apa adanya sesuai progres fisik.",
        "Menandatangani berita acara dengan menambahkan catatan kaki bahwa fisik barang masih dalam proses pengiriman vendor.",
        "Menunda penandatanganan hingga hari terakhir tutup buku sambil berharap vendor berhasil mengirimkan sebagian barang terlebih dahulu.",
        "Meminta bendahara pengeluaran turut menandatangani dokumen tersebut terlebih dahulu agar tanggung jawab ditanggung secara kolektif."
      ],
      "answer": 1,
      "trick": "Penandatanganan serah terima fiktif adalah pelanggaran hukum keuangan negara yang tidak dapat dialihkan lewat surat jaminan pribadi atasan maupun catatan kaki!",
      "trap": "Terkecoh opsi A (merasa aman dengan meterai) atau opsi C (catatan kaki kompromis).",
      "clue1": "Integritas vs Perintah Atasan Melawan Hukum: surat jaminan pribadi atasan maupun catatan kaki TIDAK menghapus tanggung jawab hukum penanda tangan dokumen fiktif!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "kon-af11",
      "subtest": "TWK",
      "hint": "Pilihan Pernyataan 1–6: pisahkan pengamalan Sila ke-5 (Keadilan Sosial & kepentingan publik/keseimbangan hak-kewajiban) vs Sila ke-2/3/4!",
      "stemHtml": "<p class=\"font-medium\">Perhatikan pernyataan-pernyataan berikut!</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1\"><div>(1) Menjaga keseimbangan antara hak dan kewajiban dalam pelayanan publik.</div><div>(2) Menghormati keputusan musyawarah mufakat meski berbeda pandangan pribadi.</div><div>(3) Menghindari gaya hidup mewah dan perilaku boros terhadap fasilitas negara.</div><div>(4) Mengutamakan produk dalam negeri untuk menumbuhkan kebanggaan bangsa.</div><div>(5) Menghargai hasil karya orang lain yang bermanfaat bagi kemajuan bersama.</div><div>(6) Tidak memaksakan suatu agama atau kepercayaan kepada orang lain.</div></div><p class=\"font-medium\">Pernyataan yang secara tepat mencerminkan pengamalan <strong>Sila Kelima Pancasila</strong> ditunjukkan oleh nomor ....</p>",
      "options": [
        "(1), (3), dan (5)",
        "(1), (2), dan (4)",
        "(2), (3), dan (6)",
        "(1), (4), dan (5)",
        "(3), (5), dan (6)"
      ],
      "answer": 0,
      "trick": "Pola HOTS BKN: Eliminasi cepat! (6) jelas Sila 1 → coret C & E. (2) jelas Sila 4 (musyawarah) → coret B. (4) Sila 3 (cinta produk dalam negeri) → coret D. Tersisa (1), (3), dan (5) = butir resmi Sila ke-5!",
      "trap": "Terkecoh memasukkan (4) cinta produk dalam negeri ke Sila ke-5, padahal itu Sila ke-3.",
      "clue1": "Pilihan Pernyataan 1–6: pisahkan pengamalan Sila ke-5 (Keadilan Sosial & kepentingan publik/keseimbangan hak-kewajiban) vs Sila ke-2/3/4!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "kon-af12",
      "subtest": "TWK",
      "hint": "Pasal 28E ayat 2 UUD 1945 Aplikatif: hak meyakini kepercayaan & menyatakan pikiran/sikap sesuai hati nurani secara bertanggung jawab!",
      "stemHtml": "<p class=\"font-medium\">Pasal 28E ayat (2) UUD NRI Tahun 1945 menegaskan bahwa <em>setiap orang berhak atas kebebasan meyakini kepercayaan, menyatakan pikiran dan sikap, sesuai dengan hati nuraninya</em>. Manakah tindakan berikut yang paling tepat mencerminkan penerapan pasal tersebut dalam kehidupan bernegara?</p>",
      "options": [
        "Rina menyampaikan kritik objektif berbasis data terhadap buruknya pelayanan administrasi publik melalui kanal pengaduan resmi meski sebagian pihak memintanya diam.",
        "Deni membatalkan usulannya dalam forum warga demi mengikuti sepenuhnya suara mayoritas agar rapat cepat selesai.",
        "Budi menyebarkan informasi yang belum terverifikasi di media sosial atas nama kebebasan berpendapat tanpa memedulikan dampaknya.",
        "Sari menolak membayar pajak daerah karena merasa kebijakan pemerintah setempat tidak sejalan dengan pandangan pribadinya.",
        "Andi memaksa seluruh anggota komunitasnya menyetujui satu pandangan politik tertentu agar tercipta keseragaman."
      ],
      "answer": 0,
      "trick": "Pola HOTS BKN: Pasal 28E ayat (2) melindungi keberanian menyatakan pikiran & sikap sesuai hati nurani secara bertanggung jawab (kritik objektif layanan publik lewat kanal resmi). Opsi Deni justru mengorbankan sikap hati nurani demi mayoritas; opsi Budi melanggar batas Pasal 28J.",
      "trap": "Memilih opsi ikut suara mayoritas (Deni) karena terdengar 'rukun & demokratis', padahal justru melemahkan esensi Pasal 28E ayat (2).",
      "clue1": "Pasal 28E ayat 2 UUD 1945 Aplikatif: hak meyakini kepercayaan & menyatakan pikiran/sikap sesuai hati nurani secara bertanggung jawab!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "kon-af13",
      "subtest": "TWK",
      "hint": "Teladan Bung Tomo: keberanian moral, gelora semangat juang, dan keteguhan membela kebenaran meski ditekan!",
      "stemHtml": "<p class=\"font-medium\">Semangat juang <strong>Bung Tomo</strong> dalam Pertempuran Surabaya 10 November 1945 tidak hanya terletak pada keberanian fisik, melainkan juga keteguhan moral membela kebenaran di tengah tekanan ancaman. Implementasi nilai keteladanan Bung Tomo yang paling relevan bagi seorang ASN masa kini adalah ....</p>",
      "options": [
        "Tetap teguh mempertahankan kebenaran hasil pemeriksaan dan menolak intervensi pihak berkepentingan meski menghadapi tekanan jabatan.",
        "Menolak segala bentuk kerja sama teknis dengan lembaga internasional demi menjaga kemandirian instansi.",
        "Mengadakan orasi terbuka di ruang publik setiap kali terjadi perbedaan kebijakan internal kantor.",
        "Mendahulukan instruksi lisan senior dibanding prosedur baku agar solidaritas korps tetap terjaga.",
        "Menghindari penugasan di daerah rawan konflik agar keselamatan diri dan keluarga tetap terjamin."
      ],
      "answer": 0,
      "trick": "Pola HOTS BKN: Esensi teladan Bung Tomo hari ini adalah keberanian moral membela kebenaran & kedaulatan kepentingan bangsa di bawah tekanan (menolak intervensi terhadap hasil pemeriksaan/kerja).",
      "trap": "Menafsirkan Bung Tomo secara harfiah sebagai 'orasi terbuka' atau 'anti-asing' yang justru keliru konteks ASN.",
      "clue1": "Teladan Bung Tomo: keberanian moral, gelora semangat juang, dan keteguhan membela kebenaran meski ditekan!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "kon-af14",
      "subtest": "TWK",
      "hint": "Teladan Pangeran Diponegoro: keberpihakan kepada rakyat kecil dan perlawanan tegas terhadap praktik korupsi/penyalahgunaan kekuasaan!",
      "stemHtml": "<p class=\"font-medium\">Perlawanan <strong>Pangeran Diponegoro</strong> melawan ketidakadilan pajak dan penyalahgunaan kekuasaan kolonial mewariskan nilai perjuangan yang kuat. Sikap ASN yang paling tepat menerjemahkan keteladanan tersebut dalam tata kelola pemerintahan modern adalah ....</p>",
      "options": [
        "Mendorong transparansi anggaran publik serta menolak segala bentuk pungutan liar yang merugikan masyarakat kecil.",
        "Menghapus seluruh jenis pajak daerah agar masyarakat tidak merasa terbebani secara ekonomi.",
        "Membangun kelompok oposisi internal di kantor untuk menolak setiap kebijakan pimpinan baru.",
        "Menyelesaikan seluruh urusan pelayanan masyarakat tanpa pencatatan administratif agar lebih cepat.",
        "Memprioritaskan pelayanan khusus bagi warga yang berasal dari daerah kelahiran yang sama."
      ],
      "answer": 0,
      "trick": "Pola HOTS BKN: Teladan Diponegoro dalam konteks ASN modern = melawan penyalahgunaan wewenang & pungli melalui transparansi dan keberpihakan pada keadilan rakyat.",
      "trap": "Memilih opsi ekstrem 'menghapus seluruh pajak' padahal pajak sah adalah instrumen pembangunan.",
      "clue1": "Teladan Pangeran Diponegoro: keberpihakan kepada rakyat kecil dan perlawanan tegas terhadap praktik korupsi/penyalahgunaan kekuasaan!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "kon-af15",
      "subtest": "TWK",
      "hint": "Teladan Jenderal Hoegeng: integritas bersih tanpa kompromi, menolak segala bentuk hadiah/gratifikasi terkait jabatan!",
      "stemHtml": "<p class=\"font-medium\"><strong>Jenderal Polisi (Purn.) Hoegeng Iman Santoso</strong> dikenang luas sebagai teladan integritas pejabat negara. Perilaku sehari-hari seorang aparatur sipil yang paling tepat meneladani nilai utama tokoh tersebut adalah ....</p>",
      "options": [
        "Menolak secara tegas bingkisan atau hadiah dari rekanan penyedia barang yang berkaitan dengan jabatan dan melaporkannya jika tidak dapat ditolak langsung.",
        "Menerima hadiah kecil dari mitra kerja sebagai bentuk penghormatan budaya selama nilai barangnya tidak melampaui gaji bulanan.",
        "Meminta rekan satu tim menerima titipan apresiasi dari pemohon layanan agar tidak menimbulkan rasa tidak enak.",
        "Menyumbangkan seluruh pemberian rekanan kepada yayasan sosial tanpa perlu melaporkannya ke unit pengendalian gratifikasi.",
        "Membatasi komunikasi dengan seluruh pihak eksternal agar terhindar dari tuduhan konflik kepentingan."
      ],
      "answer": 0,
      "trick": "Pola HOTS BKN: Inti keteladanan Hoegeng = menolak gratifikasi/hadiah yang berhubungan dengan jabatan (seperti menutup toko bunga istrinya demi mencegah konflik kepentingan) dan mematuhi pelaporan resmi UPG/KPK.",
      "trap": "Tergoda opsi 'menyumbangkan ke yayasan sosial' yang terdengar mulia tapi tetap melanggar aturan pelaporan gratifikasi.",
      "clue1": "Teladan Jenderal Hoegeng: integritas bersih tanpa kompromi, menolak segala bentuk hadiah/gratifikasi terkait jabatan!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "kon-af16",
      "subtest": "TWK",
      "hint": "Teladan Ki Hadjar Dewantara: Ing Ngarsa Sung Tulada, Ing Madya Mangun Karsa, Tut Wuri Handayani + akses pendidikan yang adil!",
      "stemHtml": "<p class=\"font-medium\">Semboyan pendidikan <strong>Ki Hadjar Dewantara</strong> menekankan keteladanan, pemberdayaan, serta pemerataan akses belajar bagi semua golongan. Penerapan nilai tersebut oleh aparatur negara di era digital adalah ....</p>",
      "options": [
        "Memberikan keteladanan etika kerja sekaligus memperluas akses literasi dan layanan publik yang inklusif hingga wilayah tertinggal.",
        "Menyeragamkan seluruh metode belajar siswa di Indonesia tanpa mempertimbangkan keragaman kondisi daerah.",
        "Mengutamakan pembangunan sekolah unggulan hanya di pusat kota agar cepat bersaing secara global.",
        "Mengganti seluruh peran guru dan pembimbing dengan aplikasi otomatis untuk menghemat anggaran.",
        "Membatasi pelatihan peningkatan kompetensi pegawai hanya bagi pejabat struktural tingkat atas."
      ],
      "answer": 0,
      "trick": "Pola HOTS BKN: Kata kunci Ki Hadjar Dewantara = keteladanan (Ing Ngarsa Sung Tulada) + pemerataan akses/inklusi bagi semua golongan tanpa diskriminasi.",
      "trap": "Memilih penyeragaman metode atau fokus pusat kota yang bertentangan dengan semangat keadilan & kemerdekaan belajar.",
      "clue1": "Teladan Ki Hadjar Dewantara: Ing Ngarsa Sung Tulada, Ing Madya Mangun Karsa, Tut Wuri Handayani + akses pendidikan yang adil!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "kon-af17",
      "subtest": "TWK",
      "hint": "Integritas ASN Dilematis: kumpulkan bukti objektif & lapor lewat mekanisme resmi (whistleblowing), bukan sekadar saran informal atau diam!",
      "stemHtml": "<p class=\"font-medium\">Saat memeriksa dokumen pengadaan barang di unit kerja, Anda menemukan indikasi kuat penggelembungan harga yang melibatkan pejabat senior dekat pimpinan. Langkah paling berintegritas dan sesuai tata kelola ASN adalah ....</p>",
      "options": [
        "Mengumpulkan dan mengamankan bukti dokumen objektif yang sah, lalu melaporkannya melalui saluran pelaporan pelanggaran (whistleblowing system) resmi.",
        "Mengusulkan secara lisan di rapat umum agar unit kerja mengadakan audit internal suatu saat nanti tanpa menyebut temuan spesifik.",
        "Mengonfirmasi langsung kepada pejabat senior tersebut dan meminta ia memperbaiki angka laporan sebelum diperiksa pihak luar.",
        "Mengunggah foto dokumen pengadaan tersebut ke media sosial dengan akun anonim agar segera viral dan ditindak.",
        "Tetap menandatangani berita acara serah terima agar proyek tidak terhambat sambil mencatat keberatan pribadi di buku harian."
      ],
      "answer": 0,
      "trick": "Pola HOTS BKN: Integritas ASN = bukti objektif + mekanisme pelaporan resmi (WBS/APIP/Inspektorat). Usul audit lisan tanpa tindak lanjut nyata (B) lemah dan rawan menghilangkan barang bukti; mengunggah ke medsos (D) melanggar rahasia jabatan!",
      "trap": "Memilih opsi B (usul audit internal umum) karena terasa 'aman dan sopan', padahal tidak menindak tegas temuan kecurangan nyata.",
      "clue1": "Integritas ASN Dilematis: kumpulkan bukti objektif & lapor lewat mekanisme resmi (whistleblowing), bukan sekadar saran informal atau diam!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "kon-af18",
      "subtest": "TWK",
      "hint": "Pilihan Pernyataan 1–6 tentang Bela Negara: bedakan unsur Bela Negara UU 23/2019 (cinta tanah air, sadar berbangsa, setia Pancasila, rela berkorban, kemampuan awal) vs kewajiban teknis biasa!",
      "stemHtml": "<p class=\"font-medium\">Perhatikan tindakan warga negara berikut!</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1\"><div>(1) Melawan penyebaran hoaks yang berpotensi memecah belah persatuan bangsa di ruang digital.</div><div>(2) Membayar pajak tepat waktu sesuai ketentuan perundang-undangan untuk membiayai pembangunan nasional.</div><div>(3) Mengikuti pelatihan kesiapsiagaan bencana dan keamanan lingkungan secara sukarela.</div><div>(4) Memboikot seluruh produk impor secara anarkis di pusat perbelanjaan.</div><div>(5) Menggunakan hak pilih secara cerdas tanpa menerima politik uang.</div><div>(6) Menolak bekerja sama dengan warga berbeda suku dalam kegiatan gotong royong.</div></div><p class=\"font-medium\">Tindakan yang merupakan wujud nyata <strong>Bela Negara nonmiliter</strong> ditunjukkan oleh nomor ....</p>",
      "options": [
        "(1), (2), (3), dan (5)",
        "(1), (2), (4), dan (5)",
        "(2), (3), (4), dan (6)",
        "(1), (3), (5), dan (6)",
        "(1), (2), (3), dan (4)"
      ],
      "answer": 0,
      "trick": "Pola HOTS BKN: Eliminasi cepat pernyataan negatif! (4) anarkis → salah (coret B, C, E); (6) diskriminatif → salah (coret D). Langsung tersisa (1), (2), (3), dan (5)!",
      "trap": "Terkecoh kata 'memboikot produk impor' pada (4) tanpa membaca kata 'secara anarkis'.",
      "clue1": "Pilihan Pernyataan 1–6 tentang Bela Negara: bedakan unsur Bela Negara UU 23/2019 (cinta tanah air, sadar berbangsa, setia Pancasila, rela berkorban, kemampuan awal) vs kewajiban teknis biasa!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "kon-af19",
      "subtest": "TWK",
      "hint": "Pilihan Pernyataan 1–6 tentang Urusan Pemerintahan Absolut UU 23/2014: hafalkan 6 urusan absolut pusat = Po-Han-Kam-Yus-Mon-Ag (Politik luar negeri, Pertahanan, Keamanan, Yustisi, Moneter/fiskal nasional, Agama)!",
      "stemHtml": "<p class=\"font-medium\">Perhatikan daftar urusan pemerintahan berikut!</p><div class=\"bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm space-y-1\"><div>(1) Politik luar negeri</div><div>(2) Pendidikan dasar dan menengah</div><div>(3) Moneter dan fiskal nasional</div><div>(4) Kesehatan masyarakat daerah</div><div>(5) Yustisi dan peradilan</div><div>(6) Pekerjaan umum dan penataan ruang</div></div><p class=\"font-medium\">Urusan pemerintahan <strong>absolut</strong> yang sepenuhnya menjadi kewenangan Pemerintah Pusat dalam sistem NKRI ditunjukkan oleh nomor ....</p>",
      "options": [
        "(1), (3), dan (5)",
        "(1), (2), dan (3)",
        "(2), (4), dan (6)",
        "(1), (4), dan (5)",
        "(3), (5), dan (6)"
      ],
      "answer": 0,
      "trick": "Pola HOTS BKN: Jembatan keledai 6 Urusan Absolut Pusat (UU 23/2014) = Po-Han-Kam-Yus-Mon-Ag → (1) Politik luar negeri, (3) Moneter & fiskal nasional, (5) Yustisi! Sedangkan (2), (4), (6) adalah urusan konkuren wajib pelayanan dasar.",
      "trap": "Mengira pendidikan atau penataan ruang termasuk urusan absolut pusat.",
      "clue1": "Pilihan Pernyataan 1–6 tentang Urusan Pemerintahan Absolut UU 23/2014: hafalkan 6 urusan absolut pusat = Po-Han-Kam-Yus-Mon-Ag (Politik luar negeri, Pertahanan, Keamanan, Yustisi, Moneter/fiskal nasional, Agama)!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "kon-af20",
      "subtest": "TWK",
      "hint": "Teladan Moh. Hatta: integritas keuangan negara, kesederhanaan, dan pemisahan tegas antara uang pribadi dengan anggaran negara!",
      "stemHtml": "<p class=\"font-medium\">Mohammad Hatta dikenal sangat disiplin memisahkan keperluan pribadi dari fasilitas negara, termasuk mengembalikan sisa dana operasional perjalanan dinas yang tidak terpakai ke kas negara. Prinsip keteladanan tersebut paling tepat diwujudkan ASN saat ini dalam bentuk ....</p>",
      "options": [
        "Mempertanggungjawabkan biaya perjalanan dinas sesuai pengeluaran riil (at cost) dan menyetorkan kembali kelebihan dana ke kas negara.",
        "Menghabiskan seluruh pagu anggaran perjalanan dinas yang tersedia agar realisasi serapan anggaran unit kerja mencapai 100 persen.",
        "Menggunakan sisa dana operasional kantor untuk acara rekreasi tim tanpa mengubah pos laporan keuangan.",
        "Menolak seluruh penugasan perjalanan dinas luar kota demi menghemat anggaran kementerian.",
        "Menyerahkan seluruh bukti kuitansi kosong kepada bendahara agar proses administrasi lebih ringkas."
      ],
      "answer": 0,
      "trick": "Teladan Bung Hatta = akuntabilitas riil (at cost) dan efisiensi belanja negara tanpa mark-up maupun mengejar serapan semu.",
      "trap": "Terkecoh logika birokrasi keliru 'menghabiskan pagu agar serapan 100%' (opsi B).",
      "clue1": "Teladan Moh. Hatta: integritas keuangan negara, kesederhanaan, dan pemisahan tegas antara uang pribadi dengan anggaran negara!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "kon-h21",
      "subtest": "TWK",
      "hint": "Bedakan 3 hak pengawasan DPR (Pasal 20A UUD 1945): Interpelasi (meminta keterangan), Angket (menyelidiki dugaan pelanggaran UU), Menyatakan Pendapat (tindak lanjut/keadaan luar biasa)!",
      "stemHtml": "<p class=\"font-medium\">DPR mencurigai adanya kebijakan strategis pemerintah di bidang impor pangan yang bertentangan dengan undang-undang serta berdampak luas pada petani nasional. Untuk melakukan <strong>penyelidikan</strong> resmi termasuk memanggil saksi dan memeriksa dokumen, hak konstitusional yang tepat digunakan DPR adalah ....</p>",
      "options": [
        "Hak Angket",
        "Hak Interpelasi",
        "Hak Menyatakan Pendapat",
        "Hak Imunitas",
        "Hak Inisiatif"
      ],
      "answer": 0,
      "trick": "Kata kunci: 'penyelidikan atas dugaan pelanggaran undang-undang' = Hak Angket! (Hak Interpelasi hanya meminta keterangan kebijakan; Hak Menyatakan Pendapat adalah sikap politik lanjutan/pemakzulan).",
      "trap": "Tertukar antara Hak Angket (penyelidikan) dan Hak Interpelasi (meminta keterangan).",
      "clue1": "Bedakan 3 hak pengawasan DPR (Pasal 20A UUD 1945): Interpelasi (meminta keterangan), Angket (menyelidiki dugaan pelanggaran UU), Menyatakan Pendapat (tindak lanjut/keadaan luar biasa)!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "kon-h22",
      "subtest": "TWK",
      "hint": "Pahami pembagian peran pengawasan keuangan negara: BPK (pemeriksa eksternal independen, Pasal 23E), APIP/Inspektorat (pengawas internal), KPK (penegak hukum tindak pidana korupsi)!",
      "stemHtml": "<p class=\"font-medium\">Dalam sistem tata kelola keuangan negara berdasarkan UUD NRI Tahun 1945, perbedaan mendasar antara kedudukan <strong>BPK</strong> dengan <strong>Inspektorat Jenderal/APIP</strong> adalah ....</p>",
      "options": [
        "BPK merupakan lembaga negara pemeriksa eksternal yang bebas dan mandiri, sedangkan Inspektorat merupakan aparat pengawasan internal di bawah pimpinan kementerian/daerah.",
        "BPK hanya berwenang memeriksa anggaran pemerintah pusat, sedangkan Inspektorat memeriksa seluruh anggaran pemerintah daerah.",
        "BPK berwenang menjatuhkan vonis pidana penjara bagi pelaku korupsi anggaran, sedangkan Inspektorat hanya memberi teguran lisan.",
        "BPK berada di bawah koordinasi Presiden sebagai kepala pemerintahan, sedangkan Inspektorat bertanggung jawab langsung kepada DPR.",
        "BPK memeriksa aspek ketaatan hukum semata, sedangkan Inspektorat berwenang menetapkan opini Wajar Tanpa Pengecualian (WTP)."
      ],
      "answer": 0,
      "trick": "Pasal 23E UUD 1945: BPK = pemeriksa eksternal yang bebas dan mandiri (melaporkan hasil ke DPR, DPD, DPRD) serta pemberi opini LK. APIP/Inspektorat = pengawasan internal di lingkungan eksekutif!",
      "trap": "Mengira BPK berwenang memvonis pidana atau hanya memeriksa pemerintah pusat.",
      "clue1": "Pahami pembagian peran pengawasan keuangan negara: BPK (pemeriksa eksternal independen, Pasal 23E), APIP/Inspektorat (pengawas internal), KPK (penegak hukum tindak pidana korupsi)!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "kon-h23",
      "subtest": "TWK",
      "hint": "Bedakan istilah ancaman integrasi sosial: Etnosentrisme (menilai budaya lain pakai standar budaya sendiri), Chauvinisme (cinta tanah air berlebihan merendahkan bangsa lain), Primordialisme (fanatisme ikatan asal)!",
      "stemHtml": "<p class=\"font-medium\">Seorang pejabat daerah menilai kebiasaan musyawarah adat warga pendatang sebagai praktik yang terbelakang hanya karena berbeda dengan tradisi daerah asalnya, lalu menjadikannya alasan untuk membatasi partisipasi mereka. Sikap pejabat tersebut paling tepat dikategorikan sebagai ....</p>",
      "options": [
        "Etnosentrisme",
        "Chauvinisme",
        "Ekstremisme ideologi",
        "Patriotisme sempit",
        "Hedonisme birokrasi"
      ],
      "answer": 0,
      "trick": "Kunci pembeda: menilai dan merendahkan budaya kelompok lain dengan tolok ukur budaya sendiri = Etnosentrisme! (Chauvinisme skalanya antarbangsa/negara, bukan antarsuku/budaya lokal).",
      "trap": "Tertukar antara Etnosentrisme (antarbudaya/etnis) dan Chauvinisme (antarnegara).",
      "clue1": "Bedakan istilah ancaman integrasi sosial: Etnosentrisme (menilai budaya lain pakai standar budaya sendiri), Chauvinisme (cinta tanah air berlebihan merendahkan bangsa lain), Primordialisme (fanatisme ikatan asal)!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "kon-h24",
      "subtest": "TWK",
      "hint": "Gunakan asas hierarki perundang-undangan UU 12/2011 (Lex Superior Derogat Legi Inferiori) & uji materiil (MA untuk di bawah UU, MK untuk UU terhadap UUD)!",
      "stemHtml": "<p class=\"font-medium\">Sebuah Peraturan Daerah (Perda) tentang retribusi usaha dinilai bertentangan dengan Peraturan Pemerintah (PP) yang lebih tinggi sehingga merugikan pelaku UMKM setempat. Lembaga peradilan yang berwenang melakukan <strong>uji materiil (judicial review)</strong> terhadap Perda tersebut adalah ....</p>",
      "options": [
        "Mahkamah Agung (MA)",
        "Mahkamah Konstitusi (MK)",
        "Pengadilan Tata Usaha Negara (PTUN)",
        "Dewan Perwakilan Daerah (DPD)",
        "Komisi Yudisial (KY)"
      ],
      "answer": 0,
      "trick": "Pasal 24A ayat (1) UUD 1945: Pengujian peraturan perundang-undangan DI BAWAH UU (PP, Perpres, Perda) terhadap peraturan di atasnya adalah kewenangan Mahkamah Agung (MA)! MK hanya menguji UU terhadap UUD 1945.",
      "trap": "Langsung menjawab Mahkamah Konstitusi setiap melihat istilah 'judicial review / uji materiil'.",
      "clue1": "Gunakan asas hierarki perundang-undangan UU 12/2011 (Lex Superior Derogat Legi Inferiori) & uji materiil (MA untuk di bawah UU, MK untuk UU terhadap UUD)!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    },
    {
      "id": "kon-h25",
      "subtest": "TWK",
      "hint": "Analisis Pasal 33 ayat (4) UUD 1945 (Demokrasi Ekonomi): perhatikan keseimbangan efisiensi berkeadilan, berkelanjutan, berwawasan lingkungan, dan kemandirian!",
      "stemHtml": "<p class=\"font-medium\">Sebuah proyek investasi tambang bernilai triliunan rupiah menawarkan percepatan pendapatan asli daerah secara instan, namun kajian lingkungan menunjukkan proyek tersebut merusak sumber air bersih warga dan mematikan usaha pertanian lokal. Berdasarkan prinsip <strong>Pasal 33 ayat (4) UUD NRI Tahun 1945</strong>, keputusan kebijakan paling tepat adalah ....</p>",
      "options": [
        "Menolak atau menunda izin proyek hingga terpenuhi syarat keberlanjutan lingkungan, keadilan ekonomi warga lokal, dan kemandirian daerah.",
        "Tetap menyetujui izin proyek secara penuh demi mengejar pertumbuhan ekonomi tertinggi, lalu membagikan kompensasi tunai sesaat.",
        "Menyerahkan seluruh keputusan investasi kepada mekanisme pasar bebas tanpa campur tangan regulasi pemerintah daerah.",
        "Menutup seluruh peluang investasi swasta di daerah tersebut agar lingkungan tidak berubah sama sekali.",
        "Mengizinkan proyek berjalan terlebih dahulu sambil menyusun analisis dampak lingkungan di tahun kedua operasi."
      ],
      "answer": 0,
      "trick": "Pasal 33 ayat (4) UUD 1945 menegaskan demokrasi ekonomi berprinsip kebersamaan, efisiensi berkeadilan, berkelanjutan, berwawasan lingkungan, dan kemandirian—bukan pertumbuhan instan yang merusak rakyat maupun anti-investasi mutlak.",
      "trap": "Memilih opsi kompensasi tunai sesaat (B) atau anti-investasi total (D).",
      "clue1": "Analisis Pasal 33 ayat (4) UUD 1945 (Demokrasi Ekonomi): perhatikan keseimbangan efisiensi berkeadilan, berkelanjutan, berwawasan lingkungan, dan kemandirian!",
      "clue2": "Bedakan inti konsep yang ditanya (Integritas vs Nasionalisme vs Bela Negara vs Empat Konsensus / EYD V), lalu coret opsi yang keluar konteks."
    }
  ],
  "tkp-pelayanan": [
    {
      "id": "tkp-pv2-01",
      "subtest": "TKP",
      "clue1": "Identifikasi posisi Anda sebagai petugas loket saat ada warga kecewa karena sistem antrean melambat.",
      "clue2": "Coret opsi yang membela diri secara kaku atau menyuruh pulang tanpa solusi; bandingkan dua opsi paling solutif.",
      "hint": "Skor 5 Pelayanan Publik: empati + informasi jujur + solusi nyata yang tetap patuh SOP.",
      "stemHtml": "<p class=\"font-medium\">Menjelang jam istirahat, antrean loket layanan kependudukan masih panjang karena server sempat melambat selama 20 menit. Seorang warga mulai mengeluh keras dan merekam suasana ruangan dengan ponselnya. Sikap Anda adalah...</p>",
      "options": [
        "Menyapa warga tersebut dengan tenang, menyampaikan permohonan maaf atas keterlambatan sistem, menjelaskan perkiraan waktu layanan, dan langsung memproses antrean secara tertib.",
        "Meminta warga tersebut berhenti merekam terlebih dahulu agar tidak mengganggu kenyamanan pemohon lain di ruang tunggu.",
        "Melanjutkan pemrosesan berkas di meja tanpa menanggapi keluhan agar antrean dapat segera berkurang.",
        "Menjelaskan bahwa gangguan server berasal dari pusat sehingga bukan kesalahan petugas loket.",
        "Mengajak warga tersebut ke ruang pengaduan agar menyampaikan keluhannya secara tertulis kepada atasan."
      ],
      "scores": [
        5,
        2,
        3,
        1,
        4
      ],
      "trick": "[Pelayanan Publik] Skor 5 (A): respons cepat, empatik, transparan soal estimasi waktu, dan tetap fokus menuntaskan layanan. Skor 4 (E) sopan namun mengalihkan keluhan ke ruang lain tanpa meredakan antrean utama.",
      "trap": "Memilih E (mengajak ke ruang pengaduan) padahal di depan loket warga butuh kepastian layanan cepat & komunikasi tenang."
    },
    {
      "id": "tkp-pv2-02",
      "subtest": "TKP",
      "clue1": "Pola Al Faiz TO #2 No. 82 (Jejaring Kerja): rekan baru pasif dalam diskusi tim lintas bagian.",
      "clue2": "Bandingkan pendekatan personal yang membangun kepercayaan diri (Skor 5) vs langsung menodongnya di depan forum (Skor 4).",
      "hint": "Jejaring kerja terbaik membangun ruang kolaborasi yang aman dan mendorong peran aktif secara personal.",
      "stemHtml": "<p class=\"font-medium\">Rekan baru yang bergabung di tim lintas unit tampak selalu diam saat rapat koordinasi karena belum terbiasa bekerja lintas bidang, padahal idenya dibutuhkan untuk menyinkronkan data. Sebagai anggota senior, sikap Anda adalah...</p>",
      "options": [
        "Mengajaknya berdiskusi secara personal di luar rapat untuk memahami kendalanya, memberi masukan membangun, dan mendorongnya lebih percaya diri menyampaikan gagasan.",
        "Memberinya giliran berbicara pada rapat berikutnya dengan pertanyaan sederhana agar ia mulai terbiasa.",
        "Membantu menyampaikan gagasan tertulis darinya di dalam rapat agar masukannya tetap terdengar tim.",
        "Menyarankannya mencatat jalannya rapat lebih dulu sampai ia benar-benar memahami alur kerja tim.",
        "Memintanya menghadiri lebih banyak rapat kecil agar segera terbiasa berbicara di depan umum."
      ],
      "scores": [
        5,
        4,
        3,
        1,
        2
      ],
      "trick": "[Jejaring Kerja] Skor 5 (A): proaktif membangun kedekatan personal untuk menggali akar kendala & menumbuhkan kepercayaan diri sehingga kolaborasi jangka panjang berjalan optimal. Skor 4 (B) baik namun belum menggali akar hambatannya.",
      "trap": "Memilih C (mewakili bicara) yang hanya membantu sesaat tapi tidak memandirikan rekan baru dalam tim."
    },
    {
      "id": "tkp-pv2-03",
      "subtest": "TKP",
      "clue1": "Fokus pada kelompok rentan (lansia/disabilitas) yang mengalami kesulitan memahami formulir layanan digital.",
      "clue2": "Skor 5 memastikan warga rentan terlayani tuntas sambil tetap menjaga keadilan antrean.",
      "hint": "Jangan sekadar menunjuk papan panduan atau menyuruhnya minta tolong keluarga di rumah.",
      "stemHtml": "<p class=\"font-medium\">Seorang warga lanjut usia datang sendiri ke kantor layanan dan kebingungan mengisi formulir pendaftaran berbasis tablet yang disediakan di lobi, sementara beberapa pemohon lain juga sedang menunggu. Sikap Anda adalah...</p>",
      "options": [
        "Mendampingi lansia tersebut mengisi formulir langkah demi langkah dengan bahasa sederhana hingga selesai sambil tetap mengatur antrean lain dengan ramah.",
        "Meminta petugas keamanan di pintu masuk untuk membantu mengisikan formulir warga tersebut.",
        "Menunjukkan poster petunjuk pengisian formulir yang terpasang di dinding agar ia dapat membacanya perlahan.",
        "Menyarankan warga tersebut datang kembali bersama anggota keluarganya yang lebih paham penggunaan tablet.",
        "Mengambil alih tablet dan mengisikan seluruh data tanpa perlu menjelaskan tahapan pengisiannya."
      ],
      "scores": [
        5,
        4,
        2,
        1,
        3
      ],
      "trick": "[Pelayanan Publik] Skor 5 (A): ramah, empatik pada kelompok rentan, membantu langsung dengan bahasa mudah dipahami tanpa mengabaikan ketertiban layanan. Skor 4 (B) baik tapi melimpahkan tanggung jawab pelayanan inti ke satpam.",
      "trap": "Memilih E (mengisikan tanpa menjelaskan) — lebih cepat, tetapi kurang menghargai kemandirian & pemahaman pemohon."
    },
    {
      "id": "tkp-pv2-04",
      "subtest": "TKP",
      "clue1": "Kasus Jejaring Kerja eksternal: mitra dari instansi lain terlambat mengirim data yang menjadi bahan laporan gabungan.",
      "clue2": "Cari opsi yang aktif menjembatani komunikasi & mencari solusi bersama, bukan sekadar menunggu atau langsung menyalahkan.",
      "hint": "Kolaborasi lintas instansi menuntut komunikasi proaktif dan pemecahan hambatan bersama.",
      "stemHtml": "<p class=\"font-medium\">Dua hari sebelum tenggat laporan lintas instansi, data pendukung dari dinas mitra belum juga dikirim sehingga penyusunan laporan bersama terhambat. Sikap Anda sebagai koordinator penyusun adalah...</p>",
      "options": [
        "Menghubungi narahubung dinas mitra secara persuasif untuk menanyakan kendala mereka, menawarkan bantuan penyelarasan format data, dan menyepakati jadwal kirim paling lambat.",
        "Mengirimkan surat pengingat resmi agar ada bukti tertulis bahwa keterlambatan bukan dari pihak instansi Anda.",
        "Melaporkan keterlambatan tersebut kepada atasan agar atasan langsung menegur kepala dinas mitra.",
        "Menyusun bagian laporan yang sudah tersedia sambil menunggu data dari dinas mitra dikirimkan.",
        "Menggunakan data perkiraan tahun lalu sementara waktu agar laporan tetap bisa selesai tepat waktu."
      ],
      "scores": [
        5,
        3,
        2,
        4,
        1
      ],
      "trick": "[Jejaring Kerja] Skor 5 (A): proaktif membuka dialog, membantu menyelesaikan kendala teknis mitra, dan mengunci komitmen jadwal bersama. Skor 4 (D) produktif tapi pasif terhadap kemacetan koordinasi mitra.",
      "trap": "Memilih B (surat pengingat demi bukti aman) yang terkesan defensif alih-alih kolaboratif."
    },
    {
      "id": "tkp-pv2-05",
      "subtest": "TKP",
      "clue1": "Pelayanan Publik: warga meminta percepatan izin di luar antrean dengan alasan tiket pesawatnya berangkat sore ini.",
      "clue2": "Jaga keadilan seluruh pemohon TANPA bersikap dingin — berikan penjelasan jelas dan cek jalur percepatan resmi jika ada.",
      "hint": "Pelayanan publik tanpa pamrih berarti adil bagi semua pemohon sambil tetap empatik.",
      "stemHtml": "<p class=\"font-medium\">Seorang pemohon meminta berkas perizinannya didahulukan dari antrean panjang dengan alasan harus mengejar penerbangan sore ini. Ia menawarkan uang terima kasih agar prosesnya dipercepat. Sikap Anda adalah...</p>",
      "options": [
        "Menolak uang tersebut dengan sopan, menjelaskan bahwa semua pemohon dilayani sesuai urutan, lalu membantu memeriksa kelengkapan berkasnya lebih awal agar saat gilirannya tiba proses berlangsung cepat tanpa kendala.",
        "Menolak uang dan memintanya tetap menunggu sesuai nomor antrean seperti pemohon lainnya tanpa perlakuan tambahan.",
        "Menyarankannya mengajukan permohonan melalui layanan daring agar tidak perlu menunggu antrean fisik.",
        "Melaporkan upaya pemberian uang tersebut kepada atasan dan menunda pemrosesan berkasnya.",
        "Menjelaskan secara singkat bahwa petugas dilarang menerima imbalan lalu memanggil nomor antrean berikutnya."
      ],
      "scores": [
        5,
        4,
        3,
        1,
        2
      ],
      "trick": "[Pelayanan Publik] Skor 5 (A): tegas menolak imbalan (integritas), tetap adil pada antrean, sekaligus proaktif membantu cek kelengkapan berkas supaya tidak bolak-balik saat gilirannya. Skor 4 (B) benar namun kurang memberi nilai tambah pelayanan.",
      "trap": "Memilih B karena terlihat paling kaku mengikuti aturan, padahal A juga 100% patuh aturan namun jauh lebih solutif."
    },
    {
      "id": "tkp-pv2-06",
      "subtest": "TKP",
      "clue1": "Kasus Jejaring Kerja: terjadi kesalahpahaman pembagian tugas antara tim Anda dan tim bagian lain dalam kegiatan bersama.",
      "clue2": "Skor 5 langsung memfasilitasi pertemuan klarifikasi untuk menyamakan persepsi tanpa menyalahkan.",
      "hint": "Hindari saling melempar tanggung jawab lewat pesan grup yang memicu ketegangan.",
      "stemHtml": "<p class=\"font-medium\">Dalam persiapan pameran layanan publik, terjadi tumpang tindih pekerjaan antara tim Anda dan tim humas sehingga beberapa perlengkapan penting justru belum disiapkan. Sikap Anda adalah...</p>",
      "options": [
        "Mengajak perwakilan tim humas berdiskusi singkat untuk memetakan ulang daftar tugas yang belum dikerjakan dan membaginya secara jelas bersama-sama.",
        "Segera mengerjakan kekurangan perlengkapan tersebut bersama tim Anda agar acara tetap berjalan lancar.",
        "Memeriksa kembali surat keputusan panitia lalu mengirimkannya ke grup koordinasi agar masing-masing tahu batas tugasnya.",
        "Melaporkan ketidakjelasan pembagian tugas tersebut kepada ketua panitia untuk menunggu arahan baru.",
        "Memfokuskan tim Anda hanya pada tugas inti yang tertulis agar tidak kembali terjadi tumpang tindih."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Jejaring Kerja] Skor 5 (A): langsung membangun dialog konstruktif untuk menyelaraskan pembagian peran bersama mitra internal. Skor 4 (B) sigap membantu tapi tidak membereskan akar miskomunikasi antartim.",
      "trap": "Memilih B (langsung kerjakan sendiri) yang tampak heroik tetapi membiarkan celah koordinasi antartim tetap terbuka."
    },
    {
      "id": "tkp-pv2-07",
      "subtest": "TKP",
      "clue1": "Pelayanan Publik: ada keluhan negatif tentang prosedur layanan instansi Anda yang mulai ramai dibahas di kolom komentar media sosial resmi.",
      "clue2": "Pola Al Faiz TO #1 No. 66/73: verifikasi fakta + tanggapi transparan & sopan + perbaiki layanan secara terukur!",
      "hint": "Jangan menghapus komentar kritik atau berdebat defensif di ruang publik.",
      "stemHtml": "<p class=\"font-medium\">Sebagai admin layanan informasi instansi, Anda melihat keluhan seorang warga di kolom komentar media sosial resmi mengenai lamanya penerbitan surat keterangan, dan komentar tersebut mulai ditanggapi ramai oleh warganet lain. Sikap Anda adalah...</p>",
      "options": [
        "Menanggapi komentar dengan sopan dan empatik, meminta nomor registrasi melalui pesan pribadi untuk menelusuri berkasnya, lalu berkoordinasi dengan unit terkait agar segera dituntaskan dan dilaporkan perkembangannya.",
        "Menjelaskan standar waktu pelayanan resmi di kolom komentar agar warganet lain memahami alur yang berlaku.",
        "Meneruskan tangkapan layar keluhan tersebut kepada kepala bidang pelayanan untuk ditindaklanjuti.",
        "Menghubungi pelapor lewat pesan pribadi tanpa membalas di kolom komentar agar diskusi publik segera mereda.",
        "Menonaktifkan sementara kolom komentar pada unggahan tersebut sampai keluhan selesai diperiksa."
      ],
      "scores": [
        5,
        3,
        4,
        2,
        1
      ],
      "trick": "[Pelayanan Publik] Skor 5 (A): respons publik yang transparan & ramah, verifikasi data secara aman (DM), koordinasi tuntas ke unit terkait, dan memberi kepastian tindak lanjut. Skor 4 (C) baik tapi memperlambat respons awal ke publik.",
      "trap": "Memilih B (menjelaskan SOP di komentar) yang terasa defensif tanpa menyelesaikan kasus nyata si pelapor."
    },
    {
      "id": "tkp-pv2-08",
      "subtest": "TKP",
      "clue1": "Pelayanan Publik (perbaikan berkesinambungan · 674/2026): banyak pemohon berulang kali salah membawa dokumen persyaratan.",
      "clue2": "Cari opsi yang memperbaiki akar masalah secara berkelanjutan, bukan cuma mengulang teguran ke pemohon.",
      "hint": "KepmenPANRB 674/2026 menekankan \"upaya memperbaiki kualitas pelayanan secara berkesinambungan\".",
      "stemHtml": "<p class=\"font-medium\">Dalam sebulan terakhir, hampir sepertiga pemohon harus pulang kembali karena keliru memahami daftar dokumen persyaratan yang tertulis terlalu teknis di papan pengumuman. Sikap Anda adalah...</p>",
      "options": [
        "Mengusulkan kepada atasan pembaruan infografis persyaratan dengan bahasa sederhana, contoh visual dokumen, dan daftar cek daring agar pemohon mudah memahaminya sebelum datang.",
        "Menjelaskan ulang secara sabar setiap kali ada pemohon yang membawa berkas kurang lengkap di loket.",
        "Mencatat kendala tersebut dalam laporan evaluasi bulanan agar dapat dibahas pada rapat pimpinan berikutnya.",
        "Membuat catatan ringkas pribadi di meja loket untuk ditunjukkan kepada warga yang bertanya langsung.",
        "Meminta pemohon membaca papan pengumuman dengan lebih teliti sebelum mengambil nomor antrean."
      ],
      "scores": [
        5,
        3,
        4,
        2,
        1
      ],
      "trick": "[Pelayanan Publik] Skor 5 (A): inisiatif perbaikan sistemik berkelanjutan (infografis sederhana + contoh visual + cek daring) untuk menyelesaikan akar masalah bagi seluruh warga. Skor 4 (C) baik namun masih pasif menunggu rapat.",
      "trap": "Memilih B (sabar menjelaskan ulang satu per satu) — baik secara sikap, tapi tidak memperbaiki akar masalah layanan."
    },
    {
      "id": "tkp-pv2-09",
      "subtest": "TKP",
      "clue1": "Jejaring Kerja: Anda baru dipindahtugaskan ke unit kerja baru yang pola komunikasinya jauh lebih formal dibanding unit lama Anda.",
      "clue2": "Skor 5 aktif beradaptasi, membangun relasi lintas rekan, dan menyelaraskan gaya komunikasi kerja.",
      "hint": "Jangan menunggu didekati terlebih dahulu dan jangan memaksakan gaya unit lama.",
      "stemHtml": "<p class=\"font-medium\">Anda baru dimutasi ke bidang baru yang memiliki ritme kerja cepat dan budaya koordinasi sangat terstruktur, berbeda jauh dari unit kerja Anda sebelumnya. Sikap Anda pada minggu pertama adalah...</p>",
      "options": [
        "Proaktif memperkenalkan diri kepada rekan lintas seksi, mempelajari alur koordinasi yang berlaku, dan menyesuaikan gaya komunikasi agar cepat menyatu dalam kerja tim.",
        "Mempelajari dokumen standar operasional prosedur unit baru secara mandiri sebelum banyak berinteraksi.",
        "Mengamati pola kerja rekan-rekan baru terlebih dahulu sambil menyelesaikan tugas yang diberikan atasan.",
        "Mengusulkan langsung pola komunikasi santai dari unit lama Anda agar suasana kerja terasa lebih cair.",
        "Berfokus membangun kedekatan dengan satu atau dua rekan yang paling sering bekerja langsung dengan Anda."
      ],
      "scores": [
        5,
        3,
        4,
        1,
        2
      ],
      "trick": "[Jejaring Kerja] Skor 5 (A): proaktif membuka jejaring internal, menghormati budaya unit baru, dan cepat beradaptasi dalam kolaborasi tim. Skor 4 (C) aman tetapi cenderung pasif.",
      "trap": "Memilih B (fokus baca SOP sendiri) yang kurang membangun jejaring kerja aktif dengan rekan baru."
    },
    {
      "id": "tkp-pv2-10",
      "subtest": "TKP",
      "clue1": "Pelayanan Publik: 5 menit sebelum loket tutup, warga dari desa jauh tiba dengan berkas lengkap setelah menempuh perjalanan 2 jam.",
      "clue2": "Cek keseimbangan antara jam layanan dan empati: masih dalam jam operasional (5 menit sebelum tutup) → layani tuntas dengan ramah!",
      "hint": "Jangan menolak warga yang masih datang di dalam jam operasional resmi.",
      "stemHtml": "<p class=\"font-medium\">Lima menit sebelum loket pelayanan ditutup, seorang warga dari kecamatan terjauh datang dengan berkas lengkap untuk mengurus surat rujukan layanan kesehatan yang mendesak. Sikap Anda adalah...</p>",
      "options": [
        "Tetap menerima dan memproses berkas warga tersebut dengan ramah hingga tuntas meskipun penyelesaiannya sedikit melewati jam tutup loket.",
        "Menerima berkasnya hari ini dan menjanjikan suratnya dapat diambil pada hari kerja berikutnya.",
        "Memeriksa kelengkapan berkasnya terlebih dahulu, lalu memintanya datang paling pagi besok agar langsung diproses.",
        "Menjelaskan bahwa waktu layanan tersisa lima menit sehingga proses baru dapat dilakukan besok pagi.",
        "Meminta izin kepada rekan kerja yang masih lembur untuk menggantikan Anda melayani warga tersebut."
      ],
      "scores": [
        5,
        4,
        3,
        1,
        2
      ],
      "trick": "[Pelayanan Publik] Skor 5 (A): datang masih dalam jam layanan + berkas lengkap + kebutuhan mendesak → wujud pelayanan tanpa pamrih adalah menuntaskan layanan hari itu juga dengan ramah. Skor 4 (B) membantu tapi memaksa warga menempuh perjalanan jauh dua kali.",
      "trap": "Memilih B atau C dengan alasan menjaga ketepatan jam pulang kantor."
    },
    {
      "id": "tkp-pv2-11",
      "subtest": "TKP",
      "clue1": "Jejaring Kerja: Anda diminta memimpin tim proyek yang anggotanya berasal dari 3 unit berbeda dan belum saling mengenal.",
      "clue2": "Skor 5 membangun tujuan bersama, komunikasi terbuka, dan peran yang jelas sejak awal.",
      "hint": "Kolaborasi kuat dimulai dari kesamaan tujuan dan rasa memiliki di semua anggota.",
      "stemHtml": "<p class=\"font-medium\">Anda ditunjuk memimpin tim lintas bagian beranggotakan pegawai dari tiga bidang yang belum pernah bekerja sama sebelumnya untuk menyelesaikan program dalam dua bulan. Langkah awal yang paling tepat Anda lakukan adalah...</p>",
      "options": [
        "Mengadakan pertemuan awal untuk saling mengenal, menyepakati tujuan bersama, memetakan keahlian tiap anggota, dan membuka kanal komunikasi rutin yang inklusif.",
        "Langsung membagikan rincian tugas beserta tenggat waktu melalui dokumen tertulis agar pekerjaan segera dimulai.",
        "Meminta masing-masing perwakilan bidang menyusun rencana kerjanya sendiri lalu menggabungkannya di akhir bulan.",
        "Menunjuk anggota paling senior dari setiap bidang sebagai pengawas agar disiplin kerja terjaga.",
        "Menunggu arahan teknis terperinci dari pimpinan sebelum mempertemukan seluruh anggota tim."
      ],
      "scores": [
        5,
        4,
        2,
        3,
        1
      ],
      "trick": "[Jejaring Kerja] Skor 5 (A): membangun fondasi kolaborasi (trust, tujuan bersama, pemetaan keahlian, komunikasi inklusif) sehingga semua pihak berperan aktif. Skor 4 (B) cepat tetapi melewatkan penyelarasan kolaboratif tim lintas unit.",
      "trap": "Memilih B karena terlihat paling efisien, padahal tim lintas unit yang belum saling kenal rawan jalan sendiri-sendiri."
    },
    {
      "id": "tkp-pv2-12",
      "subtest": "TKP",
      "clue1": "Pelayanan Publik: Anda mengetahui ada kesalahan cetak nama pada dokumen resmi yang sudah sempat diserahkan kepada warga.",
      "clue2": "Jangan menunggu warga komplain! Proaktif hubungi, minta maaf jujur, dan perbaiki tanpa biaya atau antrean ulang.",
      "hint": "Akuntabilitas dan kecepatan memperbaiki kekeliruan menunjukkan standar pelayanan terbaik.",
      "stemHtml": "<p class=\"font-medium\">Setelah pemohon meninggalkan kantor, Anda baru menyadari terdapat kesalahan satu huruf pada penulisan nama di surat keterangan resmi yang baru saja Anda serahkan. Nomor kontak pemohon tercatat di berkas pendaftaran. Sikap Anda adalah...</p>",
      "options": [
        "Segera menghubungi pemohon untuk meminta maaf secara jujur, langsung mencetak ulang dokumen yang benar, dan memfasilitasi penyerahannya tanpa perlu mengantre kembali.",
        "Mencetak ulang dokumen yang benar terlebih dahulu lalu menunggu pemohon datang kembali apabila ia menyadari kesalahannya.",
        "Menghubungi pemohon dan memintanya datang membawa surat lama untuk didaftarkan perbaikan di loket besok.",
        "Melaporkan kesalahan tersebut kepada atasan terlebih dahulu sebelum memutuskan perlu menghubungi pemohon atau tidak.",
        "Membiarkannya karena kesalahan satu huruf dianggap tidak terlalu memengaruhi keabsahan isi surat."
      ],
      "scores": [
        5,
        3,
        4,
        2,
        1
      ],
      "trick": "[Pelayanan Publik] Skor 5 (A): proaktif menghubungi, mengakui kekeliruan jujur, langsung memperbaiki, dan tidak membebani warga antre ulang. Skor 4 (C) bertanggung jawab namun masih menyulitkan warga mendaftar ulang.",
      "trap": "Memilih D (lapor atasan dulu baru hubungi) padahal menunda kontak membuat warga telanjur menggunakan surat yang keliru."
    },
    {
      "id": "tkp-pv2-13",
      "subtest": "TKP",
      "clue1": "Jejaring Kerja: seorang mitra dari komunitas lokal memberikan masukan kritis yang agak tajam terhadap rancangan program instansi Anda.",
      "clue2": "Terima masukan dengan terbuka, hargai perspektif lapangan, dan olah bersama untuk menyempurnakan program.",
      "hint": "Kritik dari mitra eksternal adalah bahan emas untuk memperbaiki relevansi program.",
      "stemHtml": "<p class=\"font-medium\">Dalam rapat konsultasi publik, perwakilan komunitas warga menyampaikan kritik tajam bahwa rancangan program instansi Anda kurang menyentuh kebutuhan lapangan. Sikap Anda sebagai anggota tim perancang adalah...</p>",
      "options": [
        "Mendengarkan masukannya dengan terbuka, mengapresiasi sudut pandang lapangan tersebut, mencatat poin kunci, dan mengajaknya berdiskusi untuk menyempurnakan rancangan program.",
        "Menjelaskan dasar kajian akademis yang telah digunakan tim agar perwakilan komunitas memahami alasan penyusunan program.",
        "Mencatat kritik tersebut dalam notula rapat tanpa memberikan tanggapan langsung agar diskusi tetap kondusif.",
        "Menyampaikan bahwa masukan komunitas akan dipertimbangkan pada program tahun anggaran berikutnya.",
        "Meminta moderator membatasi waktu tanggapan agar rapat segera beralih ke agenda selanjutnya."
      ],
      "scores": [
        5,
        3,
        4,
        2,
        1
      ],
      "trick": "[Jejaring Kerja] Skor 5 (A): menghargai mitra eksternal secara terbuka dan melibatkan mereka secara aktif menyempurnakan program. Skor 4 (C) sopan tetapi pasif (tidak membangun dialog kolaboratif).",
      "trap": "Memilih B (membela diri dengan kajian akademis) yang justru menutup ruang kolaborasi dengan masyarakat."
    },
    {
      "id": "tkp-pv2-14",
      "subtest": "TKP",
      "clue1": "Pelayanan Publik: rekan di loket sebelah mendadak harus izin karena urusan darurat keluarga saat antrean sedang ramai.",
      "clue2": "Skor 5 tanggap menjaga kelancaran layanan publik dengan koordinasi cepat dan ikut menopang beban sementara.",
      "hint": "Kepentingan warga yang sedang mengantre menjadi prioritas utama tanpa mengabaikan koordinasi atasan.",
      "stemHtml": "<p class=\"font-medium\">Saat jam sibuk pelayanan, petugas di loket sebelah harus segera pulang karena anggota keluarganya mengalami kecelakaan, sementara masih ada belasan pemohon di antreannya. Sikap Anda adalah...</p>",
      "options": [
        "Menginformasikan kondisi tersebut secara cepat kepada koordinator loket agar disiapkan pengganti, sambil langsung mengalihkan dan melayani sebagian antrean tersebut di loket Anda dengan ramah.",
        "Melaporkan kekosongan loket kepada koordinator dan menunggu petugas pengganti datang agar alur tetap sesuai pembagian.",
        "Tetap fokus mempercepat pelayanan di loket Anda sendiri agar antrean keseluruhan terasa lebih singkat.",
        "Meminta pemohon di loket sebelah mengambil nomor antrean baru di loket Anda.",
        "Mengumumkan penutupan sementara loket sebelah hingga jam istirahat selesai."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Pelayanan Publik] Skor 5 (A): respons cekatan ganda — langsung koordinasi pengganti ke koordinator DAN ikut menampung antrean agar warga tidak terlantar. Skor 4 (B) tertib namun membiarkan warga menunggu tanpa kepastian.",
      "trap": "Memilih D (suruh ambil nomor antrean baru) yang merugikan warga yang sudah lama menunggu."
    },
    {
      "id": "tkp-pv2-15",
      "subtest": "TKP",
      "clue1": "Jejaring Kerja: Anda memiliki gagasan inovasi yang hanya bisa berhasil jika mendapat dukungan data dari dua unit lain.",
      "clue2": "Libatkan mereka sejak tahap perencanaan agar muncul rasa memiliki bersama (bukan sekadar meminta data mentah).",
      "hint": "Kolaborasi sukses selalu menempatkan unit lain sebagai mitra setara, bukan sekadar pemasok data.",
      "stemHtml": "<p class=\"font-medium\">Anda memiliki gagasan dasbor pemantauan layanan terpadu yang memerlukan dukungan data rutin dari dua bidang lain di kantor. Agar kerja sama berjalan mulus dan berkelanjutan, langkah terbaik Anda adalah...</p>",
      "options": [
        "Mengajak perwakilan kedua bidang berdiskusi sejak tahap perancangan, memaparkan manfaat bersama bagi pekerjaan mereka, dan menyusun mekanisme berbagi data yang saling memudahkan.",
        "Menyusun rancangan dasbor hingga selesai terlebih dahulu lalu mempresentasikannya agar kedua bidang tertarik mendukung.",
        "Meminta atasan menerbitkan nota dinas wajib kirim data agar kedua bidang segera mematuhinya.",
        "Mengirim surat permohonan data resmi kepada kedua bidang setiap akhir bulan.",
        "Menggunakan data publik seadanya agar tidak perlu merepotkan bidang lain."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Jejaring Kerja] Skor 5 (A): melibatkan mitra internal sejak awal dengan prinsip saling menguntungkan (win-win) sehingga kolaborasi berkelanjutan. Skor 4 (B) kreatif namun berisiko kurang sesuai kebutuhan dua bidang lain.",
      "trap": "Memilih C (langsung pakai nota dinas paksaan atasan) yang melemahkan semangat kolaborasi sejati."
    },
    {
      "id": "tkp-p1",
      "subtest": "TKP",
      "hint": "Konflik Pelayanan Cepat vs Keamanan Data (FR BKN Asli!): jangan terjebak \"opsi manis palsu\" tanda tangan pernyataan tanggung jawab atau melempar ke senior!",
      "stemHtml": "<p class=\"font-medium\">Seorang warga datang mengambil kartu layanan resmi milik saudaranya dengan membawa surat kuasa. Saat Anda periksa, tanda tangan pemberi kuasa pada surat tersebut tampak berbeda dari contoh tanda tangan di berkas pendaftaran. Warga tersebut tampak terburu-buru karena harus segera kembali bekerja. Tindakan yang paling tepat Anda lakukan adalah ....</p>",
      "options": [
        "Mencocokkan ulang surat kuasa dengan formulir pendaftaran sekaligus menghubungi pemilik kartu langsung pada nomor telepon terdaftar untuk memastikan keabsahan kuasa sebelum menyerahkan kartu.",
        "Menyerahkan surat kuasa tersebut kepada petugas senior di ruang belakang untuk dinilai keaslian tanda tangannya, lalu menyampaikan hasil keputusannya kepada warga tersebut.",
        "Meminta warga tersebut menunjukkan kartu identitas asli milik pemilik kartu sebagai bukti tambahan, lalu menyerahkan kartu apabila data identitasnya cocok.",
        "Mencatat data identitas pembawa surat kuasa dan memintanya menandatangani surat pernyataan tanggung jawab pribadi, lalu menyerahkan kartu agar ia tidak terlambat bekerja.",
        "Menjelaskan dengan ramah bahwa tanda tangan berbeda tidak dapat diproses hari itu juga serta menyarankan agar pemilik kartu datang langsung mengambilnya keesokan hari."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Aspek: Pelayanan Publik × Keamanan Data] Skor 5 langsung melakukan verifikasi tuntas di tempat (cocokkan formulir + telepon pemilik di nomor terdaftar) sehingga aman DAN tetap melayani! Skor 4 benar tapi melempar wewenang ke senior; Skor 2 (\"tanda tangan tanggung jawab\") adalah OPSI MANIS PALSU yang rawan penyalahgunaan!",
      "trap": "Opsi Skor 2 terlihat sangat \"solutif & rapi administratif\", padahal menyerahkan kartu tanpa konfirmasi pemilik asli melanggar keamanan data!",
      "clue1": "Konflik Pelayanan Cepat vs Keamanan Data (FR BKN Asli!): jangan terjebak \"opsi manis palsu\" tanda tangan pernyataan tanggung jawab atau melempar ke senior!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-p2",
      "subtest": "TKP",
      "hint": "Konflik Hari Pertama Aplikasi Baru + Antrean Memanjang (FR BKN Asli!): cari opsi yang menjaga layanan jalan, SOP digital berjalan, DAN memberdayakan petugas pengganti!",
      "stemHtml": "<p class=\"font-medium\">Pada hari pertama penerapan aplikasi pencatatan stok dan layanan digital, petugas loket utama berhalangan hadir dan digantikan petugas pengganti yang masih ragu mengoperasikan aplikasi. Antrean pemohon mulai memanjang, sementara laporan harian digital wajib tutup pukul 16.00. Langkah paling tepat selaku koordinator loket adalah ....</p>",
      "options": [
        "Memasangkan petugas pengganti tersebut dengan petugas senior yang sudah terlatih di loket yang sama agar pelayanan berjalan lancar sambil ia belajar praktik langsung sesuai sistem.",
        "Mendampingi petugas pengganti secara langsung sambil ikut mengoperasikan layar di sebelahnya, lalu memberikan catatan perbaikan setelah jam layanan berakhir.",
        "Mengambil alih seluruh penginputan aplikasi di loket tersebut sendirian agar antrean cepat terurai, sementara petugas pengganti diminta mencatat nomor antrean secara manual.",
        "Mengizinkan petugas pengganti melayani pemohon dengan pencatatan manual sementara agar antrean cepat bergerak, lalu menjadwalkan pemindahan data ke aplikasi seusai jam layanan.",
        "Mengatur ulang jadwal kedatangan sebagian pemohon ke keesokan hari agar Anda memiliki waktu satu jam melatih petugas pengganti sampai benar-benar mahir."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Aspek: Pelayanan Publik × Adaptasi Sistem] Skor 5 mengoptimalkan kapasitas tim (pasangkan dengan senior terlatih) sehingga layanan jalan, SOP digital patuh, koordinator tetap bisa mengawasi seluruh loket, dan petugas baru belajar! Skor 3 (\"ambil alih sendirian\") adalah OPSI HEROIK PALSU!",
      "trap": "Banyak peserta terkecoh memilih Skor 4 (mendampingi sendiri terus-menerus) atau Skor 3 (ambil alih sendiri karena terlihat sigap).",
      "clue1": "Konflik Hari Pertama Aplikasi Baru + Antrean Memanjang (FR BKN Asli!): cari opsi yang menjaga layanan jalan, SOP digital berjalan, DAN memberdayakan petugas pengganti!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-p3",
      "subtest": "TKP",
      "hint": "Konflik Jejaring Mitra Lama vs Kerahasiaan Informasi (FR BKN Asli!): jangan terjebak \"kirim draf sementara\" atau sekadar menolak pasif!",
      "stemHtml": "<p class=\"font-medium\">Mitra penyiaran lama yang biasa membantu sosialisasi program instansi menghubungi Anda meminta jadwal tayang resmi bulan depan minggu ini juga untuk persiapan promosi, padahal jadwal baru akan diumumkan resmi pekan depan. Rekan satu tim menyarankan agar Anda mengirimkan draf jadwal dengan tanda air \"sementara\" supaya mitra terbantu. Sikap Anda adalah ....</p>",
      "options": [
        "Meminta persetujuan atasan terlebih dahulu untuk mengirimkan gambaran umum rentang kegiatan yang aman dibagikan guna persiapan awal mitra, sementara jadwal rinci menyusul saat pengumuman resmi.",
        "Menolak saran rekan dengan santun, menjelaskan kepada mitra bahwa jadwal belum final, dan berjanji mengirimkan jadwal resmi paling awal begitu surat pengumuman ditandatangani.",
        "Mengirimkan daftar tema kegiatan saja tanpa mencantumkan tanggal maupun jam tayang atas inisiatif sendiri agar mitra sudah memiliki bahan desain awal.",
        "Mengirimkan draf jadwal bertanda \"sementara\" sesuai saran rekan disertai pesan tertulis tegas agar mitra tidak memublikasikannya sebelum ada konfirmasi resmi.",
        "Menyarankan mitra memantau langsung laman situs web dan media sosial resmi instansi pada pekan depan agar seluruh mitra memperoleh informasi secara bersamaan."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Aspek: Jejaring Kerja × Kerahasiaan] Skor 5 aktif menjembatani kebutuhan mitra LEWAT JALUR BERWENANG (persetujuan atasan untuk info umum aman)! Skor 4 aman secara aturan tapi kebutuhan persiapan mitra kurang terbantu; Skor 2 (\"draf sementara + jangan disebar\") adalah OPSI MANIS PALSU yang membocorkan dokumen belum final!",
      "trap": "Opsi Skor 4 dan Skor 2 sama-sama terdengar bijaksana; pembedanya Skor 5 tetap proaktif membantu mitra tanpa melanggar kewenangan!",
      "clue1": "Konflik Jejaring Mitra Lama vs Kerahasiaan Informasi (FR BKN Asli!): jangan terjebak \"kirim draf sementara\" atau sekadar menolak pasif!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-p4",
      "subtest": "TKP",
      "hint": "Konflik Beban Kerja Lintas Unit: bedakan dialog penyelarasan dua arah (Skor 5) vs surat resmi ber-tembusan (Skor 4) vs mengerjakan sendiri data unit lain (Skor 3)!",
      "stemHtml": "<p class=\"font-medium\">Anda menjadi koordinator penyusunan laporan evaluasi lintas unit yang tenggatnya tiga hari lagi. Rekan dari unit keuangan enggan mengisi lembar rincian data karena menilai format tabel yang Anda kirim terlalu rumit di tengah kesibukan tutup buku. Langkah yang paling tepat adalah ....</p>",
      "options": [
        "Mengajak rekan tersebut berdiskusi singkat untuk memahami struktur data yang sudah dimilikinya, menyederhanakan format agar mudah dipetakan dari datanya, dan menyepakati jadwal serah terima bersama.",
        "Mengirimkan surat permintaan data resmi secara tertulis dengan tembusan kepada kepala kedua unit agar pengiriman data memiliki dasar koordinasi yang jelas dan terjadwal.",
        "Meminta rekan tersebut mengirimkan data mentah apa adanya dari unit keuangan lalu Anda mengolah dan memetakannya sendiri agar tidak menambah beban pekerjaannya.",
        "Menjelaskan secara rinci alasan teknis mengapa format tabel tersebut diwajibkan tim pusat serta memintanya mengisi bagian yang paling utama terlebih dahulu.",
        "Melaporkan kepada pimpinan tim bahwa unit keuangan sedang padat tutup buku sehingga jadwal penyerahan laporan lintas unit diusulkan mundur beberapa hari."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Aspek: Jejaring Kerja] Skor 5 membangun kolaborasi dua arah (dengar kendala + adaptasi format + komitmen bersama). Skor 4 benar secara formal tapi kaku; Skor 3 (\"olah data mentah sendiri\") terlihat baik hati tapi mematikan akuntabilitas & kolaborasi unit keuangan.",
      "trap": "Opsi Skor 3 sering mengecoh karena terasa \"rela berkorban demi tim\".",
      "clue1": "Konflik Beban Kerja Lintas Unit: bedakan dialog penyelarasan dua arah (Skor 5) vs surat resmi ber-tembusan (Skor 4) vs mengerjakan sendiri data unit lain (Skor 3)!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-p5",
      "subtest": "TKP",
      "hint": "Konflik Gratifikasi Tatap Muka (FR BKN): aturan KPK/BKN membedakan penolakan langsung saat tatap muka (Skor 5) vs lapor UPG jika pemberian tak bisa ditolak!",
      "stemHtml": "<p class=\"font-medium\">Setelah Anda menyelesaikan pengurusan rekomendasi usaha seorang pelaku UMKM lebih cepat dari perkiraan tanpa kendala, ia menyerahkan kotak kue khas daerah secara langsung sambil berkata bahwa itu murni ucapan terima kasih pribadi karena seluruh izin sudah terbit resmi. Sikap Anda yang paling tepat adalah ....</p>",
      "options": [
        "Menolak bingkisan tersebut secara santun namun tegas, menjelaskan bahwa pelayanan optimal merupakan kewajiban ASN tanpa imbalan apa pun, dan mengembalikannya dengan ramah.",
        "Menyampaikan terima kasih atas apresiasinya, mengembalikan bingkisan secara halus, lalu mengajaknya mengisi survei kepuasan layanan resmi sebagai bentuk dukungan terbaik.",
        "Menerima bingkisan tersebut sementara agar tidak menyinggung perasaan pemohon di ruang publik, lalu segera melaporkannya kepada Unit Pengendalian Gratifikasi (UPG) instansi.",
        "Menjelaskan ketentuan larangan penerimaan gratifikasi secara rinci lalu meminta beliau membawa pulang bingkisan tersebut agar tidak menimbulkan catatan administratif bagi loket.",
        "Menyarankan pemohon meletakkan bingkisan tersebut di meja ruang tunggu umum agar dapat dinikmati oleh seluruh pengunjung layanan lainnya."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Aspek: Pelayanan Publik × Integritas] Skor 5 menolak langsung secara santun, tegas, dan edukatif! Opsi terima-lalu-lapor UPG (Skor 3) adalah JEBAKAN HOTS BKN: pelaporan UPG hanya untuk gratifikasi yang TIDAK DAPAT ditolak langsung (mis. dikirim kurir). Skor 4 sangat tipis namun fokusnya bergeser ke survei tanpa penegasan aturan tanpa imbalan.",
      "trap": "Peserta yang hafal istilah \"UPG\" sering langsung memilih opsi lapor UPG padahal situasinya tatap muka dan wajib ditolak langsung!",
      "clue1": "Konflik Gratifikasi Tatap Muka (FR BKN): aturan KPK/BKN membedakan penolakan langsung saat tatap muka (Skor 5) vs lapor UPG jika pemberian tak bisa ditolak!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-p6",
      "subtest": "TKP",
      "hint": "Konflik Komplain Publik Pasca-Gangguan Jaringan: pastikan ada respons transparan + cek ketuntasan layanan warga + perbaikan SOP internal!",
      "stemHtml": "<p class=\"font-medium\">Seorang warga mengunggah keluhan bernada kecewa di portal pengaduan publik mengenai lamanya waktu tunggu di unit Anda disertai foto nomor antrean. Hasil pemeriksaan menunjukkan memang sempat terjadi gangguan jaringan pusat selama 40 menit yang kini telah pulih. Respons terbaik Anda selaku koordinator layanan adalah ....</p>",
      "options": [
        "Membalas secara santun dan transparan mengenai gangguan jaringan yang telah tertangani, memastikan apakah layanan warga tersebut sudah tuntas, serta mengevaluasi SOP informasi antrean saat gangguan.",
        "Menyampaikan permohonan maaf secara terbuka dan sopan di portal pengaduan, lalu menyusun laporan insiden jaringan untuk diteruskan kepada unit TI pusat.",
        "Menghubungi warga tersebut secara pribadi untuk menjelaskan kendala teknis secara rinci dan memohon kesediaannya memperbarui ulasan di portal publik.",
        "Membalas di portal dengan menjelaskan secara objektif bahwa gangguan jaringan berasal dari server pusat dan petugas loket tetap bekerja maksimal.",
        "Menyampaikan terima kasih atas masukan yang diberikan dan memastikan seluruh tim loket akan meningkatkan kecepatan layanan keesokan harinya."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Aspek: Pelayanan Publik] Skor 5 menyatukan 3 lapis tuntas: transparansi publik + verifikasi ketuntasan layanan warga + perbaikan sistemik SOP informasi antrean! Skor 4 baik tapi berhenti di laporan ke TI tanpa cek nasib layanan warga tersebut.",
      "trap": "Opsi Skor 4 dan Skor 3 sama-sama terlihat profesional dan komunikatif.",
      "clue1": "Konflik Komplain Publik Pasca-Gangguan Jaringan: pastikan ada respons transparan + cek ketuntasan layanan warga + perbaikan SOP internal!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-p7",
      "subtest": "TKP",
      "hint": "Konflik Hak Prioritas Kelompok Rentan di Ruang Tunggu Padat: tegakkan fungsi kursi prioritas secara humanis + aktifkan jalur layanan prioritas!",
      "stemHtml": "<p class=\"font-medium\">Saat antrean ruang tunggu padat, seorang ibu hamil tua tampak kelelahan berdiri karena seluruh kursi prioritas ditempati pengunjung umum yang sedang fokus menatap layar gawai. Sikap paling tepat Anda sebagai petugas yang melihat hal tersebut adalah ....</p>",
      "options": [
        "Menghampiri pengunjung di kursi prioritas secara santun untuk memohon kesediaannya memberi tempat bagi ibu hamil, lalu mengarahkan ibu tersebut ke jalur layanan prioritas sesuai ketentuan.",
        "Meminta bantuan petugas keamanan ruang tunggu untuk menertibkan penggunaan kursi prioritas sesuai tata tertib kantor agar situasi tetap kondusif.",
        "Menyapa ibu hamil tersebut dengan ramah lalu mengambilkan kursi lipat dari ruang kerja staf di belakang loket agar tidak mengganggu pengunjung lain.",
        "Mengumumkan melalui pengeras suara ruang tunggu secara umum mengenai ketentuan kursi prioritas bagi ibu hamil, lansia, dan penyandang disabilitas.",
        "Mencatat nomor antrean ibu hamil tersebut agar segera dipanggil pada kesempatan pertama setelah antrean reguler berkurang."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Aspek: Pelayanan Publik × Inklusivitas] Skor 5 bertindak langsung secara humanis, menegakkan fungsi kursi prioritas, dan mengaktifkan jalur prioritas! Skor 3 (ambil kursi staf) adalah opsi manis tapi membiarkan penyalahgunaan kursi prioritas; Skor 4 melempar ke satpam.",
      "trap": "Opsi \"mengambilkan kursi staf\" terlihat sangat perhatian, padahal tidak menertibkan hak prioritas!",
      "clue1": "Konflik Hak Prioritas Kelompok Rentan di Ruang Tunggu Padat: tegakkan fungsi kursi prioritas secara humanis + aktifkan jalur layanan prioritas!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-p8",
      "subtest": "TKP",
      "hint": "Konflik Rapat Tim Terbelah Dua Kubu: tarik kembali ke tujuan bersama + adu data objektif + buka ruang sintesis!",
      "stemHtml": "<p class=\"font-medium\">Dalam rapat penyusunan program kerja tahunan, usulan pendekatan Anda dan usulan rekan senior saling bertolak belakang hingga diskusi memanas dan anggota rapat terbelah dua kubu. Sikap Anda yang paling tepat adalah ....</p>",
      "options": [
        "Mengajak forum kembali pada indikator tujuan bersama, memaparkan perbandingan keunggulan serta risiko kedua usulan berbasis data objektif, dan membuka ruang penggabungan poin terbaik keduanya.",
        "Mengusulkan kepada pimpinan rapat agar kedua usulan diputuskan melalui pemungutan suara secara terbuka supaya rapat segera mencapai keputusan.",
        "Menyampaikan kesediaan menyesuaikan sebagian besar usulan Anda mengikuti pandangan rekan senior demi meredakan ketegangan dan menjaga kekompakan tim.",
        "Mengusulkan jeda istirahat singkat lima belas menit agar suasana dingin lalu menyerahkan penentuan akhir sepenuhnya kepada pimpinan rapat.",
        "Tetap memaparkan dasar perhitungan usulan Anda secara tenang dan terperinci sampai seluruh anggota memahami keunggulan rekomendasi Anda."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Aspek: Jejaring Kerja] Skor 5 menjaga objektivitas data sekaligus menyatukan tim lewat sintesis solusi! Voting (Skor 4) meninggalkan kubu kalah-menang; mengalah total (Skor 3) mengorbankan mutu keputusan.",
      "trap": "Opsi Skor 4 (voting demokratis) dan Skor 3 (mengalah demi harmoni) sama-sama terdengar positif.",
      "clue1": "Konflik Rapat Tim Terbelah Dua Kubu: tarik kembali ke tujuan bersama + adu data objektif + buka ruang sintesis!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-p9",
      "subtest": "TKP",
      "hint": "Konflik Mutasi ke Unit Berbudaya Informal: pahami akar budaya & bangun kepercayaan dulu baru dorong perbaikan dokumentasi secara partisipatif!",
      "stemHtml": "<p class=\"font-medium\">Anda baru dimutasi ke unit kerja yang budaya koordinasinya serba informal dan notulen rapatnya jarang dicatat, sangat berbeda dengan unit lama Anda yang terstruktur. Akibatnya beberapa tindak lanjut tugas sering terlewat. Langkah paling tepat Anda adalah ....</p>",
      "options": [
        "Membangun kedekatan dan memahami alasan di balik pola kerja mereka terlebih dahulu, lalu perlahan menawarkan perbaikan dokumentasi bertahap yang disepakati bersama tim.",
        "Menyusun catatan ringkas tindak lanjut setiap rapat yang Anda ikuti dan membagikannya di grup unit agar rekan lain perlahan merasakan manfaat keteraturan.",
        "Menyampaikan usulan pembenahan tata kelola rapat secara tertulis kepada kepala unit baru agar segera diterbitkan panduan kerja seragam.",
        "Mengikuti budaya koordinasi informal yang sudah berjalan sambil menjaga ketertiban arsip dan catatan pada bagian pekerjaan Anda sendiri.",
        "Mengajak beberapa rekan yang sepemikiran mulai menerapkan format dokumentasi unit lama Anda sebagai percontohan awal."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Aspek: Jejaring Kerja × Sosial Budaya] Skor 5 memadukan empati adaptasi + perubahan partisipatif bersama! Skor 4 baik (keteladanan), tapi belum melibatkan dialog kesepakatan tim; Skor 3 langsung top-down.",
      "trap": "Opsi Skor 4 (\"membuat notulen ringkas lalu bagikan\") sangat mirip dengan Skor 5!",
      "clue1": "Konflik Mutasi ke Unit Berbudaya Informal: pahami akar budaya & bangun kepercayaan dulu baru dorong perbaikan dokumentasi secara partisipatif!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-p10",
      "subtest": "TKP",
      "hint": "Konflik Miskomunikasi Indikator Lintas Pemda: selesaikan akar masalah secara sistemik untuk seluruh jejaring, bukan tambal sulam tiap bulan!",
      "stemHtml": "<p class=\"font-medium\">Anda menjadi narahubung sinkronisasi data tiga pemerintah daerah. Salah satu pemda kerap terlambat mengirim pembaruan bulanan karena petugasnya menafsirkan definisi indikator secara berbeda dari pedoman pusat. Strategi yang paling efektif adalah ....</p>",
      "options": [
        "Menginisiasi rapat penyamaan persepsi singkat bersama ketiga pemda, menyusun kamus indikator ringkas disertai contoh pengisian, dan membuka kanal konsultasi cepat sebelum tenggat.",
        "Mengirimkan surat resmi berisi penjelasan ulang pedoman indikator pusat beserta pengingat berkala tiga hari sebelum batas pengumpulan data.",
        "Menghubungi petugas pemda tersebut setiap akhir bulan untuk membantu memeriksa satu per satu angka sebelum dikirimkan ke sistem pusat.",
        "Meminta dua pemda lain yang sudah tepat waktu membagikan contoh berkas isian mereka agar dijadikan acuan langsung oleh pemda yang terkendala.",
        "Mencatat kendala perbedaan tafsir tersebut pada laporan evaluasi triwulanan sebagai bahan pembahasan pimpinan di rapat koordinasi berikutnya."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Aspek: Jejaring Kerja] Skor 5 menuntaskan akar masalah secara sistemik dan setara bagi seluruh mitra! Skor 3 (\"periksa satu per satu tiap bulan\") terlihat rajin tapi menciptakan ketergantungan.",
      "trap": "Opsi Skor 3 sering mengecoh karena terkesan paling mau repot membantu.",
      "clue1": "Konflik Miskomunikasi Indikator Lintas Pemda: selesaikan akar masalah secara sistemik untuk seluruh jejaring, bukan tambal sulam tiap bulan!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-p11",
      "subtest": "TKP",
      "hint": "Pemohon datang tepat menjelang/lewat jam loket: adu antara tetap melayani ramah tuntas vs menyuruh pulang besok!",
      "stemHtml": "<p class=\"font-medium\">Tepat dua menit sebelum loket pelayanan ditutup, seorang warga lanjut usia datang dari kecamatan jauh untuk mengurus dokumen penting yang persyaratannya sudah lengkap. Rekan Anda sudah mulai membereskan meja karena waktu pulang hampir tiba. Sikap Anda adalah ....</p>",
      "options": [
        "Tetap menyambut dengan ramah dan segera memproses berkas warga tersebut hingga tuntas sebelum menutup loket.",
        "Menerima berkasnya terlebih dahulu hari ini agar ia tidak perlu mengantre ulang, lalu memprosesnya besok pagi.",
        "Menjelaskan dengan sopan bahwa waktu loket tinggal dua menit lagi dan memintanya datang lebih awal keesokan hari.",
        "Meminta izin kepada atasan terlebih dahulu apakah diperbolehkan melayani warga yang datang mendekati jam tutup.",
        "Mengarahkan warga tersebut ke loket rekan lain yang komputernya masih menyala."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Pola HOTS: Skor 5 = aksi pelayanan langsung, ramah, dan tuntas di tempat karena loket belum ditutup dan berkas lengkap! Skor 4 sopan tapi menunda penyelesaian; Skor 3 kaku menolak.",
      "trap": "Memilih Skor 4 ('terima berkasnya dulu, proses besok') padahal berkas sudah lengkap dan bisa dituntaskan segera.",
      "clue1": "Pemohon datang tepat menjelang/lewat jam loket: adu antara tetap melayani ramah tuntas vs menyuruh pulang besok!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-p12",
      "subtest": "TKP",
      "hint": "Penyalahgunaan fasilitas kantor: Skor 5 menegur langsung secara tegas dan santun mengingatkan aturan, bukan diam atau sindiran!",
      "stemHtml": "<p class=\"font-medium\">Anda melihat rekan kerja satu divisi rutin membawa pulang printer portabel dan kertas kantor untuk menjalankan usaha percetakan pribadi di rumahnya. Saat ditanya rekan lain, ia berdalih hanya meminjam sementara. Tindakan paling tepat yang Anda lakukan adalah ....</p>",
      "options": [
        "Menegurnya secara langsung dengan tegas namun santun serta mengingatkannya bahwa fasilitas kantor hanya boleh digunakan untuk tugas dinas.",
        "Mengirimkan pesan singkat bernada umum di grup divisi tentang pentingnya menjaga aset kantor tanpa menyebut namanya.",
        "Melaporkannya langsung kepada pimpinan unit tanpa pernah berbicara dengannya terlebih dahulu.",
        "Membiarkannya kali ini selama barang-barang kantor tersebut selalu dikembalikan dalam kondisi utuh.",
        "Meminta rekan lain yang lebih dekat dengannya untuk menasihatinya agar hubungan kerja tetap aman."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Pola HOTS: Skor 5 = berani menegur tegas secara langsung dan proporsional dengan mengacu pada aturan aset negara! Opsi sindiran umum di grup (Skor 4) atau melempar ke rekan lain (Skor 1) tidak tegas.",
      "trap": "Memilih pesan sindiran umum di grup (Skor 4) karena sungkan menegur langsung.",
      "clue1": "Penyalahgunaan fasilitas kantor: Skor 5 menegur langsung secara tegas dan santun mengingatkan aturan, bukan diam atau sindiran!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-p13",
      "subtest": "TKP",
      "hint": "Kendala transportasi dinas saat tugas: Skor 5 langsung cari transportasi alternatif agar pelayanan/jadwal tidak batal!",
      "stemHtml": "<p class=\"font-medium\">Anda dijadwalkan memimpin layanan jemput bola administrasi di sebuah desa terpencil pukul 09.00 bersama dua staf. Tiga puluh menit sebelum berangkat, mobil dinas yang akan digunakan tiba-tiba mogok dan bengkel memperkirakan perbaikan butuh tiga jam. Langkah paling tepat adalah ....</p>",
      "options": [
        "Segera mencari dan menggunakan transportasi alternatif yang tersedia agar tim tetap berangkat dan layanan kepada warga berjalan sesuai jadwal.",
        "Menghubungi kepala desa untuk meminta jadwal pelayanan diundur ke siang hari sambil menunggu mobil dinas selesai diperbaiki.",
        "Melaporkan kerusakan mobil kepada bagian umum dan menunggu kepastian penggantian kendaraan dinas dari kantor.",
        "Menunda kegiatan pelayanan ke hari lain dan mengalihkan waktu pagi ini untuk menyelesaikan pekerjaan administrasi di kantor.",
        "Berangkat seorang diri menggunakan sepeda motor pribadi tanpa membawa perangkat layanan lengkap."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Pola HOTS: Skor 5 = proaktif mencari solusi alternatif cepat agar target pelayanan tetap terlaksana tepat waktu! Skor 4 masih reaktif mengundur jadwal; Skor 3 pasif menunggu.",
      "trap": "Memilih menunda jadwal ke siang hari (Skor 4) karena merasa sudah 'berkomunikasi sopan dengan kepala desa'.",
      "clue1": "Kendala transportasi dinas saat tugas: Skor 5 langsung cari transportasi alternatif agar pelayanan/jadwal tidak batal!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-p14",
      "subtest": "TKP",
      "hint": "Pembagian tugas tim: Skor 5 membagi peran sesuai kekuatan/kelebihan masing-masing anggota, bukan asal sama rata!",
      "stemHtml": "<p class=\"font-medium\">Anda ditunjuk sebagai ketua panitia kegiatan sosialisasi layanan publik dengan tenggat seminggu. Anggota tim Anda memiliki kemampuan beragam: ada yang kuat di analisis data, desain visual, dan komunikasi lapangan. Cara paling efektif memimpin tim tersebut adalah ....</p>",
      "options": [
        "Memetakan dan membagi tugas secara proporsional sesuai kelebihan masing-masing anggota sambil menetapkan target capaian yang jelas.",
        "Membagi seluruh jenis pekerjaan secara sama rata kepada setiap anggota agar tidak ada yang merasa dibedakan.",
        "Meminta setiap anggota memilih sendiri tugas yang disukai tanpa perlu menetapkan target waktu ketat.",
        "Mengerjakan bagian-bagian tersulit seorang diri terlebih dahulu lalu menyerahkan pekerjaan ringan kepada anggota lain.",
        "Menyerahkan sepenuhnya pembagian tugas kepada anggota paling senior agar keputusan lebih dihormati."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Pola HOTS: Skor 5 = optimalisasi potensi tim (bagi tugas sesuai kelebihan + target jelas). Membagi 'sama rata' tanpa melihat kompetensi (Skor 4) justru memperlambat kinerja tim!",
      "trap": "Tergoda kata 'sama rata agar tidak dibedakan' (Skor 4) padahal dalam manajemen jejaring/tim, penempatan sesuai kelebihan jauh lebih efektif.",
      "clue1": "Pembagian tugas tim: Skor 5 membagi peran sesuai kekuatan/kelebihan masing-masing anggota, bukan asal sama rata!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-p15",
      "subtest": "TKP",
      "hint": "Konflik metode kerja yang menyentuh warga: Skor 5 selalu berfokus pada manfaat nyata bagi warga/penerima layanan!",
      "stemHtml": "<p class=\"font-medium\">Dalam rapat evaluasi program bantuan usaha mikro, terjadi perdebatan panjang antara dua kelompok staf: kelompok pertama ingin mempertahankan alur verifikasi lama yang rumit, sedangkan kelompok kedua ingin memangkas tahapan. Usulan sikap Anda yang paling tepat adalah ....</p>",
      "options": [
        "Mengarahkan diskusi untuk mengevaluasi kedua alur berdasarkan manfaat nyata, kemudahan akses, dan ketepatan sasaran bagi warga penerima.",
        "Mengusulkan pemungutan suara terbanyak agar perdebatan segera berakhir dan keputusan cepat diambil.",
        "Mempertahankan alur lama untuk sementara waktu karena sudah terbukti dikenal oleh seluruh staf.",
        "Menyerahkan keputusan sepenuhnya kepada pimpinan rapat tanpa menyampaikan pandangan apa pun.",
        "Menggabungkan seluruh tahapan dari kedua usulan agar tidak ada pihak yang merasa usulannya ditolak."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Pola HOTS: Skor 5 = berorientasi pada kepentingan dan manfaat nyata bagi masyarakat (citizen-centric), bukan sekadar voting cepat (Skor 4) atau menjaga perasaan staf (Skor 1).",
      "trap": "Memilih pemungutan suara terbanyak (Skor 4) karena terlihat demokratis, padahal kualitas layanan warga harus menjadi tolok ukur utama.",
      "clue1": "Konflik metode kerja yang menyentuh warga: Skor 5 selalu berfokus pada manfaat nyata bagi warga/penerima layanan!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-p16",
      "subtest": "TKP",
      "hint": "Rekan dominan/pasif di tim: Skor 5 ajak bicara secara personal dengan empati + beri ruang kontribusi nyata!",
      "stemHtml": "<p class=\"font-medium\">Dalam beberapa rapat tim terakhir, seorang rekan yang sangat vokal selalu memotong pembicaraan rekan baru yang pendiam sehingga banyak ide bagus tidak sempat tersampaikan. Sebagai koordinator tim, langkah terbaik Anda adalah ....</p>",
      "options": [
        "Mengajak rekan yang vokal berbicara secara personal dengan empati untuk saling memberi ruang bicara, sekaligus mengatur giliran berpendapat yang adil di rapat berikutnya.",
        "Membuat aturan tertulis tentang durasi bicara di rapat lalu membagikannya di grup tanpa membahasnya secara personal.",
        "Menegur rekan yang vokal secara keras di tengah rapat agar seluruh peserta melihat ketegasan Anda.",
        "Meminta rekan baru menuliskan saja idenya lewat pesan singkat kepada Anda setelah rapat selesai.",
        "Membiarkan dinamika tersebut berjalan karena rekan yang vokal memang paling berpengalaman."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Pola HOTS: Skor 5 = komunikasi personal yang empatik + perbaikan mekanisme rapat! Opsi aturan tertulis tanpa pendekatan personal (Skor 4) kurang menyentuh akar sikap; menegur keras di forum (Skor 3) merusak psikologis tim.",
      "trap": "Memilih aturan tertulis di grup (Skor 4) karena menghindari percakapan personal.",
      "clue1": "Rekan dominan/pasif di tim: Skor 5 ajak bicara secara personal dengan empati + beri ruang kontribusi nyata!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-p17",
      "subtest": "TKP",
      "hint": "Gangguan sistem antrean + warga emosi: Skor 5 tenang, jelaskan situasi jujur, berikan estimasi jelas, dan aktifkan solusi darurat sesuai SOP!",
      "stemHtml": "<p class=\"font-medium\">Server antrean elektronik di ruang pelayanan publik mengalami gangguan selama 40 menit sehingga warga mulai riuh dan seorang pemohon melontarkan protes keras di depan loket Anda. Respons paling tepat adalah ....</p>",
      "options": [
        "Tetap tenang, meminta maaf secara tulus, menjelaskan kendala serta estimasi perbaikan, dan segera mengaktifkan pencatatan antrean manual sementara sesuai prosedur darurat.",
        "Meminta maaf dengan sopan dan meminta warga bersabar menunggu di kursi tunggu hingga teknisi selesai memperbaiki server.",
        "Memanggil petugas keamanan untuk menenangkan pemohon yang berbicara keras agar tidak memicu keributan.",
        "Menjelaskan bahwa gangguan server berasal dari kantor pusat sehingga petugas loket tidak dapat berbuat banyak.",
        "Menutup loket sementara sampai jaringan kembali normal agar tidak terjadi salah input data."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Skor 5 = empati + transparansi informasi + solusi darurat aktif (antrean manual sementara)! Skor 4 sopan tapi pasif menyuruh menunggu; Skor 2 melempar salah ke kantor pusat.",
      "trap": "Memilih Skor 4 ('minta maaf dan minta warga bersabar') tanpa inisiatif solusi darurat.",
      "clue1": "Gangguan sistem antrean + warga emosi: Skor 5 tenang, jelaskan situasi jujur, berikan estimasi jelas, dan aktifkan solusi darurat sesuai SOP!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-p18",
      "subtest": "TKP",
      "hint": "Mitra lintas instansi berbeda pemahaman jadwal: Skor 5 proaktif menyamakan persepsi dan menyepakati timeline tertulis bersama!",
      "stemHtml": "<p class=\"font-medium\">Unit Anda bekerja sama dengan instansi mitra untuk menyusun laporan terpadu. Menjelang tenggat, terjadi kesalahpahaman jadwal karena mitra mengira batas pengiriman data adalah akhir pekan, padahal jadwal pusat menetapkan hari Kamis. Langkah Anda adalah ....</p>",
      "options": [
        "Segera menghubungi narahubung mitra untuk menyamakan persepsi, menyusun jadwal penyelesaian bertahap bersama, dan membantu percepatan sinkronisasi data agar rampung tepat waktu.",
        "Mengirimkan ulang surat resmi jadwal pusat melalui email agar mitra menyadari kekeliruannya dan segera mengirim data.",
        "Melaporkan kepada pimpinan bahwa keterlambatan disebabkan oleh kesalahpahaman dari pihak instansi mitra.",
        "Menunggu data mitra hingga akhir pekan lalu mengajukan permohonan perpanjangan waktu ke kantor pusat.",
        "Menyusun laporan hanya dengan data unit sendiri dan membiarkan bagian instansi mitra kosong."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Skor 5 = kolaborasi aktif, menyamakan persepsi tanpa menyalahkan, dan mencari solusi percepatan bersama! Skor 4 hanya mengirim ulang surat secara administratif tanpa membantu sinkronisasi.",
      "trap": "Memilih kirim ulang surat resmi (Skor 4) yang terkesan tertib administrasi tapi kurang kolaboratif.",
      "clue1": "Mitra lintas instansi berbeda pemahaman jadwal: Skor 5 proaktif menyamakan persepsi dan menyepakati timeline tertulis bersama!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-p19",
      "subtest": "TKP",
      "hint": "Keluhan warga viral/emosional di media sosial resmi instansi: Skor 5 respons cepat, santun, verifikasi fakta, dan tindak lanjut konkret!",
      "stemHtml": "<p class=\"font-medium\">Akun media sosial resmi instansi Anda dibanjiri komentar bernada kecewa dari warga yang merasa permohonan layanannya belum diproses selama dua minggu. Sebagai admin sekaligus petugas humas layanan, langkah terbaik Anda adalah ....</p>",
      "options": [
        "Menanggapi komentar secara cepat dan santun, meminta nomor tiket layanan melalui pesan pribadi untuk segera diverifikasi dengan unit terkait, lalu mengabarkan progres penyelesaiannya.",
        "Menjawab di kolom komentar bahwa seluruh permohonan diproses sesuai antrean dan meminta warga datang langsung ke kantor untuk mengeceknya.",
        "Menyampaikan tanggapan standar terima kasih atas masukannya lalu meneruskan tangkapan layar komentar ke grup internal kantor.",
        "Menghapus komentar-komentar yang bernada emosional agar tidak memperburuk citra instansi di mata publik.",
        "Menonaktifkan kolom komentar sementara hingga seluruh tumpukan berkas selesai diproses."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Skor 5 = responsif, jaga privasi data (minta nomor tiket via DM), verifikasi langsung, dan beri kepastian tindak lanjut! Skor 3 hanya balasan template tanpa kawal penyelesaian.",
      "trap": "Memilih jawaban normatif 'datang langsung ke kantor' (Skor 4) yang membebani warga.",
      "clue1": "Keluhan warga viral/emosional di media sosial resmi instansi: Skor 5 respons cepat, santun, verifikasi fakta, dan tindak lanjut konkret!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-p20",
      "subtest": "TKP",
      "hint": "Tugas mendadak lintas tim saat beban tinggi: Skor 5 kelola prioritas, komunikasikan kapasitas secara konstruktif, dan tuntaskan tanpa korbankan mutu!",
      "stemHtml": "<p class=\"font-medium\">Menjelang sore, atasan meminta Anda membantu merapikan data presentasi penting untuk rapat pimpinan besok pagi, sementara Anda masih memiliki satu laporan rutin yang jatuh tempo hari ini pukul 17.00. Tindakan paling profesional adalah ....</p>",
      "options": [
        "Menyampaikan status laporan rutin secara singkat, menyepakati urutan prioritas dengan atasan, lalu menuntaskan laporan jatuh tempo dan merapikan data presentasi tepat waktu.",
        "Langsung menghentikan laporan rutin demi mengerjakan data presentasi atasan terlebih dahulu agar atasan tidak kecewa.",
        "Menyelesaikan laporan rutin terlebih dahulu hingga pukul 17.00, lalu baru mengabari atasan bahwa presentasi belum sempat dikerjakan.",
        "Menolak permintaan atasan secara halus karena pekerjaan presentasi bukan bagian dari uraian tugas harian Anda.",
        "Meminta rekan kerja mengambil alih seluruh laporan rutin Anda agar Anda dapat fokus membantu atasan."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Skor 5 = komunikasi prioritas yang transparan + komitmen menuntaskan kedua tanggung jawab tepat waktu! Skor 4 mengorbankan tenggat rutin tanpa koordinasi; Skor 3 tidak memberi kepastian di awal.",
      "trap": "Langsung meninggalkan pekerjaan rutin (Skor 4) tanpa menyepakati prioritas terlebih dulu.",
      "clue1": "Tugas mendadak lintas tim saat beban tinggi: Skor 5 kelola prioritas, komunikasikan kapasitas secara konstruktif, dan tuntaskan tanpa korbankan mutu!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-p21",
      "subtest": "TKP",
      "hint": "Konflik pelayanan inklusif disabilitas saat petugas khusus cuti: Skor 5 tetap layani ramah dengan media komunikasi visual/tertulis tuntas tanpa mendiskriminasi!",
      "stemHtml": "<p class=\"font-medium\">Seorang pemohon layanan penyandang disabilitas rungu datang seorang diri untuk mengurus dokumen perizinan, sementara satu-satunya petugas yang menguasai bahasa isyarat sedang cuti. Antrean di belakangnya mulai bertambah. Langkah paling tepat Anda lakukan adalah ....</p>",
      "options": [
        "Menyambutnya dengan ramah, berkomunikasi jelas menggunakan tulisan atau perangkat visual di meja loket hingga seluruh kebutuhannya tuntas, sambil tetap menjaga kerahasiaan datanya.",
        "Memintanya dengan sopan untuk datang kembali dua hari lagi saat petugas bahasa isyarat sudah masuk kerja agar komunikasi lebih lancar.",
        "Meminta warga lain di antrean belakang untuk membantu menerjemahkan maksud pemohon agar proses lebih cepat.",
        "Menyerahkan formulir cetak kepadanya dan memintanya mengisi sendiri di kursi tunggu lalu kembali jika sudah selesai.",
        "Menghentikan sementara antrean loket lain agar semua petugas ikut membantu menebak maksud pemohon."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Skor 5 = pelayanan inklusif tuntas di tempat (komunikasi alternatif tertulis/visual + ramah + jaga privasi data)! Meminta warga lain membantu (Skor 3) melanggar privasi; menyuruh pulang (Skor 4) menunda hak layanan.",
      "trap": "Memilih opsi menyuruh datang lagi saat petugas bahasa isyarat masuk (Skor 4) karena terlihat 'demi kenyamanan pemohon'.",
      "clue1": "Konflik pelayanan inklusif disabilitas saat petugas khusus cuti: Skor 5 tetap layani ramah dengan media komunikasi visual/tertulis tuntas tanpa mendiskriminasi!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-p22",
      "subtest": "TKP",
      "hint": "Kesalahan input rekan sudah terlanjur tercetak dan pemohon sudah pulang: Skor 5 proaktif hubungi pemohon, akui & perbaiki cepat tanpa menyalahkan rekan!",
      "stemHtml": "<p class=\"font-medium\">Menjelang sore, saat mengecek ulang arsip harian, Anda menyadari ada kesalahan pengetikan nomor identitas pada surat keterangan yang dicetak rekan Anda siang tadi, padahal pemohonnya sudah pulang ke rumah. Sikap terbaik Anda adalah ....</p>",
      "options": [
        "Segera menghubungi pemohon melalui kontak terdaftar untuk menginformasikan kekeliruan secara sopan, mencetak ulang dokumen yang benar bersama rekan terkait, dan memfasilitasi penyerahannya tanpa membebani pemohon.",
        "Menunggu sampai pemohon menyadari sendiri kesalahannya dan datang kembali ke kantor agar perbaikan dilakukan berdasarkan permohonan ulang.",
        "Menegur rekan yang salah ketik dan memintanya bertanggung jawab penuh menyelesaikan sendiri masalah tersebut tanpa melibatkan Anda.",
        "Memperbaiki data di sistem komputer saja tanpa memberi tahu pemohon karena perbedaannya hanya satu digit angka.",
        "Melaporkan kelalaian rekan tersebut secara tertulis kepada atasan sebelum melakukan perbaikan dokumen."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Skor 5 = tanggung jawab pelayanan proaktif + kolaborasi tanpa menyalahkan (hubungi pemohon, cetak ulang benar, serahkan tanpa merepotkan warga)! Menunggu warga datang sendiri (Skor 4) merugikan publik.",
      "trap": "Memilih memperbaiki di sistem saja (Skor 2) atau menyuruh rekan mengurus sendiri (Skor 3).",
      "clue1": "Kesalahan input rekan sudah terlanjur tercetak dan pemohon sudah pulang: Skor 5 proaktif hubungi pemohon, akui & perbaiki cepat tanpa menyalahkan rekan!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-p23",
      "subtest": "TKP",
      "hint": "Pejabat kenalan minta jalur cepat antrean: Skor 5 tolak secara santun & tegas sesuai asas keadilan antrean, arahkan ke prosedur resmi!",
      "stemHtml": "<p class=\"font-medium\">Saat ruang pelayanan sedang penuh warga yang mengantre sejak pagi, seorang pejabat kenalan lama atasan Anda menghampiri meja loket dan meminta berkas pribadinya didahulukan karena ia memiliki rapat penting satu jam lagi. Tindakan Anda adalah ....</p>",
      "options": [
        "Menolak permintaannya secara santun dan tegas dengan menjelaskan komitmen keadilan antrean bagi seluruh warga, lalu membantunya mengambil nomor antrean atau memanfaatkan kanal layanan daring resmi.",
        "Memproses berkasnya diam-diam di sela-sela waktu pergantian antrean agar tidak terlihat oleh warga lain dan hubungan dengan atasan tetap terjaga.",
        "Meminta izin kepada warga di urutan antrean pertama apakah bersedia memberikan gilirannya kepada pejabat tersebut.",
        "Menerima berkasnya untuk dititipkan di meja Anda lalu memprosesnya setelah seluruh antrean selesai tanpa ia perlu menunggu.",
        "Mengabaikannya dan berpura-pura tidak mendengar permintaannya sambil tetap memanggil nomor antrean berikutnya."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Skor 5 = integritas + keadilan pelayanan (tolak jalur khusus secara santun & tegas + tetap tawarkan kanal resmi yang sah)! Menitip berkas (Skor 4) atau minta izin warga antrean pertama (Skor 3) tetap memberi privilese tidak adil.",
      "trap": "Tergoda opsi 'minta izin warga antrean pertama' (Skor 3) yang terkesan sopan padahal menekan warga.",
      "clue1": "Pejabat kenalan minta jalur cepat antrean: Skor 5 tolak secara santun & tegas sesuai asas keadilan antrean, arahkan ke prosedur resmi!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-p24",
      "subtest": "TKP",
      "hint": "Unit mitra enggan berbagi data mentah karena takut disalahkan: Skor 5 bangun kepercayaan, tegaskan tujuan kolaborasi objektif, dan fasilitasi sinkronisasi!",
      "stemHtml": "<p class=\"font-medium\">Tim lintas bidang Anda membutuhkan data mentah dari unit operasional untuk menyusun rekomendasi perbaikan layanan. Namun, kepala unit operasional tampak enggan menyerahkan data secara utuh karena khawatir kekurangannya akan dijadikan bahan menyalahkan unitnya. Langkah Anda adalah ....</p>",
      "options": [
        "Menjelaskan secara terbuka bahwa data digunakan murni untuk perbaikan sistem bersama bukan mencari kesalahan, menyepakati kerangka analisis bersama, dan melibatkan perwakilan unitnya dalam pembahasan.",
        "Meminta pimpinan tertinggi menerbitkan surat perintah wajib serah data agar unit operasional tidak memiliki alasan menolak.",
        "Menggunakan data ringkasan tahun lalu saja agar tidak menimbulkan ketegangan antarunit.",
        "Menulis di laporan bahwa unit operasional tidak kooperatif sehingga rekomendasi tidak dapat disusun menyeluruh.",
        "Mencari data tersebut secara informal melalui staf junior di unit operasional tanpa sepengetahuan kepalanya."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Skor 5 = jejaring kerja matang (membangun psychological safety, komunikasi tujuan bersama, dan kolaborasi inklusif)! Langsung pakai surat perintah atasan (Skor 4) memicu resistensi pasif.",
      "trap": "Langsung mengeskalasi ke surat perintah pimpinan (Skor 4) sebelum membangun komunikasi kolaboratif.",
      "clue1": "Unit mitra enggan berbagi data mentah karena takut disalahkan: Skor 5 bangun kepercayaan, tegaskan tujuan kolaborasi objektif, dan fasilitasi sinkronisasi!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-p25",
      "subtest": "TKP",
      "hint": "Peraturan baru berlaku mendadak di hari H sehingga berkas warga kurang 1 lampiran: Skor 5 jelaskan empatik + bantu solusi penyesuaian di tempat agar warga terbantu!",
      "stemHtml": "<p class=\"font-medium\">Surat edaran baru mengenai tambahan satu lembar formulir pernyataan resmi berlaku mendadak mulai pagi ini. Puluhan warga yang sudah mengantre sejak subuh datang membawa berkas sesuai aturan lama dan mulai panik. Tindakan paling tepat sebagai koordinator layanan adalah ....</p>",
      "options": [
        "Segera mengumumkan informasi perubahan secara jelas dan empatik, menyediakan cetakan formulir tambahan serta meja bantu pengisian di lokasi agar berkas warga tetap dapat diproses hari itu juga.",
        "Meminta maaf atas perubahan mendadak tersebut dan menyarankan warga mengunduh formulir baru di situs web lalu kembali keesokan hari.",
        "Tetap memproses seluruh berkas memakai aturan lama hari ini tanpa formulir tambahan agar warga tidak kecewa.",
        "Menempelkan pengumuman surat edaran di pintu masuk dan membiarkan warga membacanya sendiri.",
        "Menutup loket selama dua jam untuk rapat internal menunggu petunjuk teknis lanjutan."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Skor 5 = patuh regulasi baru SEKALIGUS proaktif memfasilitasi warga di tempat (sediakan cetakan formulir + meja bantu) sehingga warga tidak pulang sia-sia! Melanggar aturan baru (Skor 3) berisiko cacat prosedur.",
      "trap": "Memilih tetap memproses tanpa formulir baru (Skor 3) karena merasa kasihan, atau menyuruh pulang besok (Skor 4).",
      "clue1": "Peraturan baru berlaku mendadak di hari H sehingga berkas warga kurang 1 lampiran: Skor 5 jelaskan empatik + bantu solusi penyesuaian di tempat agar warga terbantu!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    }
  ],
  "tkp-tik": [
    {
      "id": "tkp-tv2-01",
      "subtest": "TKP",
      "clue1": "Pola Al Faiz TO #2 No. 103 (Adaptasi TIK): diminta membuat/mengelola sistem digital baru yang belum dikuasai.",
      "clue2": "Bandingkan belajar terstruktur (pelatihan/kursus relevan) lalu langsung menerapkan (Skor 5) vs bergantung pada rekan (Skor 4) vs menolak/mengalihkan (Skor 1).",
      "hint": "Adaptasi TIK 674/2026 menekankan penerimaan aktif + peningkatan kapasitas sistematis + pemanfaatan bijak.",
      "stemHtml": "<p class=\"font-medium\">Atasan menugaskan Anda membangun dasbor pemantauan layanan digital berbasis aplikasi baru untuk mempercepat pelaporan publik, tetapi Anda belum menguasai perangkat lunak tersebut. Sikap Anda adalah...</p>",
      "options": [
        "Segera mengikuti pelatihan atau kursus terstruktur yang sesuai lalu menerapkan hasilnya secara langsung dalam pengembangan dasbor tersebut.",
        "Mengerjakan dasbor tersebut dengan pendampingan rekan kerja yang sudah lebih berpengalaman menggunakan aplikasinya.",
        "Mencari panduan singkat di internet untuk mempelajari dasar pembuatan dasbor secara mandiri.",
        "Mulai menyusun tampilan seadanya dengan kemampuan yang ada saat ini sambil belajar perlahan.",
        "Menyampaikan keterbatasan keahlian kepada atasan dan mengusulkan agar tugas dialihkan kepada staf lain."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Adaptasi TIK] Persis pola Al Faiz TO #2 No. 103! Skor 5 (A): proaktif meningkatkan kompetensi secara terstruktur (pelatihan relevan) dan langsung mengimplementasikannya sehingga mandiri & berkualitas. Skor 4 (B) kolaboratif namun masih bergantung pada bimbingan rekan.",
      "trap": "Memilih B (bergantung rekan) atau C (belajar sepotong-sepotong di internet) dibanding peningkatan kompetensi sistematis A."
    },
    {
      "id": "tkp-tv2-02",
      "subtest": "TKP",
      "clue1": "Pola Al Faiz TO #1 No. 93 (Sosial Budaya): materi sosialisasi terasa asing karena hanya memakai contoh perkotaan bagi warga pedesaan.",
      "clue2": "Skor 5: sesuaikan contoh agar dekat dengan budaya/kehidupan warga setempat TANPA mengubah substansi kebijakan!",
      "hint": "Menghargai keragaman latar belakang sosial budaya = komunikatif dan kontekstual tanpa mengorbankan isi materi.",
      "stemHtml": "<p class=\"font-medium\">Saat memandu sosialisasi program layanan kesehatan di wilayah pedesaan, sebagian warga tampak bingung karena contoh dalam bahan tayang seluruhnya menggunakan situasi kehidupan kota besar. Sikap Anda adalah...</p>",
      "options": [
        "Menyesuaikan contoh penjelasan secara langsung dengan situasi kehidupan masyarakat setempat tanpa mengubah substansi materi.",
        "Meminta tokoh masyarakat setempat ikut membantu menjelaskan maksud materi menggunakan contoh yang lebih akrab bagi warga.",
        "Melanjutkan bahan tayang yang tersedia lalu mencatat masukan warga sebagai bahan perbaikan kegiatan berikutnya.",
        "Mengurangi beberapa bagian materi yang sulit dan hanya membahas topik yang paling mudah dipahami.",
        "Menjelaskan bahwa isi materi tetap berlaku nasional meskipun contohnya berbeda dengan kondisi desa."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Sosial Budaya] Persis pola Al Faiz TO #1 No. 93! Skor 5 (A): adaptif, menghargai konteks sosial budaya warga secara langsung agar pesan dipahami utuh tanpa mengurangi substansi. Skor 4 (B) kolaboratif tetapi kurang menunjukkan inisiatif adaptasi langsung pembicara.",
      "trap": "Memilih C (catat untuk kegiatan berikutnya) — sopan, namun warga hari ini tetap pulang dalam keadaan bingung."
    },
    {
      "id": "tkp-tv2-03",
      "subtest": "TKP",
      "clue1": "Adaptasi TIK (Etika & Keamanan AI · 674/2026): rekan mengajak memasukkan dokumen rahasia data warga ke layanan AI publik gratis.",
      "clue2": "Prinsip etis TIK 674/2026: dukung efisiensi digital, TETAPI tolak tegas pengunggahan data rahasia/pribadi ke platform publik yang tidak aman!",
      "hint": "Solusi terbaik: larang data pribadi masuk AI publik + tawarkan cara aman (anonimisasi / alat resmi instansi).",
      "stemHtml": "<p class=\"font-medium\">Agar laporan cepat selesai, rekan tim mengusulkan mengunggah tabel berisi nama lengkap, NIK, dan alamat penerima bantuan ke layanan kecerdasan buatan (AI) publik gratis untuk dirangkum otomatis. Sikap Anda adalah...</p>",
      "options": [
        "Menolak pengunggahan data pribadi tersebut secara sopan dengan menjelaskan risiko kebocoran data, lalu mengusulkan pengolahan memakai perangkat resmi instansi atau data yang telah dianonimkan.",
        "Mengingatkan rekan tersebut agar meminta persetujuan atasan terlebih dahulu sebelum mengunggah data ke layanan AI.",
        "Menyarankan untuk menghapus kolom NIK saja sementara nama dan alamat tetap diunggah agar analisis lebih cepat.",
        "Membiarkan rekan tersebut menggunakannya asalkan riwayat percakapan di layanan AI segera dihapus setelah selesai.",
        "Menolak seluruh penggunaan teknologi analisis data dan memilih merekap ribuan baris secara manual saja."
      ],
      "scores": [
        5,
        4,
        2,
        1,
        3
      ],
      "trick": "[Adaptasi TIK] Skor 5 (A): patuh prinsip etis & keamanan data (UU PDP / 674/2026) sekaligus tetap adaptif menawarkan solusi teknologi yang aman (alat resmi / anonimisasi). Skor 4 (B) hati-hati tapi belum menawarkan solusi teknis aman.",
      "trap": "Memilih C (hapus NIK saja) padahal nama lengkap + alamat tetap data pribadi sensitif, atau E (anti-teknologi)."
    },
    {
      "id": "tkp-tv2-04",
      "subtest": "TKP",
      "clue1": "Anti-Radikalisme (pola Al Faiz TO #2 No. 105): ada pesan berantai bermuatan kebencian terhadap kelompok tertentu di grup kerja/lingkungan.",
      "clue2": "Skor 5: verifikasi/edukasi secara tenang & persuasif agar tidak memecah belah, tolak kekerasan/intoleransi, dan arahkan ke saluran resmi bila mengancam.",
      "hint": "Jangan keluar grup begitu saja (pasif) dan jangan membalas dengan makian emosional!",
      "stemHtml": "<p class=\"font-medium\">Di grup pesan singkat lingkungan tempat tinggal, seorang warga membagikan video provokatif yang menyudutkan kelompok agama tertentu dan mengajak warga menolak kehadiran mereka di acara bersama. Sikap Anda adalah...</p>",
      "options": [
        "Menanggapi secara tenang dan persuasif dengan meluruskan informasi berbasis fakta, mengajak seluruh warga menjaga kerukunan dalam keberagaman, serta mengingatkan etika bermedia di grup.",
        "Menghubungi pengurus RT secara pribadi agar segera memberikan teguran kepada pengirim pesan tersebut.",
        "Mengirim tautan berita resmi yang membantah video tersebut tanpa menambahkan komentar pribadi.",
        "Memilih tidak menanggapi pesan tersebut agar perdebatan di grup tidak semakin panjang.",
        "Langsung menegur pengirim pesan dengan nada keras di grup lalu keluar dari grup sebagai bentuk protes."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Anti-Radikalisme] Skor 5 (A): aktif, bijak, persuasif, berbasis fakta, dan merawat persatuan lintas keyakinan tanpa memperkeruh suasana. Skor 4 (B) tepat jalur namun belum mendinginkan suasana langsung di grup.",
      "trap": "Memilih D (diam saja agar tidak panjang) — membiarkan narasi intoleran menyebar tanpa penyeimbang."
    },
    {
      "id": "tkp-tv2-05",
      "subtest": "TKP",
      "clue1": "Profesionalisme: Anda menghadapi dua pekerjaan penting dengan tenggat waktu yang berdekatan pada hari yang sama.",
      "clue2": "Skor 5 melakukan manajemen prioritas terukur, berkomunikasi transparan bila butuh penyesuaian, dan menjaga mutu hasil.",
      "hint": "Jangan asal mengiyakan semua tanpa perencanaan dan jangan asal menunda tanpa koordinasi.",
      "stemHtml": "<p class=\"font-medium\">Saat Anda sedang menyelesaikan laporan keuangan bulanan yang jatuh tempo pukul 16.00, atasan mendadak meminta Anda membuat bahan paparan rapat untuk keesokan paginya. Sikap Anda adalah...</p>",
      "options": [
        "Mengatur skala prioritas dengan menuntaskan laporan keuangan terlebih dahulu sebelum pukul 16.00, lalu segera menyusun bahan paparan dengan berkualitas agar keduanya selesai tepat waktu.",
        "Menyampaikan kondisi beban kerja secara jujur kepada atasan dan meminta konfirmasi mana yang lebih didahulukan.",
        "Mengerjakan kedua tugas secara bergantian sedikit demi sedikit agar terlihat ada kemajuan pada keduanya.",
        "Meminta bantuan rekan kerja untuk menyelesaikan laporan keuangan sementara Anda fokus membuat bahan paparan.",
        "Memfokuskan diri pada bahan paparan terlebih dahulu karena baru saja diminta langsung oleh atasan."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Profesionalisme] Skor 5 (A): akuntabel, cermat membaca tenggat nyata (hari ini 16.00 vs besok pagi), langsung mengatur prioritas mandiri tanpa menurunkan kualitas. Skor 4 (B) komunikatif namun soal prioritas waktunya sebenarnya sudah jelas.",
      "trap": "Memilih E (kerjakan yang baru diminta atasan dulu) sehingga tenggat hari ini pukul 16.00 justru terancam lewat!"
    },
    {
      "id": "tkp-tv2-06",
      "subtest": "TKP",
      "clue1": "Adaptasi TIK: rekan senior kesulitan memakai aplikasi presensi dan pelaporan kinerja yang baru diluncurkan kantor.",
      "clue2": "Bedakan \"mendampingi hingga ia mandiri\" (Skor 5) vs \"mengerjakan untuknya\" (Skor 3/4 — tidak mendidik!).",
      "hint": "Di TKP Adaptasi TIK, memandirikan rekan jauh lebih tinggi nilainya daripada mengerjakan tugas mereka.",
      "stemHtml": "<p class=\"font-medium\">Instansi baru saja beralih ke sistem pelaporan kinerja daring. Seorang rekan senior yang segera memasuki masa pensiun merasa kewalahan dan meminta Anda saja yang menginput laporannya setiap pekan. Sikap Anda adalah...</p>",
      "options": [
        "Meluangkan waktu mendampingi beliau langkah demi langkah serta membuatkan catatan panduan sederhana hingga beliau percaya diri menginput laporannya sendiri.",
        "Membantu menginputkan laporannya untuk pekan pertama sambil menunjukkan langkah-langkahnya agar pekan depan ia dapat mencoba sendiri.",
        "Mengirimkan video tutorial resmi dari bagian TI agar beliau dapat mempelajarinya secara perlahan di meja kerja.",
        "Menyarankan beliau menghubungi petugas layanan TI kantor untuk mendapatkan bantuan teknis.",
        "Menyetujui permintaannya untuk menginputkan laporan setiap pekan sebagai bentuk penghormatan kepada senior."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Adaptasi TIK] Skor 5 (A): sabar mendampingi & membekali panduan praktis agar rekan senior ikut beradaptasi dan mandiri (plus menjaga integritas akun pribadi!). Skor 4 (B) baik namun menginputkan akun orang lain kurang ideal.",
      "trap": "Memilih E (menginputkan tiap pekan) karena terasa sopan ke senior, padahal melanggar akuntabilitas akun & tidak mendidik."
    },
    {
      "id": "tkp-tv2-07",
      "subtest": "TKP",
      "clue1": "Sosial Budaya: rekan kerja dari daerah lain memiliki gaya bicara yang terdengar keras dan lugas sehingga sempat disalahpahami tim sebagai sikap marah.",
      "clue2": "Skor 5 menjadi jembatan empati budaya — memahami latar belakang komunikasi dan membantu mencairkan salah paham secara elegan.",
      "hint": "Hindari menilai orang hanya dari intonasi budaya sendiri atau bergosip di belakang.",
      "stemHtml": "<p class=\"font-medium\">Seorang rekan kerja baru dari daerah lain terbiasa berbicara dengan intonasi tinggi dan langsung pada inti pembicaraan. Beberapa anggota tim merasa kurang nyaman karena mengira ia sedang marah. Sikap Anda adalah...</p>",
      "options": [
        "Menjelaskan secara bijak kepada rekan tim bahwa intonasi tersebut merupakan kebiasaan budaya daerah yang tidak bermaksud kasar, sekaligus tetap membangun komunikasi akrab dengan rekan baru tersebut.",
        "Berbicara empat mata dengan rekan baru tersebut agar menyesuaikan volume suaranya saat berbicara di kantor.",
        "Tetap bersikap netral dan fokus pada isi substansi pekerjaannya tanpa memedulikan cara bicaranya.",
        "Menghindari diskusi terlalu lama dengan rekan baru tersebut agar suasana kerja tetap tenang.",
        "Mengusulkan kepada atasan agar rekan baru tersebut diberi pembinaan etika komunikasi."
      ],
      "scores": [
        5,
        4,
        3,
        1,
        2
      ],
      "trick": "[Sosial Budaya] Skor 5 (A): membangun pemahaman lintas budaya untuk mencairkan prasangka dan mewujudkan komunitas kerja harmonis. Skor 4 (B) berniat baik tapi berisiko terkesan memaksakan gaya komunikasi mayoritas.",
      "trap": "Memilih B (langsung menegur intonasi rekan baru) sebelum menjembatani pemahaman budaya kepada tim."
    },
    {
      "id": "tkp-tv2-08",
      "subtest": "TKP",
      "clue1": "Profesionalisme: Anda menemukan kekeliruan kecil pada data laporan yang sudah Anda tanda tangani sebelum dikirim ke pimpinan pusat.",
      "clue2": "Skor 5 mengedepankan akuntabilitas & ketelitian: segera tarik/perbaiki sebelum dikirim meski harus meluangkan waktu ekstra.",
      "hint": "Integritas dan akuntabilitas hasil kerja lebih penting daripada gengsi mengakui kekeliruan.",
      "stemHtml": "<p class=\"font-medium\">Sesaat sebelum kurir mengantarkan laporan evaluasi triwulan yang Anda susun ke kantor pusat, Anda menemukan kesalahan hitung persentase pada satu tabel lampiran. Sikap Anda adalah...</p>",
      "options": [
        "Segera menahan pengiriman, memperbaiki perhitungan tabel dengan teliti, melapor singkat kepada atasan mengenai koreksi tersebut, lalu mengirim laporan yang sudah akurat.",
        "Tetap mengirim laporan tersebut tepat waktu lalu segera menyusulkan lembar perbaikan melalui surat elektronik.",
        "Memperbaiki angkanya secara cepat tanpa memberi tahu atasan agar tidak dianggap kurang teliti.",
        "Meminta pendapat rekan kerja apakah kesalahan pada lampiran tersebut cukup signifikan untuk diperbaiki.",
        "Membiarkannya karena bagian ringkasan eksekutif utama sudah benar dan tenggat pengiriman sudah dekat."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Profesionalisme] Skor 5 (A): akuntabel, transparan kepada atasan, dan memastikan dokumen resmi yang keluar 100% akurat. Skor 4 (B) bertanggung jawab namun pengiriman dua versi rawan membingungkan kantor pusat.",
      "trap": "Memilih C (perbaiki diam-diam tanpa info atasan) padahal laporan sudah diketahui/disahkan atasan."
    },
    {
      "id": "tkp-tv2-09",
      "subtest": "TKP",
      "clue1": "Anti-Radikalisme: dalam diskusi santai saat istirahat, seorang rekan memaksakan pandangan bahwa aturan negara tidak perlu dipatuhi jika berbeda dengan keyakinan kelompoknya.",
      "clue2": "Skor 5 menyikapi bijak: tegaskan secara santun komitmen konstitusi & Pancasila tanpa menyulut permusuhan, dan pantau/laporkan bila mengarah ke radikalisasi aktif.",
      "hint": "Tolak pemaksaan kehendak atas keyakinan pribadi secara dialogis, tegas, dan tidak emosional.",
      "stemHtml": "<p class=\"font-medium\">Saat makan siang bersama, seorang rekan kerja melontarkan pendapat bahwa pegawai tidak wajib menghormati simbol negara dan aturan konstitusi apabila dirasa bertentangan dengan tafsir kelompok pribadinya. Sikap Anda adalah...</p>",
      "options": [
        "Menyampaikan pandangan secara tenang dan argumentatif bahwa Pancasila dan konstitusi justru melindungi keberagaman keyakinan sekaligus menjadi komitmen wajib setiap aparatur negara.",
        "Mengalihkan pembicaraan ke topik pekerjaan agar suasana makan siang tidak berubah menjadi debat panas.",
        "Mendengarkan pendapatnya tanpa menyanggah untuk menghormati kebebasan berbicara rekan kerja.",
        "Langsung membalas dengan nada tinggi dan menuduhnya tidak layak bekerja di instansi pemerintah.",
        "Mencatat ucapannya lalu segera melaporkan kepada pimpinan unit tanpa berdialog dengannya terlebih dahulu."
      ],
      "scores": [
        5,
        3,
        1,
        2,
        4
      ],
      "trick": "[Anti-Radikalisme] Skor 5 (A): tegas dalam prinsip ideologi negara (Pancasila & UUD 1945), disampaikan secara bijak, edukatif, dan tidak emosional. Skor 4 (E) menjaga keamanan institusi tetapi melewati dialog persuasif awal.",
      "trap": "Memilih C (diam atas nama kebebasan berpendapat) — terhadap gagasan anti-konstitusi, ASN wajib memberi penegasan bijak!"
    },
    {
      "id": "tkp-tv2-10",
      "subtest": "TKP",
      "clue1": "Sosial Budaya: jadwal rapat penting tim bertepatan dengan waktu ibadah wajib sebagian anggota tim.",
      "clue2": "Skor 5 menghargai keberagaman dengan mengatur jeda/penyesuaian jadwal tanpa mengorbankan target rapat.",
      "hint": "Harmoni sosial budaya tercapai saat hak beribadah dan target kerja sama-sama dihormati.",
      "stemHtml": "<p class=\"font-medium\">Anda menjadi penanggung jawab rapat evaluasi yang direncanakan berlangsung hingga sore, namun jadwal tersebut beririsan dengan waktu ibadah wajib beberapa peserta rapat. Sikap Anda adalah...</p>",
      "options": [
        "Menyusun agenda rapat dengan menyediakan jeda waktu khusus yang cukup untuk beribadah bagi peserta sehingga semua dapat mengikuti rapat dengan tenang dan tuntas.",
        "Mempersilakan peserta yang ingin beribadah keluar ruangan secara bergantian sementara rapat tetap berjalan.",
        "Mempercepat pembahasan beberapa agenda rapat agar selesai sebelum waktu ibadah tiba.",
        "Menunda seluruh agenda rapat ke hari lain meskipun sebagian besar peserta sudah hadir lengkap.",
        "Melanjutkan rapat sesuai jadwal semula karena pembahasannya bersifat mendesak bagi instansi."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Sosial Budaya] Skor 5 (A): adil, inklusif, menghormati hak ibadah setiap peserta tanpa mengurangi kelengkapan materi rapat. Skor 4 (B) toleran tetapi membuat peserta yang beribadah tertinggal sebagian diskusi penting.",
      "trap": "Memilih B (silakan keluar bergantian) — padahal memberi jeda 15–20 menit jauh lebih menghargai semua peserta."
    },
    {
      "id": "tkp-tv2-11",
      "subtest": "TKP",
      "clue1": "Adaptasi TIK: Anda menerima surel mencurigakan mengatasnamakan kepegawaian yang meminta login ulang akun dinas melalui tautan asing.",
      "clue2": "Skor 5: JANGAN klik tautan, verifikasi lewat kanal resmi kepegawaian, dan laporkan indikasi phishing ke tim TI agar rekan lain tidak menjadi korban!",
      "hint": "Keamanan digital kolektif jauh lebih kuat daripada sekadar menghapus surel di kotak masuk sendiri.",
      "stemHtml": "<p class=\"font-medium\">Anda menerima surat elektronik yang mencatut nama bagian kepegawaian dan meminta Anda segera memperbarui kata sandi akun dinas melalui tautan luar yang alamat situsnya tampak tidak lazim. Sikap Anda adalah...</p>",
      "options": [
        "Tidak mengeklik tautan tersebut, melakukan verifikasi ke bagian kepegawaian lewat jalur resmi, lalu melaporkan indikasi penipuan (phishing) ke tim TI agar pegawai lain segera diperingatkan.",
        "Langsung menghapus surat elektronik tersebut dan menandainya sebagai spam di kotak masuk pribadi Anda.",
        "Menanyakan di grup percakapan kantor apakah rekan-rekan lain juga menerima surel serupa.",
        "Membuka tautannya terlebih dahulu di peramban lain untuk memastikan tampilannya asli atau palsu.",
        "Segera memasukkan data akun karena khawatir akses sistem kepegawaian Anda diblokir."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Adaptasi TIK] Skor 5 (A): literasi keamanan siber tingkat tinggi — tidak klik, verifikasi resmi, DAN lapor tim TI untuk melindungi seluruh instansi. Skor 4 (B) menyelamatkan diri sendiri tetapi tidak mencegah rekan lain tertipu.",
      "trap": "Memilih B (hapus & tandai spam saja) tanpa melapor ke tim TI instansi."
    },
    {
      "id": "tkp-tv2-12",
      "subtest": "TKP",
      "clue1": "Profesionalisme: Anda ditugaskan di luar kota selama 3 hari, padahal pada hari yang sama Anda sudah merencanakan acara keluarga yang tidak bersifat darurat.",
      "clue2": "Skor 5 menunjukkan komitmen kerja profesional sambil tetap mengomunikasikan dengan baik kepada keluarga.",
      "hint": "Utamakan tanggung jawab tugas dinas dibandingkan agenda pribadi non-darurat.",
      "stemHtml": "<p class=\"font-medium\">Atasan menugaskan Anda mewakili instansi melakukan verifikasi lapangan di luar kota selama tiga hari karena pegawai yang semula dijadwalkan mendadak sakit, sementara Anda telah merencanakan liburan akhir pekan bersama keluarga. Sikap Anda adalah...</p>",
      "options": [
        "Menerima penugasan tersebut dengan penuh tanggung jawab, segera menyiapkan bahan verifikasi dengan matang, dan mengomunikasikan penjadwalan ulang liburan secara baik kepada keluarga.",
        "Menerima penugasan dengan syarat dapat pulang lebih awal pada hari ketiga jika pekerjaan lapangan cepat selesai.",
        "Menanyakan terlebih dahulu apakah ada rekan kerja lain yang tidak memiliki rencana akhir pekan.",
        "Meminta izin menyelesaikan verifikasi secara daring saja agar tetap bisa menjalankan rencana keluarga.",
        "Menolak penugasan secara sopan karena rencana liburan keluarga sudah disusun sejak lama."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Profesionalisme] Skor 5 (A): komitmen tinggi terhadap kepentingan organisasi dalam situasi mendesak (rekan sakit) serta tetap bijak berkomunikasi dengan keluarga. Skor 4 (B) bersedia tetapi memberi syarat pribadi.",
      "trap": "Memilih C (tanya rekan lain dulu) yang menunjukkan keraguan dalam memikul tanggung jawab saat darurat."
    },
    {
      "id": "tkp-tv2-13",
      "subtest": "TKP",
      "clue1": "Sosial Budaya: Anda ditempatkan bertugas di daerah dengan adat dan bahasa lokal yang sama sekali belum Anda kenal.",
      "clue2": "Skor 5 aktif mempelajari adat & sapaan dasar setempat sambil membangun hubungan hangat dengan warga.",
      "hint": "Integrasi sosial budaya terjadi saat kita menghormati kearifan lokal secara tulus.",
      "stemHtml": "<p class=\"font-medium\">Anda baru ditempatkan di kantor pelayanan daerah yang mayoritas warganya menggunakan bahasa daerah dan menjunjung tinggi tata krama adat setempat yang belum Anda kuasai. Sikap Anda adalah...</p>",
      "options": [
        "Berinisiatif mempelajari sapaan dasar bahasa daerah dan adat setempat dari rekan lokal agar komunikasi pelayanan terasa lebih hangat dan menghormati budaya warga.",
        "Tetap menggunakan bahasa Indonesia yang santun dan meminta bantuan rekan lokal saat menghadapi warga yang kesulitan berbahasa Indonesia.",
        "Mengamati cara rekan-rekan lokal berinteraksi sambil perlahan menyesuaikan diri dalam beberapa bulan.",
        "Menggunakan bahasa Indonesia formal sepenuhnya karena merupakan bahasa resmi pelayanan negara.",
        "Meminta penempatan di bagian administrasi belakang agar tidak perlu berinteraksi langsung dengan warga."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Sosial Budaya] Skor 5 (A): proaktif belajar bahasa sapaan & tata krama adat lokal untuk membangun kedekatan sosial yang harmonis. Skor 4 (B) baik & sopan namun belum berupaya aktif mempelajari kearifan setempat.",
      "trap": "Memilih D (bahasa formal saja) yang terasa kaku dan kurang membangun harmoni dengan masyarakat lokal."
    },
    {
      "id": "tkp-tv2-14",
      "subtest": "TKP",
      "clue1": "Profesionalisme: hasil kerja tim Anda mendapat catatan perbaikan yang cukup banyak dari pimpinan saat rapat evaluasi.",
      "clue2": "Skor 5 menerima masukan secara terbuka, mengevaluasi akar kekurangan secara objektif, dan segera menyusun langkah perbaikan terukur.",
      "hint": "Sikap profesional melihat kritik kinerja sebagai bahan peningkatan mutu, bukan serangan pribadi.",
      "stemHtml": "<p class=\"font-medium\">Laporan analisis yang telah Anda kerjakan bersama tim selama dua pekan mendapat banyak catatan koreksi dari pimpinan dalam rapat evaluasi karena dinilai kurang tajam pada bagian rekomendasi. Sikap Anda adalah...</p>",
      "options": [
        "Menerima seluruh masukan dengan lapang dada, mencatat poin koreksi secara rinci, lalu segera mengajak tim membedah ulang data agar rekomendasi menjadi jauh lebih tajam dan aplikatif.",
        "Meminta waktu penjelasan tambahan kepada pimpinan mengenai format rekomendasi yang diharapkan sebelum memulai revisi.",
        "Menjelaskan keterbatasan data yang tersedia selama penyusunan agar pimpinan memahami alasan hasil awal tersebut.",
        "Membagi ulang bagian revisi kepada anggota tim yang semula menyusun bab rekomendasi.",
        "Merasa kurang bersemangat karena kerja keras dua pekan terasa belum dihargai, lalu merevisi seperlunya."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Profesionalisme] Skor 5 (A): berorientasi mutu, terbuka terhadap kritik, bertanggung jawab kolektif, dan langsung mengeksekusi perbaikan substansi. Skor 4 (B) baik namun terkesan menunggu arahan format alih-alih mengolah data lebih dalam.",
      "trap": "Memilih C (menjelaskan keterbatasan data) yang terdengar defensif di hadapan kritik konstruktif."
    },
    {
      "id": "tkp-tv2-15",
      "subtest": "TKP",
      "clue1": "Anti-Radikalisme: dalam kegiatan pembinaan pemuda binaan instansi, Anda melihat selebaran anonim yang menyerukan penolakan terhadap Pancasila sebagai dasar negara.",
      "clue2": "Skor 5: bersikap tenang, amankan bukti, laporkan segera ke atasan/pihak berwenang sesuai prosedur, dan perkuat edukasi kebangsaan secara dialogis.",
      "hint": "Terhadap propaganda anti-Pancasila terorganisir di lingkungan kegiatan resmi, diperlukan respons terukur & jalur resmi.",
      "stemHtml": "<p class=\"font-medium\">Saat mendampingi kegiatan pelatihan pemuda binaan instansi, Anda menemukan beberapa selebaran anonim di ruang istirahat yang mengajak peserta menolak Pancasila dan mengganti dasar negara. Sikap Anda adalah...</p>",
      "options": [
        "Mengamankan selebaran tersebut dengan tenang tanpa memicu kepanikan, segera melaporkannya kepada pimpinan kegiatan dan pihak berwenang sesuai prosedur, serta memastikan materi wawasan kebangsaan tersampaikan secara dialogis.",
        "Langsung membuang seluruh selebaran tersebut ke tempat sampah agar tidak sempat dibaca oleh peserta pelatihan.",
        "Segera melaporkan keberadaan selebaran tersebut kepada panitia pelaksana tanpa mengamankannya terlebih dahulu.",
        "Mengambil foto selebaran tersebut lalu mengunggahnya ke media sosial agar masyarakat ikut waspada.",
        "Membiarkannya saja selama kegiatan pelatihan tetap berlangsung tertib hingga selesai."
      ],
      "scores": [
        5,
        3,
        4,
        1,
        2
      ],
      "trick": "[Anti-Radikalisme] Skor 5 (A): bijak, tidak panik, mengamankan bukti, melapor jalur resmi, dan memperkuat literasi kebangsaan secara dialogis. Skor 4 (C) melapor jalur resmi tapi belum mengamankan bukti dari jangkauan peserta; D malah ikut menyebarkan propaganda.",
      "trap": "Memilih B (langsung buang) yang memutus penelusuran sumber penyebaran, atau D (upload medsos) yang malah memperluas jangkauannya."
    },
    {
      "id": "tkp-t1",
      "subtest": "TKP",
      "hint": "FR BKN Adaptasi TIK × Kebocoran Data Pribadi (PDP): saat senior menyarankan \"hapus saja tanpa lapor demi nama baik unit\", Skor 5 WAJIB tetap melapor ke pengelola keamanan informasi!",
      "stemHtml": "<p class=\"font-medium\">Seorang pegawai baru mengunggah tabel berisi NIK, alamat rumah, dan nomor rekening penerima bantuan ke layanan penyimpanan awan (cloud) pribadinya agar bisa dilanjutkan di rumah karena belum mengetahui larangan instansi. Rekan senior menyarankan agar berkas cukup segera dihapus tanpa dilaporkan supaya nama baik unit dan catatan pegawai baru tersebut tetap terjaga. Sikap Anda adalah ....</p>",
      "options": [
        "Meminta pegawai baru tersebut segera menghapus berkas dan mencabut akses tautan, sekaligus tetap melaporkan insiden kepada pengelola keamanan informasi agar jejak akses dan potensi salinan diperiksa resmi.",
        "Meminta pegawai baru menghapus berkas di hadapan Anda saat itu juga lalu bersama-sama memeriksa riwayat akses tautan cloud pribadinya untuk memastikan belum ada pihak luar yang mengunduh.",
        "Meminta pegawai baru menghapus berkas segera dan mengusulkan pembekalan ulang mengenai aturan keamanan data bagi seluruh pegawai baru di unit Anda.",
        "Mengikuti saran rekan senior untuk tidak melaporkannya mengingat ketidaktahuan pegawai baru tersebut, namun memberikan peringatan lisan yang tegas agar tidak terulang.",
        "Mengizinkan berkas disimpan sementara di cloud pribadi asalkan fitur autentikasi dua faktor diaktifkan agar pekerjaan bantuan tidak tertunda."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Aspek: Adaptasi TIK × Keamanan Data] Skor 5 memutus risiko (hapus + cabut akses) SEKALIGUS eskalasi resmi ke pengelola keamanan informasi! Skor 4 (\"cek riwayat tautan sendiri\") adalah JEBAKAN FR BKN: Anda tidak memiliki alat forensik maupun wewenang audit insiden siber; Skor 2 adalah empati palsu yang menutupi pelanggaran PDP!",
      "trap": "Sangat banyak peserta jatuh ke Skor 4 atau Skor 3 karena merasa \"tidak tega\" melaporkan pegawai baru!",
      "clue1": "FR BKN Adaptasi TIK × Kebocoran Data Pribadi (PDP): saat senior menyarankan \"hapus saja tanpa lapor demi nama baik unit\", Skor 5 WAJIB tetap melapor ke pengelola keamanan informasi!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-t2",
      "subtest": "TKP",
      "hint": "FR BKN Anti Radikalisme × Perintah Atasan: saat atasan di rapat pagi memerintahkan unggah kabar yang sudah dibantah polisi, Skor 5 menjaga MARWAH atasan sekaligus patuh FAKTA!",
      "stemHtml": "<p class=\"font-medium\">Dalam rapat pagi unit, atasan meminta Anda segera mengunggah pesan berantai yang menuduh kelompok minoritas tertentu memicu kerusuhan daerah ke akun media sosial resmi kantor sebagai imbauan kewaspadaan. Anda baru saja membaca siaran pers resmi kepolisian yang menyatakan pesan berantai tersebut adalah hoaks. Sikap terbaik Anda adalah ....</p>",
      "options": [
        "Menemui atasan secara pribadi segera seusai rapat untuk memperlihatkan siaran pers bantahan resmi kepolisian dan mengusulkan pembatalan unggahan tersebut.",
        "Menyampaikan langsung di tengah forum rapat bahwa pesan tersebut sudah dibantah kepolisian serta menyarankan agar rencana unggahan ditunda demi verifikasi.",
        "Tidak mengunggah pesan berantai tersebut dan langsung menggantinya dengan mengunggah siaran pers bantahan kepolisian di akun resmi kantor agar masyarakat segera teredukasi.",
        "Tetap mengunggah pesan imbauan tersebut sesuai arahan atasan namun menyunting sebagian kalimatnya dan menonaktifkan kolom komentar agar tidak memicu kegaduhan.",
        "Menunggu arahan lanjutan dari bagian humas pusat terlebih dahulu sambil menunda pengunggahan hingga sore hari tanpa menyampaikan bantahan kepada atasan."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Aspek: Anti Radikalisme × Profesionalisme] Skor 5 (FR BKN asli!): menemui atasan empat mata seusai rapat dengan bukti resmi → hoaks batal tayang + kehormatan atasan di depan staf tetap terjaga! Skor 4 benar secara fakta tapi berisiko mempermalukan atasan di forum; Skor 3 melampaui wewenang tanpa koordinasi!",
      "trap": "Jebakan super tipis antara Skor 5 (temui seusai rapat) vs Skor 4 (sanggah langsung di forum rapat)!",
      "clue1": "FR BKN Anti Radikalisme × Perintah Atasan: saat atasan di rapat pagi memerintahkan unggah kabar yang sudah dibantah polisi, Skor 5 menjaga MARWAH atasan sekaligus patuh FAKTA!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-t3",
      "subtest": "TKP",
      "hint": "FR BKN Anti Radikalisme Halus × Media Sosial: saat mitra sudah terlanjur bertanya tentang status WA rekan, wajib DUA LAPIS AKSI (klarifikasi ke mitra + tegur rekan empat mata)!",
      "stemHtml": "<p class=\"font-medium\">Seorang rekan kerja mengunggah meme bernada merendahkan simbol tempat ibadah agama tertentu di status WhatsApp pribadinya. Tidak lama kemudian, seorang tokoh mitra binaan mengirim pesan kepada Anda menanyakan apakah unggahan tersebut mencerminkan sikap instansi Anda. Tindakan paling tepat adalah ....</p>",
      "options": [
        "Segera menjawab pesan mitra dengan menegaskan bahwa unggahan tersebut bersifat pribadi dan bukan sikap instansi, sekaligus menegur rekan tersebut secara empat mata agar segera menghapusnya.",
        "Menegur rekan tersebut secara pribadi dengan santun untuk segera menghapus statusnya serta mengingatkan kode etik dan netralitas ASN di media sosial.",
        "Menulis tanggapan klarifikasi langsung pada kolom balasan status rekan tersebut agar seluruh kontak yang melihatnya tahu bahwa kantor tidak sependapat.",
        "Melaporkan tangkapan layar status rekan tersebut kepada bagian kepegawaian terlebih dahulu sebelum memberikan jawaban apa pun kepada tokoh mitra.",
        "Menjelaskan kepada tokoh mitra bahwa akun tersebut bersifat pribadi di luar jam dinas sehingga instansi tidak dapat mencampuri unggahan pegawainya."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Aspek: Anti Radikalisme] Skor 5 melakukan DUA LAPIS AKSI sekaligus: pulihkan kepercayaan mitra yang sudah bertanya + hentikan sumbernya lewat teguran empat mata! Skor 4 hanya satu lapis (lupa menjawab keresahan mitra); Skor 3 memicu debat terbuka.",
      "trap": "Opsi Skor 4 terlihat sangat elegan (\"tegur empat mata\"), padahal pesan tokoh mitra dibiarkan menggantung!",
      "clue1": "FR BKN Anti Radikalisme Halus × Media Sosial: saat mitra sudah terlanjur bertanya tentang status WA rekan, wajib DUA LAPIS AKSI (klarifikasi ke mitra + tegur rekan empat mata)!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-t4",
      "subtest": "TKP",
      "hint": "FR BKN Sosial Budaya × Disabilitas Netra: prinsip inklusivitas Skor 5 = TANYAKAN KEBUTUHAN LANGSUNG kepada penyandang disabilitas, bukan berasumsi sepihak!",
      "stemHtml": "<p class=\"font-medium\">Anda menjadi pemateri penyuluhan layanan publik yang banyak menggunakan bagan dan infografis pada layar presentasi. Di baris depan terdapat seorang peserta penyandang disabilitas netra yang hadir tanpa pendamping. Langkah yang paling tepat Anda lakukan adalah ....</p>",
      "options": [
        "Menghampiri peserta tersebut secara ramah sebelum sesi dimulai untuk menanyakan cara penyampaian materi yang paling membantunya, lalu menyesuaikan metode pemaparan Anda.",
        "Langsung mendeskripsikan setiap gambar dan bagan secara lisan dengan terperinci selama paparan berlangsung, lalu menanyakan di akhir sesi apakah penyampaiannya sudah jelas.",
        "Mengirimkan berkas presentasi ke ponsel peserta tersebut agar dapat dibaca menggunakan aplikasi pembaca layar sembari Anda melanjutkan paparan seperti biasa.",
        "Meminta kesediaan peserta yang duduk tepat di sebelahnya untuk membantu menerangkan bagan-bagan visual pada layar selama sesi berlangsung.",
        "Melewati sebagian slide yang berisi bagan rumit dan hanya membacakan poin teks ringkas agar seluruh peserta dapat mengikuti dengan kecepatan sama."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Aspek: Sosial Budaya × Inklusivitas] Skor 5 (FR BKN asli!): menghormati otonomi penyandang disabilitas dengan MENANYAKAN LANGSUNG kebutuhannya sebelum menyesuaikan! Skor 4 niat baik namun memutuskan sepihak di awal; Skor 3 belum tentu kompatibel untuk bagan grafis.",
      "trap": "Hampir semua orang mengira Skor 4 (\"langsung deskripsikan lisan semua bagan\") adalah Skor 5!",
      "clue1": "FR BKN Sosial Budaya × Disabilitas Netra: prinsip inklusivitas Skor 5 = TANYAKAN KEBUTUHAN LANGSUNG kepada penyandang disabilitas, bukan berasumsi sepihak!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-t5",
      "subtest": "TKP",
      "hint": "FR BKN Adaptasi TIK × AI Publik: saat rekan SUDAH mengunggah draf rahasia ke AI publik, Skor 5 bukan cuma mengingatkan—wajib lapor atasan/pengelola keamanan informasi!",
      "stemHtml": "<p class=\"font-medium\">Tenggat penyusunan naskah kebijakan rahasia tinggal dua hari lagi. Anda mendapati rekan satu tim baru saja mengunggah seluruh draf naskah rahasia tersebut ke situs AI generatif publik untuk mempercepat pembuatan ringkasan eksekutif. Sikap paling tepat Anda adalah ....</p>",
      "options": [
        "Mengingatkan rekan tersebut mengenai larangan mengunggah dokumen rahasia ke layanan AI publik sekaligus melaporkan kejadian unggahan tersebut kepada atasan agar risiko kebocoran ditangani resmi.",
        "Meminta rekan tersebut segera menghapus riwayat percakapan di situs AI publik tersebut lalu bersama-sama menyusun ringkasan secara manual hingga selesai.",
        "Menawarkan bantuan meringkas separuh dokumen secara manual agar ia segera berhenti memakai situs AI publik dan tenggat tetap tercapai.",
        "Mengingatkan rekan tersebut agar pada penggunaan berikutnya menghapus nama instansi dan pejabat terlebih dahulu sebelum dimasukkan ke situs AI publik.",
        "Memfokuskan diri menyelesaikan bagian tugas Anda terlebih dahulu sambil berharap data di situs AI tersebut tidak tersebar karena naskah belum final."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Aspek: Adaptasi TIK × Keamanan Informasi] Karena dokumen rahasia SUDAH terlanjur terunggah ke server pihak ketiga (AI publik), sekadar hapus riwayat di browser (Skor 4) tidak menjamin data hilang dari server AI → wajib lapor atasan/TI (Skor 5)!",
      "trap": "Opsi Skor 4 (\"hapus riwayat + ringkas manual bersama\") sangat terasa kompak dan solutif, padahal insiden kebocoran data sudah terjadi!",
      "clue1": "FR BKN Adaptasi TIK × AI Publik: saat rekan SUDAH mengunggah draf rahasia ke AI publik, Skor 5 bukan cuma mengingatkan—wajib lapor atasan/pengelola keamanan informasi!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-t6",
      "subtest": "TKP",
      "hint": "Profesionalisme pasca-pengiriman laporan: akui transparan + kirim revisi segera + buat pencegahan sistemik (bukan ganti diam-diam atau tunda besok)!",
      "stemHtml": "<p class=\"font-medium\">Satu jam setelah laporan analisis anggaran Anda kirimkan kepada pimpinan, Anda menemukan kekeliruan referensi sel pada satu lampiran yang menggeser angka efisiensi sebesar 1,6%. Pimpinan belum membuka berkas tersebut dan kesimpulan utama laporan tidak berubah. Sikap Anda adalah ....</p>",
      "options": [
        "Segera memperbaiki rumus tersebut, mengirimkan versi revisi disertai catatan penjelasan singkat dan transparan mengenai bagian yang diperbarui, serta menambahkan daftar cek verifikasi untuk laporan berikutnya.",
        "Segera mengganti berkas pada folder bersama dengan versi terbaru lalu mengabari sekretaris pimpinan agar berkas lama tidak dicetak untuk rapat.",
        "Menyiapkan lembar ralat ringkas dan menyampaikannya secara langsung pada rapat pembahasan besok pagi agar pimpinan tidak terganggu banyak surel revisi.",
        "Mengonfirmasi terlebih dahulu kepada rekan satu tim apakah selisih 1,6% yang tidak mengubah kesimpulan umum tersebut perlu dikirimkan ulang secara resmi.",
        "Mengirimkan berkas revisi dengan label versi terbaru tanpa memerinci letak kekeliruan rumus agar tampilan laporan tetap terlihat rapi."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Aspek: Profesionalisme] Skor 5: akuntabel + transparan langsung ke pimpinan + perbaikan sistemik (checklist). Skor 4 cepat tapi kurang transparan langsung; Skor 3 menunda sampai besok.",
      "trap": "Opsi Skor 4 dan Skor 3 sama-sama terasa rapi dan menghormati waktu pimpinan.",
      "clue1": "Profesionalisme pasca-pengiriman laporan: akui transparan + kirim revisi segera + buat pencegahan sistemik (bukan ganti diam-diam atau tunda besok)!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-t7",
      "subtest": "TKP",
      "hint": "Adaptasi TIK Keamanan Siber (Phishing): cegah klik + verifikasi kanal resmi + lapor tim TI + ingatkan rekan satu unit yang berisiko menerima email sama!",
      "stemHtml": "<p class=\"font-medium\">Anda menerima surel bertajuk \"Pemutakhiran Data Gaji Wajib Hari Ini\" dari domain mirip kantor (.co bukan .go.id) yang meminta Anda mengunduh lampiran terkompresi dan memasukkan kata sandi akun dinas. Tindakan paling tepat adalah ....</p>",
      "options": [
        "Tidak mengeklik tautan maupun lampiran, memverifikasi keaslian informasi lewat kanal resmi kepegawaian, melaporkan surel phishing ke tim TI, serta mengingatkan rekan satu unit agar waspada.",
        "Mengambil tangkapan layar alamat pengirim lalu melaporkannya kepada tim TI untuk ditindaklanjuti tanpa menyebarkannya ke rekan kerja agar tidak memicu kepanikan.",
        "Segera menandai surel tersebut sebagai spam, menghapusnya dari kotak masuk, lalu mengganti kata sandi akun dinas Anda sebagai langkah pencegahan.",
        "Menghubungi bagian kepegawaian untuk menanyakan kebenaran program pemutakhiran data sebelum memutuskan perlu tidaknya mengunduh berkas.",
        "Membalas surel tersebut dari alamat pribadi tanpa kata sandi untuk menguji apakah pengirim benar-benar admin kepegawaian."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Aspek: Adaptasi TIK] Skor 5 melindungi diri SEKALIGUS kolektif unit (verifikasi + lapor TI + ingatkan rekan)! Skor 4 bagus tapi rekan lain bisa terlanjur mengeklik sebelum tim TI memblokir.",
      "trap": "Opsi Skor 4 (\"tidak menyebar agar tidak panik\") terdengar bijak, padahal peringatan dini di unit sangat krusial saat serangan phishing massal!",
      "clue1": "Adaptasi TIK Keamanan Siber (Phishing): cegah klik + verifikasi kanal resmi + lapor tim TI + ingatkan rekan satu unit yang berisiko menerima email sama!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-t8",
      "subtest": "TKP",
      "hint": "Profesionalisme & Prioritas Tenggat: komunikasikan status progres secara transparan + sepakati urutan prioritas dengan pimpinan + jaga kualitas keduanya!",
      "stemHtml": "<p class=\"font-medium\">Pukul 13.30 Anda sedang menuntaskan laporan rutin wajib bertenggat pukul 16.00 hari ini. Tiba-tiba pimpinan meminta Anda menyiapkan bahan paparan strategis untuk rapat esok pagi pukul 08.00. Sikap paling tepat adalah ....</p>",
      "options": [
        "Menyampaikan progres laporan pukul 16.00 secara jelas kepada pimpinan, menyepakati urutan prioritas menyelesaikan laporan wajib lebih dulu, lalu segera menuntaskan bahan paparan dengan teliti.",
        "Langsung menyanggupi permintaan pimpinan tanpa banyak bertanya, lalu mengerjakan kedua dokumen secara paralel dan bersedia lembur hingga malam agar keduanya rampung.",
        "Menuntaskan laporan pukul 16.00 terlebih dahulu secara tenang, baru kemudian mengabari pimpinan sore harinya saat mulai mengerjakan bahan paparan.",
        "Meminta bantuan rekan satu tim menyelesaikan tahap akhir laporan pukul 16.00 sehingga Anda dapat memusatkan seluruh perhatian pada bahan paparan pimpinan.",
        "Menyampaikan kepada pimpinan bahwa bahan paparan akan lebih rapi bila dikerjakan besok pagi lebih awal setelah laporan hari ini selesai."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Aspek: Profesionalisme] Skor 5 menunjukkan manajemen prioritas & komunikasi transparan sehingga kualitas keduanya terjaga! Skor 4 (paralel + lembur) rawan error karena tidak menyepakati ekspektasi waktu.",
      "trap": "Opsi Skor 4 (\"langsung sanggupi + lembur\") sering mengecoh karena terkesan paling loyal.",
      "clue1": "Profesionalisme & Prioritas Tenggat: komunikasikan status progres secara transparan + sepakati urutan prioritas dengan pimpinan + jaga kualitas keduanya!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-t9",
      "subtest": "TKP",
      "hint": "Anti Radikalisme & Netralitas Layanan: tegakkan prinsip non-diskriminasi secara tenang + layani warga hingga tuntas + laporkan berjenjang untuk pembinaan!",
      "stemHtml": "<p class=\"font-medium\">Seorang rekan satu loket secara halus menolak melayani seorang pemohon karena perbedaan latar belakang keyakinan serta mengajak Anda mengalihkan pemohon tersebut ke loket lain. Tindakan paling tepat adalah ....</p>",
      "options": [
        "Mengingatkannya secara tenang mengenai kewajiban netralitas ASN melayani semua warga tanpa diskriminasi, segera melayani pemohon tersebut hingga tuntas, lalu melaporkan kejadian secara berjenjang untuk pembinaan.",
        "Segera mengambil alih pelayanan pemohon tersebut dengan ramah hingga tuntas agar hak warga tidak terhambat, lalu mengajak rekan tersebut berdiskusi empat mata seusai jam layanan.",
        "Menyampaikan sikap rekan tersebut kepada koordinator loket agar koordinator segera mengatur ulang petugas loket dan menangani pemohon.",
        "Meminta rekan tersebut tetap melayani sesuai nomor antrean sementara Anda mendampingi di sampingnya guna memastikan pelayanan berlangsung objektif.",
        "Melayani pemohon tersebut di loket Anda dengan ramah tanpa memperpanjang pembicaraan agar suasana ruang pelayanan tetap tenang."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Aspek: Anti Radikalisme] Skor 5 tuntas 3 tahap: tegakkan prinsip netralitas + pastikan hak warga terlayani + lapor berjenjang untuk pembinaan! Skor 4 baik tapi pelanggaran diskriminasi ASN tidak cukup selesai di obrolan pribadi.",
      "trap": "Opsi Skor 4 dan Skor 1 terlihat sangat kalem dan menjaga keharmonisan ruang pelayanan.",
      "clue1": "Anti Radikalisme & Netralitas Layanan: tegakkan prinsip non-diskriminasi secara tenang + layani warga hingga tuntas + laporkan berjenjang untuk pembinaan!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-t10",
      "subtest": "TKP",
      "hint": "Adaptasi TIK & Inovasi Kolaboratif: buat prototipe teruji + libatkan pimpinan & tim untuk masukan + terapkan bersama!",
      "stemHtml": "<p class=\"font-medium\">Setiap akhir bulan, unit Anda menghabiskan tiga hari penuh merekap ratusan berkas spreadsheet secara manual dan kerap terjadi salah salin. Anda menguasai rumus otomatisasi dan validasi pada perangkat lunak resmi kantor. Sikap terbaik Anda adalah ....</p>",
      "options": [
        "Merancang prototipe template otomatis beserta uji akurasinya, memaparkannya kepada pimpinan dan rekan kerja untuk menerima masukan, lalu menerapkannya bersama guna memangkas waktu dan kesalahan.",
        "Membuat template otomatis tersebut lalu langsung membagikannya di grup unit agar rekan-rekan yang berminat dapat segera mencobanya pada rekap bulan ini.",
        "Mengusulkan gagasan otomatisasi secara tertulis kepada kepala unit agar dapat dibentuk tim kecil lintas staf untuk merancangnya pada triwulan berikutnya.",
        "Menerapkan template otomatis tersebut pada bagian pekerjaan Anda terlebih dahulu selama beberapa bulan hingga terbukti stabil sebelum memperkenalkannya kepada pimpinan.",
        "Menggunakan template otomatis pada berkas tanggung jawab Anda sendiri sambil tetap bersedia membantu memeriksa rekap manual rekan lain bila diminta."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "[Aspek: Adaptasi TIK × Jejaring Kerja] Skor 5: inisiatif teruji (prototipe + uji akurasi) + melibatkan pimpinan & rekan + implementasi cepat bersama! Skor 4 kurang validasi bersama; Skor 3 terlalu lambat.",
      "trap": "Semua 5 opsi menunjukkan penguasaan TIK — pembedanya adalah kombinasi uji akurasi + pelibatan tim + kecepatan dampak!",
      "clue1": "Adaptasi TIK & Inovasi Kolaboratif: buat prototipe teruji + libatkan pimpinan & tim untuk masukan + terapkan bersama!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-t11",
      "subtest": "TKP",
      "hint": "Penjadwalan piket lintas agama/budaya: Skor 5 susun jadwal adil & sama rata dengan ruang tukar jaga yang disepakati bersama!",
      "stemHtml": "<p class=\"font-medium\">Unit pelayanan Anda tetap harus beroperasi saat libur bersama hari besar keagamaan tertentu. Beberapa pegawai berharap libur penuh sementara pegawai dari latar belakang agama lain juga ingin kesempatan libur yang adil di hari besar masing-masing. Sebagai penyusun jadwal, keputusan Anda adalah ....</p>",
      "options": [
        "Menyusun jadwal piket secara adil dan proporsional bagi seluruh pegawai dengan memprioritaskan cuti bagi yang merayakan serta menyediakan mekanisme tukar jaga yang transparan.",
        "Mengundi seluruh nama pegawai secara acak agar semua orang memiliki peluang yang sama tanpa melihat hari besar masing-masing.",
        "Menugaskan pegawai yang tidak merayakan hari besar tersebut secara penuh tanpa perlu mempertimbangkan jadwal hari besar mereka di bulan lain.",
        "Menyerahkan pembagian jadwal sepenuhnya kepada kesepakatan mayoritas pegawai di ruang rapat.",
        "Meminta pegawai baru saja yang mengisi seluruh jadwal piket hari libur sebagai bentuk pembelajaran."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Pola HOTS: Skor 5 = keadilan proporsional + toleransi aktif (prioritas bagi yang merayakan + jadwal seimbang lintas hari besar + transparan). Undian buta (Skor 4) kurang peka keberagaman.",
      "trap": "Memilih undian acak (Skor 4) karena mengira itu paling 'sama rata', padahal kurang menghargai kebutuhan ibadah.",
      "clue1": "Penjadwalan piket lintas agama/budaya: Skor 5 susun jadwal adil & sama rata dengan ruang tukar jaga yang disepakati bersama!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-t12",
      "subtest": "TKP",
      "hint": "Sosialisasi teknologi ke warga: Skor 5 gunakan bahasa & contoh sederhana yang dekat dengan keseharian warga!",
      "stemHtml": "<p class=\"font-medium\">Anda ditugaskan menyosialisasikan aplikasi pengaduan dan layanan kependudukan baru kepada warga desa yang sebagian besar belum terbiasa menggunakan aplikasi pemerintahan. Cara penyampaian paling efektif adalah ....</p>",
      "options": [
        "Menjelaskan alur aplikasi dengan bahasa sederhana, memakai contoh kasus yang dekat dengan keseharian warga, serta memandu praktik langsung di ponsel mereka.",
        "Membagikan buku panduan cetak bergambar lengkap kepada setiap warga agar dapat dipelajari secara mandiri di rumah.",
        "Menayangkan presentasi slide resmi dari kementerian secara lengkap agar seluruh istilah teknis tersampaikan akurat.",
        "Meminta perangkat desa saja yang mempelajari aplikasi tersebut lalu meneruskannya kepada warga.",
        "Mengarahkan warga menonton video tutorial berdurasi 30 menit di kanal resmi instansi."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Pola HOTS: Skor 5 = adaptif sosial-budaya & TIK → contoh sederhana dekat keseharian warga + praktik langsung! Membagikan panduan cetak (Skor 4) atau video saja (Skor 1) terlalu pasif.",
      "trap": "Memilih membagikan buku panduan cetak (Skor 4) padahal warga butuh demonstrasi konkret yang mudah dipahami.",
      "clue1": "Sosialisasi teknologi ke warga: Skor 5 gunakan bahasa & contoh sederhana yang dekat dengan keseharian warga!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-t13",
      "subtest": "TKP",
      "hint": "Candaan bernuansa SARA di ruang kerja: Skor 5 tegur langsung secara tegas namun santun agar dihentikan, jangan diam atau ikut tertawa!",
      "stemHtml": "<p class=\"font-medium\">Saat istirahat makan siang di ruang kerja, seorang rekan melontarkan candaan yang menyinggung stereotip suku tertentu di hadapan rekan baru yang berasal dari suku tersebut. Rekan baru itu tampak terdiam tidak nyaman. Sikap Anda adalah ....</p>",
      "options": [
        "Segera menegur rekan tersebut secara tegas namun santun bahwa candaan bernuansa SARA tidak pantas di lingkungan kerja, lalu mencairkan suasana dengan menghargai rekan baru.",
        "Mengalihkan pembicaraan ke topik pekerjaan lain agar suasana tidak semakin canggung tanpa menegur siapa pun.",
        "Menunggu hingga jam istirahat selesai lalu mengirim pesan pribadi kepada rekan baru agar tidak memasukkannya ke hati.",
        "Ikut tersenyum sekadarnya agar tidak dianggap kaku, lalu meninggalkan ruang makan siang.",
        "Membiarkan saja karena rekan tersebut memang terkenal suka bercanda kepada semua orang."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Pola HOTS: Skor 5 = tegas menghentikan candaan SARA di tempat dengan cara santun (bukan membiarkan atau sekadar mengalihkan topik!). Mengalihkan topik (Skor 4) tidak mencegah pengulangan.",
      "trap": "Memilih mengalihkan topik (Skor 4) karena merasa lebih 'halus', padahal candaan SARA harus dihentikan tegas.",
      "clue1": "Candaan bernuansa SARA di ruang kerja: Skor 5 tegur langsung secara tegas namun santun agar dihentikan, jangan diam atau ikut tertawa!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-t14",
      "subtest": "TKP",
      "hint": "Perangkat/mesin kerja digital baru: Skor 5 cepat pelajari mandiri cara kerjanya lalu bantu rekan yang kesulitan!",
      "stemHtml": "<p class=\"font-medium\">Kantor Anda baru memasang mesin pemindai arsip otomatis berkecepatan tinggi. Beberapa rekan kerja ragu menggunakannya karena takut salah pencet dan membuat antrean pemindaian menumpuk. Tindakan paling tepat Anda lakukan adalah ....</p>",
      "options": [
        "Segera mempelajari panduan dan cara pengoperasian mesin tersebut secara cermat, mencobanya sesuai prosedur, lalu membantu memandu rekan-rekan yang masih kesulitan.",
        "Mengusulkan kepada bagian umum agar segera menjadwalkan pelatihan resmi bagi seluruh staf minggu depan.",
        "Tetap menggunakan pemindai lama yang sudah dikuasai sambil menunggu rekan lain mencoba mesin baru terlebih dahulu.",
        "Meminta teknisi vendor tetap berjaga di kantor selama sepekan untuk mengoperasikan mesin tersebut.",
        "Memfotokopi lembar petunjuk mesin dan menempelkannya di dinding sebelah alat."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Pola HOTS: Skor 5 = inisiatif belajar cepat (Adaptasi TIK) + berbagi solusi/membantu rekan langsung! Skor 4 hanya mengusulkan pelatihan minggu depan sementara pekerjaan hari ini menumpuk.",
      "trap": "Memilih mengusulkan pelatihan resmi (Skor 4) atau menempel petunjuk di dinding (Skor 1) daripada langsung belajar & membantu.",
      "clue1": "Perangkat/mesin kerja digital baru: Skor 5 cepat pelajari mandiri cara kerjanya lalu bantu rekan yang kesulitan!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-t15",
      "subtest": "TKP",
      "hint": "Rekan/guru senior gagap sistem digital baru: Skor 5 dampingi langsung praktik langkah demi langkah dengan sabar!",
      "stemHtml": "<p class=\"font-medium\">Instansi Anda mewajibkan pelaporan kinerja bulanan melalui aplikasi baru berbasis web. Seorang rekan senior yang akan pensiun dua tahun lagi tampak sangat kesulitan mengunggah dokumen dan hampir menyerah. Langkah paling tepat adalah ....</p>",
      "options": [
        "Meluangkan waktu mendampingi beliau secara langsung praktik langkah demi langkah dengan sabar hingga mampu mengunggah laporannya secara mandiri.",
        "Mengirimkan tautan video tutorial dan panduan PDF yang mudah diikuti agar beliau dapat mempelajarinya perlahan.",
        "Mengambil alih seluruh proses pengunggahan laporan beliau setiap bulan agar laporan unit tidak terlambat.",
        "Menyarankan beliau meminta bantuan staf tata usaha karena Anda juga memiliki target pekerjaan sendiri.",
        "Meminta pengecualian kepada atasan agar pegawai senior tetap diperbolehkan mengumpulkan laporan cetak."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Pola HOTS: Skor 5 = pendampingan langsung yang memberdayakan (bisa mandiri ke depannya)! Mengirim tautan PDF (Skor 4) kurang efektif bagi senior; mengerjakan semuanya tiap bulan (Skor 3) menciptakan ketergantungan.",
      "trap": "Memilih kirim video tutorial/PDF (Skor 4) atau langsung mengambil alih pekerjaan (Skor 3).",
      "clue1": "Rekan/guru senior gagap sistem digital baru: Skor 5 dampingi langsung praktik langkah demi langkah dengan sabar!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-t16",
      "subtest": "TKP",
      "hint": "Ajakan aksi anarkis: Skor 5 tolak tegas tindakan anarkis dan dorong penyampaian aspirasi secara damai sesuai konstitusi!",
      "stemHtml": "<p class=\"font-medium\">Di grup warga lingkungan tempat tinggal Anda, seorang tokoh mengajak massa melakukan aksi protes terhadap kebijakan daerah dengan cara memblokade jalan utama dan merusak fasilitas umum agar tuntutan cepat didengar. Sikap Anda adalah ....</p>",
      "options": [
        "Menolak tegas ajakan tindakan anarkis tersebut serta mengajak warga menyampaikan aspirasi secara damai melalui jalur dialog dan mekanisme hukum yang sah.",
        "Tidak ikut serta dalam aksi tersebut dan memilih keluar diam-diam dari grup percakapan warga.",
        "Menyarankan agar aksi tetap dilakukan di jalan utama namun dibatasi waktunya agar tidak terlalu mengganggu.",
        "Membiarkan warga lain memutuskan sendiri karena setiap orang berhak mengekspresikan kekecewaannya.",
        "Mengikuti aksi tersebut sekadar sebagai bentuk solidaritas tetangga tanpa ikut merusak fasilitas."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Pola HOTS: Skor 5 = sikap tegas Anti-Radikalisme & taat hukum: tolak anarkisme + arahkan ke penyampaian aspirasi damai sesuai aturan! Keluar grup diam-diam (Skor 4) pasif.",
      "trap": "Memilih diam-diam tidak ikut/keluar grup (Skor 4) tanpa menyuarakan penolakan terhadap tindakan anarkis.",
      "clue1": "Ajakan aksi anarkis: Skor 5 tolak tegas tindakan anarkis dan dorong penyampaian aspirasi secara damai sesuai konstitusi!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-t17",
      "subtest": "TKP",
      "hint": "Konten/artikel intoleran di media instansi: Skor 5 tolak tegas publikasinya disertai penjelasan objektif tentang etika & moderasi!",
      "stemHtml": "<p class=\"font-medium\">Sebagai pengelola buletin digital instansi, Anda menerima kiriman artikel opini dari seorang kontributor yang isinya menyudutkan kelompok kepercayaan tertentu dan berpotensi memicu perpecahan. Langkah paling tepat adalah ....</p>",
      "options": [
        "Menolak publikasi artikel tersebut secara tegas disertai penjelasan objektif mengenai standar etika publikasi, netralitas ASN, dan nilai persatuan bangsa.",
        "Tidak memuat artikel tersebut dan mengabaikan pesan kontributor agar tidak terjadi perdebatan panjang.",
        "Memuat artikel tersebut dengan menghapus bagian-bagian yang paling keras tanpa memberi tahu penulisnya.",
        "Meminta kontributor menambahkan catatan bahwa isi tulisan merupakan tanggung jawab pribadi penulis, lalu tetap memuatnya.",
        "Memublikasikannya terlebih dahulu lalu menariknya kembali jika muncul protes dari pembaca."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Pola HOTS: Skor 5 = tolak tegas konten intoleran + edukasi/penjelasan objektif sesuai etika & persatuan! Mengabaikan tanpa penjelasan (Skor 4) kurang edukatif; disclaimer tanggung jawab pribadi (Skor 2) tetap menyebarkan intoleransi.",
      "trap": "Memilih diam/abaikan saja (Skor 4) daripada menolak tegas dengan penjelasan etis.",
      "clue1": "Konten/artikel intoleran di media instansi: Skor 5 tolak tegas publikasinya disertai penjelasan objektif tentang etika & moderasi!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-t18",
      "subtest": "TKP",
      "hint": "Dua pihak berbeda latar belakang berselisih: Skor 5 dengarkan kedua belah pihak secara terbuka tanpa memihak lalu cari titik temu objektif!",
      "stemHtml": "<p class=\"font-medium\">Dua rekan kerja dari latar belakang budaya komunikasi berbeda berselisih tajam: satu pihak menilai gaya bicara rekannya terlalu keras dan tidak sopan, sedangkan pihak lain merasa dirinya hanya berbicara lugas dan jujur. Sebagai penengah di tim, tindakan Anda adalah ....</p>",
      "options": [
        "Mendengarkan penjelasan kedua belah pihak secara terbuka tanpa memihak, menjembatani perbedaan gaya komunikasi budaya mereka, dan menyepakati etika kerja bersama.",
        "Meminta pihak yang berbicara keras untuk langsung meminta maaf terlebih dahulu agar suasana cepat reda.",
        "Menyarankan keduanya mengurangi interaksi langsung dan cukup berkomunikasi lewat laporan tertulis.",
        "Memihak rekan yang paling senior agar struktur penghormatan di kantor tetap terjaga.",
        "Menghindari campur tangan karena menganggap hal tersebut urusan kepribadian masing-masing."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Pola HOTS: Skor 5 = netral, mendengarkan terbuka kedua pihak, peka perbedaan budaya komunikasi, dan membangun kesepakatan bersama!",
      "trap": "Langsung menyuruh salah satu pihak minta maaf (Skor 4) sebelum mendengar konteks kedua belah pihak.",
      "clue1": "Dua pihak berbeda latar belakang berselisih: Skor 5 dengarkan kedua belah pihak secara terbuka tanpa memihak lalu cari titik temu objektif!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-t19",
      "subtest": "TKP",
      "hint": "Insiden keamanan siber (OTP/sandi akun unit kerja bocor): Skor 5 langsung ubah sandi, aktifkan 2FA, laporkan ke tim keamanan TI, dan audit akses!",
      "stemHtml": "<p class=\"font-medium\">Seorang staf tanpa sengaja membagikan kode OTP dan kata sandi akun bersama aplikasi pengelolaan data unit kerja kepada pihak tak dikenal yang mengaku petugas pusat lewat pesan instan. Mengetahui hal itu, tindakan paling tepat Anda lakukan adalah ....</p>",
      "options": [
        "Segera mengganti kata sandi akun terkait, melaporkan insiden ke tim keamanan TI untuk pemeriksaan log akses, serta mengingatkan unit agar tidak pernah membagikan kredensial.",
        "Mengganti kata sandi akun tersebut secara diam-diam tanpa melaporkannya agar rekan yang lalai tidak terkena sanksi.",
        "Menunggu apakah ada perubahan data yang mencurigakan dalam 24 jam ke depan sebelum melapor ke tim TI.",
        "Memarahi staf tersebut di grup kantor lalu meminta ia sendiri yang menghubungi pusat bantuan.",
        "Membiarkannya karena staf tersebut merasa penelepon terdengar meyakinkan seperti petugas pusat."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Skor 5 = respons insiden keamanan siber tuntas (mitigasi cepat ganti sandi + lapor tim TI untuk cek log akses + edukasi pencegahan)! Diam-diam ganti sandi (Skor 4) berisiko meninggalkan celah sesi aktif penyerang.",
      "trap": "Memilih ganti sandi diam-diam (Skor 4) untuk melindungi rekan, padahal insiden kebocoran data negara wajib dilaporkan ke tim TI.",
      "clue1": "Insiden keamanan siber (OTP/sandi akun unit kerja bocor): Skor 5 langsung ubah sandi, aktifkan 2FA, laporkan ke tim keamanan TI, dan audit akses!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-t20",
      "subtest": "TKP",
      "hint": "Pemanfaatan AI untuk dokumen rahasia instansi (Adaptasi TIK 674/2026): Skor 5 tetap manfaatkan teknologi secara aman (hanya sistem internal terotorisasi / tanpa unggah data rahasia ke AI publik)!",
      "stemHtml": "<p class=\"font-medium\">Anda diminta meringkas draf laporan pemeriksaan bernilai strategis dan bersifat rahasia dalam waktu singkat. Rekan Anda menyarankan mengunggah seluruh berkas tersebut ke layanan AI publik gratis agar ringkasan selesai dalam satu menit. Sikap paling tepat Anda adalah ....</p>",
      "options": [
        "Menolak mengunggah dokumen rahasia ke layanan AI publik demi keamanan informasi negara, dan menyusun ringkasan secara mandiri atau menggunakan perangkat internal resmi yang terotorisasi.",
        "Menghapus nama instansi pada halaman sampul saja lalu tetap mengunggah isi dokumennya ke layanan AI publik agar cepat selesai.",
        "Menolak menggunakan teknologi AI maupun aplikasi pengolah kata modern apa pun dan menulis ringkasan secara manual di kertas.",
        "Mengunggah dokumen tersebut ke layanan AI publik menggunakan akun pribadi agar tidak tercatat di jaringan kantor.",
        "Meminta rekan Anda saja yang mengunggahnya ke AI publik lalu mengirimkan hasil ringkasannya kepada Anda."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Skor 5 = Adaptif TIK sekaligus patuh keamanan informasi negara (tolak unggah data rahasia ke AI publik + pakai metode/perangkat internal resmi)! Menghapus sampul saja (Skor 4) tetap membocorkan substansi rahasia.",
      "trap": "Tergoda opsi 'hapus nama instansi saja' (Skor 4) padahal isi dokumen rahasia tetap terekam di server pihak ketiga.",
      "clue1": "Pemanfaatan AI untuk dokumen rahasia instansi (Adaptasi TIK 674/2026): Skor 5 tetap manfaatkan teknologi secara aman (hanya sistem internal terotorisasi / tanpa unggah data rahasia ke AI publik)!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-t21",
      "subtest": "TKP",
      "hint": "Bug sistem aplikasi layanan yang berpotensi menggandakan data penerima bantuan: Skor 5 dokumentasikan bug, lapor tim TI segera, dan pasang verifikasi ganda sementara!",
      "stemHtml": "<p class=\"font-medium\">Saat mengoperasikan aplikasi penyaluran bantuan sosial yang baru diperbarui, Anda menemukan celah bug: setiap tombol simpan ditekan dua kali saat jaringan lambat, nama penerima tercatat ganda dalam daftar pencairan. Langkah paling tepat adalah ....</p>",
      "options": [
        "Segera mendokumentasikan bukti bug dan langkah pemicunya, melaporkannya ke tim pengembang TI untuk perbaikan cepat, serta menyiagakan verifikasi ganda pada daftar pencairan agar tidak terjadi pencairan dobel.",
        "Mengingatkan diri sendiri agar menekan tombol simpan satu kali saja tanpa perlu melaporkannya karena proses pencairan sedang mengejar tenggat.",
        "Menghentikan seluruh layanan penyaluran bantuan di unit Anda sampai aplikasi versi baru dirilis bulan depan.",
        "Menghapus manual data ganda yang terlihat di layar Anda saja tanpa mengecek rekaman dari petugas loket lain.",
        "Mengunggah tangkapan layar celah bug tersebut ke grup media sosial publik agar pengembang cepat tanggap."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Skor 5 = adaptif & sadar risiko TIK (dokumentasi reproduksi bug + lapor tim TI + kontrol verifikasi ganda sementara agar layanan aman)! Hapus manual di layar sendiri saja (Skor 4) tidak mencegah kesalahan di loket lain.",
      "trap": "Memilih menghapus manual di komputer sendiri (Skor 4) tanpa eskalasi sistemik ke tim TI.",
      "clue1": "Bug sistem aplikasi layanan yang berpotensi menggandakan data penerima bantuan: Skor 5 dokumentasikan bug, lapor tim TI segera, dan pasang verifikasi ganda sementara!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-t22",
      "subtest": "TKP",
      "hint": "Konflik lintas generasi soal digitalisasi (muda serba otomatis vs senior khawatir kontrol hilang): Skor 5 jembatani dengan transisi bertahap + mekanisme verifikasi yang meyakinkan semua pihak!",
      "stemHtml": "<p class=\"font-medium\">Di unit kerja Anda terjadi gesekan antara pegawai muda yang ingin mengganti seluruh pencatatan manual ke dasbor otomatis dalam sepekan, dengan pegawai senior yang khawatir hilangnya kendali pemeriksaan detail. Sikap Anda untuk menyatukan tim adalah ....</p>",
      "options": [
        "Memfasilitasi dialog untuk menyepakati transisi bertahap yang memadukan efisiensi dasbor otomatis dengan fitur verifikasi detail yang diusulkan senior, disertai pendampingan bersama.",
        "Mendukung penuh usulan pegawai muda karena transformasi digital tidak boleh ditunda oleh kekhawatiran lama.",
        "Menunda penerapan dasbor otomatis sampai seluruh pegawai senior memasuki masa pensiun.",
        "Membagi tim menjadi dua jalur kerja terpisah: pegawai muda pakai dasbor dan senior tetap pakai buku catatan.",
        "Menyerahkan perdebatan tersebut kepada kepala bagian tanpa ikut memberi masukan."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Skor 5 = sosial budaya + adaptasi TIK (kolaborasi antargenerasi, transisi bertahap, menggabungkan kecepatan sistem & ketelitian kontrol)! Memisahkan dua jalur kerja (Skor 3) memicu duplikasi data.",
      "trap": "Memilih mendukung penuh pegawai muda (Skor 4) padahal perubahan tanpa kolaborasi senior rawan gagal di lapangan.",
      "clue1": "Konflik lintas generasi soal digitalisasi (muda serba otomatis vs senior khawatir kontrol hilang): Skor 5 jembatani dengan transisi bertahap + mekanisme verifikasi yang meyakinkan semua pihak!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-t23",
      "subtest": "TKP",
      "hint": "Pesan propaganda anti-NKRI berkedok diskusi ilmiah di grup komunitas pegawai: Skor 5 ingatkan santun & tegas komitmen wawasan kebangsaan + dorong moderasi grup!",
      "stemHtml": "<p class=\"font-medium\">Di grup percakapan komunitas olahraga pegawai lintas unit, seorang anggota mulai rutin membagikan tautan video berkedok diskusi ilmiah yang isinya meremehkan Pancasila dan mengajak mengganti dasar negara. Sebagai sesama anggota grup, tindakan Anda adalah ....</p>",
      "options": [
        "Mengingatkan secara santun namun tegas bahwa konten yang bertentangan dengan Pancasila dan NKRI tidak pantas dibagikan oleh aparatur negara, serta berkoordinasi dengan admin grup untuk menertibkannya sesuai aturan.",
        "Langsung keluar dari grup tersebut agar tidak dikaitkan dengan konten yang dibagikan anggota tersebut.",
        "Membiarkannya karena grup tersebut bersifat nonformal di luar jam kerja dan setiap orang berhak menonton apa saja.",
        "Membalasnya dengan kata-kata keras dan menyebarkan tangkapan layarnya ke berbagai grup lain untuk mempermalukannya.",
        "Menyimpan tautan video tersebut untuk ditonton sendiri agar tahu isi pemikirannya tanpa memberi respons apa pun."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Skor 5 = Anti-Radikalisme aktif & proporsional (ingatkan tegas namun santun + koordinasi moderasi admin sesuai etika ASN)! Keluar diam-diam (Skor 4) membiarkan paham radikal menyebar di kalangan pegawai.",
      "trap": "Memilih langsung keluar grup diam-diam (Skor 4) karena merasa sudah aman secara pribadi.",
      "clue1": "Pesan propaganda anti-NKRI berkedok diskusi ilmiah di grup komunitas pegawai: Skor 5 ingatkan santun & tegas komitmen wawasan kebangsaan + dorong moderasi grup!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-t24",
      "subtest": "TKP",
      "hint": "Tekanan atasan memoles angka laporan kinerja agar terlihat hijau: Skor 5 tolak tegas & santun berbasis integritas data riil + tawarkan rencana perbaikan konkret!",
      "stemHtml": "<p class=\"font-medium\">Menjelang evaluasi kinerja triwulanan, atasan langsung meminta Anda menaikkan sedikit angka realisasi capaian program pada sistem pelaporan elektronik agar status unit terlihat hijau, dengan alasan selisihnya akan dikejar bulan depan. Respons paling profesional adalah ....</p>",
      "options": [
        "Menolak secara santun dan tegas mengubah angka realisasi karena bertentangan dengan integritas data, lalu menawarkan penyusunan catatan kendala objektif beserta rencana percepatan konkret untuk bulan depan.",
        "Menginput angka sesuai permintaan atasan kali ini saja sambil mencatat angka sebenarnya di arsip pribadi Anda.",
        "Mengosongkan terlebih dahulu kolom capaian yang rendah agar tidak langsung terlihat merah saat evaluasi.",
        "Langsung melaporkan atasan tersebut ke media massa tanpa terlebih dahulu menyampaikan penolakan secara profesional.",
        "Meminta rekan satu tim yang menginput data tersebut agar bukan akun Anda yang tercatat di sistem."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Skor 5 = profesionalisme & integritas data mutlak (tolak manipulasi secara santun & tegas + berikan solusi percepatan nyata)! Mengosongkan kolom (Skor 3) atau menyuruh rekan menginput (Skor 1) tetap melanggar etika.",
      "trap": "Mengikuti permintaan atasan dengan dalih 'akan dikejar bulan depan' (Skor 2) yang merupakan manipulasi laporan.",
      "clue1": "Tekanan atasan memoles angka laporan kinerja agar terlihat hijau: Skor 5 tolak tegas & santun berbasis integritas data riil + tawarkan rencana perbaikan konkret!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    },
    {
      "id": "tkp-t25",
      "subtest": "TKP",
      "hint": "Migrasi arsip ke cloud instansi terkendala koneksi daerah tidak stabil: Skor 5 rancang strategi teknis adaptif (sinkronisasi jam lengang + backup luring terenkripsi sesuai SOP)!",
      "stemHtml": "<p class=\"font-medium\">Kantor cabang Anda di daerah dengan jaringan internet kurang stabil diwajibkan memindahkan arsip digital ke sistem cloud resmi instansi. Proses unggah sering terputus di jam sibuk sehingga staf mulai frustrasi dan ingin kembali menyimpan arsip di flashdisk pribadi. Langkah Anda adalah ....</p>",
      "options": [
        "Menyusun jadwal unggah bertahap pada jam trafik jaringan lengang, menyiapkan penyimpanan cadangan luring terenkripsi milik kantor sesuai SOP, dan berkoordinasi dengan tim TI pusat untuk optimasi jalur data.",
        "Memperbolehkan staf menyimpan salinan sementara di flashdisk pribadi masing-masing asalkan berjanji akan menghapusnya setelah cloud lancar.",
        "Menunda seluruh proses migrasi arsip hingga penyedia layanan internet membangun menara pemancar baru di daerah tersebut.",
        "Meminta seluruh staf tetap mencoba mengunggah bersamaan di jam kerja agar server pusat melihat betapa lambatnya koneksi cabang.",
        "Menggunakan layanan penyimpanan cloud gratis milik pribadi untuk menampung arsip sementara sebelum dipindahkan ke sistem kantor."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Skor 5 = Adaptasi TIK + Keamanan Informasi (solusi teknis realistis: jadwal unggah jam lengang + backup luring terenkripsi milik kantor + koordinasi TI pusat)! Memakai flashdisk/cloud pribadi (Skor 2/1) rawan kebocoran data.",
      "trap": "Mengizinkan flashdisk pribadi sementara (Skor 2) karena tampak praktis di situasi koneksi lambat.",
      "clue1": "Migrasi arsip ke cloud instansi terkendala koneksi daerah tidak stabil: Skor 5 rancang strategi teknis adaptif (sinkronisasi jam lengang + backup luring terenkripsi sesuai SOP)!",
      "clue2": "Coret 3 opsi yang pasif, defensif, atau melempar masalah, lalu adu 2 opsi terkuat pada aspek verifikasi & solusi tuntas."
    }
  ]
};
