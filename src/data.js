// Ganti dengan datamu sendiri
export const data = {
  fullName: 'Teguh Kamaruzaman',
  heroLines: ['WELCOME TO MY', 'PORTFOLIO'],
  firstName: 'Teguh',
  lastName: 'Kamaruzaman',
  bio: 'Mahasiswa yang berfokus pada pengembangan teknologi yang tidak hanya fungsional, tetapi juga menghadirkan pengalaman digital yang menarik dan berdampak.',
  cv: '/cv.pdf', // taruh file CV di public/cv.pdf
  education: [
    { school: 'Universitas Contoh', major: 'Teknologi Informasi', note: 'Fakultas Ilmu Komputer', level: 'S1', years: '2023 - Sekarang' },
    { school: 'SMK Contoh', major: 'Teknik Komputer dan Jaringan', note: 'Sekolah Menengah Kejuruan', level: 'SMK', years: '2020 - 2023' },
  ],
  experience: [
    ['Google Indonesia', 'Student Ambassador', 'Ambassador', '2026'],
    ['Developer Community', 'Member', 'Komunitas', '2025 - 2026'],
    ['Festival Teknologi', 'UI/UX Designer', 'Panitia', '2026'],
    ['Fakultas Ilmu Komputer', 'Asisten Praktikum Java', 'Paruh waktu', '2025'],
    ['Studio Digital', 'UI/UX Designer', 'Magang', '2025'],
    ['PT Jaringan Contoh', 'Network Management', 'Magang', '2023'],
    ['Lab Komputer', 'Teknisi', 'Relawan', '2022'],
  ].map(([school, major, level, years]) => ({ school, major, level, years, note: school })),
  folders: [
    { key: 'projects', label: 'Projects', count: 6, color: '#7C3AED' },
    { key: 'certificates', label: 'Certificates', count: 6, color: '#DC2626' },
    { key: 'awards', label: 'Awards', count: 5, color: '#D97706' },
  ],
  formEndpoint: '', // isi URL Formspree (atau sejenis) agar pesan benar-benar terkirim
  candid: '/images/candid.webp', // path foto candid, mis. '/images/candid.webp'
  socials: {
    linkedin: { user: '@username', url: '#' },
    instagram: { user: '@username', url: '#' },
    github: { user: '@username', url: '#' },
    tiktok: { user: '@username', url: '#' },
  },
  images: {
    // Foto asli cutout transparan WebP teroptimasi (disimpan di public/images/)
    portrait: '/images/portrait.webp',
    reveal: '/images/portrait-reveal.webp',
    revealFilter: 'none',
    sky: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=75',
    subject: '/images/hero-subject.webp',
    foliageLeft: '/images/hero-foliage-left.webp',
    foliageRight: '/images/hero-foliage-right.webp',
    foliageBottom: '/images/hero-bushes-bottom.webp',
  },
};
