// Bank Soal HOTS Terkurasi SKD CPNS 2026/2027 (KepmenPANRB 674/2026)
window.CURATED_BANKS = {
  "tiu-ds": [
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
    },
    {
      "id": "mit26-tiu-ds-115",
      "subtest": "TIU",
      "hint": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue1": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue2": "Bandingkan langsung menggunakan penyederhanaan faktor/rasio tanpa menghitung angka besar mentah-mentah.",
      "stemHtml": "<p class=\"font-medium\">Sebuah panti asuhan memiliki persediaan beras sebanyak Q kilogram yang cukup untuk memenuhi kebutuhan 150 anak selama 20 hari. Karena adanya musibah banjir, sebanyak 20% dari total persediaan beras tersebut membusuk dan tidak dapat dikonsumsi. Pada saat yang sama, jumlah anak di panti tersebut berkurang sebanyak 75% karena telah dijemput oleh kerabatnya. Berapa hari sisa beras yang ada dapat digunakan hingga habis?</p>",
      "options": [
        "40 hari",
        "48 hari",
        "60 hari",
        "64 hari",
        "80 hari"
      ],
      "answer": 3,
      "trick": "Dari soal ini dapat kita selesaikan dengan pembandingan 3 variabel, yaitu H = T W",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-ds-124",
      "subtest": "TIU",
      "hint": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue1": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue2": "Bandingkan langsung menggunakan penyederhanaan faktor/rasio tanpa menghitung angka besar mentah-mentah.",
      "stemHtml": "<p class=\"font-medium\">Tidak ada produk skincare yang mengandung merkuri yang aman digunakan setiap hari. Beberapa krim pemutih wajah merupakan produk yang aman digunakan setiap hari.<br>Kesimpulan yang paling tepat adalah</p>",
      "options": [
        "Semua krim pemutih wajah mengandung merkuri",
        "Sebagian krim pemutih wajah tidak mengandung merkuri",
        "Semua krim pemutih wajah tidak mengandung merkuri",
        "Sebagian produk skincare yang mengandung merkuri aman digunakan setiap hari",
        "Semua produk skincare yang aman digunakan setiap hari adalah krim pemutih wajah"
      ],
      "answer": 1,
      "trick": "Berdasarkan premis pertama, diketahui bahwa tidak ada produk skincare yang mengandung merkuri yang aman digunakan setiap hari. Hal ini berarti jika suatu produk aman digunakan setiap hari, maka produk tersebut pasti tidak mengandung merkuri. Premis kedua menyatakan bahwa beberapa krim pemutih wajah merupakan produk yang aman digunakan setiap hari. Karena produk yang aman digunakan setiap hari tidak mungkin mengandung",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-ds-127",
      "subtest": "TIU",
      "hint": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue1": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue2": "Bandingkan langsung menggunakan penyederhanaan faktor/rasio tanpa menghitung angka besar mentah-mentah.",
      "stemHtml": "<p class=\"font-medium\">Di sebuah bazar sekolah, terdapat dua jenis kupon belanja<br>X<br>Y<br>Kupon A bernilai Rp 5.000 per lembar<br>Jumlah kupon B adalah 3 kali jumlah kupon A, dengan nilai Rp 10.000 per lembar<br>Pada akhir acara diketahui terdapat 18 kupon A yang digunakan pengunjung.<br>Jika setiap stan penukaran hanya mampun melayani penukaran kupon dengan total nilai maksimal Rp 90.000, berapa minimal jumlah stan penukaran yang diperlukan untuk melayani semua kupon tersebut?</p>",
      "options": [
        "6",
        "7",
        "8",
        "9",
        "10"
      ],
      "answer": 1,
      "trick": "Jumlah kupon B: Kupon B = 18 3 = 54 kupon Total nilai semua kupon = Nilai kupon A + Nilai kupon B = (18 5.000) + (54 10.000) = 90.000 + 540.000 = Rp630.000 Jumlah stan penukaran = Rp630.000 Rp90.000 = 7 Jadi minimal jumlah stan penukaran yang diperlukan adalah 7. Jawaban: B",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-ds-128",
      "subtest": "TIU",
      "hint": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue1": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue2": "Bandingkan langsung menggunakan penyederhanaan faktor/rasio tanpa menghitung angka besar mentah-mentah.",
      "stemHtml": "<p class=\"font-medium\">Sebuah toko menjual kue kering dengan harga Rp 7.500 per kotak. Pada hari tertentu, toko tersebut memberikan diskon Rp 15.000 untuk setiap pembelian yang total harganya melebihi Rp 180.000. Diketahui setelah mendapatkan diskon tersebut, seorang pembeli membayar Rp 172.500. Berapakah jumlah kotak kue kering yang dibeli pembeli tersebut?</p>",
      "options": [
        "23",
        "24",
        "25",
        "26",
        "27"
      ],
      "answer": 2,
      "trick": "Harga sebelum diskon = 172.500 + 15.000 = 187.500 Karena 187.500 > 180.000, maka diskon memang berlaku Jumlah kotak kue 187.500 7.500 = 25 Sehingga jumlah kotak kue yang dibeli adalah 25 kotak. Jawaban : C",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-ds-129",
      "subtest": "TIU",
      "hint": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue1": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue2": "Bandingkan langsung menggunakan penyederhanaan faktor/rasio tanpa menghitung angka besar mentah-mentah.",
      "stemHtml": "<p class=\"font-medium\">Dalam suatu rangkaian proses seleksi proyek penelitian, terdapat aturan mengenai urutan beberapa tahap kegiatan. Analisis Data (A) dilakukan setelah Pengumpulan Data (P). Diskusi Tim (D) dilaksanakan setelah Analisis Data (A) tetapi sebelum Evaluasi Hasil (E). Evaluasi Hasil (E) hanya dapat dilakukan setelah Diskusi Tim (D) selesai. Sementara itu, Revisi Laporan (R) hanya dilakukan setelah Evaluasi Hasil (E) apabila masih ditemukan kekurangan.<br>Berdasarkan ketentuan tersebut, urutan tahapan yang mungkin terjadi adalah ....</p>",
      "options": [
        "P A E D R",
        "P D A E R",
        "D P A E R",
        "P A D E R",
        "P A D R E"
      ],
      "answer": 3,
      "trick": "Diketahui, Analisis Data (A) dilakukan setelah Pengumpulan Data (P). Diskusi Tim (D) dilaksanakan setelah Analisis Data (A) tetapi sebelum Evaluasi Hasil (E). Evaluasi Hasil (E) hanya dapat dilakukan setelah Diskusi Tim (D) selesai Revisi Laporan (R) hanya dilakukan setelah Evaluasi Hasil (E) apabila masih ditemukan kekurangan Berdasarkan informasi tersebut didapatkan urutan: Jika evaluasi hasil masih ditemukan kekur",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-ds-277",
      "subtest": "TIU",
      "hint": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue1": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue2": "Bandingkan langsung menggunakan penyederhanaan faktor/rasio tanpa menghitung angka besar mentah-mentah.",
      "stemHtml": "<p class=\"font-medium\">Sebuah proyek perumahan direncanakan selesai dalam waktu 42 hari jika dikerjakan oleh 54 pekerja. Pada hari ke-25, pekerjaan dihentikan selama 6 hari. Berapa tambahan pekerja yang dibutuhkan agar pembangunan perumahan selesai tepat waktu?</p>",
      "options": [
        "20 pekerja",
        "24 pekerja",
        "25 pekerja",
        "27 pekerja",
        "30 pekerja"
      ],
      "answer": 3,
      "trick": "Sisa hari normal = 42 - 24 = 18 hari. Sisa waktu setelah libur 6 hari = 18 - 6 = 12 hari. Jumlah total pekerja = (18 × 54) / 12 = 81 orang. Tambahan pekerja = 81 - 54 = 27 orang. Jawaban: D",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-ds-278",
      "subtest": "TIU",
      "hint": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue1": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue2": "Bandingkan langsung menggunakan penyederhanaan faktor/rasio tanpa menghitung angka besar mentah-mentah.",
      "stemHtml": "<p class=\"font-medium\">Sebuah kamera disewakan dengan harga Rp135.000,00/hari. Jika Arnold membayar Rp810.000,00, berapa lama ia menyewa kamera tersebut?</p>",
      "options": [
        "4 hari",
        "5 hari",
        "6 hari",
        "7 hari",
        "8 hari"
      ],
      "answer": 2,
      "trick": "Lama menyewa = Total Bayar / Tarif per Hari = 810.000 / 135.000 = 6 hari. Jawaban yang tepat adalah C. Jawaban: C",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-ds-279",
      "subtest": "TIU",
      "hint": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue1": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue2": "Bandingkan langsung menggunakan penyederhanaan faktor/rasio tanpa menghitung angka besar mentah-mentah.",
      "stemHtml": "<p class=\"font-medium\">Sebuah proyek pembangunan ruko dapat diselesaikan dalam waktu 36 hari jika dikerjakan 50 orang dengan beban kerja yang sama setiap hari. Setelah 12 hari bekerja, jumlah pekerja bertambah 50% dari jumlah semula. Dengan tambahan pekerja ini, berapa hari yang dibutuhkan untuk menyelesaikan sisa pekerjaan tersebut jika dibandingkan dengan rencana awal?</p>",
      "options": [
        "4 hari lebih cepat",
        "5 hari lebih cepat",
        "6 hari lebih cepat",
        "7 hari lebih cepat",
        "8 hari lebih cepat"
      ],
      "answer": 4,
      "trick": "Sisa hari normal = 36 - 12 = 24 hari dengan 50 orang. Jumlah pekerja bertambah menjadi 50 + 25 = 75 orang. Sisa waktu penyelesaian = (24 × 50) / 75 = 16 hari. Maka selesai 24 - 16 = 8 hari lebih cepat. Jawaban: E",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-ds-299",
      "subtest": "TIU",
      "hint": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue1": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue2": "Bandingkan langsung menggunakan penyederhanaan faktor/rasio tanpa menghitung angka besar mentah-mentah.",
      "stemHtml": "<p class=\"font-medium\">Seorang penjual es krim keliling mengikuti program insentif dari distributor. Dalam program tersebut, penjual akan mendapatkan bonus Rp1.000,00 per bungkus jika berhasil menjual minimal 40 bungkus dalam sehari. Namun, jika penjualan dalam sehari kurang dari 40 bungkus, penghasilannya akan dikenakan potongan sebesar Rp10.000,00.<br><br>Dalam seminggu (7 hari), penjual tersebut melaporkan hasil penjualannya sebagai berikut:<br><br>| Waktu | Hasil Penjualan |<br>| --- | --- |<br>| Hari pertama | 45 bungkus |<br>| Hari kedua | 36 bungkus |<br>| Hari ketiga | 50 bungkus |<br>| Hari keempat | 60 bungkus |<br>| Hari kelima | 30 bungkus |<br>| Hari keenam | 40 bungkus |<br>| Hari ketujuh | 35 bungkus |<br><br>Berapa total uang yang diterima penjual tersebut setelah perhitungan bonus dan potongan?</p>",
      "options": [
        "Rp140.000,00",
        "Rp155.000,00",
        "Rp165.000,00",
        "Rp170.000,00",
        "Rp175.000,00"
      ],
      "answer": 2,
      "trick": "Bonus (jika >= 40): Hari 1: 45 x 1000 = 45.000 Hari 3: 50 x 1000 = 50.000 Hari 4: 60 x 1000 = 60.000 Hari 6: 40 x 1000 = 40.000 Total Bonus = 195.000 Potongan (jika < 40): Hari 2, Hari 5, Hari 7 (3 hari) x 10.000 = 30.000 Total Uang = 195.000 - 30.000 = 165.000.",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-ds-307",
      "subtest": "TIU",
      "hint": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue1": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue2": "Bandingkan langsung menggunakan penyederhanaan faktor/rasio tanpa menghitung angka besar mentah-mentah.",
      "stemHtml": "<p class=\"font-medium\">Hari ini cerah. Jika semua pakaian kering, maka lemari penuh. Jika hari cerah, maka semua pakaian kering.</p>",
      "options": [
        "Lemari penuh",
        "Sebagian pakaian kering",
        "Semua pakaian tidak kering",
        "Lemari terisi sebagian",
        "Pakaian dimasukkan ke lemari semua"
      ],
      "answer": 0,
      "trick": "Silogisme Modus Ponens bertingkat: 1. Hari cerah -> Semua pakaian kering. 2. Semua pakaian kering -> Lemari penuh. 3. Faktanya hari cerah, maka simpulan yang sah adalah Lemari penuh.",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-ds-309",
      "subtest": "TIU",
      "hint": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue1": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue2": "Bandingkan langsung menggunakan penyederhanaan faktor/rasio tanpa menghitung angka besar mentah-mentah.",
      "stemHtml": "<p class=\"font-medium\">Terdapat 12 ekor bebek menghabiskan stok pakan selama 48 hari, kemudian berkurang 3 ekor bebek, maka stok pakan tersebut habis dalam berapa hari?</p>",
      "options": [
        "40 hari",
        "48 hari",
        "56 hari",
        "64 hari",
        "72 hari"
      ],
      "answer": 3,
      "trick": "Perbandingan berbalik nilai: 12 ekor -> 48 hari. Bebek sisa = 12 - 3 = 9 ekor. (12 x 48) / 9 = 576 / 9 = 64 hari.",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-ds-310",
      "subtest": "TIU",
      "hint": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue1": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue2": "Bandingkan langsung menggunakan penyederhanaan faktor/rasio tanpa menghitung angka besar mentah-mentah.",
      "stemHtml": "<p class=\"font-medium\">Pembangunan sebuah gedung bertingkat ditargetkan selesai dalam waktu 54 hari dengan total pekerja 35 orang. Setelah dikerjakan 30 hari pekerjaan dihentikan selama 14 hari. Berapa banyak tambahan pekerja agar rumah selesai sesuai target?</p>",
      "options": [
        "88 pekerja",
        "49 pekerja",
        "50 pekerja",
        "52 pekerja",
        "55 pekerja"
      ],
      "answer": 1,
      "trick": "Sisa hari ideal = 54 - 30 = 24 hari. Terhenti 14 hari, sisa hari tersisa = 24 - 14 = 10 hari. Beban kerja sisa = 24 hari x 35 pekerja = 840 worker-days. Jumlah pekerja dibutuhkan = 840 / 10 = 84 pekerja. Tambahan pekerja = 84 - 35 = 49 pekerja.",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-ds-314",
      "subtest": "TIU",
      "hint": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue1": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue2": "Bandingkan langsung menggunakan penyederhanaan faktor/rasio tanpa menghitung angka besar mentah-mentah.",
      "stemHtml": "<p class=\"font-medium\">Sebuah proyek direncanakan dapat diselesaikan oleh 70 pekerja dalam waktu 24 hari. Tepat sebelum pengerjaan, sebanyak 22 pekerja dipindahkan ke proyek lain, sehingga jumlah pekerja berkurang. Berapa total waktu yang dibutuhkan untuk menyelesaikan proyek hingga selesai?</p>",
      "options": [
        "30 hari",
        "35 hari",
        "40 hari",
        "45 hari",
        "50 hari"
      ],
      "answer": 1,
      "trick": "Sisa pekerja = 70 - 22 = 48 pekerja. Perbandingan berbalik nilai: (70 x 24) / 48 = 1680 / 48 = 35 hari.",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mitja-tiu-ds-326",
      "subtest": "TIU",
      "hint": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue1": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue2": "Bandingkan langsung menggunakan penyederhanaan faktor/rasio tanpa menghitung angka besar mentah-mentah.",
      "stemHtml": "<p class=\"font-medium\">Sebuah baju berharga Rp250.000 mendapat diskon 20%, kemudian pembeli mendapat potongan tambahan 10% dari harga setelah diskon pertama. Berapa harga yang dibayar?</p>",
      "options": [
        "Rp175.000",
        "Rp180.000",
        "Rp185.000",
        "Rp190.000",
        "Rp200.000"
      ],
      "answer": 1,
      "trick": "Diskon bertingkat dihitung berurutan, bukan dijumlahkan. Setelah diskon 20%: 250.000 x 0,8 = 200.000. Setelah potongan 10%: 200.000 x 0,9 = 180.000. Jika keliru menjumlahkan menjadi 30%, hasilnya 175.000 (pengecoh A).",
      "trap": "Tergesa-gesa menarik simpulan atau salah menerapkan syarat mutlak pada soal penalaran/kuantitatif."
    },
    {
      "id": "mitja-tiu-ds-327",
      "subtest": "TIU",
      "hint": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue1": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue2": "Bandingkan langsung menggunakan penyederhanaan faktor/rasio tanpa menghitung angka besar mentah-mentah.",
      "stemHtml": "<p class=\"font-medium\">Sebuah kendaraan menempuh jarak 180 km dalam waktu 2 jam 30 menit. Berapa kecepatan rata-ratanya?</p>",
      "options": [
        "64 km/jam",
        "68 km/jam",
        "70 km/jam",
        "72 km/jam",
        "75 km/jam"
      ],
      "answer": 3,
      "trick": "Ubah waktu menjadi 2,5 jam. Kecepatan rata-rata = jarak dibagi waktu = 180 : 2,5 = 72 km/jam.",
      "trap": "Tergesa-gesa menarik simpulan atau salah menerapkan syarat mutlak pada soal penalaran/kuantitatif."
    },
    {
      "id": "mitja-tiu-ds-328",
      "subtest": "TIU",
      "hint": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue1": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue2": "Bandingkan langsung menggunakan penyederhanaan faktor/rasio tanpa menghitung angka besar mentah-mentah.",
      "stemHtml": "<p class=\"font-medium\">Suatu pekerjaan dapat diselesaikan 6 orang dalam 12 hari. Jika dikerjakan 9 orang dengan kecepatan kerja sama, pekerjaan selesai dalam...</p>",
      "options": [
        "6 hari",
        "7 hari",
        "8 hari",
        "9 hari",
        "10 hari"
      ],
      "answer": 2,
      "trick": "Ini perbandingan berbalik nilai. Total beban kerja = 6 x 12 = 72 orang-hari. Dengan 9 orang, waktunya 72 : 9 = 8 hari.",
      "trap": "Tergesa-gesa menarik simpulan atau salah menerapkan syarat mutlak pada soal penalaran/kuantitatif."
    },
    {
      "id": "mitja-tiu-ds-329",
      "subtest": "TIU",
      "hint": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue1": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue2": "Bandingkan langsung menggunakan penyederhanaan faktor/rasio tanpa menghitung angka besar mentah-mentah.",
      "stemHtml": "<p class=\"font-medium\">Nilai rata-rata lima siswa adalah 72. Jika seorang siswa dengan nilai 84 bergabung, berapa rata-rata keenam siswa tersebut?</p>",
      "options": [
        "73",
        "74",
        "75",
        "76",
        "78"
      ],
      "answer": 1,
      "trick": "Jumlah nilai lima siswa = 5 x 72 = 360. Setelah ditambah 84 menjadi 444, lalu dibagi 6 hasilnya 74.",
      "trap": "Tergesa-gesa menarik simpulan atau salah menerapkan syarat mutlak pada soal penalaran/kuantitatif."
    },
    {
      "id": "mitja-tiu-ds-330",
      "subtest": "TIU",
      "hint": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue1": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue2": "Bandingkan langsung menggunakan penyederhanaan faktor/rasio tanpa menghitung angka besar mentah-mentah.",
      "stemHtml": "<p class=\"font-medium\">Perbandingan uang Ani dan Budi adalah 3 : 5. Jika selisih uang mereka Rp40.000, berapa jumlah uang keduanya?</p>",
      "options": [
        "Rp120.000",
        "Rp140.000",
        "Rp160.000",
        "Rp180.000",
        "Rp200.000"
      ],
      "answer": 2,
      "trick": "Selisih perbandingan adalah 5 - 3 = 2 bagian yang bernilai Rp40.000, sehingga 1 bagian = Rp20.000. Jumlah keduanya 3 + 5 = 8 bagian = 8 x 20.000 = Rp160.000.",
      "trap": "Tergesa-gesa menarik simpulan atau salah menerapkan syarat mutlak pada soal penalaran/kuantitatif."
    },
    {
      "id": "mitja-tiu-ds-331",
      "subtest": "TIU",
      "hint": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue1": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue2": "Bandingkan langsung menggunakan penyederhanaan faktor/rasio tanpa menghitung angka besar mentah-mentah.",
      "stemHtml": "<p class=\"font-medium\">Bandingkan kedua nilai berikut.<br>P = rata-rata dari 4, 6, 8, dan 10<br>Q = median dari 3, 5, 9, 11, dan 13</p>",
      "options": [
        "P lebih besar daripada Q",
        "P lebih kecil daripada Q",
        "P sama dengan Q",
        "2P sama dengan Q",
        "Hubungan P dan Q tidak dapat ditentukan"
      ],
      "answer": 1,
      "trick": "P = (4 + 6 + 8 + 10) : 4 = 28 : 4 = 7. Data Q sudah terurut sehingga mediannya nilai tengah, yaitu 9. Karena 7 lebih kecil daripada 9, P lebih kecil daripada Q.",
      "trap": "Tergesa-gesa menarik simpulan atau salah menerapkan syarat mutlak pada soal penalaran/kuantitatif."
    },
    {
      "id": "mitja-tiu-ds-335",
      "subtest": "TIU",
      "hint": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue1": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue2": "Bandingkan langsung menggunakan penyederhanaan faktor/rasio tanpa menghitung angka besar mentah-mentah.",
      "stemHtml": "<p class=\"font-medium\">Sebuah instansi membeli 45 unit komputer seharga Rp6.000.000 per unit dan mendapat potongan 12%. Berapa total yang dibayarkan?</p>",
      "options": [
        "Rp228.600.000",
        "Rp235.400.000",
        "Rp237.600.000",
        "Rp241.200.000",
        "Rp243.800.000"
      ],
      "answer": 2,
      "trick": "Harga sebelum potongan adalah 45 x 6.000.000 = 270.000.000. Potongan 12% berarti membayar 88%, yaitu 270.000.000 x 0,88 = 237.600.000.",
      "trap": "Tergesa-gesa menarik simpulan atau salah menerapkan syarat mutlak pada soal penalaran/kuantitatif."
    },
    {
      "id": "mitja-tiu-ds-336",
      "subtest": "TIU",
      "hint": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue1": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue2": "Bandingkan langsung menggunakan penyederhanaan faktor/rasio tanpa menghitung angka besar mentah-mentah.",
      "stemHtml": "<p class=\"font-medium\">Seorang pegawai berangkat pukul 06.30 dengan kecepatan rata-rata 40 km/jam dan tiba pukul 08.00. Berapa jarak yang ditempuh?</p>",
      "options": [
        "50 km",
        "55 km",
        "60 km",
        "65 km",
        "70 km"
      ],
      "answer": 2,
      "trick": "Lama perjalanan dari 06.30 sampai 08.00 adalah 1,5 jam. Jarak = kecepatan x waktu = 40 x 1,5 = 60 km.",
      "trap": "Tergesa-gesa menarik simpulan atau salah menerapkan syarat mutlak pada soal penalaran/kuantitatif."
    },
    {
      "id": "mitja-tiu-ds-337",
      "subtest": "TIU",
      "hint": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue1": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue2": "Bandingkan langsung menggunakan penyederhanaan faktor/rasio tanpa menghitung angka besar mentah-mentah.",
      "stemHtml": "<p class=\"font-medium\">Perbandingan jumlah pegawai laki-laki dan perempuan di sebuah kantor adalah 7 : 5. Jika jumlah seluruh pegawai 144 orang, berapa jumlah pegawai perempuan?</p>",
      "options": [
        "56",
        "60",
        "64",
        "68",
        "84"
      ],
      "answer": 1,
      "trick": "Jumlah perbandingan adalah 7 + 5 = 12 bagian untuk 144 orang, sehingga 1 bagian bernilai 12 orang. Pegawai perempuan sebanyak 5 bagian yaitu 5 x 12 = 60 orang.",
      "trap": "Tergesa-gesa menarik simpulan atau salah menerapkan syarat mutlak pada soal penalaran/kuantitatif."
    },
    {
      "id": "mitja-tiu-ds-338",
      "subtest": "TIU",
      "hint": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue1": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue2": "Bandingkan langsung menggunakan penyederhanaan faktor/rasio tanpa menghitung angka besar mentah-mentah.",
      "stemHtml": "<p class=\"font-medium\">Sebuah pekerjaan diselesaikan A dalam 10 hari dan oleh B dalam 15 hari. Jika keduanya bekerja bersama, pekerjaan selesai dalam...</p>",
      "options": [
        "5 hari",
        "6 hari",
        "7 hari",
        "8 hari",
        "12 hari"
      ],
      "answer": 1,
      "trick": "Dalam sehari A menyelesaikan 1/10 bagian dan B menyelesaikan 1/15 bagian. Bersama-sama mereka menyelesaikan 1/10 + 1/15 = 3/30 + 2/30 = 5/30 = 1/6 bagian per hari, sehingga selesai dalam 6 hari.",
      "trap": "Tergesa-gesa menarik simpulan atau salah menerapkan syarat mutlak pada soal penalaran/kuantitatif."
    },
    {
      "id": "mitja-tiu-ds-339",
      "subtest": "TIU",
      "hint": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue1": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue2": "Bandingkan langsung menggunakan penyederhanaan faktor/rasio tanpa menghitung angka besar mentah-mentah.",
      "stemHtml": "<p class=\"font-medium\">Nilai rata-rata ujian 30 siswa adalah 78. Setelah nilai seorang siswa diperbaiki dari 60 menjadi 90, berapa rata-rata yang baru?</p>",
      "options": [
        "78",
        "79",
        "80",
        "81",
        "82"
      ],
      "answer": 1,
      "trick": "Total nilai awal adalah 30 x 78 = 2.340. Perbaikan menambah 30 poin sehingga total menjadi 2.370. Rata-rata baru 2.370 : 30 = 79.",
      "trap": "Tergesa-gesa menarik simpulan atau salah menerapkan syarat mutlak pada soal penalaran/kuantitatif."
    },
    {
      "id": "mitja-tiu-ds-340",
      "subtest": "TIU",
      "hint": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue1": "Ubah teks ke bentuk variabel/rasio di kertas buram, lalu cek apakah ada kasus batas (nol, negatif, atau pecahan).",
      "clue2": "Bandingkan langsung menggunakan penyederhanaan faktor/rasio tanpa menghitung angka besar mentah-mentah.",
      "stemHtml": "<p class=\"font-medium\">Bandingkan kedua nilai berikut.<br>P = keliling persegi dengan sisi 9 cm<br>Q = keliling persegi panjang berukuran 12 cm x 6 cm</p>",
      "options": [
        "P lebih besar daripada Q",
        "P lebih kecil daripada Q",
        "P sama dengan Q",
        "2P sama dengan Q",
        "Hubungan P dan Q tidak dapat ditentukan"
      ],
      "answer": 2,
      "trick": "Keliling persegi = 4 x 9 = 36 cm. Keliling persegi panjang = 2 x (12 + 6) = 36 cm. Keduanya sama meskipun luasnya berbeda.",
      "trap": "Tergesa-gesa menarik simpulan atau salah menerapkan syarat mutlak pada soal penalaran/kuantitatif."
    }
  ],
  "tiu-induktif": [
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
    },
    {
      "id": "mit26-tiu-induktif-110",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Tidak ada makanan yang mengandung bahan pengawet berbahaya yang lolos sertifikasi kesehatan. Sebagian produk makanan impor telah lolos sertifikasi kesehatan.<br>Kesimpulan yang paling tepat adalah</p>",
      "options": [
        "Semua produk makanan impor tidak mengandung bahan pengawet berbahaya",
        "Sebagian makanan yang mengandung bahan pengawet berbahaya berasal dari impor",
        "Sebagian produk makanan impor tidak mengandung bahan pengawet berbahaya",
        "Semua makanan impor lolos sertifikasi kesehatan",
        "Tidak ada makanan impor yang mengandung bahan pengawet"
      ],
      "answer": 2,
      "trick": "Pada premis pertama dijelaskan bahwa tidak ada makanan yang mengandung bahan pengawet berbahaya yang lolos sertifikasi kesehatan. Ini berarti semua makanan yang telah lolos sertifikasi kesehatan pasti tidak mengandung bahan pengawet berbahaya. Pada premis kedua disebutkan bahwa sebagian produk makanan impor telah lolos sertifikasi kesehatan. Oleh karena sebagian produk makanan impor tersebut lolos sertifikasi kesehat",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-111",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Tidak semua peserta seminar teknologi telah mengunduh aplikasi registrasi digital. Panitia hanya memperbolehkan peserta yang telah mengunduh aplikasi registrasi digital untuk memasuki ruang utama seminar.<br>Kesimpulan yang paling tepat adalah</p>",
      "options": [
        "Semua peserta seminar dapat memasuki ruang utama seminar",
        "Sebagian peserta seminar tidak diperbolehkan memasuki ruang utama seminar",
        "Semua peserta yang tidak masuk ruang utama belum mengunduh aplikasi registrasi digital",
        "Tidak ada peserta seminar yang dapat memasuki ruang utama seminar",
        "Semua peserta seminar telah mengunduh aplikasi registrasi digital"
      ],
      "answer": 1,
      "trick": "Pada premis pertama dijelaskan bahwa tidak semua peserta seminar teknologi telah mengunduh aplikasi registrasi digital. Hal ini berarti ada sebagian peserta yang belum mengunduh aplikasi tersebut. Pada premis kedua disebutkan bahwa panitia hanya memperbolehkan peserta yang telah mengunduh aplikasi registrasi digital untuk memasuki ruang utama seminar. Artinya, peserta yang belum mengunduh aplikasi tidak diperbolehkan",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-112",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Semua siswa yang diperbolehkan mengikuti ujian susulan harus membawa surat izin resmi. Sebagian anggota OSIS membawa surat izin dengan tanda tangan kepala sekolah. Tidak ada siswa yang membawa surat bertanda tangan kepala sekolah yang ditolak mengikuti ujian susulan.<br>Kesimpulan yang paling tepat adalah</p>",
      "options": [
        "Semua anggota OSIS mengikuti ujian susulan",
        "Sebagian anggota OSIS diperbolehkan mengikuti ujian susulan",
        "Semua siswa yang diperbolehkan mengikuti ujian susulan adalah anggota OSIS",
        "Tidak ada siswa tanpa surat izin yang mengikuti ujian susulan",
        "Semua anggota OSIS membawa surat izin resmi"
      ],
      "answer": 1,
      "trick": "Pada premis pertama dijelaskan bahwa semua siswa yang diperbolehkan mengikuti ujian susulan harus membawa surat izin resmi. Artinya, siswa yang diperbolehkan mengikuti ujian susulan pasti membawa surat izin resmi. Pada premis kedua disebutkan bahwa sebagian anggota OSIS membawa surat izin dengan tanda tangan kepala sekolah. Premis ketiga menyatakan bahwa tidak ada siswa yang membawa surat bertanda tangan kepala sekol",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-113",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Keputusan dewan juri bersifat mutlak dan absolut.<br>Hubungan pada kalimat tersebut sama dengan...</p>",
      "options": [
        "Penjelasan narasumber di seminar itu sangat jelas dan gamblang agar seluruh peserta memahami materi dengan baik.",
        "Perjalanan menuju desa terpencil itu terasa sangat jauh dan melelahkan karena medannya yang berbatu.",
        "Ruangan kerja manajer itu selalu ditata agar tampak rapi dan bersih sebelum tamu perusahaan datang.",
        "Atlet angkat besi itu berlatih dengan sangat keras dan disiplin untuk menghadapi kejuaraan tingkat dunia.",
        "Suasana jalan raya di ibu kota selalu berubah dari ramai menjadi lengang saat libur panjang tiba."
      ],
      "answer": 0,
      "trick": "Mutlak dan absolut memiliki hubungan dua kata sifat yang saling bersinonim (memiliki arti yang sama). Hubungan ini sama dengan kata \"jelas\" dan \"gamblang\" yang merupakan dua kata sifat bersinonim. Jawaban: A",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-114",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Mobil itu memiliki setir dan ban agar dapat dikemudikan dengan baik.<br>Hubungan ini sama dengan...</p>",
      "options": [
        "Televisi membutuhkan aliran listrik dan remot agar dapat menyiarkan program acara.",
        "Tukang kayu menggunakan gergaji dan meteran agar dapat memotong papan dengan presisi.",
        "Secangkir kopi memerlukan gula dan air panas agar terasa nikmat saat diminum.",
        "Lemari kayu berisi kemeja dan celana agar kamar tidur tidak terlihat berantakan.",
        "Helikopter memiliki baling-baling dan tuas kendali agar dapat terbang seimbang di udara."
      ],
      "answer": 4,
      "trick": "Setir dan ban adalah komponen fisik yang memang dirakit dan menempel pada bodi mobil agar bisa beroperasi secara utuh. Pola ini sama dengan baling-baling dan tuas kendali adalah bagian fisik yang tertanam pada helikopter agar bisa dikendalikan. Jawaban: E",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-116",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Sinta menyusun 6 buku pelajaran secara vertikal di dalam rak. Buku-buku tersebut adalah Fisika, Kimia, Biologi, Matematika, Sejarah, dan Geografi. Buku Biologi diletakkan di bawah buku Matematika, dan buku Matematika berada pada posisi kedua dari bawah. Buku Kimia berada di atas buku Fisika tetapi di bawah buku Sejarah. Buku Matematika berada di bawah buku Geografi. Urutan buku dari posisi paling atas hingga paling bawah adalah ...</p>",
      "options": [
        "Sejarah Kimia Fisika Geografi Matematika Biologi",
        "Fisika Kimia Sejarah Geografi Matematika Biologi",
        "Kimia Sejarah Fisika Geografi Matematika Biologi",
        "Kimia Fisika Sejarah Geografi Matematika Biologi",
        "Sejarah Fisika Kimia Geografi Matematika Biologi"
      ],
      "answer": 0,
      "trick": "Informasi yang diberikan : - Biologi di bawah Matematika dan Matematika posisi kedua dari bawah - Kimia di atas Fisika dan di bawah Sejarah - Matematika di bawah Geografi Maka urutannya dari paling atas ke bawah Sejarah Kimia Fisika Geografi Matematika Biologi. Jawaban: A",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-117",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Seorang wisatawan ingin pergi dari kota M menuju kota Z. Ia dapat memilih perjalanan melalui kota N atau kota O. Kota N terhubung dengan kota P dan kota Q. Kota P memiliki akses langsung menuju Z, sedangkan kota Q terhubung dengan kota R yang juga memiliki jalan langsung menuju Z. Sementara itu, kota O terhubung langsung dengan kota S, dan kota S memiliki akses langsung menuju Z. Jika wisatawan tersebut memutuskan untuk melewati kota Q terlebih dahulu, rute manakah yang dapat ia tempuh untuk sampai di Z?</p>",
      "options": [
        "M N P Z",
        "M N Q R Z",
        "M N Q P Z",
        "M O S Z",
        "M O S Q Z"
      ],
      "answer": 1,
      "trick": "Diperoleh rute : 1. M-O-S-Z 2. M-N-P-Z 3. M-N-Q-R-Z Karena wisatawan harus melewati kota Q, maka rute yang sesuai adalah: M N Q R Z Jawaban: B",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-118",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Seorang manajer proyek mengadakan rapat bersama empat anggota timnya di sebuah meja bundar. Keempat anggota tim tersebut adalah Rani, Budi, Sinta, dan Dika. Masing-masing memiliki peran berbeda dalam proyek, yaitu programmer, desainer, analis data, dan tester. Budi adalah seorang desainer dan duduk di sebelah Dika, yang merupakan seorang programmer. Rani adalah seorang analis data dan duduk tepat di sebelah Sinta. Budi tidak duduk bersebelahan dengan Rani tetapi duduk tepat di sebelah kiri Sinta. Berdasarkan informasi tersebut, siapa yang duduk tepat di sebelah manajer proyek?</p>",
      "options": [
        "Rani dan Dika",
        "Rani dan Sinta",
        "Sinta dan Budi",
        "Dika dan Sinta",
        "Rani dan Budi"
      ],
      "answer": 0,
      "trick": "Pertama, siapkan lima tempat untuk mengisi nama-nama. Selanjutnya susun pernyataan yang diketahui dari petunjuk yang paling jelas. Budi duduk di sebelah Dika Rani duduk tepat di sebelah Sinta Budi tidak duduk bersebelahan dengan Rani Budi duduk tepat di sebelah kiri Sinta Sehingga orang yang duduk di sebelah manajer proyek adalah Rani dan Dika. Jawaban: A",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-123",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Tidak ada anggota komunitas Gym Sehat yang memiliki kartu akses berwarna hitam. Seorang pria membawa kartu akses berwarna biru dan berhasil masuk ke area gym.<br>Kesimpulan yang paling tepat adalah</p>",
      "options": [
        "Pria tersebut pasti anggota komunitas Gym Sehat",
        "Pria tersebut pasti bukan anggota komunitas Gym Sehat",
        "Pria tersebut mungkin anggota komunitas Gym Sehat",
        "Semua anggota komunitas Gym Sehat membawa kartu akses berwarna biru",
        "Tidak ada anggota komunitas Gym Sehat yang bisa masuk ke area gym"
      ],
      "answer": 2,
      "trick": "Berdasarkan premis pertama, diketahui bahwa tidak ada anggota komunitas Gym Sehat yang memiliki kartu akses berwarna hitam, sehingga dapat disimpulkan bahwa setiap pemilik kartu hitam pasti bukan anggota komunitas tersebut. Premis kedua menyatakan bahwa seorang pria membawa kartu akses berwarna biru dan berhasil masuk ke area gym. Karena kartu yang dibawa pria tersebut berwarna biru, maka kondisi ini tidak bertentang",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-125",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Semua peserta Workshop Data Science sudah melakukan registrasi online dan menerima e-ticket.<br>Semua peserta Workshop UI/UX sudah melakukan registrasi online tetapi belum menerima e-ticket.<br>Panitia hanya mengizinkan peserta yang dapat menunjukkan e-ticket untuk memasuki ruangan workshop.<br>Kesimpulan yang paling tepat adalah</p>",
      "options": [
        "Semua peserta Workshop UI/UX tidak diizinkan memasuki ruangan workshop",
        "Sebagian peserta Workshop Data Science tidak diizinkan memasuki ruangan workshop",
        "Semua peserta yang melakukan registrasi online pasti diizinkan masuk ruangan workshop",
        "Peserta Workshop UI/UX tetap dapat masuk jika membawa identitas diri",
        "Sebagian peserta Workshop UI/UX telah menerima e-ticket"
      ],
      "answer": 0,
      "trick": "Berdasarkan premis pertama, semua peserta Workshop Data Science telah melakukan registrasi online dan menerima e-ticket. Premis kedua menyatakan bahwa semua peserta Workshop UI/UX juga telah melakukan registrasi online, namun belum menerima e-ticket. Premis ketiga menjelaskan bahwa panitia hanya mengizinkan peserta yang dapat menunjukkan e-ticket untuk memasuki ruangan workshop, sehingga peserta yang tidak memiliki e",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-126",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Lebah mengumpulkan nektar dan serbuk sari untuk menghasilkan madu.<br>Hubungan ini sama dengan...</p>",
      "options": [
        "Nelayan menggunakan jaring dan perahu untuk menangkap ikan di laut.",
        "Pohon membutuhkan air dan cahaya matahari untuk melakukan fotosintesis.",
        "Sapi memakan rumput dan dedaunan untuk menghasilkan susu segar.",
        "Pelukis mencampur cat dan minyak untuk mewarnai kanvas yang kosong.",
        "Penulis menyusun kata dan kalimat untuk menceritakan sebuah kejadian."
      ],
      "answer": 2,
      "trick": "Nektar dan serbuk sari merupakan bahan alam yang dibutuhkan lebah untuk menghasilkan madu. Hal yang sama terdapat pada rumput dan dedaunan merupakan bahan alam yang dibutuhkan sapi untuk menghasilkan susu segar. Jawaban: C",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-130",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Di sebuah galeri seni, terdapat dua deret stan pameran yang saling berhadapan. Setiap deret terdiri dari tiga stan karya seni. Enam karya seni berbeda dipamerkan, yaitu Lukisan, Patung, Fotografi, Kaligrafi, Mozaik, dan Sketsa. Penempatannya mengikuti beberapa ketentuan: Lukisan ditempatkan tepat berhadapan dengan Mozaik, Patung berada satu deret dengan Lukisan, Fotografi ditempatkan tepat di sebelah Patung, dan Kaligrafi tidak berada satu deret dengan Lukisan. Berdasarkan informasi tersebut, karya seni apa saja yang berada satu deret dengan Lukisan?</p>",
      "options": [
        "Patung dan Fotografi",
        "Patung dan Kaligrafi",
        "Fotografi dan Mozaik",
        "Kaligrafi dan Sketsa",
        "Sketsa dan Mozaik"
      ],
      "answer": 0,
      "trick": "Diketahui, enam karya seni ditempatkan dalam dua deret stan yang berhadapan: Lukisan ditempatkan tepat berhadapan dengan Mozaik. Patung berada satu deret dengan Lukisan. Fotografi ditempatkan tepat di sebelah Patung. Kaligrafi tidak berada satu deret dengan Lukisan. Maka, urutannya menjadi: Sehingga karya seni yang satu deret dengan Lukisan adalah Patung dan Fotografi Jawaban: A",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-260",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Semua peserta lomba lari memenuhi kualifikasi lomba. Sebagian peserta lomba lari akan menjadi juara.<br><br>Simpulan yang tepat adalah ....</p>",
      "options": [
        "Beberapa peserta lomba yang tidak menjadi juara juga memenuhi kualifikasi lomba.",
        "Semua peserta lomba yang tidak menjadi juara juga memenuhi kualifikasi lomba.",
        "Semua peserta lomba yang tidak menjadi juara juga tidak memenuhi kualifikasi lomba.",
        "Beberapa peserta lomba yang menjadi juara tidak memenuhi kualifikasi lomba.",
        "Ada peserta lomba yang tidak menjadi juara dan tidak memenuhi kualifikasi lomba."
      ],
      "answer": 1,
      "trick": "Soal ini menguji kemampuan logika silogisme kategorik dengan premis universal afirmatif dan premis partikular. Premis pertama 'Semua peserta lomba lari memenuhi kualifikasi lomba' merupakan pernyataan universal yang menyatakan bahwa himpunan peserta lomba lari adalah bagian dari himpunan orang yang memenuhi kualifikasi lomba. Dengan demikian, setiap anggota himpunan peserta lomba lari pasti termasuk dalam himpunan or",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-261",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Semua pemilik kendaraan bermotor wajib membayar pajak. Sebagian orang yang wajib membayar pajak mendapatkan biaya tambahan.<br><br>Simpulan yang tepat adalah ....</p>",
      "options": [
        "Semua orang yang tidak wajib membayar pajak dan mendapatkan biaya tambahan bukan pemilik kendaraan bermotor.",
        "Semua pemilik kendaraan bermotor dan mendapatkan biaya tambahan bukan orang yang wajib membayar pajak.",
        "Sebagian orang yang wajib membayar pajak dan mendapatkan biaya tambahan bukan pemilik kendaraan bermotor.",
        "Semua orang yang wajib membayar pajak dan mendapatkan biaya tambahan bukan pemilik kendaraan bermotor.",
        "Sebagian pemilik kendaraan bermotor dan mendapatkan biaya tambahan bukan orang yang wajib membayar pajak."
      ],
      "answer": 2,
      "trick": "Himpunan pemilik kendaraan bermotor adalah bagian dari himpunan orang yang wajib membayar pajak (premis pertama). Premis kedua menyatakan sebagian dari himpunan orang yang wajib pajak mendapatkan biaya tambahan. Karena hanya sebagian wajib pajak yang mendapat biaya tambahan, maka sebagian yang mendapat biaya tambahan tersebut bisa jadi bukan pemilik kendaraan bermotor (melainkan wajib pajak jenis lain). Simpulan yang",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-262",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Pengguna sosial media yang bijak, adalah yang berhati-hati dalam menyampaikan pendapatnya. Tidak memberikan komentar yang menyakiti hati adalah pengguna sosial media yang bijak. Orang yang berhati-hati dalam menyampaikan pendapatnya maka dapat menikmati sosial media dengan baik.<br><br>Simpulan yang tepat adalah ....</p>",
      "options": [
        "Orang yang bijak adalah yang menggunakan sosial media dengan baik.",
        "Pengguna sosial media yang bijak akan dapat menikmati sosial media dengan baik.",
        "Berhati-hati dalam menyampaikan pendapatnya maka dapat menikmati sosial media dengan baik.",
        "Tidak memberikan komentar yang menyakiti hati maka dapat menikmati sosial media dengan baik.",
        "Dapat menikmati sosial media dengan baik jika menggunakan dengan bijak."
      ],
      "answer": 3,
      "trick": "Berdasarkan premis-premis yang diberikan, dapat dibentuk rantai logika: Tidak memberikan komentar yang menyakiti hati → Pengguna bijak → Berhati-hati dalam menyampaikan pendapat → Dapat menikmati sosial media dengan baik. Dengan demikian, simpulan yang valid adalah 'Tidak memberikan komentar yang menyakiti hati maka dapat menikmati sosial media dengan baik' (pilihan D). Pilihan A dan B terlalu umum, pilihan C tidak l",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-263",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Sebuah lemari pendingin di salah satu swalayan terdapat enam jenis minuman yang disusun dari atas ke bawah, yaitu minuman jus, kopi, yogurt, susu anak, susu dewasa, dan teh. Diketahui bahwa yogurt diletakkan tepat di bawah kopi. Jus berada di antara teh dan kopi. Susu anak berada di bawah yogurt dan di atas susu dewasa. Selain itu, teh menempati rak paling atas. Berdasarkan informasi tersebut, urutan makanan dari rak paling atas hingga paling bawah adalah ....</p>",
      "options": [
        "Teh - Jus - Susu Dewasa - Kopi - Yogurt - Susu Anak",
        "Teh - Jus - Kopi - Yogurt - Susu Anak - Susu Dewasa",
        "Teh - Jus - Susu Anak - Susu Dewasa - Kopi - Yogurt",
        "Teh - Kopi - Susu Anak - Yogurt - Jus - Susu Dewasa",
        "Teh - Jus - Susu Anak - Kopi - Yogurt - Susu Dewasa"
      ],
      "answer": 1,
      "trick": "Soal ini menguji kemampuan penalaran spasial dan logika urutan. Dengan menggunakan petunjuk secara bertahap: (1) Teh menempati rak paling atas (rak 1). (2) Jus berada di antara teh dan kopi, maka Jus di rak 2 dan Kopi di rak 3. (3) Yogurt tepat di bawah Kopi, maka Yogurt di rak 4. (4) Susu anak berada di bawah Yogurt dan di atas Susu dewasa, maka Susu Anak di rak 5 dan Susu Dewasa di rak 6. Urutan lengkap dari atas k",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-264",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Dafa adalah anak yang susah diajak makan. Dafa bersedia diajak makan jika sudah diberikan camilan favoritnya. Donat keju lebih disukai daripada pudding strawberry, sehingga Dafa bersedia menukar pudding strawberry. Kesukaan Daffa terhadap pudding strawberry sama dengan kesukaannya terhadap jelly jeruk. Jika sudah memiliki biskuit coklat, Dafa tidak lagi menginginkan donat keju. Selain itu, Dafa lebih menyukai donat keju daripada pisang. Camilan favorit apakah yang sebaiknya diberikan agar Dafa bersedia makan?</p>",
      "options": [
        "Biskuit coklat",
        "Pudding strawberry",
        "Donat Keju",
        "Jelly jeruk",
        "Pisang"
      ],
      "answer": 0,
      "trick": "Dari petunjuk yang diberikan, dapat disusun hierarki preferensi Dafa: Biskuit coklat > Donat keju > Pudding strawberry = Jelly jeruk, dan Donat keju > Pisang. Dengan demikian, camilan yang paling disukai dan memiliki preferensi tertinggi adalah Biskuit coklat. Jika Dafa sudah memiliki biskuit coklat, ia tidak lagi menginginkan donat keju, yang menunjukkan bahwa biskuit coklat adalah camilan favorit tertinggi. Pilihan",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-265",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Untuk menyalurkan air dari Desa P ke Desa V, terdapat beberapa jalur pipa yang dapat dilewati dengan melalui beberapa desa di antaranya. Desa P terhubung langsung dengan Desa Q dan Desa R yang terhubung satu sama lain. Dari Desa Q, aliran dapat diteruskan ke Desa R atau Desa S. Desa S terhubung dengan beberapa desa lain, yaitu Desa Q, R, T, U, dan V. Selain dari Desa S, Desa V juga dapat dialiri melalui Desa T dan Desa U.<br><br>Berapakah jumlah kemungkinan jalur pipa yang dapat digunakan jika aliran air hanya boleh melewati maksimal 3 desa di antara Desa P dan Desa V adalah?</p>",
      "options": [
        "12",
        "8",
        "6",
        "4",
        "2"
      ],
      "answer": 1,
      "trick": "Soal ini menguji kemampuan analisis jaringan dan kombinatorik. Jalur dari P ke V dengan maksimal 3 desa perantara (total rute maksimal 4 langkah) adalah: 1) P - Q - S - V 2) P - Q - S - T - V 3) P - Q - S - U - V 4) P - Q - R - S - V 5) P - R - S - V 6) P - R - S - T - V 7) P - R - S - U - V 8) P - R - Q - S - V Total terdapat 8 jalur kemungkinan. Jawaban: B",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-266",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Dalam seminggu, lima konten kreator youtube yaitu Kevin, Lita, Markus, Niki dan Olla mengunggah video edukatif. Setiap kali video mereka mendapat 1 like, nilainya dianggap 2 poin. Sedangkan setiap 1 subscribe baru bernilai 3 poin. Data jumlah like dan subscribe yang diperoleh masing-masing kreator ditunjukkan pada tabel berikut.<br><br>| Nama | Like | Subscribe |<br>| --- | --- | --- |<br>| Kevin | 70 | 60 |<br>| Lita | 50 | 40 |<br>| Markus | 100 | 20 |<br>| Niki | 80 | 50 |<br>| Olla | 90 | 70 |<br><br>Berdasarkan data di atas, siapakah yang memperoleh jumlah nilai tertinggi?</p>",
      "options": [
        "Kevin",
        "Lita",
        "Markus",
        "Niki",
        "Olla"
      ],
      "answer": 4,
      "trick": "Soal ini menguji kemampuan aritmetika dasar. Total poin dihitung dengan rumus: (Like × 2) + (Subscribe × 3). Kevin = 70×2 + 60×3 = 140 + 180 = 320 Lita = 50×2 + 40×3 = 100 + 120 = 220 Markus = 100×2 + 20×3 = 200 + 60 = 260 Niki = 80×2 + 50×3 = 160 + 150 = 310 Olla = 90×2 + 70×3 = 180 + 210 = 390 Nilai tertinggi diperoleh oleh Olla dengan 390 poin. Jawaban: E",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-267",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">[IMAGE: cat_skd_20_38.png]<br>Silakan buka buku untuk mengecek nomor soal dan halamannya (Soal TIU Gambar No. 38).</p>",
      "options": [
        "Pilihan A",
        "Pilihan B",
        "Pilihan C",
        "Pilihan D",
        "Pilihan E"
      ],
      "answer": 0,
      "trick": "Soal figural ini menguji kemampuan analisis pola visual dan transformasi geometri. Pola gambar matriks menunjukkan rotasi elemen sudut dan perubahan ketebalan garis secara konsisten pada setiap baris dan kolom. Dengan mengamati pergerakan elemen-elemen dalam matriks, dapat diidentifikasi bahwa terjadi rotasi 90 derajat searah jarum jam pada setiap langkah, disertai dengan perubahan ketebalan garis dari tipis menjadi ",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-268",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">[IMAGE: cat_skd_20_39.png]<br>Silakan buka buku untuk mengecek nomor soal dan halamannya (Soal TIU Gambar No. 39).</p>",
      "options": [
        "Pilihan A",
        "Pilihan B",
        "Pilihan C",
        "Pilihan D",
        "Pilihan E"
      ],
      "answer": 0,
      "trick": "Pola visual pada soal ini menunjukkan penambahan dan pergeseran posisi lingkaran hitam serta simbol geometris di dalam kotak secara teratur. Pada setiap baris dan kolom, terjadi penambahan jumlah elemen dan pergeseran posisi sesuai pola tertentu. Dengan menganalisis pola pergeseran dan penambahan elemen, pilihan A melengkapi kotak yang kosong dengan tepat karena memiliki jumlah dan posisi elemen yang sesuai dengan ke",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-269",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">[IMAGE: cat_skd_20_40.png]<br>Silakan buka buku untuk mengecek nomor soal dan halamannya (Soal TIU Gambar No. 40).</p>",
      "options": [
        "Pilihan A",
        "Pilihan B",
        "Pilihan C",
        "Pilihan D",
        "Pilihan E"
      ],
      "answer": 4,
      "trick": "Pola gambar memperlihatkan perubahan orientasi bangun geometri dan jumlah lingkaran kecil yang bersesuaian. Setiap langkah menunjukkan perubahan posisi bangun utama disertai dengan penambahan atau pengurangan elemen lingkaran di sekitarnya. Pola yang terbentuk adalah rotasi bangun geometri searah jarum jam dengan penambahan dua lingkaran pada setiap pergeseran. Bangun yang memenuhi kelanjutan logika matriks tersebut ",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-270",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">[IMAGE: cat_skd_20_41.png]<br>Silakan buka buku untuk mengecek nomor soal dan halamannya (Soal TIU Gambar No. 41).</p>",
      "options": [
        "Pilihan A",
        "Pilihan B",
        "Pilihan C",
        "Pilihan D",
        "Pilihan E"
      ],
      "answer": 0,
      "trick": "Pola lingkaran dan titik hitam bergerak berlawanan arah jarum jam dengan peningkatan jumlah titik pada setiap pergeseran. Setiap langkah menunjukkan pergeseran posisi titik hitam sebanyak satu langkah berlawanan arah jarum jam, disertai dengan penambahan satu titik pada kelompok titik yang ada. Pilihan A menghasilkan susunan yang tepat sesuai kaidah serial gambar karena memiliki posisi titik yang sesuai dengan perges",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-271",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">[IMAGE: cat_skd_20_43.png]<br>Silakan buka buku untuk mengecek nomor soal dan halamannya (Soal TIU Gambar No. 43).</p>",
      "options": [
        "Pilihan A",
        "Pilihan B",
        "Pilihan C",
        "Pilihan D",
        "Pilihan E"
      ],
      "answer": 1,
      "trick": "Pola menunjukkan penambahan kelopak atau bentuk geometris simetris secara berpasangan. Setiap langkah berikutnya menambahkan sepasang elemen simetris pada posisi yang berlawanan, dengan jumlah kelopak bertambah dari 1 menjadi 2, kemudian 3, dan 4 secara berpasangan. Pilihan B secara akurat mengisi kotak yang bertanda tanya karena memiliki jumlah kelopak yang sesuai dengan urutan penambahan dan posisi simetris yang te",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-272",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">[IMAGE: cat_skd_20_44.png]<br>Silakan buka buku untuk mengecek nomor soal dan halamannya (Soal TIU Gambar No. 44).</p>",
      "options": [
        "Pilihan A",
        "Pilihan B",
        "Pilihan C",
        "Pilihan D",
        "Pilihan E"
      ],
      "answer": 0,
      "trick": "Analogi gambar menunjukkan hubungan transformasi pencerminan dan pertukaran arsiran warna pada objek. Gambar pertama dan kedua memiliki hubungan transformasi berupa pencerminan horizontal dan pertukaran warna arsiran. Dengan menerapkan transformasi yang sama pada gambar ketiga, bentuk padanan yang memiliki hubungan analogi serupa adalah pilihan A, yang menunjukkan pola pencerminan dan pertukaran arsiran yang sesuai. ",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-273",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">[IMAGE: cat_skd_20_45.png]<br>Silakan buka buku untuk mengecek nomor soal dan halamannya (Soal TIU Gambar No. 45).</p>",
      "options": [
        "Pilihan A",
        "Pilihan B",
        "Pilihan C",
        "Pilihan D",
        "Pilihan E"
      ],
      "answer": 1,
      "trick": "Simbol matematika (+, -, ×, segitiga, lingkaran) berotasi posisi setiap langkah searah jarum jam di tiap sudut persegi. Setiap langkah memindahkan setiap simbol ke sudut berikutnya searah jarum jam, dengan urutan simbol tetap. Pilihan B menunjukkan posisi yang tepat untuk deret berikutnya karena semua simbol telah bergeser satu sudut sesuai dengan pola rotasi yang konsisten. Jawaban: B",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-274",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">[IMAGE: cat_skd_20_46.png]<br>Silakan buka buku untuk mengecek nomor soal dan halamannya (Soal TIU Gambar No. 46).</p>",
      "options": [
        "Pilihan A",
        "Pilihan B",
        "Pilihan C",
        "Pilihan D",
        "Pilihan E"
      ],
      "answer": 3,
      "trick": "Pola serial menunjukkan pergeseran garis diagonal dan perubahan shading pada segmen bangun ruang. Setiap langkah menunjukkan pergeseran garis diagonal sebesar satu posisi disertai dengan perubahan pola arsiran pada segmen tertentu. Gambar yang meneruskan pola dengan benar adalah pilihan D, karena memiliki posisi garis diagonal dan pola arsiran yang sesuai dengan kelanjutan pola yang telah terbentuk pada gambar sebelu",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-275",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">[IMAGE: cat_skd_20_47.png]<br>Silakan buka buku untuk mengecek nomor soal dan halamannya (Soal TIU Gambar No. 47).</p>",
      "options": [
        "Pilihan A",
        "Pilihan B",
        "Pilihan C",
        "Pilihan D",
        "Pilihan E"
      ],
      "answer": 3,
      "trick": "Semua opsi menunjukkan pola orientasi garis dan bangun yang kongruen melalui rotasi 2D, kecuali opsi D yang mengalami pembalikan (refleksi/mirroring) sehingga polanya berbeda. Dengan mengamati kesamaan transformasi pada setiap opsi, opsi D adalah satu-satunya yang tidak memiliki hubungan rotasi yang sama dengan opsi lainnya, melainkan merupakan hasil pencerminan. Jawaban: D",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-276",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Dingin sangat terasa menusuk di daerah pegunungan.<br><br>Hubungan antarobjek yang sama terdapat pada kalimat ....</p>",
      "options": [
        "Manis terlihat jelas di senyumnya.",
        "Hujan membuat suasana menjadi sejuk.",
        "Olahraga membuat badan menjadi sehat.",
        "Panas menyengat terjadi saat musim kemarau.",
        "Berkegiatan membuat tubuh lelah."
      ],
      "answer": 3,
      "trick": "Pola kalimat: [Kondisi cuaca/alam] + [kata kerja penguat/keterangan intensitas] + [konteks tempat/waktu spesifik]. 'Dingin menusuk di pegunungan' memiliki struktur: subjek kondisi alam (dingin) + predikat intensitas (menusuk) + keterangan tempat (pegunungan). Hubungan yang sama terdapat pada kalimat 'Panas menyengat terjadi saat musim kemarau' yang memiliki struktur identik: subjek kondisi alam (panas) + intensitas (",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-295",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Semua yang melanggar aturan lingkungan mendapatkan sanksi dari pemerintah. Semua perusahaan yang membuang limbah sembarangan melanggar aturan lingkungan.</p>",
      "options": [
        "Perusahaan tidak mendapatkan sanksi dari pemerintah jika tidak membuang limbah sembarangan.",
        "Perusahaan tidak mendapatkan sanksi dari pemerintah jika membuang limbah sembarangan.",
        "Perusahaan mendapatkan sanksi dari pemerintah jika tidak membuang limbah sembarangan.",
        "Perusahaan tidak membuang limbah sembarangan jika tidak mendapatkan sanksi dari pemerintah.",
        "Perusahaan tidak membuang limbah sembarangan jika tidak melanggar aturan lingkungan."
      ],
      "answer": 0,
      "trick": "Premis 1: Melanggar aturan -> Sanksi. Premis 2: Buang limbah -> Melanggar aturan. Kesimpulan silogisme: Buang limbah -> Sanksi. Kontraposisi: Tidak sanksi -> Tidak buang limbah.",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-296",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Semua pegawai yang tidak pernah telat memiliki manajemen waktu yang baik. Semua pegawai yang memiliki manajemen waktu yang baik memiliki pola hidup yang lebih teratur.</p>",
      "options": [
        "Seorang pegawai pernah telat dan memiliki pola hidup yang lebih teratur.",
        "Seorang pegawai pernah telat atau memiliki pola hidup yang lebih teratur.",
        "Seorang pegawai tidak pernah telat atau memiliki pola hidup yang lebih teratur.",
        "Seorang pegawai pernah tidak telat dan memiliki pola hidup yang lebih teratur.",
        "Seorang pegawai pernah telat atau memiliki pola hidup yang tidak teratur."
      ],
      "answer": 2,
      "trick": "Silogisme: Tidak pernah telat -> Memiliki pola hidup teratur.",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-297",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Seorang ahli telah memastikan bahwa tujuh orang yaitu M, N, P, Q, R, S, dan T adalah keluarga inti si X, tetapi ahli tersebut masih merahasiakan status masing-masing kepada X, kecuali memberitahukan hal berikut: Keluarga inti si X adalah ayah, ibu, bibi, saudara laki-laki, saudara perempuan, istri, dan anak perempuan dari si X. P dan Q berjenis kelamin sama. M dan N tidak berjenis kelamin sama. S lahir sebelum M. Q bukan ibunya X. Ayah X lebih tua dari ibu X. Di antara M, N, P, Q, R, S, dan T, berapakah yang perempuan?</p>",
      "options": [
        "3",
        "4",
        "5",
        "6",
        "7"
      ],
      "answer": 2,
      "trick": "Keluarga inti: Ayah (L), Ibu (P), Bibi (P), Saudara Laki-laki (L), Saudara Perempuan (P), Istri (P), Anak Perempuan (P). Jumlah perempuan = 5.",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-298",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Empat orang gadis dari daerah yang berbeda akan mengikuti pemilihan Putri Indonesia 2018. Mereka adalah Tyas, Tiara, Sinta, dan Nita. Tyas paling tinggi di antara mereka berempat. Usia Tyas lebih muda dari Nita, tetapi tidak lebih muda dari Sinta dan Tiara. Selain itu, Tyas juga memiliki rambut paling panjang dan tubuh paling kurus dari keempat gadis tersebut. Yang paling muda di antara keempat gadis tersebut adalah Tiara. Selain itu, Tiara lebih tinggi dan berambut lebih panjang daripada Sinta dan Nita. Sinta tidak lebih kurus dari Tyas, Tiara, maupun Nita. Sinta berumur paling tua. Nita lebih pendek dari Sinta.<br><br>Manakah yang pasti benar mengenai Nita?</p>",
      "options": [
        "Lebih muda dari Tiara",
        "Bertubuh lebih kurus dari Tyas",
        "Berambut lebih pendek dari Tiara",
        "Lebih tinggi dari Sinta",
        "Paling muda di antara keempat gadis tersebut"
      ],
      "answer": 2,
      "trick": "Tiara lebih tinggi dan berambut lebih panjang daripada Sinta dan Nita, sehingga Nita berambut lebih pendek dari Tiara.",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-300",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Belajar giat dilakukan siswa menjelang ujian.<br><br>Hubungan antarobjek yang sama terdapat pada ....</p>",
      "options": [
        "Nilai didapatkan siswa setelah mengerjakan ujian.",
        "Mengantuk membuat kita tidak dapat fokus bekerja.",
        "Pertandingan ini sudah dipersiapkan selama dua bulan latihan.",
        "Masak bersama menjadi kegiatan keluarga sebelum makan.",
        "Lelah dirasakan tubuh setelah melakukan kegiatan berat."
      ],
      "answer": 3,
      "trick": "Aktivitas (Belajar giat) dilakukan oleh subjek (siswa) sebelum/menjelang kejadian (ujian) <-> Masak bersama (aktivitas) dilakukan keluarga (subjek) sebelum makan (kejadian).",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-301",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Seorang kurir berangkat dari gudang A menuju ke alamat 5, dari gudang A ia bisa memilih jalur melalui alamat 1 atau melalui alamat 2. Jika ia melewati alamat 1, maka bisa langsung ke alamat 5 atau singgah dulu ke alamat 4 sebelum ke alamat 5. Sedangkan jika ia lewat alamat 2, ia harus mampir ke alamat 3 lalu langsung ke alamat 5. Berdasarkan kondisi tersebut, berapa banyak rute berbeda yang dapat ditempuh kurir dari gudang A ke alamat 5?</p>",
      "options": [
        "7 rute",
        "6 rute",
        "5 rute",
        "3 rute",
        "2 rute"
      ],
      "answer": 3,
      "trick": "Rute 1: A -> 1 -> 5 Rute 2: A -> 1 -> 4 -> 5 Rute 3: A -> 2 -> 3 -> 5 Total = 3 rute.",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-305",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Setiap pabrik yang tidak menggunakan teknologi ramah lingkungan menghasilkan emisi karbon. Beberapa pabrik di kota industri tidak menggunakan teknologi ramah lingkungan.</p>",
      "options": [
        "Semua pabrik yang tidak menggunakan teknologi ramah lingkungan dan tidak berada di kota industri menghasilkan emisi karbon.",
        "Beberapa pabrik yang tidak menggunakan teknologi ramah lingkungan dan tidak berada di kota industri menghasilkan emisi karbon.",
        "Semua pabrik yang tidak menggunakan teknologi ramah lingkungan dan berada di kota industri tidak menghasilkan emisi karbon.",
        "Beberapa pabrik yang tidak menggunakan teknologi ramah lingkungan dan tidak berada di kota industri juga tidak menghasilkan emisi karbon.",
        "Terdapat pabrik yang tidak menggunakan teknologi ramah lingkungan dan berada di kota industri tetapi tidak menghasilkan emisi karbon."
      ],
      "answer": 1,
      "trick": "Karena 'Setiap pabrik yang tidak ramah lingkungan menghasilkan emisi karbon', maka baik pabrik di kota industri maupun di luar kota industri yang tidak ramah lingkungan pasti menghasilkan emisi karbon.",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-306",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Sebagian pegawai klinik adalah dokter hewan. Semua dokter hewan adalah lulusan kedokteran hewan.</p>",
      "options": [
        "Ada dokter hewan yang bukan lulusan kedokteran hewan tetapi pegawai klinik.",
        "Beberapa dokter hewan yang juga pegawai klinik bukan lulusan kedokteran hewan.",
        "Sebagian dokter hewan yang juga pegawai klinik adalah lulusan kedokteran hewan.",
        "Semua dokter hewan yang juga pegawai klinik adalah lulusan kedokteran hewan.",
        "Semua dokter hewan yang merupakan lulusan kedokteran hewan adalah pegawai klinik."
      ],
      "answer": 3,
      "trick": "Karena SELURUH dokter hewan tanpa terkecuali adalah lulusan kedokteran hewan, maka semua dokter hewan yang bertugas sebagai pegawai klinik dipastikan merupakan lulusan kedokteran hewan.",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-308",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Ika mendapat nilai matematika lebih tinggi daripada Dian. Ana mendapat nilai matematika lebih tinggi daripada Ani. Wika mendapat nilai matematika lebih rendah daripada Ani. Tidak ada anak yang mendapat nilai sama. Jika Ika mendapat nilai matematika lebih tinggi daripada Ani, maka ….</p>",
      "options": [
        "Dian mendapat nilai matematika lebih tinggi daripada Ani",
        "Wika mendapat nilai matematika lebih tinggi daripada Dian",
        "Wika tidak mendapat nilai matematika lebih tinggi daripada Ika",
        "Ani mendapat nilai matematika lebih tinggi daripada Ana",
        "Ani dan Ana mendapatkan nilai yang sama"
      ],
      "answer": 2,
      "trick": "Urutan nilai yang diketahui: Ana > Ani > Wika. Jika Ika > Ani, dan Wika < Ani, maka Wika secara pasti bernilai lebih rendah dari Ika (Wika tidak mendapat nilai lebih tinggi dari Ika).",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-311",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Berikut data nilai tes Matematika dan Bahasa Indonesia dari lima siswa :<br>Nama | Matematika | Bahasa Indonesia<br>Alya | 480 | 410<br>Bima | 460 | 430<br>Cika | 500 | 415<br>Doris | 470 | 390<br>Elang | 445 | 420<br><br>Syarat kelolosan adalah nilai Matematika minimal 460 dan Bahasa Indonesia minimal 410. Urutkan peserta yang lolos berdasarkan nilai Bahasa Indonesia dari yang terkecil hingga terbesar?</p>",
      "options": [
        "Alya, Cika, Bima",
        "Alya, Bima, Cika",
        "Bima, Doris, Cika",
        "Doris, Alya, Cika",
        "Doris, Alya, Bima"
      ],
      "answer": 0,
      "trick": "Siswa yang memenuhi syarat (Matematika >= 460 DAN B. Indo >= 410): - Alya: Mat 480 (lolos), B.Indo 410 (lolos) - Bima: Mat 460 (lolos), B.Indo 430 (lolos) - Cika: Mat 500 (lolos), B.Indo 415 (lolos) - Doris: B.Indo 390 (gagal) - Elang: Mat 445 (gagal) Siswa lolos: Alya (410), Cika (415), Bima (430). Urutan B. Indonesia dari terkecil ke terbesar: Alya, Cika, Bima.",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-312",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Di sebuah kompleks, rute dari rumah Hanin menuju sekolah harus melewati beberapa rumah. Setelah rumah Hanin ada rumah Rika. Rumah Alfi dilewati setelah melewati rumah Rika. Dari rumah Alfi, terdapat dua jalur yaitu ke rumah Lintang dan rumah Irma. Setelah melewati rumah Irma bisa langsung sampai ke sekolah. Jika Hanin memutuskan untuk mengajak Rika terlebih dahulu, berapa banyak rumah yang akan dilalui Hanin?</p>",
      "options": [
        "6 rumah",
        "5 rumah",
        "4 rumah",
        "3 rumah",
        "2 rumah"
      ],
      "answer": 3,
      "trick": "Rute: Rumah Hanin -> Rika (1) -> Alfi (2) -> Irma (3) -> Sekolah. Rumah yang dilalui di perjalanan adalah 3 rumah (Rika, Alfi, Irma).",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-313",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Sebuah dinding berukuran tinggi 4 m dan lebar 6 m memerlukan 3 liter cat untuk mengecat seluruh permukaannya. Jika dinding lain berukuran tinggi 5 m dan lebar 8 m, berapa liter cat yang dibutuhkan untuk mengecat dinding tersebut dengan kualitas cat yang sama?</p>",
      "options": [
        "4 liter",
        "5 liter",
        "6 liter",
        "7 liter",
        "8 liter"
      ],
      "answer": 1,
      "trick": "Luas dinding 1 = 4 x 6 = 24 m² (butuh 3 liter cat -> 1 liter untuk 8 m²). Luas dinding 2 = 5 x 8 = 40 m². Kebutuhan cat = 40 / 8 = 5 liter.",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-315",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Kedinginan bisa sampai membuat tangan gemetar.<br><br>Hubungan antarobjek yang sama terdapat pada ….</p>",
      "options": [
        "Kaki yang terkilir ketika berjalan menjadi pincang.",
        "Obat tetes mata dapat menyembuhkan mata merah.",
        "Jaket dapat mengurangi rasa dingin.",
        "Mual terjadi ketika sedang tidak sehat.",
        "Menguap terjadi saat kita sedang mengantuk."
      ],
      "answer": 0,
      "trick": "Hubungan sebab-akibat fisik: kondisi fisik (kedinginan/terkilir) secara langsung menyebabkan timbulnya respons/gejala fisik (gemetar/pincang).",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mit26-tiu-induktif-316",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Matanya terlihat berkaca-kaca tepat sebelum ia menangis.<br><br>Hubungan antarobjek yang sama terdapat pada ….</p>",
      "options": [
        "Bajunya basah terkena keringat.",
        "Pipinya merah karena tersipu malu.",
        "Mendung muncul kemudian turun hujan.",
        "Ia tertawa terbahak-bahak sambil menutup mulut.",
        "Kenyang terjadi setelah makan."
      ],
      "answer": 2,
      "trick": "Hubungan pertanda awal sebelum suatu kejadian utama berlangsung: berkaca-kaca menandakan akan menangis, sebagaimana mendung muncul menandakan akan turun hujan.",
      "trap": "Menarik asumsi di luar premis teks atau terburu-buru menghitung tanpa mengunci syarat mutlak soal."
    },
    {
      "id": "mitja-tiu-induktif-317",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Semua pegawai yang disiplin datang tepat waktu. Sebagian pegawai di kantor itu tidak datang tepat waktu.<br><br>Kesimpulan yang tepat adalah...</p>",
      "options": [
        "Semua pegawai di kantor itu tidak disiplin",
        "Sebagian pegawai di kantor itu tidak disiplin",
        "Semua pegawai yang datang tepat waktu pasti disiplin",
        "Tidak ada pegawai yang disiplin di kantor itu",
        "Sebagian pegawai yang disiplin datang terlambat"
      ],
      "answer": 1,
      "trick": "Jika semua yang disiplin datang tepat waktu, maka siapa pun yang tidak tepat waktu pasti tidak disiplin. Karena yang tidak tepat waktu hanya sebagian, kesimpulannya sebagian pegawai tidak disiplin. Pilihan C keliru karena membalik pernyataan umum.",
      "trap": "Tergesa-gesa menarik simpulan atau salah menerapkan syarat mutlak pada soal penalaran/kuantitatif."
    },
    {
      "id": "mitja-tiu-induktif-318",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Semua dokumen rahasia disimpan di brankas. Sebagian dokumen di ruang arsip tidak disimpan di brankas.<br><br>Kesimpulan yang tepat adalah...</p>",
      "options": [
        "Semua dokumen di ruang arsip bersifat rahasia",
        "Sebagian dokumen di ruang arsip tidak bersifat rahasia",
        "Semua dokumen di brankas bersifat rahasia",
        "Tidak ada dokumen rahasia di ruang arsip",
        "Sebagian dokumen rahasia tidak disimpan di brankas"
      ],
      "answer": 1,
      "trick": "Semua dokumen rahasia ada di brankas, sehingga dokumen yang tidak di brankas pasti tidak rahasia. Karena hal itu berlaku pada sebagian dokumen ruang arsip, kesimpulannya sebagian dokumen di ruang arsip tidak rahasia.",
      "trap": "Tergesa-gesa menarik simpulan atau salah menerapkan syarat mutlak pada soal penalaran/kuantitatif."
    },
    {
      "id": "mitja-tiu-induktif-319",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Jika hujan turun, maka lapangan basah. Lapangan tidak basah.<br><br>Kesimpulan yang tepat adalah...</p>",
      "options": [
        "Hujan turun",
        "Hujan tidak turun",
        "Lapangan kering karena panas",
        "Hujan turun tetapi sebentar",
        "Tidak dapat disimpulkan"
      ],
      "answer": 1,
      "trick": "Ini adalah penalaran modus tollens: jika p maka q, dan q tidak terjadi, maka p juga tidak terjadi. Karena lapangan tidak basah, hujan pasti tidak turun. Alasan lapangan kering di pilihan C adalah informasi tambahan yang tidak diberikan.",
      "trap": "Tergesa-gesa menarik simpulan atau salah menerapkan syarat mutlak pada soal penalaran/kuantitatif."
    },
    {
      "id": "mitja-tiu-induktif-320",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Semua ASN wajib mengikuti apel pagi. Rudi tidak mengikuti apel pagi.<br><br>Kesimpulan yang tepat adalah...</p>",
      "options": [
        "Rudi bukan ASN atau Rudi melanggar kewajiban",
        "Rudi pasti bukan ASN",
        "Rudi pasti ASN yang malas",
        "Semua yang mengikuti apel adalah ASN",
        "Tidak ada ASN yang absen"
      ],
      "answer": 0,
      "trick": "Dari premis hanya diketahui bahwa mengikuti apel adalah kewajiban ASN. Rudi yang tidak apel bisa berarti dia bukan ASN, atau dia ASN yang tidak menjalankan kewajibannya. Menyimpulkan salah satu saja secara pasti adalah kesimpulan berlebihan.",
      "trap": "Tergesa-gesa menarik simpulan atau salah menerapkan syarat mutlak pada soal penalaran/kuantitatif."
    },
    {
      "id": "mitja-tiu-induktif-321",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Semua siswa kelas A mengikuti ekstrakurikuler. Sebagian siswa yang mengikuti ekstrakurikuler adalah anggota paskibra.<br><br>Kesimpulan yang tepat adalah...</p>",
      "options": [
        "Semua siswa kelas A adalah anggota paskibra",
        "Sebagian siswa kelas A adalah anggota paskibra",
        "Semua anggota paskibra adalah siswa kelas A",
        "Mungkin ada siswa kelas A yang menjadi anggota paskibra",
        "Tidak ada siswa kelas A yang menjadi anggota paskibra"
      ],
      "answer": 3,
      "trick": "Premis kedua hanya menyebut sebagian peserta ekstrakurikuler adalah paskibra, tanpa memastikan bagian mana. Karena itu keanggotaan siswa kelas A di paskibra hanya bersifat mungkin, bukan pasti.",
      "trap": "Tergesa-gesa menarik simpulan atau salah menerapkan syarat mutlak pada soal penalaran/kuantitatif."
    },
    {
      "id": "mitja-tiu-induktif-322",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Lima berkas (P, Q, R, S, T) ditumpuk. R berada tepat di atas S. Q berada paling bawah. P berada di atas R. T tidak berada di posisi teratas.<br><br>Berkas yang berada di posisi teratas adalah...</p>",
      "options": [
        "P",
        "Q",
        "R",
        "S",
        "T"
      ],
      "answer": 0,
      "trick": "Q paling bawah. R tepat di atas S, dan P di atas R, sehingga urutan dari bawah menjadi Q, S, R, P dengan T menyisip. Karena T tidak boleh teratas, T menempati posisi kedua dari bawah dan P berada di puncak: Q, T, S, R, P.",
      "trap": "Tergesa-gesa menarik simpulan atau salah menerapkan syarat mutlak pada soal penalaran/kuantitatif."
    },
    {
      "id": "mitja-tiu-induktif-323",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Empat pegawai (Andi, Budi, Cici, Dedi) piket pada hari berbeda dari Senin sampai Kamis. Andi tidak piket Senin. Budi piket sehari sebelum Cici. Dedi piket Kamis.<br><br>Siapa yang piket pada hari Senin?</p>",
      "options": [
        "Andi",
        "Budi",
        "Cici",
        "Dedi",
        "Tidak dapat ditentukan"
      ],
      "answer": 1,
      "trick": "Dedi mengisi Kamis, sehingga Senin sampai Rabu untuk Andi, Budi, dan Cici. Karena Budi tepat sehari sebelum Cici, pasangan Budi-Cici menempati Senin-Selasa atau Selasa-Rabu. Andi tidak boleh Senin, jadi Budi Senin, Cici Selasa, dan Andi Rabu.",
      "trap": "Tergesa-gesa menarik simpulan atau salah menerapkan syarat mutlak pada soal penalaran/kuantitatif."
    },
    {
      "id": "mitja-tiu-induktif-324",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Dalam sebuah rak, buku Sejarah lebih tebal daripada buku Geografi. Buku Ekonomi lebih tipis daripada buku Geografi. Buku Sosiologi lebih tebal daripada buku Sejarah.<br><br>Buku yang paling tipis adalah...</p>",
      "options": [
        "Sejarah",
        "Geografi",
        "Ekonomi",
        "Sosiologi",
        "Tidak dapat ditentukan"
      ],
      "answer": 2,
      "trick": "Urutan dari yang paling tebal: Sosiologi, Sejarah, Geografi, Ekonomi. Karena Ekonomi lebih tipis daripada Geografi yang sudah berada di bawah Sejarah, Ekonomi menjadi yang paling tipis.",
      "trap": "Tergesa-gesa menarik simpulan atau salah menerapkan syarat mutlak pada soal penalaran/kuantitatif."
    },
    {
      "id": "mitja-tiu-induktif-325",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Tiga peserta mengikuti tiga sesi ujian pada jam berbeda: 08.00, 10.00, dan 13.00. Nina tidak ikut sesi pertama. Oki ikut sesi 13.00. <br><br>Jika Putri tidak ikut sesi 10.00, maka Nina mengikuti sesi pukul...</p>",
      "options": [
        "08.00",
        "10.00",
        "13.00",
        "08.00 atau 10.00",
        "Tidak dapat ditentukan"
      ],
      "answer": 1,
      "trick": "Oki menempati sesi 13.00, sehingga Nina dan Putri mengisi 08.00 dan 10.00. Nina tidak boleh sesi pertama (08.00) dan Putri tidak boleh 10.00, sehingga Putri di 08.00 dan Nina di 10.00.",
      "trap": "Tergesa-gesa menarik simpulan atau salah menerapkan syarat mutlak pada soal penalaran/kuantitatif."
    },
    {
      "id": "mitja-tiu-induktif-332",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Semua peserta yang lulus SKD berhak mengikuti SKB. Sebagian peserta di ruang ini tidak berhak mengikuti SKB.<br><br>Kesimpulan yang tepat adalah...</p>",
      "options": [
        "Semua peserta di ruang ini lulus SKD",
        "Sebagian peserta di ruang ini tidak lulus SKD",
        "Semua peserta yang mengikuti SKB pasti lulus SKD",
        "Tidak ada peserta di ruang ini yang lulus SKD",
        "Sebagian peserta yang lulus SKD tidak berhak SKB"
      ],
      "answer": 1,
      "trick": "Karena semua yang lulus SKD berhak SKB, maka siapa pun yang tidak berhak SKB pasti tidak lulus SKD. Kondisi itu berlaku pada sebagian peserta, sehingga kesimpulannya sebagian tidak lulus SKD.",
      "trap": "Tergesa-gesa menarik simpulan atau salah menerapkan syarat mutlak pada soal penalaran/kuantitatif."
    },
    {
      "id": "mitja-tiu-induktif-333",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Tidak ada pegawai honorer yang memiliki NIP. Rina memiliki NIP.<br><br>Kesimpulan yang tepat adalah...</p>",
      "options": [
        "Rina pegawai honorer",
        "Rina bukan pegawai honorer",
        "Rina pegawai tetap",
        "Rina baru diangkat",
        "Tidak dapat disimpulkan"
      ],
      "answer": 1,
      "trick": "Karena tidak ada honorer yang memiliki NIP, maka pemilik NIP pasti bukan honorer. Menyimpulkan Rina pegawai tetap adalah kesimpulan berlebihan karena premis tidak menyebutkan status lainnya.",
      "trap": "Tergesa-gesa menarik simpulan atau salah menerapkan syarat mutlak pada soal penalaran/kuantitatif."
    },
    {
      "id": "mitja-tiu-induktif-334",
      "subtest": "TIU",
      "hint": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue1": "Garis bawahi syarat mutlak (semua, sebagian, hanya, tidak boleh) lalu petakan hubungan antar premis/variabel.",
      "clue2": "Coret opsi yang menambahkan asumsi di luar teks atau melanggar salah satu syarat mutlak soal.",
      "stemHtml": "<p class=\"font-medium\">Jika anggaran disetujui, maka kegiatan dilaksanakan. Jika kegiatan dilaksanakan, maka laporan dibuat.<br><br>Kesimpulan yang tepat adalah...</p>",
      "options": [
        "Jika laporan dibuat, maka anggaran disetujui",
        "Jika anggaran disetujui, maka laporan dibuat",
        "Jika anggaran tidak disetujui, maka laporan tidak dibuat",
        "Jika kegiatan tidak dilaksanakan, maka anggaran disetujui",
        "Laporan dibuat tanpa syarat"
      ],
      "answer": 1,
      "trick": "Ini adalah silogisme hipotetis: jika p maka q, dan jika q maka r, sehingga jika p maka r. Pilihan A dan C keliru karena membalik atau menegasikan implikasi tanpa dasar.",
      "trap": "Tergesa-gesa menarik simpulan atau salah menerapkan syarat mutlak pada soal penalaran/kuantitatif."
    }
  ],
  "twk-eyd": [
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
    },
    {
      "id": "mit26-twk-eyd-1",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Penulisan akronim dan singkatan yang tidak tepat adalah ....<br>A. Pelajaran yang paling disukai Samuel adalah sosbud.<br>B. Tadi malam aku membeli baju di Toserba bersama kakakku.<br>C. Paman Hartono bekerja di Depdiknas.<br>D. Anita memilih untuk melanjutkan kuliah di luar kota setelah ia lulus SMA.<br>E. Suratno akan diangkat menjadi PNS tahun ini.</p>",
      "options": [
        "Pelajaran yang paling disukai Samuel adalah sosbud.",
        "Tadi malam aku membeli baju di Toserba bersama kakakku.",
        "Paman Hartono bekerja di Depdiknas.",
        "Anita memilih untuk melanjutkan kuliah di luar kota setelah ia lulus SMA.",
        "Suratno akan diangkat menjadi PNS tahun ini."
      ],
      "answer": 0,
      "trick": "Penulisan akronim 'sosbud' (sosial budaya) sebagai nama diri atau singkatan umum dalam konteks kalimat tersebut tidak tepat atau tidak baku jika tidak diawali dengan huruf kapital jika merujuk pada nama instansi, atau seharusnya ditulis lengkap. Namun berdasarkan catatan di teks, akronim bukan nama diri seperti iptek, sosbud ditulis dengan huruf kecil, sedangkan singkatan nama diri instansi ditulis kapital di awal. P",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-4",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Cermati paragraf berikut!<br><br>Jasa-jasa ekologi yang terdapat di Kawasan Ekosistem Leuser mencakup penyediaan air bersih, pengendalian erosi ... banjir, pengaturan iklim lokal, penyerapan karbon, perikanan air tawar, ... keindahan alam mendukung industri pariwisata. Jasa-jasa ini hanya dapat tersedia ..., Kawasan Ekosistem Leuser dijaga dan dipelihara fungsinya sebagai suatu kesatuan interaksi yang utuh.<br><br>Kata penghubung yang tepat untuk melengkapi bagian yang rumpang dalam paragraf tersebut adalah ....<br>A. Karena, misalnya, apabila<br>B. Dan, serta, jika<br>C. Serta, yakni, dan<br>D. Yaitu, bahkan, bahwa<br>E. Atau, tetapi, sebab</p>",
      "options": [
        "Karena, misalnya, apabila",
        "Dan, serta, jika",
        "Serta, yakni, dan",
        "Yaitu, bahkan, bahwa",
        "Atau, tetapi, sebab"
      ],
      "answer": 1,
      "trick": "Kata hubung yang tepat untuk melengkapi teks adalah: 'dan' (pengendalian erosi dan banjir), 'serta' (serta keindahan alam), dan 'jika' (hanya dapat tersedia jika Kawasan Ekosistem Leuser dijaga).",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-25",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Bacalah paragraf berikut <br><br>Masih banyak guru yang belum mengetahui adanya buku pelajaran digital. Padahal, Kementerian Pendidikan Nasional sudah menyiapkan 49 judul buku digital kecil di internet. Karena itu, pada awal tahun ajaran sekarang, kemungkinan kecil sekolah menggunakan buku digital. Walaupun program tersebut sangat bermanfaat dan menguntungkan murid, orang tua dan guru belum sepenuhnya memahami cara memperolehnya. Di samping itu, manyak guru belum mengenal buku digital yang diakses dari internet sehingga mereka harus dibekali pengetahuan tentang internet.<br><br>Ide pokok paragraf tersebut adalah ....</p>",
      "options": [
        "Empat puluh sembilan judul buku digital",
        "Buku pelajaran digital di internet",
        "Kemungkinan penggunaan buku digital",
        "Keuntungan program buku digital",
        "Pengetahuan guru tentang buku digital"
      ],
      "answer": 2,
      "trick": "Ide pokok paragraf tersebut adalah mengenai kemungkinan penggunaan buku digital pada awal tahun ajaran sekarang yang dinilai masih kecil karena berbagai kendala yang dihadapi oleh guru dan orang tua.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-26",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Perhatikan paragraf berikutl<br><br>PT Telkom Indonesia (Persero) membukukan kinerja keuangan yang semakin baik pada kuartal II 2020. Perolehan laba bersih pada periode ini sebesar Rp16,5 triliun. Perolehan tersebut naik 15,6 persen dibanding periode sama tahun sebelumnya. Sementara pendapatan tercatat Rp102,6 triliun atau tumbuh 3,5 persen.<br><br>Makna kata 'kinerja' dalam paragraf tersebut adalah .....</p>",
      "options": [
        "Sesuatu yang dicapai",
        "Sesuatu yang ditarget",
        "Sesuatu yang diinginkan",
        "Sesuatu yang diharapkan",
        "Sesuatu yang dianggarkan"
      ],
      "answer": 0,
      "trick": "Kata 'kinerja' memiliki makna sesuatu yang dicapai atau prestasi yang diperlihatkan, yang dalam konteks ini merujuk pada pencapaian keuangan PT Telkom Indonesia.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-27",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Bacalah paragraf berikutl<br><br>Ratusan kompor berjajar pada areal sepanjang 1.000 meter di depan sembilan warung di ujung Jalan Dewi Sartika, Cawang, Jakarta Timur. Warung, atau lebih tepat disebut bengkel itu hanya berukuran 2x3 meter persegi. Pada ruangan yang sederhana itu tampak penuh kompor bermacam-macam ukuran. Tapi warnanya sama, biru. Di situ juga ada peralatan untuk memperbaik kompor yang rusak.<br><br>Isi paragraf di atas adalah ....</p>",
      "options": [
        "Di sepanjang Jalan Dewi Sartika dijual ratusan kompor",
        "Jalan Dewi Sartika merupakan pusat perdagangan kompor",
        "Warung atau bengkel tempat membuat dan memperbaiki kompor di Jalan Dewi Sartika",
        "Ratusan kompor dijual di Warung berukuran 2x3 meter persegi",
        "Selain membuat kompor, Warung itu juga memperbaiki kompor tersebut"
      ],
      "answer": 2,
      "trick": "Paragraf tersebut secara keseluruhan mengilustrasikan kondisi fisik serta aktivitas warung atau bengkel yang menjadi tempat membuat dan memperbaiki kompor rusak di Jalan Dewi Sartika.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-28",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Cermati paragraf berikut!<br><br>Sebagai anak priyayi yang memang pandal, Soekarno bisa mengecap pendidikan tinggi dan lulus dari ITB. Sebagai mahasiswa, Soekarno terbilang pandal. Akan tetapi, ide-ide ... rupanya telah membuat dirinya terpikat. Tiga bulan setelah lulus, pada 1926, lelaki yang dikenal sebagai ... ulung ini memuatkan ide-ide politiknya di media massa dalam artikel yang berjudul \"Nasionalisme, Islam, dan Marxisme\". Tulisan ini sangat menekankan ide persatuan antarkelompok yang kemudian menandai pemikiran politiknya sepanjang ... Soekarno.<br><br>Kata serapan yang tepat untuk melengkapi bagian yang rumpang adalah ....</p>",
      "options": [
        "Tekhnik, naslonalisme, orator, karier",
        "Teknik, nasionalisasi, orator, karler",
        "Tehnik, nasionalisme, otoriter, karir",
        "Tehknik, nasionalisasi, otoriter, karir",
        "Teknik, nasionallsme, orator, karler"
      ],
      "answer": 4,
      "trick": "Kata serapan yang baku menurut KBBI adalah 'teknik' (bukan tekhnik/tehnik), 'nasionalisme' (paham kebangsaan), 'orator' (orang yang ahli berpidato), dan 'karier' (perkembangan dan kemajuan dalam pekerjaan).",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-29",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Bacalah teks berikuti<br><br>(1) Keluarga Ervina sangat menggemari makanan laut. (2) Hari Minggu, Ervina menemani ibunya ke pasar. (3) Mereka membell udang, kepiting, cumi-cumi, dan Ikan.<br><br>Penggunaan tanda baca pada kalimat ketiga teks tersebut salah karena</p>",
      "options": [
        "Tanda baca hubung (-) tidak diperlukan",
        "Terdapat tanda baca koma (,) setelah kepiting",
        "Seharusnya terdapat tanda baca koma (,) setelah cumi-cumi",
        "Seharusnya terdapat tanda baca titlk dua (:) setelah membeli",
        "Seharusnya tanda baca koma (,) diganti dengan tanda baca titik koma (;)"
      ],
      "answer": 2,
      "trick": "Sesuai dengan kaidah ejaan bahasa Indonesia, pada perincian yang terdiri atas lebih dari dua unsur, tanda koma digunakan di antara unsur-unsur tersebut, termasuk sebelum kata hubung 'dan'. Jadi, seharusnya diletakkan tanda koma setelah kata 'cumi-cumi'.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-39",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Keasadaran bela negara itu hakikatnya kesediaan berbakti pada negara dan kesediaan berkorban membela negara. Berdasarkan Pasal 30 ayat (1) Undang-Undang No. 3 Tahun 2002 tentang Pertahanan Negara, \"Setiap warga negara berhak dan wajib ikut serta dalam upaya bela negara yang diwujudkan dalam penyelenggaraan pertahanan negara\". Makna kata kewajiban dalam ketentuan itu adalah ....</p>",
      "options": [
        "Negara dapat memaksa setiap warga negara Ikut dalam pembelaan negara",
        "Setiap warga negara memiliki kesempatan menentukan untuk ikut atau tidak dalam upaya pembelaan negara",
        "Setiap warga negara tidak wajib mengikuti wajib militer",
        "Bila diwajibkan setiap warga negara Ikut dalam pembelaan wajib militer",
        "Hanya warga negara yang dipersyaratkan wajib ikut dalam pembelaan negara"
      ],
      "answer": 0,
      "trick": "Kata 'kewajiban' dalam konteks hukum bela negara bermakna bahwa negara memiliki landasan legalitas untuk memaksa dan menuntut keikutsertaan setiap warga negara dalam mempertahankan kedaulatan negara bila situasi mendesak.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-40",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Syahira bersekolah di sekolah internasional. Kurikulum yang diadakan di sekolahnya sangat jauh berbeda dari sekolah negeri di Indonesia. Setiap hari dla dan teman-teman sekolahnya diwajibkan berbicara menggunakan bahasa Inggris. Sehingga setiap ada kompetisi debat tingkat nasional Syahira akan menjadi juara pertama. Peraturan sekolah Syahira Ini bertentangan dengan Pancasila khususnya sila....</p>",
      "options": [
        "Pertama",
        "Kedua",
        "Ketiga",
        "Keempat",
        "Kelima"
      ],
      "answer": 2,
      "trick": "Kewajiban meninggalkan identitas nasional (seperti penggunaan Bahasa Indonesia sebagai alat pemersatu bangsa) di lingkungan lembaga pendidikan dapat mengikis rasa nasionalisme, sehingga bertentangan dengan Sila Ketiga (Persatuan Indonesia).",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-41",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Bahasa Indonesia pertama kali diikrarkan sebagai Bahasa Nasional pada saat Sumpah Pemuda tanggal 28 Oktober 1928. Secara umum Bahasa Indonesia memiliki dua kedudukan yakni sebagai Bahasa Nasional dan Bahasa Negara. Berikut ini yang bukan merupakan fungsi bahasa Indonesia sebagai Bahasa Nasional adalah .....</p>",
      "options": [
        "Sebagai bahasa resmi kenegaraan internasional",
        "Sebagai identitas bangsa",
        "Sebagai alat komunikasi bangsa Indonesla",
        "Sebagai kebanggaan bangsa",
        "Sebagai alat pemersatu bangsa"
      ],
      "answer": 0,
      "trick": "Fungsi Bahasa Indonesia sebagai Bahasa Nasional meliputi lambang kebanggaan nasional, lambang identitas nasional, alat pemersatu suku bangsa, dan alat perhubungan antarbudaya/antardaerah. 'Sebagai bahasa resmi kenegaraan' adalah kedudukannya sebagai Bahasa Negara.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-54",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Bacalah teks berikut!<br><br>Sudah waktunya orang-orang yang bertempat tinggal di desa merubah cara berpikir mereka. Setidaknya ada orang yang bisa merubah cara berpikir mereka tentang anak yang baru lulus dari SMP harus menikah. Selain orang-orang yang bisa merubah mereka, setidaknya mereka juga berpikir sendiri bahwa anaknya harus setinggi mungkin untuk sekolah supaya bisa mencapai cita-cita yang ingin diraihnya. Dari cara berpikir mereka yang seperti itu mereka akan sedikit mengurangi jumlah penduduk Indonesia yang semakin lama semakin bertambah.<br><br>Teks tersebut merupakan jenis teks ....</p>",
      "options": [
        "Ekposisi",
        "Deskripsi",
        "Narasi",
        "Persuasi",
        "Argumentasi"
      ],
      "answer": 4,
      "trick": "Teks tersebut merupakan jenis paragraf argumentasi karena memuat pendapat atau opini penulis yang disertai dengan alasan/analisis logis mengenai perlunya mengubah cara berpikir masyarakat desa.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-55",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Penggunaan tanda baca koma (,) yang sesuai dengan pedoman umum ejaan Bahasa Indonesia terdapat pada kalimat ....</p>",
      "options": [
        "Buku, majalah, dan jurnal termasuk sumber kepustakaan.",
        "Alamat rumahnya di Jalan Angsa kecamatan Baturan, Kabupaten Jombang.",
        "\"Kita harus bahagia dalam hidup ini\", kata Intan.",
        "Wah bukan, main!",
        "Semua siswa, baik laki-laki maupun perempuan, harus mengikuti upacara bendera."
      ],
      "answer": 0,
      "trick": "Tanda koma digunakan di antara unsur-unsur dalam suatu perincian atau pembilangan. Pilihan A menggunakan tanda koma secara tepat sebelum kata 'dan' untuk merinci tiga unsur kepustakaan.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-57",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Perhatikan paragraf berikut!<br><br>Durian rasanya lezat sehingga disukai banyak orang dan tidak jarang membuat banyak orang memakan durian secara berlebihan. Durian mengandung berbagai zat gizi, namun jika dikonsumsi secara berlebihan dapat mengakibatkan mabuk. Sebaiknya tidak perlu makan durian, karena tidak sehat untuk tubuh. Bila Anda mengalami mabuk durian, atasi dengan cara mengambil satu gelas air putih hangat, lalu beri satu sendok makan garam, aduk dan langsung diminum. Mabuk akan mereda secara berangsur-angsur.<br><br>Ide pokok paragraf tersebut adalah ....</p>",
      "options": [
        "Larangan mengonsumsi durian secara berlebihan",
        "Durian mengandung banyak gizi",
        "Durian tidak sehat untuk tubuh",
        "Cara mengatasi mabuk durian",
        "Kelezatan durian"
      ],
      "answer": 3,
      "trick": "Ide pokok paragraf tersebut berfokus pada solusi atau cara mengatasi mabuk akibat mengonsumsi buah durian secara berlebihan, yang dijelaskan di bagian akhir paragraf.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-76",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Perhatikan pernyataan berikut!<br>1) Belajar dengan sungguh-sungguh untuk mendapatkan prestasi terbaik.<br>2) Membentuk keluarga yang sadar hukum.<br>3) Meninggalkan tindakan korupsi dalam setiap aspek kehidupan.<br>4) Menjadi perwakilan dalam ajang olahraga internasional atau olimpiade.<br>5) Secara sukarela menjadi relawan di Palestina.<br>6) Menggunakan bahasa Indonesia di forum nasional.<br><br>Pernyataan yang bukan termasuk sikap bela negara ditunjukkan pada nomor ....</p>",
      "options": [
        "1 dan 6",
        "2 dan 3",
        "4 dan 5",
        "3",
        "5"
      ],
      "answer": 4,
      "trick": "Menjadi relawan aksi kemanusiaan di negara lain (seperti Palestina) masuk ke dalam kategori aksi solidaritas kemanusiaan global atau hubungan internasional, bukan esensi dasar aksi bela negara yang difokuskan pada kepentingan nasional Indonesia.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-83",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Cermati paragraf berikut!<br>(1) Udara yang dihirup makhluk hidup mempunyai kadar oksigen 21 persen. (2) Kadar tersebut harus tetap terpelihara (3) Namun setiap tahun, dunia industri akan menghabiskan kira-kira 41 persen oksigen untuk menggerakan roda perindustriannya. (4) Kalau dituliskan dalam bilangan nyata, oksigen dihabiskan oleh industri kurang lebih 400 ton setiap menit yang akan diambil dari udara tanpa pengembalian. (5) Meskipun bilangan itu cukup besar, keadaan itu belum sampai membuat kita sesak nafas.<br><br>Tujuan penulisan paragraf tersebut adalah ....</p>",
      "options": [
        "Mengimbau agar perindustrian menjaga keseimbangan penggunaan oksigen",
        "Menggambarkan betapa besar penggunaan oksigen oleh industri",
        "Menginformasikan kebutuhan jumlah oksigen yang oleh perindustrian",
        "Mengingatkan perindustrian agar menghemat oksigen",
        "Menginformasikan bahwa perindustrian telah boros dalam penggunaan oksigen"
      ],
      "answer": 0,
      "trick": "Paragraf tersebut memaparkan besarnya konsumsi oksigen oleh dunia industri tanpa adanya pengembalian, dengan tujuan implisit mengimbau pihak industri agar menjaga keseimbangan penggunaan oksigen demi kelangsungan makhluk hidup.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-84",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Cermati kutipan tajuk rencana berikut!<br>Di Mentawai, Sumatra Barat, memiliki ombak terbaik untuk berselancar. Di dunia ini hanya ada tiga tempat yang memiliki barrel -ombak berbentuk terowongan yang dapat ditemui sepanjang waktu: Hawai, Haiti, dan Mentawai. Namun pemerintah daerah tidak berdaya. Di sana resor tumbuh menjamur, tetapi kontribusi mereka kepada ekonomi daerah amat minimal. Mungkin ini merupakan bentuk \"protes\" mereka kepada pemerintah yang tidak serius membangun prasarana wisata di sana. Dengan ribuan \"surga yang tersembunyi\" itu, pemerintah pusat seharusnya bisa menaikkan jumlah wisatawan asing yang datang ke negeri ini sehingga perekonomian masyarakat setempat terbantu.<br><br>Opini penulis yang sesuai dengan isi tajuk rencana tersebut adalah ....</p>",
      "options": [
        "Ternyata banyak tempat wisatawan yang perlu dibangun di tanah air ini dan harus dilestarikan keindahannya oleh masyarakat setempat serta dibantu oleh berbagai pihak.",
        "Tidak selalu dibebankan semuanya kepada pemerintah untuk membangun suatu daerah karena keterbatasan tenaga dan biaya yang tersedia, termasuk mempromosikan objek wisata.",
        "Kepedulian pemerintah sangat diharapkan untuk mempromosikan tempat wisata yang belum begitu banyak dikenal oleh wisatawan.",
        "Banyak tempat wisata yang indah dan menarik di tanah air seharusnya menjadi daya tarik wisatawan dalam negeri (lokal) daripada objek wisata di luar negeri.",
        "Pengelola objek wisata pada suatu daerah, seharusnya dapat meningkatkan daya tarik pengunjung dengan membangun fasilitas yang memadai bagi pengunjung."
      ],
      "answer": 2,
      "trick": "Opini penulis merupakan pendapat atau pandangan subjektif penulis dalam tajuk rencana. Kalimat terakhir teks menekankan bahwa pemerintah pusat seharusnya bisa mengambil tindakan untuk memaksimalkan potensi wisata tersebut, yang sejalan dengan harapan akan kepedulian pemerintah.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-85",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Perhatikan penggalan paragraf berikut dengan saksama!<br>(1) Dukungan masyarakat merupakan modal yang cukup strategis untuk meningkatkan keberhasilan tugas polisi. (2) Bersikap santun saat menangani persoalan masyarakat dapat menimbulkan empati, sekaligus memotivasi masyarakat untuk membantu tugas-tugas polisi. (3) Polisi yang kurang profesionalisme- dalam menjalankan tugas akan menimbulkan rasa tidak puas dari masyarakat. (4) Memang, ini tidak mudah karena penuh dengan dinamika yang harus didesain agar sejalan dengan kondisi masyarakat. (5) Di samping itu, polisi juga harus mampu mengelaborasi kebutuhan masyarakat atas jaminan keamanan dan perlindungan.<br><br>Kalimat yang menggunakan istilah tidak tepat terdapat pada nomor ....</p>",
      "options": [
        "(1)",
        "(2)",
        "(3)",
        "(4)",
        "(5)"
      ],
      "answer": 2,
      "trick": "Penggunaan kata 'profesionalisme' pada kalimat (3) tidak tepat karena merupakan kata benda (noun). Istilah yang tepat untuk melengkapi klausa tersebut secara adjektif adalah 'profesional'.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-86",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Cermati paragraf berikut!<br>(1) Teks dapat diperinci menjadi berbagai jenis teks, yaitu deskripsi, penceritaan (recount), prosedur, laporan, eksplanasi, eksposisi, diskusi, surat, iklan, catatan harian, negosiasi, pantun, dongeng, anekdot, dan fiksi sejarah. (2) Semua itu dapat dikelompokkan ke dalam teks cerita, teks faktual, dan teks tanggapan. (3) Dua kelompok yang disebut terakhir itu merupakan teks nonsastra yang masing-masing dapat dibagi menjadi teks laporan dan teks prosedural, transaksional, dan teks ekspositorial. (4) Sementara itu, teks cerita merupakan jenis teks sastra yang dapat diperinci menjadi teks cerita naratif dan teks cerita nonnaratif.<br><br>Maksud kata acuan itu yang bercetak miring pada kalimat kedua paragraf tersebut adalah ....</p>",
      "options": [
        "Teks dapat",
        "Dapat diperinci",
        "Menjadi berbagai",
        "Diperinci menjadi",
        "Jenis teks"
      ],
      "answer": 4,
      "trick": "Kata 'Semua itu' pada kalimat (2) merujuk kepada rincian berbagai jenis teks yang telah disebutkan pada kalimat pertama (deskripsi, recount, prosedur, dll), yang merupakan representasi dari kata acuan 'jenis teks'.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-87",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Kalimat berikut yang seluruhnya ditulis dengan menggunakan ejaan yang benar sesuai Pedoman Umum Ejaan Bahasa Indonesia adalah .....</p>",
      "options": [
        "Sastrawan selaku subyek sangat penting peranannya di dalam perkembangan kesusastraan.",
        "Pernyataan di atas menunjukkan bahwa Kesusastraan Indonesia memiliki perkembangan yang sangat menggembirakan.",
        "Perbedaan pendapat Sastrawan akan jelas terlihat keberadaannya dari segi apa pun dalam kesusastraan.",
        "Oleh karena itu, setiap pelajar yang belajar menganalisis karya sastra harus selalu memperhatikan latar belakang budaya sastrawannya.",
        "Perbedaan pendapat antar sastrawan Indonesia tidak menutup kemungkinan menjadi penyebab terjadinya perselisihan."
      ],
      "answer": 3,
      "trick": "Kalimat D menggunakan ejaan yang baku dan benar secara menyeluruh. Pada pilihan lain terdapat kesalahan seperti: kata 'subyek' (seharusnya subjek), kapitalisasi 'Kesusastraan/Sastrawan' yang tidak tepat, dan penulisan bentuk terikat 'antar sastrawan' (seharusnya digabung menjadi antarsastrawan).",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-95",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Identitas nasional bangsa Indonesia tercipta dari berbagai nilai-nilai kultural suku bangsa yang ada di setiap daerah. Nilai-nilai kultural tersebut kemudian dihimpun menjadi satu kesatuan yang akhirnya membentuk identitas nasional bangsa Indonesia. Berikut nasionalisme dalam bentuk sebagai identitas negara adalah ....</p>",
      "options": [
        "Melakukan ronda malam setiap ada jadwal ronda di lingkungan tempat tinggal sehingga selalu aktif berpartisipasif",
        "Melakukan investigasi terhadap kasus hukum di negara Indonesia dengan merazia tempat hiburan malam",
        "Menggunakan bahasa Indonesia dalam pergaulan secara nasional dengan orang yang berasal dari daerah yang berbeda-beda",
        "Menggunakan bahasa Indonesia dalam pergaulan sehari-hari dengan mengesampingkan bahasa daerah sendiri",
        "Mengikuti rekrutmen menjadi anggota kepolisian negara Indonesia secara aktif sehingga bermanfaat untuk negara"
      ],
      "answer": 2,
      "trick": "Bahasa Indonesia merupakan salah satu identitas nasional yang sah (sesuai UUD 1945 Pasal 36). Menggunakan bahasa Indonesia sebagai jembatan komunikasi antarsuku mencerminkan rasa nasionalisme yang memperkokoh persatuan tanpa harus menghilangkan bahasa daerah masing-masing.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-96",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Pemuda harus kembali mengambil peran dalam membawa arah bangsa ini kembali ke relnya. Budaya korupsi yang saat ini telah mengakar harus dihentikan. Bangsa Ini membutuhkan pemuda yang sadar akan bahaya laten korupsi dan terkikisnya nilai-nilai kebangsaan. Pemuda harus menjadi pelopor pergerakan melawan korupsi.<br><br>Kalimat simpulan akibat yang tepat untuk melengkapi paragraf tersebut adalah</p>",
      "options": [
        "Pemuda harus belajar dengan giat",
        "Pemerintah harus segera mengambil kebijakan",
        "Pelaku korupsi harus dihukum seberat-beratnya",
        "Indonesia akan menjadi bangsa besar dan bermartabat",
        "Korupsi harus diberantas sampai seakar-akarnya"
      ],
      "answer": 3,
      "trick": "Kalimat simpulan akibat yang logis adalah jika pemuda mengambil peran dan menjadi pelopor melawan korupsi, maka akibat positifnya bagi negara adalah Indonesia akan menjadi bangsa besar dan bermartabat.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-97",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Perhatikan kalimat berikut!<br>Kohar suka makan di Warung Padang, sedangkan Zainal lebih suka di Warung Tegal.<br><br>Perbaikan penggunaan huruf kapital yang tepat adalah .....</p>",
      "options": [
        "Kohar suka makan di warung Padang, sedangkan Zainal lebih suka di warung Tegal.",
        "Kohar suka makan di Warung padang, sedangkan Zainal lebih suka di Warung tegal.",
        "Kohar suka makan di warung padang, sedangkan zainal lebih suka di warung tegal.",
        "Kohar suka makan di warung Padang, sedangkan zainal lebih suka di Warung Tegal.",
        "Kohar suka makan di warung padang, sedangkan Zainal lebih suka di warung tegal."
      ],
      "answer": 0,
      "trick": "Kata 'warung' tidak diikuti nama diri geografi yang merupakan nama jenis, melainkan keterangan nama geografi asal masakan (Padang dan Tegal), sehingga kata 'warung' ditulis dengan huruf kecil, sedangkan 'Padang' dan 'Tegal' tetap menggunakan huruf kapital.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-98",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Bacalah paragraf berikut<br>Trusmi merupakan desa yang dijuluki sentra batik Cirebonan. Hampir semua orang mengenal batik, bahkan masyarakat Tiongkok sangat menyukai motif-motif batik dari desa yang satu ini. Batik banyak sekali ditemukan di desa yang berjarak kurang lebih lima kilometer ke arah barat Kota Cirebon ini. Dari produk rumahan sampai produk pabrikan terkenal dapat ditemukan di desa tersebut. Motifnya pun sangat beragam, ada mahkota, mega mendung, dan motif-motif pesisiran lainnya.<br><br>Gagasan utama paragraf tersebut adalah ....</p>",
      "options": [
        "Motif batik beragam ada mahkota, mega mendung, dan motif-motif pesisiran lainnya",
        "Kegemaran orang Cina akan motif batik",
        "Produk batik rumahan dan pabrikan",
        "Berbagai motif batik Cirebon",
        "Trusmi sebagai sentra batik Cirebon"
      ],
      "answer": 4,
      "trick": "Gagasan utama terletak di awal paragraf (deduktif), yaitu mengenai Desa Trusmi yang merupakan sentra industri atau pusat batik Cirebonan.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-99",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Cermatilah paragraf berikut!<br>Ahmad panik dan bingung mencari laptopnya. Kohar yakin sekali laptopnya diletakkan di atas meja belajar. Namun, beberapa saat kemudian, Ahmad sadar bahwa Fabian, temannya yang menginap itu, terkenal panjang tangan.<br><br>Makna ungkapan panjang tangan adalah ....</p>",
      "options": [
        "Suka memberi hadiah kepada teman",
        "Suka merusak barang orang lain",
        "Sering membantu orang lain",
        "Suka meminjam barang dari orang lain",
        "Suka mengambil barang orang lain"
      ],
      "answer": 4,
      "trick": "Ungkapan atau idiom 'panjang tangan' memiliki arti suka mencuri atau suka mengambil barang milik orang lain tanpa izin.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-100",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Perhatikan paragraf berikut!<br>Pondok Pesantren dewasa ini menjadi... pilihan yang cukup baik dalam upaya pendidikan bagi anak. Sistem pendidikan agama yang secara khusus... dengan pendidikan umum menjadi nilai jual yang cukup menjanjikan. Selain itu, para santri juga secara langsung akan terdidik disiplin dengan ... pembelajaran yang ada di pondok pesantren.<br><br>Kata yang tepat untuk melengkapi kalimat rumpang pada paragraf tersebut adalah .....</p>",
      "options": [
        "komposisi, perubahan, akulturasi",
        "kompetitif, toleransi, pluralis",
        "kompetensi, intoleransi, hakiki",
        "alternatif, diintegrasikan, pola",
        "suprematif, reboisasi, konsep"
      ],
      "answer": 3,
      "trick": "Kata yang selaras dan logis untuk mengisi teks rumpang berturut-turut adalah menjadi 'alternatif' pilihan, 'diintegrasikan' dengan pendidikan umum, dan dengan 'pola' pembelajaran yang ada.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-101",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Cermati kutipan berikut!<br><br>Makanan kecil kini sudah banyak tercemar zat yang ... kesehatan manusia. Salah satu zat tersebut adalah formalin. Zat ini dapat ... penyakit kanker. Oleh sebab itu, kita harus berhati-hati dan ... makan ... kecil yang tercemar itu.<br><br>Kata berimbuhan yang tepat untuk melengkapi paragraf tersebut adalah ....</p>",
      "options": [
        "Berbahaya, menimbulkan, terhindar, termakan",
        "Bahayakan, timbulkan, hindarkan, makanan",
        "Dibahayakan, ditimbulkan, dihindarkan, dimakan",
        "Membahayakan, menimbulkan, menghindari, makanan",
        "Membahayakan, timbulkan, menghindar, makanan"
      ],
      "answer": 3,
      "trick": "Kata berimbuhan yang tepat dan laras secara gramatikal untuk melengkapi kalimat berturut-turut adalah membahayakan (kesehatan), menimbulkan (penyakit), menghindari (makan), dan makanan (kecil).",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-102",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Bacalah kalimat-kalimat berikut dengan saksama!<br><br>(1) Budaya jalan pintas adalah manifestasi etos kerja yang kurang baik.<br>(2) Seseorang yang memiliki etos kerja yang baik selalu mempunyai kemauan yang kuat untuk menghasilkan yang terbaik dalam pekerjaannya.<br>(3) Ada orang yang memiliki etos kerja yang baik dan ada pula yang kurang baik.<br>(4) Sebaliknya, orang yang memiliki etos kerja yang kurang baik selalu mempunyai keinginan untuk mencari jalan termudah dalam melaksanakan suatu pekerjaan.<br><br>Keempat kalimat di atas dapat disusun menjadi paragraf yang baik dengan urutan ....</p>",
      "options": [
        "(3), (2), (4), (1)",
        "(2), (3), (1), (4)",
        "(4), (2), (3), (1)",
        "(1), (4), (3), (2)",
        "(2), (4), (3), (1)"
      ],
      "answer": 0,
      "trick": "Urutan paragraf yang padu dimulai dari gagasan umum pada kalimat (3), kemudian merinci kelompok etos kerja baik pada kalimat (2), diikuti pertentangan kelompok kurang baik pada kalimat (4), dan disimpulkan dengan manifestasinya pada kalimat (1).",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-103",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Bahasa Indonesia sebagai identitas nasional perlu dijaga keberadaannya di tengah arus globalisasi. Upaya pelestarian Bahasa Indonesia dapat dilakukan melalui berbagai cara berikut, kecuali .</p>",
      "options": [
        "Menggunakan Bahasa Indonesia secara baik dan benar dalam berbagai situasi komunikasi sehari-hari.",
        "Membiasakan penggunaan Bahasa Indonesia dalam kegiatan formal maupun nonformal di lingkungan sekitar.",
        "Menggunakan Bahasa Indonesia dalam media sosial sebagai sarana komunikasi yang efektif.",
        "Mendorong penggunaan Bahasa Indonesia dalam berbagai kegiatan di lingkungan masyarakat.",
        "Menggunakan Bahasa Indonesia dengan beberapa istilah asing populer agar komunikasi mudah diterima generasi muda"
      ],
      "answer": 4,
      "trick": "Pelestarian Bahasa Indonesia sebagai identitas nasional dilakukan dengan membiasakan penggunaan bahasa Indonesia secara baik, benar, dan sesuai konteks. Bahasa Indonesia perlu digunakan dalam komunikasi sehari-hari, kegiatan formal maupun nonformal, media sosial, serta berbagai kegiatan masyarakat agar keberadaannya tetap kuat di tengah arus globalisasi. Opsi A, B, C, dan D merupakan upaya yang tepat karena semuanya ",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-104",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Perhatikan pernyataan-pernyataan berikut ini!<br>1) Melestarikan budaya daerah sebagai kekayaan bangsa dalam kehidupan masyarakat.<br>2) Menggunakan Bahasa Indonesia sebagai bahasa pemersatu dalam komunikasi antardaerah.<br>3) Memperkuat identitas kelompok budaya agar aspirasi daerah lebih mudah diperjuangkan.<br>4) Bekerja sama membangun perekonomian warga di lingkungan setempat.<br>5) Mengutamakan persatuan bangsa di atas kepentingan daerah atau golongan.<br>6) Mengembangkan sikap toleransi untuk menjaga persaudaraan antarwarga.<br>Sikap yang paling mencerminkan semangat Sumpah Pemuda dalam kehidupan bermasyarakat adalah</p>",
      "options": [
        "1,2, dan 4",
        "1, 4, dan 5",
        "2, 3, dan 5",
        "2, 5, dan 6",
        "1, 5, dan 6"
      ],
      "answer": 3,
      "trick": "Semangat Sumpah Pemuda menekankan persatuan bangsa, rasa kebangsaan Indonesia, dan penggunaan Bahasa Indonesia sebagai bahasa pemersatu. Pernyataan 2 tepat karena Bahasa Indonesia menjadi salah satu unsur penting dalam Sumpah Pemuda, yaitu menjunjung bahasa persatuan. Pernyataan 5 tepat karena menunjukkan sikap mengutamakan persatuan bangsa di atas kepentingan daerah atau golongan. Pernyataan 6 juga tepat karena tole",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-105",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">(1) Implementasi teknologi kecerdasan buatan (Artificial Intelligence) dalam sistem layanan publik telah menjanjikan efisiensi birokrasi yang jauh lebih cepat dan transparan. (2) Melalui otomatisasi administrasi, masyarakat kini dapat mengakses berbagai layanan kependudukan tanpa harus mengantre berjam-jam di kantor pemerintahan. (3) Namun, adopsi teknologi ini juga membawa risiko besar terkait perlindungan data pribadi dan potensi hilangnya sentuhan humanis dalam pelayanan masyarakat. (4) Selain itu, kesenjangan literasi digital di lapisan masyarakat bawah berisiko membuat kelompok tertentu semakin terpinggirkan dari akses layanan tersebut. (5) Oleh karena itu, keberhasilan digitalisasi birokrasi sangat bergantung pada keseimbangan antara inovasi teknologi dan kesiapan regulasi yang inklusif bagi seluruh lapisan masyarakat.<br>Gagasan utama paragraf di atas adalah...</p>",
      "options": [
        "Efisiensi birokrasi dan transparansi pelayanan publik melalui implementasi teknologi AI.",
        "Risiko perlindungan data pribadi dan hilangnya sentuhan humanis dalam pelayanan digital.",
        "Ketergantungan keberhasilan digitalisasi birokrasi pada aspek inovasi dan regulasi yang inklusif.",
        "Dampak kesenjangan literasi digital terhadap akses layanan publik bagi masyarakat bawah.",
        "Peran otomatisasi administrasi dalam memangkas waktu antrean layanan kependudukan."
      ],
      "answer": 2,
      "trick": "Kalimat (1) dan (2) adalah sisi positif, kalimat (3) dan (4) adalah sisi negatif. Kalimat (5) hadir sebagai kalimat utama yang merangkum bahwa digitalisasi itu tidak bisa berdiri sendiri, tapi butuh keseimbangan antara inovasi (sisi positif) dan regulasi inklusif (untuk mengatasi sisi negatif). Sehingga gagasan utamanya berada di akhir paragraf. Jawaban: C",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-106",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">(1) Lahan sempit di wilayah perkotaan kini tidak lagi menjadi penghalang bagi warga untuk bercocok tanam demi memenuhi kebutuhan pangan mandiri. (2) Metode hidroponik dan vertikultur semakin populer diterapkan di balkon rumah atau area parkir yang tidak terpakai sebagai alternatif produktif. (3) Selain menghasilkan sayuran yang lebih sehat karena minim pestisida, aktivitas ini juga mampu menurunkan suhu mikro di lingkungan perumahan yang padat. (4) Di sisi lain, interaksi sosial antarwarga sering kali terbangun kembali melalui kegiatan bercocok tanam bersama di lahan fasilitas umum. (5) Dengan demikian, tren urban farming telah menjadi solusi multifungsi yang memperbaiki aspek ekologi sekaligus psikologi masyarakat kota.<br>Kalimat utama paragraf di atas ditandai dengan nomor...</p>",
      "options": [
        "(1)",
        "(2)",
        "(3)",
        "(4)",
        "(5)"
      ],
      "answer": 4,
      "trick": "Kalimat (5) diawali dengan konjungsi penyimpul \"Dengan demikian\". Kalimat ini merangkum semua poin sebelumnya yaitu pangan mandiri & suhu mikro (Aspek Ekologi) dan menurunkan stres & interaksi sosial (Aspek Psikologi). Kalimat (5) adalah satu-satunya kalimat yang punya \"kekuatan\" untuk membungkus poin ekologi dan psikologi tersebut dalam satu pernyataan besar yang menjadikannya kalimat utama pada paragraf tersebut. J",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-107",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">(1) Strategi perluasan pasar melalui jaringan afiliasi sangat efektif untuk menjangkau demografi konsumen yang spesifik secara organik. (2) Sayangnya, kecepatan ekspansi ini sering kali tidak diimbangi dengan pembekalan pengetahuan produk (product knowledge) yang memadai bagi para agen di lapangan. (3) Akibatnya, terjadi distorsi informasi yang membuat konsumen kecewa saat ekspektasi mereka tidak sesuai dengan realitas produk. (4) Distorsi semacam ini, jika dibiarkan, akan memicu krisis kepercayaan publik yang berpotensi menghancurkan citra merek dalam sekejap. (5) Oleh karena itu, pelaksanaan program pelatihan berkala dan standarisasi materi promosi kini menjadi syarat mutlak yang harus dipenuhi oleh perusahaan sebelum merekrut agen baru.<br>Kesimpulan yang paling tepat untuk paragraf tersebut adalah...</p>",
      "options": [
        "Agen afiliasi yang tidak dibekali pengetahuan produk akan menyebabkan distorsi informasi dan kekecewaan konsumen.",
        "Perluasan pasar melalui jaringan afiliasi merupakan strategi paling efektif untuk menjangkau demografi konsumen organik.",
        "Keberhasilan ekspansi pasar melalui afiliasi sangat bergantung pada kewajiban pelatihan berkala demi menjaga citra merek dari krisis kepercayaan.",
        "Perusahaan wajib memecat agen yang memicu krisis kepercayaan publik akibat menyebarkan informasi produk yang salah.",
        "Standarisasi materi promosi adalah satu-satunya cara untuk menyelaraskan ekspektasi konsumen dengan realitas produk."
      ],
      "answer": 2,
      "trick": "Kesimpulan yang utuh harus merangkum sebab (potensi afiliasi), masalah (kurangnya pengetahuan yang merusak citra), dan solusi (kewajiban pelatihan) yang ada di dalam teks. Pilihan C sukses menyintesiskan seluruh gagasan tersebut menjadi satu konklusi logis. Jawaban: C",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-108",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">(1) Sebagai manajer baru, ia dituntut untuk bersikap andal dalam mengelola konflik internal di timnya yang mulai memanas. (2) Ia menyadari bahwa setiap kebijakan yang diambil harus melewati proses standardisasi yang ketat agar tidak memicu kecemburuan sosial. (3) Sayangnya, ia terlihat sangat acuh terhadap aspirasi karyawan bawahannya sehingga suasana kantor menjadi semakin kaku dan dingin. (4) Meskipun mendapatkan kritik tajam dari serikat pekerja, ia tetap bergeming pada keputusan awal yang telah ia tetapkan. (5) Ia percaya bahwa ketegasan tersebut adalah kunci untuk menjaga produktivitas kerja agar tetap stabil di tengah krisis.<br>Penggunaan kata bercetak tebal yang salah pada paragraf di atas adalah...</p>",
      "options": [
        "Andal (kalimat 1)",
        "Standardisasi (kalimat 2)",
        "Acuh (kalimat 3)",
        "Bergeming (kalimat 4)",
        "Produktivitas (kalimat 5)"
      ],
      "answer": 2,
      "trick": "Menurut KBBI, acuh artinya peduli atau mengindahkan. Jika manajer itu tidak mendengar aspirasi karyawan, seharusnya ia disebut \"tak acuh\" (tidak peduli). Kalau dibilang \"sangat acuh\", artinya dia justru sangat peduli. Konteks kalimat (3) menunjukkan dia tidak peduli, jadi kata acuh di sana salah secara makna. Jawaban: C",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-109",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">(1) Sebagian besar perusahaan logistik di kota-kota besar mulai beralih menggunakan kendaraan listrik guna menekan biaya operasional bahan bakar yang terus meroket. (2) Selain alasan efisiensi biaya, penggunaan energi ramah lingkungan ini juga menjadi bagian dari komitmen perusahaan dalam menjaga kelestarian ekologi jangka panjang. (3) Adapun beberapa kendala teknis yang masih sering ditemukan oleh para pengemudi di lapangan meliputi: keterbatasan stasiun pengisian daya dan harga suku cadang yang masih relatif mahal. (4) Oleh karena itu, pemerintah terus berupaya mempercepat pembangunan infrastruktur pendukung agar target emisi nol bersih dapat tercapai tepat waktu.<br>Penggunaan tanda baca yang salah terdapat pada kalimat nomor...</p>",
      "options": [
        "(1)",
        "(2)",
        "(3)",
        "(4)",
        "Tidak ada yang salah"
      ],
      "answer": 2,
      "trick": "Menurut aturan EYD, tanda titik dua (:) tidak digunakan jika perincian tersebut berfungsi sebagai pelengkap yang mengakhiri sebuah frasa atau predikat yang belum lengkap. Kalimat (3) berbunyi: \"...kendala teknis yang ditemukan [...] meliputi: keterbatasan...\" Kata \"meliputi\" adalah kata kerja yang membutuhkan objek. Karena struktur kalimatnya belum lengkap (masih menggantung di kata meliputi), maka tidak boleh ada ta",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-119",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">(1) Pengelolaan arsip secara digital merupakan kebutuhan mendesak bagi instansi pemerintah di era transformasi teknologi saat ini. (2) Dengan sistem digital, penyimpanan dokumen tidak lagi memerlukan ruang fisik yang luas dan lemari arsip yang berderet di kantor. (3) Keamanan data pun menjadi lebih terjamin karena adanya sistem enkripsi serta pencadangan data yang dilakukan secara berkala. (4) Selain itu, proses pencarian dokumen lama dapat dilakukan hanya dalam hitungan detik melalui fitur pencarian otomatis yang terintegrasi. (5) Pemanfaatan teknologi kearsipan ini pada akhirnya akan menciptakan efisiensi kerja yang sangat signifikan di seluruh lini organisasi.<br>Kalimat utama pada paragraf di atas adalah...</p>",
      "options": [
        "Penyimpanan dokumen tidak lagi memerlukan ruang fisik yang luas dan lemari arsip yang berderet di kantor.",
        "Pemanfaatan teknologi kearsipan ini pada akhirnya akan menciptakan efisiensi kerja yang sangat signifikan.",
        "Pengelolaan arsip secara digital merupakan kebutuhan mendesak bagi instansi pemerintah di era transformasi teknologi.",
        "Proses pencarian dokumen lama dapat dilakukan hanya dalam hitungan detik melalui fitur pencarian otomatis.",
        "Keamanan data menjadi lebih terjamin karena adanya sistem enkripsi serta pencadangan data secara berkala."
      ],
      "answer": 2,
      "trick": "Paragraf ini kalimat utama terletak di awal (Kalimat 1). Opsi C (Kalimat 1) merupakan gagasan umum yang menjadi dasar seluruh pembahasan dalam paragraf tersebut, yaitu urgensi pengelolaan arsip digital. Jawaban: C",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-120",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">(1) Perusahaan harus memastikan seluruh prosedur legalitas telah terpenuhi sebelum meluncurkan produk baru ke pasar luas. (2) Tim riset menggunakan metodologi yang ketat guna mendapatkan data yang valid mengenai preferensi konsumen saat ini. (3) Keaslian dokumen yang autentik menjadi syarat mutlak dalam proses verifikasi administrasi di tingkat pusat. (4) Selain itu, setiap personil keamanan diwajibkan untuk mengikuti pelatihan tanggap darurat secara berkala setiap enam bulan. (5) Hal ini dilakukan untuk menghadapi kompleksitas tantangan operasional yang mungkin muncul di lapangan secara tiba-tiba.<br>Manakah kata bercetak tebal yang TIDAK BAKU pada paragraf tersebut ...</p>",
      "options": [
        "Legalitas (kalimat 1)",
        "Metodologi (kalimat 2)",
        "Autentik (kalimat 3)",
        "Personil (kalimat 4)",
        "Kompleksitas (kalimat 5)"
      ],
      "answer": 3,
      "trick": "Kata personil pada opsi D adalah kata yang tidak baku. Dalam bahasa Indonesia yang formal (KBBI), bentuk yang baku adalah personel (menggunakan huruf 'e'). Kata ini diserap dari bahasa Belanda personeel atau bahasa Inggris personnel. Jawaban: D",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-121",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">(1) Sektor pariwisata berkelanjutan terus dikembangkan pemerintah untuk meningkatkan kesejahteraan ekonomi masyarakat lokal di berbagai daerah. (2) Berbagai program pelatihan diberikan kepada para pemandu wisata agar mereka dapat memberikan layanan yang prima kepada wisatawan mancanegara. (3) Pengembangan destinasi wisata unggulan itu meliputi pembangunan infrastruktur, promosi di media sosial, dan memperbaiki fasilitas umum di sekitar lokasi. (4) Pemerintah daerah juga aktif melibatkan komunitas lokal dalam menjaga kelestarian lingkungan agar daya tarik wisata tetap terjaga secara alami. (5) Keberhasilan inisiatif ini sangat bergantung pada sinergi yang harmonis antara seluruh pemangku kepentingan yang terlibat di dalamnya.<br>Kalimat tidak efektif pada paragraf tersebut ditunjukkan oleh nomor...</p>",
      "options": [
        "(1)",
        "(2)",
        "(3)",
        "(4)",
        "(5)"
      ],
      "answer": 2,
      "trick": "Kalimat nomor (3) tidak efektif karena tidak adanya kesejajaran (paralelisme) dalam rincian kegiatannya yaitu pembangunan infrastruktur (Nomina), promosi di media sosial (Nomina), dan memperbaiki fasilitas umum (Verba). Dalam kalimat efektif, jika rincian pertama dan kedua menggunakan kata benda (nomina), maka rincian ketiga juga harus menggunakan kata benda agar setara/sejajar. Jawaban: C",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-122",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Manakah di antara kalimat-kalimat di bawah ini yang menggunakan tanda baca secara salah ...</p>",
      "options": [
        "Karena cuaca memburuk secara tiba-tiba, seluruh jadwal penerbangan terpaksa ditunda.",
        "Ayah sibuk menyelesaikan laporan keuangan; ibu sedang memasak hidangan makan malam.",
        "Artikel \"Dampak Pemanasan Global\" telah dimuat dalam majalah sains edisi bulan ini.",
        "Rapat evaluasi kinerja karyawan dibatalkan, karena sebagian besar anggota direksi tidak hadir.",
        "Direktur perusahaan itu, Bapak Budi Santoso, baru saja meresmikan pembukaan cabang baru."
      ],
      "answer": 3,
      "trick": "Opsi D terdapat kesalahan pada tanda koma sebelum kata karena. Tanda koma tidak boleh dipakai untuk memisahkan anak kalimat dari induk kalimat jika anak kalimat itu mengiringi atau berada di belakang induk kalimat. Perbaikannya menjadi \"Rapat evaluasi kinerja karyawan dibatalkan karena sebagian besar anggota direksi tidak hadir.\" Jawaban: D",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-176",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Anda adalah seorang panitia seleksi pegawai baru sebuah perusahaan. Anda menemukan bahwa berkas salah satu peserta belum sepenuhnya sesuai ketentuan. Namun, peserta tersebut memiliki potensi yang baik bagi perusahaan dengan kemampuan yang dimiliki. Sementara, proses seleksi sudah hampir selesai. Sikap yang paling mencerminkan nilai integritas dalam situasi tersebut adalah …</p>",
      "options": [
        "Memebrikan kesempatan perbaikan agar proses seleksi tetap berjalan dengan adil",
        "Mengedepankan kebijaksanaan dengan mempertimbangkan manfaatnya bagi perusahaan",
        "Melanjutkan proses seleksi seperti biasa serta mencatat kekurangannya sebagai bahan evaluasi",
        "Mengutamakan kelancaran kegiatan agar proses seleksi berjalan dengan lancar",
        "Menyampaikan temuan tersebut sesuai dengan prosedur meskipun akan menunda prosesnya"
      ],
      "answer": 4,
      "trick": "Pembahasan: Integritas dalam proses seleksi menuntut konsistensi terhadap aturan dan prosedur yang telah ditetapkan sebagai bentuk keadilan dan transparansi. Meskipun terdapat pertimbangan subjektif seperti potensi kandidat, kepatuhan terhadap ketentuan formal merupakan prinsip yang tidak boleh dikorbankan. Opsi E paling tepat karena menyampaikan temuan sesuai prosedur meskipun menunda proses merupakan tindakan integ",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-177",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Perhatikan kutipan resensi berikut!<br>Buku<br>Revolusi Makan<br>karangan Dr. Hiromi Shinya mengulas program 30 hari menyehatkan usus. Diawali dengan mengubah kebiasaan waktu dan menu makan, cukup minum air, konsumsi jus enzim mentah secara teratur, dan mengistirahatkan usus selama setengah hari. [ ... ] Melalui buku<br>Revolusi Makan<br>, Hiromi Shinya membuktikan bahwa kondisi perut yang sehat akan membuat suasana hati gembira, menghilangkan stres, dan memicu semangat kerja.<br>Kalimat yang tepat untuk melengkapi resensi rumpang tersebut adalah ….</p>",
      "options": [
        "Organ pencernaan berperan penting dalam mengendalikan kegiatan.",
        "Kesehatan seseorang terlihat pada proses pencernaan di dalam ususnya.",
        "Kebiasaan yang dianggap sepele ternyata penting bagi kerja usus manusia.",
        "Air, sayur-sayuran mentah, dan buah-buahan sangat bagus untuk pencernaan.",
        "Kita harus memperhatikan pemilihan jenis makanan yang tepat bagi pencernaan."
      ],
      "answer": 2,
      "trick": "Pembahasan: Resensi buku harus memiliki koherensi antarparagraf, dimana kalimat sebelumnya membahas tentang perubahan kebiasaan-kebiasaan kecil dalam pola makan, seperti mengubah waktu makan, minum air, dan konsumsi jus enzim. Kalimat rumpang tersebut berfungsi sebagai jembatan menuju simpulan yang menyatakan bahwa kesehatan usus berdampak pada suasana hati dan semangat kerja. Opsi C paling tepat karena mengaitkan pe",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-178",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Bacalah paragraf berikut dengan saksama!<br>Saat ini banyak kaum wanita ingin cantik. Sebagian dari mereka menggunakan kosmetik yang dengan cepat menjadikan mereka cantik meskipun mengandung bahan berbahaya. Kosmetik tersebut mudah didapat di pasar dengan harga murah. Mereka tidak menyadari bahwa penggunaan kosmetik jenis ini dalam jangka waktu lama akan menyebabkan iritasi kulit dan kanker kulit.<br>Tanggapan positif yang sesuai dengan isi paragraf tersebut adalah ....</p>",
      "options": [
        "Cantik itu wajib sehingga wanita harus membeli kosmetik yang berkualitas tinggi",
        "Sebaiknya pemerintah menarik peredaran kosmetik murah yang mengandung zat berbahaya",
        "Seharusnya kita memakai kosmetik yang mahal sesuai dengan pesan iklan yang terdapat di media",
        "Produk kosmetik mahal banyak ditemukan di pasar dan salon kecantikan wanita",
        "Wanita yang ingin cantik harus rajin membeli kosmetik dari produk lokal yang terpercaya"
      ],
      "answer": 1,
      "trick": "Pembahasan: Tanggapan positif adalah respons yang konstruktif, relevan, dan memberikan solusi terhadap masalah yang diangkat dalam paragraf. Paragraf tersebut menyoroti bahaya kosmetik murah yang mengandung zat berbahaya dan mudah diakses di pasar. Opsi B paling tepat karena menyarankan pemerintah untuk menarik peredaran kosmetik murah berbahaya, yang merupakan tindakan preventif dan perlindungan konsumen yang releva",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-179",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Bacalah paragraf berikut!<br>Hutan Indonesia merupakan rumah bagi keanekaragaman hayati dan memainkan peran penting dalam mitigasi perubahan iklim dan ketahanan air. Wilayah itu menjadi tempat tinggal bagi banyak kelompok masyarakat adat dan komunitas lokal. Sektor kehutanan telah dipenuhi eksploitasi yang berlebihan, konflik sosial, dan korupsi. Tata kelola hutan tengah dalam kondisi kritis pada berbagai level.<br>Kata “itu” pada kalimat kedua paragraf tersebut merujuk ….</p>",
      "options": [
        "Mitigasi iklim",
        "Perubahan iklim",
        "Ketahanan air",
        "Hutan Indonesia",
        "Keanekaragaman hayati"
      ],
      "answer": 3,
      "trick": "Pembahasan: Dalam sebuah paragraf, kata ganti \"itu\" merujuk pada kata benda yang telah disebutkan sebelumnya dan menjadi topik utama kalimat sebelumnya. Kalimat pertama membahas Hutan Indonesia secara keseluruhan dan peran-perannya, kemudian kalimat kedua menyebut \"Wilayah itu\" yang mengacu pada entitas yang sama. Opsi D paling tepat karena \"Hutan Indonesia\" merupakan subjek utama kalimat pertama yang kemudian diruju",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-180",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Bacalah paragraf berikut!<br>Rumah keluarga Pak Wongso terletak di daerah Ceper, Klaten. Seperti rumah-rumah di daerah Ceper pada umumnya, rumah Pak Wongso pun berhalaman luas dan sangat teduh. Bila kita masuk ke rumahnya, kita serasa memasuki ruang pamer kendaraan berat karena di ruang itu tampak mobil kuno, helikopter, dan kereta api. […] Pak Wongso memang pengrajin mainan anak-anak dari kayu bubut.<br>Kalimat yang tepat untuk melengkapi paragraf tersebut adalah ….</p>",
      "options": [
        "Namun, Anda tak perlu heran sebab semua jenis kendaraan itu hanyalah mainan anak yang terbuat dari kayu dan ukurannya hanya seperlima puluh dari barang aslinya.",
        "Semua itu dibeli Pak Wongso karena beliau seorang pengrajin kayu yang kaya.",
        "Namun, jenis-jenis kendaraan itu hanya mainan anak-anak milik anak Pak Wongso.",
        "Jangan heran, karena semua kendaraan itu hanya hasil karya pengrajin bubut yang sukses seperti Pak Wongso.",
        "Ruang pameran kendaraan berat itu milik Pak Wongso pemilik usaha mainan anak-anak yang terbuat dari kayu bubut."
      ],
      "answer": 0,
      "trick": "Pembahasan: Kalimat dalam paragraf harus memiliki koherensi dan alur yang logis. Sebelumnya, dijelaskan bahwa rumah Pak Wongso seperti ruang pamer kendaraan berat dengan adanya mobil kuno, helikopter, dan kereta api. Namun, pada akhir paragraf disebutkan bahwa Pak Wongso adalah pengrajin mainan anak-anak dari kayu bubut. Oleh karena itu, diperlukan kalimat transisi yang menjelaskan bahwa kendaraan-kendaraan tersebut ",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-255",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Bacalah paragraf berikut!<br><br>Perekonomian suatu negara sejatinya selalu mengalami perubahan di setiap tahunnya karena adanya kegiatan perekonomian yang berlangsung serta diupayakan semakin meningkat dari periode sebelumnya. Keberhasilan suatu negara dalam mengelola sumber daya yang dimiliki dilihat dari besar kecilnya pendapatan yang diperoleh yang digambarkan dari laju pertumbuhan ekonomi yang semakin meningkat setiap tahunnya. Semakin besar pendapat yang diperoleh juga akan menggambarkan kondisi kesejahteraan masyarakatnya. Tingkat pendapatan suatu negara juga akan menunjukkan bagaimana kondisi serta tingkat pertumbuhan ekonominya.<br><br>Simpulan paragraf di atas yaitu ....</p>",
      "options": [
        "Tingkat pendapatan suatu negara menjadi indikator penting untuk menilai keberhasilan pengelolaan sumber daya dan pertumbuhan ekonomi yang berdampak pada kesejahteraan masyarakat.",
        "Perubahan kegiatan perekonomian setiap tahun menunjukkan bahwa pertumbuhan ekonomi suatu negara selalu dipengaruhi oleh faktor internal dan eksternal.",
        "Keberhasilan pembangunan ekonomi suatu negara dapat diukur dari kestabilan kegiatan ekonomi yang berlangsung secara berkesinambungan.",
        "Pertumbuhan ekonomi yang meningkat setiap tahun mencerminkan adanya upaya pemerintah dalam mengelola kegiatan perekonomian nasional.",
        "Kesejahteraan masyarakat suatu negara ditentukan oleh berbagai aktivitas ekonomi yang berlangsung dalam jangka waktu tertentu."
      ],
      "answer": 0,
      "trick": "Menentukan simpulan paragraf memerlukan identifikasi gagasan utama yang dinyatakan secara eksplisit maupun implisit dalam bacaan. Paragraf tersebut membangun hubungan sebab-akibat antara pengelolaan sumber daya, pendapatan negara, pertumbuhan ekonomi, dan kesejahteraan masyarakat. Inti paragraf adalah bahwa tingkat pendapatan negara menjadi indikator penting yang mencerminkan keberhasilan pengelolaan sumber daya dan ",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-256",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Perhatikan paragraf berikut!<br><br>(1) Setiap upaya pemerintah untuk meningkatkan kesejahteraan masyarakat harus mendapat dukungan dari masyarakat Indonesia. (2) Semakin banyak masyarakat Indonesia yang menjadi wirausaha, semakin banyak pula lapangan pekerjaan yang tercipta sebagai bentuk pemberdayaan masyarakat. (3) Hal tersebut pada dasarnya merupakan suatu hal yang sangat penting dan perlu untuk dilakukan agar tujuan yang diinginkan dapat tercapai dengan baik dan maksimal. (4) Upaya tersebut tidak terlepas dari berbagai hambatan dan tantangan dalam mewujudkan kesejahteraan masyarakat. (5) Tantangan tersebut merupakan masalah mendasar yang dihadapi semua negara, baik negara miskin, negara maju, maupun Indonesia sebagai negara berkembang.<br><br>Kalimat tidak efektif dalam paragraf di atas terdapat pada butir ....</p>",
      "options": [
        "(1)",
        "(2)",
        "(3)",
        "(4)",
        "(5)"
      ],
      "answer": 2,
      "trick": "Kalimat efektif adalah kalimat yang hemat kata, jelas, dan mudah dipahami tanpa mengurangi makna yang ingin disampaikan. Kalimat (3) mengandung pemborosan kata atau pleonasme yang signifikan, seperti penggunaan 'suatu hal yang sangat penting dan perlu untuk dilakukan' dan 'baik dan maksimal'. Kata-kata tersebut dapat dipangkas tanpa mengubah makna. Kalimat (1), (2), (4), dan (5) telah memenuhi kriteria kalimat efekti",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-257",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Bacalah paragraf berikut!<br><br>(1) Tingkat pendidikan merupakan modal dasar seseorang untuk mendapatkan sebuah pekerjaan yang lebih layak atau untuk membuka usaha baru. (2) Untuk dapat menjadi seorang pengusaha tidak hanya dibutuhkan kebulatan tekad tetapi juga dibutuhkan pengetahuan mengenai kewirausahaan dan strategi yang baik untuk keberlangsungan usahanya. (3) Untuk masa globalisasi ini tingkat pendidikan sangat berpengaruh guna meningkatkan kesejahteraan. (4) Tingkat pendidikan ini tidak hanya berasal dari pendidikan formal, tetapi juga adalah pendidikan informal. (5) Jika pendidikan formal dikatakan sebagai modal dasar, maka pendidikan informal merupakan pendukung atau penunjang dari modal dasar pendidikan formal tersebut.<br><br>Kalimat utama pada paragraf di atas terdapat pada butir ....</p>",
      "options": [
        "(1)",
        "(2)",
        "(3)",
        "(4)",
        "(5)"
      ],
      "answer": 0,
      "trick": "Kalimat utama dalam sebuah paragraf adalah kalimat yang mengandung gagasan pokok yang kemudian dijelaskan oleh kalimat-kalimat lain. Paragraf tersebut mengawali dengan pernyataan bahwa tingkat pendidikan merupakan modal dasar untuk mendapatkan pekerjaan atau membuka usaha. Kalimat (2) menjelaskan tentang syarat menjadi pengusaha, kalimat (3) tentang pengaruh pendidikan di era globalisasi, serta kalimat (4) dan (5) me",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-258",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Perhatikan paragraf berikut!<br><br>Pelaksanaan penelitian diawali dengan tahap wawancara kepada para responden guna memperoleh data yang akurat dan dapat dipertanggungjawabkan. Dalam proses tersebut, setiap potensi risiko diidentifikasi dan dikelola secara sistematis sesuai prosedur yang berlaku. Lokasi kegiatan ditetapkan secara jelas agar seluruh rangkaian aktivitas berlangsung dalam lingkungan yang kondusif dan terkendali. Selain itu, para pihak terkait diberi kesempatan untuk memberikan masukan dan klarifikasi demi mendukung kelancaran serta validitas hasil penelitian.<br><br>Simpulan yang paling tepat berdasarkan paragraf di atas adalah ....</p>",
      "options": [
        "Penelitian yang baik harus dilaksanakan melalui tahapan terstruktur, pengelolaan risiko, penetapan kondisi yang mendukung, serta keterbukaan terhadap evaluasi guna menjamin validitas hasil",
        "Keberhasilan penelitian terutama ditentukan oleh akurasi data hasil wawancara karena data responden menjadi unsur utama dalam penelitian",
        "Penelitian yang efektif lebih berfokus pada pengendalian lokasi dan risiko dibandingkan keterlibatan pihak lain dalam prosesnya",
        "Validitas penelitian bergantung pada prosedur teknis lapangan karena proses operasional lebih menentukan daripada tahap persiapan awal",
        "Penelitian yang sistematis menempatkan wawancara sebagai faktor dominan, sedangkan aspek lain berfungsi sebagai pendukung administratif"
      ],
      "answer": 0,
      "trick": "Simpulan yang baik harus merangkum seluruh poin penting yang terdapat dalam paragraf tanpa menambahkan informasi baru. Paragraf tersebut menyebutkan beberapa elemen penting dalam penelitian: tahapan terstruktur (wawancara), pengelolaan risiko, penetapan lokasi kondusif, dan keterbukaan terhadap masukan untuk menjamin validitas. Pilihan A merangkum semua elemen tersebut dengan tepat. Pilihan B, C, D, dan E hanya menyo",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-259",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Pada era globalisasi, penggunaan bahasa asing dalam berbagai bidang seperti pendidikan, bisnis, dan teknologi semakin meningkat. Di sisi lain, Bahasa Indonesia sebagai bahasa persatuan harus tetap dilestarikan agar tidak kehilangan jati diri bangsa. Dalam konteks tersebut, bagaimanakah penggunaan Bahasa Indonesia dalam kehidupan sehari-hari dapat memperkuat sikap nasionalisme dalam kehidupan berbangsa dan bernegara ....</p>",
      "options": [
        "Menggunakan Bahasa Indonesia hanya dalam kegiatan resmi pemerintahan dan pendidikan formal",
        "Mengutamakan penggunaan Bahasa Indonesia yang baik dan benar dalam komunikasi sehari-hari tanpa menolak keberadaan bahasa asing",
        "Mengurangi penggunaan Bahasa Indonesia agar masyarakat lebih siap bersaing secara global",
        "Menggantikan Bahasa Indonesia dengan bahasa asing dalam bidang ilmu pengetahuan dan teknologi",
        "Menggunakan bahasa daerah secara dominan agar identitas lokal lebih menonjol dibanding identitas nasional"
      ],
      "answer": 1,
      "trick": "Prinsip kebahasaan nasional yang dianut adalah 'Utamakan Bahasa Indonesia, Lestarikan Bahasa Daerah, dan Kuasai Bahasa Asing'. Sikap nasionalisme di era globalisasi bukan berarti menolak bahasa asing, melainkan mengutamakan penggunaan Bahasa Indonesia yang baik dan benar dalam komunikasi sehari-hari. Pilihan B mencerminkan sikap nasionalisme yang adaptif dan seimbang. Pilihan A terlalu membatasi penggunaan Bahasa Ind",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-291",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Bacalah paragraf berikut!<br><br>Penanaman tumbuhan yang dilakukan pada lahan kosong akan bermanfaat dalam mengurangi terjadinya pemanasan global. Karbondioksida yang dihasilkan oleh makhluk hidup dan kegiatan-kegiatan industri akan diserap oleh tumbuhan dan menghasilkan oksigen. Oksigen tersebutlah yang memiliki fungsi penting bagi keberlangsungan makhluk hidup, terutama bagi manusia untuk bernafas. Oleh karena itu, dalam menjaga kesehatan lingkungan, maka diperlukan kerja sama seluruh warga agar tercipta keseimbangan ekologis yang dinamis antara manusia dan lingkungan. Demikian dapat mewujudkan kehidupan yang sehat, sejahtera, dan bahagia.<br><br>Ide pokok paragraf di atas adalah ....</p>",
      "options": [
        "Pentingnya kesadaran masyarakat dalam memanfaatkan lingkungan secara bijak demi keberlangsungan hidup bersama",
        "Peran tumbuhan dalam menjaga kualitas udara dan mendukung keseimbangan hubungan manusia dengan lingkungan",
        "Perlunya keterlibatan seluruh warga dalam menciptakan kehidupan yang sehat, nyaman, dan sejahtera",
        "Hubungan antara pembangunan industri dan tantangan menjaga kesehatan lingkungan di masa depan",
        "Upaya manusia memenuhi kebutuhan hidup melalui pemanfaatan lahan kosong secara produktif"
      ],
      "answer": 1,
      "trick": "Ide pokok adalah gagasan utama yang mendasari seluruh paragraf. Paragraf tersebut berfokus pada peran tumbuhan dalam menyerap CO2, menghasilkan oksigen, dan menjaga keseimbangan ekologis antara manusia dan lingkungan. Jawaban yang paling tepat adalah pilihan B karena peran tumbuhan dalam menjaga kualitas udara dan mendukung keseimbangan hubungan manusia dengan lingkungan merupakan inti dari paragraf. Opsi A dan C mer",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-292",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Cermati paragraf berikut!<br><br>Ada tiga hal yang harus dilakukan orang tua dalam menjaga tumbuh kembang anak-anak. Pertama, orang tua harus menjadi pusat komunikasi dengan anak yang lebih mendalam. Saat ini banyak orang tua yang tidak mau mendengar curhat anak sehingga anak lebih memilih untuk curhat kepada orang lain yang terkadang kurang tepat. Kedua, orang tua harus menunjukkan kepedulian lebih tinggi dan tidak mengandalkan pihak ketiga seperti sekolah dan pengasuh. Ketiga, orang tua harus mengetahui psikologi anak. Orang tua jangan memaksakan mendidik dengan teknik yang digunakan 10 atau 20 tahun yang lalu.<br><br>Simpulan teks tersebut adalah ....</p>",
      "options": [
        "Komunikasi antara anak dan orang tua sangat penting dalam menjaga tumbuh kembang anak",
        "Kepedulian orang tua harus ditunjukkan pada anak agar mereka mengerti adanya kasih sayang dari orang tua",
        "Psikologi anak harus dipahami orang tua untuk lebih memahami psikologi dan dunia anak",
        "Orang tua harus mendidik anak dengan teknik yang tepat agar mereka dapat berkembang dengan baik",
        "Penggunaan teknik mendidik masa kini sangat diperlukan karena paling sesuai dengan kondisi anak"
      ],
      "answer": 3,
      "trick": "Simpulan adalah pernyataan yang merangkum seluruh isi paragraf. Paragraf tersebut menyebutkan tiga hal: komunikasi, kepedulian, dan pemahaman psikologi anak, yang semuanya bermuara pada pentingnya orang tua mendidik anak dengan teknik dan pendekatan yang tepat. Jawaban yang paling tepat adalah pilihan D karena merangkum ketiga poin tersebut secara holistik. Opsi A, B, dan C hanya mewakili satu aspek saja. Opsi E terl",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-293",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Cermati paragraf berikut!<br><br>1) Populasi curik bali atau burung jalak bali, mulai mengalami peningkatan. 2) Tahun ini ada sekitar 236 ekor burung curik bali yang terbang bebas di alam. 3) Sementara itu, di penangkaran Taman Nasional Bali Barat (TNBB) jumlahnya sudah mencapai 390 ekor. 4) Kepala Balai TNBB, Agus Ngurah Krisna Kepakisan, mengatakan populasi curik bali sempat menurun karena faktor pencurian di alam yang cukup tinggi. 5) Untuk mengantisipasi terjadinya kepunahan, Balai TNBB melakukan upaya pengembangbiakan curik bali. 6) Setiap tahun penangkaran TNBB mampu menetaskan sebanyak 60 ekor curik bali. 7) Balai TNBB mempunyai strategi khusus untuk melepaskan curik bali di alam.<br><br>Kalimat yang berisi fakta ditunjukkan pada kalimat nomor ....</p>",
      "options": [
        "1), 3), dan 5)",
        "2), 3), dan 6)",
        "3), 4), dan 7)",
        "4), 5), dan 6)",
        "5), 6), dan 7)"
      ],
      "answer": 1,
      "trick": "Fakta adalah pernyataan yang mengandung data objektif dan dapat diverifikasi kebenarannya. Kalimat 2), 3), dan 6) memuat data angka spesifik (236 ekor, 390 ekor, 60 ekor) yang merupakan fakta. Jawaban yang paling tepat adalah pilihan B. Kalimat 1), 4), 5), dan 7) mengandung unsur opini, interpretasi, atau pernyataan umum yang belum tentu terukur secara objektif. Jawaban: B",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-294",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Perhatikan kalimat-kalimat berikut!<br><br>1) Lakukan pengecekan kondisi tanaman secara rutin, seperti kondisi debit air, level larutan nutrisi, sirkulasi udara dan cahaya.<br>2) Mulailah dengan menyemai benih pada media tanam seperti rockwool atau spons.<br>3) Ukur pH larutan nutrisi menggunakan pH meter agar tanaman dapat tumbuh optimal.<br>4) Setelah bibit memiliki 2-3 daun sejati, pindahkan ke sistem hidroponik.<br>5) Siapkan alat, bahan, dan instalasi sistem hidroponik yang akan dipilih.<br>6) Panen sesuai dengan kematangan tanaman dan lakukan dengan hati-hati untuk menghindari kerusakan tanaman lain.<br>7) Siapkan larutan nutrisi dengan jenis tanaman yang Anda tanam.<br><br>Susunan paragraf padu berdasarkan kalimat-kalimat acak tersebut adalah ....</p>",
      "options": [
        "(5), (2), (3), (7), (1), (4), (6)",
        "(5), (2), (7), (3), (4), (1), (6)",
        "(5), (2), (7), (3), (1), (4), (6)",
        "(2), (7), (3), (5), (4), (1), (6)",
        "(2), (5), (7), (3), (4), (1), (6)"
      ],
      "answer": 1,
      "trick": "Urutan yang logis dalam prosedur menanam hidroponik dimulai dari persiapan alat dan bahan (5), menyemai benih (2), menyiapkan larutan nutrisi (7), mengukur pH (3), memindahkan bibit (4), melakukan pengecekan rutin (1), dan diakhiri dengan panen (6). Jawaban yang paling tepat adalah pilihan B. Opsi A dan C memiliki urutan yang tidak logis karena pengecekan rutin (1) seharusnya dilakukan setelah pemindahan bibit, bukan",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-302",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Bacalah teks di bawah ini!<br><br>Gajah Asia adalah hewan darat terbesar di Asia. Ada tiga subspesies gajah Asia yang dikenal yaitu gajah Sri Lanka yang terdapat di negara Sri Lanka, gajah India yang terdapat di India, Nepal, Bangladesh, Bhutan, Myanmar, Thailand, Semenanjung Malaya, Vietnam, Kamboja, Laos, Cina, dan gajah Sumatera terdapat di Sumatera dan Kalimantan.<br><br>Herbivora raksasa ini sangat cerdas dan memiliki otak yang lebih besar dibandingkan dengan mamalia darat lain. Telinga yang cukup besar membantu gajah mendengar dengan baik dan membantu mengurangi panas tubuh seperti darah panas dingin ketika mengalir di bawah permukaan telinga. Belalainya digunakan untuk mendapatkan makanan dan air, dan memiliki tambahan dapat memegang di ujungnya yang digunakan seperti jari.<br><br>Informasi yang terdapat pada teks adalah ….</p>",
      "options": [
        "Ada lebih dari tiga subspesies gajah Asia yang dikenal",
        "Gajah Asia dianggap sebagai spesies yang terancam punah dan masih tersisa di alam liar",
        "Gajah Asia memiliki telinga yang cukup besar untuk mendengar dengan baik",
        "Gajah Asia adalah hewan darat terbesar di dunia",
        "Gajah Asia telah dijinakkan selama ratusan tahun"
      ],
      "answer": 2,
      "trick": "Opsi C sesuai secara eksplisit dengan kalimat pada paragraf kedua: 'Telinga yang cukup besar membantu gajah mendengar dengan baik...'.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-303",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Cermati paragraf berikut!<br><br>Tidur merupakan salah satu cara menjaga tubuh agar tetap sehat. Orang yang tidur delapan jam per malam, bisa dipastikan lebih sehat dibandingkan orang yang sering bangun sepanjang malam. Tidur yang baik memulihkan sistem imun. Ketika tidur pulas di malam hari, kadar melatonin meningkat dan memperbaiki imunitas.<br><br>Simpulan paragraf tersebut yang tepat adalah ….</p>",
      "options": [
        "Tidur dengan waktu cukup dan berkualitas dapat meningkatkan imunitas tubuh",
        "Tidur yang cukup dapat meningkatkan imunitas diri",
        "Tidur yang cukup adalah tidur sepanjang malam hingga siang",
        "Tidur yang cukup sebaiknya kurang dari delapan jam sehari",
        "Tidur yang cukup adalah tidur yang tidak bangun-bangun sepanjang malam"
      ],
      "answer": 0,
      "trick": "Gagasan utama paragraf menekankan bahwa tidur dengan waktu cukup (sekitar 8 jam) dan berkualitas memulihkan serta meningkatkan imunitas tubuh.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-eyd-304",
      "subtest": "TWK",
      "hint": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue1": "Baca kalimat pertanyaan paling bawah dulu, lalu cek struktur S-P-O-K, kata baku EYD V, atau kalimat payung utama.",
      "clue2": "Coret opsi yang hanya merujuk pada kalimat penjelas spesifik atau masih mengandung pleonasme / tanda baca keliru.",
      "stemHtml": "<p class=\"font-medium\">Cermati paragraf berikut ini!<br><br>Masalah sarapan di Indonesia masih cukup signifikan, dengan tujuh dari sepuluh anak tidak sarapan pagi sebelum memulai aktivitas mereka. Fakta tersebut menunjukkan bahwa masih banyak masyarakat Indonesia yang belum terbiasa sarapan. Padahal berbagai penelitian mengungkapkan bahwa sarapan memiliki manfaat besar untuk kesehatan, pendidikan, dan kesejahteraan anak. Sarapan sehat dengan gizi seimbang menjadi sumber utama gizi bagi anak usia sekolah agar tetap fit selama berkegiatan di luar.<br><br>Ide pokok dari paragraf di atas adalah ….</p>",
      "options": [
        "Kebiasaan sarapan di Indonesia masih belum diterapkan secara optimal oleh anak-anak usia sekolah",
        "Sarapan sehat dengan gizi seimbang berperan dalam menjaga kondisi tubuh anak selama beraktivitas",
        "Banyak penelitian menunjukkan bahwa sarapan memiliki manfaat bagi kesehatan dan perkembangan anak",
        "Rendahnya kebiasaan sarapan pada anak menunjukkan perlunya perhatian terhadap pentingnya sarapan",
        "Sarapan menjadi salah satu faktor yang berkontribusi terhadap kesehatan dan kesejahteraan anak"
      ],
      "answer": 3,
      "trick": "Ide pokok paragraf berpusat pada fakta belum optimalnya kebiasaan sarapan pagi di kalangan anak usia sekolah di Indonesia.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    }
  ],
  "twk-konsensus": [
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
    },
    {
      "id": "mit26-twk-konsensus-2",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Bacalah wacana berikut dengan saksama!<br><br>Penyandang disabilitas mendapatkan perhatian khusus agar mereka dapat menjalani hidup selayaknya manusia pada umunya. Salah satu penyandang disbailitas adalah tunanetra. Untuk menunjang pengetahuan dan kemampuan membaca, secara khusus disediakan buku pelajaran yang dialihkan dalam huruf Braille yang dapat diakses oleh para penyandang tunanetra. Namun ketersediaan jumlahnya masih sangat minim. Adapun ketersediaan buku-buku bacaan dalam huruf braille di pasaran masih berkisar ribuan judul. Tantangan menerjemahkan buku pelajaran dengan huruf Braille terdapat pada simbol-simbol khusus seperti pada pelajaran matematika, fisika, dan kimia.<br><br>Makna yang terkandung dalam wacana di atas adalah ....</p>",
      "options": [
        "Setiap orang berhak mendapatkan pendidikan",
        "Setiap orang berhak mendapatkan informasi dan pengetahuan",
        "Pemerintah harus lebih memperhatikan kebutuhan para penyandang tunanetra",
        "Penyandang tunanetra sudah bisa mengakses buku pelajaran dalam huruf Braille",
        "Menerjemahkan simbol-simbol fisika dalam huruf Braille memerlukan waktu lama"
      ],
      "answer": 1,
      "trick": "Wacana tersebut menekankan pada pemenuhan kebutuhan pengetahuan, informasi, dan kemampuan membaca bagi penyandang disabilitas (tunanetra) melalui penyediaan buku huruf Braille, yang mencerminkan hak setiap orang untuk mendapatkan informasi dan pengetahuan.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-3",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Perhatikan kalimat di bawah ini!<br>Tembak-menembak antara pasukan pemberontak dan aparat keamanan terjadi pada waktu dini hari.<br><br>Makna perulangan pada kalimat di atas sama dengan makna perulangan pada kalimat ....<br>A. Gadis itu melambai-lambaikan tanganya ke arahku.<br>B. Para siswa menari-nari keriangan setelah mengetahui dirinya lulus ujian.<br>C. Kedua remaja itu hanya dapat berpandang-pandangan tanpa berkata-kata.<br>D. Tampaknya, anak itu memata-matai kami sejak tadi.<br>E. Kedua remaja yang baru bertemu itu berlari-larian di pantai.</p>",
      "options": [
        "Gadis itu melambai-lambaikan tanganya ke arahku.",
        "Para siswa menari-nari keriangan setelah mengetahui dirinya lulus ujian.",
        "Kedua remaja itu hanya dapat berpandang-pandangan tanpa berkata-kata.",
        "Tampaknya, anak itu memata-matai kami sejak tadi.",
        "Kedua remaja yang baru bertemu itu berlari-larian di pantai."
      ],
      "answer": 2,
      "trick": "Kata ulang 'tembak-menembak' menyatakan makna saling atau tindakan yang berbalasan (resiprok). Makna yang sama terdapat pada kata 'berpandang-pandangan' yang berarti saling memandang.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-5",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Konsulat Jenderal Amerika Serikat mewadahi dalam menggelar pelatihan untuk ratusan penyidik Polda Jatim dan petugas imigrasi. Pelatihan ini berfokus pada pemerangan perdagangan manusia dan eksploitasi anak, analisis dokumen, deteksi palsu hingga fitur keamanan paspor dan visa. Kegiatan ini dilakukan untuk memperingati hari anti perdagangan manusia di seluruh dunia, serta untuk melawan perdagangan manusia dan eksploitasi anak. Kegiatan pelatihan tersebut menunjukkan manifestasi butir-butir Pancasila yang paling tepat yaitu ....<br>A. Persatuan Indonesia yang didasari ketuhanan dan kemanusiaan<br>B. Permusyawaratan yang didasari ketuhanan, kemanusiaan, dan persatuan<br>C. Ketuhanan yang mendasari kemanusiaan yang adil dan beradab<br>D. Kemanusiaan yang mendasari persatuan, musyawarah mufakat, dan keadilan sosial<br>E. Keadilan sosial bagi seluruh rakyat indonesia</p>",
      "options": [
        "Persatuan Indonesia yang didasari ketuhanan dan kemanusiaan",
        "Permusyawaratan yang didasari ketuhanan, kemanusiaan, dan persatuan",
        "Ketuhanan yang mendasari kemanusiaan yang adil dan beradab",
        "Kemanusiaan yang mendasari persatuan, musyawarah mufakat, dan keadilan sosial",
        "Keadilan sosial bagi seluruh rakyat indonesia"
      ],
      "answer": 3,
      "trick": "Pelatihan untuk memerangi perdagangan manusia dan eksploitasi anak merupakan perwujudan nilai kemanusiaan yang adil dan beradab (Sila ke-2) yang mendasari dan menjiwai sila-sila berikutnya, termasuk persatuan, kerakyatan/musyawarah, dan keadilan sosial demi melindungi harkat martabat manusia.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-6",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Pada masa kejayaan Kerajaan Sriwijaya, kerajaan ini berhasil menjalin hubungan dagang dengan kerajaan lain seperti Kerajaan Champa. Hal ini berarti kerajaan Sriwijaya telah mengenal dan melestarikan nilai internasionalisme. Menurut Soekarno, internasionalisme adalah nilai yang melandasi salah satu sila dalam Pancasila yakni sila ....<br>A. Ketuhanan Yang Maha Esa<br>B. Kerakyatan yang dipimpin oleh hikmah kebijaksanaan dalam permusyawaratan dan perwakilan<br>C. Kemanusiaan yang adil dan beradab<br>D. Keadilan sosial bagi seluruh rakyat Indonesia<br>E. Persatuan Indonesia</p>",
      "options": [
        "Ketuhanan Yang Maha Esa",
        "Kerakyatan yang dipimpin oleh hikmah kebijaksanaan dalam permusyawaratan dan perwakilan",
        "Kemanusiaan yang adil dan beradab",
        "Keadilan sosial bagi seluruh rakyat Indonesia",
        "Persatuan Indonesia"
      ],
      "answer": 2,
      "trick": "Menurut Soekarno dalam pidato 1 Juni 1945, prinsip Internasionalisme atau Peri-Kemanusiaan melandasi Sila Kedua Pancasila, yaitu Kemanusiaan yang adil dan beradab, yang menyatakan bahwa bangsa Indonesia merupakan bagian dari seluruh umat manusia di dunia.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-7",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Menanamkan dan mencontohkan perbuatan-perbuatan kecil yang sesuai dengan semangat nasionalisme dan patriotisme sejak dini kepada peserta didik sebagai seorang guru yang setiap harinya berinteraksi dengan murid di sekolah sehingga mereka memaknai semboyan negara yang sudah dicetuskan oleh para pendiri bangsa, merupakan bentuk implementasi Pancasila sila ....<br>A. Ketuhanan Yang Maha Esa<br>B. Kemanusiaan yang adil dan beradab<br>C. Persatuan Indonesia<br>D. Kerakyatan yang dipimpin oleh hikmah kebijaksanaan dalam permusyawaratan dan perwakilan<br>E. Keadilan sosial bagi seluruh rakyat Indonesia</p>",
      "options": [
        "Ketuhanan Yang Maha Esa",
        "Kemanusiaan yang adil dan beradab",
        "Persatuan Indonesia",
        "Kerakyatan yang dipimpin oleh hikmah kebijaksanaan dalam permusyawaratan dan perwakilan",
        "Keadilan sosial bagi seluruh rakyat Indonesia"
      ],
      "answer": 2,
      "trick": "Menanamkan semangat nasionalisme, patriotisme, dan pemahaman akan semboyan negara Bhinneka Tunggal Ika kepada peserta didik merupakan wujud nyata pengamalan Sila ke-3 Pancasila, yaitu Persatuan Indonesia.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-8",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Kebhinnekaan merupakan realitas bangsa yang tidak dapat dipungkiri keberadaannya untuk mendorong terciptanya perdamaian dalam kehidupan bangsa dan negara. Kebhinekaan harus dimaknai masyarakat melalui pemahaman multikulturalisme dengan landasan kekuatan spiritualitas. Perbedaan etnis, religi, dan ideologi menjadi bagian tidak terpisahkan dari sejarah bangsa Indonesia dengan Bhinneka Tunggal Ika. Oleh karena itu, dalam penetapan peraturan perundang-undangan, tidak boleh ada materi yang mendiskriminasi kelompok masyarakat tertentu karena ....<br>A. Menjadi tanggung jawab presiden<br>B. Dapat memberikan peluang untuk terjadinya perpecahan<br>C. Bhinneka Tunggal Ika sebagai lambang negara kita<br>D. Menciptakan masyarakat tanpa kelas-kelas sosial<br>E. Masyarakat multikulturalisme tidak ada perbedaan</p>",
      "options": [
        "Menjadi tanggung jawab presiden",
        "Dapat memberikan peluang untuk terjadinya perpecahan",
        "Bhinneka Tunggal Ika sebagai lambang negara kita",
        "Menciptakan masyarakat tanpa kelas-kelas sosial",
        "Masyarakat multikulturalisme tidak ada perbedaan"
      ],
      "answer": 1,
      "trick": "Materi hukum atau perundang-undangan tidak boleh diskriminatif terhadap kelompok tertentu karena perlakuan diskriminatif dalam masyarakat majemuk dapat memicu kecemburuan sosial, konflik, dan memberikan peluang terjadinya perpecahan bangsa.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-9",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Dengan adanya globalisasi, maka dunia terasa lebih kecil jika dibandingkan dengan keadaan yang sebenarnya. Dahulu sejauh mata memandang, dunia dibatasi oleh batasan-batasan yang membatasi wilayah antar negara yang mendiaminya, akan tetapi sekarang hal tersebut sudah tidak berlaku lagi. Bahkan di zaman sekarang ini kita sudah dapat merasakan apa itu globalisasi, di mana perkembangan teknologi informasi yang semakin meningkat menjadi media utama bagi proses globalisasi tersebut. Sebagai dampak positif adanya globalisasi dengan perkembangan ekonomi di Indonesia, ditandai dengan ....<br>A. Semakin berkurangnya impor teknologi dari luar<br>B. Semakin mudahnya arus produksi dan distribusi barang<br>C. Adanya pembatasan untuk melebarkan usaha<br>D. Biaya ekspor barang menjadi tidak murah<br>E. Biaya impor barang melonjak tinggi</p>",
      "options": [
        "Semakin berkurangnya impor teknologi dari luar",
        "Semakin mudahnya arus produksi dan distribusi barang",
        "Adanya pembatasan untuk melebarkan usaha",
        "Biaya ekspor barang menjadi tidak murah",
        "Biaya impor barang melonjak tinggi"
      ],
      "answer": 1,
      "trick": "Dampak positif globalisasi ekonomi ditandai dengan semakin terbukanya pasar internasional, sehingga arus produksi, investasi, serta distribusi barang dan jasa antarnegara menjadi semakin mudah, cepat, dan efisien.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-10",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Indonesia memiliki hubungan bilateral dengan negara Inggris dalam bidang pendidikan dan ekonomi. Dalam bidang pedidikan yaitu pertukaran pelajar. Sedangkan dalam bidang ekonomi yaitu ekspor impor. Kerjasama antara Indonesia dengan Inggris merupakan contoh penerapan Pancasila sila ....<br>A. Pertama<br>B. Kedua<br>C. Ketiga<br>D. Keempat<br>E. Kelima</p>",
      "options": [
        "Pertama",
        "Kedua",
        "Ketiga",
        "Keempat",
        "Kelima"
      ],
      "answer": 1,
      "trick": "Kerja sama antarbangsa dan hubungan bilateral yang setara dilandasi oleh nilai kemanusiaan, perdamaian dunia, dan saling menghormati sesama manusia dan bangsa, yang mencerminkan pengamalan Sila ke-2 (Kemanusiaan yang adil dan beradab).",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-11",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Indonesia merupakan negara kepulauan karena memiliki banyak pulau dalam wilayah negaranya. Hal itu membuat Indonesia terkenal sebagai negara kepulauan nusantara sebab dengan memiliki banyak pulau sehingga menciptakan banyak budaya daerah. Perwujudan Kepulauan Nusantara sebagai satu kesatuan politik antara lain memiliki makna bahwa ....<br>A. Kekuatan ekonomi yang mampu bersaing dalam pasar internasional<br>B. Seluruh kekayaan nusantara menjadi modal dan milik bersama bangsa Indonesia<br>C. Masyarakat Indonesia adalah satu perikehidupan bangsa<br>D. Serangan terhadap satu daerah merupakan ancaman bagi daerah lainnya<br>E. Budaya Indonesia adalah satu dengan corak ragam budaya yang kaya</p>",
      "options": [
        "Kekuatan ekonomi yang mampu bersaing dalam pasar internasional",
        "Seluruh kekayaan nusantara menjadi modal dan milik bersama bangsa Indonesia",
        "Masyarakat Indonesia adalah satu perikehidupan bangsa",
        "Serangan terhadap satu daerah merupakan ancaman bagi daerah lainnya",
        "Budaya Indonesia adalah satu dengan corak ragam budaya yang kaya"
      ],
      "answer": 2,
      "trick": "Dalam konteks Wawasan Nusantara, makna wilayah nusantara sebagai satu kesatuan politik mencakup bahwa masyarakat Indonesia adalah satu perikehidupan bangsa yang serasi dengan tingkat kemajuan masyarakat yang sama dan merata.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-12",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Dasar negara Indonesia adalah Pancasila, sementara Undang-Undang Dasar 1945 merupakan konstitusi tertinggi yang berlaku di Indonesia. Sejatinya ada hubungan maupun kaitan antara dasar negara dengan konstitusi. Salah satunya ditunjukkan pada pernyataan ....<br>A. Dasar negara adalah pedoman penyelenggaraan pemerintahan yang dijabarkan lebih lanjut dalam konstitusi<br>B. Nilai-nilai yang ada dalam konstitusi lebih lanjut dioperasionalkan dalam dasar negara<br>C. Konstitusi adalah bagian dari dasar negara<br>D. Dasar negara tidak bisa dirubah sedangkan konstitusi boleh dirubah<br>E. Dasar negara berisi prinsip-prinsip hidup bernegara yang dijabarkan melalui konstitusi ke dalam berbagai aturan hukum</p>",
      "options": [
        "Dasar negara adalah pedoman penyelenggaraan pemerintahan yang dijabarkan lebih lanjut dalam konstitusi",
        "Nilai-nilai yang ada dalam konstitusi lebih lanjut dioperasionalkan dalam dasar negara",
        "Konstitusi adalah bagian dari dasar negara",
        "Dasar negara tidak bisa dirubah sedangkan konstitusi boleh dirubah",
        "Dasar negara berisi prinsip-prinsip hidup bernegara yang dijabarkan melalui konstitusi ke dalam berbagai aturan hukum"
      ],
      "answer": 4,
      "trick": "Hubungan yang tepat antara dasar negara dan konstitusi adalah dasar negara memuat cita-cita dan prinsip-prinsip dasar filosofis bernegara, sedangkan konstitusi menjabarkan prinsip dasar tersebut ke dalam pasal-pasal dan aturan hukum konstitusional tertulis.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-13",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Pancasila menjadi sumber nilai dalam kehidupan bermasyarakat dan bernegara bagi bangsa Indonesia. Pancasila menjadi dasar moral atau tolok ukur dalam bersikap. Sehingga perlu diaplikasikan dalam kehidupan sehari-hari oleh seluruh warga negara. Berikut bentuk manifestasi perilaku yang mencerminkan sila keempat Pancasila yang paling tepat adalah ....<br>A. Demonstrasi buruh setiap tanggal 1 Mei yang berlangsung aman dan terkendali<br>B. Melakukan voting permanen dalam menentukan hasil Pemilihan Kepala Desa<br>C. Menengok kerabat saudara yang sedang dirawat di klinik terdekat<br>D. Memberikan bantuan ke daerah yang sulit air bersih<br>E. Memberikan hadiah kepada karyawan berprestasi</p>",
      "options": [
        "Demonstrasi buruh setiap tanggal 1 Mei yang berlangsung aman dan terkendali",
        "Melakukan voting permanen dalam menentukan health Pemilihan Kepala Desa",
        "Menengok kerabat saudara yang sedang dirawat di klinik terdekat",
        "Memberikan bantuan ke daerah yang sulit air bersih",
        "Memberikan hadiah kepada karyawan berprestasi"
      ],
      "answer": 0,
      "trick": "Manifestasi sila keempat berhubungan dengan penyampaian pendapat secara demokratis dan musyawarah. Demonstrasi buruh yang berlangsung secara tertib, aman, dan terkendali merupakan perwujudan kebebasan berpendapat yang bertanggung jawab sesuai nilai demokrasi Pancasila.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-14",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Nilai-nilai yang dijunjung tinggi oleh bangsa Indonesia dapat mengakomodasi dinamika masyarakat dan menjadi landasan perjuangan bangsa Indonesia terkandung dalam Pembukaan UUD NKRI Tahun 1945. Pembukaan UUD sebagai konstitusi tertinggi tersebut bersifat tetap dan tidak dapat diubah karena ....<br>A. Bentuk penghormatan terhadap perjuangan para pahlawan<br>B. Ditetapkan golongan tua pimpinan Soekarno<br>C. Ditetapkan oleh MPR selaku lembaga tertinggi negara<br>D. Merupakan kaidah yang fundamental bagi terbentuknya negara Indonesia<br>E. Dibentuk oleh PPKI secara gigih dengan melewati berbagai tantangan dan tekanan pemerintahan Jepang</p>",
      "options": [
        "Bentuk penghormatan terhadap perjuangan para pahlawan",
        "Ditetapkan golongan tua pimpinan Soekarno",
        "Ditetapkan oleh MPR selaku lembaga tertinggi negara",
        "Merupakan kaidah yang fundamental bagi terbentuknya negara Indonesia",
        "Dibentuk oleh PPKI secara gigih dengan melewati berbagai tantangan dan tekanan pemerintahan Jepang"
      ],
      "answer": 3,
      "trick": "Pembukaan UUD 1945 tidak dapat diubah oleh siapa pun, termasuk oleh MPR hasil pemilu, karena memuat dasar filosofis negara, tujuan negara, dan bentuk negara yang merupakan *Staatsfundamentalnorm* (kaidah pokok hukum negara yang fundamental).",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-15",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Tenaga Kerja Indonesia (TKI) adalah seseorang warga negara Indonesia yang bekerja di luar negeri dalam jangka waktu tertentu dan menerima upah. TKI juga memiliki hak dan kewajiban dalam upaya bela negara. Salah satu bentuk yang dapat dilakukan oleh TKI dalam upaya bela negara adalah ....<br>A. Menggunakan produk buatan luar negeri<br>B. Memperkenalkan wisata negara luar kepada rakyat Indonesia<br>C. Berpartisipasi jadi sukarelawan saat TKI lainnya tertimpa musibah<br>D. Mengumpulkan informasi penting dalam negeri untuk disebarluaskan<br>E. Mempelajari dan menyerap budaya luar</p>",
      "options": [
        "Menggunakan produk buatan luar negeri",
        "Memperkenalkan wisata negara luar kepada rakyat Indonesia",
        "Berpartisipasi jadi sukarelawan saat TKI lainnya tertimpa musibah",
        "Mengumpulkan informasi penting dalam negeri untuk disebarluaskan",
        "Mempelajari dan menyerap budaya luar"
      ],
      "answer": 2,
      "trick": "Bentuk bela negara bagi TKI di luar negeri diwujudkan melalui aksi kemanusiaan, solidaritas sesama warga negara Indonesia, serta menjaga nama baik bangsa, seperti berpartisipasi menjadi sukarelawan membantu sesama TKI yang tertimpa musibah.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-16",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Saat ini pemerintah sedang giat menggalakkan pembangunan, khususnya di bidang infrastruktur. Dengan demikian pembangunan dapat dinikmati secara merata di seluruh wilayah Indonesia. Hal tersebut merupakan penjabaran dari nilai-nilai keadilan sosial bagi seluruh rakyat Indonesia, yaitu ....<br>A. Tidak adanya tirani mayoritas dan minoritas<br>B. Cita-cita masyarakat adil dan makmur yang merata bagi seluruh rakyat Indonesia<br>C. Harkat, derajat, dan martabat manusia dijunjung tinggi<br>D. Adanya penghargaan hak dan kewajiban setiap rakyat Indonesia<br>E. Adanya keseimbangan antara hak dan kewajiban serta adanya penghormatan atas orang lain</p>",
      "options": [
        "Tidak adanya tirani mayoritas dan minoritas",
        "Cita-cita masyarakat adil dan makmur yang merata bagi seluruh rakyat Indonesia",
        "Harkat, derajat, dan martabat manusia dijunjung tinggi",
        "Adanya penghargaan hak dan kewajiban setiap rakyat Indonesia",
        "Adanya keseimbangan antara hak dan kewajiban serta adanya penghormatan atas orang lain"
      ],
      "answer": 1,
      "trick": "Pembangunan infrastruktur yang merata di seluruh wilayah Indonesia bertujuan agar seluruh lapisan masyarakat merasakan dampak keadilan ekonomi dan sosial, yang selaras dengan cita-cita kemakmuran yang merata (Sila ke-5).",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-17",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Indonesia sebagai negara kepulauan mengakibatkan memiliki banyak kebudayaan daerah yang berbeda setiap wilayahnya. Oleh karena itu, dalam masyarakat akan terdapat beragam orang dari berbagai suku bangsa. Untuk menjaga persatuan dalam keberagaman tersebut, kerukunan hidup penting dan harus diupayakan. Salah satu caranya adalah dengan ....<br>A. Bertukar pikiran dalam membahas ajaran agama tertentu<br>B. Mempelajari cara beribadah agama lain yang terdapat di sekitarnya<br>C. Menghormati sesama yang sedang melaksanakan ibadah agamanya<br>D. Memperhatikan sungguh-sungguh cara beribadah teman beda agama<br>E. Mensyukuri segala anugrah yang telah diberikan oleh Tuhan</p>",
      "options": [
        "Bertukar pikiran dalam membahas ajaran agama tertentu",
        "Mempelajari cara beribadah agama lain yang terdapat di sekitarnya",
        "Menghormati sesama yang sedang melaksanakan ibadah agamanya",
        "Memperhatikan sungguh-sungguh cara beribadah teman beda agama",
        "Mensyukuri segala anugrah yang telah diberikan oleh Tuhan"
      ],
      "answer": 2,
      "trick": "Cara yang paling tepat untuk memelihara kerukunan hidup di tengah kemajemukan adalah dengan mengembangkan sikap toleransi, yaitu menghormati pemeluk agama lain yang sedang beribadah sesuai keyakinannya.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-18",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Kemerdekaan Indonesia tidak lepas dari usaha dan kerja keras para pejuang kemerdekaan. Para pejuang sebelum melawan penjajahan yang ada, harus berupaya dalam mempersatukan masyarakat untuk bersatu menjadi satu jiwa bangsa Indonesia dalam menghadapi penjajahan. Upaya dan tindakan para pejuang kemerdekaan dalam membentuk karakter nasionalis dilakukan dengan cara ....<br>A. Meletupkan semangat untuk melepaskan diri dari penjajah<br>B. Menyamakan tujuan bersama untuk kemerdekaan<br>C. Membentuk sikap nasionalis yang antikolonialisme<br>D. Membentuk sikap patriotik untuk rela berkorban<br>E. Mengenyampingkan kebudayaan demi persatuan</p>",
      "options": [
        "Meletupkan semangat untuk melepaskan diri dari penjajah",
        "Menyamakan tujuan bersama untuk kemerdekaan",
        "Membentuk sikap nasionalis yang antikolonialisme",
        "Membentuk sikap patriotik untuk rela berkorban",
        "Mengenyampingkan kebudayaan demi persatuan"
      ],
      "answer": 1,
      "trick": "Langkah awal dan paling krusial untuk mengikat keberagaman suku dan daerah menjadi satu kesatuan nasionalisme Indonesia adalah dengan menyamakan cita-cita dan tujuan bersama, yaitu meraih kemerdekaan.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-19",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Bangsa Indonesia memiliki beragam suku bangsa yang membuatnya memiliki keberagaman kebudayaan juga. Namun dengan berdasarkan semboyan Bhinneka tunggal Ika, keberagaman yang ada tidak membuat persatuan terpecah, tapi menjadi penguat. Dalam suatu suku bangsa tertentu pasti akan memiliki kesadaran dan identitas diri terhadap kebudayaan suku bangsanya, misalnya dalam penggunaan bahasa daerah dan mencintai ....<br>A. Makhluk hidup dan alam sekitar<br>B. Bangsa serta negara Indonesia<br>C. Kesenian serta adat istiadat<br>D. Leluhur yang sudah mendahului<br>E. Lingkungan daerah tempat tinggal</p>",
      "options": [
        "Makhluk hidup dan alam sekitar",
        "Bangsa serta negara Indonesia",
        "Kesenian serta adat istiadat",
        "Leluhur yang sudah mendahului",
        "Lingkungan daerah tempat tinggal"
      ],
      "answer": 2,
      "trick": "Identitas kebudayaan suatu suku bangsa tecermin secara nyata melalui penggunaan bahasa daerah serta rasa cinta dan kelestarian terhadap kesenian serta adat istiadat khas suku bangsa tersebut.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-20",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Integritas nasional sangat penting dalam memperkuat persatuan dan kesatuan bangsa. Faktor yang memengaruhi integrasi bisa berasal dari luar negeri seperti adanya pasar bebas. Dampak positif yang ditimbulkan adanya pasar bebas terhadap ketercapaian integrasi nasional, yaitu ....<br>A. Hubungan rakyat dan pemerintah renggang karena menerapkan kebijakan pasar bebas<br>B. Pemerintah harus mengeluarkan dana besar untuk mensubsidi usaha kecil menengah<br>C. Pemerintah dan rakyat saling berkoordinasi menghasilkan produk berkualitas tinggi<br>D. Produk-produk dalam negeri kalah bersaing dengan produk-produk luar negeri<br>E. Banyak barang dari luar negeri beredar di pasar Indonesia</p>",
      "options": [
        "Hubungan rakyat dan pemerintah renggang karena menerapkan kebijakan pasar bebas",
        "Pemerintah harus mengeluarkan dana besar untuk mensubsidi usaha kecil menengah",
        "Pemerintah dan rakyat saling berkoordinasi menghasilkan produk berkualitas tinggi",
        "Produk-produk dalam negeri kalah bersaing dengan produk-produk luar negeri",
        "Banyak barang dari luar negeri beredar di pasar Indonesia"
      ],
      "answer": 2,
      "trick": "Dampak positif pasar bebas bagi integrasi nasional adalah memacu kolaborasi dan sinergi yang solid antara pemerintah (regulator) dan masyarakat/pelaku usaha untuk bersama-sama berinovasi meningkatkan kualitas produk dalam negeri agar berdaya saing global.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-21",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Bela negara sangat perlu dilaksanakan dalam kehidupan berbangsa dan bernegara. Salah satu manfaatnya adalah untuk menjaga pertahanan dan keamanan negara dari berbagai ancaman bagi kedaulatan negara. Ancaman bagi negara dapat berasal dari dalam dan luar negeri. Contoh bentuk ancaman dari dalam negeri terhadap pertahanan dan keamanan adalah .....<br>A. Konflik SARA dan illegal-fishing<br>B. Aksi teror dan konflik SARA<br>C. Aksi teror dan illegal-fishing<br>D. Aksi teror dan pelanggaran batas wilayah<br>E. Konflik SARA dan pelanggaran batas wilayah</p>",
      "options": [
        "Konflik SARA dan illegal-fishing",
        "Aksi teror dan konflik SARA",
        "Aksi teror dan illegal-fishing",
        "Aksi teror dan pelanggaran batas wilayah",
        "Konflik SARA dan pelanggaran batas wilayah"
      ],
      "answer": 1,
      "trick": "Ancaman dari dalam negeri adalah ancaman yang aktor/pemicunya berasal dari internal domestik negara, seperti aksi terorisme domestik dan konflik horizontal berbasis SARA. Sedangkan *illegal fishing* dan pelanggaran batas wilayah umumnya dikategorikan ancaman luar negeri/eksternal.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-22",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Sebagai seorang aparatur sipil negara sudah sepatutnya bekerja dengan penuh integritas. Integritas sendiri secara sadar harus ditanamkan dalam diri masing-masing aparatur sipil negara demi mewujudkan cita-cita penyelenggaran pemerintahan yang sesuai dengan tujuan nasional. Tiga nilai inti dari nilai integritas adalah jujur, disiplin, dan tanggung jawab. Perilaku yang termasuk nilai inti dari integritas terlihat dalam ....<br>A. Bergaya hidup sederhana, tindakan agar terhindar dari keinginan dalam melakukan tidakan korupsi<br>B. Berani menyampaikan usulan saat rapat<br>C. Berani melaporkan penyimpangan di kantor<br>D. Tidak membeda-bedakan bawahan menurut suku agamanya<br>E. Menyelesaikan perkerjaan tepat waktu tanpa mengulur-ulur waktu</p>",
      "options": [
        "Bergaya hidup sederhana, tindakan agar terhindar dari keinginan dalam melakukan tidakan korupsi",
        "Berani menyampaikan usulan saat rapat",
        "Berani melaporkan penyimpangan di kantor",
        "Tidak membeda-bedakan bawahan menurut suku agamanya",
        "Menyelesaikan perkerjaan tepat waktu tanpa mengulur-ulur waktu"
      ],
      "answer": 4,
      "trick": "Menyelesaikan pekerjaan tepat waktu tanpa mengulur-ulur waktu merupakan cerminan nyata dari nilai inti integritas, yaitu disiplin dan tanggung jawab terhadap amanah pekerjaan yang diberikan.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-23",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Sebagai seorang pemimpin instansi, Ibran selalu menyuruh karyawannya untuk membuang sampah pada tempatnya. Namun, pada suatu hari Asep yang berprofesi sebagai satpam melihat Ibran membuang sampah ke luar jendela. Perbuatan Ibran tersebut telah menyimpang dari perilaku integritas karena ....<br>A. Melanggar aturan karena membuang sampah sembarangan<br>B. Menyuruh karyawan untuk taat aturan<br>C. Tidak menyesuaikan antara perkataan dengan perbuatan<br>D. Melakukan perbuatan yang dapat merusak nama baik pimpinan<br>E. Mencontohkan tindakan yang tidak baik</p>",
      "options": [
        "Melanggar aturan karena membuang sampah sembarangan",
        "Menyuruh karyawan untuk taat aturan",
        "Tidak menyesuaikan antara perkataan dengan perbuatan",
        "Melakukan perbuatan yang dapat merusak nama baik pimpinan",
        "Mencontohkan tindakan yang tidak baik"
      ],
      "answer": 2,
      "trick": "Esensi dasar dari integritas adalah keselarasan dan konsistensi antara perkataan (nilai yang dianjurkan) dengan perbuatan nyata. Tindakan Ibran melanggar esensi tersebut karena ia tidak mempraktikkan apa yang ia katakan.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-24",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Maraknya aksi terorisme terjadi karena masuknya paham-paham radikalisme. Bahkan ajaran radikalisme telah menyentuh banyak anak-anak, sehingga selain peran pemerintah, proses pencegahan dan penanggulangan terorisme di Indonesia, membutuhkan bantuan dari seluruh elemen terkecil masyarakat, salah satunya keluarga. Menurut Anda, bagaimana peran keluarga yang efektif dalam menekan angka terorisme dan paham radikalisme di Indonesia?<br>A. Membentuk forum-forum kerukunan umat, tim kewaspadaan dini, tim penanggulangan terorisme<br>B. Menyaring setiap informasi yang didapatkan serta memonitor atau memantau keberadaan kelompok-kelompok tertentu yang mencurigakan<br>C. Tidak menyalahkan keyakinan orang lain yang berbeda dari kita<br>D. Membentuk pola pengasuhan yang demokratis dan toleran<br>E. Menjadi contoh yang baik dalam menunjukkan sikap toleran</p>",
      "options": [
        "Membentuk forum-forum kerukunan umat, tim kewaspadaan dini, tim penanggulangan terorisme",
        "Menyaring setiap informasi yang didapatkan serta memonitor atau memantau keberadaan kelompok-kelompok tertentu yang mencurigakan",
        "Tidak menyalahkan keyakinan orang lain yang berbeda dari kita",
        "Membentuk pola pengasuhan yang demokratis dan toleran",
        "Menjadi contoh yang baik dalam menunjukkan sikap toleran"
      ],
      "answer": 3,
      "trick": "Peran keluarga sebagai lingkungan terkecil yang paling efektif untuk membentengi anak dari radikalisme secara internal adalah dengan membangun sistem atau pola pengasuhan yang demokratis dan menanamkan nilai-nilai toleransi sejak dini.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-30",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Dewan Perwakilan Daerah berdasarkan pasal 22D ayat 4 UUD 1945 berbunyi Anggota Dewan Perwakilan Daerah dapat diberhentikan dari jabatannya, yang syarat-syarat dan tata caranya diatur dalam undang-undang. DPD dapat melakukan pengawasan yang berkaitan dengan hal-hal berikut ini, kecuali ....</p>",
      "options": [
        "Pelaksanaan undang-undang otonomi daerah",
        "Hubungan pusat dengan daerah",
        "Pengawasan kebijakan penegakan hukum",
        "Pengelolaan sumber daya alam dan sumber daya ekonomi lainnya?",
        "Perimbangan keuangan pusat dan daerah"
      ],
      "answer": 2,
      "trick": "Berdasarkan Pasal 22D UUD 1945, kewenangan pengawasan DPD meliputi pelaksanaan UU mengenai otonomi daerah, hubungan pusat dan daerah, pembentukan, pemekaran, dan penggabungan daerah, pengelolaan sumber daya alam dan sumber daya ekonomi lainnya, serta perimbangan keuangan pusat dan daerah. Pengawasan kebijakan penegakan hukum bukan merupakan wewenang DPD.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-31",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Dalam kehidupan berbangsa dan bernegara yang berlandaskan Pancasila, kehidupan bermasyarakat tidak dapat dipisahkan satu dengan yang lainnya, begitu pula dalam hal perekonomian yang harus mengedepankan kepentingan bersama daripada kepentingan pribadi maupun golongan. Hal ini sesuai dengan prinsip Pancasila yaitu sila</p>",
      "options": [
        "Ketuhanan Yang Maha Esa",
        "Kemanuslaan yang adil dan beradab",
        "Persatuan Indonesia",
        "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan",
        "Keadilan sosial bagi seluruh rakyat Indonesia"
      ],
      "answer": 4,
      "trick": "Perekonomian yang mengedepankan kepentingan bersama, keadilan sosial, serta keseimbangan antara kepentingan pribadi dan golongan merupakan perwujudan dari nilai-nilai luhur Sila Kelima Pancasila, yaitu Keadilan sosial bagi seluruh rakyat Indonesia.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-32",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Pancasila merupakan ideologi bangsa Indonesla yang memiliki multifungsi. Salah satu fungsi Pancasila adalah ciri khas dan karakteristik bangsa. Hal tersebut sangat berperan sebagai tameng dan filter bagi budaya asing yang dapat melunturkan nilai-nilai budaya asll bangsa Indonesia. Tujuan dari Pancasila sebagai filter budaya yaitu</p>",
      "options": [
        "Agar kebudayaan bangsa Indonesia dapat menyesuaikan dengan perkembangan zaman",
        "Agar kebudayaa barat dapat secara mudah masuk ke Indonesia",
        "Agar budaya barat tidak masuk ke Indonesia",
        "Agar budaya barat bisa dengan mudah bercampur dengan budaya Indonesia",
        "Agar budaya asing yang masuk sesuai dengan kehidupan dan karakter bangsa Indonesia"
      ],
      "answer": 4,
      "trick": "Sebagai filter budaya, Pancasila berfungsi menyaring kebudayaan asing yang masuk agar hanya nilai-nilai positif yang sesuai dengan kepribadian, norma, dan karakter bangsa Indonesia yang dapat diserap.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-33",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Perhatikan pernyataan berikut!<br><br>1) Menjaga stabilitas nasional<br>2) Melindungi segenap bangsa dan seluruh tumpah darah Indonesia<br>3) Meningkat kesejahteraan dan perekonomian bangsa Indonesia<br>4) Memajukan kesejahteraan umum dan mencerdaskan kehidupan bangsa<br>5) Ikut melaksanakan ketertiban dunia yang berdasarkan kemerdekaan, perdamaian abadi, dan keadilan sosial<br><br>Yang merupakan tujuan pokok dari Negara Kesatuan Republik Indonesia seperti yang tertuang dalam Pembukaan Undang-Undang Dasar 1945 ditunjukkan nomor</p>",
      "options": [
        "1), 2), 3)",
        "1), 3), 4)",
        "1), 3), 5)",
        "2), 3), 4)",
        "2), 4), 5)"
      ],
      "answer": 4,
      "trick": "Tujuan pokok NKRI yang termaktub secara eksplisit dalam Pembukaan UUD 1945 alinea keempat adalah: (2) Melindungi segenap bangsa dan seluruh tumpah darah Indonesia, (4) Memajukan kesejahteraan umum dan mencerdaskan kehidupan bangsa, serta (5) Ikut melaksanakan ketertiban dunia yang berdasarkan kemerdekaan, perdamaian abadi, dan keadilan sosial.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-34",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Presidensial merupakan sistem pemerintahan negara republik, yaitu kekuasaan eksekutif dipilih melalui pemilihan umum dan terpisah dari kekuasaan legislatif. Ciri-cirinya sistem pemerintahan presidensial adalah sebagai berikut, kecuali...</p>",
      "options": [
        "Presiden sebagai kepala negara sekaligus sebagai kepala pemerintahan",
        "Presiden dipilih langsung oleh sebuah badan atau dewan pemilih",
        "Presiden tidak dapat membubarkan kekuasaan legislatif",
        "Perdana menteri bersama kabinet bertanggung jawab kepada parlemen",
        "Para menteri bertanggung jawab kepada presiden"
      ],
      "answer": 3,
      "trick": "Adanya perdana menteri dan kabinet yang bertanggung jawab kepada parlemen merupakan ciri khas dari sistem pemerintahan Parlementer, bukan Presidensial.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-35",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Seringkali kita jumpal pada masyarakat pedalaman Indonesia melaksanakan sebuah kegiatan yang bersama-sama seperti kerja bakti, gotong royong, dan lain sebagainya. Mengembangkan sikap gotong royong dan kekeluargaan dalam lingkup masyarakat merupakan wujud sikap yang sesuai dengan Pancasila sila...</p>",
      "options": [
        "Pertama",
        "Kedua",
        "Ketiga",
        "Keempat",
        "Kelima"
      ],
      "answer": 4,
      "trick": "Mengembangkan perbuatan yang luhur, yang mencerminkan sikap dan suasana kekeluargaan dan kegotongroyongan merupakan butir pengamalan dari Sila Kelima (Keadilan Sosial bagi Seluruh Rakyat Indonesia).",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-36",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Bangsa Indonesia telah memiliki Pancasila sebagai pandangan hidupnya. Hal ini berarti bahwa bangsa Indonesia</p>",
      "options": [
        "Bebas menentukan sikapnya terhadap bangsa lain di dunia",
        "Mempunyal pegangan dan pedoman dalam menentukan masalah bangsa",
        "Tidak perlu tahu Ideologi bangsa lain yang berasal dari luar",
        "Telah menunjukkan kepada dunia akan keberhasilannya dalam berjuang melawan penjajah",
        "Tidak perlu menjalin kerja sama dengan bangsa-bangsa yang pernah menjajah Indonesia"
      ],
      "answer": 1,
      "trick": "Sebagai pandangan hidup (Weltanschauung), Pancasila berfungsi sebagai pedoman, pegangan, dan petunjuk arah bagi bangsa Indonesia dalam memecahkan berbagai persoalan yang dihadapi.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-37",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Sejak kecil Kriyan sudah diajakkan berani untuk membela kebenaran. Ketika di sekolah, Kriyan melihat temannya dituduh merusak fasilitas sekolah, padahal Kriyan tahu yang merusak bukan temannya tetapi salah satu guru sekolah. Oleh karena itu, Kriyan membela temannya dan menjelas kesaksiannya untuk melepaskan temannya dari tuduhan. Sikap yang diambil Kriyan termasuk pengamalan Pancasila sila</p>",
      "options": [
        "Keadilan sosial bagi seluruh rakyat Indonesia",
        "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan perwakilan",
        "Persatuan Indonesia",
        "Kemanusiaan yang adil dan beradab",
        "Ketuhanan Yang Maha Esa"
      ],
      "answer": 3,
      "trick": "Berani membela kebenaran dan keadilan serta memperlakukan manusia sesuai dengan harkat dan martabatnya merupakan perwujudan konkret dari Sila Kedua (Kemanusiaan yang adil dan beradab).",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-38",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Yang merupakan contoh pengamalan Pancasila sila keempat dalam kehidupan sehari-hari adalah...</p>",
      "options": [
        "Membantu tetangga yang terkena musibah kebakaran dengan ikut memadamkan api bersama orang-orang satu kampung",
        "Melaksanakan tugas sebagai ketua RT dengan baik karena telah terpilih sebagai ketua RT dalam pemilihan ketua RT",
        "Mengizinkan teman untuk melaksanakan ibadah karena sudah waktunya walaupun sedang berlangsung musyawarah kegiatan di desa",
        "Menyapa dan saling menanyakan kabar tetangga yang berasal dari Sumatra walaupun bukan berasal dari suku yang sama",
        "Mengadakan bakti sosial saat acara peringatan Kemerdekaan Indonesia pada tanggal 17 Agustus"
      ],
      "answer": 1,
      "trick": "Menerima dan melaksanakan hasil keputusan bersama atau hasil pemilihan (demokrasi) seperti melaksanakan amanah jabatan ketua RT secara bertanggung jawab merupakan pengamalan Sila Keempat.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-42",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Bangsa Indonesia telah melewati masa perjuangan yang begitu panjang. Banyak hal yang dikorbankan untuk meraih kemerdekaan. Bangsa Indonesia memproklamasikan kemerdekaan pada 17 Agustus 1945. Sejak saat itulah Indonesia telah mencapai kemajuan dan mampu berdiri tegak di hadapan bangsa-bangsa lain di dunia.<br><br>Pengikat suatu negara untuk dapat berdiri tegak selama-lamanya seperti informasi di atas adalah</p>",
      "options": [
        "Keragaman seni dan budaya",
        "Sumber daya alam yang melimpah",
        "Semangat persatuan dan kesatuan",
        "Suasana nyaman dan damai di negara",
        "Sifat ramah tamah bangsa Indonesia"
      ],
      "answer": 2,
      "trick": "Faktor utama dan mendasar yang mengikat dan memperkuat eksistensi suatu negara yang multikultural agar tetap berdiri tegak sepanjang masa adalah semangat persatuan dan kesatuan nasional.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-43",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Masyarakat saat ini dituntut agar bisa menghadapi era globalisasi yang modern yang tentunya sangat berbeda seperti zaman dahulu. Ada yang mengatakan hal tersebut memiliki banyak sekali manfaat, tetapi ada juga yang mengatakan hal tersebut memiliki banyak sekali dampak buruk. Hal ini tergantung bagaimana kita menyikapi dan menggunakanya. Dampak negatif dari era keterbukaan, demokrasi, dan kemajuan di berbagai bidang adalah ....</p>",
      "options": [
        "Devisa negara bertambah karena pasar dunia telah terbuka",
        "Negara Indonesia menjadi negara berkembang berkat globalisasi",
        "Masukannya investor dari negara lain bagi pembangunan perekonomian",
        "Kurang aktifnya partisipasi rakyat dalam pembangunan nasional",
        "Masuknya nilai-nilai yang kontradiksi dengan nilai-nilai kita budaya bangsa"
      ],
      "answer": 4,
      "trick": "Salah satu dampak negatif yang paling nyata dari globalisasi dan keterbukaan informasi adalah masuknya nilai-nilai budaya asing yang bertentangan atau kontradiktif dengan nilai luhur serta kepribadian asli bangsa Indonesia.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-44",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Ancaman dari luar berupa masuknya nilai-nilai budaya luar sulit dibendung. Kemajuan teknologi informatika mengakibatkan dunia menjadi desa global tempat interaksi antarmasyarakat dunia. Yang terjadi tidak hanya transfer informasi, tetapi juga transformasi dan sublimasi nilai-nilai luar secara serta merta sulit dikontrol. Berikut ini yang merupakan salah satu bentuk ancaman di bidang sosial budaya adalah</p>",
      "options": [
        "Semakin maraknya penyeludupan narkoba dan imigran gelap masuk ke Indonesia",
        "Semakin mudahnya kita mendapatkan informasi di bidang apa saja dengan kecanggihan teknologi informatika",
        "Semakin terpuruknya pendapatan pengusaha kecil di Indonesia, karena tidak mampu bersaing harga dengan produk luar",
        "Semakin maraknya perdebatan antara elit-ellt politik yang berdampak pada menipisnya kepercayaan masyarakat kepada elit politik",
        "Semakin memudarnya apresiasi terhadap nilai-nilai budaya lokal yang melahirkan gaya hidup individualistis, konsumerisme, dan permisif"
      ],
      "answer": 4,
      "trick": "Memudarnya nilai budaya lokal serta munculnya gaya hidup individualistis, konsumerisme, hedonisme, dan permisif merupakan dampak/ancaman langsung di bidang sosial budaya akibat pengaruh negatif budaya luar.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-45",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Adanya ancaman menjadi suatu permasalahan yang dapat meresahkan masyarakat di suatu negara. Salah satu ancaman terbesar berasal dari militer karena dilakukan dengan kekuatan senjata. Ancaman terhadap integrasi nasional yang berupa ancaman militer adalah ....</p>",
      "options": [
        "Budaya korupsi pada instasi pemerintahan",
        "Penggunaan narkoba oleh generasi muda",
        "Pelanggaran wilayah oleh negara lain di daerah terpinggir",
        "Kemiskinan akibat pembangunan yang tidak merata",
        "Intervensi negara lain dalam penyelenggaraan pemerintahan"
      ],
      "answer": 2,
      "trick": "Pelanggaran wilayah geografis atau kedaulatan teritorial oleh kekuatan militer/armada negara lain merupakan bentuk ancaman militer yang nyata.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-46",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Sebuah toko kue menjadi viral karena memberikan perlakuan diskriminatif ke pelanggan. Dalam undang-undang, perlakuan diskriminatif ini dilarang tegas. Sebagaimana dikutip dari UU Nomor 8 Tahun 1999 tentang UU Perlindungan Konsumen, dlatur tegas bahwa hak konsumen adalah mendapatkan layanan tanpa diskriminasi apa pun. Pasal 4 huruf g berbunyl hak konsumen adalah hak untuk diperlakukan atau dilayani secara benar dan jujur serta tidak diskriminatif. Sebenarnya hal Ini tidak akan terjadi apabila toko kue tersebut mengimplementasikan nilal-nilal Pancasila, khususnya sila ....</p>",
      "options": [
        "Ketuhanan yang Maha Esa",
        "Kemanusiaan yang adil dan beradab",
        "Persatuan Indonesia",
        "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan",
        "Keadilan sosial bagi seluruh rakyat Indonesia"
      ],
      "answer": 1,
      "trick": "Menolak perlakuan diskriminatif dan mengakui persamaan derajat serta hak kewajiban sesama manusia merupakan nilai inti dari Sila Kedua (Kemanusiaan yang adil dan beradab).",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-47",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Ancaman terhadap integrasi nasional merupakan sesuatu yang dapat membahayakan persatuan dan kesatuan bangsa dan negara Indonesia, salah satunya adalah intervensi yaitu</p>",
      "options": [
        "Suatu upaya untuk menguasai wilayah negara lain",
        "Campur tangan terhadap urusan dalam negeri oleh negara lain",
        "Suatu tindakan yang bertujuan untuk mengubah atau mengganti falsafah negara",
        "Suatu usaha yang dilakukan sekelompok orang untuk memisahkan diri dari negara asal",
        "Penyusupan perorangan atau sekelompok orang melalui celah-celah atau kelemahan wilayah lawan"
      ],
      "answer": 1,
      "trick": "Intervensi dalam konteks hubungan internasional didefinisikan sebagai tindakan campur tangan oleh suatu negara terhadap urusan dalam negeri atau kedaulatan politik negara lain.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-48",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Setiap warga negara berhak ikut serta dalam penyelenggaraan negara dengan proses rekrutmen yang akuntabel, transparan, dan efisien. Untuk membentuk karakter penyelenggara negara yang baik dan berintegritas maka diperlukan.....</p>",
      "options": [
        "Pelatihan bela negara",
        "Kode etik penyelenggaraan negara",
        "Norma dasar",
        "Sumpah setia jabatan",
        "Tata tertib penyelenggara negara"
      ],
      "answer": 1,
      "trick": "Kode etik penyelenggaraan negara merupakan instrumen penting untuk memandu, mengontrol, dan membentuk moralitas serta integritas para penyelenggara negara dalam melaksanakan tugasnya.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-49",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Implementasi dalam kehidupan nyata penerapan Pancasila sebagai dasar negara tercermin kegiatan sebagai berikut ....</p>",
      "options": [
        "Mengikuti upacara kebangkitan Pancasila dengan khidmat berlandaskan jiwa nasionalisme",
        "Memberikan bantuan sosial kepada kaum duafa",
        "Mengerjakan tugas kantor sesuai dengan perintah atasan",
        "Pulang setalah jam kantor selesai dan memberi salam kepada atasan dan rekan kerja",
        "Memasang sabuk pengaman saat mengendarai mobil sesuai dengan tata tertib lalu lintas"
      ],
      "answer": 4,
      "trick": "Pancasila sebagai dasar negara berarti Pancasila berfungsi sebagai sumber dari segala sumber hukum. Implementasinya secara nyata tercermin dari sikap warga negara yang patuh dan tertib terhadap peraturan perundang-undangan atau hukum hukum yang berlaku (seperti tertib lalu lintas).",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-50",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Sumpah Pemuda merupakan bentuk kesepakatan masyarakat Indonesia untuk mengikat diri dalam satu ikatan kebangsaan. Generasi muda mempunyai kewajiban moral untuk menjaga konsensus tersebut. Apabila generasi muda berkomitmen menjaga kesepakatan akan memberikan dampak positif bagi keberlangsungan bangsa dan negara. Dampak positif yang akan ditimbulkan yaitu semakin kuatnya ikatan nasionalisme bangsa Indonesia. Akan tetapi apabila bangsa Indonesia tidak peduli lagi terhadap hasil konsensus tersebut akan berakibat buruk bagi kehidupan bangsa dan negara. Berdasarkan Informasi tersebut, dampak negatif yang bisa timbul apabila kita tidak mengimplementasikan nilai-nilai Sumpah Pemuda yaitu</p>",
      "options": [
        "Hilangnya kewajiban moral generasi penerus",
        "Melemahnya rasa persatuan dan kesatuan bangsa",
        "Melemahnya ikatan nasionalisme antarwarga masyarakat",
        "Melemahnya rasa hormat pada orang yang lebih tua",
        "Lunturnya ikatan persaudaraan"
      ],
      "answer": 1,
      "trick": "Nilai utama dari Sumpah Pemuda adalah ikrar satu tanah air, satu bangsa, dan satu bahasa pemersatu. Jika nilai ini diabaikan, dampak negatif utamanya adalah melemahnya rasa persatuan dan kesatuan bangsa.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-51",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Nilai Pancasila salah satunya adalah nilai praksis yang merupakan Implementasi Pancasila dalam kehidupan sehari-hari. Salah satu contoh ketika terjadi musibah gempa bumi, banyak relawan membagikan nasi bungkus untuk korban bencana alam tersebut. Aktivitas tersebut merupakan pelaksanaan nilai praksis Pancasila untuk sila</p>",
      "options": [
        "Ketuhanan Yang Maha Esa",
        "Kemanusiaan yang adil dan beradab",
        "Persatuan Indonesia",
        "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan perwakilan",
        "Keadilan sosial bagi seluruh rakyat Indonesia"
      ],
      "answer": 1,
      "trick": "Kegiatan kemanusiaan membantu korban bencana dengan sukarela merupakan perwujudan konkret nilai praksis Sila Kedua (Kemanusiaan yang adil dan beradab).",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-52",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Ada beberapa hal yang bisa dilakukan oleh generasi muda dalam rangka menangkal pengaruh paham dan ajaran radikal yakni salah satunya memperkaya wawasan keagamaan seperti</p>",
      "options": [
        "Mendekati ajaran khusus tertentu yang dapat membuka cakrawala",
        "Perkaya wawasan keagamaan yang moderat, terbuka, dan toleran",
        "Membawa seluruh keluarga untuk berguru ke luar negeri",
        "Membaca buku yang berkaitan dengan jejaring terorisme",
        "Ikut pembahasan agama secara online"
      ],
      "answer": 1,
      "trick": "Memperkaya cara pandang keagamaan yang bersifat moderat, inklusif/terbuka, dan toleran sangat efektif untuk menangkal doktrin-doktrin ekstrem atau radikal yang kaku.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-53",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Anis akan melakukan pertandingan penentuan final lomba lari 100 meter mewakili sekolahnya. Anis merasa dirinya belum cukup baik untuk dapat menjuarai lomba tersebut. Oleh karena itu, Anis lebih sering melatih kemampuan larinya supaya mendapatkan hasil yang maksimal. Setiap harinya Anis akan berlatih selama uga jang di pagi dan sore hari. Latihan keras yang dilakukan oleh Anis supaya dapat membanggakan sekolahnya jika dirinya memperoleh gelar juara. Hasilnya ia berhasil finish pertama dan mendapatkan gelar juara pertamanya.<br><br>Nilai integritas yang paling dominan dari sikap Anis berdasarkan uraian adalah....</p>",
      "options": [
        "Sikap berani karena berani mengikuti perlombaan meski kemampuanya belum cukup baik",
        "Kerja keras dengan melakukan latihan rutin untuk meningkatkan kemampuan agar hasilnya maksimal",
        "Berusaha menjalankan tanggung jawabnya sebagai perwakilan sekolah di lomba lari tersebut",
        "Peduli dengan nama baik sekolah sehingga berusaha mendapatkan gelar juara",
        "Sederhana karena tidak menjadi sombong ketika mendapat juara pertama dalam lomba tersebut"
      ],
      "answer": 1,
      "trick": "Sikap Anis yang berlatih keras secara rutin pagi dan sore hari demi memaksimalkan kemampuannya menunjukkan nilai integritas berupa kerja keras.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-56",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Cermatilah kutipan teks berikut!<br><br>Menurut Roberts, masalah terbesar dengan handuk adalah kelembapan yang konsisten. Jika tetap basah, bakteri akan tumbuh. Bakteri suka kelembapan, tetapi mereka tidak mencintai daerah yang telah kering. Itu sebabnya, langsung menjemur handuk di tempat kering atau di bawah terik matahari dapat menjadi cara menghentikan pertumbuhan bakteri, termasuk jamur. Sebaliknya, jika Anda tetap menyimpan handuk dalam gantungan kamar mandi, handuk akan terus lembap hingga Anda memakainya kembali.<br><br>Ringkasan yang sesuai dengan kutipan teks tersebut adalah ....</p>",
      "options": [
        "Bakteri akan hinggap di handuk yang dijemur di tempat kering.",
        "Bakteri suka kelembapan sehingga mudah tumbuh di handuk yang basah.",
        "Bakteri lebih suka tempat yang basah daripada tempat yang kering.",
        "Setelah dipakai, handuk harus dijemur dibawah terik matahari.",
        "Jika handuk disimpan dalam kamar mandi, gantungan handuk akan terus lembap."
      ],
      "answer": 1,
      "trick": "Kutipan teks tersebut secara umum merangkum informasi bahwa bakteri tumbuh subur karena faktor kelembapan yang konsisten pada keadaan handuk yang basah.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-58",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Perhatikan pernyataan berikut!<br>(1) Bersikap adil dalam pembagian tugas di kantor<br>(2) Bermusyawarah mufakat untuk mengambil keputusan menyelesaikan masalah<br>(3) Memberikan penghargaan kepada para pihak yang mampu meraih prestasi<br>(4) Melaksanakan hasil rapat meskipun berbeda dengan keinginan pribadi<br>(5) Berpartisipasi dalam penyusunan perencanaan pembangunan di masyarakat<br><br>Pernyataan yang termasuk perwujudan nilai sila Pancasila yang dilambangkan dengan kepala banteng ditunjukkan pada nomor ....</p>",
      "options": [
        "(1), (2), dan (3)",
        "(1), (2), dan (5)",
        "(2), (4), dan (5)",
        "(2), (3), dan (4)",
        "(3), (4), dan (5)"
      ],
      "answer": 2,
      "trick": "Kepala banteng merupakan lambang Sila Keempat. Perwujudannya berfokus pada aspek musyawarah, demokrasi, menghargai hasil rapat, dan partisipasi publik, yang ditunjukkan oleh poin (2), (4), dan (5).",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-59",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Sila kelima Pancasila yang berbunyi keadilan sosial bagi seluruh rakyat Indonesia mengandung nilai keadilan. Nilai keadilan ini mengandung makna bahwa seluruh rakyat Indonesia berhak mendapatkan perlakuan yang adil, tanpa memandang perbedaan latar belakang, serta kesejahteraan yang merata. Berikut yang tidak termasuk implementasi sila kelima adalah ....</p>",
      "options": [
        "Seorang bidan di wilayah pedalaman membagikan makanan bergizi kepada balita untuk perbaikan gizi balita di wilayah tersebut, meskipun menggunakan dana pribadi",
        "Wahyu selalu memberikan sumbangan uang serta menjadi perawat sukarela di sebuah panti jompo.",
        "Siswa SMA Palangka Raya mematenkan Obat Kanker hasil penemuannya yang telah meraih medali emas WICO di Seoul.",
        "Tamrin semenjak SMP selalu rajin belajar dan bekerja keras, sehingga dia bisa menjadi seorang dokter.",
        "Sebuah program TV memberi bantuan renovasi rumah dan usaha kecil-kecilan kepada satu keluarga yang tidak mampu agar bisa berdiri sendiri"
      ],
      "answer": 2,
      "trick": "Mematenkan obat kanker dan meraih medali emas di ajang internasional lebih condong pada aktualisasi diri, bakat, serta mengharumkan nama bangsa yang selaras dengan nilai-nilai sila lain, bukan fokus utama perwujudan keadilan sosial/kesejahteraan merata sila kelima.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-60",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Perkembangan hoaks semakin hari semakin marak terjadi dalam masyarakat majemuk di Indonesia. Apalagi fenomena hoaks ini semakin merajalela di dunia maya karena mudahnya penyebaran informasi melalui media sosial yang menimbulkan beragam opini masyarakat. Penyebaran hoaks merugikan banyak pihak dan bertentangan dengan sila ketiga Pancasila karena ....</p>",
      "options": [
        "Menimbulkan demokrasi yang ekstrim dari masyarakat",
        "Memicu perpecahan yang mengancam persatuan bangsa",
        "Tidak mengembangkan sikap saling tenggang rasa dan tepa selira",
        "Tidak menghormati hak orang lain yang beritanya tersebar",
        "Mementingkan kepentingan bersama dalam satu golongan"
      ],
      "answer": 1,
      "trick": "Sila ketiga melambangkan Persatuan Indonesia. Penyebaran berita bohong (hoaks) bertentangan dengan sila ini karena berpotensi memicu konflik, adu domba, dan perpecahan di tengah masyarakat yang mengancam integrasi bangsa.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-61",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Undang-Undang Dasar 1945 Pasal 33 ayat 3 menyatakan bahwa bumi, air, dan kekayaan alam yang terkandung di dalamnya dikuasai oleh negara dan dipergunakan untuk sebesar-besarnya untuk kemakmuran rakyat. Bahwa hal tersebut selaras dengan implementasi Pancasila sila ....</p>",
      "options": [
        "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan perwakilan",
        "Ketuhanan Yang Maha Esa",
        "Keadilan sosial bagi seluruh rakyat Indonesia",
        "Kemanusiaan yang adil dan beradab",
        "Persatuan Indonesia"
      ],
      "answer": 2,
      "trick": "Pasal 33 Ayat 3 UUD 1945 berorientasi pada kemakmuran, kesejahteraan rakyat, dan pemanfaatan sumber daya secara berkeadilan, yang mana sangat selaras dengan prinsip Sila Kelima Pancasila.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-62",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Widya menjadi tuan rumah dalam acara reuni teman-teman SMA. Widya menyediakan berbagai makanan untuk dihidangkan di acara tersebut. Karena sebagian besar teman Widya beragama muslim, maka Widya hanya menyediakan makanan halal saja. Padahal, Widya beragama Hindu yang taat. Sikap yang ditunjukkan oleh Widya sesuai dengan pengamalan Pancasila khususnya ....</p>",
      "options": [
        "Sila pertama pada butir agama dan kepercayaan terhadap Tuhan Yang Maha Esa adalah masalah yang menyangkut hubungan pribadi manusia dengan Tuhan Yang Maha Esa",
        "Sila pertama pada butir mengembangkan sikap saling menghormati kebebasan menjalankan ibadah sesuai dengan agama dan kepercayaannya masing-masing",
        "Sila pertama pada butir mengembangkan sikap saling tenggang rasa dan tepa selira",
        "Sila pertama pada butir membina kerukunan hidup di antara sesama umat beragama dan kepercayaan terhadap Tuhan Yang Maha Esa",
        "Sila pertama pada butir mengakui dan memperlakukan manusia sesuai dengan harkat dan martabatnya sebagai makhluk Tuhan Yang Maha Esa"
      ],
      "answer": 3,
      "trick": "Tindakan Widya yang menghormati konsumsi makanan halal bagi rekan-rekannya yang mayoritas muslim mencerminkan pembinaan kerukunan hidup di antara sesama umat beragama demi keharmonisan hubungan sosial.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-63",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Berdasarkan putusan Mahkamah Konstitusi tahun 2017, para penghayat kepercayaan seperti Sunda wiwitan, Batak Parmalim, Ugamo Bangsa Batak, dan Sapto Darmo memiliki kedudukan hukum yang sama dengan enam pemeluk agama dan kepercayaan yang ada di Indonesia. Jika uraian tersebut direfleksikan, pengakuan negara terhadap penghayat kepercayaan ini berarti ....</p>",
      "options": [
        "Tidak sesuai dengan sila Ketuhanan Yang Maha Esa",
        "Tidak sesuai dengan sila persatuan Indonesia dan sila Ketuhanan Yang Maha Esa",
        "Sesuai dengan sila persatuan Indonesia tetapi bertentangan dengan sila Ketuhanan Yang Maha Esa",
        "Sesuai dengan sila Ketuhanan Yang Maha Esa",
        "Sesuai dengan sila kemanusiaan yang adil dan beradab"
      ],
      "answer": 3,
      "trick": "Pengakuan kedudukan hukum yang sama bagi penghayat kepercayaan merupakan refleksi nyata atas jaminan kebebasan berkeyakinan yang selaras dengan nilai kebebasan beragama pada Sila Pertama (Ketuhanan Yang Maha Esa).",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-64",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Pemerintah mengeluarkan kebijakan dengan mewajibkan setiap anak yang berusia tujuh hingga limabelas tahun untuk mengikuti pendidikan dasar. Kebijakan tersebut termasuk salah satu tindakan dalam rangka mewujudkan tujuan nasional, yaitu mencerdaskan kehidupan bangsa. Menurut Undang-Undang Dasar 1945, pemerintah berkewajiban untuk ....</p>",
      "options": [
        "Mengatur dan membatasi penyelenggaraan sekolah unggulan",
        "Menyelenggarakan pendidikan dengan tanpa memandang status sosial",
        "Melaksanakan sistem pendidikan nasional dengan biaya yang terjangkau rakyat",
        "Memberikan kesempatan kepada penduduk untuk bersekolah sesuai keinginan",
        "Mengusahakan dan menyelenggarakan suatu sistem pengajaran nasional"
      ],
      "answer": 4,
      "trick": "Sesuai dengan bunyi Pasal 31 Ayat 3 UUD 1945, Pemerintah mengusahakan dan menyelenggarakan satu sistem pendidikan nasional yang meningkatkan keimanan dan ketakwaan serta akhlak mulia dalam rangka mencerdaskan kehidupan bangsa.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-65",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Salah satu gagasan saat amandemen ketiga adalah menjadikan MPR bukan lagi sebagai lembaga tertinggi tetapi lembaga negara yang sejajar dengan lembaga-lembaga yang lainnya. Tidak dijadikannya MPR sebagai lembaga tertinggi negara, tetapi lembaga negara yang sejajar dengan lembaga lainnya karena ....</p>",
      "options": [
        "Pada sistem ketatanegaraan terdiri dari trikameral, yaitu MPR, DPR, dan DPD",
        "Kekuasaan MPR, DPR, presiden, DPD adalah sama dan sejajar sehingga presiden tidak dapat diberhentikan oleh lembaga-lembaga negara tersebut termasuk MPR dan DPR",
        "Mereduksi kekuasaan MPR supaya dapat memperkuat pemerintahan dalam negeri",
        "MPR bukan satu-satunya lembaga pelaksana kedaulatan rakyat dan sejajar dengan lembaga negara lainnya yang tunduk serta bertanggung jawab kepada rakyat",
        "Agar presiden mempunyai kedudukan yang setara dan sejajar dengan MPR dalam pemerintahan"
      ],
      "answer": 3,
      "trick": "Amandemen UUD 1945 menganut prinsip checks and balances, di mana kedaulatan berada di tangan rakyat dan dilaksanakan menurut UUD. Maka, MPR diposisikan sejajar dengan lembaga negara lainnya sebagai sesama pelaksana kedaulatan rakyat.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-66",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Secara umum nilai-nilai yang tercantum dalam sila-sila Pancasila khususnya terkait nilai ketuhanan dan kemanusiaan yang luhur menjadi dasar dari geopolitik Indonesia. Bangsa Indonesia sangat menentang penjajahan karena ....</p>",
      "options": [
        "Terdapat penindasan dan eksploitasi ekonomi yang sangat merugikan",
        "Mengenalkan modernisasi yang dapat berdampak pada hilangnya nilai-nilai budaya asal karena tergantikan dengan aturan yang lebih modern",
        "Memaksakan budaya baru untuk masuk dan berkembang hingga menghapuskan budaya asal",
        "Mengenalkan paham-paham baru yang belum tentu cocok dengan kepribadian bangsa",
        "Di mata Tuhan setiap orang memiliki martabat luhur yang sama yang berdasarkan nilai ketuhanan dan kemanusiaan"
      ],
      "answer": 4,
      "trick": "Penentangan terhadap penjajahan didasari oleh pemahaman moral luhur bahwa seluruh manusia diciptakan setara dan memiliki martabat merdeka yang sama di hadapan Tuhan Yang Maha Esa (prinsip kemanusiaan dan ketuhanan).",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-67",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Indonesia adalah negara kepulauan yang memiliki berbagai keanekaragaman budaya dan sumber daya alamnya. Salah satu semboyan Indonesia yang mencerminkan keanekaragaman budaya adalah Bhinneka Tunggal Ika yang juga memiliki peran penting dalam memperkokoh kedudukan kesatuan negara. Berikut yang bukan termasuk contoh sikap mengedepankan Bhinneka Tunggal Ika adalah ....</p>",
      "options": [
        "Saling membantu antarsesama tanpa memandang perbedaan satu sama lain",
        "Menerapkan sikap sopan santun dan tidak menghina ataupun merendahkan orang lain",
        "Berteman dengan siapa saja tanpa membedakan latar belakang yang dimiliki",
        "Meyakinkan teman-teman untuk saling mempertahankan pendapat",
        "Ikut berbahagia ketika teman mengadakan acara adat atau keagamaan dengan mengirimkan ucapan selamat"
      ],
      "answer": 3,
      "trick": "Meyakinkan atau memaksakan teman-teman untuk saling bersikukuh mempertahankan pendapat masing-masing dapat memicu perselisihan dan tidak mencerminkan esensi harmoni persatuan dalam keragaman (Bhinneka Tunggal Ika).",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-68",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Pancasila, lagu-lagu nasional, dan pelajaran moral dinilai sebagai hal yang membosankan di mata generasi muda. Padahal jika para generasi muda bisa memahami makna nasionalisme dengan baik, maka hal ini menjadi motivasi para generasi muda untuk turut serta membangun negeri. Dibutuhkan tindakan dimana jiwa nasionalisme pada generasi muda bisa tertanam di hati sehingga nilai-nilai kebangsaan menjadi salah satu pedoman bagi kehidupan sehari-hari. Berikut cara menumbuhkan rasa nasionalisme pada generasi muda dengan cara yang nyaman bagi mereka, kecuali ....</p>",
      "options": [
        "Melakukan pelajaran Pendidikan Kewarganeraan yang kreatif dengan praktik langsung",
        "Menggunakan produk-produk impor yang ada di dalam negeri",
        "Memperkenalkan keberagaman budaya dengan study tour",
        "Memperbanyak film dan musik yang bisa menumbuhkan jiwa nasionalisme",
        "Melakukan napak tilas sejarah yang mengasyikkan dengan mengunggahnya di sosial media"
      ],
      "answer": 1,
      "trick": "Menggunakan produk-produk impor secara berlebihan tidak berkontribusi langsung secara positif dalam menumbuhkan rasa bangga dan cinta tanah air (nasionalisme) jika dibandingkan dengan menghargai produk lokal.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-69",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Pada tingkat sekolah SMP dan SMA sederajat sering melakukan study tour ke luar kota bahkan ke pulau yang berbeda. Hal ini seperti terjadi pada SMA di Jakarta mengadakan kunjungan wisata ke Pulau Lombok, atau SMP di Bali mengadakan kunjungan wisata ke Yogyakarta. Sepulang dari kunjungan tersebut para siswa sering membawa oleh-oleh dari kunjungannya. Fenomena ini memberi makna bahwa perbedaan budaya ....</p>",
      "options": [
        "Mendatangkan keuntungan ekonomis pada kota yang menjadi tujuan kunjungan",
        "Mendorong untuk saling memahami sesama pelajar dari berbagai wilayah di Indonesia",
        "Mendorong orang untuk saling belajar secara langsung di lapangan",
        "Menjadi ajang untuk saling mengenal antarsiswa lintas daerah",
        "Akan terjadi proses pemahaman lintas budaya di berbagai wilayah"
      ],
      "answer": 4,
      "trick": "Kunjungan siswa antardaerah memberikan ruang interaksi nyata yang memfasilitasi terjadinya pemahaman lintas budaya (cross-cultural understanding) terhadap kekayaan adat dan tradisi wilayah lain di Indonesia.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-70",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Terdapat sebuah keluarga yang merayakan Hari Kemerdekaan Republik Indonesia dengan menghadiri upacara bendera dan menyanyikan lagu kebangsaan. Mereka juga mengenakan pakaian berwarna nasional dan makanan khas budaya bangsa. Apakah perayaan ini dapat berkontribusi pada nasionalisme?</p>",
      "options": [
        "Perayaan ini hanya sebagai bentuk tampilan di depan orang lain supaya dinilai sebagai keluarga yang baik, tetapi tidak memiliki pengaruh pada nasionalisme",
        "Nasionalisme tidak berhubungan dengan perayaan budaya yang dilakukan sebagai tradisi masyarakat",
        "Perayaan ini adalah contoh nasionalisme yang positif dan memperkuat rasa cinta terhadap negara",
        "Perayaan ini tidak memiliki pengaruh pada nasionalisme karena nasionalisme hanya relevan dalam politik yang dilakukan secara langsung pada pemerintahan",
        "Keluarga ini hanya melakukan tindakan tersebut untuk mengikuti tren dan bukan karena rasa cinta terhadap negara"
      ],
      "answer": 2,
      "trick": "Ekspresi perayaan simbolis kebangsaan (upacara, lagu nasional, atribut merah putih) di lingkungan keluarga merupakan manifestasi emosional positif yang memperkuat rasa cinta, identitas, dan nasionalisme terhadap negara.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-71",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Sebagai warga negara wajib mempertahankan kedaulatan dan kemerdekaan negaranya. Sehingga warga negara perlu menanamkan rasa cinta pada negaranya. Tujuannya supaya warga negara merasa bangga dan benar-benar mencintai tanah airnya, menumbuhkan jiwa sosial, dan toleransi terhadap perbedaan yang sudah ada, yang berdampak pada persatuan bangsa. Cinta tanah air dan bangsa oleh warga negara dapat dibuktikan dengan ....</p>",
      "options": [
        "Menggunakan seluruh outfit dengan produk lokal terkenal meskipun tidak mampu membelinya",
        "Melakukan ekspor sejumlah hasil bumi Indonesia dan mengimpor barang luar negeri yang tidak ada di Indonesia",
        "Mengurangi impor barang dari luar negeri agar devisa negara tetap stabil",
        "Berusaha tidak menggunakan produk luar negeri meskipun mampu dan sering membelinya",
        "Menutup diri dengan tidak melakukan hubungan dengan negara lain, supaya rasa cinta terhadap negara tidak luntur"
      ],
      "answer": 2,
      "trick": "Sikap proaktif dalam menjaga stabilitas ekonomi nasional, seperti menekan ketergantungan impor demi menjaga stabilitas devisa negara, merupakan perwujudan konkret dari rasa cinta dan bela tanah air di bidang ekonomi.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-72",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Perekonomian dunia saat ini sedang tidak stabil yang juga berimbas pada perekonomian di Indonesia. Jika terjadinya krisis moneter di Indonesia mengakibatkan mata uang rupiah melemah. Bentuk bela negara yang dapat dilakukan warga negara Indonesia adalah ....</p>",
      "options": [
        "Menggunakan dolar sebagai alat transaksi",
        "Menukar rupiah dengan mata uang asing",
        "Menabung uang dan tidak melakukan tindakan konsumtif",
        "Menggunakan rupiah sebagai alat transaksi jual beli",
        "Melakukan impor kebutuhan pokok masyarakat"
      ],
      "answer": 3,
      "trick": "Menggunakan mata uang Rupiah secara konsisten dalam setiap transaksi domestik membantu menjaga serta menguatkan nilai tukar mata uang nasional di masa krisis, yang merupakan wujud nyata bela negara.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-73",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Pada pukul 10 malam, Hadiman baru saja pulang dari kantornya. Hadiman kemudian bergegas mandi karena malam ini adalah jadwal dirinya untuk menjaga pos ronda bersama para tetangga lain. Sebelum berangkat untuk ronda malam, istri Hadiman melarangnya pergi karena merasa kasihan dan tidak ingin suaminya kelelahan. Namun Hadiman tetap berangkat ronda malam karena sudah menjadi kewajibannya sebagai warga yang menjaga keamanan lingkungan. Berdasarkan uraian tersebut, sikap yang ditunjukkan oleh Hadiman adalah ....</p>",
      "options": [
        "Disiplin",
        "Chauvinisme",
        "Nasionalisme",
        "Patriotisme",
        "Cinta tanah air"
      ],
      "answer": 2,
      "trick": "Sikap Hadiman yang mendahulukan kepentingan umum dan pemenuhan kewajiban lingkungan (ronda malam) di atas kepentingan pribadi/keluarga mencerminkan rasa tanggung jawab sosial dan kesadaran nasionalisme tingkat lokal.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-74",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Upaya bela negara dapat dilakukan dengan berbagai cara karena bela negara memiliki makna yang luas. Salah satu upaya bela negara dapat dilakukan berdasarkan pengabdian sesuai dengan profesi. Contoh profesi dan kegiatannya dalam mencerminkan bentuk upaya bela negara adalah ....</p>",
      "options": [
        "Pedagang buah-buahan menjual buah segar untuk menarik kepercayaan konsumen",
        "Arsitek merancang rumah untuk pemerintah agar memiliki tempat yang bagus dan bisa melayani masyarakat dengan lebih baik lagi",
        "Tukang cukur mencukur rambut pelanggannya dengan rapi dan hati-hati demi kepuasan pelanggan",
        "Dokter yang berusaha menyembuhkan pasiennya yang sedang sakit",
        "Pedagang kaki lima yang berjualan makanan sehat yang bukan cepat saji demi kesehatan masyarakat"
      ],
      "answer": 3,
      "trick": "Bela negara melalui profesi berarti mengabdikan keahlian secara maksimal demi kemaslahatan masyarakat dan negara. Seorang dokter yang berdedikasi tinggi menyembuhkan orang sakit secara langsung berkontribusi menjaga ketahanan kesehatan warga negara.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-75",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Pada perkembangan teknologi informasi saat ini, manyak pihak membuat berita yang tidak sebenarnya bahkan dapat memecah persatuan untuk menarik minat pembaca. Tentu saja tindakan seperti ini dapat memecah integrasi nasional. Menjaga integrasi nasional sepatutnya merupakan kewajiban seluruh warga negara. Untuk mewujudkan hal tersebut, dapat dilakukan dengan cara ....</p>",
      "options": [
        "Mencintai bangsa dan tanah air sehingga tertanam rasa chauvinisme",
        "Segera mengambil tindakan sendiri apabila terjadi kekerasan akibat SARA supaya tidak mengancam keamanan di lingkungan sekitar",
        "Mengikuti tes seleksi CPNS agar dapat berpartisipasi dalam membangun integritas bangsa",
        "Saling menghormati antar sesama golongan dan mengembangkan sikap etnosentris",
        "Membudayakan banyak membaca berita, mencari berbagai sumber referensi serta memverifikasi berita terkait SARA"
      ],
      "answer": 4,
      "trick": "Menangkal perpecahan akibat disinformasi di era digital dapat dilakukan dengan literasi digital yang baik, yaitu memverifikasi berita (cross-check) dari pelbagai sumber sahih sebelum memercayai atau menyebarkannya.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-77",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Seorang pemuka agama pernah mengatakan di sebuah forum bahwa paham radikalisme tidak ada hubungannya dengan aksi terorisme yang pernah terjadi di Indonesia. Bagaimana pendapat Anda dengan pernyataan tersebut?</p>",
      "options": [
        "Netral karena tidak semua radikalisme membuat terorisme, dan sebaliknya terorisme bisa saja berhubungan dengan tekanan hidup",
        "Sepakat karena radikalisme hanya sebatas menjalankan nilai-nilai ajaran agama tanpa menyentuh pada ranah tindak kekerasan",
        "Tidak sepakat karena paham radikal betul-betul bertujuan menghancurkan segala sesuatu yang ada",
        "Sepakat karena terorisme hanya berhubungan dengan permasalahan tekanan hidup saja",
        "Tidak sepakat karena terorisme berasal dari paham radikal yang bertentangan dengan Pancasila dan mampu melakukan tindak kekerasan"
      ],
      "answer": 4,
      "trick": "Secara umum, terorisme merupakan bentuk ekstrem tindak kekerasan nyata yang lahir dan dijustifikasi oleh cara berpikir radikal (paham radikalisme) yang intoleran dan bertentangan dengan ideologi negara.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-78",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Ratih merupakan seorang guru di sebuah sekolah yayasan yang setingkat dengan SMP. Sekolah tersebut memiliki siswa dari berbagai latar belakang agama dan budaya. Suatu hari, Ratih mendapati bahwa salah satu siswanya sering menjadi sasaran intimidasi dan ejekan oleh siswa lain karena perbedaan keyakinan agamanya. Bagaimana sebaiknya Ratih menangani situasi ini?</p>",
      "options": [
        "Melibatkan orang tua siswa yang menjadi korban dan meminta mereka untuk mengajukan keluhan kepada sekolah supaya mencegah tindakan seperti itu tumbuh berkembang",
        "Melaporkan pada pihak sekolah untuk ditindaklanjuti serta akan membuat program yang mempromosikan toleransi dan menghormati perbedaan di kelas",
        "Melibatkan pihak sekolah dan meminta untuk mengambil tindakan disiplin tegas terhadap siswa yang melakukan intimidasi",
        "Menerangkan pengertian toleransi terhadap perbedaan yang ada di lingkungan sekolah",
        "Meminta para siswa yang sering melakukan intimidasi untuk menghentikan tindakan mereka karena tindakan tersebut termasuk bullying"
      ],
      "answer": 1,
      "trick": "Langkah komprehensif sebagai guru adalah berkoordinasi dengan otoritas sekolah sekaligus menginisiasi solusi edukatif jangka panjang (program penguatan toleransi kelas) guna menyelesaikan akar masalah intoleransi.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-79",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Aparatur sipil negara dalam menjalankan tugasnya di pemerintahan harus berdasarkan nilai-nilai dasar negara serta menerapkan sikap integritas. Berikut ini tindakan yang mencerminkan sikap integritas aparatur sipil negara saat melaksanakan tugas dan kewajibannya dalam pemerintahan, kecuali ....</p>",
      "options": [
        "Menjalankan tugas secara profesional dan tidak berpihak",
        "Menciptakan lingkungan kerja yang nondiskriminatif dan kekeluargaan yang saling membantu",
        "Menyelesaikan semua pekerjaan sesuai dengan standar dan tidak melanggar aturan yang ada",
        "Konsisten melaksanakan norma-norma sosial daerah asal meski berbeda dengan di lingkungan kerja",
        "Tidak melakukan tindakan yang menjurus pada tindak korupsi, kolusi, maupun nepotisme"
      ],
      "answer": 3,
      "trick": "Memaksakan norma sosial daerah asal secara kaku di lingkungan kerja baru yang heterogen dapat menghambat profesionalisme dan penyesuaian diri (adaptasi) ASN terhadap lingkungan dinas resmi.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-80",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Berdasarkan evaluasi Badan Kepegawaian Negara, masih terdapat sejumlah aparatur sipil negara yang mengisi atau menandatangani daftar hadir hingga satu bulan penuh ke depan. Sementara yang sebenarnya terjadi adalah aparatur sipil negara yang bersangkutan tersebut tidak masuk kantor alias bolos. Kasus seperti ini biasanya masih banyak terjadi di daerah 3T. Perilaku yang ditunjukkan oleh para aparatur sipil negara tersebut adalah ....</p>",
      "options": [
        "Tidak adanya pengawasan yang tegas bagi aparatur sipil negara di wilayah 3T",
        "Tidak ada kesadaran dalam memberdayakan fasilitas milik negara",
        "Munculnya nilai kreativitas hingga adanya keberagaman dalam bekerja",
        "Kurang maksimalnya kontribusi yang diberikan oleh abdi negara",
        "Lemahnya tingkat tanggung jawab serta kedisiplinan pegawai"
      ],
      "answer": 4,
      "trick": "Tindakan memalsukan tanda tangan kehadiran (titip absen/absen duluan) mencerminkan degradasi moral berupa lemahnya rasa tanggung jawab kerja serta rendahnya kedisiplinan sebagai abdi negara.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-81",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Di sebuah sekolah, terdapat perbedaan pendapat di antara siswa-siswa tentang kewajiban menggunakan seragam sekolah. Beberapa siswa berpendapat bahwa seragam menciptakan identitas sekolah yang kuat, sementara yang lain berpendapat bahwa seragam sekolah menghambat ekspresi pribadi. Bagaimana penalaran integritas dapat tercermin dalam situasi ini?</p>",
      "options": [
        "Mewajibkan para siswa mengikuti aturan yang ada demi keseragaman dalam sekolah",
        "Mengikuti aturan seragam tanpa mempertimbangkan pendapat lain",
        "Memaksa semua siswa untuk mengikuti aturan seragam tanpa pertimbangan",
        "Mencari solusi tengah yang mempertimbangkan identitas sekolah dan ekspresi pribadi siswa",
        "Mengkritik siswa-siswa yang memiliki pandangan berbeda"
      ],
      "answer": 3,
      "trick": "Penalaran integritas yang bijaksana berorientasi pada penyelesaian konflik secara harmonis, yakni mengakomodasi/mencari jalan tengah yang menghargai esensi aturan tanpa serta-merta mengabaikan aspirasi kebebasan ekspresi.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-82",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Fahmi baru saja lulus dari kuliahnya di University of Cambridge dan memutuskan untuk melamar pekerjaan di sebuah perusahaan otomotif dalam negeri. Padahal orang tua Fahmi telah memiliki perusahaan sendiri yang sudah maju dan Fahmi dapat melanjutkan mengelola perusahaan tersebut, jika dirinya mau. Nilai integritas yang ditunjukkan oleh Fahmi berdasarkan uraian tersebut adalah ....</p>",
      "options": [
        "Sederhana",
        "Bersemangat",
        "Kerja keras",
        "Tangguh",
        "Mandiri"
      ],
      "answer": 4,
      "trick": "Keputusan Fahmi untuk meniti kariernya sendiri di luar fasilitas mapan milik orang tuanya menunjukkan sikap mandiri yang tinggi serta keinginan kuat untuk berkembang atas usaha sendiri.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-88",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Kesenjangan dalam akses dan kualitas layanan kesehatan antara daerah perkotaan dan pedesaan masih menjadi tantangan besar di Indonesia. Langkah apa yang paling efektif untuk memastikan pemerataan layanan kesehatan di seluruh wilayah Indonesia<br><br>(HOTS)</p>",
      "options": [
        "Menyediakan program insentif bagi tenaga medis untuk bekerja di daerah pedesaan dan terpencil",
        "Membangun lebih banyak rumah sakit dan klinik di daerah pedesaan",
        "Meningkatkan penggunaan teknologi kesehatan digital seperti telemedicine untuk menjangkau daerah terpencil",
        "Mengadakan pelatihan rutin bagi tenaga medis di daerah pedesaan untuk meningkatkan kualitas layanan",
        "Melakukan kampanye kesadaran kesehatan di daerah pedesaan untuk meningkatkan pencegahan penyakit"
      ],
      "answer": 0,
      "trick": "Salah satu kendala utama pemerataan kesehatan di Indonesia adalah distribusi tenaga medis yang tidak merata. Memberikan insentif khusus bagi tenaga medis di daerah terpencil merupakan solusi konkret dan struktural untuk mengatasi masalah aksesibilitas dan kualitas layanan secara langsung.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-89",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Dalam Pancasila terdapat nilai yang menerangkan pentingnya musyawarah untuk mencapai mufakat. Sebagai seorang siswa yang bertanggung jawab terhadap segala hasil dari keputusan musyawarah. Hal yang seharusnya dilakukan adalah ....</p>",
      "options": [
        "Tidak harus atau tidak wajib melaksanakan karena bukan usulan pribadi",
        "Tidak perlu melaksanakan karena tidak sesuai dengan keinginan kita",
        "Melaksanakan kesepakatan bersama dengan syarat-syarat tertentu",
        "Melaksanakan meskipun tidak sesuai dengan pendapat yang dikemukakan",
        "Melaksanakan selagi sesuai dengan pendapat yang pernah diusulkan"
      ],
      "answer": 3,
      "trick": "Sesuai dengan pengamalan sila keempat Pancasila, setiap warga negara/siswa wajib menerima dan melaksanakan setiap hasil keputusan musyawarah dengan iktikad baik dan rasa tanggung jawab, terlepas dari apakah hasil tersebut sejalan dengan pendapat pribadinya atau tidak.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-90",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Pancasila sebagai ideologi bangsa juga berperan dalam segala aspek kehidupan bangsa. Nilai-nilai dalam Pancasila menjadi pedoman dalam kehidupan bermasyarakat. Berikut ini perilaku yang bertentangan dengan sila berlambangkan padi dan kapas adalah ....</p>",
      "options": [
        "Takut untuk membela kebenaran dan keadilan",
        "Memaksakan kehendak kepada orang lain",
        "Memakai perhiasan yang berlebihan / gaya hidup mewah",
        "Mencela dan menghina partai lawan yang sukses dalam pemilihan umum",
        "Malu terhadap budaya daerah sendiri karena tidak berkonsep modern"
      ],
      "answer": 2,
      "trick": "Lambang padi dan kapas merepresentasikan Sila Kelima Pancasila (Keadilan Sosial bagi Seluruh Rakyat Indonesia). Salah satu butir pengamalan sila kelima adalah tidak menggunakan hak milik untuk hal-hal yang bersifat pemborosan dan gaya hidup mewah (seperti memakai perhiasan berlebihan).",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-91",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Alfaradi merupakan pelajar Indonesia yang bersekolah di universitas luar negeri. Ketika salah satu dosennya memberikan tugas membuat esai dengan tema budaya, Alfaradi memilih membuat esai mengenai budaya daerah asalnya di Indonesia. Hal tersebut dilakukannya supaya dapat memperkenalkan budaya Indonesia ke mancanegara. Tindakan yang dilakukan Alfaradi mencerminkan pengamalan Pancasila khususnya sila ....</p>",
      "options": [
        "Keempat",
        "Pertama",
        "Kelima",
        "Ketiga",
        "Kedua"
      ],
      "answer": 3,
      "trick": "Tindakan memperkenalkan, bangga, dan melestarikan kebudayaan Indonesia di kancah internasional dilandasi oleh rasa cinta tanah air dan bangsa, yang merupakan perwujudan dari Sila Ketiga Pancasila (Persatuan Indonesia).",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-92",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Informasi yang tidak dapat dipertanggungjawabkan dan masih diragukan kebenarannya yang berasal baik dari media massa maupun media sosial dapat memecah belah persatuan dan kesatuan bangsa. Berikut ini merupakan perilaku yang mencerminkan nilai Pancasila yang seharusnya dilakukan adalah .....</p>",
      "options": [
        "Percaya pada informasi-informasi yang berasal dari media massa ternama karena sudah melalui proses seleksi dewan redaksi",
        "Langsung meyakini dan memercayai kebenaran informasi yang dikirim oleh orang lain di sosial media dan menyebarkannya",
        "Memercayai berita yang berasal dari media sosial dengan keyakinan bahwa berita tersebut sudah dilakukan verifikasi",
        "Melakukan verifikasi dan mencari sumber lain yang lebih objektif sebagai pembanding terhadap informasi yang diterima",
        "Menyebarkan informasi yang diterima ke berbagai grup media sosial sebagai bentuk-bentuk tanggung jawab pribadi"
      ],
      "answer": 3,
      "trick": "Menjaga persatuan bangsa dari berita bohong (hoaks) memerlukan sikap kritis dengan cara melakukan verifikasi (cek ricek) dan mencari sumber sekunder yang objektif sebelum memercayai atau menyebarkan suatu informasi.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-93",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Jeys adalah mahasiswa asal Papua yang ingin melanjutkan studinya di Pulau Jawa, khususnya di Universitas Gadjah Mada Yogyakarta. Setelah sampai di sana, selama seminggu ia mengalami perlakuan yang tidak menyenangkan berbalut rasisme yang membuatnya merasa sedih dan marah. Hal yang dialami Jeys adalah salah satu penyimpangan perilaku yang bertentangan dengan Pancasila khususnya sila ....</p>",
      "options": [
        "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan perwakilan",
        "Persatuan Indonesia",
        "Ketuhanan Yang Maha Esa",
        "Keadilan sosial bagi seluruh rakyat Indonesia",
        "Kemanusiaan yang adil dan beradab"
      ],
      "answer": 4,
      "trick": "Tindakan rasisme merupakan pelanggaran langsung terhadap harkat, martabat, dan hak asasi manusia. Perilaku ini sangat bertentangan dengan nilai kemanusiaan, kesetaraan kedudukan manusia, dan keadilan moral yang terkandung dalam Sila Kedua Pancasila.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    },
    {
      "id": "mit26-twk-konsensus-94",
      "subtest": "TWK",
      "hint": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue1": "Identifikasi nilai inti yang diminta: Nasionalisme (persatuan), Integritas (kejujuran/aturan), Bela Negara (ancaman), atau Sila/Pasal spesifik.",
      "clue2": "Semua 5 opsi biasanya terdengar normatif—coret opsi yang tepat secara moral tetapi meleset dari nilai spesifik yang ditanyakan.",
      "stemHtml": "<p class=\"font-medium\">Di beberapa instansi pemerintah sering ditemukan kotak kritik dan saran bahkan ada yang menyediakan dalam bentuk formulir digital untuk memudahkan masyarakat dalam mengajukan kritik dan saran dalam hal pelaksanaan program milik instansi yang merupakan perpanjangan dari pelaksanaan pembangunan oleh pemerintah. Hal tersebut merupakan salah satu contoh pengamalan Pancasila sila ....</p>",
      "options": [
        "Pertama",
        "Kedua",
        "Ketiga",
        "Keempat",
        "Kelima"
      ],
      "answer": 3,
      "trick": "Penyediaan wadah kritik dan saran bagi masyarakat merupakan perwujudan dari kedaulatan rakyat dan pemenuhan hak berpendapat dalam sistem demokrasi, yang diatur dalam Sila Keempat Pancasila.",
      "trap": "Memilih opsi yang sama-sama bernada positif/normatif tetapi tidak menjawab esensi konsep yang ditanyakan soal."
    }
  ],
  "tkp-pelayanan": [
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
    },
    {
      "id": "mit26-tkp-pelayanan-138",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Pelayanan Publik (Berorientasi pelayanan)<br>Anda bertugas di loket pelayanan dan antrean warga sedang sangat padat. Seorang warga yang Anda kenal meminta dilayani lebih dahulu walau keperluannya tidak mendesak. Apa yang Anda lakukan?</p>",
      "options": [
        "Menjelaskan bahwa pelayanan mengikuti nomor antrean agar semua warga diperlakukan adil.",
        "Meminta warga lain memahami situasi warga tersebut agar pelayanan tetap berjalan tertib.",
        "Melayani warga tersebut secara singkat agar antrean tetap berjalan lancar dan tertib.",
        "Menyampaikan kepadanya bahwa Anda akan membantu sesuai alur pelayanan yang berlaku.",
        "Mengarahkan warga tersebut ke meja informasi agar tetap mendapatkan bantuan awal."
      ],
      "scores": [
        5,
        2,
        1,
        4,
        3
      ],
      "trick": "Dalam pelayanan publik, prinsip keadilan harus dijaga terutama saat antrean padat. Kedekatan pribadi tidak boleh memengaruhi urutan layanan karena hal itu dapat merusak kepercayaan masyarakat. Pilihan A paling tepat karena menjelaskan bahwa pelayanan mengikuti nomor antrean menunjukkan sikap adil, akuntabel, dan konsisten pada aturan sehingga semua warga diperlakukan setara, sehingga mendapat skor 5. Pilihan D juga b",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-140",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Pelayanan Publik (Berorientasi pelayanan)<br>Anda adalah gubernur baru. Banyak warga mengeluhkan kualitas jalan raya yang tidak bagus dan berlubang sehingga sering terjadi kecelakaan. Masyarakat berharap pemerintah segera memperbaiki kondisi ini. Apa langkah Anda?</p>",
      "options": [
        "Menugaskan tim teknis melakukan audit kualitas jalan dan mempublikasikan hasilnya kepada masyarakat.",
        "Mengajak dinas terkait dan pakar transportasi menyusun rencana perbaikan yang terukur.",
        "Membuka ruang dialog dengan beberapa warga untuk menampung laporan titik jalan yang berlubang.",
        "Mengadakan kampanye keselamatan berkendara kepada seluruh warga agar mereka lebih waspada dalam berkendara.",
        "Menyampaikan informasi perkembangan perbaikan jalan akan segera dilakukan jika mendapat arahan dari pusat."
      ],
      "scores": [
        4,
        5,
        3,
        2,
        1
      ],
      "trick": "Sebagai gubernur baru, Anda dituntut responsif terhadap keluhan masyarakat dengan langkah yang konkret, terukur, dan melibatkan pihak yang tepat agar perbaikan jalan tidak hanya cepat tetapi juga berkualitas. Pilihan B paling tepat karena mengajak dinas terkait dan pakar transportasi menyusun rencana perbaikan yang terukur menunjukkan kepemimpinan strategis, kolaboratif, dan berorientasi solusi sehingga masalah jalan",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-141",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Pelayanan Publik (Berorientasi pelayanan)<br>Dinas kesehatan akan mengadakan program pemeriksaan kesehatan gratis. Namun banyak warga lansia kesulitan mendaftar karena prosesnya berbasis digital. Anda adalah ASN yang terlibat dalam program ini. Apa yang Anda lakukan?</p>",
      "options": [
        "Mengajak kader kesehatan membantu lansia saat proses pendaftaran berlangsung.",
        "Menyediakan panduan sederhana tentang cara mendaftar program kesehatan.",
        "Mengumumkan jadwal pendaftaran melalui berbagai media informasi bagi masyarakat.",
        "Membuka meja bantuan khusus bagi lansia agar proses pendaftaran lebih mudah.",
        "Meminta para warga lansia untuk mempelajari alur pendaftran digital secara mandiri."
      ],
      "scores": [
        4,
        3,
        2,
        5,
        1
      ],
      "trick": "Dalam pelayanan publik, ASN harus memastikan setiap program dapat diakses oleh seluruh masyarakat termasuk kelompok rentan seperti lansia. Prinsip pelayanan yang baik menuntut adanya empati, kemudahan akses, serta solusi yang langsung membantu masyarakat dalam menggunakan layanan. Pilihan D paling tepat karena membuka meja bantuan khusus bagi lansia merupakan langkah yang paling langsung mengatasi kendala yang mereka",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-142",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Pelayanan Publik (Berorientasi pelayanan)<br>Anda adalah staf hotel. Seorang tamu menyampaikan keluhan karena kamar yang ditempatinya dinilai kurang bersih. Anda bukan petugas yang membersihkan kamar tersebut. Apa yang Anda lakukan?</p>",
      "options": [
        "Mencatat keluhan tamu sebagai bahan evaluasi pelayanan hotel di masa depan.",
        "Menjelaskan prosedur layanan kamar yang berlaku di hotel tempat Anda bekerja",
        "Meminta tamu tersebut untuk membayar biaya tambahan agar kamarnya dibersihkan ulang.",
        "Mendengarkan keluhan tamu dengan seksama lalu segera menghubungi tim housekeeping.",
        "Menawarkan bantuan langsung agar kamar tamu segera ditangani dengan cepat."
      ],
      "scores": [
        3,
        2,
        1,
        5,
        4
      ],
      "trick": "Pelayanan publik yang baik menuntut setiap petugas responsif terhadap keluhan meskipun masalah tersebut bukan berasal dari tugas langsungnya. Yang paling penting adalah mendengarkan dengan baik lalu mengupayakan solusi cepat agar pengguna layanan merasa dihargai. Pilihan D paling tepat karena mendengarkan keluhan tamu dengan seksama lalu segera menghubungi tim housekeeping menunjukkan sikap tanggap, profesional, dan ",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-143",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Pelayanan Publik (Berorientasi pelayanan)<br>Anda adalah kepala perpustakaan daerah yang ingin membuat program perpustakaan keliling. Namun Anda belum mengetahui jenis buku apa yang paling diminati warga. Apa yang Anda lakukan?</p>",
      "options": [
        "Mengikuti tren buku yang sedang banyak dibaca masyarakat.",
        "Menyediakan berbagai jenis buku populer sebagai koleksi awal perpustakaan keliling.",
        "Mengamati jenis buku yang sering dipinjam di perpustakaan daerah.",
        "Mengajak sekolah dan komunitas membaca berdiskusi tentang kebutuhan buku.",
        "Melakukan survei kepada warga untuk mengetahui minat baca mereka."
      ],
      "scores": [
        1,
        2,
        3,
        4,
        5
      ],
      "trick": "Dalam menyusun program pelayanan seperti perpustakaan keliling, langkah terbaik adalah memahami kebutuhan masyarakat terlebih dahulu agar program benar-benar tepat sasaran. Pelayanan yang baik tidak hanya berdasarkan asumsi petugas tetapi berdasarkan data kebutuhan warga. Pilihan E paling tepat karena melakukan survei kepada warga untuk mengetahui minat baca mereka merupakan langkah paling akurat dan partisipatif seh",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-144",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Pelayanan Publik (Berorientasi pelayanan)<br>Anda adalah petugas pelayanan di instansi daerah. Anda melihat banyak lansia menunggu antrean di lobi pelayanan sambil berdiri karena kursi tunggu terbatas. Beberapa terlihat kelelahan. Apa langkah yang Anda lakukan?</p>",
      "options": [
        "Mengatur ulang area tunggu agar tersedia lebih banyak tempat duduk bagi lansia.",
        "Menginformasikan estimasi waktu pelayanan agar warga dapat memperkirakan waktu tunggu.",
        "Menyarankan agar para lansia mengutus keluarganya yang lebih muda untuk mewakili antrean mereka.",
        "Mengusulkan penambahan kursi tunggu kepada pimpinan unit pelayanan.",
        "Mengatur prioritas tempat duduk bagi lansia dan warga yang membutuhkan."
      ],
      "scores": [
        4,
        2,
        1,
        5,
        3
      ],
      "trick": "Soal ini menguji kepekaan terhadap kenyamanan kelompok rentan dalam pelayanan publik. Tindakan terbaik adalah yang tidak hanya merespons kondisi sesaat tetapi juga memperbaiki fasilitas pelayanan agar lebih manusiawi dan berkelanjutan. Pilihan D paling tepat karena mengusulkan penambahan kursi tunggu kepada pimpinan unit pelayanan merupakan langkah yang menyentuh akar masalah dan berpotensi memberi dampak jangka panj",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-145",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Pelayanan Publik (Berorientasi pelayanan)<br>Anda adalah manajer perusahaan yang menjalankan proyek yang mendapat banyak kritik dari masyarakat. Warga meminta penjelasan langsung tentang dampak proyek tersebut. Apa yang Anda lakukan?</p>",
      "options": [
        "Mengumpulkan masukan masyarakat terlebih dahulu sebelum memberikan penjelasan resmi.",
        "Meminta pihak independen menilai dampak proyek lalu menyampaikan hasilnya kepada publik.",
        "Tetap melanjutkan proyek sesuai rencana tanpa menanggapi kritik yang berasal dari masyarakat.",
        "Mengadakan pertemuan dengan masyarakat untuk mendengar dan menjelaskan proyek secara transparan.",
        "Menyampaikan perkembangan proyek secara berkala melalui media resmi perusahaan untuk keterbukaan."
      ],
      "scores": [
        3,
        2,
        1,
        5,
        4
      ],
      "trick": "Ketika proyek mendapat kritik dari masyarakat, sikap pelayanan yang tepat adalah terbuka, mau mendengar, dan menjelaskan kebijakan secara langsung agar kepercayaan publik tetap terjaga. Transparansi dan dialog menjadi kunci utama. Pilihan D paling tepat karena mengadakan pertemuan dengan masyarakat untuk mendengar dan menjelaskan proyek secara transparan menunjukkan keterbukaan, tanggung jawab, dan kesediaan membangu",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-146",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Pelayanan Publik (Akuntabel)<br>Anda adalah calon ASN yang ingin menjaga integritas dalam memberikan pelayanan kepada masyarakat. Anda memahami bahwa setiap keputusan harus sesuai aturan dan etika. Apa yang Anda lakukan?</p>",
      "options": [
        "Mempelajari aturan pelayanan publik secara mendalam agar keputusan yang diambil tepat.",
        "Mengikuti pelatihan etika pelayanan untuk memperkuat pemahaman dalam bekerja.",
        "Menjadikan aturan dan etika sebagai dasar utama dalam setiap tindakan pelayanan.",
        "Membentuk forum diskusi internal untuk membahas penerapan aturan pelayanan.",
        "Menyampaikan pelanggaran aturan kepada pihak yang berwenang untuk ditindaklanjuti."
      ],
      "scores": [
        4,
        3,
        5,
        2,
        1
      ],
      "trick": "Integritas dalam pelayanan publik tidak cukup hanya dipahami sebagai pengetahuan tentang aturan tetapi harus diwujudkan dalam setiap keputusan dan tindakan kerja. Pelayanan yang berintegritas berarti menjadikan aturan dan etika sebagai landasan utama dalam melayani. Pilihan C paling tepat karena menjadikan aturan dan etika sebagai dasar utama dalam setiap tindakan pelayanan menunjukkan konsistensi moral dan profesion",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-147",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Pelayanan Publik (Berorientasi pelayanan)<br>Anda adalah sukarelawan di yayasan sosial yang membantu anak-anak kurang mampu. Anda ingin memastikan kegiatan yang dilakukan benar-benar bermanfaat bagi masyarakat. Apa yang Anda lakukan?</p>",
      "options": [
        "Memilih kegiatan yang sesuai dengan kemampuan agar dapat membantu secara maksimal.",
        "Melakukan evaluasi secara berkala untuk melihat dampak kegiatan terhadap masyarakat.",
        "Mengajak lebih banyak orang terlibat agar bantuan yang diberikan semakin luas.",
        "Berdiskusi dengan masyarakat untuk menyesuaikan kegiatan dengan kebutuhan mereka.",
        "Menyusun laporan kegiatan sebagai bahan perbaikan program yang akan datang."
      ],
      "scores": [
        1,
        5,
        2,
        4,
        3
      ],
      "trick": "Agar kegiatan sosial benar-benar bermanfaat bagi masyarakat, diperlukan evaluasi dampak sehingga program tidak hanya terlihat baik di permukaan tetapi benar-benar memberi hasil yang berarti. Pelayanan yang baik harus berbasis kebutuhan dan hasil nyata. Pilihan B paling tepat karena melakukan evaluasi secara berkala untuk melihat dampak kegiatan terhadap masyarakat memungkinkan yayasan menilai efektivitas program dan ",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-158",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Anti Radikalisme (Harmonis)<br>Saat terjadi aksi demonstrasi, seorang peserta terlihat hampir pingsan. Ketika Anda mencoba membantu, beberapa demonstran menghalangi karena suasana sedang memanas. Anda adalah petugas keamanan di lokasi tersebut. Apa yang Anda lakukan?</p>",
      "options": [
        "Meminta bantuan tim kesehatan yang bertugas di lokasi aksi untuk segera membantu peserta tersebut.",
        "Mengingatkan massa bahwa keselamatan peserta merupakan prioritas bersama.",
        "Menunggu hingga aksi demonstrasi selesai untuk mengambil tindakan agar tidak menimbulkan risiko.",
        "Tetap memberikan pertolongan dengan pendekatan persuasif agar situasi tetap kondusif.",
        "Mengajak koordinator demonstrasi membantu membuka jalan untuk evakuasi peserta tersebut."
      ],
      "scores": [
        3,
        2,
        1,
        4,
        5
      ],
      "trick": "Dalam situasi demonstrasi yang memanas, petugas keamanan tetap harus memprioritaskan keselamatan manusia sekaligus menjaga ketertiban situasi. Pendekatan persuasif dan koordinasi menjadi langkah yang paling tepat. Pilihan E paling tepat karena mengajak koordinator demonstrasi membantu membuka jalan untuk evakuasi menunjukkan kemampuan koordinasi dan komunikasi yang baik sehingga pertolongan dapat diberikan tanpa memi",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-170",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Jejaring Kerja (Harmonis)<br>Anda bekerja dalam tim yang terdiri dari anggota dari berbagai daerah dengan kebiasaan kerja yang berbeda. Perbedaan cara berkomunikasi dan menyelesaikan pekerjaan sering menimbulkan kesalahpahaman kecil. Apa yang Anda lakukan?</p>",
      "options": [
        "Mengajak tim menyepakati cara kerja bersama agar perbedaan tidak mengganggu pekerjaan.",
        "Berusaha memahami gaya kerja masing-masing anggota sebelum menentukan cara berkoordinasi.",
        "Mengamati dinamika tim yang terbentuk terlebih dahulu sebelum terlibat lebih jauh dalam interaksi.",
        "Fokus menyelesaikan tugas dan target pribadi agar pekerjaan tetap selesai secara efektif.",
        "Menyesuaikan cara komunikasi Anda agar lebih mudah diterima oleh anggota tim."
      ],
      "scores": [
        5,
        4,
        2,
        1,
        3
      ],
      "trick": "Dalam tim yang anggotanya berasal dari berbagai daerah, perbedaan cara komunikasi dan budaya kerja merupakan hal yang wajar. Oleh karena itu diperlukan kesepakatan bersama agar koordinasi berjalan lebih efektif. Pilihan A paling tepat karena mengajak tim menyepakati cara kerja bersama membantu menciptakan standar komunikasi yang disepakati semua anggota sehingga perbedaan latar belakang tidak mengganggu kerja tim, se",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-171",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Jejaring Kerja (Harmonis)<br>Anda adalah supervisor di sebuah kantor. Pada hari tertentu ada peraturan bahwa pegawai diminta memakai batik sebagai bentuk penghargaan terhadap budaya nasional. Namun ada satu pegawai yang tidak bersedia mengikuti kebiasaan tersebut. Apa yang Anda lakukan?</p>",
      "options": [
        "Mengingatkan kembali kesepakatan dan peraturan yang berlaku di lingkungan kerja.",
        "Mengamati situasi sambil melihat respons pegawai lain terhadap kebijakan tersebut.",
        "Membiarkan keputusan tersebut karena tidak berkaitan langsung dengan pekerjaan.",
        "Mengajak pegawai tersebut berbicara dan mencari solusi yang saling menghargai.",
        "Menjelaskan tujuan penggunaan batik sebagai bentuk penghargaan terhadap budaya."
      ],
      "scores": [
        3,
        2,
        1,
        4,
        5
      ],
      "trick": "Dalam lingkungan kerja, kebijakan penggunaan batik sebagai bentuk penghargaan terhadap budaya nasional memiliki tujuan membangun kebersamaan dan identitas organisasi. Sebagai supervisor, pendekatan yang edukatif dan komunikatif lebih efektif daripada sekadar menegur. Pilihan E paling tepat karena menjelaskan tujuan penggunaan batik sebagai bentuk penghargaan terhadap budaya membantu pegawai memahami makna kebijakan t",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-172",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Jejaring Kerja (Kolaboratif)<br>Anda pernah menjadi pengurus OSIS saat sekolah. Dalam suatu kegiatan besar, beberapa anggota memiliki ide berbeda tentang konsep acara yang akan dibuat. Diskusi menjadi cukup panjang karena semua merasa idenya paling tepat. Apa yang Anda lakukan?</p>",
      "options": [
        "Memilih ide yang paling cepat dan realistis untuk dilaksanakan agar kegiatan segera berjalan.",
        "Mengajak anggota tim menyusun kelebihan setiap ide lalu memilih konsep terbaik bersama.",
        "Menggabungkan beberapa ide yang memungkinkan agar semua pihak merasa dilibatkan.",
        "Meminta anggota menyampaikan alasan dari setiap ide yang diusulkan secara bergantian.",
        "Mengarahkan diskusi yang sedang berlangsung agar tidak keluar dari tujuan kegiatan."
      ],
      "scores": [
        1,
        5,
        4,
        3,
        2
      ],
      "trick": "Dalam kerja tim, perbedaan ide merupakan hal yang wajar dan dapat menjadi kekuatan jika dikelola dengan baik. Tujuan diskusi bukan menentukan siapa yang benar, tetapi menemukan konsep terbaik melalui pertimbangan bersama. Pilihan B paling tepat karena mengajak anggota tim menyusun kelebihan setiap ide lalu memilih konsep terbaik bersama membantu proses pengambilan keputusan yang objektif dan melibatkan semua anggota,",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-173",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Jejaring Kerja (Kolaboratif)<br>Anda bekerja dalam sebuah tim. Suatu hari seorang rekan tidak masuk kerja tanpa memberi kabar, padahal ia bertanggung jawab pada bagian penting proyek. Apa yang Anda lakukan?</p>",
      "options": [
        "Menunggu informasi lebih lanjut darinya sebelum mengambil langkah yang akan diambil.",
        "Menginformasikan situasi tersebut kepada pimpinan tim dan meminta solusi terbaik.",
        "Menghubunginya untuk memastikan kondisinya sekaligus menyesuaikan pembagian tugas tim.",
        "Mengajak tim berdiskusi agar pekerjaan tetap berjalan meskipun ada anggota yang tidak hadir.",
        "Menyelesaikan bagian pekerjaan yang memungkinkan dikerjakan untuk sementara waktu."
      ],
      "scores": [
        1,
        3,
        5,
        4,
        2
      ],
      "trick": "Pilihan terbaik adalah C karena menunjukkan kepedulian terhadap rekan kerja sekaligus menjaga kelangsungan kerja tim. Dengan menghubungi rekan tersebut, Anda dapat memastikan kondisinya terlebih dahulu, kemudian menyesuaikan pembagian tugas agar proyek tetap berjalan sesuai target. Langkah ini mencerminkan kemampuan membangun komunikasi, menjaga hubungan kerja yang baik, serta mengutamakan kepentingan tim, sehingga m",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-174",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Jejaring Kerja (Kolaboratif)<br>Anda adalah Ketua RT yang memimpin rapat warga tentang pembangunan fasilitas desa. Sebagian warga ingin membangun lapangan olahraga, sementara sebagian lain mengusulkan taman baca untuk anak-anak. Apa yang Anda lakukan?</p>",
      "options": [
        "Mengumpulkan pendapat warga untuk mengetahui prioritas utama masyarakat.",
        "Mengarahkan diskusi agar tetap berjalan tertib dan terfokus pada tujuan utama.",
        "Menunggu keputusan mayoritas karena hal tersebut akan lebih berdampak bagi warga.",
        "Mengajak warga menilai manfaat kedua usulan agar keputusan diambil bersama.",
        "Mengusulkan kemungkinan pembangunan bertahap sesuai kebutuhan warga."
      ],
      "scores": [
        3,
        2,
        1,
        5,
        4
      ],
      "trick": "Pilihan terbaik adalah D karena mengajak warga menilai manfaat dari kedua usulan sebelum mengambil keputusan bersama. Langkah ini mendorong musyawarah yang partisipatif, menghargai setiap pendapat, serta membangun kesepahaman sehingga keputusan yang dihasilkan lebih dapat diterima oleh seluruh warga. Pendekatan ini mencerminkan kemampuan membangun jejaring kerja melalui komunikasi, kolaborasi, dan pengambilan keputus",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-175",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Jejaring Kerja (Kolaboratif)<br>Anda ditempatkan dalam satu tim proyek dengan seorang rekan yang sangat tertutup dan jarang berbicara, padahal proyek tersebut membutuhkan koordinasi intensif. Apa yang Anda lakukan?</p>",
      "options": [
        "Membangun komunikasi secara bertahap agar ia merasa nyaman terlibat dalam kerja tim.",
        "Menyesuaikan cara kerja Anda dengan ritme komunikasinya agar tetap rukun dan sinergis.",
        "Fokus menyelesaikan bagian pekerjaan Anda sendiri terlebih dahulu agar proyek tetap berjalan.",
        "Mengajak berdiskusi tentang tugas proyek agar koordinasi menjadi lebih jelas.",
        "Menyampaikan perkembangan pekerjaan secara rutin agar ia tetap terhubung dengan tim."
      ],
      "scores": [
        5,
        2,
        1,
        4,
        3
      ],
      "trick": "Pilihan terbaik adalah A karena menunjukkan inisiatif membangun komunikasi secara bertahap agar rekan merasa nyaman untuk berinteraksi dan berkolaborasi dalam tim. Pendekatan ini tidak hanya membantu kelancaran koordinasi proyek, tetapi juga membangun hubungan kerja yang saling percaya sehingga kerja sama dapat berlangsung lebih efektif. Oleh karena itu, pilihan ini memperoleh skor 5. Pilihan D juga baik karena menga",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-190",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Profesionalisme (Kompeten)<br>Anda adalah seorang staf arsitektur di instansi pemerintah yang baru saja bergabung di bidang perencanaan pembangunan. Anda ditugaskan menyusun rancangan konsep gedung rumah sakit inklusif yang sangat penting untuk meningkatkan pelayanan publik kepada seluruh masyarakat. Proyek ini kompleks dan menjadi tolok ukur kinerja Anda di instansi. Bagaimana Anda menangani tugas ini ….</p>",
      "options": [
        "Saya mempelajari referensi desain rumah sakit inklusif, berdiskusi dengan tim dan meminta masukan dari pihak terkait seperti dinas kesehatan dan penyandang disabilitas agar rancangan benar-benar sesuai kebutuhan.",
        "Saya menyusun rancangan sendiri sebaik mungkin berdasarkan pengetahuan yang saya miliki agar proyek bisa cepat selesai dan menunjukkan kemampuan saya.",
        "Saya meminta senior saya untuk memberikan contoh proyek serupa dan mengikuti format yang sudah ada agar tidak terjadi kesalahan.",
        "Karena saya masih baru, saya menyerahkan tugas ini kepada rekan yang lebih berpengalaman dan menawarkan bantuan bila diperlukan.",
        "Saya mengajukan penjadwalan ulang waktu pengerjaan kepada atasan karena merasa belum siap mengemban tugas sepenting ini"
      ],
      "scores": [
        5,
        4,
        3,
        1,
        2
      ],
      "trick": "Pembahasan: Sikap profesional dan kompeten adalah melakukan pendekatan kolaboratif dan berbasis riset dengan melibatkan pemangku kepentingan untuk menghasilkan rancangan yang tepat sasaran. Opsi A paling tepat karena menunjukkan kesiapan belajar, kolaborasi, dan orientasi pada kebutuhan pengguna. Pilihan B mengandalkan pengetahuan sendiri tanpa konsultasi berisiko menghasilkan rancangan yang tidak sesuai. Pilihan C h",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-193",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Pelayanan Publik (Berorientasi pelayanan)<br>Anda adalah Kepala Dinas Sosial yang memiliki program kerja untuk memberikan bantuan sosial secara tepat sasaran kepada warga yang membutuhkan. Namun, Anda menyadari bahwa melakukan observasi langsung ke rumah-rumah warga adalah pekerjaan besar yang tidak mungkin dilakukan sendiri.<br>Di sisi lain, anggaran yang tersedia tidak memungkinkan penambahan personil baru untuk membantu program ini. Apa yang akan Anda lakukan ….</p>",
      "options": [
        "Membangun kerja sama dengan aparat desa, RT/RW, dan kader sosial setempat untuk membantu pendataan dan observasi di lapangan secara gotong royong dan sistematis.",
        "Menyederhanakan kriteria bantuan agar bisa memberikan bantuan secara massal tanpa observasi mendetail demi efisiensi waktu dan tenaga.",
        "Menginstruksikan staf yang ada untuk fokus pada wilayah prioritas terlebih dahulu dan melakukan pendataan bertahap sesuai kemampuan sumber daya.",
        "Meminta tambahan anggaran atau personil kepada atasan dengan alasan keterbatasan sumber daya agar program bisa dijalankan secara maksimal.",
        "Menggunakan teknologi seperti aplikasi pelaporan atau data online yang bisa diakses oleh warga dan pengurus setempat untuk mengumpulkan data kebutuhan bantuan."
      ],
      "scores": [
        5,
        1,
        3,
        2,
        4
      ],
      "trick": "Pembahasan: Sikap berorientasi pelayanan adalah mencari solusi kreatif dan kolaboratif dengan melibatkan pemangku kepentingan untuk mengatasi keterbatasan sumber daya. Opsi A paling tepat karena membangun kerja sama dengan aparat desa dan kader sosial merupakan solusi yang berkelanjutan, partisipatif, dan tidak memerlukan tambahan anggaran. Pilihan B menyederhanakan kriteria dapat mengurangi ketepatan sasaran. Piliha",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-194",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Pelayanan Publik (Berorientasi pelayanan)<br>Anda adalah seorang bupati yang sedang menjalankan program prioritas untuk memberantas kawasan kumuh di wilayah Anda termasuk di bantaran sungai. Namun, Anda menghadapi tantangan besar karena kawasan tersebut dihuni oleh warga berpenghasilan rendah dan padat penduduk. Di satu sisi, kawasan kumuh harus ditata demi kepentingan kesehatan, lingkungan, dan keindahan kota. Di sisi lain, Anda tetap harus melindungi hak dan kesejahteraan warga serta menjaga kualitas pelayanan publik. Apa yang akan Anda lakukan ….</p>",
      "options": [
        "Meminta bantuan pemerintah provinsi dan pusat untuk menyediakan anggaran dan program bantuan sosial agar proses relokasi dan penataan kawasan kumuh bisa berjalan lebih cepat.",
        "Mengidentifikasi wilayah kumuh yang paling mendesak ditangani lalu menyusun skala prioritas penataan sambil mempersiapkan solusi jangka panjang bagi kawasan lainnya.",
        "Mengadakan dialog dan sosialisasi kepada warga bantaran sungai untuk menjelaskan program penataan kawasan sekaligus menyiapkan relokasi yang layak dengan fasilitas memadai.",
        "Menjalankan program penggusuran secara bertahap agar tidak menimbulkan konflik besar dan berkomitmen memperbaiki kondisi lingkungan kota.",
        "Memprioritaskan program lain terlebih dahulu karena mengatasi kawasan kumuh terlalu sensitif dan sulit dilakukan dalam waktu dekat."
      ],
      "scores": [
        3,
        4,
        5,
        2,
        1
      ],
      "trick": "Pembahasan: Sikap berorientasi pelayanan publik adalah mengedepankan dialog dan partisipasi masyarakat dalam setiap program yang berdampak pada kehidupan warga, serta memastikan hak-hak mereka terlindungi. Opsi C paling tepat karena mengedepankan komunikasi, sosialisasi, dan penyiapan relokasi yang layak, yang mencerminkan pelayanan yang humanis dan berkeadilan. Pilihan A meminta bantuan pemerintah lain merupakan lan",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-195",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Pelayanan Publik (Berorientasi pelayanan)<br>Anda adalah seorang psikolog yang sedang menjalani sesi konsultasi dengan pasien yang terlihat sangat menderita dan tertekan. Namun, pasien kesulitan untuk menceritakan semua keluhannya secara terbuka.<br>Sebagai psikolog, apa yang akan Anda lakukan ….</p>",
      "options": [
        "Menjelaskan kepada pasien bahwa kejujuran dan keterbukaan sangat penting dalam proses terapi sambil menawarkan waktu lebih banyak jika pasien belum siap berbicara secara penuh.",
        "Memberikan suasana yang nyaman dan aman, bersikap sabar serta menggunakan pertanyaan terbuka untuk membantu pasien mulai menceritakan perasaannya secara bertahap.",
        "Menghentikan sesi dan meminta pasien untuk datang kembali ketika sudah siap menceritakan lebih banyak.",
        "Mengajak pasien melakukan aktivitas relaksasi atau latihan pernapasan agar bisa lebih tenang sebelum mencoba berbicara lebih dalam.",
        "Memberikan saran singkat dan langsung terkait masalah yang mungkin dialami pasien meski pasien belum sepenuhnya terbuka."
      ],
      "scores": [
        4,
        5,
        1,
        3,
        2
      ],
      "trick": "Pembahasan: Dalam pelayanan kesehatan mental, pendekatan yang berorientasi pada pasien adalah menciptakan lingkungan yang aman dan nyaman serta menggunakan teknik komunikasi yang mendukung keterbukaan secara bertahap. Opsi B paling tepat karena menekankan pada penciptaan suasana yang kondusif dan pendekatan yang sabar serta empatik. Pilihan A menjelaskan pentingnya keterbukaan adalah langkah baik, namun kurang fokus ",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-196",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Pelayanan Publik (Berorientasi pelayanan)<br>Anda baru saja menerima laporan bahwa banyak sekolah, terutama di wilayah tertentu tidak memiliki sarana belajar pendukung seperti perpustakaan, ruang kegiatan siswa, dan lapangan untuk kegiatan ekstrakurikuler. Kondisi ini berdampak pada rendahnya kualitas pembelajaran dan hasil belajar siswa. Sebagai kepala dinas, Anda dituntut untuk segera menindaklanjuti masalah ini secara menyeluruh. Apa yang akan Anda lakukan ….</p>",
      "options": [
        "Menginstruksikan seluruh kepala sekolah untuk mengusulkan kebutuhan masing-masing sekolah dan mengkompilasi semua usulan untuk dibahas dalam perencanaan anggaran berikutnya.",
        "Mengunjungi langsung beberapa sekolah terdampak untuk memahami kondisi di lapangan lalu melaporkan hasilnya ke kepala daerah untuk mendukung anggaran penambahan sarana.",
        "Memetakan kondisi sekolah-sekolah yang mengalami kekurangan sarana lalu menyusun program prioritas pembangunan dan pengadaan sarana secara bertahap sesuai tingkat urgensi.",
        "Fokus terlebih dahulu pada sekolah-sekolah unggulan agar prestasi siswa di tingkat provinsi atau nasional bisa meningkat lalu menyusul sekolah lainnya.",
        "Memberi himbauan kepada sekolah untuk memaksimalkan fasilitas seadanya terlebih dahulu karena anggaran saat ini sangat terbatas."
      ],
      "scores": [
        3,
        4,
        5,
        2,
        1
      ],
      "trick": "Pembahasan: Sikap berorientasi pelayanan publik adalah melakukan pemetaan masalah secara menyeluruh, menyusun prioritas berdasarkan urgensi, dan merencanakan solusi secara bertahap untuk memastikan keadilan dan efektivitas. Opsi C paling tepat karena menunjukkan pendekatan yang sistematis, terukur, dan berkeadilan. Pilihan A menginstruksikan usulan tanpa pemetaan terlebih dahulu dapat menghasilkan data yang tidak aku",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-197",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Pelayanan Publik (Berorientasi pelayanan)<br>Anda adalah seorang relawan yang bertugas membantu pengaturan lalu lintas menjelang perayaan Natal dan Tahun Baru. Situasi di lapangan sangat padat dan melelahkan. Banyak pengendara terjebak macet mulai kehilangan kesabaran bahkan ada yang melontarkan kemarahan kepada Anda dan petugas lain.<br>Di sisi lain, Anda juga sudah merasa lelah secara fisik dan mental karena bertugas berjam-jam di bawah terik matahari. Apa yang akan Anda lakukan ….</p>",
      "options": [
        "Tetap bersikap tenang dan berusaha menenangkan warga yang emosi sambil terus mengatur lalu lintas sebaik mungkin demi kelancaran bersama.",
        "Mencoba menjauh sejenak dari titik kemacetan untuk menenangkan diri karena merasa sangat lelah dan khawatir tidak bisa mengendalikan emosi.",
        "Mengabaikan warga yang marah karena Anda merasa sudah cukup lelah dan tidak wajib melayani kemarahan mereka sebagai relawan.",
        "Mengajak rekan sesama relawan untuk berbagi tugas secara bergiliran agar bisa istirahat sejenak dan menjaga kondisi tetap stabil dalam menghadapi situasi padat.",
        "Membalas kemarahan warga dengan memberikan penjelasan tegas bahwa kemacetan bukan salah Anda dan Anda hanya membantu sebagai relawan."
      ],
      "scores": [
        5,
        3,
        1,
        4,
        2
      ],
      "trick": "Pembahasan: Sikap berorientasi pelayanan adalah tetap tenang dan profesional dalam menghadapi situasi sulit, serta mengutamakan kepentingan masyarakat di atas kepenatan pribadi. Opsi A paling tepat karena menunjukkan ketenangan, empati, dan komitmen terhadap tugas. Pilihan B menjauh untuk menenangkan diri adalah langkah yang dapat dimengerti, namun dapat mengurangi efektivitas pelayanan. Pilihan C mengabaikan warga m",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-203",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Sosial Budaya (Harmonis)<br>Anda adalah seorang tenaga kesehatan yang ditugaskan untuk melayani masyarakat di daerah terpencil. Namun, sesampainya di sana, Anda mengalami kesulitan besar karena tidak memahami bahasa lokal yang digunakan warga. Sementara itu, kebutuhan layanan kesehatan sangat mendesak dan tidak memungkinkan jika Anda harus mempelajari bahasa mereka terlebih dahulu sebelum mulai memberikan pelayanan. Apa yang akan Anda lakukan ….</p>",
      "options": [
        "Mencari bantuan dari warga lokal atau tokoh masyarakat setempat yang bisa berperan sebagai penerjemah agar komunikasi dengan pasien tetap bisa berjalan dengan baik.",
        "Mengupayakan agar warga datang bersama keluarga atau kerabat yang bisa sedikit berbicara bahasa Indonesia agar komunikasi dapat terbantu.",
        "Menunda pelayanan hingga Anda mempelajari beberapa kosakata dasar yang berkaitan dengan kesehatan agar tidak terjadi kesalahpahaman dalam penanganan.",
        "Menyampaikan kepada atasan bahwa Anda tidak dapat menjalankan tugas karena kendala bahasa, dan meminta agar digantikan oleh orang lain yang lebih sesuai.",
        "Menggunakan alat bantu visual atau media non-verbal (gambar, gerakan tangan, ekspresi) untuk memahami keluhan pasien dan memberi penjelasan sederhana."
      ],
      "scores": [
        5,
        3,
        2,
        1,
        4
      ],
      "trick": "Pembahasan: Sikap harmonis dalam pelayanan di daerah dengan perbedaan budaya adalah memanfaatkan kearifan lokal dan melibatkan tokoh masyarakat untuk menjembatani komunikasi. Opsi A paling tepat karena mencari bantuan penerjemah dari warga lokal merupakan solusi cepat dan efektif yang juga membangun hubungan baik dengan masyarakat. Pilihan B mengandalkan keluarga pasien dapat membatasi akses. Pilihan C menunda pelaya",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-206",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Teknologi Informasi dan Komunikasi (Adaptif)<br>Atasan Anda adalah orang yang cerdas dan selalu menunjukkan kinerja yang luar biasa, tetapi masih menggunakan cara-cara lama dalam bekerja. Sementara itu, perkembangan teknologi terus menghadirkan berbagai inovasi yang dapat mempermudah pekerjaan. Apa yang akan Anda lakukan dalam situasi tersebut?</p>",
      "options": [
        "Perubahan menggunakan teknologi baru akan membuat perusahaan tidak stabil karena akan mengubah sistem yang sudah berjalan dengan baik",
        "Tidak terlalu memikirkan hal itu yang penting perusahaan tetap berjalan lancar",
        "Berinisiatif mengatakan kepada pimpinan agar lebih baik belajar menggunakan teknologi baru untuk menunjang pekerjaan",
        "Mengoordinasi rekan-rekan untuk mengatakan kepada pimpinan agar lebih baik menggunakan teknologi baru",
        "Membiarkan saja yang terpenting kinerja atasan bagus dan dapat menjalankan pekerjaan dengan baik"
      ],
      "scores": [
        1,
        3,
        5,
        4,
        2
      ],
      "trick": "Pembahasan: Sikap adaptif dalam menghadapi perkembangan teknologi adalah berinisiatif untuk menyampaikan saran konstruktif kepada atasan tentang manfaat teknologi baru tanpa merendahkan cara kerja yang ada. Opsi C paling tepat karena menunjukkan inisiatif pribadi dan komunikasi yang hormat. Pilihan A menunjukkan resistensi terhadap perubahan. Pilihan B dan E menunjukkan sikap pasif. Pilihan D mengkoordinasi rekan unt",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-210",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Teknologi Informasi dan Komunikasi (Adaptif)<br>Anda adalah seorang pegawai yang bertugas mengelola<br>marketplace<br>online. Saat terjadi lonjakan pesanan, Anda merasa kewalahan karena harus menjawab pesan pelanggan dalam waktu cepat sementara tidak ada rekan yang bisa membantu. Sebenarnya, Anda mengetahui bahwa sistem<br>marketplace<br>memiliki fitur pesan otomatis berbasis AI untuk membantu membalas pesan awal, tetapi Anda belum pernah menggunakannya dan tidak ada SDM lain yang bisa mengajari secara langsung. Apa yang akan Anda lakukan dalam kondisi ini ….</p>",
      "options": [
        "Menghubungi layanan bantuan atau customer service platform marketplace untuk meminta panduan resmi dalam mengaktifkan fitur pesan otomatis tersebut.",
        "Menonaktifkan kolom pesan sementara waktu untuk fokus memproses pesanan dengan harapan pelanggan akan tetap bersabar.",
        "Mencari tahu cara menggunakan fitur pesan otomatis AI secara mandiri melalui panduan atau sumber online lalu segera mengaktifkannya untuk membantu menjawab pesan pelanggan dengan cepat.",
        "Menunda membalas pesan hingga orderan selesai diproses karena merasa belum siap menggunakan fitur baru dan takut membuat kesalahan.",
        "Mengandalkan kemampuan pribadi sekuat mungkin untuk tetap menjawab satu per satu walau harus bekerja lebih lama dan melelahkan demi menjaga kualitas pelayanan."
      ],
      "scores": [
        4,
        2,
        5,
        1,
        3
      ],
      "trick": "Pembahasan: Sikap adaptif dalam menghadapi tekanan kerja dan teknologi adalah mencari solusi mandiri dengan memanfaatkan sumber daya yang tersedia, seperti belajar secara otodidak melalui panduan online. Opsi C paling tepat karena menunjukkan inisiatif, kemandirian, dan orientasi pada efektivitas pelayanan. Pilihan A menghubungi layanan bantuan adalah langkah baik, namun memerlukan waktu. Pilihan B menonaktifkan pesa",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-211",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Jejaring Kerja (Kolaboratif)<br>Anda adalah anggota dari sebuah divisi kerja yang bertugas menyelesaikan suatu proyek. Anda cukup kompeten dan berusaha memberikan hasil terbaik. Namun, ada salah satu rekan yang kurang kompeten dan hasil kerjanya sering tidak memenuhi standar. Padahal, penilaian proyek dilakukan secara kelompok. Setiap kali Anda mencoba menyampaikan masukan atau evaluasi, rekan tersebut sulit menerima dan cenderung defensif. Apa yang akan Anda lakukan ….</p>",
      "options": [
        "Terus menjaga komunikasi yang baik dengan rekan tersebut dan mencari pendekatan yang lebih halus untuk memberi masukan sambil tetap membantu menyempurnakan bagian pekerjaannya demi hasil tim yang optimal.",
        "Menyampaikan kondisi ini kepada atasan atau koordinator tim secara profesional agar bisa mendapat arahan atau intervensi yang lebih netral.",
        "Mengurangi interaksi dengan rekan tersebut dan lebih fokus pada bagian tugas Anda agar tidak terbebani dan tetap bisa menunjukkan performa pribadi.",
        "Mengerjakan bagian rekan tersebut secara diam-diam agar hasil akhir tim tetap bagus dan tidak terkena dampak penilaian buruk.",
        "Terus menekan rekan tersebut agar berubah dan mengingatkan bahwa ia menjadi beban tim jika tidak meningkatkan kualitas kerjanya."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Pembahasan: Sikap kolaboratif adalah membangun komunikasi yang konstruktif dan empatik, serta mencari pendekatan yang tepat untuk membantu rekan kerja berkembang tanpa menimbulkan konflik. Opsi A paling tepat karena menunjukkan upaya untuk menjaga komunikasi baik dan membantu perbaikan dengan pendekatan halus. Pilihan B melaporkan ke atasan adalah langkah profesional, namun dapat mengurangi kesempatan perbaikan inter",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-212",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Jejaring Kerja (Kolaboratif)<br>Anda adalah seorang dosen yang ingin membuat<br>podcast<br>pembelajaran bagi mahasiswa dengan memanfaatkan ruang laboratorium di kampus. Anda berencana mengundang beberapa dosen ahli sesuai materi yang akan disampaikan agar konten<br>podcast<br>berkualitas dan bermanfaat. Selain sebagai media pembelajaran, Anda berharap<br>podcast<br>ini juga menjadi kegiatan positif yang bisa dikelola oleh himpunan mahasiswa program studi. Apa yang akan Anda lakukan agar rencana ini bisa terwujud ….</p>",
      "options": [
        "Menghubungi dosen-dosen ahli terlebih dahulu untuk memastikan kesediaan mereka, kemudian berkoordinasi dengan himpunan mahasiswa agar mereka bisa mengelola kegiatan podcast tersebut.",
        "Menyampaikan ide tersebut secara informal kepada himpunan mahasiswa dan dosen lain serta mulai merekam podcast secara sederhana di luar ruang lab agar cepat terealisasi.",
        "Membuat proposal kegiatan lengkap dengan tujuan, rencana penggunaan ruang lab, daftar narasumber, dan manfaat bagi mahasiswa, lalu mengajukan ke pimpinan fakultas dan himpunan mahasiswa untuk mendapat dukungan dan izin.",
        "Fokus pada membuat konten podcast secara individu dulu tanpa melibatkan dosen lain atau himpunan mahasiswa, agar lebih cepat selesai.",
        "Menunggu ada dana atau dukungan dari fakultas dulu sebelum memulai apapun agar tidak mengambil risiko sendiri."
      ],
      "scores": [
        4,
        3,
        5,
        2,
        1
      ],
      "trick": "Pembahasan: Sikap kolaboratif adalah merencanakan kegiatan secara terstruktur dengan melibatkan berbagai pihak dan membuat proposal formal untuk mendapatkan dukungan. Opsi C paling tepat karena menunjukkan pendekatan yang sistematis, komprehensif, dan menghargai prosedur. Pilihan A memastikan kesediaan dosen dan koordinasi dengan mahasiswa adalah langkah baik, namun belum mencakup perencanaan detail. Pilihan B pendek",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-213",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Jejaring Kerja (Kolaboratif)<br>Dalam tugas pertama, Anda diminta bekerja sama dengan seorang rekan kerja. Anda menilai bahwa rekan kerja Anda tersebut sangat pemalas dan susah diatur sehingga Anda malas untuk berhubungan baik langsung maupun tidak langsung. Di sisi lain, keberhasilan tugas sangat bergantung pada kerja sama dan kekompakan. Sikap yang paling tepat Anda lakukan adalah ….</p>",
      "options": [
        "Melakukan pekerjaan secara profesional dan membatasi interaksi hanya sebatas urusan pekerjaan",
        "Mengesampingkan penilaian pribadi dan tetap menjalin komunikasi yang baik demi kelancaran tugas",
        "Menggunakan jalur komunikasi formal seperti email agar interaksi tetap sopan dan terstruktur",
        "Meminta bantuan atasan untuk menjembatani agar komunikasi dan tugas tidak menimbulkan ketegangan langsung",
        "Berusaha menjalin hubungan baik terlebih dahulu agar komunikasi kerja ke depan lebih lancar dan bermanfaat untuk diri sendiri"
      ],
      "scores": [
        3,
        5,
        2,
        1,
        4
      ],
      "trick": "Pembahasan: Sikap kolaboratif adalah mengesampingkan penilaian subjektif dan tetap menjaga komunikasi yang baik untuk kepentingan pencapaian tujuan bersama. Opsi B paling tepat karena menunjukkan kedewasaan dalam bekerja dan fokus pada hasil tim. Pilihan A membatasi interaksi dapat menghambat kerja sama. Pilihan C komunikasi formal dapat mengurangi kehangatan hubungan kerja. Pilihan D meminta bantuan atasan dapat dia",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-214",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Jejaring Kerja (Harmonis)<br>Suatu perusahaan yang bergerak di bidang produksi barang tentunya harus dapat berinovasi agar produk-produknya bisa laris di pasaran. Maka, dalam rangka mengembangkan produk baru untuk perusahaan Anda, yang mungkin Anda lakukan sebagai pimpinan adalah ….</p>",
      "options": [
        "Menggelar rapat dan meminta untuk setiap karyawan menyumbang satu ide",
        "Menyerahkan mandat ini pada bawahan yang dianggap paling mampu",
        "Meminta pendapat seorang konsultan tentang bagaimana untuk mengembangkan produk yang bagus",
        "Mencari inspirasi sendiri di internet dan sosial media",
        "Mengevaluasi kekurangan produk lama agar tidak terulang lagi di produk baru"
      ],
      "scores": [
        5,
        2,
        1,
        3,
        4
      ],
      "trick": "Pembahasan: Sikap harmonis dan kolaboratif dalam memimpin adalah melibatkan seluruh tim dalam proses inovasi untuk mendapatkan beragam perspektif dan meningkatkan rasa memiliki. Opsi A paling tepat karena melibatkan semua karyawan dalam rapat dan meminta ide, yang mendorong partisipasi dan kolaborasi. Pilihan B menyerahkan mandat pada satu orang kurang inklusif. Pilihan C hanya mengandalkan konsultan tidak memanfaatk",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-215",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Jejaring Kerja (Harmonis)<br>Anda adalah seorang manajer yang dipercaya untuk mengontrol kinerja tim dan memastikan semua anggota bekerja sesuai aturan. Suatu hari, Anda mendapati seorang pegawai senior melakukan pelanggaran ringan dalam pekerjaan. Anda sudah beberapa kali memberikan peringatan secara lisan. Namun, ia terus mengulangi kesalahan yang sama. Setiap kali ditegur, ia menunjukkan sikap tidak terima dan hubungan kerja di tim menjadi tidak kondusif. Apa yang akan Anda lakukan ….</p>",
      "options": [
        "Melibatkan atasan langsung atau bagian HRD untuk menyelesaikan masalah ini secara formal agar tidak semakin mengganggu suasana kerja tim.",
        "Menegakkan aturan dengan memberikan teguran tertulis secara resmi sesuai prosedur organisasi sambil tetap membuka ruang komunikasi agar hubungan kerja tidak semakin memburuk.",
        "Menghindari konfrontasi dengan senior tersebut dan lebih memilih untuk fokus pada anggota tim lain yang bisa diajak kerja sama.",
        "Membiarkan saja selama pelanggaran tersebut tidak terlalu merugikan karena menegur bisa membuat suasana kerja makin buruk.",
        "Memberikan toleransi tambahan karena ia adalah senior sambil berharap ia akan menyadari sendiri kesalahannya tanpa perlu tindakan lebih lanjut."
      ],
      "scores": [
        4,
        5,
        2,
        1,
        3
      ],
      "trick": "Pembahasan: Sikap harmonis namun tegas dalam manajemen adalah menegakkan aturan sesuai prosedur tanpa merusak hubungan kerja, dengan tetap membuka ruang komunikasi. Opsi B paling tepat karena menunjukkan ketegasan dengan teguran tertulis sambil menjaga komunikasi. Pilihan A melibatkan atasan atau HRD dapat dianggap sebagai eskalasi yang berlebihan. Pilihan C menghindari konfrontasi menunjukkan kurangnya kepemimpinan.",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-216",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Jejaring Kerja (Kolaboratif)<br>Anda baru saja dipindahkan pada tim kerja yang ternyata memiliki kinerja bagus dalam bekerja. Tetapi semua anggota tim kerja tersebut kaku dalam bersosialisasi bahkan dengan sesama anggotanya. Sebagai anggota tim yang baru, bagaimana Anda menghadapi situasi tersebut?</p>",
      "options": [
        "Berusaha untuk melakukan musyawarah setiap ada tugas sehingga semua anggota dapat berkomunikasi dan aktif dalam tugas tersebut",
        "Tetap bekerja dengan tim baru tetapi bersosialisasi dengan tim lama karena mereka lebih luwes dan sudah akrab satu sama lainnya",
        "Mengusulkan kepada ketua tim supaya mengubah suasana tim kerja sehingga semua anggota dapat lebih sering berkomunikasi sehingga tidak akan canggung dengan sesama anggotanya",
        "Tetap bekerja dalam setiap menyelesaikan tugas tim karena lama-kelamaan semua anggota tim akan lebih terbuka dengan Anda",
        "Mengajak semua anggota tim supaya dapat aktif di dalam maupun di luar kegiatan tim sehingga diharapkan semua anggota dapat mudah bersosialisasi"
      ],
      "scores": [
        4,
        2,
        3,
        1,
        5
      ],
      "trick": "Pembahasan: Sikap kolaboratif dalam tim baru adalah membangun hubungan interpersonal dengan mengajak anggota tim untuk aktif berinteraksi baik di dalam maupun di luar kegiatan kerja. Opsi E paling tepat karena menunjukkan inisiatif untuk mencairkan suasana dan membangun keakraban. Pilihan A musyawarah setiap tugas adalah baik, namun belum menyentuh aspek sosial di luar tugas. Pilihan B tetap bersosialisasi dengan tim",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-217",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Jejaring Kerja (Kolaboratif)<br>Anda adalah seorang pengusaha yang menjalankan usaha yang membutuhkan beberapa alat dan bahan dari penjual lain sebagai bahan baku atau pendukung produksi. Untuk menjaga kelangsungan usaha dan mencari keuntungan, Anda ingin membangun hubungan kerja sama yang baik dan saling menguntungkan dengan para penjual tersebut. Bagaimana Anda akan memanfaatkan hubungan kolaboratif ini agar usaha Anda memperoleh keuntungan maksimal ….</p>",
      "options": [
        "Membandingkan penjual lain secara rutin agar selalu mendapatkan penawaran terbaik sekaligus menjaga hubungan baik dengan beberapa penjual utama.",
        "Membangun komunikasi, melakukan negosiasi harga dan kualitas produk, serta menjaga hubungan jangka panjang agar dapat memperoleh harga kompetitif dan pelayanan terbaik.",
        "Membeli alat dan bahan secara langsung tanpa negosiasi agar hubungan tetap harmonis dan tidak menimbulkan konflik.",
        "Fokus hanya pada usaha sendiri tanpa terlalu memikirkan hubungan dengan penjual karena fokus utama adalah produksi.",
        "Menjalin kerja sama eksklusif dengan satu penjual agar mendapat prioritas dan potongan harga khusus."
      ],
      "scores": [
        4,
        5,
        2,
        1,
        3
      ],
      "trick": "Pembahasan: Sikap kolaboratif dalam bisnis adalah membangun komunikasi dan negosiasi yang sehat untuk hubungan jangka panjang yang saling menguntungkan. Opsi B paling tepat karena menunjukkan pendekatan yang berorientasi pada kemitraan dan keberlanjutan. Pilihan A membandingkan penjual secara rutin dapat merusak hubungan. Pilihan C tanpa negosiasi dapat merugikan secara finansial. Pilihan D mengabaikan hubungan denga",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-226",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Pelayanan Publik (Berorientasi pelayanan)<br>Sebagai bagian dari tim humas di sebuah instansi pemerintah, Anda menerima keluhan dari masyarakat yang disebarluaskan oleh seorang content creator di media sosial. Video tersebut menunjukkan bahwa pelayanan di instansi Anda dianggap lambat dan kurang responsif. Keluhan tersebut menjadi viral, sehingga menimbulkan kritik tajam dari masyarakat. Tindakan Anda sebagai tim humas adalah ....</p>",
      "options": [
        "Mengabaikan video tersebut karena menganggap opini di media sosial tidak selalu mencerminkan kondisi yang sebenarnya",
        "Segera membuat klarifikasi resmi bahwa pelayanan telah sesuai standar operasional prosedur agar opini publik tidak semakin berkembang",
        "Melakukan evaluasi internal, menyusun pernyataan resmi yang terbuka, serta menyampaikan komitmen perbaikan kepada masyarakat",
        "Mengevaluasi dan menginstruksikan pegawai untuk lebih berhati-hati dalam memberikan pelayanan, agar tidak kembali menjadi sorotan publik",
        "Menghubungi content creator tersebut untuk meminta penjelasan lebih lanjut dan meminta maaf atas ketidaknyamanan dari pelayanan yang diberikan"
      ],
      "scores": [
        1,
        3,
        5,
        4,
        2
      ],
      "trick": "Berorientasi pelayanan merupakan sikap yang menempatkan kepuasan dan kebutuhan masyarakat sebagai prioritas utama dalam setiap tindakan. Dalam menangani keluhan publik, pendekatan yang paling tepat adalah menggabungkan responsivitas, transparansi, dan komitmen perbaikan. Opsi C adalah tindakan paling tepat karena mencakup tiga elemen penting: evaluasi internal untuk mengidentifikasi akar masalah, pernyataan resmi yan",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-227",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Pelayanan Publik (Berorientasi pelayanan)<br>Anda bekerja di bagian pelayanan administrasi kependudukan. Pada suatu hari, seorang pejabat daerah datang dan meminta untuk dilayani di luar antrean karena memiliki jadwal yang sangat padat. Di sisi lain, terdapat banyak masyarakat yang telah menunggu sejak pagi. Sikap Anda adalah ....</p>",
      "options": [
        "Tetap melayani sesuai nomor antrean dengan memberikan penjelasan khusus kepada pejabat tersebut agar tidak menimbulkan perdebatan",
        "Meminta rekan kerja untuk menggantikan posisi Anda sementara Anda membantu pejabat tersebut agar situasi tetap kondusif",
        "Segera melayani pejabat tersebut agar urusannya cepat selesai mengingat kedudukannya dan keterbatasan waktunya",
        "Mengabaikan permintaan pejabat tersebut dan tetap fokus melayani masyarakat sesuai nomor antrean",
        "Menjelaskan dengan sopan bahwa pelayanan dilakukan sesuai antrean dan menawarkan alternatif solusi sesuai kebijakan resmi yang berlaku"
      ],
      "scores": [
        4,
        2,
        1,
        3,
        5
      ],
      "trick": "Prinsip pelayanan publik yang adil menuntut perlakuan yang setara kepada seluruh masyarakat tanpa diskriminasi. Namun, dalam praktiknya, pelayanan juga perlu mempertimbangkan situasi khusus dengan tetap berpegang pada aturan yang berlaku. Opsi E adalah tindakan paling tepat karena menjaga prinsip keadilan dengan menjelaskan kebijakan antrean, tetap bersikap sopan, dan menawarkan alternatif solusi dalam koridor aturan",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-228",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Pelayanan Publik (Berorientasi pelayanan)<br>Anda bekerja di unit layanan publik. Suatu hari, seorang warga datang dengan nada tinggi dan mengeluhkan lambatnya pelayanan. Warga tersebut membandingkan layanan di tempat Anda dengan instansi lain yang menurutnya lebih cepat. Dalam situasi ini, sikap Anda adalah ....</p>",
      "options": [
        "Mendekati warga tersebut dan menjelaskan bahwa keterlambatan terjadi karena volume pelayanan sedang tinggi, serta meminta pengertian agar tetap menjaga ketertiban bersama",
        "Mendengarkan keluhan warga tersebut secara langsung, mengucapkan terima kasih atas masukannya, lalu menjelaskan kondisi yang terjadi serta memastikan pelayanan tetap berjalan sesuai prosedur",
        "Mencatat keluhan warga tersebut sebagai bahan evaluasi internal dan menyampaikan bahwa instansi akan terus berupaya meningkatkan kualitas pelayanan",
        "Menyampaikan kepada warga tersebut bahwa setiap instansi memiliki sistem pelayanan yang berbeda, serta memastikan bahwa pelayanan di tempat Anda telah berjalan sesuai standar yang ditetapkan",
        "Mengajak warga tersebut berbicara secara terpisah agar tidak menimbulkan kegaduhan, kemudian menjelaskan kondisi pelayanan dan alternatif solusi yang memungkinkan"
      ],
      "scores": [
        3,
        4,
        2,
        1,
        5
      ],
      "trick": "Menghadapi keluhan masyarakat dengan nada tinggi memerlukan pendekatan yang bijaksana, responsif, dan tetap menjaga martabat semua pihak. Opsi E adalah yang paling tepat karena mengajak warga berbicara secara terpisah untuk menjaga ketertiban dan martabat, serta memberikan penjelasan dan solusi yang konstruktif. Opsi A kurang responsif karena hanya meminta pengertian tanpa memberikan solusi. Opsi B tetap melayani di ",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-229",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Pelayanan Publik (Berorientasi pelayanan)<br>Anda sedang memimpin sebuah acara penting yang melibatkan banyak klien eksternal. Di tengah acara, terjadi gangguan teknis pada sistem presentasi yang Anda gunakan. Klien mulai menunjukkan kekhawatiran. Tindakan Anda adalah ....</p>",
      "options": [
        "Menjelaskan kepada klien bahwa gangguan terjadi karena faktor teknis yang tidak terduga dan tim sedang berupaya memperbaikinya secepat mungkin",
        "Segera mengkoordinasikan tim teknis untuk menangani masalah sembari menenangkan klien dan menyampaikan bahwa situasi sedang dalam penanganan",
        "Meminta maaf kepada klien atas ketidaknyamanan yang terjadi kemudian fokus membantu tim teknis agar permasalahan cepat teratasi",
        "Menegaskan kepada klien bahwa tim telah bekerja sesuai prosedur dan gangguan teknis dapat terjadi di luar kendali",
        "Meminta waktu kepada klien untuk menyelesaikan masalah terlebih dahulu agar acara dapat kembali berjalan normal"
      ],
      "scores": [
        3,
        5,
        4,
        1,
        2
      ],
      "trick": "Krisis dalam acara penting memerlukan kepemimpinan yang tenang, responsif, dan mampu mengoordinasikan solusi sambil tetap menjaga kepercayaan klien. Opsi B adalah tindakan paling tepat karena menggabungkan koordinasi tim teknis, komunikasi yang menenangkan kepada klien, dan kepastian bahwa situasi sedang dalam penanganan. Opsi A hanya menjelaskan tanpa tindakan koordinasi. Opsi C kurang menunjukkan kepemimpinan karen",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-230",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Pelayanan Publik (Berorientasi pelayanan)<br>Anda ditugaskan untuk mengembangkan program peningkatan literasi di daerah pedesaan. Namun, setelah melakukan survei awal, ditemukan bahwa tingkat literasi masyarakat masih rendah dan minat baca anak-anak sangat kurang. Anda memiliki dana yang terbatas. Tindakan terbaik Anda adalah ....</p>",
      "options": [
        "Segera menyusun program peningkatan literasi berdasarkan kebijakan pusat agar dapat segera direalisasikan di daerah tersebut",
        "Melakukan sosialisasi kepada masyarakat mengenai pentingnya pendidikan dan mengajak mereka untuk berpartisipasi aktif dalam program literasi",
        "Melakukan pemetaan kondisi dan kebutuhan masyarakat setempat setelahnya menyusun program literasi yang disesuaikan dengan karakteristik daerah tersebut",
        "Berkoordinasi dengan perangkat daerah dan tokoh masyarakat untuk mendukung pelaksanaan program literasi agar berjalan lancar",
        "Menyusun target capaian yang jelas dan melakukan monitoring serta evaluasi berkala terhadap pelaksanaan program literasi"
      ],
      "scores": [
        1,
        2,
        5,
        4,
        3
      ],
      "trick": "Pengembangan program yang efektif harus dimulai dengan pemahaman mendalam tentang kondisi dan kebutuhan masyarakat sasaran. Pendekatan berbasis kebutuhan akan menghasilkan program yang lebih relevan, diterima, dan berkelanjutan. Opsi C adalah langkah paling tepat karena melakukan pemetaan kondisi dan kebutuhan masyarakat terlebih dahulu, kemudian menyusun program yang disesuaikan dengan karakteristik daerah. Opsi A t",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-231",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Pelayanan Publik (Berorientasi pelayanan)<br>Anda adalah seorang event organizer yang dipercaya menangani acara penting bagi klien. Namun, beberapa hari sebelum acara, klien menginginkan perubahan konsep yang cukup besar tanpa menambah waktu persiapan. Sikap Anda adalah ....</p>",
      "options": [
        "Menyetujui perubahan konsep tersebut dan meminta tim bekerja lembur agar permintaan klien tetap terpenuhi",
        "Menjelaskan kepada klien mengenai risiko perubahan mendadak terhadap kualitas acara dan mendiskusikan alternatif solusi yang masih memungkinkan untuk dilakukan",
        "Menolak permintaan perubahan konsep karena waktu yang tersisa tidak memadai untuk melakukan perombakan besar",
        "Mengupayakan perubahan sebagian konsep yang masih memungkinkan tanpa mengganggu keseluruhan persiapan acara",
        "Mengadakan rapat internal dengan tim untuk membahas kemungkinan perubahan sebelum memberikan keputusan kepada klien"
      ],
      "scores": [
        2,
        5,
        1,
        4,
        3
      ],
      "trick": "Dalam pelayanan profesional, penting untuk menyeimbangkan keinginan klien dengan realitas teknis dan kualitas hasil. Komunikasi yang jujur dan konstruktif adalah kunci dalam situasi seperti ini. Opsi B adalah tindakan paling tepat karena menjelaskan risiko perubahan terhadap kualitas acara dan mendiskusikan alternatif solusi yang masih memungkinkan. Opsi A mengabaikan risiko kualitas dan kesejahteraan tim. Opsi C kur",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-232",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Pelayanan Publik (Loyal)<br>Anda adalah pegawai di sebuah instansi pelayanan publik. Suatu hari, seorang pelanggan memuji pelayanan Anda dan menyatakan bahwa Anda lebih baik daripada rekan kerja yang lain. Sikap Anda adalah ....</p>",
      "options": [
        "Mengucapkan terima kasih kepada pelanggan dan menekankan bahwa semua rekan tim juga berupaya memberikan pelayanan terbaik",
        "Menerima pujian dengan senang hati dan merasa bangga atas kinerja pribadi",
        "Mengucapkan terima kasih, tetapi tetap fokus pada pelayanan berikutnya tanpa memperpanjang pembicaraan mengenai perbandingan",
        "Menyampaikan pujian tersebut kepada tim setelah selesai melayani pelanggan agar semua rekan merasa dihargai dan termotivasi",
        "Menerima pujian sekaligus membandingkan secara halus kinerja Anda dengan rekan lain agar pelanggan memahami keunggulan pelayanan Anda"
      ],
      "scores": [
        5,
        2,
        4,
        3,
        1
      ],
      "trick": "Loyalitas terhadap organisasi dan rekan kerja tercermin dalam sikap yang tidak mencari keuntungan pribadi dari pujian yang bersifat membandingkan. Mengedepankan kerja tim dan menghargai kontribusi rekan adalah wujud loyalitas yang baik. Opsi A adalah yang paling tepat karena menerima pujian dengan rendah hati dan mengarahkan apresiasi kepada seluruh tim. Opsi B terlalu mementingkan diri sendiri. Opsi C kurang menghar",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-233",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Pelayanan Publik (Loyal)<br>Anda bekerja di instansi pemerintah yang memiliki kebijakan baru yang kurang populer di masyarakat. Namun, Anda menemukan bahwa kebijakan tersebut memiliki kelemahan yang dapat merugikan masyarakat. Sikap Anda adalah ....</p>",
      "options": [
        "Mengikuti arahan pimpinan dan tidak menindaklanjuti kesalahan tersebut agar citra perusahaan tetap terjaga",
        "Menyampaikan secara internal kepada pimpinan bahwa kesalahan tersebut harus diperbaiki demi kepentingan masyarakat, namun tetap menunggu arahan resmi",
        "Melaporkan kesalahan tersebut melalui saluran resmi agar masyarakat menerima pelayanan yang adil dan transparan",
        "Mencatat kesalahan tersebut dan melakukan perbaikan internal tanpa memberitahukan masyarakat agar kerugian diminimalkan tanpa merusak citra",
        "Memberitahu masyarakat secara langsung mengenai kesalahan yang terjadi dan meminta maaf atas ketidaknyamanan yang ditimbulkan tanpa koordinasi dengan pimpinan"
      ],
      "scores": [
        1,
        4,
        5,
        2,
        3
      ],
      "trick": "Loyalitas terhadap institusi tidak berarti menutupi kesalahan, tetapi justru menjaga integritas dan kepentingan publik dengan menyampaikan perbaikan melalui saluran yang tepat. Tindakan yang paling bertanggung jawab adalah melaporkan kesalahan melalui saluran resmi. Opsi C adalah yang paling tepat karena melaporkan kesalahan melalui saluran resmi memastikan perbaikan dilakukan secara sistemik dan transparan demi kepe",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-239",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Teknologi Informasi dan Komunikasi (Adaptif)<br>Anda adalah seorang mahasiswa yang sedang mengerjakan skripsi. Perpustakaan kampus baru saja mengimplementasikan sistem peminjaman buku secara digital. Namun, sistem tersebut baru dan belum banyak yang memahami cara menggunakannya sehingga antrean panjang terjadi. Sikap Anda adalah ....</p>",
      "options": [
        "Menunggu antrean dengan sabar sampai staf perpustakaan membantu tanpa mencoba memahami sistem digital sendiri",
        "Meminta staf perpustakaan untuk melakukan peminjaman secara manual agar tidak repot mengantre akibat adanya sistem digital",
        "Mencoba memahami sistem digital secara mandiri dengan mencari tutorial singkat sambil tetap menunggu giliran",
        "Menunda peminjaman buku sampai sistem digital diberikan petunjuk penggunaan sehingga tidak lagi harus mengantre",
        "Mengajak beberapa teman membuat panduan sederhana atau tips penggunaan agar mahasiswa lain bisa meminjam buku lebih mudah"
      ],
      "scores": [
        1,
        3,
        5,
        2,
        4
      ],
      "trick": "Adaptif terhadap teknologi baru berarti mengambil inisiatif untuk mempelajarinya secara mandiri dan tetap produktif meskipun menghadapi kendala. Sikap proaktif sangat penting dalam menghadapi perubahan sistem. Opsi C adalah yang paling tepat karena mencoba memahami sistem digital secara mandiri dengan mencari tutorial sambil tetap menunggu giliran. Opsi A pasif dan bergantung pada staf. Opsi B meminta layanan manual ",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-242",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Sosial Budaya (Harmonis)<br>Dalam kegiatan pembagian bantuan sembako untuk korban bencana, terjadi kericuhan karena beberapa warga merasa tidak adil. Sebagai relawan, langkah terbaik Anda adalah ....</p>",
      "options": [
        "Menenangkan warga dan menjelaskan secara tegas bahwa pembagian bantuan akan diprioritaskan kepada kelompok rentan demi keselamatan bersama",
        "Mempercepat pembagian bantuan kepada siapa pun yang sudah mengantre agar kericuhan segera mereda",
        "Berkoordinasi dengan relawan lain dan aparat setempat untuk membantu menenangkan warga serta mengatur pembagian sesuai prioritas kelompok rentan",
        "Menghentikan sementara pembagian sembako sampai situasi benar-benar kondusif agar tidak terjadi konflik yang lebih besar",
        "Menegur keras warga yang memaksa untuk didahulukan agar mereka menyadari kesalahannya"
      ],
      "scores": [
        5,
        1,
        4,
        3,
        2
      ],
      "trick": "Penanganan konflik di tengah situasi darurat memerlukan ketegasan, empati, dan komunikasi yang jelas untuk menjaga ketertiban dan keadilan. Pendekatan yang tenang namun tegas adalah kunci. Opsi A adalah yang paling tepat karena menenangkan warga dan menjelaskan secara tegas alasan prioritas bantuan, yaitu kelompok rentan demi keselamatan bersama. Opsi B justru memperburuk ketidakadilan. Opsi C melibatkan koordinasi y",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-243",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Sosial Budaya (Harmonis)<br>Anda adalah seorang pegawai di instansi pemerintah. Anda memiliki wewenang untuk memutuskan penerimaan program bantuan sosial. Seorang kerabat dekat Anda meminta agar ia didahulukan karena memiliki hubungan keluarga dengan Anda. Sikap Anda adalah ....</p>",
      "options": [
        "Kurang sependapat dengan praktik nepotisme karena berpotensi mengurangi objektivitas dan profesionalisme, sehingga sebaiknya setiap keputusan tetap mempertimbangkan kompetensi",
        "Tidak mendukung nepotisme dan berpendapat bahwa proses seleksi harus dilakukan secara adil dengan mempertimbangkan kemampuan serta integritas setiap individu",
        "Berpendapat bahwa hubungan kedekatan dapat menjadi pertimbangan tambahan, selama tetap diimbangi dengan penilaian kompetensi yang objektif",
        "Memahami bahwa dalam kondisi tertentu kedekatan bisa mempermudah koordinasi, namun tetap perlu memastikan standar kemampuan tetap terpenuhi",
        "Menilai bahwa kedekatan personal tidak seharusnya menjadi faktor utama dalam pengambilan keputusan, sehingga sistem yang transparan dan berbasis kompetensi perlu diperkuat"
      ],
      "scores": [
        3,
        4,
        2,
        1,
        5
      ],
      "trick": "Menjaga keharmonisan dan keadilan dalam pelayanan publik berarti menolak praktik nepotisme dan menjunjung tinggi prinsip transparansi dan meritokrasi. Sikap yang tegas terhadap nepotisme sangat penting. Opsi E adalah yang paling tepat karena menilai bahwa kedekatan personal tidak seharusnya menjadi faktor utama, sehingga sistem yang transparan dan berbasis kompetensi perlu diperkuat. Opsi A dan B juga menolak nepotis",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-244",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Jejaring Kerja (Harmonis)<br>Anda sedang mengerjakan proyek kelompok dengan tenggat waktu yang ketat. Salah satu anggota tim mengalami kesulitan dan tugasnya terbengkalai. Sikap Anda adalah ....</p>",
      "options": [
        "Membantu menyelesaikan sebagian tugasnya agar pekerjaan tim dapat selesai tepat waktu selama tugas utama saya tetap terpenuhi",
        "Meminta ia untuk tetap menyelesaikan tugasnya sendiri karena pembagian kerja telah disesuaikan dengan keahlian masing-masing",
        "Menyarankan agar ia menyampaikan kesulitannya kepada ketua tim untuk mendapatkan solusi yang tepat",
        "Bersedia membantu dengan memberikan arahan dan penjelasan agar ia dapat menyelesaikan tugasnya sendiri tanpa mengambil alih tanggung jawabnya",
        "Langsung membantu menyelesaikan tugas tersebut sepenuhnya karena saat itu saya tidak memiliki pekerjaan lain"
      ],
      "scores": [
        4,
        2,
        3,
        5,
        1
      ],
      "trick": "Kerja sama tim yang harmonis memerlukan keseimbangan antara membantu rekan dan memberdayakan mereka untuk berkembang. Pendekatan yang paling baik adalah memberikan bantuan yang bersifat memberdayakan. Opsi D adalah yang paling tepat karena membantu dengan memberikan arahan dan penjelasan agar rekan dapat menyelesaikan tugasnya sendiri, sehingga memberdayakan dan tidak mengambil alih tanggung jawab. Opsi A membantu te",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-245",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Jejaring Kerja (Kolaboratif)<br>Anda bekerja dalam tim yang terdiri dari berbagai latar belakang keahlian. Dalam rapat tim, salah satu rekan Anda jarang berbicara dan cenderung menyetujui semua pendapat orang lain, padahal Anda tahu ia memiliki ide yang bagus. Sikap Anda adalah ....</p>",
      "options": [
        "Mengajak rekan tersebut berdiskusi secara personal dan memberikan ruang agar ia merasa nyaman untuk menyampaikan pendapatnya dalam forum tim",
        "Membiarkan saja karena yang terpenting adalah kinerjanya baik dan tugas tetap terselesaikan",
        "Menyampaikan kepada atasan agar ia diberi arahan supaya lebih aktif dalam rapat",
        "Memintanya untuk lebih berani berbicara agar terlihat lebih menonjol di depan tim",
        "Menggantikan perannya dalam menyampaikan pendapat saat rapat karena Anda lebih terbiasa berbicara"
      ],
      "scores": [
        5,
        3,
        4,
        2,
        1
      ],
      "trick": "Kolaborasi yang efektif memerlukan partisipasi aktif dari semua anggota tim. Membantu anggota yang pendiam untuk berkontribusi adalah bentuk kolaborasi yang positif. Opsi A adalah yang paling tepat karena mengajak rekan berdiskusi secara personal dan memberikan ruang agar ia merasa nyaman untuk menyampaikan pendapatnya. Opsi B mengabaikan potensi kontribusi rekan. Opsi C melibatkan atasan untuk masalah yang bisa dise",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-246",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Jejaring Kerja (Harmonis)<br>Anda adalah manajer proyek. Dua tim dalam proyek Anda memiliki perbedaan pendapat mengenai strategi pelaksanaan. Tim pemasaran ingin promosi agresif, sementara tim operasional khawatir kapasitas tidak mencukupi. Sikap Anda adalah ....</p>",
      "options": [
        "Memfasilitasi pertemuan kedua tim untuk meminta masing-masing menyampaikan kendala serta solusi yang dapat dilakukan agar program tetap berjalan",
        "Mengadakan evaluasi bersama dan menyesuaikan strategi promosi berdasarkan kapasitas operasional agar tetap realistis dan terukur",
        "Mengajak kedua tim berdiskusi untuk mencari titik tengah antara target promosi dan kesiapan operasional agar tidak ada pihak yang merasa dirugikan",
        "Menginstruksikan kedua tim untuk berkoordinasi lebih intensif serta menyusun rencana teknis bersama agar promosi dapat tetap berjalan dengan pengendalian risiko",
        "Mengumpulkan kedua tim untuk membahas permasalahan yang terjadi dan menetapkan keputusan akhir yang menurut pimpinan paling tepat demi kelancaran cabang baru"
      ],
      "scores": [
        4,
        5,
        3,
        2,
        1
      ],
      "trick": "Menyelesaikan konflik antar tim memerlukan pendekatan yang objektif, berbasis data, dan mencari solusi yang realistis. Keputusan harus didasarkan pada pertimbangan yang seimbang. Opsi B adalah yang paling tepat karena mengadakan evaluasi bersama dan menyesuaikan strategi berdasarkan kapasitas operasional agar realistis dan terukur. Opsi A hanya meminta kendala tanpa mengarah pada solusi. Opsi C mencari titik tengah t",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-247",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Jejaring Kerja (Kolaboratif)<br>Anda adalah ketua panitia sebuah acara besar. Salah satu anggota panitia yang bertanggung jawab atas data peserta sering menunda-nunda pekerjaan dan tidak merespons pesan dengan cepat. Sikap Anda adalah ....</p>",
      "options": [
        "Mengingatkan rekan tersebut secara personal mengenai batas waktu pengumpulan laporan dan menawarkan bantuan apabila mengalami kendala agar laporan dapat segera diselesaikan",
        "Mengajak rekan tersebut berdiskusi untuk mengetahui kendalanya dan menyepakati pembagian tugas, serta menetapkan target waktu penyelesaian bersama",
        "Membiarkan dan mengambil alih penyusunan data yang menjadi tanggung jawab rekan tersebut agar laporan segera selesai tepat waktu",
        "Melaporkan sikap rekan tersebut kepada ketua panitia agar diberikan teguran supaya lebih bertanggung jawab dan dapat menyelesaikan tugasnya",
        "Menyelesaikan sebagian laporan yang bisa Anda kerjakan terlebih dahulu dan mengingatkan rekan agar lebih bertanggung jawab lagi"
      ],
      "scores": [
        4,
        5,
        1,
        2,
        3
      ],
      "trick": "Kolaborasi dalam tim memerlukan komunikasi yang terbuka untuk memahami kendala dan mencari solusi bersama. Pendekatan yang dialogis dan partisipatif adalah kunci. Opsi B adalah yang paling tepat karena mengajak rekan berdiskusi untuk mengetahui kendalanya, menyepakati pembagian tugas, dan menetapkan target waktu bersama. Opsi A baik, tetapi kurang melibatkan diskusi. Opsi C mengambil alih tugas tanpa menyelesaikan ma",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-248",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Jejaring Kerja (Kolaboratif)<br>Anda adalah seorang peneliti yang sedang melakukan penelitian di sebuah museum. Anda membutuhkan data yang hanya bisa diakses oleh pihak museum. Salah satu teman Anda bekerja di museum tersebut dan menawarkan untuk membantu mengakses data secara cepat di luar prosedur. Sikap Anda adalah ....</p>",
      "options": [
        "Memanfaatkan bantuan rekannya agar proses perizinan lebih cepat selama tidak ada biaya tambahan yang dikeluarkan",
        "Tetap mengikuti prosedur resmi yang berlaku meskipun memerlukan waktu lebih lama demi menjaga kepatuhan terhadap aturan",
        "Menggunakan bantuan rekannya hanya untuk mendapatkan informasi mengenai tahapan perizinan agar prosesnya lebih efisien tanpa melanggar aturan",
        "Menghubungi pihak Museum Nasional untuk menanyakan kemungkinan percepatan proses secara resmi tanpa melalui jalur pribadi",
        "Meminta rekannya membantu mempercepat proses perizinan dengan pertimbangan bahwa penelitian tersebut bersifat akademik dan tidak merugikan pihak mana pun"
      ],
      "scores": [
        2,
        4,
        5,
        3,
        1
      ],
      "trick": "Kolaborasi dengan menjaga integritas berarti memanfaatkan jejaring untuk mendapatkan informasi dan efisiensi, tetapi tetap dalam koridor aturan dan prosedur yang berlaku. Opsi C adalah yang paling tepat karena menggunakan bantuan rekan hanya untuk mendapatkan informasi tentang prosedur perizinan, sehingga proses lebih efisien tanpa melanggar aturan. Opsi A dan E melanggar prosedur. Opsi B sangat patuh tetapi kurang m",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-249",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Jejaring Kerja (Kolaboratif)<br>Anda adalah pemilik sebuah usaha kecil. Dalam tiga bulan terakhir, penjualan mengalami penurunan. Tim Anda memberikan beberapa usulan strategi pemasaran yang berbeda. Sikap Anda adalah ....</p>",
      "options": [
        "Mempertahankan strategi pemasaran yang selama ini digunakan karena sudah terbukti mampu mencapai target penjualan",
        "Melakukan evaluasi rutin terhadap capaian penjualan dan umpan balik pelanggan untuk menyusun strategi peningkatan layanan dan pemasaran yang lebih efektif",
        "Meningkatkan jumlah promosi agar target penjualan tetap tercapai meskipun pelayanan berjalan seperti biasa",
        "Menjalin komunikasi yang lebih intens dengan pelanggan lama agar mereka tetap loyal dan melakukan pembelian ulang",
        "Menargetkan pencapaian penjualan yang lebih tinggi setiap bulan dengan bekerja lebih keras dibandingkan sebelumnya"
      ],
      "scores": [
        2,
        5,
        3,
        4,
        1
      ],
      "trick": "Pengambilan keputusan bisnis yang kolaboratif dan efektif memerlukan evaluasi berbasis data dan umpan balik, bukan sekadar intuisi atau upaya keras. Pendekatan yang sistematis adalah kunci. Opsi B adalah yang paling tepat karena melakukan evaluasi rutin terhadap capaian penjualan dan umpan balik pelanggan untuk menyusun strategi yang lebih efektif. Opsi A bertahan tanpa perubahan. Opsi C hanya meningkatkan promosi ta",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-250",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Jejaring Kerja ( Harmonis )<br>Anda adalah pemilik sebuah kedai kopi yang sedang naik daun. Namun, beberapa warga sekitar mengeluh karena pengunjung kedai sering memarkir kendaraan di trotoar dan membuat suasana menjadi ramai hingga larut malam. Sikap Anda adalah ....</p>",
      "options": [
        "Membiarkan kondisi tersebut karena trotoar merupakan fasilitas umum dan pengunjung hanya duduk sementara",
        "Menegur pengunjung yang duduk di trotoar dan melarang mereka menggunakan area tersebut tanpa memberikan solusi lain",
        "Mengimbau pengunjung agar tidak menggunakan trotoar serta mengatur ulang tata ruang kedai kopi agar kapasitas tempat duduk lebih optimal",
        "Berkoordinasi dengan warga sekitar untuk mencari solusi bersama serta menata ulang area usaha agar tidak mengganggu fasilitas umum",
        "Membatasi jumlah pengunjung yang datang agar tidak terjadi kepadatan di area kedai kopi"
      ],
      "scores": [
        1,
        2,
        4,
        5,
        3
      ],
      "trick": "Menjaga keharmonisan dengan masyarakat sekitar memerlukan pendekatan kolaboratif yang melibatkan dialog dan solusi bersama. Kepentingan usaha dan kenyamanan warga harus diimbangi. Opsi D adalah yang paling tepat karena berkoordinasi dengan warga sekitar untuk mencari solusi bersama dan menata ulang area usaha agar tidak mengganggu fasilitas umum. Opsi A mengabaikan masalah. Opsi B terlalu keras tanpa solusi. Opsi C b",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-251",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Jejaring Kerja ( Harmonis )<br>Anda adalah seorang content creator yang mendapat tawaran kerja sama dari sebuah brand. Namun, brand tersebut memiliki pandangan yang berbeda tentang strategi promosi yang ingin digunakan. Mereka ingin pendekatan yang lebih agresif, sementara Anda lebih mengutamakan pendekatan yang halus dan berbasis nilai. Sikap Anda adalah ....</p>",
      "options": [
        "Mengalah pada keinginan brand agar kerja sama tetap berjalan meskipun tidak sepenuhnya sesuai dengan visi saya",
        "Mempertahankan pendapat saya karena sebagai content creator saya lebih memahami audiens yang saya miliki",
        "Mengajak pihak brand berdiskusi secara terbuka dan menjelaskan pertimbangan profesional masing-masing untuk mencari kesepakatan yang saling menguntungkan",
        "Menunda pembahasan sampai pihak brand lebih siap menerima konsep yang saya ajukan agar tidak terjadi perdebatan berkepanjangan",
        "Mengusulkan revisi kontrak dengan pembagian keuntungan yang lebih jelas tanpa membahas kembali perbedaan strategi promosi"
      ],
      "scores": [
        2,
        1,
        5,
        3,
        4
      ],
      "trick": "Kerja sama profesional memerlukan komunikasi terbuka dan negosiasi untuk mencapai kesepakatan yang saling menguntungkan tanpa mengorbankan nilai-nilai yang diyakini. Opsi C adalah yang paling tepat karena mengajak pihak brand berdiskusi secara terbuka dan menjelaskan pertimbangan profesional masing-masing untuk mencari kesepakatan yang saling menguntungkan. Opsi A mengorbankan prinsip. Opsi B tidak fleksibel. Opsi D ",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-252",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Profesionalisme (Loyal)<br>Anda adalah pegawai di sebuah perusahaan yang sedang menghadapi isu negatif di media sosial karena dugaan pelayanan yang buruk. Seorang rekan kerja yang frustrasi dengan situasi tersebut membagikan informasi internal yang sensitif di media sosial. Anda mengetahui hal ini. Sikap Anda adalah ....</p>",
      "options": [
        "Segera menegur rekan kerja secara langsung agar tidak membagikan konten seperti itu lagi agar citra perusahaan tetap aman",
        "Menyampaikan kepada rekan kerja bahwa membagikan konten tersebut bisa berdampak negatif lalu mendiskusikan solusi internal untuk meringankan beban kerja tim",
        "Menyusun pernyataan klarifikasi resmi untuk publik agar masyarakat mengetahui kondisi sebenarnya tanpa melibatkan rekan kerja dalam diskusi",
        "Mengupayakan diskusi internal dengan tim dan pimpinan untuk mencari solusi jangka panjang, sekaligus menentukan strategi komunikasi yang tepat ke masyarakat",
        "Memberikan komentar positif di media sosial untuk menenangkan masyarakat dan menekankan hal-hal baik tentang instansi Anda sambil tetap bekerja normal"
      ],
      "scores": [
        1,
        4,
        3,
        5,
        2
      ],
      "trick": "Menghadapi krisis reputasi memerlukan pendekatan yang bijaksana, terkoordinasi, dan konstruktif. Loyalitas kepada perusahaan berarti melindungi kepentingan organisasi dengan cara yang profesional. Opsi D adalah yang paling tepat karena mengupayakan diskusi internal dengan tim dan pimpinan untuk mencari solusi jangka panjang sekaligus strategi komunikasi yang tepat. Opsi A terlalu keras dan tidak konstruktif. Opsi B b",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-253",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Profesionalisme (Adaptif)<br>Anda adalah pemilik toko fashion. Dalam beberapa tahun terakhir, tren fashion berubah sangat cepat, dan pelanggan mulai beralih ke model-model terbaru. Anda memiliki banyak stok model lama yang belum terjual. Sikap Anda adalah ....</p>",
      "options": [
        "Tetap memakai model lama karena khawatir dan dapat meminimalisir adanya kerugian",
        "Menerapkan inovasi langsung sepenuhnya dan berharap dapat menarik perhatian masyarakat",
        "Melakukan uji coba inovasi dalam skala kecil sebelum diterapkan luas untuk mengetahui kelemahan dan kekurangannya",
        "Mengikuti tren kompetitor untuk menjaga penjualan tetap stabil",
        "Melakukan konsultasi pada ahli fashion untuk menentukan mode fashion tersebut layak atau tidak"
      ],
      "scores": [
        1,
        3,
        5,
        2,
        4
      ],
      "trick": "Adaptif dalam bisnis berarti mampu merespons perubahan tren dengan cara yang terukur dan tidak gegabah. Uji coba skala kecil adalah strategi yang bijak. Opsi C adalah yang paling tepat karena melakukan uji coba inovasi dalam skala kecil sebelum diterapkan luas untuk mengetahui kelemahan dan kekurangannya. Opsi A mengabaikan perubahan. Opsi B terlalu berisiko. Opsi D sekadar mengikuti tren tanpa inovasi. Opsi E baik, ",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-254",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Profesionalisme (Kompeten)<br>Anda adalah seorang pemimpin perusahaan yang sedang menghadapi penurunan kepuasan pelanggan. Survei kepuasan pelanggan menunjukkan bahwa karyawan sering lambat dalam merespons keluhan. Sikap Anda adalah ....</p>",
      "options": [
        "Mengumpulkan karyawan untuk menenangkan suasana dan mengevaluasi hasil kinerja mereka untuk memutuskan solusi ke depannya",
        "Menegur karyawan yang lamban agar tidak mengulangi kesalahan di kemudian hari",
        "Membiarkan karyawan menyelesaikan sendiri karena beranggapan bahwa ini merupakan masalah internal karyawan",
        "Mengambil keputusan sepihak tanpa diskusi dan menasehati karyawan agar dapat mempercepat pelayanan yang diberikan",
        "Melakukan klarifikasi resmi untuk menenangkan publik tanpa menuntaskan masalah internal"
      ],
      "scores": [
        5,
        2,
        1,
        3,
        4
      ],
      "trick": "Pemimpin yang kompeten menghadapi masalah dengan pendekatan yang partisipatif dan berbasis solusi. Evaluasi kinerja yang melibatkan tim adalah langkah yang tepat. Opsi A adalah yang paling tepat karena mengumpulkan karyawan untuk menenangkan suasana dan mengevaluasi hasil kinerja mereka untuk memutuskan solusi ke depannya. Opsi B hanya menegur tanpa evaluasi. Opsi C mengabaikan masalah. Opsi D otoriter tanpa diskusi.",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-280",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Anda bekerja di kantor dengan status pegawai belum tetap. Suatu hari, atasan menawarkan kenaikan status Anda menjadi pegawai tetap, namun dengan syarat tertentu yaitu harus bersedia membantu atasan dalam beberapa masalahnya. Dalam kondisi seperti ini, apa yang akan Anda lakukan ....</p>",
      "options": [
        "Menolak tawaran tersebut karena tidak ingin menjadi bahan gunjingan atas perlakuan khusus dari atasan",
        "Menolak tegas tawaran dari atasan tersebut karena ingin menjadi pegawai tetap dengan usaha Anda sendiri",
        "Menolaknya tapi terbuka membantu atasan jika masalahnya tidak berhubungan dengan melanggar aturan",
        "Mencari cara menolak tawaran dari atasan tersebut dengan halus tanpa berpengaruh dengan posisi Anda",
        "Menanyakan masalah yang dialami atasan terlebih dahulu sebelum menerima tawaran tersebut"
      ],
      "scores": [
        2,
        4,
        5,
        3,
        1
      ],
      "trick": "Dalam etika profesional dan integritas kerja, seorang pegawai dituntut untuk menjunjung tinggi prinsip kejujuran, keadilan, dan kepatuhan terhadap aturan yang berlaku. Penawaran kenaikan status dengan syarat tertentu yang bersifat transaksional berpotensi melanggar kode etik dan mencederai objektivitas dalam penilaian kinerja. Sikap terbaik adalah menolak tawaran yang mengandung syarat tidak profesional, namun tetap ",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-281",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Suatu hari, Anda merasa sangat lapar ketika bekerja. Namun, belum waktunya makan siang dan pekerjaan cukup banyak. Oleh sebab itu, bagaimana Anda menyikapinya ....</p>",
      "options": [
        "Berusaha menahan rasa lapar hingga jam makan siang sehingga memilih berhenti bekerja karena tidak akan konsentrasi bekerja ketika kondisi sedang lapar",
        "Menyelesaikan tugas dahulu sembari mengumpulkan konsentrasi serta jika sudah tidak tahan akan memakan camilan yang ada di meja kerja atau pantry kantor",
        "Meminta izin pada atasan supaya diizinkan pergi makan di luar kantor karena jika kondisi lapar tidak dapat bekerja dengan baik sehingga hasilnya pun tidak akan maksimal",
        "Memilih untuk pergi ke warung terdekat dari kantor untuk membeli makan supaya mendapatkan tenaga untuk kembali bekerja",
        "Berusaha tetap fokus bekerja meskipun sulit untuk memfokuskan diri dan tidak menjamin hasil pekerjaan karena tubuh menahan rasa lapar"
      ],
      "scores": [
        1,
        5,
        4,
        2,
        3
      ],
      "trick": "Manajemen diri dalam kondisi fisik yang kurang optimal memerlukan keseimbangan antara kebutuhan pribadi dan tuntutan pekerjaan. Sikap terbaik adalah tetap fokus menyelesaikan tugas sambil mengatasi rasa lapar dengan cara yang tidak mengganggu produktivitas dan tidak meninggalkan jam kerja. Pilihan B menunjukkan tanggung jawab kerja yang tinggi dengan tetap berusaha menyelesaikan tugas dan mengonsumsi camilan sebagai ",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-282",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Anda dipilih menjadi ketua koordinator kerja sebuah proyek di kantor. Padahal Anda baru saja diterima di kantor tersebut. Hal ini membuat beberapa rekan setim merasa kecewa dan tidak serius dalam mengerjakan tugas. Sikap Anda ....</p>",
      "options": [
        "Tetap mengerjakan proyek yang diberikan meskipun tidak disetujui oleh rekan satu tim dan Anda akan berusaha mengerjakan sendiri dengan semaksimal mungkin supaya hasilnya baik",
        "Berusaha tetap mengerjakan proyek tersebut bersama rekan tim apapun kondisinya, meskipun ada perasaan rendah diri sebab kurangnya pengakuan dari rekan setim",
        "Meminta rekan setim supaya mengerjakan tugasnya masing-masing dan jika masih tidak menerima Anda maka akan mengganti mereka dengan orang lain",
        "Tetap bekerja sesuai dengan tanggung jawab yang diberikan dan memberikan teguran pada rekan tersebut supaya lebih profesional dalam bekerja",
        "Hanya bekerja sama dengan rekan satu tim yang setuju dan menerima posisi Anda supaya pekerjaan berjalan dengan lancar"
      ],
      "scores": [
        3,
        4,
        2,
        5,
        1
      ],
      "trick": "Kepemimpinan dalam tim memerlukan keseimbangan antara ketegasan dan kemampuan membangun kerja sama. Sebagai koordinator yang baru, sikap terbaik adalah menjalankan tanggung jawab dengan profesional dan memberikan teguran konstruktif kepada rekan yang kurang serius. Pilihan D menunjukkan kepemimpinan yang berintegritas dan berorientasi pada hasil. Pilihan A cenderung individualistis dan mengabaikan peran tim. Pilihan ",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-283",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Saya baru saja diterima di perusahaan besar yang bergerak di bidang konstruksi dan ditempatkan di unit kerja atau bagian keuangan. Setelah beberapa tahun saya bertugas di unit kerja tersebut, pimpinan memutasikan saya ke unit kerja lain yang sama sekali baru bagi saya. Sikap saya adalah ....</p>",
      "options": [
        "Mempelajari proses pekerjaan yang dilakukan rekan sejawat",
        "Menunggu sampai ada perintah dari atasan yang baru agar tidak melakukan kesalahan",
        "Memahami mekanisme kerja unit melalui arsip dan aturan kebijakan",
        "Proaktif mempelajari dan memahami mekanisme kerja unit yang baru melalui rekan kerja",
        "Meminta bantuan senior di unit kerja tersebut agar saya lebih cepat memahami mekanisme kerja di unit yang baru"
      ],
      "scores": [
        3,
        1,
        2,
        5,
        4
      ],
      "trick": "Adaptasi terhadap lingkungan kerja baru memerlukan sikap proaktif dan kemauan belajar yang tinggi. Sikap terbaik adalah secara aktif mempelajari mekanisme kerja unit baru melalui interaksi langsung dengan rekan kerja yang sudah berpengalaman. Pilihan D menunjukkan inisiatif dan kemandirian adaptif yang paling efektif. Pilihan A dan C bersifat pasif karena hanya mengamati atau membaca tanpa interaksi langsung. Pilihan",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-284",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Dalam dunia kerja akan mendapatkan berbagai jenis pekerjaan yang harus dikerjakan. Jika Anda mendapatkan tugas yang kurang menyenangkan untuk diselesaikan, maka tindakan Anda adalah ....</p>",
      "options": [
        "Berusaha mengerjakan tugas tersebut dengan meminta bantuan rekan kerja supaya cepat selesai",
        "Berusaha menyelesaikannya meskipun berat selama proses pengerjaannya karena tidak menikmati mengerjakan tugas tersebut",
        "Tetap menyelesaikan tugas tersebut karena itu tanggung jawab Anda apapun jenis tugasnya",
        "Mengerjakan tugas tersebut sesuai kemampuan diri dan jika sudah tidak sanggup akan meminta rekan lain untuk melanjutkan menyelesaikannya",
        "Mengerjakan tugas tersebut dengan cepat supaya segera selesai dan terbebas dari pekerjaan yang kurang menyenangkan lagi"
      ],
      "scores": [
        3,
        2,
        5,
        4,
        1
      ],
      "trick": "Tanggung jawab profesional menuntut ketuntasan tugas tanpa dipengaruhi oleh tingkat kesukaan atau ketidaksukaan terhadap jenis pekerjaan. Sikap terbaik adalah tetap menyelesaikan tugas karena itu adalah tanggung jawab yang melekat pada posisi seseorang. Pilihan C mencerminkan akuntabilitas dan kedewasaan kerja yang tinggi. Pilihan A menunjukkan ketergantungan pada orang lain, pilihan B menunjukkan ketahanan fisik tet",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-285",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Anda diminta oleh atasan untuk membuat materi presentasi mengenai topik yang akan dibicarakan dalam rapat besok pagi. Sementara jam kerja akan selesai dalam waktu satu jam dan Anda juga masih memiliki pekerjaan Anda sendiri yang harus diselesaikan. Maka yang akan Anda lakukan menghadapi situasi tersebut adalah ....</p>",
      "options": [
        "Menerima perintah tersebut tetapi akan meminta untuk perpanjangan waktu mengumpulkan tugas Anda sendiri dengan alasan adanya tugas tambahan untuk membuat materi presentasi",
        "Siap mengerjakan tetapi karena waktu untuk mengerjakannya sedikit saya akan memuat permasalahan-permasalahan yang sangat penting saja di presentasi nanti",
        "Mau tidak mau akan menerima tugas tersebut karena perintah dari atasan meskipun akan mengerjakan apa adanya dan memberikan alasan waktu yang singkat serta masih ada pekerjaan lainnya",
        "Siap mengerjakan perintah atasan tersebut dan akan mengajukan untuk mendapatkan uang lembur saat menyelesaikan tugas tersebut dan tugas milik Anda sendiri",
        "Menerima perintah atasan tersebut dengan memberikan saran supaya materi presentasi dikerjakan oleh dua orang supaya cepat selesai melihat jam kerja akan segera berakhir"
      ],
      "scores": [
        3,
        5,
        2,
        1,
        4
      ],
      "trick": "Dalam keterbatasan waktu dan sumber daya, strategi yang paling efektif adalah memprioritaskan hal-hal yang paling esensial dan strategis. Pilihan B mencerminkan kemampuan manajemen waktu dan prioritas yang baik dengan memuat permasalahan penting saja dalam presentasi. Pilihan A menunjukkan upaya menghindari tanggung jawab utama, pilihan C menunjukkan sikap pasrah tanpa kualitas, pilihan D terlalu fokus pada kompensas",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-286",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Gita baru saja lulus dari Sekolah Menengah Atas. Saat ini Gita belum mendapatkan pekerjaan, maka aktivitas yang sebaiknya Gita lakukan adalah ....</p>",
      "options": [
        "Menghabiskan waktu dengan cara berlibur bersama teman-teman yang juga belum bekerja sebelum terjun dalam dunia kerja",
        "Bekerja serabutan supaya cepat mendapatkan penghasilan sendiri meskipun hanya sedikit",
        "Mencari pekerjaan tetap dengan meminta bantuan orang tua supaya mencari informasi pekerjaan dari relasi mereka sehingga mudah diterima bekerja",
        "Menunggu panggilan dan mencari informasi lowongan pekerjaan melalui media informasi internet atau teman maupun kerabat",
        "Ikut membantu pekerjaan orang tua atau teman yang memiliki usaha untuk mengisi waktu luang agar mendapatkan penghasilan meski seadanya"
      ],
      "scores": [
        1,
        4,
        2,
        5,
        3
      ],
      "trick": "Setelah menyelesaikan pendidikan, sikap terbaik adalah aktif mencari peluang pekerjaan secara mandiri melalui berbagai saluran informasi. Pilihan D menunjukkan kemandirian dan proaktivitas dalam mencari pekerjaan melalui internet dan jaringan pertemanan. Pilihan A menunjukkan sikap pasif dan pemborosan waktu. Pilihan B meskipun menunjukkan kemauan bekerja, tetapi kurang terarah. Pilihan C menunjukkan ketergantungan p",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-287",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Tersiar berita bahwa perusahaan akan melakukan pemutusan hubungan kerja secara besar-besaran pada akhir bulan nanti. Sebagai pegawai pada perusahaan tersebut, maka bagaimana Anda menyikapinya?</p>",
      "options": [
        "Berusaha fokus bekerja meskipun ada perasaan sangat takut karena bisa saja Anda termasuk orang dalam daftar pemutusan hubungan kerja tersebut",
        "Meningkatkan produktivitas sebagai pekerja apapun situasinya serta akan menerima hasil yang ada jika memang terjadi pemutusan hubungan kerja",
        "Jika memang harus terjadi menerima saja karena akan sulit untuk merubah keputusan perusahaan",
        "Tetap fokus bekerja saja dan tidak perlu memikirkan hal tersebut karena berita tersebut belum tentu benar serta mungkin hanya untuk menakuti pegawai supaya meningkatkan kinerja mereka",
        "Berusaha fokus bekerja sembari mencari informasi mengenai daftar pegawai yang masuk pemutusan hubungan kerja oleh perusahaan"
      ],
      "scores": [
        3,
        5,
        1,
        2,
        4
      ],
      "trick": "Menghadapi ketidakpastian dalam karir memerlukan sikap profesional yang tetap fokus pada peningkatan produktivitas. Pilihan B menunjukkan mentalitas tangguh dan dedikasi kerja yang tinggi, serta kesiapan menerima apapun hasilnya dengan lapang dada. Pilihan A menunjukkan rasa takut yang berlebihan, pilihan C terlalu pasrah tanpa usaha, pilihan D mengabaikan realitas, sedangkan pilihan E menunjukkan upaya mencari infor",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-288",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Pada tahun ini, Anda baru saja menjalani kehidupan baru dengan pasangan melalui pernikahan. Sementara, di perusahaan tempat Anda bekerja memberikan tugas dinas ke luar kota hingga akhir tahun untuk memimpin sebuah pembangunan kantor cabang di kota tersebut. Maka cara Anda menanggapi keputusan ini adalah ....</p>",
      "options": [
        "Menjalankan tugas dan berusaha menyelesaikan dengan cepat bagaimanapun caranya",
        "Menjalankan tugas dan mengajak pasangan meskipun dengan biaya pribadi",
        "Menjalankan tugas dan meminta kantor biaya tambahan untuk mengajak pasangan",
        "Menjalankan tugas dan memberi pengertian pada pasangan pentingnya pekerjaan tersebut",
        "Menjalankan tugas dan setiap akhir pekan akan pulang meski jadwal akan mengalami keterlambatan"
      ],
      "scores": [
        2,
        3,
        1,
        5,
        4
      ],
      "trick": "Menyeimbangkan antara tanggung jawab profesional dan kehidupan pribadi memerlukan komunikasi yang baik dengan pasangan. Sikap terbaik adalah menjalankan tugas dengan dedikasi penuh sambil memberikan pemahaman kepada pasangan tentang pentingnya pekerjaan tersebut. Pilihan D menunjukkan kedewasaan dalam mengelola prioritas dan hubungan. Pilihan A terlalu fokus pada pekerjaan tanpa mempertimbangkan aspek pribadi, piliha",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-289",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Anda diminta atasan untuk menyelesaikan sebuah masalah di dalam pekerjaan karena menilai Anda sebagai karyawan yang paling mampu mengatasinya dengan baik dan efektif. Namun, di tengah jalan penyelesaian yang Anda lakukan dinilai kurang optimal untuk memberikan solusi terbaik seperti yang diharapkan perusahaan. Dalam kondisi seperti ini, apa yang akan Anda lakukan ....</p>",
      "options": [
        "Mengembalikan tugas tersebut kepada atasan untuk dilimpahkan kepada karyawan lain",
        "Melakukan modifikasi atas keputusan tersebut, terkadang modifikasi kecil sudah cukup",
        "Meminta atasan untuk memberikan saya waktu lebih untuk memikirkannya",
        "Merubah semua solusi yang ada dan membuat penyelesaian baru",
        "Memikirkan cara yang paling efektif dari penyelesaian sebelumnya"
      ],
      "scores": [
        1,
        3,
        2,
        4,
        5
      ],
      "trick": "Ketika solusi awal tidak optimal, sikap terbaik adalah melakukan evaluasi dan perbaikan secara sistematis dengan mencari pendekatan yang lebih efektif dari penyelesaian sebelumnya. Pilihan E menunjukkan kemampuan problem solving yang ulet dan berorientasi pada perbaikan berkelanjutan. Pilihan A menunjukkan sikap menyerah, pilihan B terlalu dangkal, pilihan C menunjukkan ketergantungan pada atasan, sedangkan pilihan D",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-pelayanan-290",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Anda baru saja diterima di sebuah perusahaan jasa yang bergerak di bidang transportasi. Suatu hari, atasan Anda memberi tugas untuk membuat proposal yang nantinya akan diserahkan kepada klien supaya mau menggunakan jasa transportasi di perusahaan. Atasan memilih Anda untuk membuat proposal tersebut karena yakin dengan kemampuan Anda. Maka yang Anda lakukan untuk membuat proposal tersebut ....</p>",
      "options": [
        "Mengunduh materi dari internet sebanyak mungkin sebagai referensi dalam membuat proposal",
        "Meminta bantuan rekan senior untuk mengerjakan tugas tersebut agar hasilnya dapat memuaskan",
        "Memikirkan membuat laporan yang sesuai dengan keinginan klien meski akan memakan waktu lebih lama",
        "Mengerjakan tugas dengan teliti sesuai waktu dan menggunakan referensi dari laporan lainnya di kantor",
        "Mengerjakan tugas tersebut setelah mendapatkan template laporannya dari atasan"
      ],
      "scores": [
        2,
        3,
        4,
        5,
        1
      ],
      "trick": "Mengerjakan tugas dengan teliti, tepat waktu, dan memanfaatkan referensi internal kantor sebagai standar kualitas menunjukkan kemandirian dan kecakapan profesional. Pilihan D mencerminkan pendekatan yang paling profesional dan bertanggung jawab. Pilihan A menunjukkan kurangnya ketelitian, pilihan B menunjukkan ketergantungan, pilihan C meskipun berorientasi klien tetapi tidak efisien, sedangkan pilihan E menunjukkan ",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    }
  ],
  "tkp-tik": [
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
    },
    {
      "id": "mit26-tkp-tik-131",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Sosial Budaya (Harmonis)<br>Anda adalah Ketua RT. Salah satu warga sering memutar lagu adat daerahnya dengan suara keras pada malam hari. Beberapa warga merasa terganggu, namun mereka segan menegur karena takut menyinggung. Apa yang Anda lakukan?</p>",
      "options": [
        "Mengundang warga tersebut berbicara untuk mencari solusi yang tetap menghargai budayanya.",
        "Membiarkan kebiasaan tersebut karena itu bagian dari ekspresi budaya warga tersebut.",
        "Menyampaikan teguran keras kepadanya agar tidak lagi memutar musik dengan suara keras.",
        "Mengajak warga berdiskusi bersama agar tercapai kesepakatan tentang kenyamanan lingkungan.",
        "Menyampaikan imbauan umum tentang batas kebisingan tanpa menyebutkan nama siapa pun."
      ],
      "scores": [
        5,
        1,
        2,
        4,
        3
      ],
      "trick": "Soal ini menuntut kemampuan menjaga kerukunan sosial dengan tetap menghargai identitas budaya warga lain. Sebagai Ketua RT Anda tidak cukup hanya meredakan gangguan suara, tetapi juga perlu memastikan penyelesaiannya tidak melukai perasaan warga yang bersangkutan. Pilihan A paling tepat karena Anda mengundang warga tersebut berbicara untuk mencari solusi yang tetap menghargai budayanya. Cara ini menunjukkan sikap har",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-132",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Sosial Budaya (Harmonis)<br>Anda adalah Lurah yang sebentar lagi akan berangkat haji. Di saat yang sama, desa Anda memiliki agenda tahunan yang biasanya Anda pimpin langsung sebagai koordinator utama. Apa yang Anda lakukan?</p>",
      "options": [
        "Membatalkan kegiatan tahunan karena Anda tidak bisa memimpin langsung kegiatan tersebut.",
        "Menunjuk wakil yang kompeten lalu tetap memantau persiapan kegiatan dari jauh.",
        "Mengadakan rapat persiapan lebih awal agar panitia siap menjalankan kegiatan tanpa Anda.",
        "Menyederhanakan agenda kegiatan agar panitia lebih mudah melaksanakannya.",
        "Menjadwalkan ulang sebagian kegiatan agenda tahunan hingga Anda kembali dari ibadah haji."
      ],
      "scores": [
        1,
        5,
        4,
        3,
        2
      ],
      "trick": "Situasi ini menuntut tanggung jawab kepemimpinan dan kemampuan menjaga keberlangsungan agenda masyarakat meskipun Anda sedang memiliki kewajiban pribadi yang penting. Sebagai Lurah, yang utama bukan harus selalu hadir langsung, tetapi memastikan sistem kerja tetap berjalan baik. Pilihan B paling tepat karena menunjuk wakil yang kompeten lalu tetap memantau persiapan dari jauh menunjukkan delegasi yang tepat, tanggung",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-133",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Sosial Budaya (Harmonis)<br>Anda melihat seorang warga sering dijauhi karena warna kulit dan logat bicaranya berbeda. Sebenarnya warga lain ingin berinteraksi, namun mereka kesulitan memahami logatnya. Apa yang Anda lakukan?</p>",
      "options": [
        "Mengingatkan warga lain agar tidak menilai seseorang dari perbedaan penampilan.",
        "Menunggu situasi tersebut berjalan secara alami dengan harapan warga akan terbiasa sendiri.",
        "Mengajak warga berkegiatan bersama agar mereka bisa saling mengenal lebih dekat.",
        "Mendekati warga tersebut dan membantu menjembatani komunikasi dengan warga lain",
        "Menyarankan warga tersebut menyesuaikan cara bicaranya agar mudah dipahami."
      ],
      "scores": [
        3,
        2,
        5,
        4,
        1
      ],
      "trick": "Soal ini menekankan pentingnya membangun hubungan sosial yang inklusif di tengah perbedaan latar belakang fisik dan budaya. Masalah utamanya bukan hanya perbedaan logat dan warna kulit, tetapi jarak sosial yang muncul karena kurangnya interaksi. Pilihan C paling tepat karena mengajak warga berkegiatan bersama dapat membuka ruang perkenalan yang alami, mengurangi prasangka, dan menumbuhkan penerimaan melalui pengalama",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-134",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Sosial Budaya (Harmonis)<br>Anda tinggal di desa di mana agama Anda merupakan minoritas. Saat agama mayoritas mengadakan kegiatan besar di lingkungan desa, bagaimana sikap Anda?</p>",
      "options": [
        "Menjaga sikap netral tanpa ikut terlibat agar tidak terjadi kesalahpahaman.",
        "Menghormati kegiatan tersebut dan tetap menjaga hubungan baik dengan warga lain.",
        "Membatasi interaksi secara langsung agar tidak menimbulkan perbedaan pandangan.",
        "Menghindari secara penuh kegiatan warga yang berkaitan dengan agama mayoritas.",
        "Menawarkan bantuan dalam kegiatan sosial yang bersifat umum bagi masyarakat."
      ],
      "scores": [
        3,
        4,
        2,
        1,
        5
      ],
      "trick": "Dalam masyarakat majemuk, sikap terbaik bukan sekadar menjaga jarak agar aman, tetapi membangun hubungan yang saling menghormati dan mendukung kehidupan bersama. Sebagai warga minoritas, Anda tetap dapat menunjukkan penghormatan tanpa harus mencampuri ranah ibadah yang bukan bagian dari keyakinan Anda. Pilihan E paling tepat karena menawarkan bantuan dalam kegiatan sosial yang bersifat umum menunjukkan toleransi akti",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-135",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Sosial Budaya (Harmonis)<br>Anda memiliki rekan kerja perempuan yang sangat kompeten, namun ia sering menolak ketika diminta memimpin proyek karena kurang percaya diri. Tim sebenarnya menilai ia mampu. Apa yang Anda lakukan?</p>",
      "options": [
        "Mengusulkan ia memimpin proyek kecil terlebih dahulu agar lebih percaya diri.",
        "Mengajak rekan lain memberikan dukungan agar ia merasa lebih dihargai.",
        "Membiarkannya memilih peran lain dalam proyek yang membuatnya lebih nyaman.",
        "Memberikan dukungan dan meyakinkannya bahwa tim percaya pada kemampuannya.",
        "Menggantinya dengan orang lain yang lebi percaya diri agar proyek tetap berjalan lancar."
      ],
      "scores": [
        4,
        3,
        2,
        5,
        1
      ],
      "trick": "Soal ini berkaitan dengan penghargaan terhadap potensi rekan kerja perempuan dan upaya membangun lingkungan kerja yang mendukung rasa percaya diri tanpa merendahkan kemampuannya. Tindakan terbaik adalah yang menguatkan keyakinannya sekaligus menunjukkan kepercayaan tim. Pilihan D paling tepat karena memberikan dukungan dan meyakinkannya bahwa tim percaya pada kemampuannya menyentuh akar masalah yaitu kurang percaya d",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-136",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Sosial Budaya (Harmonis)<br>Di sebuah kota yang warganya berasal dari berbagai agama, suku, dan budaya, sekelompok remaja diminta membuat acara pertunjukan budaya di sekolah. Agar kegiatan tersebut mencerminkan kebersamaan, bagaimana sebaiknya mereka menyusun acara tersebut?</p>",
      "options": [
        "Menampilkan budaya dari kelompok mayoritas sambil tetap memberi ruang bagi budaya lain.",
        "Menyusun pertunjukan yang mewakili semua latar belakang budaya dalam kelompok.",
        "Membuat pertunjukan yang menonjolkan nilai kebersamaan yang dapat diterima semua pihak.",
        "Memilih budaya yang paling dikenal oleh peserta agar acara lebih mudah dipahami.",
        "Mengadakan diskusi untuk menentukan budaya yang paling banyak dipilih peserta."
      ],
      "scores": [
        3,
        5,
        4,
        2,
        1
      ],
      "trick": "Acara pertunjukan budaya di sekolah seharusnya menjadi sarana membangun kebersamaan dalam keberagaman. Karena itu penyusunan acara tidak cukup hanya memilih yang paling populer, tetapi harus mencerminkan representasi yang adil bagi semua latar belakang. Pilihan B paling tepat karena menyusun pertunjukan yang mewakili semua latar belakang budaya dalam kelompok menunjukkan sikap inklusif, adil, dan benar-benar mencermi",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-137",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Sosial Budaya (Harmonis)<br>Anda adalah anggota karang taruna yang mengikuti diskusi tentang perbedaan budaya. Saat diskusi berlangsung, beberapa anggota mulai membahas stereotip yang sering muncul di masyarakat. Apa sikap yang sebaiknya Anda lakukan?</p>",
      "options": [
        "Menjelaskan pentingnya memahami latar belakang budaya agar tidak terjebak dalam stereotip.",
        "Mengajak anggota berbagi pengalaman pribadi untuk menambah pemahaman tentang budaya lain.",
        "Membuka ruang diskusi agar semua anggota dapat memahami dan menghargai perbedaan.",
        "Mengajak anggota membahas cara menghadapi stereotip dalam kehidupan sehari-hari.",
        "Menekankan secara satu arah tentang pentingnya menghargai setiap pandangan dalam diskusi."
      ],
      "scores": [
        3,
        4,
        5,
        2,
        1
      ],
      "trick": "Ketika diskusi mulai menyentuh stereotip budaya, tujuan utamanya bukan sekadar memberi nasihat, tetapi mengarahkan forum agar menjadi ruang belajar yang sehat dan saling menghargai. Pendekatan terbaik adalah membuka ruang dialog yang aman agar pemahaman tumbuh bersama. Pilihan C paling tepat karena membuka ruang diskusi agar semua anggota dapat memahami dan menghargai perbedaan menunjukkan sikap inklusif, demokratis,",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-139",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Sosial Budaya (Harmonis)<br>Anda memimpin tim di perusahaan yang anggotanya berasal dari berbagai negara. Perbedaan cara berkomunikasi sering menimbulkan salah paham saat bekerja. Apa yang Anda lakukan?</p>",
      "options": [
        "Meningkatkan pemahaman tim tentang perbedaan budaya melalui pembelajaran bersama.",
        "Mengadakan diskusi tim untuk membahas cara berkomunikasi yang lebih saling dipahami.",
        "Menggunakan bahasa yang jelas dan sederhana saat berkomunikasi dengan tim.",
        "Menyesuaikan gaya komunikasi Anda agar lebih mudah dipahami semua anggota tim.",
        "Mengingatkan seluruh tim agar saling menghargai perbedaan budaya dalam bekerja."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Dalam tim multinasional, salah paham komunikasi tidak cukup diatasi hanya dengan penyesuaian pribadi, tetapi perlu dibangun pemahaman bersama tentang perbedaan budaya agar kerja sama lebih kuat. Pilihan A paling tepat karena meningkatkan pemahaman tim tentang perbedaan budaya melalui pembelajaran bersama menyasar akar masalah secara jangka panjang dan membantu semua anggota membangun cara kerja yang lebih saling mema",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-148",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Profesionalisme (Kompeten)<br>Anda adalah Ketua BEM dan sudah menjadwalkan rapat penting organisasi pada hari Jumat. Namun pada hari yang sama Anda memiliki ujian akhir untuk mata kuliah utama. Apa yang Anda lakukan?</p>",
      "options": [
        "Menyusun agenda rapat secara rinci agar tim dapat menjalankannya tanpa kendala.",
        "Menghadiri rapat sebentar sebelum ujian untuk memastikan semua siap menjalankan tugas.",
        "Meminta anggota menyesuaikan agenda rapat dengan kondisi yang ada.",
        "Menggabungkan rapat dengan diskusi singkat secara daring setelah ujian selesai.",
        "Menunjuk wakil yang kompeten memimpin rapat dan memastikan agenda tetap berjalan."
      ],
      "scores": [
        3,
        4,
        1,
        2,
        5
      ],
      "trick": "rofesionalisme terlihat dari kemampuan menjaga tanggung jawab secara proporsional saat dua kewajiban penting bertabrakan. Sebagai Ketua BEM Anda perlu memastikan organisasi tetap berjalan tanpa mengabaikan kewajiban akademik yang juga penting. Pilihan E paling tepat karena menunjuk wakil yang kompeten memimpin rapat dan memastikan agenda tetap berjalan menunjukkan kemampuan delegasi, tanggung jawab, dan manajemen pri",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-149",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Profesionalisme (Adaptif)<br>Anda memiliki tugas penting yang harus segera diselesaikan. Pada saat yang sama seorang teman mengajak Anda mengikuti seminar yang cukup menarik. Apa yang Anda lakukan?</p>",
      "options": [
        "Mengikuti seminar sebentar kemudian melanjutkan pekerjaan setelahnya.",
        "Memilih mengikuti seminar tersebut karena kesempatan belajar jarang datang.",
        "Menyelesaikan tugas terlebih dahulu agar tanggung jawab kerja tetap terpenuhi.",
        "Mengatur waktu kerja agar sebagian tugas tetap selesai sebelum mengikuti seminar.",
        "Meminta materi seminar dari teman agar tetap memperoleh pengetahuan baru."
      ],
      "scores": [
        2,
        1,
        5,
        4,
        3
      ],
      "trick": "Profesionalisme menuntut kemampuan menempatkan tanggung jawab utama di atas kegiatan lain yang sifatnya tambahan. Kesempatan belajar memang penting tetapi tidak boleh mengorbankan tugas mendesak yang menjadi kewajiban utama. Pilihan C paling tepat karena menyelesaikan tugas terlebih dahulu menunjukkan disiplin, tanggung jawab, dan kemampuan menetapkan prioritas kerja secara benar, sehingga mendapat skor 5. Pilihan D ",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-150",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Profesionalisme (Akuntabel)<br>Anda bekerja di sebuah instansi dan dipercaya menyimpan informasi penting yang bersifat rahasia. Informasi tersebut tidak boleh disebarkan kepada siapa pun, termasuk keluarga. Apa sikap Anda?</p>",
      "options": [
        "Menjaga kerahasiaan informasi tersebut dan hanya menggunakannya untuk kepentingan pekerjaan.",
        "Mengingatkan rekan kerja lain tentang pentingnya menjaga kerahasiaan dokumen.",
        "Menghindari seluruh pembicaraan tentang pekerjaan ketika berada di lingkungan keluarga.",
        "Menyimpan dokumen dengan sistem keamanan agar tidak mudah diakses orang lain.",
        "Mendiskusikan informasi tersebut hanya dengan pihak yang memiliki kewenangan resmi."
      ],
      "scores": [
        5,
        2,
        1,
        4,
        3
      ],
      "trick": "Menjaga kerahasiaan informasi merupakan bagian penting dari profesionalisme dan integritas. Informasi rahasia hanya boleh digunakan untuk kepentingan pekerjaan serta dibatasi aksesnya sesuai kewenangan resmi. Pilihan A paling tepat karena menjaga kerahasiaan informasi dan hanya menggunakannya untuk kepentingan pekerjaan menunjukkan inti sikap profesional yang paling mendasar, sehingga mendapat skor 5. Pilihan D juga ",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-151",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Profesionalisme (Akuntabel)<br>Anda melihat atasan menerima hadiah dari pihak tertentu, Anda menyadari hal ini termasuk gratifikasi. Beberapa senior di kantor menganggap hal itu biasa dan memilih diam. Anda merasa situasi ini berkaitan dengan integritas kerja. Apa yang Anda lakukan?</p>",
      "options": [
        "Menyampaikan laporan melalui mekanisme resmi yang tersedia di instansi.",
        "Berkonsultasi dengan unit pengawasan internal untuk memastikan langkah yang tepat.",
        "Mengajak rekan kerja berdiskusi tentang pentingnya menjaga integritas organisasi.",
        "Mengingatkan secara pribadi mengenai aturan integritas di instansi.",
        "Mengamati situasi lebih lanjut sambil memahami kondisi yang terjadi."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Integritas dalam organisasi menuntut setiap pegawai berani menjaga nilai kejujuran dan kepatuhan terhadap aturan, termasuk ketika menghadapi praktik gratifikasi. Dalam situasi seperti ini, tindakan yang paling tepat adalah menggunakan mekanisme resmi agar persoalan ditangani secara objektif dan profesional. Pilihan A paling tepat karena menyampaikan laporan melalui mekanisme resmi di instansi menunjukkan keberanian m",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-152",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Profesionalisme (Adaptif)<br>Anda ditugaskan bekerja di wilayah terpencil yang memiliki keterbatasan fasilitas dan akses. Kondisi tersebut membuat pekerjaan sering mengalami hambatan. Apa sikap yang Anda ambil?</p>",
      "options": [
        "Membangun kerja sama dengan masyarakat setempat untuk mendukung jalannya pekerjaan.",
        "Menyelesaikan pekerjaan seadanya karena instansi pasti memaklumi keterbatasan yang Anda alami.",
        "Menggunakan sumber daya yang ada secara efektif untuk menyelesaikan tugas.",
        "Menyusun strategi kerja yang menyesuaikan kondisi lapangan agar tugas tetap berjalan.",
        "Meminta untuk dipindah tugaskan ke daerah lain agar penilaian kinerja Anda tetap bagus."
      ],
      "scores": [
        3,
        1,
        4,
        5,
        2
      ],
      "trick": "Profesionalisme dalam bekerja menuntut kemampuan beradaptasi terhadap kondisi yang ada tanpa mengurangi kualitas pelaksanaan tugas. Penugasan di daerah terpencil justru membutuhkan kreativitas dan strategi kerja yang tepat agar pekerjaan tetap berjalan efektif. Pilihan D paling tepat karena menyusun strategi kerja yang menyesuaikan kondisi lapangan menunjukkan kemampuan adaptasi, perencanaan, dan tanggung jawab terha",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-153",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Profesionalisme (Adaptif)<br>Anda sudah lama bekerja di sebuah divisi dan dahulu sangat menguasai pekerjaan tersebut. Namun sekarang ada staf baru yang lebih cepat karena menggunakan metode kerja terbaru. Apa yang Anda lakukan?</p>",
      "options": [
        "Mempertahankan cara kerja lama karena sudah terbiasa melakukannya.",
        "Mengikuti pelatihan atau belajar metode baru agar kemampuan tetap berkembang.",
        "Berdiskusi dengan staf baru untuk memahami cara kerja yang lebih efektif.",
        "Mengamati metode kerja baru lalu mencoba menerapkannya dalam pekerjaan.",
        "Menggunakan pengalaman lama untuk tetap menyelesaikan tugas dengan baik."
      ],
      "scores": [
        1,
        5,
        4,
        3,
        2
      ],
      "trick": "Profesionalisme menuntut setiap pegawai terus mengembangkan kemampuan dan terbuka terhadap metode kerja baru. Perubahan cara kerja merupakan hal yang wajar dalam organisasi sehingga perlu disikapi dengan sikap belajar dan adaptif. Pilihan B paling tepat karena mengikuti pelatihan atau belajar metode baru menunjukkan semangat pengembangan diri dan kesiapan meningkatkan kompetensi agar tetap relevan dengan perkembangan",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-154",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Profesionalisme (Akuntabel)<br>Anda bekerja sebagai staf di sebuah instansi yang sedang menyusun laporan penting untuk pimpinan. Saat hampir selesai, Anda menyadari ada kesalahan kecil pada data yang jika dibiarkan kemungkinan tidak akan diketahui orang lain. Namun Anda tahu laporan tersebut akan digunakan untuk pengambilan keputusan. Apa yang Anda lakukan?</p>",
      "options": [
        "Menyimpan catatan tentang kesalahan tersebut untuk perbaikan pada laporan bulan berikutnya.",
        "Melanjutkan proses penyelesaian laporan karena kesalahan tersebut dianggap tidak terlalu besar.",
        "Memperbaiki data dan melaporkan kepada atasan agar keputusan didasarkan pada informasi yang benar.",
        "Mengoreksi kesalahan tersebut lalu memastikan kembali seluruh data sebelum laporan diserahkan.",
        "Menginformasikan kepada tim penyusun laporan agar bersama-sama memeriksa kembali data yang ada."
      ],
      "scores": [
        2,
        1,
        5,
        4,
        3
      ],
      "trick": "Integritas dan profesionalisme dalam pekerjaan menuntut kejujuran terhadap setiap informasi yang digunakan dalam pengambilan keputusan. Kesalahan data sekecil apa pun perlu diperbaiki agar laporan yang disampaikan benar-benar akurat dan dapat dipercaya. Pilihan C paling tepat karena memperbaiki data dan melaporkannya kepada atasan menunjukkan tanggung jawab, transparansi, dan komitmen terhadap keakuratan informasi se",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-155",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Anti Radikalisme (Harmonis)<br>Seorang teman mengajak Anda bergabung dengan sebuah organisasi yang ternyata termasuk organisasi terlarang. Ia terus meyakinkan bahwa organisasi tersebut memiliki tujuan yang baik. Apa sikap Anda?</p>",
      "options": [
        "Menyampaikan secara tegas bahwa Anda tidak ingin terlibat dalam organisasi tersebut.",
        "Menjaga jarak dari teman tersebut agar tidak terlibat dalam kegiatan organisasi.",
        "Mendengarkan penjelasannya tanpa memberikan komentar dan tanggapan yang jelas.",
        "Menjelaskan dengan baik bahwa Anda memilih kegiatan yang tidak melanggar aturan.",
        "Mengalihkan pembicaraan ke topik yang lain agar tidak membahas ajakan tersebut lebih jauh."
      ],
      "scores": [
        5,
        2,
        1,
        4,
        3
      ],
      "trick": "Anti radikalisme menuntut sikap tegas dalam menolak ajakan yang bertentangan dengan hukum dan nilai kebangsaan. Ketegasan diperlukan agar tidak memberi ruang bagi penyebaran ideologi yang melanggar aturan. Pilihan A paling tepat karena menyampaikan secara tegas bahwa Anda tidak ingin terlibat menunjukkan sikap jelas dan konsisten terhadap penolakan terhadap organisasi terlarang sehingga menjaga integritas pribadi dan",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-156",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Anti Radikalisme (Harmonis)<br>Anda adalah warga pendatang di sebuah desa yang memiliki kebiasaan berbeda dalam menjalankan ajaran agama. Sebagai minoritas, Anda ingin tetap menjaga hubungan baik dengan masyarakat sekitar. Apa yang Anda lakukan?</p>",
      "options": [
        "Membangun komunikasi baik dengan tokoh masyarakat agar tercipta saling pengertian.",
        "Berusaha menyesuaikan diri dan beradaptasi dengan kegiatan sosial masyarakat desa.",
        "Mengamati terlebih dahulu kebiasaan masyarakat sebelum terlibat dalam kegiatan bersama.",
        "Menghormati kebiasaan masyarakat setempat sambil tetap menjalankan keyakinan Anda.",
        "Menjalankan kegiatan pribadi tanpa banyak berinteraksi dengan warga lain agar tetap rukun."
      ],
      "scores": [
        4,
        3,
        2,
        5,
        1
      ],
      "trick": "Dalam masyarakat yang beragam, sikap terbaik adalah mampu menghormati perbedaan sekaligus tetap menjalankan keyakinan pribadi tanpa menimbulkan konflik sosial. Sikap toleransi dan penghargaan terhadap budaya lokal menjadi kunci menjaga kerukunan. Pilihan D paling tepat karena menghormati kebiasaan masyarakat setempat sambil tetap menjalankan keyakinan sendiri menunjukkan keseimbangan antara toleransi dan konsistensi ",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-157",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Anti Radikalisme (Harmonis)<br>Saat rapat kantor, seorang rekan sering melontarkan komentar yang merendahkan agama tertentu. Beberapa rekan merasa tidak nyaman, namun tidak ada yang berani menegur karena ia dikenal sangat berprestasi. Apa yang Anda lakukan?</p>",
      "options": [
        "Mengalihkan pembicaraan rapat agar topik kembali fokus pada pekerjaan yang lebih utama.",
        "Membiarkan situasi tersebut karena ia memiliki prestasi dan kinerja yang baik.",
        "Menyampaikan kepadanya bahwa pernyataan tersebut dapat menyinggung orang lain.",
        "Mengingatkan dalam diskusi bahwa perbedaan keyakinan perlu dihormati bersama.",
        "Mengajak rekan tersebut mengikuti pelatihan komunikasi efektif agar ia belajar."
      ],
      "scores": [
        2,
        1,
        5,
        4,
        3
      ],
      "trick": "Komentar yang merendahkan agama tertentu dapat menimbulkan ketegangan dan mengganggu suasana kerja yang harmonis. Dalam situasi ini diperlukan sikap berani namun tetap santun untuk menjaga rasa saling menghormati. Pilihan C paling tepat karena menyampaikan secara langsung bahwa pernyataan tersebut dapat menyinggung orang lain merupakan bentuk keberanian menjaga nilai toleransi sekaligus mengingatkan dengan cara yang ",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-159",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Anti Radikalisme (Harmonis)<br>Anda adalah mahasiswa yang melihat seorang teman sering mengajak bahkan memaksa mahasiswa lain memilih calon legislatif tertentu. Beberapa mahasiswa merasa tidak nyaman dengan sikap tersebut. Apa yang Anda lakukan?</p>",
      "options": [
        "Mengajak teman tersebut berdiskusi agar menghargai perbedaan pilihan.",
        "Mengingatkan bahwa pilihan politik adalah hak pribadi setiap orang.",
        "Membiarkan situasi tersebut karena itu bagian dari kebebasan berpendapat.",
        "Menyampaikan dalam forum mahasiswa tentang pentingnya kebebasan berpendapat.",
        "Mengalihkan pembicaraan agar diskusi tidak berubah menjadi tekanan politik."
      ],
      "scores": [
        4,
        5,
        1,
        3,
        2
      ],
      "trick": "Dalam kehidupan kampus, setiap individu memiliki hak untuk menentukan pilihan politik tanpa tekanan dari pihak lain. Sikap yang tepat adalah menjaga kebebasan berpendapat sekaligus menghormati pilihan pribadi orang lain. Pilihan B paling tepat karena mengingatkan bahwa pilihan politik adalah hak pribadi setiap orang menunjukkan sikap menghargai kebebasan individu sekaligus mencegah tekanan terhadap mahasiswa lain, se",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-160",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Anti Radikalisme (Harmonis)<br>Anda adalah seorang guru dan melihat seorang siswa mulai tertarik pada ideologi radikal yang sering ia temui di internet. Anda ingin membimbingnya agar tidak terpengaruh. Apa yang Anda lakukan?</p>",
      "options": [
        "Mengajak siswa mengikuti kegiatan sekolah yang menumbuhkan sikap kebersamaan.",
        "Mengintegrasikan materi toleransi dan kebangsaan dalam pembelajaran di kelas.",
        "Mengamati perkembangan siswa tersebut sambil memberikan arahan secara bertahap.",
        "Mengajak siswa tersebut berdiskusi secara terbuka tentang nilai kebangsaan dan toleransi.",
        "Memberikan bimbingan secara personal agar ia memahami dampak ideologi ekstrem."
      ],
      "scores": [
        3,
        2,
        1,
        5,
        4
      ],
      "trick": "Sebagai guru, Anda memiliki peran penting dalam membimbing siswa agar tidak terpengaruh ideologi radikal. Pendekatan terbaik adalah dialog terbuka yang memberikan pemahaman tentang nilai kebangsaan dan toleransi. Pilihan D paling tepat karena mengajak siswa berdiskusi secara terbuka tentang nilai kebangsaan dan toleransi membantu siswa memahami berbagai perspektif serta mengembangkan pemikiran kritis sehingga tidak m",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-161",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Anti Radikalisme (Harmonis)<br>Anda menjadi fasilitator dalam diskusi pemuda di lingkungan masyarakat yang beragam. Di tengah diskusi, beberapa peserta mulai menyalahkan kelompok tertentu sebagai penyebab masalah sosial. Suasana mulai memanas. Apa yang Anda lakukan?</p>",
      "options": [
        "Mengarahkan kembali pembahasan pada upaya bersama yang dapat dilakukan oleh seluruh peserta.",
        "Mengingatkan peserta bahwa setiap pandangan perlu disampaikan dengan menghargai kelompok lain.",
        "Memberi kesempatan semua peserta menyampaikan pendapat tanpa memberikan tanggapan langsung.",
        "Mengajak peserta melihat persoalan dari berbagai sudut pandang agar diskusi lebih seimbang.",
        "Mengatur kembali alur diskusi agar pembahasan tidak melebar dari tujuan kegiatan yang ditentukan."
      ],
      "scores": [
        5,
        4,
        1,
        3,
        2
      ],
      "trick": "Dalam diskusi yang melibatkan kelompok masyarakat beragam, fasilitator memiliki peran penting menjaga agar percakapan tetap konstruktif dan tidak berkembang menjadi sikap menyalahkan kelompok tertentu. Tujuan diskusi adalah mencari solusi bersama, bukan memperkuat prasangka. Pilihan A paling tepat karena mengarahkan kembali pembahasan pada upaya bersama yang dapat dilakukan seluruh peserta membantu mengubah arah disk",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-162",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Anti Radikalisme (Harmonis)<br>Anda adalah mahasiswa yang aktif dalam kegiatan kampus. Belakangan Anda mencurigai beberapa mahasiswa sering menyampaikan pandangan yang sangat keras dalam diskusi politik dan mulai memengaruhi mahasiswa lain. Anda ingin menjaga suasana kampus tetap terbuka dan sehat. Apa yang Anda lakukan?</p>",
      "options": [
        "Menyampaikan laporan kepada pihak kampus agar situasi dapat ditangani sesuai aturan.",
        "Mengadakan kegiatan kampus yang menekankan pentingnya sikap toleran dalam menyikapi perbedaan.",
        "Mengamati lebih jauh cara mereka menyampaikan pandangan agar memahami situasinya.",
        "Menyelenggarakan diskusi terbuka tentang cara menyampaikan pendapat secara sehat.",
        "Membentuk forum dialog mahasiswa agar berbagai pandangan dapat dibicarakan secara inklusif."
      ],
      "scores": [
        2,
        4,
        1,
        3,
        5
      ],
      "trick": "Lingkungan kampus yang sehat membutuhkan ruang dialog yang terbuka sekaligus inklusif agar berbagai pandangan dapat disampaikan tanpa tekanan atau sikap ekstrem. Pendekatan terbaik adalah membangun ruang komunikasi yang mendorong pemahaman bersama. Pilihan E paling tepat karena membentuk forum dialog mahasiswa memungkinkan berbagai pandangan dibicarakan secara terbuka dan inklusif sehingga suasana kampus tetap demokr",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-163",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Teknologi Informasi dan Komunikasi (Adaptif)<br>Puskesmas Anda mulai menerapkan sistem absensi digital berbasis aplikasi. Namun beberapa pegawai merasa sistem tersebut rumit dan masih memilih mencatat kehadiran secara manual. Anda bertugas membantu proses penerapan sistem ini. Apa yang Anda lakukan?</p>",
      "options": [
        "Mengamati perkembangan penggunaan sistem sambil melihat respons pegawai lain terhadap pembaharuan tersebut.",
        "Mengajak pegawai mencoba langsung sistem tersebut sambil menjelaskan manfaatnya bagi pekerjaan.",
        "Menyusun panduan penggunaan sederhana agar pegawai lebih mudah memahami sistem absensi.",
        "Mengusulkan masa adaptasi di mana pegawai dapat mencoba sistem digital secara bertahap dan mandiri.",
        "Mengingatkan bahwa sistem absensi digital merupakan bagian dari kebijakan instansi yanng harus dipatuhi."
      ],
      "scores": [
        1,
        5,
        4,
        3,
        2
      ],
      "trick": "Penerapan teknologi baru dalam organisasi memerlukan pendekatan edukatif agar pegawai dapat memahami manfaat sistem tersebut dan tidak merasa terbebani oleh perubahan. Pendampingan langsung biasanya lebih efektif daripada sekadar memberi aturan. Pilihan B paling tepat karena mengajak pegawai mencoba langsung sistem sambil menjelaskan manfaatnya dapat membantu mereka memahami teknologi secara praktis sekaligus melihat",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-164",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Teknologi Informasi dan Komunikasi (Adaptif)<br>Kampus mulai menerapkan metode pembelajaran baru berbasis platform digital. Seorang dosen senior terlihat kesulitan menggunakan sistem tersebut saat mengajar. Anda adalah dosen lain yang melihat situasi itu. Apa yang Anda lakukan?</p>",
      "options": [
        "Menawarkan bantuan langsung untuk menunjukkan cara menggunakan platform pembelajaran.",
        "Membagikan panduan penggunaan platform yang biasa digunakan oleh dosen lain.",
        "Memberikan contoh materi yang sudah Anda olah dengan menggunakan sistem digital tersebut.",
        "Mengajak dosen tersebut mencoba fitur dasar teknologi tersebut secara perlahan.",
        "Menyarankan mengikuti pelatihan teknologi yang disediakan kampus untuk pembelajaran."
      ],
      "scores": [
        5,
        2,
        1,
        4,
        3
      ],
      "trick": "Ketika melihat rekan kerja mengalami kesulitan menggunakan teknologi baru, sikap terbaik adalah memberikan bantuan secara langsung dengan cara yang menghargai dan mendukung proses belajar. Pendekatan yang personal biasanya lebih efektif. Pilihan A paling tepat karena menawarkan bantuan langsung untuk menunjukkan cara menggunakan platform pembelajaran membantu dosen tersebut memahami teknologi secara praktis dan seger",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-165",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Teknologi Informasi dan Komunikasi (Adaptif)<br>Anda sedang mengikuti rapat penting menggunakan perangkat kantor. Di tengah rapat, seluruh perangkat tiba-tiba mengalami gangguan sistem, padahal dokumen yang sedang dibahas bersifat rahasia. Apa yang Anda lakukan?</p>",
      "options": [
        "Menghentikan sementara penggunaan perangkat sampai sistem kembali stabil.",
        "Menggunakan perangkat cadangan untuk melanjutkan pembahasan rapat yang terjeda.",
        "Menghubungi staf IT agar gangguan sistem segera diperiksa secara teknis.",
        "Mengamankan dokumen rapat terlebih dahulu agar tidak tersebar selama gangguan terjadi.",
        "Menginformasikan kepada peserta rapat bahwa terjadi masalah teknis pada perangkat."
      ],
      "scores": [
        2,
        1,
        5,
        4,
        3
      ],
      "trick": "Gangguan sistem pada perangkat yang memuat dokumen rahasia harus ditangani dengan cepat dan tepat agar keamanan informasi tetap terjaga. Langkah paling penting adalah memastikan masalah teknis segera diperiksa oleh pihak yang berwenang. Pilihan C paling tepat karena menghubungi staf IT agar gangguan sistem segera diperiksa menunjukkan langkah profesional dalam menangani masalah teknis sekaligus menjaga keamanan siste",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-166",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Teknologi Informasi dan Komunikasi (Adaptif)<br>Anda adalah teknisi IT di sekolah. Banyak guru mengeluh jaringan WiFi lambat saat digunakan mengajar. Setelah dicek, Anda mengetahui masalahnya bukan pada jaringan tetapi pada kapasitas perangkat yang terbatas. Apa langkah Anda?</p>",
      "options": [
        "Memberikan saran kepada guru mengenai penggunaan jaringan secara efisien.",
        "Melakukan pengecekan rutin dan berkala agar jaringan internet tetap berjalan stabil.",
        "Mengatur penggunaan jaringan agar distribusi akses lebih merata saat jam pelajaran.",
        "Mencatat keluhan guru sebagai bahan evaluasi pengelolaan jaringan sekolah di masa depan.",
        "Menjelaskan kondisi kepada pimpinan sekolah sambil mengusulkan peningkatan perangkat."
      ],
      "scores": [
        3,
        2,
        4,
        1,
        5
      ],
      "trick": "Sebagai teknisi IT, tugas utama adalah menemukan solusi yang tepat berdasarkan penyebab masalah teknis yang terjadi. Jika sumber masalah berasal dari kapasitas perangkat yang terbatas, langkah strategis perlu dilakukan agar layanan dapat ditingkatkan. Pilihan E paling tepat karena menjelaskan kondisi kepada pimpinan sekolah sekaligus mengusulkan peningkatan perangkat merupakan langkah yang menyasar akar masalah sehin",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-167",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Teknologi Informasi dan Komunikasi (Adaptif)<br>Anda adalah ASN yang bekerja di kantor pelayanan yang mulai menggunakan sistem jaringan digital untuk berbagai layanan masyarakat. Anda melihat teknologi ini dapat meningkatkan efisiensi kerja. Apa sikap Anda?</p>",
      "options": [
        "Mempelajari sistem jaringan tersebut agar dapat digunakan secara maksimal.",
        "Berbagi pengalaman penggunaan teknologi kepada rekan kerja lain.",
        "Mengikuti pelatihan yang disediakan instansi tentang pemanfaatan teknologi.",
        "Mengamati cara kerja sistem sebelum implementasi penggunaanya secara penuh.",
        "Menggunakan teknologi tersebut sesuai kebutuhan tugas sehari-hari."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Ketika organisasi mulai menggunakan teknologi digital, pegawai perlu menunjukkan sikap proaktif dalam mempelajari sistem agar teknologi tersebut dapat dimanfaatkan secara optimal untuk meningkatkan efisiensi kerja. Pilihan A paling tepat karena mempelajari sistem jaringan secara mendalam menunjukkan inisiatif tinggi dalam meningkatkan kompetensi teknologi sehingga pekerjaan dapat dilakukan lebih efektif, sehingga men",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-168",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Teknologi Informasi dan Komunikasi (Adaptif)<br>Saat bekerja menggunakan sistem pelayanan digital, Anda menemukan data yang ditampilkan oleh sistem tidak sesuai dengan data yang tersimpan sebelumnya. Apa langkah Anda?</p>",
      "options": [
        "Menghentikan sementara penggunaan sistem sampai data kembali stabil.",
        "Menunggu data tersebut berubah dengan sendirinya sambil terus me-refresh laman.",
        "Melaporkan kesalahan sistem kepada tim IT agar segera dilakukan pengecekan.",
        "Membandingkan kembali data dengan arsip yang ada untuk memastikan sumber kesalahan.",
        "Memberitahukan kepada rekan kerja bahwa sistem sedang mengalami gangguan."
      ],
      "scores": [
        2,
        1,
        5,
        4,
        3
      ],
      "trick": "Ketika menemukan ketidaksesuaian data dalam sistem digital, langkah yang paling tepat adalah segera melaporkan masalah tersebut agar dapat diperiksa oleh pihak yang berwenang. Hal ini penting untuk menjaga keakuratan informasi dalam sistem. Pilihan C paling tepat karena melaporkan kesalahan sistem kepada tim IT memungkinkan perbaikan dilakukan secara teknis sehingga kesalahan data dapat ditelusuri dan diperbaiki seca",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-169",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Teknologi Informasi dan Komunikasi (Adaptif)<br>Anda adalah staf keuangan di sebuah perusahaan. Perusahaan baru saja memperkenalkan software akuntansi terbaru yang lebih canggih dari sistem sebelumnya. Apa yang Anda lakukan?</p>",
      "options": [
        "Mencoba menggunakan sistem baru secara bertahap dalam pekerjaan sehari-hari.",
        "Mengamati cara kerja rekan lain yang lebih dulu menggunakan software tersebut.",
        "Menunggu adanya sosialisasi penggunaan dari kantor untuk penyesuaian dengan software baru.",
        "Mempelajari fitur software tersebut agar proses pencatatan keuangan lebih akurat.",
        "Melakukan trial beberapa fitur terbaru pada software baru untuk penyesuaian."
      ],
      "scores": [
        3,
        2,
        1,
        5,
        4
      ],
      "trick": "Ketika organisasi memperkenalkan teknologi baru, sikap profesional adalah mempelajari fitur-fitur sistem agar dapat memanfaatkannya secara optimal dalam pekerjaan. Penguasaan teknologi akan meningkatkan efisiensi dan akurasi kerja. Pilihan D paling tepat karena mempelajari fitur software secara mendalam memungkinkan Anda memahami seluruh fungsi sistem sehingga pencatatan keuangan dapat dilakukan dengan lebih akurat d",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-181",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Profesionalisme (Akuntabel)<br>Beredar sebuah video di media sosial yang menyatakan bahwa guru adalah beban negara. Video tersebut menimbulkan keresahan dan kemarahan di kalangan masyarakat dan pendidik. Setelah diselidiki, video tersebut adalah hasil rekayasa AI. Sebagian rekan Anda tetap menyebarkan video tersebut untuk menunjukkan kekecewaan mereka, sementara sebagian lainnya mengajak untuk menunggu klarifikasi resmi. Apa sikap Anda sebagai ASN dan pendidik ….</p>",
      "options": [
        "Menyampaikan klarifikasi kepada rekan-rekan bahwa video tersebut tidak benar dan mengajak mereka untuk berhenti menyebarkannya.",
        "Menunggu arahan dari kepala sekolah atau dinas sebelum mengambil sikap agar tidak keliru bersikap.",
        "Menghindari pembahasan video tersebut dan fokus saja menjalankan tugas sebagai guru seperti biasa.",
        "Mendiskusikan video tersebut dengan rekan guru lain dan menyampaikan kritik terhadap pemerintah secara terbuka di grup internal.",
        "Membagikan klarifikasi resmi di media sosial dan mengajak masyarakat untuk lebih berhati-hati terhadap konten AI yang menyesatkan."
      ],
      "scores": [
        5,
        2,
        1,
        4,
        3
      ],
      "trick": "Pembahasan: Sebagai ASN dan pendidik, sikap yang paling profesional adalah memberikan klarifikasi berdasarkan fakta dan mengajak untuk tidak menyebarkan informasi yang tidak benar. Opsi A paling tepat karena menunjukkan sikap proaktif, akuntabel, dan bertanggung jawab dalam meluruskan informasi yang keliru. Pilihan B menunggu arahan menunjukkan sikap pasif yang kurang proaktif. Pilihan C menghindari pembahasan menunj",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-182",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Profesionalisme (Akuntabel)<br>Anda adalah seorang ASN guru yang baru diangkat dan diberikan dua pilihan penempatan kerja.<br>Pilihan pertama adalah mengajar di sebuah sekolah di Pulau Jawa yang lokasinya dekat dengan keluarga.<br>Pilihan kedua adalah mengajar di daerah terpencil di luar Pulau Jawa yang secara kebutuhan lebih mendesak. Di sana Anda akan mendapatkan tunjangan yang lebih besar. Sebagai ASN, apa yang akan Anda lakukan ….</p>",
      "options": [
        "Memilih penempatan di Pulau Jawa karena lebih nyaman dan tidak terlalu banyak tantangan sehingga saya bisa bekerja lebih tenang.",
        "Memilih penempatan di luar Pulau Jawa karena selain lebih dibutuhkan, saya juga bisa mendapatkan penghasilan tambahan yang bisa membantu keluarga.",
        "Memilih penempatan di luar Pulau Jawa karena kebutuhan pendidikan di sana lebih tinggi dan saya ingin memberikan kontribusi nyata sebagai ASN di daerah yang membutuhkan.",
        "Memilih penempatan di Pulau Jawa karena saya ingin dekat dengan keluarga, namun saya tetap akan memberikan pengabdian terbaik di tempat tersebut.",
        "Menunda pengambilan keputusan hingga saya yakin bisa mendapatkan tempat yang sesuai keinginan karena saya merasa berhak memilih yang terbaik untuk diri saya."
      ],
      "scores": [
        2,
        4,
        5,
        3,
        1
      ],
      "trick": "Pembahasan: Sebagai ASN, sikap profesional dan akuntabel diwujudkan melalui pengabdian yang berorientasi pada kebutuhan masyarakat dan negara, bukan semata-mata kepentingan pribadi. Opsi C paling tepat karena menunjukkan kesadaran akan tugas pengabdian di daerah yang membutuhkan dan niat untuk memberikan kontribusi nyata. Pilihan A terlalu berorientasi pada kenyamanan pribadi. Pilihan B menunjukkan pertimbangan finan",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-183",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Profesionalisme (Akuntabel)<br>Hampir semua instansi pemerintah melakukan penyegaran struktur organisasi. Sudah menjadi hal yang biasa bila terjadi rotasi unit kerja pada suatu instansi dengan tetap memperhatikan kompetensi setiap pegawai. Ketika Anda dipindah ke unit lain yang orang-orangnya tidak Anda kenal sebelumnya, sikap Anda adalah ….</p>",
      "options": [
        "Menerimanya dan langsung mengerjakan semua tanggung jawab serta kewajiban baru saya sesuai dengan tuntutan serta target unit kerja tersebut untuk menunjukkan bahwa saya memang tepat dan pantas ditugaskan dengan bidang tersebut",
        "Menerimanya dan menganggap hal tersebut sudah biasa terjadi pada instansi pemerintah. Saya langsung berkomunikasi dan bersosialisasi dengan orang-orang di unit baru tersebut untuk berbagi pengalaman tanpa mengabaikan tanggung jawab dan kewajiban saya",
        "Meluangkan waktu sampai dua hari untuk berkenalan dan berbincang-bincang dengan rekan kerja unit baru agar lebih akrab dan terbiasa dengan suasana kerja",
        "Melihat situasi dan kondisi terlebih dahulu beberapa hari untuk membaca situasi setelah itu baru bergaul dengan rekan kerja yang dianggap cocok",
        "Meminta kebijakan dari pimpinan untuk dipindahkan ke unit kerja yang banyak saya kenal agar saya dapat bekerja dengan maksimal"
      ],
      "scores": [
        4,
        5,
        3,
        2,
        1
      ],
      "trick": "Pembahasan: Sikap profesional dalam menghadapi rotasi kerja adalah menerima perubahan dengan positif, cepat beradaptasi, dan membangun komunikasi dengan rekan baru tanpa mengabaikan tanggung jawab. Opsi B paling tepat karena menunjukkan keseimbangan antara adaptasi sosial dan profesionalisme kerja. Pilihan A terlalu fokus pada target dan kurang memperhatikan aspek hubungan kerja. Pilihan C terlalu banyak meluangkan w",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-184",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Profesionalisme (Akuntabel)<br>Anda adalah karyawan bagian dokumentasi dan publikasi di instansi pemerintah. Suatu hari, instansi Anda sangat padat acara karena banyaknya kegiatan dalam satu bulan. Anda dituntut untuk mengikuti seluruh acara dan bertanggungjawab mendokumentasi, sedangkan semuanya harus dipublikasi dengan waktu yang berdekatan. Apa yang akan Anda lakukan ….</p>",
      "options": [
        "Membagi tugas ke rekan kerja atau mencari bantuan tambahan",
        "Meminta waktu tambahan kepada unit kerja dan menjelaskan progres pekerjaan",
        "Menggunakan teknik manajemen waktu untuk menyelesaikan semua tugas tepat waktu",
        "Menyelesaikan tugas semampunya walaupun lewat dari tenggat waktu yang telah ditetapkan",
        "Membuat rencana kerja dan memprioritaskan tugas yang paling penting"
      ],
      "scores": [
        3,
        2,
        4,
        1,
        5
      ],
      "trick": "Pembahasan: Sikap profesional dalam menghadapi beban kerja tinggi adalah merencanakan dan memprioritaskan tugas secara sistematis untuk memastikan efisiensi dan kualitas. Opsi E paling tepat karena menunjukkan pendekatan yang terstruktur dan bertanggung jawab. Pilihan A membagi tugas ke rekan kerja merupakan solusi yang baik, namun tergantung pada ketersediaan rekan. Pilihan B meminta waktu tambahan menunjukkan proak",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-185",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Profesionalisme (Akuntabel)<br>Anda sedang mengerjakan laporan penting untuk proyek perusahaan dan menemukan kesalahan kecil pada bagian lampiran yang bila diperbaiki akan memperlambat proses finalisasi. Atasan Anda meminta laporan dikirim hari itu juga. Apa yang Anda lakukan ….</p>",
      "options": [
        "Mengirim laporan seperti apa adanya karena kesalahan bukan tanggung jawab Anda",
        "Memperbaiki kesalahan tersebut karena laporan yang dikirim harus benar dan akurat",
        "Menyampaikan ke atasan bahwa ada kesalahan kecil dan minta izin memperbaikinya",
        "Menyisipkan catatan pada laporan mengenai kesalahan yang ditemukan",
        "Mengirim laporan dan berharap tidak ada yang menyadari kesalahan tersebut"
      ],
      "scores": [
        1,
        3,
        5,
        4,
        2
      ],
      "trick": "Pembahasan: Sikap profesional dan akuntabel dalam menghadapi kesalahan adalah mengomunikasikannya secara transparan kepada atasan dan meminta arahan, karena keputusan final ada pada atasan. Opsi C paling tepat karena menunjukkan kejujuran dan tanggung jawab tanpa mengambil keputusan sepihak yang dapat berdampak pada tenggat waktu. Pilihan A mengabaikan kesalahan menunjukkan kurangnya tanggung jawab. Pilihan B memperb",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-186",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Profesionalisme (Adaptif)<br>Pada saat ini promosi jabatan pegawai tidak hanya berdasarkan senioritas atau masa kerja melainkan juga pada hasil kerja terukur, kemampuan inovasi, dan kesiapan terhadap transformasi digital. Sebagian pegawai yang sudah lama bekerja menyampaikan keberatan terhadap sistem baru ini. Sementara itu, pegawai baru yang adaptif dan inovatif justru memperoleh kepercayaan lebih cepat bahkan dalam jabatan strategis. Sebagai ASN yang berada di tengah dinamika tersebut, bagaimana Anda menyikapi perubahan ini ….</p>",
      "options": [
        "Menerima perubahan sistem dengan terbuka, terus meningkatkan kompetensi, dan berkolaborasi dengan semua pihak termasuk mereka yang merasa terdampak agar transformasi berjalan adil dan lancar.",
        "Mengikuti sistem baru dengan memanfaatkan keunggulan pribadi dalam teknologi dan inovasi sambil membuktikan diri agar lebih cepat mendapatkan posisi strategis.",
        "Mendukung penuh sistem kinerja baru dan mendorong instansi untuk segera mengganti pegawai lama yang tidak mampu beradaptasi agar tidak menghambat perubahan.",
        "Menyuarakan keberatan kepada pimpinan agar sistem promosi mempertimbangkan masa kerja dan loyalitas sebagai bentuk penghargaan terhadap pengalaman.",
        "Bersikap netral terhadap perubahan sistem karena setiap pegawai pasti akan menyesuaikan diri sesuai waktunya masing-masing tanpa harus proaktif."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Pembahasan: Sikap adaptif yang profesional adalah menerima perubahan dengan pikiran terbuka, meningkatkan kompetensi, dan membangun kolaborasi yang inklusif agar transformasi berjalan adil dan lancar. Opsi A paling tepat karena mencakup aspek penerimaan, pengembangan diri, dan kepedulian terhadap pihak lain yang terdampak. Pilihan B menunjukkan adaptasi tetapi cenderung individualistis dan kurang kolaboratif. Pilihan",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-187",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Profesionalisme (Adaptif)<br>Anda ditunjuk sebagai Koordinator Tim Proyek Penanganan Tanah Longsor. Proyek tersebut sangat penting karena menyangkut keselamatan warga setempat. Salah satu kegiatan utamanya adalah pembangunan Dinding Penahan Tanah (DPT) oleh pihak kontraktor. Namun, dua hari sebelum proyek dimulai, pihak kontraktor secara mendadak mengabarkan bahwa mereka tidak dapat memulai pekerjaan sesuai jadwal karena kendala internal. Hal ini berpotensi menghambat keseluruhan proyek dan meningkatkan risiko bencana susulan. Sebagai koordinator, apa langkah yang paling tepat Anda ambil ….</p>",
      "options": [
        "Segera melaporkan situasi tersebut ke atasan dan mengusulkan alternatif solusi agar proyek tetap berjalan sesuai urgensi.",
        "Menegur pihak kontraktor dan memberi peringatan keras agar mereka segera menyelesaikan masalah internal mereka.",
        "Menunda seluruh kegiatan proyek hingga kontraktor siap memulai pekerjaan agar tidak menimbulkan kesalahan teknis.",
        "Berkoordinasi dengan tim internal terlebih dahulu untuk menyusun ulang jadwal agar tidak terganggu secara keseluruhan.",
        "Mencari alternatif kontraktor pengganti secepat mungkin tanpa perlu menunggu arahan atasan karena situasinya mendesak."
      ],
      "scores": [
        5,
        2,
        1,
        4,
        3
      ],
      "trick": "Pembahasan: Sikap adaptif dan profesional dalam menghadapi kendala proyek adalah segera melaporkan masalah kepada atasan dan mengusulkan solusi alternatif, karena koordinator bertanggung jawab untuk memastikan proyek tetap berjalan sesuai urgensi. Opsi A paling tepat karena menunjukkan proaktif, transparansi, dan solusi. Pilihan B menegur kontraktor tanpa solusi kurang konstruktif. Pilihan C menunda proyek berisiko m",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-188",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Profesionalisme (Adaptif)<br>Anda adalah seorang siswa berprestasi dan terpilih untuk mengikuti program pertukaran pelajar ke luar pulau. Namun, setelah terpilih Anda mulai merasa kurang percaya diri karena Anda menyadari bahwa pemahaman lintas budaya Anda masih rendah. Sedangkan untuk lulus dari program pertukaran pelajar tersebut terdapat ambang batas nilai yang harus dipenuhi. Apa yang akan Anda lakukan ….</p>",
      "options": [
        "Mencari informasi dan belajar tentang budaya pulau tujuan dari berbagai sumber dan berkonsultasi dengan alumni atau pembimbing program untuk membekali diri.",
        "Menyampaikan kepada pihak sekolah atau panitia bahwa Anda ingin mengundurkan diri dan memberikan kesempatan kepada siswa lain yang lebih siap.",
        "Mengikuti saja programnya tanpa banyak ekspektasi dan berharap bisa belajar budaya secara langsung di sana nanti.",
        "Fokus pada kelebihan akademik yang Anda miliki dan mencoba tampil percaya diri meskipun tidak memahami budaya pulau tujuan.",
        "Menghindari pembahasan terkait program pertukaran pelajar dan berharap keraguan serta kecemasan Anda akan hilang dengan sendirinya seiring waktu."
      ],
      "scores": [
        5,
        2,
        3,
        4,
        1
      ],
      "trick": "Pembahasan: Sikap adaptif dalam menghadapi tantangan adalah mengidentifikasi kelemahan dan secara proaktif mengambil langkah untuk memperbaikinya sebelum menghadapi situasi nyata. Opsi A paling tepat karena menunjukkan inisiatif untuk belajar dan mempersiapkan diri secara komprehensif. Pilihan B menunjukkan sikap menyerah dan kurang percaya diri. Pilihan C mengikuti tanpa persiapan menunjukkan sikap pasif. Pilihan D ",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-189",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Profesionalisme (Kompeten)<br>Perusahaan tempat Anda bekerja sedang melakukan rapat dengan investor yang berpotensi untuk kerjasama jangka panjang. Sebelum pertemuan rapat, atasan Anda mendadak berhalangan hadir dan meminta Anda untuk melanjutkan proses rapat serta membuat kesepakatan proyek yang menguntungkan bagi perusahaan dan investor. Apa yang akan Anda lakukan ....</p>",
      "options": [
        "Meminta rekan yang lebih berpengalaman untuk membantu proses rapat dan menentukan kesepakatan proyek dengan investor",
        "Melakukan rapat singkat dan membahas rencana proyek secara umum sebelum memutuskan",
        "Mengikuti prosedur rapat dan menentukan rencana proyek yang biasa dilakukan perusahaan tanpa perubahan",
        "Melakukan rapat sesuai prosedur dan memutuskan proyek yang akan dilaksanakan bersama dengan investor dengan didasarkan keuntungan kedua belah pihak",
        "Melakukan rapat dengan baik lalu melaporkan rencana proyek kepada atasan dan menunggu instruksi untuk keputusan final"
      ],
      "scores": [
        1,
        2,
        4,
        5,
        3
      ],
      "trick": "Pembahasan: Sikap profesional dan kompeten dalam situasi darurat adalah menjalankan tugas dengan mengikuti prosedur yang berlaku dan mengambil keputusan yang menguntungkan kedua belah pihak, karena atasan telah memberikan kepercayaan penuh. Opsi D paling tepat karena menunjukkan kompetensi dalam menjalankan rapat dan mengambil keputusan yang berorientasi pada kepentingan bersama. Pilihan A meminta rekan lebih berpeng",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-191",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Profesionalisme (Kompeten)<br>Anda adalah seorang guru di sekolah. Kepala sekolah memberikan kritik karena laporan hasil belajar siswa yang Anda susun dianggap kurang memuaskan. Nilai yang dilaporkan sudah diolah dengan menambahkan nilai asli dengan nilai tugas tambahan. Dalam kondisi seperti ini, apa yang akan Anda lakukan ….</p>",
      "options": [
        "Menyampaikan bahwa Anda mengikuti pedoman penilaian yang mencakup tugas tambahan, namun tetap terbuka untuk merevisi jika dianggap perlu oleh pihak sekolah.",
        "Menerima kritik tersebut dan menyusun ulang laporan nilai siswa agar mencerminkan hasil belajar yang lebih realistis tanpa tugas tambahan.",
        "Menjelaskan bahwa penambahan nilai tugas tambahan bertujuan memotivasi siswa dan berharap kebijakan itu dihormati oleh kepala sekolah.",
        "Menjelaskan kepada kepala sekolah bahwa nilai tersebut sudah dikombinasikan dengan tugas tambahan lalu meminta masukan bagaimana sebaiknya sistem penilaian diperbaiki.",
        "Tetap mempertahankan laporan nilai tersebut karena menurut Anda penilaian sudah adil dan siswa juga berhak mendapatkan kesempatan tambahan."
      ],
      "scores": [
        4,
        3,
        2,
        5,
        1
      ],
      "trick": "Pembahasan: Sikap profesional dalam menerima kritik adalah dengan terbuka, menjelaskan dasar keputusan, dan meminta masukan untuk perbaikan sistem, bukan sekadar mempertahankan pendapat. Opsi D paling tepat karena menunjukkan sikap terbuka, komunikatif, dan berorientasi pada perbaikan. Pilihan A menunjukkan keterbukaan namun kurang proaktif dalam mencari solusi. Pilihan B menerima kritik tanpa diskusi menunjukkan kur",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-192",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Profesionalisme (Kompeten)<br>Anda adalah tenaga pendidikan baru yang sedang menjalani masa adaptasi di sebuah fasilitas layanan pendidikan gratis. Suatu hari, ada anak dengan kondisi berkebutuhan khusus yaitu tuna rungu dan tuna wicara. Namun, Anda tidak bisa memahami maksud anak tersebut. Di sisi lain, anak tersebut ingin sekali mengikuti pembelajaran. Apa yang sebaiknya Anda lakukan ….</p>",
      "options": [
        "Menyampaikan kepada atasan atau senior bahwa Anda belum cukup kompeten dalam memahami keinginan anak yang berkebutuhan khusus tersebut sehingga meminta bantuan atau supervisi",
        "Mencoba melakukan pembelajaran dan pelayanan berdasarkan pemahaman Anda, karena tidak mungkin menolak anak tersebut untuk belajar.",
        "Menunggu rekan kerja yang lebih berpengalaman agar bisa memberikan pembelajaran yang terbaik untuk anak tersebut sambil tetap mendampinginya.",
        "Meminta anak tersebut untuk menunggu tenaga pendidikan yang lebih kompeten dan tidak menjelaskan secara rinci bahwa Anda belum kompeten agar tidak menurunkan kepercayaan mereka",
        "Menghubungi petugas lain dari ruangan berbeda meskipun sedikit mengganggu kegiatan pembelajaran mereka, karena Anda tidak yakin bisa menangani sendiri."
      ],
      "scores": [
        5,
        2,
        3,
        1,
        4
      ],
      "trick": "Pembahasan: Sikap profesional yang kompeten adalah mengakui keterbatasan diri dan meminta bantuan kepada pihak yang lebih berpengalaman untuk memastikan anak mendapatkan pelayanan terbaik. Opsi A paling tepat karena menunjukkan kejujuran, tanggung jawab, dan orientasi pada kualitas layanan. Pilihan B melakukan pembelajaran berdasarkan pemahaman sendiri berisiko memberikan pelayanan yang tidak tepat. Pilihan C menungg",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-198",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Sosial Budaya (Harmonis)<br>Sebagai Ketua RT, Anda sedang menghadapi perdebatan yang cukup panas antara kelompok pemuda dan para tokoh masyarakat. Kelompok pemuda menginginkan pembangunan lapangan olahraga karena menurut mereka hal tersebut akan memberi ruang positif bagi generasi muda. Sementara itu, tokoh masyarakat menuntut pembangunan balai warga karena mereka merasa itu penting untuk kegiatan musyawarah, pertemuan warga, dan kegiatan sosial lainnya. Dana RT hanya cukup untuk salah satu pembangunan. Anda tidak bisa membangun keduanya sekaligus. Apa yang akan Anda lakukan sebagai Ketua RT ….</p>",
      "options": [
        "Mengadakan musyawarah dengan mengundang kedua belah pihak untuk menyampaikan argumen lalu melakukan voting warga sebagai dasar keputusan.",
        "Memilih usulan tokoh masyarakat karena mereka lebih berpengaruh dan memiliki pengalaman dalam menentukan kebutuhan lingkungan.",
        "Memutuskan untuk membangun lapangan olahraga karena pemuda adalah masa depan lingkungan dan harus diberi ruang untuk berkembang.",
        "Menunda pembangunan sampai ada kesepakatan di antara pemuda dan tokoh masyarakat meskipun dananya tersedia saat ini.",
        "Mencari donatur tambahan agar bisa membangun keduanya sekaligus, meskipun kemungkinan besar tidak berhasil dalam waktu dekat."
      ],
      "scores": [
        5,
        3,
        2,
        1,
        4
      ],
      "trick": "Pembahasan: Nilai harmonis dalam kehidupan sosial mengedepankan musyawarah untuk mufakat sebagai cara menyelesaikan perbedaan pendapat secara demokratis dan berkeadilan. Opsi A paling tepat karena mengundang kedua belah pihak untuk berdialog dan melibatkan warga dalam pengambilan keputusan, yang mencerminkan semangat kebersamaan. Pilihan B memilih usulan tokoh masyarakat menunjukkan ketidakadilan. Pilihan C memilih p",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-199",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Sosial Budaya (Harmonis)<br>Anda adalah salah satu panitia lomba 17 Agustus di lingkungan tempat tinggal Anda. Seorang warga yang memiliki kebutuhan khusus mengajukan diri untuk mengikuti lomba. Di satu sisi, Anda khawatir kondisi fisiknya bisa membahayakan dirinya jika ia mengikuti lomba tertentu. Namun disisi lain, Anda tidak ingin mengesampingkan prinsip inklusif dan semangat kebersamaan. Apa yang akan Anda lakukan ….</p>",
      "options": [
        "Menjelaskan bahwa kondisi fisiknya tidak memungkinkan dan menyarankan untuk menjadi penonton atau pendukung saja demi keselamatannya.",
        "Mengizinkannya mengikuti lomba dengan pengawasan ekstra dari panitia untuk mencegah hal-hal yang tidak diinginkan.",
        "Menyesuaikan aturan lomba tertentu agar lebih aman bagi semua peserta termasuk warga dengan kebutuhan khusus tersebut.",
        "Mengajak warga tersebut berdiskusi secara pribadi untuk mencari jenis lomba yang aman namun tetap menyenangkan baginya agar ia tetap bisa berpartisipasi tanpa risiko cedera.",
        "Menolak permohonannya demi keamanan semua pihak dan menghindari tanggung jawab jika terjadi sesuatu yang tidak diinginkan."
      ],
      "scores": [
        2,
        3,
        4,
        5,
        1
      ],
      "trick": "Pembahasan: Sikap harmonis dalam masyarakat adalah menghargai keberagaman dan inklusivitas dengan tetap memperhatikan aspek keselamatan. Pendekatan personal dan dialogis merupakan cara terbaik untuk mencari solusi yang saling menguntungkan. Opsi D paling tepat karena mengajak diskusi pribadi untuk mencari jenis lomba yang aman dan menyenangkan, menunjukkan kepedulian dan penghargaan terhadap partisipasi. Pilihan A me",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-200",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Sosial Budaya (Harmonis)<br>Suatu hari, terjadi perselisihan antar warga RT 01 dan RT 02 di sebuah kampung dipicu saling ejek pada acara lomba tarik tambang. Oleh karena itu situasi makan memanas. Sebagai ketua RW, apa yang akan Anda lakukan untuk mengatasi hal tersebut?</p>",
      "options": [
        "Memanggil seluruh warga untuk mengutarakan aspirasinya dalam suatu acara musyawarah besar dan dihadiri beberapa anggota kepolisian",
        "Memerintahkan masing-masing ketua RT 01 dan RT 02 untuk menyelesaikan perselisihan yang terjadi agar tidak menimbulkan kericuhan",
        "Meminta Pak Lurah untuk menengahi serta mendamaikan pertentangan antar warga",
        "Membiarkan situasi tersebut hingga reda dengan sendirinya",
        "Memanggil ketua RT 01 dan RT 02 serta meminta Pak Lurah untuk menengahi lalu bersama-sama mendamaikan perselisihan antarwarga"
      ],
      "scores": [
        2,
        4,
        3,
        1,
        5
      ],
      "trick": "Pembahasan: Sebagai ketua RW, penyelesaian konflik harus dilakukan dengan pendekatan musyawarah yang melibatkan perwakilan dan pihak yang berwenang secara proporsional. Opsi E paling tepat karena memanggil ketua RT dan melibatkan Pak Lurah sebagai penengah menunjukkan langkah struktural dan bijaksana dalam mendamaikan perselisihan. Pilihan A memanggil seluruh warga dan kepolisian dapat memperkeruh suasana. Pilihan B ",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-201",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Sosial Budaya (Harmonis)<br>Anda merupakan pendatang baru yang mengontrak rumah di wilayah desa tertentu untuk bekerja. Selama kurang lebih dua tahun, Anda tidak pernah ikut kegiatan masyarakat sehingga mendapatkan teguran dari ketua RT. Anda menyadari bahwa mengikuti kegiatan masyarakat di desa merupakan suatu hal yang masih kental untuk menciptakan kerukunan. Namun di sisi lain, Anda sangat sibuk bekerja. Apa yang akan Anda lakukan….</p>",
      "options": [
        "Menanyakan terlebih dahulu jenis kegiatan apa saja yang sering diadakan lalu memilih beberapa yang memungkinkan untuk diikuti ke depannya.",
        "Meminta maaf kepada ketua RT lalu berkomitmen untuk mulai aktif mengikuti kegiatan masyarakat meski hanya pada waktu-waktu yang memungkinkan.",
        "Tetap fokus pada pekerjaan Anda karena merasa telah membayar sewa dan pajak sehingga tidak wajib ikut kegiatan masyarakat.",
        "Menjelaskan alasan kesibukan Anda kepada ketua RT dan menawarkan bentuk partisipasi lain, seperti iuran atau bantuan logistik untuk kegiatan warga.",
        "Menyampaikan bahwa pekerjaan Anda sangat menyita waktu sehingga sulit untuk ikut kegiatan, tetapi tetap menghargai teguran tersebut."
      ],
      "scores": [
        3,
        5,
        1,
        4,
        2
      ],
      "trick": "Pembahasan: Sikap harmonis dalam kehidupan sosial adalah mengakui kesalahan, meminta maaf, dan berkomitmen untuk berubah dengan tetap mempertimbangkan keterbatasan. Opsi B paling tepat karena menunjukkan kesadaran dan komitmen untuk berpartisipasi sesuai kemampuan. Pilihan A menanyakan jenis kegiatan adalah langkah baik, namun belum menunjukkan komitmen perubahan. Pilihan C mengabaikan teguran menunjukkan kurangnya k",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-202",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Sosial Budaya (Harmonis)<br>Suatu hari, terjadi konflik antara kelompok agama minoritas dengan kebudayaan masyarakat setempat terkait penggunaan gedung serbaguna. Pada hari minggu yang sama, kelompok agama minoritas meminta izin menggunakan gedung serbaguna untuk acara keagamaan. Akan tetapi, masyarakat mayoritas meminta agar pada hari itu gedung serbaguna digunakan untuk serangkaian acaranya. Sebagai lurah, apa yang akan Anda lakukan ….</p>",
      "options": [
        "Mengadakan mediasi antara kedua kelompok untuk mencari solusi bersama dan berkeadilan terkait penggunaan gedung serbaguna tersebut.",
        "Mencarikan alternatif tempat bagi salah satu pihak sehingga kedua kegiatan bisa tetap terlaksana di hari yang sama tanpa benturan.",
        "Memberikan izin kepada pihak yang terlebih dahulu mengajukan permohonan penggunaan gedung dan mengimbau pihak lainnya untuk menjadwal ulang kegiatan.",
        "Mengizinkan masyarakat mayoritas menggunakan gedung karena kegiatan nyadran merupakan tradisi lokal yang telah lama dijalankan.",
        "Menolak permohonan keduanya dan menunda penggunaan gedung untuk menjaga netralitas dan mencegah konflik yang lebih besar."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Pembahasan: Nilai harmonis dalam masyarakat majemuk adalah mengedepankan dialog dan mediasi untuk mencari solusi yang adil dan menghargai hak semua pihak. Opsi A paling tepat karena mengadakan mediasi antara kedua kelompok merupakan pendekatan yang bijaksana dan berkeadilan. Pilihan B mencari alternatif tempat adalah solusi praktis, namun belum menyelesaikan potensi konflik di masa depan. Pilihan C memberikan izin ke",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-204",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Sosial Budaya (Harmonis)<br>Setiap akhir pekan, Anda akan bertemu dan berkumpul dengan teman-teman di suatu tempat yang telah disepakati. Akhir pekan ini, Anda akan berkumpul di sebuah taman kota dan seperti biasanya akan terjadi perbincangan oleh semua yang hadir. Dalam perbincangan tersebut, tanpa sengaja membuat salah satu teman tersinggung dengan kata-kata Anda. Maka yang akan Anda lakukan adalah ….</p>",
      "options": [
        "Meminta maaf kepada teman tersebut karena telah menyinggungnya karena jika tidak minta maaf, Anda akan terus memikirkan hal tersebut",
        "Karena Anda melakukannya tidak sengaja maka teman tersebut seharusnya mengetahui bahwa hal tersebut tidak disengaja dan menganggapnya sebagai candaan",
        "Menjelaskan bahwa Anda tidak sengaja melakukan hal tersebut dan berharap teman tidak mengambil hati atas perbuatan Anda",
        "Akan meminta maaf karena Anda merasa takut jika teman Anda akan meninggalkan dan tidak mau menjadi teman Anda lagi",
        "Meminta maaf kepada teman tersebut karena telah menyinggungnya dan berusaha untuk memperbaiki keadaan serta akan lebih berhati-hati dalam berkata-kata"
      ],
      "scores": [
        4,
        1,
        2,
        3,
        5
      ],
      "trick": "Pembahasan: Sikap harmonis dalam hubungan pertemanan adalah meminta maaf dengan tulus, mengakui kesalahan, dan berkomitmen untuk lebih berhati-hati di masa depan. Opsi E paling tepat karena menunjukkan permintaan maaf yang tulus, upaya memperbaiki keadaan, dan komitmen untuk perbaikan diri. Pilihan A meminta maaf karena khawatir terus memikirkan hal tersebut menunjukkan motivasi yang kurang tepat. Pilihan B mengangga",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-205",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Teknologi Informasi dan Komunikasi (Adaptif)<br>Anda mendapatkan tugas penting dari pihak dinas pendidikan untuk memperbaiki data pendidikan siswa dan guru di sistem pusat. Kesempatan untuk memperbaiki data ini hanya satu kali dan jika terjadi kesalahan, maka tidak akan ada kesempatan koreksi ulang karena sistem akan dikunci otomatis setelah data dikirim. Beberapa data siswa seperti NISN, tahun masuk, dan status kelulusan masih perlu diklarifikasi. Di sisi lain, pihak sekolah ingin Anda menyelesaikan semuanya dalam waktu cepat. Apa yang akan Anda lakukan dalam situasi ini ….</p>",
      "options": [
        "Menyusun daftar data yang belum valid dan berkoordinasi dengan bagian tata usaha, wali kelas, dan operator data sekolah lain untuk memverifikasi seluruh informasi sebelum melakukan input ke sistem.",
        "Meminta tambahan waktu kepada pimpinan sekolah dengan menjelaskan risiko jika data dimasukkan tergesa-gesa sambil mengerjakan proses verifikasi secara menyeluruh.",
        "Memperbaiki data secepat mungkin berdasarkan dokumen yang ada tanpa perlu melibatkan banyak pihak agar tidak melewati tenggat waktu dari dinas.",
        "Meminta guru dan siswa memeriksa sendiri datanya masing-masing dan mengirimkan konfirmasi melalui grup WhatsApp kemudian langsung memasukkan data sesuai informasi tersebut.",
        "Mengandalkan data lama saja dan segera mengunggahnya karena sudah pernah dipakai sebelumnya dengan asumsi tidak akan ada perbedaan signifikan."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Pembahasan: Sikap adaptif dalam penggunaan teknologi informasi adalah melakukan verifikasi data secara cermat dan melibatkan pihak-pihak terkait untuk memastikan akurasi, karena sistem hanya memberi satu kesempatan. Opsi A paling tepat karena menunjukkan pendekatan sistematis dan kolaboratif. Pilihan B meminta tambahan waktu adalah langkah baik, namun belum mencakup strategi verifikasi yang detail. Pilihan C memperba",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-207",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Teknologi Informasi dan Komunikasi (Adaptif)<br>Anda diundang dalam sebuah acara pameran tradisional yang ternyata di dalamnya harus menggunakan pembayaran<br>online<br>lewat aplikasi jika ingin membeli makanan atau barang-barang lainnya. Sementara Anda jarang menggunakan aplikasi pembayaran<br>online<br>. Bagaimana Anda menyikapinya?</p>",
      "options": [
        "Mengajak salah satu teman yang sudah memiliki aplikasi pembayaran\nonline\ntersebut sehingga jika ingin membeli sesuatu dapat melalui teman dan sesudahnya dapat mengganti uangnya",
        "Tetap hadir dalam acara tersebut dan jika ingin membeli sesuatu akan meminta tolong kepada panitia untuk mengajarkan penggunaan aplikasi pembayaran\nonline\ntersebut",
        "Memilih untuk tidak menghadiri acara tersebut karena tidak ingin repot",
        "Tetap hadir dalam acara tersebut dan memilih untuk tidak membeli sesuatu di sana",
        "Memilih hadir dalam acara tersebut dengan sebelumnya mempelajari penggunaan aplikasi pembayaran\nonline\nyang ada dalam acara tersebut"
      ],
      "scores": [
        2,
        4,
        1,
        3,
        5
      ],
      "trick": "Pembahasan: Sikap adaptif terhadap teknologi adalah mempersiapkan diri dengan mempelajari teknologi yang diperlukan sebelum menghadapi situasi yang membutuhkannya. Opsi E paling tepat karena menunjukkan inisiatif untuk belajar mandiri dan tidak ingin merepotkan orang lain. Pilihan A mengandalkan teman menunjukkan ketergantungan. Pilihan B meminta tolong panitia adalah solusi, namun kurang mandiri. Pilihan C menghinda",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-208",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Teknologi Informasi dan Komunikasi (Adaptif)<br>Anda adalah seorang guru matematika yang telah lama mengajar dengan metode konvensional (tatap muka). Namun, saat ini Anda diharuskan mengikuti tren pembelajaran digital (e-learning) sebagai bagian dari kebijakan sekolah dan perkembangan zaman. Sementara itu, Anda merasa bahwa materi matematika cukup sulit dijelaskan secara daring. Di sisi lain, Anda belum terbiasa menggunakan berbagai platform<br>e-learning<br>atau media digital interaktif dan belum mendapatkan pelatihan khusus. Apa yang akan Anda lakukan untuk tetap bisa menyampaikan pembelajaran matematika secara efektif dalam sistem<br>e-learning<br>….</p>",
      "options": [
        "Menyampaikan kepada pihak sekolah bahwa Anda kesulitan mengikuti\ne-learning\nkarena keterbatasan teknis dan meminta agar kembali diizinkan mengajar secara tatap muka saja.",
        "Mengandalkan materi PowerPoint dan file PDF penjelasan soal kemudian memberi tugas agar siswa membaca dan mengerjakan latihan secara mandiri tanpa banyak interaksi.",
        "Berkonsultasi dan berdiskusi dengan guru lain yang lebih berpengalaman dalam\ne-learning\nlalu mengadaptasi strategi mereka sambil tetap mengembangkan gaya mengajar sendiri.",
        "Mencari tahu dan mempelajari secara mandiri platform\ne-learning\ndan alat bantu visual (seperti video, animasi, papan tulis digital), lalu mulai mencoba membuat konten pembelajaran matematika yang menarik dan mudah dipahami siswa.",
        "Menunggu sampai ada pelatihan resmi dari sekolah sebelum mulai melakukan pembelajaran digital agar tidak membuat kesalahan dalam menyampaikan materi."
      ],
      "scores": [
        2,
        3,
        4,
        5,
        1
      ],
      "trick": "Pembahasan: Sikap adaptif dalam menghadapi transformasi digital adalah proaktif mempelajari dan mengembangkan keterampilan baru secara mandiri tanpa menunggu pelatihan formal. Opsi D paling tepat karena menunjukkan inisiatif belajar dan menciptakan konten pembelajaran yang menarik. Pilihan A meminta kembali ke metode lama menunjukkan resistensi. Pilihan B hanya mengandalkan materi statis kurang interaktif. Pilihan C ",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-209",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Teknologi Informasi dan Komunikasi (Adaptif)<br>Anda adalah seorang pengusaha yang baru saja memperluas usaha dengan membuka sistem kerja<br>remote<br>bagi para pekerja atau<br>freelancer<br>agar bisnis Anda dapat menjangkau SDM dari berbagai daerah dan menghemat biaya operasional. Namun, Anda memiliki kekhawatiran besar bahwa sistem kerja ini bisa disalahgunakan oleh oknum pencari kerja yang tidak jujur seperti membocorkan data penting perusahaan. Jika ini terjadi, usaha Anda bisa mengalami kerugian besar. Apa yang akan Anda lakukan untuk mengatasi hal ini dan tetap bisa menjalankan sistem kerja<br>remote<br>dengan aman dan efektif ….</p>",
      "options": [
        "Menerima pekerja remote secara bertahap dan terbatas terlebih dahulu sambil melakukan uji coba sistem, memantau langsung hasil kerja, dan hanya melanjutkan kerja sama dengan pekerja yang terbukti bisa dipercaya.",
        "Menghindari sistem kerja remote sepenuhnya untuk saat ini karena terlalu berisiko dan tetap fokus pada rekrutmen pegawai yang bisa bekerja secara langsung di kantor.",
        "Menyusun sistem kerja remote yang ketat dan terstruktur termasuk kontrak kerja yang jelas, target kerja yang terukur, serta penggunaan aplikasi pemantau produktivitas untuk menjaga transparansi kerja dan meminimalkan risiko penipuan.",
        "Menjalankan sistem kerja remote tanpa aturan khusus untuk menunjukkan kepercayaan pada pekerja dan berharap kejujuran mereka akan muncul secara alami jika diberi kebebasan.",
        "Menggunakan identitas palsu untuk menyamar sebagai klien atau sesama pekerja untuk menguji kejujuran para pekerja remote sebelum memberi mereka tanggung jawab besar."
      ],
      "scores": [
        4,
        3,
        5,
        2,
        1
      ],
      "trick": "Pembahasan: Sikap adaptif dalam menerapkan teknologi adalah merancang sistem yang aman dan terstruktur dengan aturan jelas untuk meminimalkan risiko tanpa harus meninggalkan inovasi. Opsi C paling tepat karena menunjukkan pendekatan yang komprehensif dengan kontrak, target, dan aplikasi pemantauan. Pilihan A pendekatan bertahap adalah langkah bijak, namun belum sistematis. Pilihan B menghindari remote menunjukkan ket",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-218",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Anti Radikalisme (Harmonis)<br>Anda adalah ketua Badan Eksekutif Mahasiswa tingkat fakultas. Suatu hari, Anda ingin membuat kampanye yang dilaksanakan secara langsung terkait cara mencegah radikalisme di lingkungan kampus. Apa pendekatan yang akan Anda ambil ….</p>",
      "options": [
        "Menyusun konsep kampanye yang bersifat edukatif, inklusif, dan mengajak mahasiswa berpikir kritis, serta bekerja sama dengan pihak kampus dan tokoh moderat untuk menghindari kesalahpahaman.",
        "Membuat diskusi publik terbuka antar mahasiswa dengan topik bahaya radikalisme, lalu memberikan ruang tanya jawab secara bebas agar mahasiswa bisa menyampaikan pandangan mereka.",
        "Mengadakan kampanye dalam bentuk poster dan selebaran yang dibagikan di berbagai sudut kampus untuk mengingatkan mahasiswa akan bahaya radikalisme.",
        "Melibatkan pihak luar seperti aparat keamanan untuk menyampaikan materi agar mahasiswa benar-benar menyadari konsekuensi hukum dari keterlibatan radikal.",
        "Mengangkat isu radikalisme secara keras dan terbuka dalam bentuk orasi atau aksi panggung, agar mahasiswa merasa bahwa ini adalah ancaman nyata yang harus dilawan."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Pembahasan: Pendekatan antiradikalisme yang efektif adalah edukatif, inklusif, dan kolaboratif dengan melibatkan berbagai pihak untuk menanamkan nilai-nilai moderasi dan berpikir kritis. Opsi A paling tepat karena menunjukkan strategi yang komprehensif dan berorientasi pada pencegahan. Pilihan B diskusi publik adalah baik, namun kurang terstruktur. Pilihan C poster dan selebaran kurang interaktif. Pilihan D melibatka",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-219",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Anti Radikalisme (Harmonis)<br>Anda adalah pemimpin di suatu perusahaan yang mempunyai pegawai dari latar belakang yang berbeda-beda. Pada saat tanggal merah karena hari raya umat muslim, perusahaan memberikan pilihan untuk libur atau tidak. Jika libur maka gaji akan dipotong, sedangkan jika semua pegawai memutuskan masuk maka gaji akan ditambah bonus yang besar. Beberapa pegawai yang beragama non muslim dan mempunyai power di perusahaan mengusulkan untuk tetap masuk, sedangkan pegawai muslim merasa keberatan. Sebagai pemimpin perusahaan, apa yang akan Anda lakukan ….</p>",
      "options": [
        "Menetapkan bahwa pegawai yang merayakan hari raya boleh libur tanpa potongan gaji, sedangkan yang tetap masuk mendapat bonus agar semua pihak merasa dihargai.",
        "Mengadakan pertemuan dengan seluruh tim dan meminta mereka memilih secara demokratis apakah ingin libur atau tetap masuk kerja lalu menjalankan keputusan mayoritas.",
        "Mengikuti usulan pegawai yang berpengaruh agar tetap masuk kerja karena bonus besar bisa menjadi motivasi lalu memberikan opsi cuti pribadi bagi yang merasa keberatan.",
        "Mewajibkan seluruh pegawai tetap masuk pada hari tersebut untuk kepentingan perusahaan dan menghindari konflik internal karena hari libur bersifat opsional.",
        "Mengkaji ulang dan memutuskan kebijakan baru yang tetap menghargai hari raya keagamaan sebagai hari libur tanpa potongan gaji bagi yang merayakan dan memberi alternatif insentif bagi yang tetap masuk."
      ],
      "scores": [
        4,
        3,
        2,
        1,
        5
      ],
      "trick": "Pembahasan: Sikap antiradikalisme dan harmonis dalam keberagaman adalah mengambil kebijakan yang adil dan menghargai hak setiap kelompok tanpa memaksakan kehendak mayoritas. Opsi E paling tepat karena menunjukkan kebijakan yang adil dengan memberikan opsi libur tanpa potongan bagi yang merayakan dan insentif bagi yang masuk. Pilihan A memberikan libur tanpa potongan dan bonus bagi yang masuk adalah solusi adil, namun",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-220",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Anti Radikalisme (Harmonis)<br>Di lingkungan kerja Anda, tersebar pesan berantai yang mengklaim bahwa ideologi Pancasila sudah tidak sesuai dengan perkembangan zaman. Inti dari pesan tersebut menyatakan bahwa hanyalah agama Islam yang bisa membimbing kehidupan dan tingkah laku manusia saat ini. Beberapa rekan Anda langsung mempercayai informasi tersebut dan menunjukkan kemarahan. Anda mencurigai bahwa pesan tersebut adalah hoaks yang digunakan untuk menyebarkan paham radikal. Apa tindakan terbaik Anda ….</p>",
      "options": [
        "Menelusuri sumber informasi tersebut dan mengkonfirmasi kebenarannya melalui saluran resmi pemerintah.",
        "Memberikan klarifikasi langsung kepada rekan kerja dengan menyampaikan fakta dan rujukan dari sumber terpercaya.",
        "Melaporkan penyebaran hoaks tersebut kepada atasan dan menyarankan langkah pencegahan penyebaran lebih lanjut.",
        "Mengajak rekan kerja untuk berdiskusi terbuka dan mengedukasi mereka tentang bahaya hoaks dan radikalisme digital.",
        "Mengusulkan pelatihan literasi digital dan anti-hoaks sebagai bagian dari kegiatan pembinaan kepegawaian."
      ],
      "scores": [
        3,
        5,
        1,
        4,
        2
      ],
      "trick": "Pembahasan: Tindakan paling efektif dalam menangani hoaks radikal adalah memberikan klarifikasi langsung kepada rekan kerja dengan fakta dan sumber terpercaya, karena dapat mencegah penyebaran lebih lanjut. Opsi B paling tepat karena langsung meluruskan kesalahpahaman di tingkat individu. Pilihan A menelusuri sumber penting, namun belum sampai pada klarifikasi. Pilihan C melaporkan ke atasan adalah langkah baik, namu",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-221",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Anti Radikalisme (Harmonis)<br>Anda adalah mahasiswa yang aktif dalam kegiatan organisasi kampus. Dalam beberapa minggu terakhir, Anda melihat seorang teman mulai sering membagikan konten media sosial yang menyinggung kelompok agama tertentu dan menyebarkan narasi kebencian dengan dalih membela kebenaran. Ia juga mulai sering mengajak berdiskusi secara tertutup dan mengatakan bahwa sistem di kampus maupun negara sudah tidak layak diikuti karena dianggap tidak sesuai dengan ajaran tertentu. Beberapa teman mengabaikannya karena merasa itu urusan pribadi. Namun, Anda khawatir hal ini bisa menjadi benih paham radikalisme yang tumbuh di lingkungan kampus. Apa yang sebaiknya Anda lakukan ….</p>",
      "options": [
        "Melaporkan temuan tersebut secara formal kepada pihak kampus atau dosen pembina agar bisa ditangani secara bijak dan tidak membesar.",
        "Menjauh dari orang tersebut agar tidak terseret ke dalam ajakannya tanpa perlu ikut campur.",
        "Mengajak orang tersebut berdiskusi langsung dan berdebat terbuka agar dia sadar bahwa pandangannya salah.",
        "Menyebarkan peringatan di grup media sosial kampus agar semua waspada terhadap orang tersebut.",
        "Mengajak beberapa teman untuk menyelidiki lebih dalam dan mencari bukti sebelum mengambil tindakan lebih lanjut."
      ],
      "scores": [
        5,
        3,
        2,
        1,
        4
      ],
      "trick": "Pembahasan: Tindakan bijak dalam menghadapi indikasi radikalisme di lingkungan kampus adalah melaporkan secara formal kepada pihak yang berwenang agar dapat ditangani dengan pendekatan edukatif tanpa konfrontasi. Opsi A paling tepat karena melibatkan pihak kampus yang memiliki wewenang dan kapasitas untuk menangani secara bijak. Pilihan B menjauh tanpa tindakan menunjukkan ketidakpedulian. Pilihan C berdebat terbuka ",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-222",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Anti Radikalisme (Harmonis)<br>Anda adalah pimpinan utama di sebuah perusahaan nasional yang terkenal inklusif. Citra ini telah membuat perusahaan Anda menjadi tempat kerja impian serta menjadi contoh baik dalam manajemen keberagaman di industri. Namun belakangan ini, Anda mendengar kabar bahwa di berbagai organisasi lain mulai muncul bibit-bibit paham radikalisme yang menyusup melalui kegiatan sosial biasa bahkan melalui rekrutmen kerja. Anda khawatir hal ini bisa masuk ke lingkungan perusahaan Anda. Sebagai pemilik perusahaan, Anda ingin membuat sistem yang mampu mendeteksi secara dini potensi paham radikal di lingkungan kerja tanpa melanggar hak privasi dan prinsip toleransi. Apa langkah yang akan Anda lakukan ….</p>",
      "options": [
        "Menyusun kebijakan perusahaan yang tegas menolak segala bentuk intoleransi dan radikalisme, disertai pelatihan rutin bagi karyawan tentang nilai-nilai keberagaman, dan membuka saluran komunikasi rahasia untuk pelaporan yang etis dan edukatif.",
        "Membentuk tim kecil internal lintas divisi untuk memantau dinamika sosial dan perilaku karyawan secara informal sambil memberikan pelatihan tentang moderasi beragama dan ideologi kebangsaan.",
        "Menambahkan pertanyaan wawasan kebangsaan dan toleransi dalam proses rekrutmen serta melakukan pengecekan digital rekam jejak media sosial pelamar secara terbatas.",
        "Menginstruksikan HRD untuk memperketat pengawasan terhadap kelompok keagamaan atau komunitas internal karyawan yang aktif dan segera membubarkan jika terlihat berbeda pandangan.",
        "Mewajibkan semua karyawan menandatangani surat pernyataan anti-radikalisme dan langsung memutus hubungan kerja bila ada indikasi berbeda pandangan."
      ],
      "scores": [
        5,
        4,
        3,
        2,
        1
      ],
      "trick": "Pembahasan: Pendekatan preventif terhadap radikalisme di tempat kerja harus dilakukan dengan kebijakan yang tegas namun tetap menghormati hak privasi dan prinsip toleransi, serta bersifat edukatif. Opsi A paling tepat karena mencakup kebijakan tegas, pelatihan rutin, dan saluran pelaporan yang etis. Pilihan B pemantauan informal dapat mengganggu privasi. Pilihan C pengecekan media sosial pelamar terbatas belum cukup.",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-223",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Anti Radikalisme (Harmonis)<br>Anda mengikuti sebuah seminar online bertema “Pemuda dan Perubahan Sosial.” Pada awalnya, materi tampak normal dan inspiratif. Namun di tengah sesi, salah satu pemateri mulai menyampaikan pandangan bahwa sistem demokrasi adalah produk Barat yang menyesatkan dan menyarankan peserta untuk mengikuti sistem lain yang lebih murni meskipun bertentangan dengan konstitusi negara. Beberapa peserta tampak tertarik, tapi Anda merasa ada indikasi penyusupan ideologi radikal secara terselubung. Moderator tidak menanggapi pernyataan itu. Apa tindakan Anda yang paling tepat dalam situasi ini ….</p>",
      "options": [
        "Keluar dari seminar secara diam-diam dan menganggap itu bukan urusan Anda.",
        "Menulis laporan kepada panitia penyelenggara dan kampus tentang isi seminar yang berbahaya.",
        "Menegur langsung pemateri melalui kolom chat dan mengajak peserta menolak pernyataannya.",
        "Merekam sebagian isi seminar sebagai bukti lalu mengonsultasikannya dengan dosen atau pihak berwenang.",
        "Tetap mengikuti seminar lalu menyebarkan informasi tersebut di media sosial sebagai bentuk peringatan."
      ],
      "scores": [
        5,
        3,
        2,
        1,
        4
      ],
      "trick": "Pembahasan: Tindakan yang paling bijak dalam menghadapi seminar yang mengandung ideologi radikal adalah menulis laporan kepada panitia dan pihak kampus agar dapat ditindaklanjuti secara resmi dan edukatif. Opsi B paling tepat karena melaporkan melalui jalur yang benar. Pilihan A keluar diam-diam menunjukkan ketidakpedulian. Pilihan C menegur langsung di chat dapat memicu konflik. Pilihan D merekam tanpa melaporkan ku",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-224",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Anti Radikalisme (Harmonis)<br>Anda adalah seorang mahasiswa aktif yang sangat tertarik dengan isu-isu kebangsaan dan bela negara.<br>Suatu hari, Anda mendapatkan informasi mengenai sebuah seminar kebangsaan bertema “Peran Pemuda dalam Menjaga NKRI di Era Digital”. Topik dan narasumbernya sangat relevan dan menarik, apalagi peserta akan mendapatkan sertifikat yang berguna untuk rekognisi magang. Namun setelah menelusuri lebih lanjut, Anda mengetahui bahwa acara tersebut disponsori oleh sebuah usaha yang pernah dikaitkan dengan pendanaan kelompok yang terindikasi radikal meskipun belum pernah terbukti secara hukum. Apa yang akan Anda lakukan dalam situasi ini ….</p>",
      "options": [
        "Memutuskan untuk tidak mengikuti seminar tersebut karena merasa keberatan secara moral lalu mencari alternatif seminar kebangsaan lain yang lebih netral dan kredibel.",
        "Mencari informasi yang lebih dalam dan valid tentang latar belakang sponsor serta berkonsultasi dengan dosen atau pembina kemahasiswaan sebelum memutuskan untuk mengikuti seminar atau tidak.",
        "Mengikuti seminar tersebut hanya untuk mengambil manfaat materinya, namun tetap menjaga jarak dari aktivitas yang berkaitan langsung dengan sponsor.",
        "Tetap mengikuti seminar dan mengajak teman-teman untuk ikut juga karena narasumber dan topiknya bagus sambil mengabaikan isu sponsor karena belum terbukti secara hukum.",
        "Membagikan informasi seminar kepada banyak mahasiswa lain di media sosial agar semakin banyak yang ikut karena menurut Anda acara seperti ini langka dan perlu didukung."
      ],
      "scores": [
        4,
        5,
        3,
        2,
        1
      ],
      "trick": "Pembahasan: Sikap kritis dan bijaksana dalam menghadapi isu sponsor radikal adalah mencari informasi yang valid dan berkonsultasi dengan pihak yang lebih berwenang sebelum mengambil keputusan. Opsi B paling tepat karena menunjukkan kehati-hatian dan tidak mengambil keputusan berdasarkan asumsi. Pilihan A memutuskan tidak ikut tanpa konfirmasi dapat membuat kehilangan kesempatan. Pilihan C mengikuti dengan menjaga jar",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-225",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Anti Radikalisme (Harmonis)<br>Anda adalah seorang mahasiswa aktif di Program Studi Ketahanan Nasional yang sedang menempuh semester akhir. Pada suatu mata kuliah penting, Anda diberi tugas oleh dosen untuk mengembangkan materi kampanye anti radikalisme yang relevan dengan kondisi sosial dan teknologi saat ini khususnya di kalangan generasi muda. Tugas ini tidak hanya penting untuk nilai akademik, tetapi juga akan dipresentasikan kepada mitra luar kampus seperti organisasi pemuda dan lembaga pemerintahan. Apa langkah yang akan Anda lakukan ….</p>",
      "options": [
        "Mewawancarai tokoh muda inspiratif yang pernah terpapar paham radikal namun kembali ke jalur moderat lalu menjadikan kisah mereka sebagai bahan utama materi edukasi Anda.",
        "Mengambil referensi dari materi kampanye anti radikalisme yang lama dan hanya menambahkan sedikit ilustrasi atau desain agar terlihat baru tanpa mengubah konten utamanya.",
        "Mengumpulkan data dan membuat makalah analisis mendalam tentang pola penyebaran radikalisme di kalangan anak muda kemudian menyusunnya menjadi modul pembelajaran formal.",
        "Mengumpulkan kutipan dari tokoh militer atau pemerintah dan menyusunnya dalam bentuk poster kampanye yang menekankan bahaya laten radikalisme dengan nada peringatan keras.",
        "Mengembangkan materi dalam bentuk konten digital kreatif seperti video pendek, infografis, dan podcast, serta menyisipkan narasi kebangsaan dan toleransi dengan gaya bahasa populer agar mudah diterima generasi muda."
      ],
      "scores": [
        4,
        2,
        3,
        1,
        5
      ],
      "trick": "Pembahasan: Kampanye antiradikalisme yang efektif bagi generasi muda harus dikemas dalam bentuk konten digital yang kreatif, menarik, dan menggunakan bahasa populer agar mudah diterima dan dipahami. Opsi E paling tepat karena mengintegrasikan berbagai media digital dengan narasi kebangsaan yang sesuai dengan karakteristik generasi muda. Pilihan A wawancara tokoh inspiratif adalah sumber yang baik, namun belum mencaku",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-234",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Teknologi Informasi dan Komunikasi (Adaptif)<br>Sebagai staf administrasi, Anda terbiasa melakukan pencatatan transaksi secara manual. Kantor Anda baru saja menerapkan sistem digital untuk mencatat transaksi. Anda belum terbiasa dengan sistem baru. Tindakan Anda adalah ....</p>",
      "options": [
        "Meminta bantuan rekan yang sudah menguasai sistem untuk menyelesaikan pencatatan transaksi",
        "Tetap menggunakan sistem baru sambil belajar dan mencari tutorial agar dapat menguasainya secepat mungkin",
        "Kembali menggunakan cara manual seperti sebelumnya agar pekerjaan selesai tepat waktu, kemudian mempelajari sistem baru secara bertahap.",
        "Menunda pencatatan transaksi sampai benar-benar menguasai sistem baru agar tidak terjadi kesalahan",
        "Mengusulkan kepada pimpinan untuk menunda implementasi sistem digital sampai staf administrasi terbiasa"
      ],
      "scores": [
        3,
        5,
        4,
        1,
        2
      ],
      "trick": "Adaptif terhadap perubahan teknologi berarti menghadapi tantangan dengan sikap proaktif dan kemauan untuk belajar. Kemampuan untuk belajar mandiri dan beradaptasi dengan sistem baru adalah kunci dalam lingkungan kerja yang terus berubah. Opsi B adalah yang paling tepat karena menunjukkan sikap proaktif dalam menguasai sistem baru melalui belajar mandiri dan tetap menggunakan sistem tersebut. Opsi A kurang mandiri dan",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-235",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Teknologi Informasi dan Komunikasi (Adaptif)<br>Anda adalah pimpinan sebuah tim yang sedang mengerjakan proyek dengan sistem digital. Namun, terjadi gangguan pada sistem yang menyebabkan pekerjaan terhambat. Beberapa anggota tim mulai panik dan bingung. Sikap Anda adalah ....</p>",
      "options": [
        "Menyarankan agar seluruh staf menunggu perbaikan IT sebelum melanjutkan pekerjaan agar tidak terjadi kesalahan",
        "Memberikan beberapa alternatif solusi, seperti memprioritaskan tugas penting, penggunaan sistem cadangan, serta pembagian tugas manual sementara agar pekerjaan tetap berjalan",
        "Mengusulkan agar pekerjaan dilakukan manual sepenuhnya sampai sistem stabil, sehingga menghindari waktu yang terbuang sia-sia akibat sistem yang tidak stabil",
        "Menyampaikan keluhan serius kepada pimpinan mengenai sistem digital dan menekankan dampak terhadap pekerjaan dan klien tanpa memberikan solusi",
        "Menyarankan staf untuk mencoba memperbaiki sistem sendiri atau memanfaatkan software lain untuk menyelesaikan pekerjaan tanpa menunggu IT"
      ],
      "scores": [
        2,
        5,
        4,
        1,
        3
      ],
      "trick": "Kepemimpinan dalam situasi krisis teknologi memerlukan kemampuan untuk tetap tenang, memberikan alternatif solusi, dan menjaga produktivitas tim. Sikap adaptif ditunjukkan dengan mencari jalan tengah yang memungkinkan pekerjaan tetap berjalan. Opsi B adalah yang paling tepat karena memberikan beberapa alternatif solusi yang memungkinkan pekerjaan tetap berjalan meskipun ada gangguan. Opsi A pasif dan menunda pekerjaa",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-236",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Teknologi Informasi dan Komunikasi (Adaptif)<br>Anda adalah pengembang program edukasi berbasis teknologi. Program yang Anda rancang bertujuan menggunakan teknologi Virtual Reality (VR) untuk pengalaman belajar yang imersif. Namun, dana yang tersedia ternyata lebih terbatas daripada yang dibutuhkan. Sementara itu, jadwal program sudah ditetapkan dan siswa sudah mendaftar. Langkah Anda adalah ....</p>",
      "options": [
        "Menunda program hingga dana mencukupi agar kualitas VR dapat diwujudkan secara maksimal",
        "Mencari alternatif solusi dengan mengoptimalkan perangkat lunak gratis atau berkolaborasi dengan pihak eksternal agar prototipe tetap dapat berjalan",
        "Mengajukan proposal tambahan dana kepada manajemen dan sponsor sebelum mulai perencanaan prototipe agar program dapat sesuai dengan konsep awal",
        "Membuat versi sederhana dari program edukasi agar tetap dapat dijalankan dengan dana yang ada dan memenuhi jadwal siswa",
        "Mengalihkan fokus ke proyek lain yang lebih mudah dan aman untuk dijalankan dengan dana terbatas serta menunda program VR sepenuhnya"
      ],
      "scores": [
        2,
        5,
        3,
        4,
        1
      ],
      "trick": "Adaptif dalam menghadapi keterbatasan berarti mencari solusi kreatif dan fleksibel tanpa mengorbankan tujuan utama program. Kemampuan untuk berkolaborasi dan memanfaatkan sumber daya alternatif adalah ciri adaptabilitas yang baik. Opsi B adalah yang paling tepat karena mencari alternatif solusi dengan mengoptimalkan perangkat lunak gratis atau berkolaborasi dengan pihak eksternal untuk tetap menjalankan prototipe. Op",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-237",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Teknologi Informasi dan Komunikasi (Adaptif)<br>Anda adalah kepala sekolah yang akan menerapkan sistem Learning Management System (LMS) di sekolah. Namun, beberapa guru senior merasa kesulitan menggunakan teknologi dan cenderung menolak perubahan. Langkah Anda sebagai kepala sekolah adalah ....</p>",
      "options": [
        "Menyediakan mentor internal untuk sebagian guru senior agar belajar secara bertahap sambil tetap menjalankan tugasnya",
        "Memaksa guru senior mengikuti pelatihan intensif penuh agar bisa segera terbiasa menggunakan LMS",
        "Mengalihkan sebagian tugas administrasi guru senior ke guru muda atau staf IT sambil tetap mendorong mereka belajar LMS secara bertahap",
        "Menunda implementasi LMS sampai seluruh guru terbiasa menggunakan sistem digital tersebut",
        "Meminta guru senior untuk tetap menggunakan metode lama agar tidak mengganggu proses pembelajaran siswa"
      ],
      "scores": [
        5,
        3,
        4,
        1,
        2
      ],
      "trick": "Memimpin perubahan teknologi memerlukan pendekatan yang empatik dan bertahap, terutama bagi mereka yang kurang terbiasa dengan teknologi. Adaptif berarti menyesuaikan kecepatan dan metode pembelajaran dengan kemampuan individu. Opsi A adalah yang paling tepat karena menyediakan mentor internal yang memungkinkan guru senior belajar secara bertahap sambil tetap menjalankan tugas. Opsi B terlalu memaksa dan dapat menimb",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-238",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Teknologi Informasi dan Komunikasi (Adaptif)<br>Anda adalah konsultan yang ditugaskan untuk membantu UMKM beralih menggunakan sistem kasir digital. Namun, pemilik UMKM tersebut sudah berusia lanjut dan kurang percaya diri menggunakan teknologi. Sikap Anda adalah ....</p>",
      "options": [
        "Memaksa pemilik UMKM untuk menggunakan sistem kasir digital agar implementasi berjalan sesuai rencana",
        "Mengalihkan tugas implementasi ke staf lain yang lebih berpengalaman dan membiarkan pemilik UMKM memutuskan sendiri apakah mau ikut menggunakan sistem digital",
        "Menunda implementasi sistem digital sampai pemilik UMKM merasa siap dan yakin dapat mengoperasikannya",
        "Mengusulkan sistem kasir alternatif yang lebih sederhana atau manual sementara sambil menyiapkan pemilik UMKM untuk beralih ke digital di masa depan",
        "Menyediakan pelatihan singkat dan pendampingan langsung sehingga pemilik UMKM bisa belajar menggunakan sistem kasir digital secara bertahap"
      ],
      "scores": [
        1,
        2,
        3,
        4,
        5
      ],
      "trick": "Pendekatan yang adaptif terhadap perbedaan kemampuan teknologi memerlukan kesabaran, empati, dan dukungan yang berkelanjutan. Memberdayakan individu untuk belajar dengan cara yang sesuai adalah inti dari adaptabilitas. Opsi E adalah yang paling tepat karena menyediakan pelatihan singkat dan pendampingan langsung secara bertahap, yang memungkinkan pemilik UMKM belajar sesuai kemampuannya. Opsi A terlalu memaksa dan ti",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-240",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Teknologi Informasi dan Komunikasi (Adaptif)<br>Anda adalah panitia seminar yang akan dilaksanakan secara daring. Namun, beberapa peserta mengeluhkan koneksi internet yang tidak stabil dan meminta agar seminar direkam. Langkah Anda adalah ....</p>",
      "options": [
        "Menyediakan rekaman seminar yang dapat diakses ulang dengan ukuran file lebih ringan bagi peserta yang terkendala akses internet",
        "Tetap melaksanakan seminar secara daring sesuai rencana dan menyarankan peserta mencari jaringan internet yang lebih stabil secara mandiri",
        "Menunda pelaksanaan seminar sampai seluruh peserta memiliki akses internet yang memadai",
        "Mengurangi durasi seminar agar penggunaan kuota peserta tidak terlalu besar",
        "Mengalihkan seminar menjadi sepenuhnya berbasis teks (chat) meskipun interaksi menjadi sangat terbatas"
      ],
      "scores": [
        5,
        2,
        1,
        4,
        3
      ],
      "trick": "Adaptif terhadap kendala teknis peserta berarti mencari solusi yang memungkinkan akses yang setara dan mempertimbangkan keterbatasan yang ada. Fleksibilitas dalam penyampaian materi adalah kunci. Opsi A adalah yang paling tepat karena menyediakan rekaman dengan ukuran file yang lebih ringan, sehingga peserta dengan keterbatasan akses tetap dapat mengakses materi. Opsi B kurang responsif terhadap kebutuhan peserta. Op",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    },
    {
      "id": "mit26-tkp-tik-241",
      "subtest": "TKP",
      "hint": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue1": "Tentukan peran Anda dan akar masalah kasus dalam 1× baca, lalu langsung coret 3 opsi pasif, defensif, atau melanggar SOP.",
      "clue2": "Adu 2 opsi terkuat (Skor 5 vs 4): Skor 5 selalu verifikasi + solusi tuntas sesuai wewenang + kolaboratif/edukatif.",
      "stemHtml": "<p class=\"font-medium\">Sosial Budaya (Harmonis)<br>Anda adalah seorang siswa SMA. Di kelas Anda, ada teman bernama Milla yang berasal dari daerah lain dan memiliki logat bicara yang berbeda. Beberapa teman sering mengejek logatnya. Milla terlihat sedih dan mulai menarik diri dari pergaulan. Sikap Anda adalah ....</p>",
      "options": [
        "Menegur teman-teman yang mengejek Milla secara baik-baik dan mengajak mereka untuk lebih menghargai perasaan orang lain, serta memberikan dukungan kepada Milla agar tetap percaya diri",
        "Melaporkan tindakan tersebut kepada wali kelas agar mendapatkan pembinaan sambil tetap memberikan dukungan moral kepada Milla",
        "Menasihati teman-teman yang mengejek dengan menjelaskan bahwa tindakan tersebut tidak mencerminkan sikap terpuji dan dapat merugikan orang lain",
        "Mengajak Milla bergabung dalam kelompok pertemanan agar ia tidak merasa sendirian, sekaligus secara perlahan memberi pemahaman kepada teman-teman lain tentang pentingnya saling menghargai",
        "Menghibur Milla dan menyarankannya untuk lebih bersabar serta fokus pada hal-hal positif agar tidak terpengaruh ejekan"
      ],
      "scores": [
        4,
        3,
        2,
        5,
        1
      ],
      "trick": "Sikap harmonis dalam keberagaman budaya ditunjukkan dengan tindakan inklusif yang tidak hanya membantu korban tetapi juga berupaya mengubah pola pikir pelaku secara bertahap. Pendekatan yang paling efektif adalah yang menyentuh akar masalah dengan cara yang konstruktif. Opsi D adalah yang paling tepat karena mengajak Milla bergabung dalam kelompok pertemanan (dukungan sosial) sekaligus secara perlahan memberikan pema",
      "trap": "Terkecoh opsi Skor 4 yang terdengar sopan/aman namun masih pasif, kurang tuntas, atau melempar tanggung jawab."
    }
  ]
};
