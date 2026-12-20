# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary user:** Styfen Sagala, calon peserta CPNS 2027 yang belajar secara mandiri jangka panjang untuk menembus skor aman nasional SKD (target ≥ 432–470 / 550), dengan prioritas utama mendongkrak **TIU** dari baseline 115–120 menuju **145–155+** sembari mengunci konsistensi **TWK** (≥ 115) dan **TKP** (≥ 210).
- **Situation & job:** Latihan harian 20–90 menit di laptop atau tablet untuk benar-benar **memahami pola soal HOTS**, menghindari jebakan pengecoh, dan membentuk **refleks eksekusi cepat** tanpa stres tryout maraton 110 soal.

## Product Purpose

Platform **Drilling HOTS SKD CPNS 2027** yang 100% berfokus pada pembelajaran mendalam, pengenalan pola, dan pembentukan kecepatan menjawab soal **TIU, TWK, dan TKP** sesuai regulasi terbaru **KepmenPANRB Nomor 674 Tahun 2026** — **bukan** platform Simulasi CAT/Tryout panjang. Keberhasilan diukur dari perpindahan setiap topik menuju kuadran **Cepat & Tepat** dan kelulusan review jangka panjang (*Spaced Repetition*).

## Positioning

Berbeda dari portal tryout biasa yang hanya melempar 110 soal lalu menampilkan skor akhir, platform ini memisahkan proses belajar ke dalam **3 tahap kognitif** (*Bedah Pola → Refleks Pace → Micro-Drill Adaptif*), memetakan setiap soal ke **Matriks 4 Kuadran (Kecepatan × Akurasi)**, menyediakan **Coret Opsi**, **Clue 2 Lapis**, **Scratchpad TIU**, **Error Tagging + Catatan Pribadi**, serta **Spaced Repetition (H+1 / H+3 / H+7 / H+14)** agar pola yang sudah dipahami tidak pernah lupa menuju seleksi CPNS 2027.

## Operating Context

- **Acuan regulasi:** KepmenPANRB Nomor 674 Tahun 2026 (TWK 30 soal · TIU 35 soal · TKP 45 soal; pembaruan Penalaran Induktif, Perbandingan Kuantitatif 2–3 data, Penalaran Matriks 3×3, Empat Konsensus Kebangsaan, Bahasa Indonesia EYD V, dan Adaptasi Perkembangan TIK).
- **Ritual belajar:** Buka dashboard *Drilling Harian* → tuntaskan antrean review jatuh tempo → lakukan 1–2 sesi drilling topik prioritas atau Klinik Hitung Kilat TIU → beri tag penyebab kesalahan & 1 baris catatan pribadi → cek kemajuan 4 Kuadran.
- **Lingkungan teknis:** Aplikasi web statis modular (`index.html`, `manifest.json`, `css/whiteboard.css`, `js/generators.js`, `js/banks.js`, `js/kamus.js`, `js/app.js`, `vercel.json` — zero build step), tersimpan lokal di browser (`localStorage`) dengan Export/Import JSON, dan di-deploy langsung ke Vercel dari GitHub (`StyfenSaga/DrillingSoalCPNS`).

## Capabilities and Constraints

- **Fitur inti:** 4 menu ramping (*Drilling Harian*, *Topik HOTS*, *Klinik Salah & Catatan*, *Kamus Pola 674/2026*), generator prosedural tak terbatas untuk TIU (Kotak/Tabel, Operasi Setara, Deret Tabel/Negatif, Matriks/Analogi/Serial Figural SVG, Kecukupan Data, Analitis Kotak Angka, Tabel Seleksi 2 Syarat), bank soal terkurasi HOTS TWK & TKP, mode Bedah Pola & Refleks Pace, Coret Opsi, Clue 2 Lapis, Scratchpad digital TIU, Klinik Hitung Kilat 15 Detik, Spaced Repetition, Error Tagging, Catatan Pribadi, dan toggle Mode Terang (Whiteboard) / Mode Gelap (Study Board).
- **Batasan tegas:** Tidak menyediakan Simulasi CAT 110 soal / 100 menit; tidak memerlukan backend atau login; wajib tetap 100% static HTML/CSS/JS yang cepat dimuat dan siap offline setelah terbuka.

## Brand Commitments

- **Nama kerja:** Drilling Studio HOTS · CPNS 2027 (Whiteboard Study Desk).
- **Suara & nada:** Tajam, tutor-pribadi, praktis, bebas basa-basi motivator klise — fokus langsung pada *cara scan 5 detik pertama*, *trik cepat*, dan *jebakan utama*.
- **Referensi visual pengikat:** [whiteboard-illustration-ref.jpg](docs/references/whiteboard-illustration-ref.jpg) — estetika *Whiteboard Illustration* (papan tulis putih bersih, tinta spidol biru kobalt `#1D56E8`, tinta spidol hitam arang `#181C24`, ilustrasi garis monoline biru, aksen coretan spidol, dan bilah tulang punggung biru kobalt di sisi kiri).

## Evidence on Hand

- [docs/BLUEPRINT_DRILLING_CPNS_2027.md](docs/BLUEPRINT_DRILLING_CPNS_2027.md): Blueprint arsitektur 4 menu dan fitur belajar *Cepat · Tepat · Paham*.
- [docs/RISET_KISI_KISI_DAN_BANK_SOAL_CPNS_2027.md](docs/RISET_KISI_KISI_DAN_BANK_SOAL_CPNS_2027.md): Kompilasi regulasi resmi KepmenPANRB 674/2026 & direktori bank soal HOTS.
- [docs/EVALUASI_RECORD_TO_ALFAIZ.md](docs/EVALUASI_RECORD_TO_ALFAIZ.md): Evaluasi personal 2 TO Al Faiz (baseline TWK 105–110, TIU 115–120, TKP 200–216) beserta pola soal & acuan UX review opsi.
- [docs/references/whiteboard-illustration-ref.jpg](docs/references/whiteboard-illustration-ref.jpg): Moodboard & referensi sistem visual Whiteboard Illustration.

## Product Principles

1. **Paham dulu, lalu Tepat, baru Cepat:** Jangan pernah memaksa timer ketat sebelum pola soal benar-benar terkunci.
2. **Satu layar, satu fokus belajar:** Hilangkan elemen kompetitif atau simulasi penuh yang memecah konsentrasi saat membedah soal HOTS.
3. **Setiap kesalahan harus melahirkan pelajaran:** Tidak ada soal salah yang lewat begitu saja tanpa tag penyebab, pembeda pengecoh, dan jadwal ulang otomatis.
4. **Keterbacaan soal adalah segalanya:** Gaya papan tulis memberi karakter dan energi belajar, tetapi teks soal panjang (TWK/TKP) dan angka TIU wajib tampil super jernih dan nyaman dibaca lama.

## Accessibility & Inclusion

- Kontras teks soal dan opsi wajib memenuhi minimal WCAG AA (≥ 4.5:1) di Mode Terang (*Whiteboard*) maupun Mode Gelap (*Midnight Study Board*).
- Navigasi keyboard penuh (`A–E`, `Enter`, `←/→`, `X` coret opsi, `H` clue, `R` ragu, `S` scratchpad) dengan fokus visual jelas untuk kecepatan drilling harian.
