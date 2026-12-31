import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { gallery } from '../portfolioData';
import TopoBackground from './TopoBackground';

// Arah terbang tiap foto: [x (vw), y (vh), rotasi, rasio aspek]
const PATHS = [
  [-30, -18, -8, 'aspect-[3/4]'],
  [28, -20, 6, 'aspect-[4/5]'],
  [-12, 26, 4, 'aspect-[3/4]'],
  [34, 16, -5, 'aspect-[4/3]'],
  [-38, 8, 7, 'aspect-[3/4]'],
  [10, -30, -3, 'aspect-square'],
  [22, 30, 8, 'aspect-[3/4]'],
  [-26, -28, 5, 'aspect-[4/3]'],
  [40, -6, -7, 'aspect-square'],
  [-22, 24, -4, 'aspect-square'],
];

const accel = (t) => Math.pow(t, 1.35);

function Photo({ src, i, p }) {
  const [dx, dy, rotate, ratio] = PATHS[i % PATHS.length];
  const s = i * 0.062;
  const e = s + 0.38;

  const progress = useTransform(p, (v) => Math.min(1, Math.max(0, (v - s) / (e - s))));
  const scale = useTransform(progress, (t) => 0.14 + accel(t) * 1.36);
  const x = useTransform(progress, (t) => `${(dx * 0.08 + dx * 1.35 * accel(t)).toFixed(2)}vw`);
  const y = useTransform(progress, (t) => `${(dy * 0.08 + dy * 1.35 * accel(t)).toFixed(2)}vh`);
  const rot = useTransform(progress, (t) => rotate * (0.4 + t * 0.8));
  const opacity = useTransform(progress, [0, 0.16, 0.78, 1], [0, 1, 1, 0]);

  return (
    <motion.img
      src={src}
      alt={`Dokumentasi ${i + 1}`}
      loading="lazy"
      decoding="async"
      style={{ scale, x, y, rotate: rot, opacity }}
      className={`absolute w-[40vw] ${ratio} rounded-2xl object-cover shadow-[0_25px_55px_-12px_rgba(15,23,42,0.3)] ring-1 ring-black/5 md:w-[21vw]`}
    />
  );
}

export default function FlyThroughGallery() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const smoothP = useSpring(scrollYProgress, { stiffness: 110, damping: 24, mass: 0.45 });
  const hintOpacity = useTransform(smoothP, [0, 0.16, 0.25], [1, 0.8, 0]);

  return (
    <section ref={ref} data-nav="portfolio" data-theme="light" className="relative h-[250vh] bg-[#F8FAFC]">
      <div
        style={{ perspective: '1200px' }}
        className="sticky top-0 flex h-screen items-center justify-center overflow-hidden"
      >
        <TopoBackground light />
        {gallery.map((src, i) => (
          <Photo key={src} src={src} i={i} p={smoothP} />
        ))}
        <motion.div
          style={{ opacity: hintOpacity }}
          className="pointer-events-none absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-xs font-medium tracking-wide text-slate-400"
        >
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-0.5"
          >
            <span>Scroll to explore</span>
            <ChevronDown size={14} />
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}
