import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { siCss3, siFigma, siHtml5, siJavascript, siLaravel, siNodedotjs, siOpenjdk, siPhp, siPython, siReact, siTailwindcss, siVite } from 'simple-icons';
import { data } from '../data';
import { Glyph, SOCIALS } from './Brand';

// [ikon, latar, warna ikon, desktopX%, desktopY%, mobileX%, mobileY%, rotasi]
// Pada mobile, baris atas dimulai di y=28..33% agar aman jauh di bawah tombol sosmed (top-4)
const STICKERS = [
  [siReact, '#20232A', '#61DAFB', 7, 21, 10, 29, -8],
  [siHtml5, '#E34F26', '#fff', 24, 16, 26, 34, -10],
  [siJavascript, '#F7DF1E', '#111', 41, 19, 42, 28, -9],
  [siOpenjdk, '#fff', '#E76F00', 56, 17, 58, 34, -4],
  [siTailwindcss, '#0F172A', '#38BDF8', 70, 24, 74, 29, 8],
  [siVite, '#646CFF', '#FFD028', 88, 31, 90, 34, -7],
  [siNodedotjs, '#3C873A', '#fff', 16, 74, 10, 77, 6],
  [siCss3, '#1572B6', '#fff', 33, 72, 26, 84, 12],
  [siPython, '#20303F', '#FFD43B', 49, 73, 42, 77, 7],
  [siLaravel, '#FF2D20', '#fff', 65, 71, 58, 84, -12],
  [siFigma, '#111', '#fff', 80, 72, 74, 78, 10],
  [siPhp, '#777BB4', '#fff', 91, 70, 90, 84, 5],
];

export default function Footer() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  // Jeda animasi 12 stiker mengambang saat footer tidak berada di viewport
  useEffect(() => {
    if (!ref.current) return undefined;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: '120px' });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <footer ref={ref} data-nav="contact" data-theme="light" data-paused={!inView} className="bg-[#F8FAFC] px-3 pb-4 text-slate-500">
      <div className="relative h-[340px] overflow-hidden rounded-3xl bg-[#3A6EC5] md:h-[400px]">
        <div className="absolute right-4 top-4 z-20 flex gap-2 md:right-5 md:top-5">
          {SOCIALS.map(({ key, name, icon }) => (
            <a
              key={key}
              href={data.socials[key].url}
              aria-label={name}
              target="_blank"
              rel="noreferrer"
              className="grid h-9 w-9 place-items-center rounded-xl border border-white/40 bg-[#3A6EC5]/40 text-white backdrop-blur-sm transition-[transform,background-color,color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:scale-105 hover:bg-white hover:text-[#2563EB] hover:shadow-lg md:h-10 md:w-10"
            >
              {icon}
            </a>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-[56%] flex -translate-y-1/2 items-center justify-center md:inset-0 md:top-0 md:translate-y-0">
          <motion.p
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="font-display whitespace-nowrap text-[9vw] font-extrabold lowercase leading-none tracking-tight text-[#F4F2EC]"
          >
            {data.fullName}
          </motion.p>
        </div>
        {STICKERS.map(([icon, bg, fg, dx, dy, mx, my, rotate], i) => (
          <span
            key={icon.title}
            title={icon.title}
            style={{
              '--dx': `${dx}%`,
              '--dy': `${dy}%`,
              '--mx': `${mx}%`,
              '--my': `${my}%`,
            }}
            className="footer-pos group absolute z-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer p-1.5 md:p-2"
          >
            <span
              className="footer-float block"
              style={{
                '--dur': `${(2.8 + (i % 4) * 0.45).toFixed(2)}s`,
                '--delay': `-${(i * 0.42).toFixed(2)}s`,
              }}
            >
              <span
                className="footer-sticker grid h-8 w-8 place-items-center rounded-xl border-2 border-white shadow-xl group-hover:shadow-[0_16px_30px_rgba(0,0,0,0.35)] md:h-14 md:w-14 md:border-4"
                style={{ '--rot': `${rotate}deg`, background: bg, color: fg }}
              >
                <Glyph icon={icon} size="60%" />
              </span>
            </span>
          </span>
        ))}
      </div>
      <p className="pt-4 text-center text-sm">© 2026 {data.fullName}. All Rights Reserved.</p>
    </footer>
  );
}
