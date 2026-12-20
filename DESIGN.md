---
name: Drilling Studio HOTS · CPNS 2027
description: "Whiteboard Study Desk — sistem desain ilustrasi papan tulis spidol biru kobalt & tinta arang untuk drilling soal HOTS SKD CPNS 2027."
colors:
  marker-cobalt: "#1D56E8"
  marker-cobalt-deep: "#1541B8"
  marker-cobalt-tint: "#EEF4FF"
  dry-erase-ink: "#181C24"
  dry-erase-muted: "#525B6B"
  whiteboard-paper: "#FFFFFF"
  desk-canvas: "#F3F5F9"
  sketch-line: "#CBD5E1"
  hollow-stroke: "#94A3B8"
  correct-emerald: "#15803D"
  correct-tint: "#ECFDF5"
  trap-crimson: "#DC2626"
  trap-tint: "#FEF2F2"
  ragu-amber: "#D97706"
  ragu-tint: "#FFFBEB"
  chalkboard-night: "#111622"
  chalkboard-card: "#192030"
  chalkboard-cobalt: "#4D88FF"
typography:
  marker-display:
    fontFamily: "Kalam, 'Patrick Hand', cursive"
    fontSize: "2.75rem"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  marker-stat:
    fontFamily: "Kalam, 'Patrick Hand', cursive"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0em"
  headline:
    fontFamily: "'Plus Jakarta Sans', Inter, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  title:
    fontFamily: "'Plus Jakarta Sans', Inter, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "0.96875rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  label:
    fontFamily: "'Plus Jakarta Sans', Inter, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.04em"
  mono-math:
    fontFamily: "'JetBrains Mono', ui-monospace, monospace"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.01em"
    fontFeature: "'tnum' 1"
rounded:
  xs: "6px"
  sm: "10px"
  md: "14px"
  lg: "20px"
  pill: "9999px"
spacing:
  xs: "6px"
  sm: "12px"
  md: "20px"
  lg: "28px"
  xl: "40px"
components:
  button-primary:
    backgroundColor: "{colors.marker-cobalt}"
    textColor: "{colors.whiteboard-paper}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "11px 22px"
  button-primary-hover:
    backgroundColor: "{colors.marker-cobalt-deep}"
    textColor: "{colors.whiteboard-paper}"
  button-ink:
    backgroundColor: "{colors.dry-erase-ink}"
    textColor: "{colors.whiteboard-paper}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "10px 20px"
  button-outline:
    backgroundColor: "{colors.whiteboard-paper}"
    textColor: "{colors.dry-erase-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "10px 18px"
  card-whiteboard:
    backgroundColor: "{colors.whiteboard-paper}"
    textColor: "{colors.dry-erase-ink}"
    rounded: "{rounded.md}"
    padding: "24px"
  option-item:
    backgroundColor: "{colors.whiteboard-paper}"
    textColor: "{colors.dry-erase-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "14px 16px"
  option-item-selected:
    backgroundColor: "{colors.marker-cobalt-tint}"
    textColor: "{colors.dry-erase-ink}"
  badge-swipe:
    backgroundColor: "{colors.dry-erase-ink}"
    textColor: "{colors.whiteboard-paper}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "5px 14px"
---

# Design System: Drilling Studio HOTS · CPNS 2027

> **Visual Anchor:** Sistem desain ini diturunkan langsung dari referensi [whiteboard-illustration-ref.jpg](docs/references/whiteboard-illustration-ref.jpg) dan dipadukan dengan standar keterbacaan *Operate/Read* untuk sesi drilling soal HOTS jangka panjang.

## Overview

**Creative North Star: "The Whiteboard Study Desk"**

Bayangkan duduk di depan papan tulis putih yang bersih bersama tutor pribadi terbaik. Tidak ada hiruk-pikuk gradasi neon, kartu kaca buram, atau warna-warni gamifikasi yang melelahkan mata. Yang ada hanyalah permukaan putih matte yang lapang, **tinta spidol biru kobalt** untuk menggariskan pola dan ilustrasi konsep, serta **tinta spidol arang** untuk judul, catatan inti, dan teks soal yang setajam cetakan buku.

