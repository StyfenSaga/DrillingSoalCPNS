---
name: Drilling SKD 2027 — Swiss-Editorial Study Workspace
description: "Sistem desain Swiss-Editorial Study Workspace (v4.0) yang tenang, presisi, dan bebas AI-slop untuk latihan soal HOTS SKD CPNS 2027 (KepmenPANRB 674/2026)."
colors:
  paper: "#FFFFFF"
  paper-subtle: "#F9FAFB"
  paper-hover: "#F4F5F7"
  ink: "#0E1116"
  ink-secondary: "#4B5563"
  ink-muted: "#767E8C"
  rule: "#E5E7EB"
  rule-strong: "#D1D5DB"
  cobalt: "#1B4FD8"
  cobalt-hover: "#153FB0"
  cobalt-soft: "#EEF3FF"
  ok: "#15803D"
  ok-soft: "#F0FDF4"
  err: "#C81E1E"
  err-soft: "#FEF2F2"
  warn: "#B45309"
  warn-soft: "#FFFBEB"
  dark-paper: "#0C0E12"
  dark-subtle: "#13161C"
  dark-ink: "#F3F4F6"
  dark-rule: "#232833"
  dark-cobalt: "#6090FF"
typography:
  editorial-display:
    fontFamily: "'Instrument Serif', Georgia, serif"
    fontSize: "clamp(2.25rem, 4.2vw, 3.35rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  section-heading:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.65
  mono-tabular:
    fontFamily: "'JetBrains Mono', ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 500
    fontFeature: "'tnum' 1"
rounded:
  sm: "6px"
  md: "8px"
  lg: "10px"
---

# Drilling SKD 2027 — Swiss-Editorial Study Workspace (v4.0)

## 1. Filosofi Desain & Prinsip Anti-Slop

Platform ini dirancang seperti ruang baca & lembar ujian editorial modern — setenang kertas putih murni dengan hirarki tipografi yang tegas, bukan dashboard SaaS generik.

**Aturan Wajib:**
- **Kanvas Kertas Murni (`#FFFFFF` / Dark `#0C0E12`)**: Tidak ada latar belakang abu-abu muda dengan kartu putih mengambang bertumpuk (*card-in-card bento*).
- **Arsitektur Garis `1px` (*Hairline Rules*)**: Pemisah antar-seksi, daftar Misi Hari Ini, 13 Indeks Topik HOTS, dan tabel Kamus Pola menggunakan garis tipis `1px solid var(--rule)` yang presisi.
- **Satu Aksen Warna Terkontrol**: Hanya **International Cobalt (`#1B4FD8`)** untuk CTA utama, indikator tab aktif, dan penekanan editorial miring (*Instrument Serif Italic*).
- **Bebas Elemen Dekoratif AI-Slop**:
  - Tidak ada *pastel traffic-light metric cards* (Matriks 4 Kuadran memakai grid `2×2` garis tipis dengan titik indikator kecil `7px`).
  - Tidak ada ilustrasi *stick-figure* SVG generik atau font *handwriting* (*Kalam*).
  - Tidak ada fitur **Papan Coretan / Scratchpad** dan tidak ada **Simulasi CAT 110 soal** — 100% fokus drilling pemahaman pola, eliminasi pengecoh (Coret Opsi), dan kecepatan refleks.

## 2. Hierarki Tipografi

1. **Display Editorial (`Instrument Serif`)**: Digunakan secara hemat untuk judul halaman utama (`Latihan HOTS SKD CPNS 2027`, `Indeks Topik HOTS`, `Klinik Salah`, `Kamus Pola`).
2. **Antarmuka & Naskah Soal (`Inter`)**: Keterbacaan maksimal untuk soal penalaran panjang, opsi jawaban A–E, dan pembahasan tutor.
3. **Angka, Indeks & Timer (`JetBrains Mono`, `tabular-nums`)**: Dipakai untuk nomor indeks (`01`–`13`), timer detik per soal, matriks 4 kuadran, persentase penguasaan, dan rumus matematika.

## 3. Tata Letak Utama

- **Top Navigation Bar (`56px`, sticky, `1px` bottom hairline)**: Merek minimal di kiri, 4 tab navigasi bergaris bawah (*Harian*, *Topik HOTS*, *Klinik Salah*, *Kamus Pola*), serta indikator *Streak* dan tombol *Dark Mode* di kanan. Pada mobile (`< 768px`), navigasi berpindah ke *bottom tab bar* tetap tanpa *horizontal overflow*.
- **Dashboard (`Harian`)**:
  - Blok pembuka editorial dengan 1 tombol primer kobalt (*Mulai Micro-Drill 10 Soal*), 1 tombol sekunder (*Hitung Kilat 15 dtk*), 1 tautan teks (*Lihat 13 Topik*), dan *inline metric strip* 4 angka tepat di kanan (tanpa kotak KPI kosong di bawah).
  - Grid 2 kolom di bawah garis pemisah: **Misi Hari Ini** (daftar 3 baris beraturan + fokus jadwal mingguan) di kiri, dan **Matriks 4 Kuadran** (grid crosshair `2×2` bersih) di kanan.
- **Indeks Topik HOTS (`Topik HOTS`)**: Daftar indeks 13 baris dengan nomor monospace, badge kategori subtil (`TIU`/`TWK`/`TKP`), deskripsi singkat, target pace, bar progres tipis, dan tombol *Mulai →*.
- **Active Drilling Workspace**: Navigasi utama disembunyikan agar bebas distraksi. Area soal `max-width: 68ch` di kiri (Clue 2 lapis, opsi A–E dengan tombol Coret Opsi `✕`, pembahasan tutor bertop-rule) berdampingan dengan **Peta Sesi** berbatas garis vertikal kiri (`1px`) di kanan.
