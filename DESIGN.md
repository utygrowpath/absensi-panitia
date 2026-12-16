# DESIGN.md — UTY Growpath Expo Season 4 ("Vistara Navakarya")

Dokumen ini adalah panduan sistem desain resmi untuk platform web **UTY Growpath Expo Season 4** (`utygrowpath-web-presensi-panitia`), yang dibangun menggunakan **Next.js 16 (App Router)** dan **Tailwind CSS**.

---

## 1. Identitas & Filosofi Desain

- **Tema Utama:** *Vistara Navakarya* — ruang bertemunya ide, kreativitas, dan kolaborasi untuk menumbuhkan karya baru.
- **Karakter Visual:** Perpaduan **budaya lokal (motif batik geometris)** dengan **antarmuka modern yang bersih, hangat, dan responsif**.
- **Prinsip Utama:**
  1. **Warm & Welcoming:** Menggunakan latar belakang krem hangat (`#fff9f0`) sebagai kanvas dasar agar nyaman dibaca dalam waktu lama.
  2. **Cultural Accent:** Motif batik (`motif1`–`motif6`, `line-batik`) digunakan sebagai elemen dekoratif halus (*low opacity*, `pointer-events-none`) tanpa mengganggu keterbacaan konten.
  3. **Mobile-First & Ringan:** Semua komponen dirancang agar proporsional di layar ponsel terlebih dahulu, menggunakan SVG vektor dan CSS transitions yang ringan.

---

## 2. Color Palette & Design Tokens

### 2.1 Surface & Background
| Token / Hex | Nama | Penggunaan |
| :--- | :--- | :--- |
| `#fff9f0` | Warm Cream | Background utama halaman (`html`, `body`, section dasar) |
| `#fffdf8` | Soft Ivory | Background card terang, hero radial center |
| `#f8e9c9` | Golden Cream | Background section *Open Talent Season 4* |
| `#e0b83e` | Growpath Gold | Background section *Lomba Season 4* |
| `#30302f` | Charcoal Dark | Background section *Rangkaian Acara* (kontras gelap) |
| `#faf4ea` | Map Canvas | Background kanvas peta interaktif `/eksplor-venue` |

### 2.2 Brand & Accent Colors
| Token / Hex | Nama | Penggunaan |
| :--- | :--- | :--- |
| `#2b4869` / `#2b527d` | Royal Navy | Heading utama, tombol aktif, card *Best Tenant* & *Tari Tradisional* |
| `#8d493a` | Terracotta Maroon | Sub-heading, CTA utama, card *Pitching* & *Band* (`from-[#8d493a] to-[#6e3529]`) |
| `#d98a1c` | Amber Highlight | Ring highlight, focus state, aksen aktif pada peta |
| `#eadbbd` | Warm Border | Border standar semua card, input, dan divider |

### 2.3 Text Colors
| Token / Hex | Penggunaan |
| :--- | :--- |
| `#30302f` | Teks utama pada background terang |
| `#544d47` / `#625b54` | Teks deskripsi, paragraf artikel, dan metadata |
| `#8a8580` | Placeholder input, tanggal, dan teks sekunder |
| `#ffffff` | Teks pada card gelap (`#8d493a`, `#2b527d`, `#30302f`) |

---

## 3. Tipografi

- **Font Family:** `Geist` (`--font-geist-sans`) untuk seluruh UI & konten, serta `Geist Mono` (`--font-geist-mono`) untuk elemen teknis/kode.
- **Skala Tipografi:**
  - **Page Hero Title (`h1`):** `text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight`
  - **Section Heading (`h2`):** `text-3xl sm:text-4xl font-bold`
  - **Card Title (`h3`):** `text-xl font-bold tracking-tight`
  - **Body / Deskripsi Card:** `text-xs leading-relaxed sm:text-sm`
  - **Body Artikel:** `text-sm sm:text-base leading-relaxed sm:leading-7`
  - **Badge / Pill:** `text-[11px] sm:text-xs font-semibold`

---

## 4. Layout, Spacing & Elevation

- **Container:** Menggunakan `<Container>` dengan `max-w-6xl` untuk grid utama (homepage) dan `max-w-4xl` / `max-w-5xl` untuk halaman artikel & informasi.
- **Section Padding:** `py-12 sm:py-20` untuk ritme vertikal yang lega.
- **Border Radius:**
  - Card besar / Bento Grid: `rounded-3xl` (`24px`)
  - Card standar / Artikel / Timeline: `rounded-2xl` (`16px`)
  - Tombol CTA: `rounded-xl` (`12px`)
  - Badge / Filter Pills: `rounded-full`