Identitas visual ini mengawinkan energi organik papan tulis—angka bertulis tangan (`01`, `02`, `80%`), panah lengkung spidol, gelembung pikiran (*clue cloud*), dan garis coretan eliminasi opsi—dengan disiplin tipografi modern yang presisi. Setiap elemen dekoratif punya fungsi belajar: bilah biru kobalt di sisi kiri mengikat navigasi 4 menu utama; blok sapuan spidol menyorot *Trik Cepat BKN*; kotak bergaris sketsa membingkai grafik *4 Kuadran* dan *Scratchpad* hitungan TIU.

Kami secara tegas menolak estetika *dark-glassmorphism* SaaS yang berisik, latar belakang biru penuh yang memaksa mata bekerja keras membaca paragraf TWK panjang, serta aksen warna acak (seperti sisa warna merah yang bercampur dengan status aktif biru). Untuk sesi belajar malam hari yang panjang, tersedia pasangan mode gelap tenang (**Midnight Study Board**, terinspirasi kenyamanan baca `alfaiz.id`) dengan logika tinta yang konsisten.

**Key Characteristics:**
- **Kanvas Papan Tulis Lapang:** Latar belakang putih matte (`#FFFFFF`) di atas meja abu sangat lembut (`#F3F5F9`), memberi ruang bernapas tinggi bagi soal HOTS panjang dan tabel numerik.
- **Disiplin Dua Tinta Utama:** Biru spidol kobalt (`#1D56E8`) sebagai aksen kognitif & ilustrasi monoline, dipadukan arang kering (`#181C24`) untuk struktur dan teks.
- **Aksen Hand-Drawn Fungsional:** Ilustrasi SVG monoline biru (`stroke-width: 1.8–2.2px`), angka bertulis tangan (`01`, `145+`), kotak sudut bersilang (*crossing-corner marker frame*), dan pita sapuan spidol hitam/biru.
- **Hirarki Baca Tanpa Gangguan:** Font tulisan tangan hanya dipakai untuk judul besar, nomor langkah, dan label mikro papan tulis—teks soal, opsi A–E, dan pembahasan 100% memakai sans-serif & monospace super jernih.

---

## Colors

Palet ini bekerja layaknya kotak spidol papan tulis yang ketat: hanya dua tinta utama yang mendominasi 90% antarmuka, sementara warna status (hijau, merah, kuning) muncul **hanya** sebagai sinyal evaluasi jawaban dan pace.

### Primary
- **Marker Cobalt** (`#1D56E8`): Tinta utama platform. Digunakan untuk bilah navigasi kiri (*Cobalt Spine*), tombol aksi utama, seluruh ilustrasi SVG monoline, angka statistik besar bertulis tangan, blok sorotan *Trik Cepat BKN*, dan batas opsi yang sedang dipilih.
- **Marker Cobalt Deep** (`#1541B8`): Status *hover* dan *active* untuk tombol biru kobalt serta tepi garis tabel matematika/matriks TIU.
- **Marker Cobalt Tint** (`#EEF4FF`): Latar halus opsi yang sedang dipilih, kotak target kosong `?` pada matriks/tabel TIU, serta highlight blok informasi aktif.

### Secondary (Functional Feedback — Strictly Post-Answer / Pace Only)
- **Correct Emerald** (`#15803D`) & **Correct Tint** (`#ECFDF5`): Menandai kunci jawaban benar, opsi **Skor 5** pada TKP, kuadran **Cepat & Tepat**, dan status penguasaan topik ≥ 80%.
- **Trap Crimson** (`#DC2626`) & **Trap Tint** (`#FEF2F2`): Menandai pilihan keliru saat review, peringatan *Jebakan Utama*, tag error (`#KenaJebakan`), serta *pace timer* yang melampaui target detik.
- **Ragu Amber** (`#D97706`) & **Ragu Tint** (`#FFFBEB`): Menandai tombol/tile **Ragu-Ragu**, opsi **Skor 4** TKP (nyaris sempurna), *Clue Bertahap*, dan kuadran *Lambat tapi Tepat*.

