// Gambar placeholder dibuat dengan SVG. Ganti nilai `img` dengan path fotomu, mis. '/images/proyek-1.png'
const svg = (w, h, body) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" font-family="sans-serif">${body}</svg>`);
const colors = ['#4C1D95', '#059669', '#0284C7', '#2563EB', '#EA580C', '#BE123C'];

const screen = (c) => svg(640, 400, `<rect width="640" height="400" fill="${c}"/><rect x="40" y="50" width="560" height="350" rx="14" fill="#fff"/><circle cx="70" cy="76" r="8" fill="${c}"/><rect x="70" y="130" width="220" height="24" rx="6" fill="#0f172a"/><rect x="70" y="170" width="170" height="24" rx="6" fill="${c}"/><rect x="70" y="225" width="110" height="34" rx="8" fill="${c}"/><rect x="350" y="110" width="220" height="180" rx="16" fill="${c}" opacity=".2"/><circle cx="460" cy="190" r="48" fill="${c}"/>`);
const cert = (title, bg, ink, accent) => svg(600, 420, `<rect width="600" height="420" fill="${bg}"/><rect x="18" y="18" width="564" height="384" fill="none" stroke="${accent}" stroke-width="6"/><g text-anchor="middle" fill="${ink}"><text x="300" y="105" font-size="40" font-weight="800">${title}</text><text x="300" y="205" font-size="32" fill="${accent}">Teguh Kamaruzaman</text><text x="300" y="255" font-size="17">diberikan atas partisipasi dan pencapaian</text></g><path d="M80 345h140M380 345h140" stroke="${ink}"/><circle cx="300" cy="335" r="32" fill="${accent}"/>`);

export const projects = ['Festival Teknologi', 'Layanan Kesehatan', 'RisetKu', 'Luma Apps', 'OceanCart', 'Kelas Daring'].map((title, i) => ({
  title, img: screen(colors[i]),
  desc: `${title} adalah platform digital terintegrasi yang membantu pengguna menyelesaikan kebutuhannya dengan cepat, mudah, dan nyaman.`,
  stack: ['React', 'Tailwind CSS', 'Framer Motion'],
}));
export const certificates = colors.map((c, i) => ({ title: `Sertifikat ${i + 1}`, img: cert('CERTIFICATE', i % 2 ? '#fff' : '#FFF7ED', '#0F172A', c) }));
export const awards = [0, 1, 2, 3, 4].map((i) => ({
  title: `Penghargaan ${i + 1}`,
  img: i % 2 ? cert('PENGHARGAAN', '#FEF9E7', '#422006', '#B45309') : cert('CERTIFICATE', '#111827', '#FEF3C7', '#D4A017'),
}));
export const gallery = Array.from({ length: 10 }, (_, i) => `/images/gallery-${String(i + 1).padStart(2, '0')}.webp`);
