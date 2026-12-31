import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const ITEMS = ['home', 'about', 'portfolio', 'contact'];

function Mascot() {
  const headRef = useRef(null);
  const eyesRef = useRef(null);
  const [blink, setBlink] = useState(false);

  // Update posisi pupil langsung lewat DOM + rAF tanpa memicu React re-render per piksel mouse
  useEffect(() => {
    let center = { x: 0, y: 0 };
    const measure = () => {
      if (!headRef.current) return;
      const r = headRef.current.getBoundingClientRect();
      center = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    };
    measure();
    const t = setTimeout(measure, 420); // ukur ulang setelah spring pill selesai

    let pending = false;
    let lastX = 0;
    let lastY = 0;
    let rafId = 0;

    const apply = () => {
      pending = false;
      if (!eyesRef.current) return;
      const dx = lastX - center.x;
      const dy = lastY - center.y;
      const len = Math.hypot(dx, dy) || 1;
      const mag = Math.min(2, len / 85);
      eyesRef.current.style.transform = `translate3d(${((dx / len) * mag).toFixed(2)}px, ${((dy / len) * mag).toFixed(2)}px, 0)`;
    };

    const onMove = (e) => {
      lastX = e.clientX;
      lastY = e.clientY;
      if (!pending) {
        pending = true;
        rafId = requestAnimationFrame(apply);
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', measure);
    };
  }, []);

  useEffect(() => {
    let timer;
    let unblink;
    const loop = () => {
      timer = setTimeout(() => {
        setBlink(true);
        unblink = setTimeout(() => setBlink(false), 140);
        loop();
      }, 3400 + Math.random() * 2400);
    };
    loop();
    return () => {
      clearTimeout(timer);
      clearTimeout(unblink);
    };
  }, []);

  return (
    <motion.div
      ref={headRef}
      aria-hidden="true"
      initial={{ scale: 0.75, y: 4, rotate: 0 }}
      animate={{ scale: 1, y: [0, -2.5, 0], rotate: [4, 9, 4] }}
      transition={{
        scale: { type: 'spring', stiffness: 420, damping: 18 },
        y: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
        rotate: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
      }}
      className="pointer-events-none absolute -top-[27px] left-[62%] -translate-x-1/2 drop-shadow-[0_4px_10px_rgba(0,0,0,0.3)]"
    >
      <svg viewBox="0 0 40 34" className="h-[34px] w-10 overflow-visible">
        <path
          d="M20 26.5 L25.5 31.5 L20 33.5 L14.5 31.5 Z"
          fill="#fff"
          stroke="#E2E8F0"
          strokeWidth="0.6"
        />
        <ellipse cx="20" cy="15.5" rx="14.5" ry="12.5" fill="#fff" />
        <g ref={eyesRef}>
          <ellipse
            cx="15"
            cy="14.2"
            rx="2.3"
            ry={blink ? 0.45 : 2.8}
            fill="#0F172A"
            style={{ transition: 'ry 80ms ease' }}
          />
          <ellipse
            cx="25"
            cy="14.2"
            rx="2.3"
            ry={blink ? 0.45 : 2.8}
            fill="#0F172A"
            style={{ transition: 'ry 80ms ease' }}
          />
        </g>
        <path
          d="M15.5 18.8 Q20 22.4 24.5 18.8"
          fill="none"
          stroke="#0F172A"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
}

export default function Navbar() {
  const [active, setActive] = useState('home');
  const [light, setLight] = useState(false);

  useEffect(() => {
    let navEls = [...document.querySelectorAll('[data-nav]')];
    let lightEls = [...document.querySelectorAll('[data-theme="light"]')];
    let ticking = false;
    let rafId = 0;

    const update = () => {
      ticking = false;
      if (!navEls.length) navEls = [...document.querySelectorAll('[data-nav]')];
      if (!lightEls.length) lightEls = [...document.querySelectorAll('[data-theme="light"]')];
      const threshold = window.innerHeight * 0.45;
      let current = 'home';
      for (let i = 0; i < navEls.length; i++) {
        if (navEls[i].getBoundingClientRect().top <= threshold) current = navEls[i].dataset.nav;
      }
      const isLight = lightEls.some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= 50 && r.bottom > 50;
      });
      setActive((prev) => (prev === current ? prev : current));
      setLight((prev) => (prev === isLight ? prev : isLight));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <nav className="fixed left-1/2 top-5 z-50 -translate-x-1/2">
      <ul
        className={`flex gap-1 rounded-full border p-1.5 backdrop-blur-md transition-colors duration-500 sm:gap-2 ${
          light
            ? 'border-slate-200/90 bg-white/85 text-slate-700 shadow-[0_8px_30px_rgba(15,23,42,0.12)]'
            : 'border-white/10 bg-slate-900/65 text-white/90 shadow-[0_8px_30px_rgba(0,0,0,0.35)]'
        }`}
      >
        {ITEMS.map((id) => {
          const isActive = active === id;
          return (
            <li key={id} className="relative">
              {isActive && (
                <motion.span
                  layoutId="activeNavPill"
                  transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-[#2563EB] shadow-[0_4px_18px_rgba(37,99,235,0.45)]"
                >
                  <Mascot key={id} />
                </motion.span>
              )}
              <button
                onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-full px-3.5 py-2 text-xs font-bold capitalize transition-all duration-200 active:scale-95 sm:px-6 sm:py-2.5 sm:text-sm ${
                  isActive
                    ? 'text-white'
                    : light
                    ? 'hover:bg-slate-900/5 hover:text-[#2563EB]'
                    : 'hover:bg-white/10 hover:text-white'
                }`}
              >
                {id}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