### Neutral (Whiteboard Daylight — Default)
- **Dry-Erase Ink** (`#181C24`): Teks utama soal, judul, pita sapuan spidol (*marker swipe badge*), serta tepi aktif bergaya tinta tegas.
- **Dry-Erase Muted** (`#525B6B`): Metadata kartu, keterangan target detik, deskripsi subtopik, dan label sekunder.
- **Whiteboard Paper** (`#FFFFFF`): Permukaan kartu soal, kartu topik, panel pembahasan, dan kanvas *Scratchpad* TIU.
- **Desk Canvas** (`#F3F5F9`): Latar area kerja utama di luar kartu agar permukaan papan tulis putih terasa terangkat lembut tanpa perlu bayangan berat.
- **Sketch Line** (`#CBD5E1`): Garis batas kartu standar (1.5px), garis pemisah halus, dan tepi opsi sebelum dipilih.
- **Hollow Stroke** (`#94A3B8`): Warna garis luar (*stroke-only*) untuk efek teks judul berongga (seperti kata *"ILLUSTRATION"* di referensi) dan garis aksen coretan halus.

### Dark Mode Counterpart (Midnight Study Board — Toggle Opsional)
- **Chalkboard Night** (`#111622`): Latar utama sesi belajar malam hari.
- **Chalkboard Card** (`#192030`): Permukaan kartu soal dan pembahasan dengan tepi `#2B354C` dan teks kapur putih `#F1F5F9`.
- **Chalkboard Cobalt** (`#4D88FF`): Versi biru kobalt yang lebih bercahaya agar ilustrasi monoline dan tombol utama tetap kontras ≥ 4.5:1 di latar gelap.

### Named Rules

**The Two-Ink Whiteboard Rule.** Sebelum pengguna menekan *Cek Kunci*, seluruh layar soal hanya boleh menampilkan tinta papan tulis: `Whiteboard Paper`, `Desk Canvas`, `Dry-Erase Ink`, dan `Marker Cobalt`. Warna hijau (`Correct Emerald`) dan merah (`Trap Crimson`) dilarang muncul sebagai dekorasi agar mata langsung menangkap maknanya saat evaluasi.

**The Single-Fill Illustration Rule.** Seluruh ilustrasi SVG bergaya referensi (figur belajar, lampu ide, bintang target, grafik batang) wajib memakai garis luar `Marker Cobalt` (`#1D56E8`, `stroke-width: 2px`, `stroke-linecap: round`, `stroke-linejoin: round`) dengan isian arsiran biru (*scribble/hatch fill*) atau putih polos—jangan pernah memakai ilustrasi warna-warni *flat corporate* generik.

---

## Typography

**Marker Display Font:** `Kalam` (fallback `'Patrick Hand', cursive`) — menghadirkan karakter spidol papan tulis yang hangat, lincah, dan manusiawi persis seperti referensi, khususnya pada judul bagian, nomor urut (`01`, `02`), angka target (`145+`, `80%`), dan efek gabungan *solid + outlined display*.

**UI & Heading Font:** `'Plus Jakarta Sans'` (fallback `Inter, system-ui, sans-serif`) — geometris tajam dan modern untuk judul topik, tombol aksi, tab navigasi, serta badge status.

**Reading Body Font:** `Inter` (fallback `system-ui, -apple-system, sans-serif`) — dioptimalkan untuk bacaan padat paragraf TWK EYD V dan studi kasus panjang TKP tanpa kelelahan mata.

**Math & Pace Font:** `'JetBrains Mono'` (fallback `ui-monospace, monospace`) dengan `font-variant-numeric: tabular-nums` — menjaga angka deret, tabel matriks TIU, pecahan istimewa, dan detik *pace meter* selalu sejajar lurus tanpa bergeser saat menghitung.

