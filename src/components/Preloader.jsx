import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { data } from '../data';
import TopoBackground from './TopoBackground';

const EASE = [0.22, 1, 0.36, 1];
const RING_R = 46;
const RING_C = 2 * Math.PI * RING_R;

const preloadImage = (src) =>
  new Promise((resolve) => {
    if (!src) return resolve();
    const img = new Image();
    img.onload = resolve;
    img.onerror = resolve;
    img.src = src;
  });

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setProgress(100);
      const t = setTimeout(() => setVisible(false), 180);
      return () => clearTimeout(t);
    }

    let cancelled = false;
    let assetsReady = false;
    let doneTimer = 0;
    let rafId = 0;
    const start = performance.now();
    const MIN_MS = 1350;
    const MAX_WAIT_MS = 2400;

    Promise.all([
      document.fonts?.ready?.catch(() => {}) ?? Promise.resolve(),
      preloadImage(data.images.subject),
      preloadImage(data.images.sky),
      preloadImage(data.images.foliageLeft),
      preloadImage(data.images.foliageRight),
      preloadImage(data.images.foliageBottom),
    ]).then(() => {
      assetsReady = true;
    });

    const tick = (now) => {
      if (cancelled) return;
      const elapsed = now - start;
      const t = Math.min(1, elapsed / MIN_MS);
      const eased = 1 - Math.pow(1 - t, 3);
      const readyToFinish = (assetsReady && elapsed >= MIN_MS) || elapsed >= MAX_WAIT_MS;

      const value = readyToFinish ? 100 : Math.min(94, Math.round(eased * 94));
      setProgress(value);

      if (readyToFinish) {
        doneTimer = window.setTimeout(() => {
          if (!cancelled) setVisible(false);
        }, 260);
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      clearTimeout(doneTimer);
    };
  }, []);

  const strokeOffset = RING_C * (1 - progress / 100);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Memuat portofolio"
          initial={{ y: '0%' }}
          exit={{
            y: '-100%',
            transition: { duration: 0.78, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-between overflow-hidden bg-[#050811] px-6 py-8 text-white"
        >
          <TopoBackground />

          {/* Ambient glow biru lembut di tengah */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(37,99,235,0.24) 0%, rgba(56,189,248,0.08) 45%, transparent 72%)',
            }}
          />

          {/* Baris atas: label kecil & status */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="relative flex w-full max-w-5xl items-center justify-between text-[11px] font-medium uppercase tracking-[0.26em] text-slate-400"
          >
            <span>Portfolio · 2026</span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#38BDF8]" />
              {progress < 100 ? 'Loading Experience' : 'Ready'}
            </span>
          </motion.div>

          {/* Tengah: cincin progress + monogram kz + reveal nama */}
          <div className="relative flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.78 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: EASE }}
              className="relative mb-7 grid h-28 w-28 place-items-center"
            >
              {/* Cincin progress SVG */}
              <svg
                viewBox="0 0 104 104"
                aria-hidden="true"
                className="absolute inset-0 h-full w-full -rotate-90"
              >
                <defs>
                  <linearGradient id="loaderRing" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2563EB" />
                    <stop offset="100%" stopColor="#38BDF8" />
                  </linearGradient>
                </defs>
                <circle
                  cx="52"
                  cy="52"
                  r={RING_R}
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="2.5"
                />
                <circle
                  cx="52"
                  cy="52"
                  r={RING_R}
                  fill="none"
                  stroke="url(#loaderRing)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={RING_C}
                  strokeDashoffset={strokeOffset}
                  style={{ transition: 'stroke-dashoffset 120ms linear' }}
                />
              </svg>

              {/* Monogram kz */}
              <img
                src="/favicon.svg"
                alt="kz"
                className="h-16 w-16 rounded-2xl shadow-[0_10px_30px_rgba(37,99,235,0.45)]"
              />
            </motion.div>

            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.72, delay: 0.14, ease: EASE }}
                className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
              >
                {data.fullName}
              </motion.p>
            </div>

            <div className="mt-2 overflow-hidden">
              <motion.p
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.28, ease: EASE }}
                className="text-xs font-medium uppercase tracking-[0.3em] text-[#60A5FA]"
              >
                Interactive Personal Portfolio
              </motion.p>
            </div>
          </div>

          {/* Baris bawah: progress bar + angka persen + skip */}
          <div className="relative w-full max-w-5xl">
            <div className="mb-3 flex items-end justify-between gap-4">
              <span className="font-mono text-xs text-slate-400">
                Initializing visuals &amp; motion…
              </span>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setVisible(false)}
                  className="text-xs font-medium text-slate-400 underline underline-offset-4 transition-colors hover:text-white"
                >
                  Skip
                </button>
                <span className="min-w-[56px] text-right font-display text-2xl font-extrabold tabular-nums text-white sm:text-3xl">
                  {String(progress).padStart(2, '0')}
                  <span className="text-[#38BDF8]">%</span>
                </span>
              </div>
            </div>

            <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#38BDF8] shadow-[0_0_12px_rgba(56,189,248,0.8)]"
                style={{ width: `${progress}%`, transition: 'width 120ms linear' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
