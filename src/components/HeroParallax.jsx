import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { data } from '../data';

const STARS = [
  [12, 16, 1.5, 0.2], [19, 28, 1.1, 1.4], [27, 12, 1.8, 0.8], [34, 24, 1.2, 2.1],
  [41, 14, 1.0, 1.0], [56, 11, 1.4, 2.6], [64, 21, 1.6, 0.5], [71, 15, 1.2, 1.8],
  [79, 26, 1.8, 0.9], [86, 17, 1.3, 2.3], [91, 31, 1.0, 0.4], [24, 34, 1.1, 1.7],
  [46, 20, 0.9, 2.0], [74, 33, 1.0, 1.1],
];

// Frame dedaunan berlapis ramping (jumlah node SVG dipangkas >55% tanpa mengurangi kerimbunan)
function Foliage() {
  return (
    <svg viewBox="0 0 420 900" preserveAspectRatio="xMinYMid slice" className="h-full w-full">
      <g fill="#142c1a">
        <path d="M-20 900V0h108C58 175 170 290 98 475S72 755 150 900z" />
        <path d="M48 210Q210 75 415 88L408 112Q220 118 82 252z" />
        {Array.from({ length: 34 }, (_, i) => {
          const top = i < 20;
          const x = top ? (i * 61) % 390 : (i * 43) % 250;
          const y = top ? (i * 37) % 190 : 620 + ((i * 67) % 280);
          return (
            <ellipse
              key={`a-${i}`}
              cx={x}
              cy={y}
              rx={34 + (i % 10)}
              ry={14 + (i % 5)}
              transform={`rotate(${(i * 61) % 180} ${x} ${y})`}
            />
          );
        })}
      </g>
      <g fill="#0b1c11">
        <path d="M-20 900V0h86C34 185 142 308 74 488S56 765 128 900z" />
        <path d="M40 170Q188 86 385 102L378 120Q202 114 66 226z" />
        {Array.from({ length: 38 }, (_, i) => {
          const top = i < 22;
          const x = top ? (i * 53) % 360 : (i * 37) % 230;
          const y = top ? (i * 31) % 175 : 665 + ((i * 53) % 240);
          return (
            <ellipse
              key={`b-${i}`}
              cx={x}
              cy={y}
              rx={31 + (i % 9)}
              ry={13 + (i % 4)}
              transform={`rotate(${(i * 73) % 180} ${x} ${y})`}
            />
          );
        })}
      </g>
      <g fill="#050e08">
        <path d="M-25 900V0h66C18 190 112 315 54 495S40 770 100 900z" />
        {Array.from({ length: 30 }, (_, i) => {
          const top = i < 16;
          const x = top ? (i * 47) % 310 : (i * 31) % 205;
          const y = top ? (i * 29) % 150 : 710 + ((i * 47) % 200);
          return (
            <ellipse
              key={`c-${i}`}
              cx={x}
              cy={y}
              rx={30 + (i % 8)}
              ry={12 + (i % 4)}
              transform={`rotate(${(i * 83) % 180} ${x} ${y})`}
            />
          );
        })}
      </g>
    </svg>
  );
}

function BottomBushes() {
  return (
    <svg viewBox="0 0 1440 240" preserveAspectRatio="xMidYMax slice" className="h-full w-full">
      <g fill="#142c1a">
        <path d="M0 240V145Q110 80 230 140T470 155Q620 195 790 165T1140 145Q1290 95 1440 140V240z" />
      </g>
      <g fill="#0b1c11">
        <path d="M0 240V165Q140 108 290 165T580 185Q740 212 910 180T1210 158Q1335 128 1440 165V240z" />
        {Array.from({ length: 16 }, (_, i) => {
          const side = i < 8 ? i * 52 : 1040 + (i - 8) * 52;
          const y = 148 + ((i * 23) % 58);
          return (
            <ellipse
              key={i}
              cx={side}
              cy={y}
              rx={34 + (i % 12)}
              ry={14 + (i % 6)}
              transform={`rotate(${(i * 37) % 180} ${side} ${y})`}
            />
          );
        })}
      </g>
      <g fill="#050e08">
        <path d="M0 240V195Q190 145 380 202T760 214Q980 205 1170 175T1440 192V240z" />
      </g>
    </svg>
  );
}