### Hierarchy
- **Marker Display** (`Kalam`, 700, `2.75rem` / 44px, line-height `1.05`, tracking `-0.01em`): Judul utama halaman (*hero*) — dapat dipasangkan kata pertama solid `Dry-Erase Ink` dan kata kedua berongga (`-webkit-text-stroke: 1.5px #94A3B8; color: transparent`) mengikuti gaya *"WHITEBOARD ILLUSTRATION"*.
- **Marker Stat** (`Kalam`, 700, `1.875rem` / 30px, line-height `1.1`): Angka sorotan besar seperti skor penguasaan (`84%`), nomor langkah (`01`, `02`), streak harian, dan target skor (`145+`).
- **Headline** (`Plus Jakarta Sans`, 800, `1.5rem` / 24px, line-height `1.25`, tracking `-0.025em`): Judul view utama (*Drilling Harian*, *Topik HOTS*, *Klinik Salah*, *Kamus Pola*).
- **Title** (`Plus Jakarta Sans`, 700, `1.0625rem` / 17px, line-height `1.35`, tracking `-0.015em`): Judul kartu topik, tajuk *Trik Cepat BKN*, dan judul modal.
- **Body / Question Stem** (`Inter`, 400–500, `0.96875rem` / 15.5px, line-height `1.65`, measure maks `68ch`): Teks soal HOTS, opsi A–E, dan uraian pembahasan.
- **Label / Micro Tag** (`Plus Jakarta Sans`, 700, `0.75rem` / 12px, line-height `1.2`, tracking `0.04em`, uppercase opsional): Pill subtes (`TIU`, `TWK`, `TKP`), tag error (`#KenaJebakan`), dan bobot poin TKP (`+5 Poin`).
- **Mono Math** (`JetBrains Mono`, 600, `0.9375rem` / 15px, line-height `1.4`, `tabular-nums`): Barisan deret angka, sel tabel `math-box`, timer detik, dan shortcut keyboard (`A–E`, `X`).

### Named Rules

**The Legible Passage Rule.** `Kalam` dilarang keras digunakan untuk teks soal, paragraf bacaan TWK, opsi jawaban A–E, maupun teks pembahasan panjang. Penggunaannya dibatasi maksimal 1–5 kata pendek (judul papan tulis, angka metrik, dan label catatan pinggir) agar kecepatan baca soal HOTS tetap maksimal.

---

## Layout

Platform mengadopsi pola **Cobalt Spine + Whiteboard Stage** yang langsung diadaptasi dari komposisi referensi (pita biru kobalt pekat di sisi kiri + lembaran papan tulis putih berjajar rapi di kanan):

- **Desktop (≥ 1024px):**
  - **Left Cobalt Spine (`228px` fixed, bisa diciutkan menjadi `72px`):** Bilah vertikal solid `Marker Cobalt` (`#1D56E8`) menampung logo papan tulis, 4 menu utama (*Drilling Harian*, *Topik HOTS*, *Klinik Salah*, *Kamus Pola*), indikator *streak*, serta tombol toggle Mode Terang/Gelap di bagian bawah.
  - **Main Whiteboard Stage (`flex: 1`, `max-width: 1120px`, padding `28px 36px`):** Berdiri di atas `Desk Canvas` (`#F3F5F9`) dengan ritme spasi longgar (`20px` antar kartu, `28px` antar bagian).
  - **Active Drill Workspace (2 Kolom `minmax(0, 1fr) + 280px`):** Kiri adalah kartu soal papan tulis utama yang lega; kanan adalah panel ringkas berisi **Pace Meter per soal**, **Peta Nomor Sesi (1–15)**, dan tombol buka-tutup **Scratchpad Digital TIU** (atau panel coretan langsung tersemat di bawah navigator).
- **Tablet & Mobile (< 1024px):**
  - Bilah kiri berubah menjadi **Top Bar Putih** tipis (tinggi `56px`, aksen garis tepi atas `4px solid #1D56E8`) + **Bottom Tab Bar 4 Menu** yang mudah dijangkau ibu jari.
  - Ruang drilling menjadi 1 kolom penuh dengan bilah nomor soal horizontal yang dapat digulir.
- **Spacing Rhythm:** Mengikuti skala konsisten `6px` (`xs`), `12px` (`sm`), `20px` (`md`), `28px` (`lg`), dan `40px` (`xl`).

