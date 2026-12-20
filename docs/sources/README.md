# Arsip Lengkap Sumber Resmi & Dataset Bank Soal Lokal (`docs/sources/`)

Folder ini menyimpan **3 PDF salinan resmi Keputusan Menteri PANRB** (CPNS 2024, Sekolah Kedinasan 2026, & CPNS 2026/2027) serta **3.630 soal open-source berlisensi MIT** (ditambah 140+ soal HOTS terkurasi & generator prosedural tak terbatas di aplikasi) sebagai bahan acuan utama **Drilling Studio HOTS · CPNS 2027**.

---

## 1. Salinan PDF Regulasi Resmi KemenPANRB (`regulasi/`)

| File | Regulasi Resmi | Cakupan & Temuan Verbatim |
| :--- | :--- | :--- |
| **[2026kepmenpanrb674.pdf](regulasi/2026kepmenpanrb674.pdf)** *(24 hal · 301 KB)* + [teks ekstrak](regulasi/2026kepmenpanrb674_extracted.txt) | **KepmenPANRB No. 674 Tahun 2026** *(20 Nov 2026 · CPNS 2026/2027)* | **Acuan Utama CPNS 2027.** Memperkenalkan format baru: TWK (*Empat Konsensus Kebangsaan*, *Bahasa Indonesia*), TIU (*Penalaran Induktif*, *Perbandingan Kuantitatif 2–3 Data*, *Penalaran Matriks*), TKP (*Adaptasi Perkembangan TIK*, PG 166). |
| **[2026kepmenpanrb406.pdf](regulasi/2026kepmenpanrb406.pdf)** *(7 hal · 808 KB)* + [teks ekstrak](regulasi/2026kepmenpanrb406_extracted.txt) | **KepmenPANRB No. 406 Tahun 2026** *(Sekolah Kedinasan 2026)* | Ambang batas Sekdin 2026: TWK 65, TIU 80, TKP 156 (Afirmasi: Kumulatif ≥ 281, TIU ≥ 55). Masih memakai nomenklatur sebelumnya (*Pilar Negara*, *Bahasa Negara*, *Analogi Kata*, *Figural Ketidaksamaan*) — membuktikan pembaruan besar resmi dimulai pada **674/2026**. |
| **[2024kepmenpanrb321.pdf](regulasi/2024kepmenpanrb321.pdf)** *(1,5 MB)* | **KepmenPANRB No. 321 Tahun 2024** *(CPNS 2024)* | Acuan historis SKD CPNS 2024 (TWK 65, TIU 80, TKP 166) sebagai pembanding evolusi kebijakan BKN/KemenPANRB. |

---

## 2. Dataset Bank Soal Open-Source Berlisensi MIT (**3.630 Soal!**)

### A. `cat-skd-2526-mit/` — **2.530 Soal SKD 2025/2026 & CASN 2026**
- **Sumber:** `https://github.com/DeJavi08/cat-snbt-skd` ([LICENSE](cat-skd-2526-mit/LICENSE) — MIT License)
- **Isi:** **23 paket lengkap × 110 soal = 2.530 soal** (`CAT SKD 01–20 - 2526`, `CAT SKD S01–S06 - 2526`, `CAT SKD BB 01–04 - 2526`, serta `CAT SKD CASN 2026 - PART 31 & 32`) dengan struktur super lengkap: `nomor`, `subtes`, `soal`, `pilihan (A–E)`, `jawaban`, `poin` (bobot 1–5 TKP), dan `pembahasan`.

### B. `jalurasn-mit/` — **1.100 Soal SKD CPNS 2026**
- **Sumber:** `https://github.com/RokiFauziErenJaegar/jalurasn` ([LICENSE](jalurasn-mit/LICENSE) — MIT License)
- **Isi:** **10 paket lengkap (`paket-01.json` s.d. `paket-10.json`) = 1.100 soal** (300 TWK · 350 TIU · 450 TKP) lengkap dengan sub-aspek dan pembahasan.

### C. `learn-cpns-mit/` — **Rangkuman Materi & Rumus Cepat SKD**
- **Sumber:** `https://github.com/faridhafizh/learn-cpns` ([LICENSE](learn-cpns-mit/LICENSE) — MIT License)
- **Isi:** [tiu.ts](learn-cpns-mit/tiu.ts), [twk.ts](learn-cpns-mit/twk.ts), [tkp.ts](learn-cpns-mit/tkp.ts) — referensi bahan untuk menu **`04 Kamus Pola 674/2026`**.

---

## 3. Aturan Kurasi Ketat Sebelum Masuk ke Platform Drilling v3.0
Dari total **3.770+ soal lokal** (3.630 MIT + 140+ HOTS terkurasi awal):
1. **Filter 674/2026:** Soal berformat usang (*Analogi Kata*, *Figural Ketidaksamaan*, hafalan tanggal/tahun mentah, atau soal yang bergantung pada gambar eksternal yang hilang) **disaring keluar**.
2. **Standar HOTS & Tutor:** Soal yang lolos kurasi diperkaya dengan **Clue 1 & Clue 2 (2 lapis)**, **Trik Cepat**, **Jebakan Utama**, dan **bobor 1–5 TKP lengkap tanpa label aspek**, lalu digabungkan dengan **generator prosedural tak terbatas** (TIU Kotak/Tabel, Deret Negatif, Operasi Setara, Matriks 3×3, Analogi 4 Kotak & Serial SVG, Kecukupan Data, Analitis Kotak Angka, dan Tabel Seleksi 2 Syarat).
