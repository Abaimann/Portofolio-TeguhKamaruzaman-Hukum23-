import { useLayoutEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useTransform } from 'framer-motion';
import TopoBackground from './TopoBackground';

const clamp = (v) => Math.min(1, Math.max(0, v));

export default function ZoomTransition() {
  const ref = useRef(null);
  const text = useRef(null);
  const stem = useRef(null);
  const dxMv = useMotionValue(0);
  const [origin, setOrigin] = useState('50% 55%');

  useLayoutEffect(() => {
    const measure = () => {
      if (!stem.current || !text.current) return;
      const ox = stem.current.offsetLeft + stem.current.offsetWidth / 2;
      const oy = text.current.offsetHeight * 0.58;
      setOrigin(`${ox.toFixed(1)}px ${oy.toFixed(1)}px`);
      dxMv.set(text.current.offsetWidth / 2 - ox);
    };
    measure();
    document.fonts.ready.then(measure);
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [dxMv]);

  // Langsung pakai scrollYProgress tanpa useSpring agar saat scroll balik ke atas tidak tertinggal/terpotong ketika sticky unstick
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const t = useTransform(p, (v) => clamp((v - 0.14) / 0.68));
  const scale = useTransform(t, (v) => Math.pow(68, v));
  const x = useTransform([t, dxMv], ([v, dx]) => dx * clamp(v * 1.65));
  const rotate = useTransform(t, [0, 0.55], [0, -2.5]);
  const white = useTransform(p, [0.76, 0.88], [0, 1]);

  return (
    <section ref={ref} data-nav="portfolio" className="relative h-[220vh] bg-[#050811]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden px-4">
        <TopoBackground />
        <motion.h2
          ref={text}
          style={{ scale, x, rotate, transformOrigin: origin }}
          className="relative whitespace-nowrap text-[10.5vw] font-extrabold leading-none text-white"
        >
          POR<span ref={stem}>T</span>OFOLIO
        </motion.h2>
        <motion.div style={{ opacity: white }} className="pointer-events-none absolute inset-0 bg-[#F8FAFC]" />
      </div>
      <div data-theme="light" className="pointer-events-none absolute inset-x-0 bottom-0 top-[98vh]" />
    </section>
  );
}