---

## Elevation & Depth

Permukaan di dunia papan tulis bersifat **datar, jernih, dan taktil**—bukan melayang dengan bayangan kabur (*blur shadow*) yang berat. Kedalaman dibentuk lewat kontras permukaan (`Desk Canvas` `#F3F5F9` → `Whiteboard Paper` `#FFFFFF`), ketebalan garis tinta (`1.5px` istirahat → `2px` aktif), dan **offset tinta cetak tajam** tanpa blur pada interaksi utama.

### Shadow Vocabulary
- **Flat Paper (`none`):** Default kartu baca, tabel soal, dan kotak pembahasan; pemisahan sepenuhnya oleh `1.5px solid #CBD5E1`.
- **Ink Lift (`3px 3px 0px #1D56E8`):** Diterapkan saat *hover* pada kartu topik interaktif dan tombol aksi utama—memberi sensasi kartu kertas papan tulis yang terangkat tajam dengan tinta kobalt.
- **Charcoal Stamp (`3px 3px 0px #181C24`):** Diterapkan pada kartu *Misi Hari Ini*, kotak modal konfirmasi, dan lencana sapuan spidol utama.
- **Focus Ring (`0 0 0 3px rgba(29, 86, 232, 0.28)`):** Cincin fokus aksesibilitas jelas untuk navigasi keyboard.

### Named Rules

**The Dry-Erase Flatness Rule.** Hindari `backdrop-filter: blur()` dan bayangan abu-abu lebar (`0 20px 40px rgba(...)`) pada antarmuka drilling. Gunakan batas garis tegas `1.5px–2px` dan bayangan *hard-offset* `2px–3px` agar nuansa ilustrasi papan tulis tetap autentik dan ringan dirender di semua perangkat.

---

## Shapes

Bahasa bentuk memadukan keteraturan komponen UI yang rapi dengan sentuhan sketsa tangan selektif yang diambil langsung dari referensi:

- **Kartu Utama (`14px` / `md`):** Sudut melengkung lembut (`14px`), batas `1.5px solid #CBD5E1`.
- **Opsi Jawaban & Tombol (`10px` / `sm`):** Tajam namun bersahabat (`10px`), mudah dipindai secara vertikal untuk 5 opsi A–E.
- **Kotak Sketsa Sudut Bersilang (*Crossing-Corner Frame*):** Motif khas slide bagian bawah referensi—garis atas/bawah/kiri/kanan memanjang tipis `6px` melewati sudut (dibuat dengan pseudo-element CSS atau frame SVG ringan). Dipakai khusus untuk **Kartu Misi Hari Ini**, **Kotak Rumus Cepat**, dan **Grafik 4 Kuadran**.
- **Pita Sapuan Spidol (*Marker Swipe Badge*):** Tag kategori atau judul kecil (seperti badge hitam *"Assets"* dan kotak kutipan biru di referensi) dengan sudut sedikit asimetris (`border-radius: 6px 10px 7px 9px`) atau latar SVG sapuan kuas tipis, memberi aksen papan tulis instan tanpa mengganggu tata letak.
- **Gelembung Awan / Lingkaran Sketsa (*Clue Cloud & Circled Numbers*):** Penanda langkah `01`, `02`, `03` dan *Clue Bertahap* dibingkai lingkaran/awan garis kobalt `1.8px` dengan aksen ekor lengkung spidol kecil (`~`).

---

## Components

### 1. Primary Marker Button (`button-primary`)
Tombol aksi utama untuk memulai drilling atau melangkah ke soal berikutnya, tegas seperti blok sapuan spidol biru kobalt.
- **Shape & Padding:** `10px` radius, padding `11px 22px`, label `Plus Jakarta Sans` 700 `12px–14px`.
- **Colors:** Latar `Marker Cobalt` (`#1D56E8`), teks `Whiteboard Paper` (`#FFFFFF`), border `2px solid #1D56E8`.
- **States:** *Hover* bergeser `translate(-1px, -1px)` dengan `Marker Cobalt Deep` (`#1541B8`) dan shadow `3px 3px 0px #181C24`; *Active* kembali ke `translate(1px, 1px)` tanpa shadow; *Focus* menampilkan Focus Ring kobalt; *Disabled* opacity `0.45` tanpa offset.

