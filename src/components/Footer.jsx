import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { siCss3, siFigma, siHtml5, siJavascript, siLaravel, siNodedotjs, siOpenjdk, siPhp, siPython, siReact, siTailwindcss, siVite } from 'simple-icons';
import { data } from '../data';
import { Glyph, SOCIALS } from './Brand';

// [ikon, warna latar, warna ikon, posisi kiri %, atas %, rotasi]
const STICKERS = [
  [siReact, '#20232A', '#61DAFB', 7, 21, -8], [siNodedotjs, '#3C873A', '#fff', 16, 74, 6], [siHtml5, '#E34F26', '#fff', 24, 16, -10],
  [siCss3, '#1572B6', '#fff', 33, 72, 12], [siJavascript, '#F7DF1E', '#111', 41, 19, -9], [siPython, '#20303F', '#FFD43B', 49, 73, 7],
  [siOpenjdk, '#fff', '#E76F00', 57, 15, -4], [siLaravel, '#FF2D20', '#fff', 65, 71, -12], [siTailwindcss, '#0F172A', '#38BDF8', 72, 19, 8],
  [siFigma, '#111', '#fff', 80, 72, 10], [siVite, '#646CFF', '#FFD028', 88, 29, -7], [siPhp, '#777BB4', '#fff', 91, 70, 5],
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
      <div className="relative h-[300px] overflow-hidden rounded-3xl bg-[#3A6EC5] md:h-[400px]">
        <div className="absolute right-5 top-5 z-10 flex gap-2">
          {SOCIALS.map(({ key, name, icon }) => (
            <a
              key={key}
              href={data.socials[key].url}
              aria-label={name}
              target="_blank"
              rel="noreferrer"
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/40 text-white transition-[transform,background-color,color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:scale-105 hover:bg-white hover:text-[#2563EB] hover:shadow-lg"
            >
              {icon}
            </a>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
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
        {STICKERS.map(([icon, bg, fg, left, top, rotate], i) => (
          <span
            key={icon.title}
            title={icon.title}
            style={{ left: `${left}%`, top: `${top}%` }}
            className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer p-2"
          >
            <span
              className="footer-float block"
              style={{
                '--dur': `${(2.8 + (i % 4) * 0.45).toFixed(2)}s`,
                '--delay': `-${(i * 0.42).toFixed(2)}s`,
              }}
            >
              <span
                className="footer-sticker grid h-9 w-9 place-items-center rounded-xl border-2 border-white shadow-xl group-hover:shadow-[0_16px_30px_rgba(0,0,0,0.35)] md:h-14 md:w-14 md:border-4"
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
