import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, Award, ChevronLeft, ChevronRight, Code, Maximize2, Trophy, X } from 'lucide-react';
import { awards, certificates, projects } from '../portfolioData';
import TopoBackground from './TopoBackground';

const TABS = [
  { key: 'projects', label: 'Projects', Icon: Code, items: projects },
  { key: 'certificates', label: 'Certificates', Icon: Award, items: certificates },
  { key: 'awards', label: 'Awards', Icon: Trophy, items: awards },
];

const blue =
  'inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-bold text-white transition-colors duration-200 hover:bg-[#1D4ED8]';

function ProjectCard({ item, onOpen }) {
  return (
    <article className="group w-[min(82vw,400px,52vh)] shrink-0 overflow-hidden rounded-2xl border border-slate-100 bg-white p-3 shadow-md transition-[transform,box-shadow,border-color] duration-300 ease-out will-change-transform hover:-translate-y-2 hover:border-blue-100 hover:shadow-[0_22px_45px_rgba(15,23,42,0.14)]">
      <div className="aspect-[16/10] overflow-hidden rounded-xl bg-slate-100">
        <img
          src={item.img}
          alt={item.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 ease-out will-change-transform group-hover:scale-105"
        />
      </div>
      <h3 className="mt-4 text-lg font-extrabold text-slate-900">{item.title}</h3>
      <p className="mt-1 line-clamp-2 text-sm text-[#64748B]">{item.desc}</p>
      <button
        onClick={onOpen}
        className={`${blue} mt-4 shadow-sm transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-0.5 hover:shadow-md hover:shadow-blue-600/35 active:scale-95`}
      >
        Details <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
      </button>
    </article>
  );
}

function CertCard({ item, onOpen }) {
  return (
    <button
      onClick={onOpen}
      className="group relative w-[min(82vw,400px,52vh)] shrink-0 overflow-hidden rounded-2xl border border-slate-100 bg-white p-2 shadow-md transition-[transform,box-shadow,border-color] duration-300 ease-out will-change-transform hover:-translate-y-2 hover:border-blue-100 hover:shadow-[0_22px_45px_rgba(15,23,42,0.14)]"
    >
      <img
        src={item.img}
        alt={item.title}
        loading="lazy"
        decoding="async"
        className="aspect-[10/7] w-full rounded-xl object-cover transition-transform duration-500 ease-out will-change-transform group-hover:scale-105"
      />
      <span className="absolute inset-2 grid place-items-center rounded-xl bg-slate-900/45 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
        <span className="inline-flex translate-y-2.5 scale-95 items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-bold text-white opacity-0 shadow-xl shadow-blue-600/40 transition-[transform,opacity] duration-300 ease-out group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:scale-100 group-focus-visible:opacity-100">
          <Maximize2 size={15} />
          View Certificate
        </span>
      </span>
    </button>
  );
}

function Modal({ item, onClose }) {
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[60] grid place-items-center bg-slate-900/80 p-6 backdrop-blur-sm"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        initial={{ scale: 0.9, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.94, y: 10, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-4 text-slate-900 shadow-2xl"
      >
        <button
          onClick={onClose}
          aria-label="Tutup"
          className="absolute right-3 top-3 rounded-full bg-slate-900 p-2 text-white shadow-md transition-[transform,background-color] duration-200 hover:rotate-90 hover:scale-110 hover:bg-[#2563EB]"
        >
          <X size={16} />
        </button>
        <img src={item.img} alt={item.title} className="w-full rounded-xl" />
        <h3 className="mt-4 text-xl font-extrabold">{item.title}</h3>
        {item.desc && <p className="mt-2 text-sm text-[#64748B]">{item.desc}</p>}
        <div className="mt-3 flex flex-wrap gap-2">
          {item.stack?.map((s) => (
            <span key={s} className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#2563EB]">
              {s}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

// Crossfade simultan halus tanpa jeda kosong atau snap visibility
const layer = {
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] },
  },
  hide: {
    opacity: 0,
    y: 10,
    scale: 0.985,
    transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
  },
};

const HOLD = 200; // jeda di kartu terakhir sebelum lanjut
const SPRING_CFG = { stiffness: 120, damping: 26, mass: 0.45 };

export default function PortfolioSection() {
  const [tab, setTab] = useState('projects');
  const [modal, setModal] = useState(null);
  const [distances, setDistances] = useState([0, 0, 0]);
  const [bounds, setBounds] = useState({ canPrev: false, canNext: true });
  const section = useRef(null);
  const sectionTopRef = useRef(0);
  const tracks = useRef([]);

  const x0 = useMotionValue(0);
  const x1 = useMotionValue(0);
  const x2 = useMotionValue(0);
  const xs = [x0, x1, x2];

  const sx0 = useSpring(x0, SPRING_CFG);
  const sx1 = useSpring(x1, SPRING_CFG);
  const sx2 = useSpring(x2, SPRING_CFG);
  const smoothXs = [sx0, sx1, sx2];

  const index = TABS.findIndex((t) => t.key === tab);
  const distance = distances[index];

  const sync = (latestY) => {
    const y = typeof latestY === 'number' ? latestY : window.scrollY;
    const scrolled = y - sectionTopRef.current;
    const clamped = Math.min(Math.max(scrolled, 0), distance);
    xs[index].set(-clamped);
    const nextPrev = clamped > 12;
    const nextNext = distance > 12 && clamped < distance - 12;
    setBounds((prev) =>
      prev.canPrev === nextPrev && prev.canNext === nextNext ? prev : { canPrev: nextPrev, canNext: nextNext }
    );
  };

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', sync);
  useLayoutEffect(() => {
    if (section.current) sectionTopRef.current = window.scrollY + section.current.getBoundingClientRect().top;
    sync(window.scrollY);
  }, [index, distance]);

  useLayoutEffect(() => {
    const measure = () => {
      if (section.current) sectionTopRef.current = window.scrollY + section.current.getBoundingClientRect().top;
      setDistances(tracks.current.map((el) => (el ? Math.max(0, el.offsetWidth - document.documentElement.clientWidth) : 0)));
    };
    measure();
    window.addEventListener('resize', measure, { passive: true });
    return () => window.removeEventListener('resize', measure);
  }, []);

  useEffect(() => {
    const change = (e) => {
      const nextIdx = TABS.findIndex((t) => t.key === e.detail);
      if (nextIdx >= 0) {
        xs[nextIdx].jump(0);
        smoothXs[nextIdx].jump(0);
        setTab(e.detail);
      }
    };
    window.addEventListener('portfolio-tab', change);
    return () => window.removeEventListener('portfolio-tab', change);
  }, []);

  const top = () => window.scrollY + section.current.getBoundingClientRect().top;
  const select = (key) => {
    if (key === tab) return;
    const nextIdx = TABS.findIndex((t) => t.key === key);
    if (nextIdx >= 0) {
      xs[nextIdx].jump(0);
      smoothXs[nextIdx].jump(0);
    }
    if (window.scrollY > top()) window.scrollTo({ top: top(), behavior: 'instant' });
    setTab(key);
  };
  const slide = (dir) => {
    const first = tracks.current[index]?.firstElementChild;
    if (!first) return;
    const step = first.offsetWidth + 24;
    const target = Math.min(top() + distance, Math.max(top(), window.scrollY + dir * step));
    window.scrollTo({ top: target, behavior: 'smooth' });
  };

  return (
    <section
      ref={section}
      id="portfolio"
      data-nav="portfolio"
      data-theme="light"
      style={{ height: `calc(100vh + ${distance + HOLD}px)` }}
      className="relative bg-[#F8FAFC] text-slate-900"
    >
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden pb-4 pt-24">
        <TopoBackground light />
        <div className="relative my-auto">
          <h2 className="mb-4 text-center text-3xl font-extrabold md:text-4xl">Portofolio</h2>
          <div className="mx-4 max-w-3xl rounded-2xl border border-slate-100 bg-white p-2 shadow-md md:mx-auto">
            <div className="relative grid grid-cols-3">
              <motion.span
                initial={false}
                animate={{ x: `${index * 100}%` }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-y-0 left-0 w-1/3 rounded-xl bg-[#2563EB] shadow-lg shadow-blue-600/30"
              />
              {TABS.map(({ key, label, Icon }) => {
                const activeTab = tab === key;
                return (
                  <button
                    key={key}
                    onClick={() => select(key)}
                    aria-pressed={activeTab}
                    className={`group relative rounded-xl py-3 text-sm font-bold transition-colors duration-300 ${
                      activeTab ? 'text-white' : 'text-[#64748B] hover:bg-slate-100/80 hover:text-slate-900'
                    }`}
                  >
                    <span className="relative flex flex-col items-center gap-1">
                      <Icon size={18} className="transition-transform duration-200 group-hover:-translate-y-0.5" />
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative mt-4 [overflow:clip]">
            <div className="grid grid-cols-[100%]">
              {TABS.map((t, i) => (
                <motion.div
                  key={t.key}
                  variants={layer}
                  initial={false}
                  animate={i === index ? 'show' : 'hide'}
                  aria-hidden={i !== index}
                  className={`self-center [grid-area:1/1] will-change-[transform,opacity] ${
                    i === index ? '' : 'pointer-events-none'
                  }`}
                >
                  <motion.div
                    ref={(el) => (tracks.current[i] = el)}
                    style={{ x: smoothXs[i] }}
                    className="flex w-max gap-6 px-14 py-7 will-change-transform md:px-20"
                  >
                    {t.items.map((item) =>
                      t.key === 'projects' ? (
                        <ProjectCard key={item.title} item={item} onOpen={() => setModal(item)} />
                      ) : (
                        <CertCard key={item.title} item={item} onOpen={() => setModal(item)} />
                      )
                    )}
                  </motion.div>
                </motion.div>
              ))}
            </div>
            {[
              [-1, ChevronLeft, 'left-3', 'Sebelumnya', bounds.canPrev],
              [1, ChevronRight, 'right-3', 'Berikutnya', bounds.canNext],
            ].map(([dir, Icon, side, label, enabled]) => (
              <button
                key={dir}
                onClick={() => slide(dir)}
                disabled={!enabled}
                aria-label={label}
                className={`absolute top-1/2 ${side} z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border-2 border-white/80 bg-[#2563EB] text-white shadow-xl transition-[transform,opacity,background-color] duration-200 ${
                  enabled
                    ? 'opacity-100 hover:scale-110 hover:bg-[#1D4ED8] active:scale-95'
                    : 'cursor-not-allowed opacity-35'
                }`}
              >
                <Icon size={20} />
              </button>
            ))}
          </div>
        </div>
      </div>
      <AnimatePresence>{modal && <Modal item={modal} onClose={() => setModal(null)} />}</AnimatePresence>
    </section>
  );
}
