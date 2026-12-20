# Drilling Studio HOTS · CPNS 2027 (Whiteboard Study Desk v3.0)

Platform latihan **drilling soal HOTS SKD CPNS 2027** (**TIU, TWK, TKP**) yang 100% berfokus pada **pemahaman pola, ketepatan eliminasi jebakan, dan kecepatan refleks** mengacu resmi pada **KepmenPANRB Nomor 674 Tahun 2026** (tanpa Simulasi CAT maraton). Dibangun sebagai aplikasi web statis modular (**zero build step**), siap langsung deploy ke Vercel.

---

## Fitur Utama v3.0

### 1. Arsitektur 4 Menu Fokus (*Whiteboard Study Desk* + *Midnight Study Board*)
- **`Drilling Harian`:** Misi latihan harian otomatis (antrean review *Spaced Repetition*, rekomendasi topik terlemah, pemanasan Hitung Kilat), jadwal mingguan tutor, *daily streak*, **Micro-Drill Adaptif (10 Soal)**, dan **Matriks 4 Kuadran** (*Cepat & Tepat · Lambat tapi Tepat · Cepat tapi Salah · Lambat & Salah*).
- **`Topik HOTS` (13 Topik Lengkap 674/2026):**
  - **TIU (9 Topik · 480+ HOTS & 9 Generator Prosedural Tak Terbatas):** Analitis Kotak Angka / Urutan / Tabel Seleksi 2 Syarat, Figural Analogi 4 Kotak & Serial Rotasi SVG, Penalaran Matriks 3×3 Figural SVG, Kecukupan Data & Perbandingan 2–3 Data, Soal Cerita HOTS (Papas/Susul, Proyek Stop, Diskon Ganda, Rata-Rata Gabungan), Penalaran Induktif & Silogisme (80 HOTS), Pola Kotak/Tabel 4×4, Operasi Setara 4-Digit, Deret Tabel Negatif & 2–3 Larik.
  - **TWK (2 Topik · 180 HOTS):** Bahasa Indonesia, Gagasan Utama & EYD V (80 HOTS) + Empat Konsensus Kebangsaan, Integritas, Nasionalisme & Bela Negara (100 HOTS).
  - **TKP (2 Topik · 180 HOTS Skor 1–5 Tanpa Label Aspek):** Pelayanan Publik & Jejaring Kerja (90 HOTS) + Adaptasi TIK, Sosbud, Profesionalisme & Anti-Radikalisme (90 HOTS).
  - **Klinik Hitung Kilat (15 dtk/soal):** Flash drill khusus pecahan istimewa (`1/8, 3/8, 1/6, 5/6`), perkalian cantik (`×125, ×25`), identitas `a² − b²`, dan kuadrat cepat `13²–29²`.
- **`Klinik Salah` (*Spaced Repetition* & *Error Log*):** Jadwal ulang otomatis **H+1 → H+3 → H+7 → H+14** (Box 1–4), **Error Tagging** (`#SalahPola`, `#KenaJebakan`, `#SalahHitung`, `#Kelamaan`), **Catatan Pribadi** per soal, **Riwayat Sesi**, serta **Export / Import JSON**.
- **`Kamus Pola` (674/2026):** Peta regulasi verbatim KepmenPANRB 674/2026, tabel pecahan istimewa & rumus TIU, adu konsep kembar TWK, radar EYD V + pencarian live kata baku/tidak baku, pasal krusial UUD 1945, dan filter 3 langkah Skor 5 vs 4 TKP.

### 2. Alat Bantu Belajar Aktif di Ruang Drilling
- **2 Tahap Latihan:** **Bedah Pola** (Clue 2 Lapis + pembahasan langsung) & **Refleks Pace** (tanpa hint, kejar target detik per soal).
- **Coret Opsi (`✕`):** Coret opsi pengecoh dengan garis spidol untuk melatih eliminasi cepat.
- **Clue 2 Lapis (Awan Spidol):** *Clue 1 (Cara Scan 5 Detik)* → *Clue 2 (Langkah Awal)*.
- **Coretan Papan Tulis (*Scratchpad Canvas*):** Kanvas coret-coret bertitik langsung di samping soal TIU (3 warna spidol, dukung mouse/trackpad/sentuh).
- **Badge Review Inline:** Tag `Pilihan Kamu`, `Kunci Jawaban`, dan bobot `+1..+5 Poin` TKP langsung di dalam kartu opsi.
- **Toggle Tema:** **Whiteboard Daylight** (default) ↔ **Midnight Study Board** (Dark Mode).
- **Keyboard Shortcuts:** `A–E` pilih, `Enter` cek/lanjut, `←/→` pindah nomor, `H` clue, `R` ragu, `B` simpan, `S` buka/tutup coretan.

---

## Struktur Proyek (Zero-Build Static)

```text
├── index.html                  # Shell utama 4 menu + Whiteboard Stage
├── manifest.json               # Metadata PWA-lite (Home Screen / Dock)
├── vercel.json                 # Konfigurasi static deploy Vercel
├── css/whiteboard.css          # Token & komponen dari DESIGN.md
├── js/
│   ├── generators.js           # 9 generator prosedural TIU + Flash Drill 15 dtk
│   ├── banks.js                # 480 soal HOTS terkurasi (TIU, TWK, TKP 1–5)
│   ├── kamus.js                # Data Kamus Pola KepmenPANRB 674/2026
│   └── app.js                  # Mesin drilling, SRS, 4 Kuadran, Scratchpad & Error Log
├── DESIGN.md                   # Sistem desain "The Whiteboard Study Desk"
├── PRODUCT.md                  # Prinsip & strategi produk
├── .impeccable/design.json     # Sidecar token & preview komponen
└── docs/                       # Blueprint, riset 674/2026 + FR 2024–2026, & sumber resmi
```

## Menjalankan Lokal & Deploy ke Vercel

```bash
python3 -m http.server 8000
```
Buka `http://localhost:8000`. Untuk deploy ke Vercel, hubungkan repo `StyfenSaga/DrillingSoalCPNS` di [vercel.com/new](https://vercel.com/new) dengan Framework Preset **Other** (Static HTML).

## Lisensi & Atribusi Sumber Terbuka
- Regulasi acuan: Salinan resmi **KepmenPANRB No. 674/2026**, **406/2026**, dan **321/2024** (`jdih.menpan.go.id`).
- Sebagian bank soal terkurasi diadaptasi dari repositori open-source berlisensi **MIT**: `DeJavi08/cat-snbt-skd`, `RokiFauziErenJaegar/jalurasn`, dan `faridhafizh/learn-cpns` (salinan lisensi tersimpan di `docs/sources/`).