### 2. Marker Swipe Badge (`badge-swipe`)
Lencana kecil bergaya sapuan spidol hitam arang (seperti *"Assets"* di referensi) atau biru kobalt untuk menandai label subtes, prioritas, dan kategori.
- **Shape & Padding:** Sudut organik `6px 9px 6px 8px`, padding `5px 14px`.
- **Colors:** Varian Arang (`#181C24` + teks `#FFFFFF`) untuk label seksi (*"Kisi 674/2026"*, *"Prioritas TIU"*); Varian Kobalt (`#1D56E8` + teks `#FFFFFF`) untuk callout *"Trik Cepat BKN"*.

### 3. Whiteboard Topic Card (`card-whiteboard`)
Kartu topik drilling di halaman *Topik HOTS*, menggabungkan nomor urut bertulis tangan (`01`..`12`), ilustrasi ikon monoline biru kecil, progress bar penguasaan, dan status 4 Kuadran.
- **Shape & Padding:** `14px` radius, padding `22px–24px`, latar `#FFFFFF`, border `1.5px solid #CBD5E1`.
- **States:** *Hover* border berubah ke `#1D56E8` dengan bayangan `Ink Lift` (`3px 3px 0px #1D56E8`) dan pergeseran halus `-2px`. Kartu prioritas (mis. TIU Analitis & Numerik) mendapat pita sudut atas `Marker Swipe Badge` biru kobalt.

### 4. Question Option Card + Coret Opsi (`option-item`)
Komponen terpenting saat drilling—dirancang untuk kecepatan pilih, teknik eliminasi coret, dan evaluasi instan ala Al Faiz.
- **Layout:** Baris fleksibel horizontal `[Badge Huruf A–E 28×28px]` + `[Teks/SVG Opsi]` + `[Aksi Kanan: Tombol Coret ✕ saat menjawab / Badge Inline saat review]`.
- **States:**
  - *Idle:* Latar `#FFFFFF`, border `1.5px solid #CBD5E1`, badge huruf `#F3F5F9` teks `#181C24`.
  - *Selected (Pre-Check):* Latar `Marker Cobalt Tint` (`#EEF4FF`), border `2px solid #1D56E8`, badge huruf `#1D56E8` teks `#FFFFFF`.
  - *Eliminated / Dicoret (`X` atau klik ikon coret):* Teks tercoret garis spidol (`line-through`), opacity `0.48`, latar `#F8FAFC` — tetap bisa dikembalikan dengan 1 klik.
  - *Checked Correct / Skor 5:* Latar `Correct Tint` (`#ECFDF5`), border `2px solid #15803D`, pill inline kanan **`Kunci Jawaban`** / **`Skor 5`**.
  - *Checked Wrong:* Latar `Trap Tint` (`#FEF2F2`), border `2px solid #DC2626`, pill inline kanan **`Pilihan Kamu`**.
  - *TKP Review Inline Weights:* Setiap opsi menampilkan pill sejajar **`+5 Poin`** (hijau), **`+4 Poin`** (amber), **`+3/+2/+1 Poin`** (abu netral) di sisi kanan.

### 5. Progressive Clue Cloud (Signature Component)
Gelembung petunjuk 2 lapis bergaya sketsa awan spidol biru (`1.8px dashed #1D56E8` pada latar `#EEF4FF`) dengan ikon bohlam monoline:
- Klik 1 membuka **Clue 1: Cara Scan 5 Detik Pertama**.
- Klik 2 membuka **Clue 2: Langkah Eksekusi Awal**.
- Menjaga pengguna tetap berpikir aktif sebelum membuka kunci jawaban.

