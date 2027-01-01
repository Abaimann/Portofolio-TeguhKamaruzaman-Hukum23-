import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { data } from '../data';

const STARS = [
  [12, 16, 1.5, 0.2], [19, 28, 1.1, 1.4], [27, 12, 1.8, 0.8], [34, 24, 1.2, 2.1],
  [41, 14, 1.0, 1.0], [56, 11, 1.4, 2.6], [64, 21, 1.6, 0.5], [71, 15, 1.2, 1.8],
  [79, 26, 1.8, 0.9], [86, 17, 1.3, 2.3], [91, 31, 1.0, 0.4], [24, 34, 1.1, 1.7],
  [46, 20, 0.9, 2.0], [74, 33, 1.0, 1.1],
];

export default function HeroParallax() {
  const ref = useRef(null);
  const [inView, setInView] = useState(true);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const sp = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.3 });

  // Jeda animasi bintang & embusan daun saat Hero sudah keluar dari viewport
  useEffect(() => {
    if (!ref.current) return undefined;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: '80px' });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  // Scale tetap >= 1.08 sehingga tidak pernah meninggalkan celah gelap di tepi atas saat skyY bergeser
  const skyScale = useTransform(sp, [0, 1], [1.18, 1.08]);
  const skyY = useTransform(sp, [0, 1], ['-3%', '3%']);
  const exitDim = useTransform(sp, [0.68, 1], [0, 0.72]);

  const textY = useTransform(sp, [0.10, 0.62, 1], ['28vh', '0vh', '-18vh']);
  const textOpacity = useTransform(sp, [0.10, 0.34, 0.80, 0.98], [0, 1, 1, 0]);
  const textScale = useTransform(sp, [0.10, 0.62], [0.9, 1]);

  const subjectScale = useTransform(sp, [0, 1], [1, 1.09]);
  const subjectY = useTransform(sp, [0, 0.68, 1], ['2vh', '0vh', '-8vh']);

  const ridgeY = useTransform(sp, [0.65, 1], ['0vh', '-5vh']);

  const leftLeafX = useTransform(sp, [0, 0.56], ['0vw', '-32vw']);
  const rightLeafX = useTransform(sp, [0, 0.56], ['0vw', '32vw']);
  const leafScale = useTransform(sp, [0, 0.58], [1.02, 1.48]);
  const leafOpacity = useTransform(sp, [0.28, 0.54], [1, 0]);

  const bushY = useTransform(sp, [0, 0.5], ['0vh', '18vh']);
  const bushScale = useTransform(sp, [0, 0.5], [1.02, 1.3]);
  const bushOpacity = useTransform(sp, [0.24, 0.48], [1, 0]);

  return (
    <section id="home" data-nav="home" data-paused={!inView} ref={ref} className="relative z-10 h-[195vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-gradient-to-b from-[#1e2d40] via-[#131d2d] to-[#050811]">
        {/* Langit & pegunungan */}
        <motion.img
          src={data.images.sky}
          alt=""
          decoding="async"
          style={{ scale: skyScale, y: skyY }}
          className="absolute inset-0 z-0 h-full w-full object-cover object-center will-change-transform"
        />

        {/* Pendaran matahari senja */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              'radial-gradient(circle 42vw at 50% 44%, rgba(255,232,195,0.28) 0%, rgba(120,170,220,0.12) 38%, rgba(5,8,17,0.35) 100%)',
          }}
        />

        {/* Bintang berkelip berbasis CSS GPU */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 50"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-[48vh] w-full"
        >
          {STARS.map(([cx, cy, r, delay], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={r * 0.12}
              fill="#FFFFFF"
              className="star-twinkle"
              style={{
                '--dur': `${(2.4 + (i % 3) * 0.85).toFixed(2)}s`,
                '--delay': `-${delay}s`,
              }}
            />
          ))}
        </svg>

        {/* Teks hero naik di belakang subjek lalu meluncur keluar saat masuk About */}
        <motion.h1
          style={{ y: textY, opacity: textOpacity, scale: textScale }}
          className="absolute inset-x-0 top-[16vh] z-10 text-center text-[8vw] font-extrabold uppercase leading-[1.02] tracking-tight text-white drop-shadow-[0_12px_30px_rgba(0,0,0,0.45)] will-change-transform md:text-[6.8vw]"
        >
          {data.heroLines.map((line) => (
            <span key={line} className="block">{line}</span>
          ))}
        </motion.h1>

        {/* Subjek utama tepat di tengah layar (proporsional di mobile & desktop) */}
        <motion.img
          src={data.images.subject}
          alt={data.fullName}
          decoding="async"
          style={{ x: '-50%', scale: subjectScale, y: subjectY }}
          className="absolute bottom-0 left-1/2 z-20 h-[54vh] object-contain object-bottom drop-shadow-[0_14px_34px_rgba(0,0,0,0.65)] will-change-transform sm:h-[62vh] md:h-[68vh]"
        />

        {/* Punggung bukit gelap depan yang naik menyambung ke About */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          style={{ y: ridgeY }}
          className="pointer-events-none absolute inset-x-0 -bottom-2 z-[25] h-[16vh] w-full will-change-transform"
        >
          <path d="M0 160V98Q210 66 430 92T870 84Q1150 58 1440 94V160z" fill="#070d16" />
          <path d="M0 160V122Q280 96 560 124T1120 116Q1290 108 1440 126V160z" fill="#050811" />
        </motion.svg>

        {/* Pohon & dedaunan fotorealistik kiri: penuh tinggi layar (tanpa garis potong bawah), ramping di tepi mobile */}
        <motion.div
          style={{ x: leftLeafX, scale: leafScale, opacity: leafOpacity }}
          className="pointer-events-none absolute inset-y-0 -left-[16vw] z-30 aspect-[3/4] h-full origin-left will-change-transform sm:-left-[8vw] md:-left-[3vw] lg:-left-[1vw]"
        >
          <span className="block h-full w-full origin-left max-sm:scale-x-[0.8]">
            <img
              src={data.images.foliageLeft}
              alt=""
              decoding="async"
              draggable="false"
              className="foliage-sway h-full w-full origin-top-left object-contain object-left-bottom drop-shadow-[0_10px_24px_rgba(0,0,0,0.55)]"
              style={{ '--dur': '6.8s', '--delay': '-1.2s' }}
            />
          </span>
        </motion.div>

        {/* Pohon & dedaunan fotorealistik kanan (asimetris alami): penuh tinggi layar, ramping di tepi mobile */}
        <motion.div
          style={{ x: rightLeafX, scale: leafScale, opacity: leafOpacity }}
          className="pointer-events-none absolute inset-y-0 -right-[16vw] z-30 aspect-[3/4] h-full origin-right will-change-transform sm:-right-[8vw] md:-right-[3vw] lg:-right-[1vw]"
        >
          <span className="block h-full w-full origin-right max-sm:scale-x-[0.8]">
            <img
              src={data.images.foliageRight}
              alt=""
              decoding="async"
              draggable="false"
              className="foliage-sway h-full w-full origin-top-right object-contain object-right-bottom drop-shadow-[0_10px_24px_rgba(0,0,0,0.55)]"
              style={{ '--dur': '7.4s', '--delay': '-3.6s' }}
            />
          </span>
        </motion.div>

        {/* Semak & pakis hutan fotorealistik bawah turun memudar saat scroll */}
        <motion.div
          style={{ y: bushY, scale: bushScale, opacity: bushOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[32] h-[19vh] origin-bottom will-change-transform sm:h-[23vh] md:h-[26vh]"
        >
          <img
            src={data.images.foliageBottom}
            alt=""
            decoding="async"
            draggable="false"
            className="h-full w-full object-cover object-top drop-shadow-[0_-6px_18px_rgba(0,0,0,0.55)]"
          />
        </motion.div>

        {/* Penyelaras gelap saat meluncur ke About */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: exitDim }}
          className="pointer-events-none absolute inset-0 z-[35] bg-[#050811]"
        />

        {/* Gradien bawah lembut ke #050811 */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-36 bg-gradient-to-t from-[#050811] via-[#050811]/65 to-transparent" />
      </div>
    </section>
  );
}
