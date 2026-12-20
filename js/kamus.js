// Kamus Pola & Cheat Sheet HOTS SKD CPNS 2026/2027 (Acuan Verbatim KepmenPANRB 674/2026)
window.KAMUS_POLA = {
  regulasi: {
    nomor: "KepmenPANRB No. 674 Tahun 2026",
    tanggal: "20 November 2026",
    ringkasan: [
      { subtes: "TWK", jumlah: "30 soal", pg: "≥ 65", aman: "≥ 115", update: "Pilar Negara → Empat Konsensus Kebangsaan; Bahasa Negara → Bahasa Indonesia (EYD V & evaluasi paragraf)." },
      { subtes: "TIU", jumlah: "35 soal", pg: "≥ 80", aman: "≥ 150", update: "Analogi Kata dihapus → Penalaran Induktif; Ketidaksamaan Gambar dihapus → Penalaran Matriks 3×3; Perbandingan Kuantitatif 2–3 data." },
      { subtes: "TKP", jumlah: "45 soal", pg: "≥ 166", aman: "≥ 205", update: "TIK dipertegas → Adaptasi terhadap Perkembangan TIK (etika AI, keamanan data, layanan digital). Tanpa label aspek." }
    ]
  },

  tiuPecahan: [
    { frac: "1/2", dec: "0,500", pct: "50%" },
    { frac: "1/3", dec: "0,333", pct: "33,33%" },
    { frac: "2/3", dec: "0,667", pct: "66,67%" },
    { frac: "1/4", dec: "0,250", pct: "25%" },
    { frac: "3/4", dec: "0,750", pct: "75%" },
    { frac: "1/5", dec: "0,200", pct: "20%" },
    { frac: "1/6", dec: "0,167", pct: "16,67%" },
    { frac: "5/6", dec: "0,833", pct: "83,33%" },
    { frac: "1/8", dec: "0,125", pct: "12,5%" },
    { frac: "3/8", dec: "0,375", pct: "37,5%" },
    { frac: "5/8", dec: "0,625", pct: "62,5%" },
    { frac: "7/8", dec: "0,875", pct: "87,5%" },
    { frac: "1/12", dec: "0,083", pct: "8,33%" },
    { frac: "1/16", dec: "0,0625", pct: "6,25%" }
  ],

  tiuRumus: [
    { judul: "Perkalian Cantik", rumus: "×125 = ÷8 × 1.000 · ×25 = ÷4 × 100 · ×5 = ÷2 × 10", catatan: "Selalu pecah faktor & cek digit satuan untuk langsung mencoret 3 opsi." },
    { judul: "Identitas Selisih Kuadrat", rumus: "a² − b² = (a − b)(a + b)", catatan: "Jangan pernah kuadratkan manual! Berlaku juga untuk desimal & pecahan." },
    { judul: "Deret Tabel Urutan Ke-n", rumus: "Uₙ = Uₖ + (n − k) × b", catatan: "Waspada beda negatif (melewati 0 sampai minus seperti pola TO Al Faiz)." },
    { judul: "Berpapasan vs Menyusul", rumus: "Papas: t = J ÷ (v₁+v₂) · Susul: t = J_awal ÷ (v₂−v₁)", catatan: "Untuk menyusul, tambahkan t ke jam berangkat kendaraan KE-2!" },
    { judul: "Tambahan Pekerja Proyek Stop", rumus: "Tambahan = (Pekerja Awal × Hari Stop) ÷ Sisa Hari Efektif", catatan: "Pastikan apakah soal menanyakan TAMBAHAN pekerja atau TOTAL pekerja akhir." },
    { judul: "Kecukupan Data (3 Uji Jebakan)", rumus: "Uji x = 0 · x < 0 (negatif) · x = 0,5 (pecahan)", catatan: "Saat menguji Pernyataan (2), tutup total informasi dari Pernyataan (1)!" },
    { judul: "Analitis Kata Kunci Mutlak", rumus: 'Kunci dulu syarat "HANYA", "TEPAT", "DI UJUNG"', catatan: 'Begitu kotak bersyarat "hanya" terpenuhi jumlahnya, tutup rapat kotak itu.' },
    { judul: "Figural Eliminasi 1-Elemen", rumus: "Lacak 1 objek paling mencolok → coret 3 opsi dulu", catatan: "Jangan amati seluruh gambar sekaligus; cek rotasi dulu, baru warna & titik sudut." }
  ],

  twkKonsepKembar: [
    {
      konsep: "Integritas",
      inti: "Keselarasan pikiran, perkataan, sikap, dan tindakan berbasis kejujuran, tanggung jawab, & keteguhan moral.",
      pembeda: "Fokus ke KONSISTENSI ATURAN & ANTI-KOMPROMI pribadi meski tidak diawasi atau pelaku sudah mengembalikan uang."
    },
    {
      konsep: "Nasionalisme",
      inti: "Cinta tanah air, kesadaran berbangsa/bernegara, penghargaan keberagaman SARA, & persatuan.",
      pembeda: "Fokus ke PERSATUAN LINTAS GOLONGAN, bangga produk/budaya bangsa, kepentingan nasional di atas golongan."
    },
    {
      konsep: "Bela Negara",
      inti: "Kesiapan menjaga kedaulatan, keutuhan wilayah, & keselamatan bangsa sesuai profesi dan aturan.",
      pembeda: "Fokus ke RESPONS TERHADAP ANCAMAN (militer maupun non-militer: hoaks, siber, radikalisme, pelemahan ekonomi)."
    },
    {
      konsep: "Empat Konsensus (Sila 2+3 vs Sila 4)",
      inti: "Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika sebagai landasan hukum & bernegara.",
      pembeda: "Sila 2+3 = solidaritas, hormati hak & keberagaman. Sila 4 = musyawarah mufakat & keputusan kolektif. Jangan tertukar!"
    }
  ],

  twkEyd: {
    penyakitKalimat: [
      { nama: "Subjek Hilang (Preposisi di Awal)", salah: "Dalam rapat itu membahas anggaran 2027.", benar: "Rapat itu membahas anggaran 2027. / Dalam rapat itu dibahas anggaran 2027." },
      { nama: "Pleonasme (Kata Berlebih)", salah: "Berdasarkan dari hasil evaluasi agar supaya efektif.", benar: "Berdasarkan hasil evaluasi agar efektif." },
      { nama: "Tanda Koma Keliru", salah: "Ia menyatakan bahwa, proyek selesai sedangkan tim siap.", benar: "Ia menyatakan bahwa proyek selesai, sedangkan tim siap." },
      { nama: "Luluh meN- + K-P-T-S", salah: "Mempengaruhi, mempesona, mengkomunikasi, memproses (luluh).", benar: "Memengaruhi, memesona, mengomunikasikan (1 konsonan luluh); memproses, mengkritik (klaster tidak luluh)." }
    ],
    kataBaku: [
      ["Aktivitas", "Aktifitas"], ["Analisis", "Analisa"], ["Antre", "Antri"], ["Apotek", "Apotik"],
      ["Asas", "Azas"], ["Atlet", "Atlit"], ["Cendekiawan", "Cendikiawan"], ["Diagnosis", "Diagnosa"],
      ["Efektif", "Efektip"], ["Ekosistem", "Ekosistim"], ["Frekuensi", "Frekwensi"], ["Gizi", "Gisi"],
      ["Hakikat", "Hakekat"], ["Hierarki", "Hirarki"], ["Ijazah", "Ijasah"], ["Ikhlas", "Ihlas"],
      ["Indra", "Indera"], ["Jadwal", "Jadual"], ["Jenderal", "Jendral"], ["Karier", "Karir"],
      ["Kompleks", "Komplek"], ["Kreativitas", "Kreatifitas"], ["Kualitas", "Kwalitas"], ["Kuitansi", "Kwitansi"],
      ["Lembap", "Lembab"], ["Manajemen", "Managemen"], ["Menerapkan", "Menterapkan"], ["Mengubah", "Merubah"],
      ["Metode", "Metoda"], ["Nasihat", "Nasehat"], ["Objek", "Obyek"], ["Praktik", "Praktek"],
      ["Provinsi", "Propinsi"], ["Risiko", "Resiko"], ["Sekadar", "Sekedar"], ["Sistem", "Sistim"],
      ["Standar", "Standard"], ["Subjek", "Subyek"], ["Teknik", "Tehnik"], ["Zaman", "Jaman"]
    ],
    pasalUud: [
      { pasal: "Pasal 1 (1–3)", isi: "Indonesia negara kesatuan (republik), kedaulatan di tangan rakyat, negara hukum." },
      { pasal: "Pasal 23E", isi: "BPK memeriksa pengelolaan dan tanggung jawab keuangan negara secara bebas dan mandiri." },
      { pasal: "Pasal 24C", isi: "Mahkamah Konstitusi menguji UU terhadap UUD, sengketa kewenangan lembaga negara, pembubaran parpol, & sengketa pemilu." },
      { pasal: "Pasal 27 (1–3)", isi: "Kesamaan di depan hukum, hak pekerjaan & penghidupan layak, hak & kewajiban bela negara." },
      { pasal: "Pasal 28E & 28J", isi: "Kebebasan beragama, berserikat, berpendapat (28E); wajib hormati HAM orang lain & pembatasan UU (28J)." },
      { pasal: "Pasal 30 (1–2)", isi: "Pertahanan & keamanan negara melalui sistem Sishankamrata (TNI/Polri kekuatan utama, rakyat pendukung)." },
      { pasal: "Pasal 31 & 33", isi: "Hak pendidikan & anggaran minimal 20% (31); perekonomian kekeluargaan, cabang penting & SDA dikuasai negara (33)." }
    ]
  },

  tkpFilter: [
    { langkah: "Langkah 1 (0–15 dtk)", judul: "Kunci Peran & Akar Masalah", detail: "Baca 1× saja. Tentukan posisi Anda (petugas loket, koordinator, rekan kerja, atau pimpinan) dan inti dilemanya." },
    { langkah: "Langkah 2 (15–25 dtk)", judul: "Coret 3 Opsi Lemah (Skor 1–3)", detail: "Langsung coret opsi yang pasif/diam saja, emosional/debat terbuka, egois, atau melanggar SOP/aturan." },
    { langkah: "Langkah 3 (25–35 dtk)", judul: "Adu 2 Opsi Terkuat (Skor 5 vs Skor 4)", detail: "Skor 4 biasanya sopan tapi pasif atau melempar masalah. Skor 5 selalu: (1) Verifikasi fakta/keamanan dulu, (2) Solusi tuntas sesuai wewenang, (3) Kolaboratif/edukatif agar tim ikut mandiri." }
  ],

  tkpAspek: [
    { aspek: "Pelayanan Publik", skor5: "Ramah, empatik pada kelompok rentan, tetap layani tuntas sesuai SOP meski jelang tutup/sistem error.", jebakan4: "Sopan tapi meminta warga datang besok atau melempar antrean ke rekan lain." },
    { aspek: "Jejaring Kerja", skor5: "Proaktif membangun dialog, berbagi informasi, menyamakan persepsi lintas unit/mitra.", jebakan4: "Menunggu pihak lain menghubungi atau hanya melaporkan masalah tanpa menawarkan jembatan." },
    { aspek: "Sosial Budaya", skor5: "Menghargai keragaman adat/budaya, menjadi penengah dialogis yang adil tanpa memaksakan kebiasaan sendiri.", jebakan4: "Toleran secara pasif (diam saja) tanpa berupaya mencairkan ketegangan." },
    { aspek: "Adaptasi TIK (674/2026)", skor5: "Cepat belajar teknologi/AI baru, patuh keamanan data kantor, & sabar mendampingi rekan senior agar mandiri.", jebakan4: "Mengerjakan semua tugas rekan senior (target tercapai tapi tidak mendidik) atau belajar sendiri saja." },
    { aspek: "Profesionalisme", skor5: "Tuntas, akuntabel, patuh prioritas/SOP, menjaga integritas di bawah tekanan deadline atau konflik pribadi.", jebakan4: "Mengiyakan semua permintaan tanpa manajemen prioritas sehingga kualitas kerja turun." },
    { aspek: "Anti-Radikalisme", skor5: "Kritis memverifikasi informasi, menegur konten intoleran secara persuasif/personal, & lapor jalur resmi bila mengancam NKRI.", jebakan4: "Keluar dari grup WA atau langsung berdebat emosional di ruang publik/grup." }
  ]
};