- **Shadow & Hover:**
  - Standar card: `shadow-md` dengan hover `hover:-translate-y-1 hover:shadow-xl transition-all duration-300`
  - Featured card: `shadow-lg hover:shadow-2xl`

---

## 5. Pola Komponen Utama (*Component Patterns*)

### 5.1 Bento Grid (`OpenTalentSection` & `CompetitionBentoSection`)
- Menggunakan CSS Grid 12 kolom pada desktop (`grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5`).
- **Open Talent Season 4:**
  - Baris 1 (12 col): `Band` (`lg:col-span-5`, maroon), `Tari Tradisional` (`lg:col-span-3`, navy), `Solo Vocal` (`lg:col-span-4`, ivory).
  - Baris 2 (12 col): `Modern Dance` (`lg:col-span-4`), `Stand Up Comedy` (`lg:col-span-3`), `CTA Card Pendaftaran` (`lg:col-span-5`, maroon).
- **Lomba Season 4 (Internal):**
  - 3 kolom seimbang (`lg:grid-cols-3`): `Pitching` (maroon), `Best Tenant` (navy), `Poster` (ivory).

### 5.2 Interactive SVG Venue Map (`/eksplor-venue`)
- **Layout:** 50% / 50% Split-View pada mobile (`h-1/2` atas untuk Search Bar + Pure SVG Map, `h-1/2` bawah untuk Filter Kategori Area + Colour Key).
- **Teknologi Peta:** Pure code-generated SVG vector (`venue-map.ts`) dengan 2.5D bevel shadow, pin 3D SVG (`MapPin`), dan *pan/pinch-zoom* hingga `6x` tanpa blur.
- **Interaksi:** Tap booth untuk menampilkan detail card; tap item *Colour Key* untuk membuka pop-up informasi jumlah & deskripsi zona; tombol `+` (FAB) di kanan bawah untuk Zoom In/Out (dari titik tengah) dan Reset View.

### 5.3 Rundown Timeline (`/info/rundown-uty-growpath-expo`)
- **Day Switcher:** Tab `Day 1` dan `Day 2`.
- **Vertical Timeline:** Garis vertikal dengan titik berwarna sesuai kategori sesi, badge waktu (`WIB`) + durasi, serta *expandable accordion* untuk sesi dengan sub-kegiatan (seperti *Workshop KAINFRAME*, *Sesi Sambutan*, dan *Pitching BMC*).

### 5.4 Shimmer Image (`SmoothImage`)
- Semua foto konten menggunakan `<SmoothImage>` (`src/components/ui/smooth-image.tsx`) yang menampilkan efek *shimmer loading* sebelum gambar selesai di-render, dengan `shellClassName="block w-full"` agar proporsional di dalam card responsif.

---

## 6. Aset Motif & Dekorasi

- Lokasi aset: `public/images/2026/season4/motif/`
  - `motif1.png`, `motif2.png`, `motif3.png`: Dekorasi sudut card dan latar section.
  - `motif4.svg`, `motif5.svg`, `motif6.svg`: Ornamen hero halaman publik.
  - `line-batik - 1.svg`: Pita pemisah (*decorative ribbon*) antara hero dan konten artikel.
- **Aturan Penggunaan:** Selalu gunakan `pointer-events-none`, `aria-hidden="true"`, dan `opacity` rendah (`0.04`–`0.20`) agar tidak menghalangi interaksi atau menurunkan kontras teks.

---

## 7. Responsivitas & Aksesibilitas

- **Mobile-First:** Semua grid dimulai dari `grid-cols-1`, lalu `sm:grid-cols-2`, dan `lg:grid-cols-3` / `lg:grid-cols-12`.
- **Scrollbar Hygiene:** Scrollbar horizontal/vertikal pada area filter dan panel map disembunyikan (`scrollbarWidth: "none"`, `::-webkit-scrollbar { display: none }`) agar tampilan mobile tetap bersih.
- **Aksesibilitas:** Semua tombol ikon memiliki `aria-label`, gambar dekoratif memiliki `alt=""` dan `aria-hidden="true"`, serta link eksternal menggunakan `target="_blank" rel="noopener noreferrer"`.