export default function HeroParallax() {
  const ref = useRef(null);
  const [inView, setInView] = useState(true);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const sp = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.3 });

  // Jeda animasi bintang saat Hero sudah keluar dari viewport
  useEffect(() => {
    if (!ref.current) return undefined;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: '80px' });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const skyScale = useTransform(sp, [0, 1], [1.14, 1]);
  const skyY = useTransform(sp, [0, 1], ['0%', '8%']);
  const exitDim = useTransform(sp, [0.68, 1], [0, 0.72]);

  const textY = useTransform(sp, [0.10, 0.62, 1], ['28vh', '0vh', '-18vh']);
  const textOpacity = useTransform(sp, [0.10, 0.34, 0.80, 0.98], [0, 1, 1, 0]);
  const textScale = useTransform(sp, [0.10, 0.62], [0.9, 1]);

  const subjectScale = useTransform(sp, [0, 1], [1, 1.09]);
  const subjectY = useTransform(sp, [0, 0.68, 1], ['2vh', '0vh', '-8vh']);

  const ridgeY = useTransform(sp, [0.65, 1], ['0vh', '-5vh']);

  const leftLeafX = useTransform(sp, [0, 0.56], ['0vw', '-28vw']);
  const rightLeafX = useTransform(sp, [0, 0.56], ['0vw', '28vw']);
  const leafScale = useTransform(sp, [0, 0.58], [1, 1.55]);
  const leafOpacity = useTransform(sp, [0.28, 0.52], [1, 0]);

  const bushY = useTransform(sp, [0, 0.5], ['0vh', '18vh']);
  const bushScale = useTransform(sp, [0, 0.5], [1, 1.35]);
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

        {/* Bintang berkelip berbasis CSS GPU (tanpa loop JS Framer Motion) */}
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

        {/* Subjek utama bergerak lebih cepat (kedalaman foreground) */}
        <motion.img
          src={data.images.subject}
          alt={data.fullName}
          decoding="async"
          style={{ scale: subjectScale, y: subjectY }}
          className="absolute bottom-0 left-1/2 z-20 h-[60vh] -translate-x-1/2 object-contain object-bottom drop-shadow-[0_14px_34px_rgba(0,0,0,0.65)] will-change-transform sm:h-[68vh]"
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

        {/* Dedaunan kiri & kanan membelah keluar */}
        <motion.div
          style={{ x: leftLeafX, scale: leafScale, opacity: leafOpacity }}
          className="pointer-events-none absolute inset-y-0 left-0 z-30 w-[34vw] origin-left will-change-transform"
        >
          <Foliage />
        </motion.div>
        <motion.div
          style={{ x: rightLeafX, scale: leafScale, opacity: leafOpacity }}
          className="pointer-events-none absolute inset-y-0 right-0 z-30 w-[34vw] origin-right will-change-transform"
        >
          <div className="h-full w-full -scale-x-100"><Foliage /></div>
        </motion.div>

        {/* Semak bawah turun memudar */}
        <motion.div
          style={{ y: bushY, scale: bushScale, opacity: bushOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[32] h-[26vh] origin-bottom will-change-transform"
        >
          <BottomBushes />
        </motion.div>

        {/* Penyelaras gelap saat meluncur ke About */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: exitDim }}
          className="pointer-events-none absolute inset-0 z-[35] bg-[#050811]"
        />

        {/* Gradien bawah lembut ke #050811 */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-44 bg-gradient-to-t from-[#050811] via-[#050811]/75 to-transparent" />
      </div>
    </section>
  );
}
