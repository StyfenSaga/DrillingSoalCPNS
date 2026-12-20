# Drilling Studio HOTS CAT BKN · SKD CPNS 2026/2027

Platform latihan drilling & simulasi CAT HOTS SKD CPNS (**TIU, TWK, TKP**) mengacu **KepmenPANRB 674/2026** (target aman nasional **432+ / 550**). Dibangun sebagai aplikasi web statis mandiri (zero build step) yang siap langsung deploy ke Vercel.

## Fitur Utama

### 1. Drilling Terfokus per Topik (10 Topik · TIU, TWK, TKP)
- **TIU (6 Topik)**: Pola Kotak 2×2 & Tabel 4×4 (8 pola acak), Operasi Setara 4-Digit & Estimasi Desimal (6 pola acak), Penalaran Matriks 3×3 Figural SVG (6 pola acak), Deret Tabel Suku ke-12 / 2–3 Larik / Pecahan (7 pola acak), Kecukupan Data & Perbandingan 2–3 Variabel (hybrid generator + 15 HOTS), serta Penalaran Induktif, 2 Argumen & Analitis (25 HOTS).
- **TWK (2 Topik)**: Bahasa Indonesia & Evaluasi Paragraf EYD V (25 HOTS) dan Empat Konsensus, Tokoh Sejarah & Integritas (25 HOTS).
- **TKP (2 Topik)**: Pelayanan Publik & Jejaring Kerja (25 kasus skor 1–5) dan Adaptasi TIK, Sosbud, Profesionalisme & Anti Radikalisme (25 kasus skor 1–5).
- **2 Mode Latihan**: **Mode Kunci Pola** (pembahasan, trik cepat BKN & jebakan langsung per soal) dan **Mode Speed Drill** (timer mundur ketat per sesi) dengan pilihan **5 / 10 / 15 soal**.

### 2. Simulasi CAT BKN Resmi (Mix TWK · TIU · TKP)
- **Mini CAT Kilat (22 Soal · 20 Menit)**: 6 TWK + 7 TIU + 9 TKP (proyeksi otomatis ke skala 550).
- **Tryout CAT Menengah (55 Soal · 50 Menit)**: 15 TWK + 18 TIU + 22 TKP (proyeksi otomatis ke skala 550).
- **Full SKD CAT Resmi (110 Soal · 100 Menit)**: 30 TWK + 35 TIU + 45 TKP (100% soal unik).
- **Rapor Ambang Batas Otomatis**: Evaluasi kelulusan per subtes (**TWK ≥ 65**, **TIU ≥ 80**, **TKP ≥ 166**) serta indikator zona aman **≥ 432 / 550**.

### 3. Antarmuka CAT & Keyboard Shortcuts
- **Navigasi Nomor Soal CAT** interaktif dengan status warna (Terjawab, Ragu-Ragu, Belum, Skor 5 / Salah).
- **Tandai Ragu-Ragu**, **Bookmark / Simpan Soal**, serta filter pembahasan pasca-sesi (**Semua / Salah / Over Target / Ragu-Ragu**).
- **Keyboard Shortcuts**: `A–E` pilih opsi, `Enter` cek kunci / lanjut, `← / →` pindah soal, `R` ragu-ragu, `B` bookmark, `H` rumus cepat.

### 4. Bank Salah, Bookmark, Riwayat Sesi & Backup Progres
- Soal yang belum Skor 5 otomatis masuk ke **Bank Salah & Bookmark** untuk langsung di-drill ulang lintas sesi.
- **Riwayat Sesi** menyimpan 20 sesi terakhir beserta skor, akurasi, pace, dan status Ambang Batas CAT.
- **Export / Import JSON** untuk backup & pindah progres antar perangkat/browser.

## Menjalankan Secara Lokal

Cukup buka `index.html` di browser atau jalankan server statis lokal:

```bash
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Deploy ke Vercel

1. Hubungkan repositori GitHub `StyfenSaga/DrillingSoalCPNS` di [vercel.com/new](https://vercel.com/new).
2. Pilih Framework Preset **Other** (Static HTML) tanpa perintah build.
3. Klik **Deploy** — aplikasi langsung online.
