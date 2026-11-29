# Company Profile PT Digitalista Kreasi Indonesia

Website Company Profile resmi **PT Digitalista Kreasi Indonesia** yang dibangun dengan **HTML5 murni (pure HTML)**, **Tailwind CSS**, dan siap dijalankan dengan **Docker & Nginx**.

---

## 🎨 Identitas & Skema Warna (Brand Identity)
Warna dan gradasi diambil secara presisi dari Company Profile & Logo PT Digitalista Kreasi Indonesia:
- **Gradient Utama Digitalista**: Coral Pink (`#FF4D80`) &rarr; Royal Purple (`#5C34FC` / `#7C3AED`) &rarr; Electric Blue (`#2563EB` / `#38BDF8`)
- **Typography**: Google Fonts (*Outfit* untuk heading & *Plus Jakarta Sans* untuk body)
- **Tagline**: *"Make Your Brand Awareness"*

---

## 🚀 Fitur Utama Website
1. **Interactive Hero Slider**:
   - Slide 1: Jasa Press Release Media Online (mulai dari 100 ribuan)
   - Slide 2: Iklan Videotron (mulai dari 50 ribuan)
   - Slide 3: Kelola Media Sosial (mulai dari 299 ribu/bulan - All in one "Terima Beres")
   - Kontrol navigasi slide otomatis (autoplay), pause on hover, dan manual dots/arrows.
2. **Profil Perusahaan & Ekosistem Sub-Brand**:
   - Visi & Misi PT Digitalista Kreasi Indonesia.
   - 4 Pilar Brand: *Digitalista Strategic Communications*, *Digitalista Advertising*, *Digitalista Event Organizer*, dan *Digitalista Indonesia*.
   - Foto gedung The Manhattan Square Mid Tower Lt. 12, Jl. TB Simatupang, Jakarta Selatan.
3. **Katalog Layanan Interaktif (Tab Filter)**:
   - Filter kategori: *Semua*, *Mass Media*, *Digital Media*, *Creative Production*, *Advertising*, *IT Support*.
   - Fitur 25+ layanan termasuk TV Program (MTMA, Insert, Celebrity on Vacation), Running Text TV (Metro TV, tvOne, Kompas TV), Cinema Ads (XXI, Cinepolis, CGV), AR & 360 Camera, Press Gathering, dll.
4. **Keunggulan (Why Us?)**:
   - One Stop Communication Solution, Strategic & Creative, Wide Media Network, dan Cost Effective.
5. **Portfolio & Dokumentasi Kegiatan Asli**:
   - Foto dokumentasi beresolusi tinggi dari konferensi pers Damai Putra, gathering Majoo, media visit BMKG ke Kompas, peliputan ECGO EVmoto, aktivasi Car Free Day, dan studio produksi.
   - Fitur **Lightbox Modal** untuk melihat foto berukuran penuh.
6. **Klien & Mitra Strategis**:
   - Showcase Kementerian & Lembaga Negara (Kemenpan RB, Kemensos, BMKG, LAN RI, BSSN, BNPT, OJK, dll).
   - Pemerintah Daerah (Pemkab Bekasi, Pemkot Depok, Buleleng, Karangasem, dll).
   - BUMN & Swasta (Taspen, PNM, Askrindo, KBN, Majoo, OMDC, ICE BSD, dll).
7. **Testimoni Resmi Pejabat**:
   - Agus Suparmanto (Menteri Perdagangan 2019–2020)
   - Ida Bagus Rai Mantra (Walikota Denpasar 2016–2021)
   - A Taufan Maulana (Kepala Bagian Humas BMKG)
   - Ramdhan Nurul Ikhsan, S.I.p, M.Si (Kabag IKP Diskominfosantik Kab. Bekasi)
   - Ketut Suwarmawan, S.STP, MM. (Kadis Kominfosandi Kab. Buleleng Bali)
8. **Formulir Konsultasi & Direct WhatsApp Generator**:
   - Menghubungkan pesanan form langsung ke WhatsApp resmi `0819 3180 7456` dengan pesan otomatis terformat rapi.
9. **Floating WhatsApp Button & Back to Top Button**.

---

## 🐳 Cara Menjalankan dengan Docker

### 1. Menggunakan Docker Compose (Direkomendasikan)
```bash
docker compose up -d
```
Buka browser di: **[http://localhost:8080](http://localhost:8080)**

Untuk menghentikan container:
```bash
docker compose down
```

### 2. Menggunakan Docker Build Langsung
```bash
# Build image
docker build -t digitalista-compro .

# Jalankan container
docker run -d -p 8080:80 --name digitalista-web digitalista-compro
```
Buka browser di: **[http://localhost:8080](http://localhost:8080)**

---

## 💻 Menjalankan Tanpa Docker (Langsung di Browser)
Karena website menggunakan **HTML murni** dan **Tailwind CSS CDN**, Anda juga dapat langsung membuka file `index.html` dengan browser apa pun, atau menggunakan HTTP server lokal sederhana:
```bash
# Menggunakan Python built-in server
python3 -m http.server 8080
```
Buka browser di: **[http://localhost:8080](http://localhost:8080)**

---

## 📁 Struktur Direktori & Multi-Page
```
digitalista/
├── index.html                   # Beranda: Hero Slider promo, ringkasan sub-brand, layanan unggulan, klien, CTA
├── tentang.html                 # Tentang Kami: Visi & Misi, 4 Sub-Brand pilar, fasilitas kantor Manhattan Square
├── layanan.html                 # Layanan & Biaya: Katalog lengkap (Media Massa, Digital, Kreatif, Iklan, IT) + workflow
├── portfolio.html               # Portfolio & Klien: Dokumentasi kegiatan, galeri modal lightbox, direktori 50+ klien
├── kontak.html                  # Kontak: Formulir konsultasi interaktif, WhatsApp message builder, peta, FAQ accordion
├── assets/
│   ├── css/
│   │   └── style.css            # Custom CSS, glassmorphism, gradasi warna resmi
│   ├── js/
│   │   └── main.js              # Interaktivitas slider, tab, modal lightbox, dynamic active nav, WA order generator
│   ├── logo/
│   │   ├── logo-wide.svg        # Logo utama horizontal (warna resmi)
│   │   ├── logo-wide-white.svg  # Logo horizontal putih (footer/dark mode)
│   │   ├── logo-mark.svg        # Simbol/ikon logo Digitalista
│   │   └── logo-square.svg      # Logo kotak
│   └── images/
│       ├── showcase/            # Foto dokumentasi kegiatan resolusi tinggi
│       ├── testimonials/        # Foto narasumber testimoni resmi (Agus Suparmanto, Rai Mantra, dll.)
│       └── clients/             # Logo instansi klien resmi yang diekstrak dari PDF
│           └── svg/             # 30+ Logo klien vektor SVG resolusi tinggi (Kemenpan, BMKG, Taspen, dll.)
├── Dockerfile                   # Konfigurasi container Nginx Alpine
├── docker-compose.yml           # Orkestrasi Docker compose (port 8080:80)
├── nginx.conf                   # Konfigurasi web server Nginx + gzip + clean URL + caching
└── README.md                    # Dokumentasi lengkap
```