### 6. Whiteboard Scratchpad Drawer (Signature Component — Khusus TIU)
Kanvas coret-coret papan tulis bertitik (*subtle dot-grid `#E2E8F0`*) yang bisa dibuka-tutup di samping soal TIU dengan 2 warna spidol (`#1D56E8` kobalt & `#181C24` arang), penghapus, dan tombol *Bersihkan Papan*—mendukung mouse, trackpad, maupun Apple Pencil / layar sentuh.

### 7. 4-Quadrant Whiteboard Chart (Signature Component)
Visualisasi diagnosis hasil sesi yang dibingkai kotak sketsa sudut bersilang (*crossing-corner frame*) mirip kartu grafik batang biru-putih di pojok kanan bawah referensi:
- Memetakan jumlah soal di 4 kuadran: **Cepat & Tepat** (Kobalt/Hijau), **Lambat tapi Tepat** (Amber), **Cepat tapi Salah** (Crimson terang), dan **Lambat & Salah** (Crimson pekat).
- Menggantikan tampilan skor tunggal sehingga pengguna langsung tahu apakah perlu latihan **Pola** atau latihan **Kecepatan**.

### 8. Cobalt Navigation Spine (`nav-spine`)
Bilah navigasi vertikal solid `Marker Cobalt` (`#1D56E8`) di sisi kiri (referensi langsung dari strip biru vertikal pada gambar moodboard).
- Item aktif menggunakan pill `Whiteboard Paper` (`#FFFFFF`) dengan teks `#1D56E8` dan shadow `2px 2px 0px #1541B8`.
- Item pasif memakai teks putih lembut (`rgba(255,255,255,0.88)`) dengan hover `rgba(255,255,255,0.14)`.
- Memuat tepat **4 menu inti**: `01 Drilling Harian`, `02 Topik HOTS`, `03 Klinik Salah`, `04 Kamus Pola`.

---

## Do's and Don'ts

### Do:
- **Do** pertahankan latar belakang ruang belajar di `Desk Canvas` (`#F3F5F9`) dan kartu soal di `Whiteboard Paper` (`#FFFFFF`) pada Mode Terang agar mata tetap segar saat drilling 1–2 jam.
- **Do** gunakan `Kalam` secara hemat hanya untuk judul papan tulis, nomor langkah (`01`, `02`), angka statistik besar (`145+`, `84%`), dan catatan margin singkat.
- **Do** tampilkan seluruh ilustrasi dan aksen lengkung (*swirls*, panah, awan clue, bingkai sudut bersilang) dalam garis monoline `Marker Cobalt` (`#1D56E8`, ketebalan `1.8px–2.2px`).
- **Do** gunakan pill bobot inline (`+5 Poin`, `+4 Poin`, `Pilihan Kamu`, `Kunci Jawaban`) di dalam kartu opsi saat mode pembahasan agar selisih Skor 5 vs 4 langsung terbaca dalam sekali pandang.
- **Do** sediakan tombol toggle **Mode Gelap (*Midnight Study Board*, `#111622` / `#192030`)** untuk kenyamanan belajar malam hari tanpa merusak struktur komponen.

### Don't:
- **Don't** gunakan latar belakang biru penuh (`#0044E5`) atau grid biru mencolok di belakang kartu soal—pindahkan biru kobalt ke **Left Spine Rail**, tombol aksi, ilustrasi, dan sorotan kunci agar nuansa papan tulis putih tetap dominan.
- **Don't** pakai font tulisan tangan (`Kalam`) untuk teks soal, paragraf TWK, tabel TIU, atau opsi jawaban A–E.
- **Don't** gunakan *glassmorphism* (`backdrop-filter: blur`), gradasi pelangi, atau bayangan kabur tebal yang bertentangan dengan kejernihan papan tulis kering (*dry-erase*).
- **Don't** campurkan warna merah (`#DC2626`) sebagai status "sedang dipilih" sebelum jawaban dicek—opsi terpilih sebelum dicek wajib selalu `Marker Cobalt` (`#1D56E8` + `#EEF4FF`).
- **Don't** menambahkan menu atau banner *Simulasi CAT 110 Soal* ke dalam navigasi utama; jaga arsitektur tetap ramping pada 4 menu drilling inti.
