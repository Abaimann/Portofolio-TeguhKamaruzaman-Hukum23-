import { useId, useState } from 'react';
import { motion } from 'framer-motion';
import { data } from '../data';
import { awards, certificates, projects } from '../portfolioData';
import TopoBackground from './TopoBackground';

const PREVIEW_MAP = {
  projects: projects.slice(0, 4),
  certificates: certificates.slice(0, 4),
  awards: awards.slice(0, 4),
};

const SMOOTH_EASE = [0.22, 1, 0.36, 1];

// 4 kartu dokumen lebar bertumpuk rapi di bagian atas jendela kaca, lalu menyebar halus saat hover
const CARD_STATES = [
  { rest: { x: -12, y: 8, rotate: -3, scale: 0.93 }, open: { x: -46, y: -42, rotate: -10, scale: 1 } },
  { rest: { x: -4, y: 2, rotate: -1, scale: 0.95 }, open: { x: -16, y: -74, rotate: -3, scale: 1.02 } },
  { rest: { x: 5, y: 4, rotate: 1, scale: 0.94 }, open: { x: 16, y: -68, rotate: 3, scale: 1.02 } },
  { rest: { x: 13, y: 10, rotate: 3, scale: 0.93 }, open: { x: 48, y: -38, rotate: 10, scale: 1 } },
];

// Bentuk kantong kaca depan menyatu dengan tab kiri atas (objectBoundingBox 0..1)
const FRONT_CLIP_PATH =
  'M 0 0.905 L 0 0.095 Q 0 0 0.053 0 L 0.37 0 C 0.415 0 0.425 0.145 0.475 0.145 L 0.947 0.145 Q 1 0.145 1 0.24 L 1 0.905 Q 1 1 0.947 1 L 0.053 1 Q 0 1 0 0.905 Z';
const FRONT_STROKE_PATH =
  'M 0.75 152 L 0.75 16 Q 0.75 0.75 16 0.75 L 111 0.75 C 124.5 0.75 127.5 24.4 142.5 24.4 L 284 24.4 Q 299.25 24.4 299.25 40.3 L 299.25 152 Q 299.25 167.25 284 167.25 L 16 167.25 Q 0.75 167.25 0.75 152 Z';

function Folder({ folder }) {
  const [open, setOpen] = useState(false);
  const uid = useId().replace(/:/g, '');
  const clipId = `folder-front-${uid}`;
  const previews = PREVIEW_MAP[folder.key] || [];

  const handleClick = () => {
    window.dispatchEvent(new CustomEvent('portfolio-tab', { detail: folder.key }));
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      aria-label={`${folder.count} ${folder.label}`}
      className="group relative mx-auto block h-[220px] w-full max-w-[300px] text-left focus:outline-none"
    >
      <svg aria-hidden="true" width="0" height="0" className="pointer-events-none absolute">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={FRONT_CLIP_PATH} />
          </clipPath>
        </defs>
      </svg>

      {/* Wrapper animasi bebas-pointer agar hit-box tombol tetap diam tanpa flicker */}
      <motion.div
        animate={{ y: open ? -4 : 0 }}
        transition={{ duration: 0.45, ease: SMOOTH_EASE }}
        className="pointer-events-none relative h-full w-full"
      >
        {/* Plat belakang folder + tab kanan atas */}
        <span className="absolute right-0 top-0 h-10 w-[44%] rounded-t-2xl border-x border-t border-white/10 bg-[#2c3240]" />
        <span className="absolute inset-x-0 bottom-0 h-[196px] rounded-2xl rounded-tr-none border border-white/10 bg-gradient-to-b from-[#2c3240] to-[#161922] shadow-2xl" />

        {/* 4 kartu dokumen pratinjau berada di belakang kantong kaca (z-10..13) dan di atas area teks bawah */}
        {previews.map((item, i) => (
          <motion.span
            key={item.title}
            initial={false}
            animate={open ? CARD_STATES[i].open : CARD_STATES[i].rest}
            transition={{
              duration: open ? 0.52 : 0.38,
              delay: open ? i * 0.028 : 0,
              ease: SMOOTH_EASE,
            }}
            style={{ zIndex: 10 + i }}
            className="absolute bottom-14 left-1/2 -ml-[84px] block h-[108px] w-[168px] origin-bottom overflow-hidden rounded-xl border border-white/75 bg-white p-1 shadow-[0_14px_28px_rgba(0,0,0,0.45)]"
          >
            <img
              src={item.img}
              alt=""
              loading="lazy"
              decoding="async"
              draggable="false"
              className="h-full w-full rounded-lg object-cover"
            />
          </motion.span>
        ))}

        {/* Kantong kaca buram depan menyatu (z-30, tanpa filter ancestor agar backdrop-blur aktif 100%) */}
        <motion.span
          initial={false}
          animate={{
            rotateX: open ? -15 : 0,
            y: open ? 2 : 0,
          }}
          transition={{ duration: 0.45, ease: SMOOTH_EASE }}
          style={{
            transformOrigin: 'bottom center',
            transformPerspective: 900,
            zIndex: 30,
          }}
          className="absolute inset-x-0 bottom-0 block h-[168px]"
        >
          <span
            style={{
              clipPath: `url(#${clipId})`,
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(28,33,44,0.78) 42%, rgba(14,17,25,0.96) 72%, rgba(10,13,20,0.99) 100%)',
            }}
            className="relative flex h-full w-full items-end justify-between p-5 backdrop-blur-md"
          >
            <span className="relative z-10">
              <span className="block text-3xl font-extrabold leading-none text-white">{folder.count}</span>
              <span
                className={`mt-1.5 block text-sm font-medium transition-colors duration-300 ${
                  open ? 'text-white/95' : 'text-[#94A3B8]'
                }`}
              >
                {folder.label}
              </span>
            </span>
            <motion.span
              animate={{
                scale: open ? 1.06 : 1,
                backgroundColor: open ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.08)',
              }}
              transition={{ duration: 0.28, ease: SMOOTH_EASE }}
              className="relative z-10 rounded-full border border-white/15 px-3 py-1 text-xs tracking-widest text-white/90"
            >
              •••
            </motion.span>
          </span>
          {/* Garis tepi kaca halus mengikuti kurva tab */}
          <svg
            aria-hidden="true"
            viewBox="0 0 300 168"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full"
          >
            <path
              d={FRONT_STROKE_PATH}
              fill="none"
              stroke={open ? 'rgba(255,255,255,0.34)' : 'rgba(255,255,255,0.2)'}
              strokeWidth="1.25"
              style={{ transition: 'stroke 300ms ease' }}
            />
          </svg>
        </motion.span>
      </motion.div>
    </button>
  );
}

export default function GlassFolders() {
  return (
    <section data-nav="about" className="relative bg-[#050811] px-6 pb-32 pt-44">
      <TopoBackground />
      <div className="relative mx-auto grid max-w-5xl grid-cols-1 gap-x-8 gap-y-32 md:grid-cols-3">
        {data.folders.map((folder, i) => (
          <motion.div
            key={folder.key}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ delay: i * 0.1, duration: 0.7, ease: SMOOTH_EASE }}
          >
            <Folder folder={folder} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
