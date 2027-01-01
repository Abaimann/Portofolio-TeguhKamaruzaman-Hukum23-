# ✨ Portofolio Teguh Kamaruzaman

> *Website portofolio personal interaktif dengan transisi paralaks berlapis, efek hover Spider-Man berbasis kanvas cair, folder kaca 3D, dan galeri fly-through.*

Website portofolio modern milik **Teguh Kamaruzaman (Hukum 23)** yang dibangun dengan **React**, **Vite**, **Tailwind CSS**, dan **Framer Motion** — dirancang untuk memberikan pengalaman navigasi visual yang halus, responsif, dan berkarakter.

---

## 🚀 Fitur Utama & Animasi Interaktif

- **⏳ Intro Preloader (`kz` Monogram)**: Animasi loading awal saat pertama masuk ke web dengan cincin progres melingkar, monogram **`kz`**, progres persentase halus, tombol *Skip*, dan transisi tirai ke atas (*curtain reveal*).
- **🧭 Floating Navbar & Mascot Interaktif**: Pill navigasi kaca adaptif (tema gelap ↔ terang) dengan animasi `layoutId` dan maskot tersenyum yang matanya mengikuti arah kursor.
- **🏔️ Multi-Layer Hero Parallax → About**: Latar pegunungan, pendaran senja, bintang berkelip, dedaunan berlapis yang membelah keluar saat di-scroll, teks `"WELCOME TO MY PORTFOLIO"` di belakang subjek depan, serta transisi paralaks multi-lapis menuju seksi *About Me*.
- **🕷️ About Me Liquid Spider-Man Reveal**: Sapuan kursor di atas foto profil menyingkap lapisan alter-ego Spider-Man (topeng berjaring + lensa mata putih & kostum dada berlaba-laba) secara halus melalui efek jejak cairan HTML5 `<canvas>`.
- **📜 Education & Experience Timeline**: Daftar riwayat pendidikan dan pengalaman dengan *scroll-spy* otomatis serta sorotan interaktif saat di-hover.
- **🗂️ Glass Folders (`Projects`, `Certificates`, `Awards`)**: Folder kaca buram bertakik dengan 4 kartu pratinjau dokumen yang mengembang membentuk kipas secara halus saat di-hover.
- **🔍 Zoom Transition (`PORTOFOLIO`) & Horizontal Showcase**: Transisi zoom dari tema gelap ke terang melalui batang huruf `T`, diikuti tab *Projects*, *Certificates*, dan *Awards* dengan scroll horizontal halus dan pratinjau modal.
- **🖼️ 3D Fly-Through Gallery**: Galeri dokumentasi yang meluncur keluar dari kejauhan dengan perspektif 3D saat di-scroll.
- **📬 Contact, Komentar & Interactive Footer**: Form pesan, daftar sosial media (*Find Me*), fitur komentar dengan upload foto profil (*localStorage*), serta footer dengan stiker tech stack yang mengambang halus menggunakan CSS GPU keyframes.
- **🎨 Custom `kz` Favicon**: Ikon monogram vektor `favicon.svg` dan raster `favicon.png` (180×180).

---

## ⚡ Optimasi Performa

- **Kompresi Aset WebP**: Seluruh cutout transparan (`hero-subject`, `portrait`, `portrait-reveal`), foto candid, dan 10 foto galeri dikonversi ke WebP (total ukuran `public/images/` turun **69.6%** dari `2.50 MB` menjadi `760 KB`), dilengkapi `loading="lazy"`, `decoding="async"`, dan `<link rel="preload">` untuk gambar Hero.
- **Precompute `TopoBackground` (~100× lebih cepat)**: Evaluasi fungsi kontur *marching squares* dicache sekali per simpul grid (`Float32Array`) lalu dirender ke satu tile PNG offscreen berulang.
- **Zero-Re-Render Pointer, Scroll Speed Limiter & Throttled Scroll**: Pembatas kecepatan scroll (`SmoothScroll.jsx`, maks `900 px/s` + peredam lonjakan wheel) menjaga transisi paralaks tetap halus tanpa mengganggu scroll internal; mata maskot `Navbar` bergerak langsung lewat `ref` + `rAF` tanpa React re-render per piksel; *scroll-spy* dan horizontal track dicache untuk menghindari *layout reflow*.
- **Offscreen Animation Pausing & Lazy Reveal**: Bintang langit `Hero` dan 12 stiker `Footer` otomatis dijeda (`animation-play-state: paused`) via `IntersectionObserver` saat di luar viewport, serta aset reveal Spider-Man hanya dimuat saat seksi *About* mendekati layar.
- **Vendor Chunk Splitting & Preconnect**: Vite memecah bundle `react-vendor` dan `motion-vendor` secara terpisah dengan `preconnect` ke Google Fonts dan Unsplash.

---

## 🛠️ Teknologi

- **React 18** & **Vite 5**
- **Tailwind CSS 3**
- **Framer Motion 11**
- **Lucide React** & **Simple Icons**

---

## 📦 Menjalankan Secara Lokal

```bash
# 1. Clone repositori
git clone https://github.com/Abaimann/Portofolio-TeguhKamaruzaman-Hukum23-.git
cd Portofolio-TeguhKamaruzaman-Hukum23-

# 2. Instal dependensi
npm install

# 3. Jalankan dev server
npm run dev

# 4. Build produksi
npm run build
```

---

## 📂 Struktur Proyek

```text
├── index.html
├── package.json
├── public/
│   ├── favicon.svg
│   ├── favicon.png
│   └── images/
└── src/
    ├── App.jsx
    ├── data.js
    ├── portfolioData.js
    ├── index.css
    └── components/
        ├── Preloader.jsx
        ├── SmoothScroll.jsx
        ├── Navbar.jsx
        ├── HeroParallax.jsx
        ├── AboutSection.jsx
        ├── TimelineSection.jsx
        ├── GlassFolders.jsx
        ├── ZoomTransition.jsx
        ├── PortfolioSection.jsx
        ├── FlyThroughGallery.jsx
        ├── ContactSection.jsx
        ├── Footer.jsx
        ├── TopoBackground.jsx
        └── Brand.jsx
```
