import { useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Code, FileText } from 'lucide-react';
import { data } from '../data';
import TopoBackground from './TopoBackground';

const ctaClass =
  'group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition-colors hover:bg-[#1D4ED8] hover:shadow-blue-600/45';

const Sheen = () => (
  <span
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
  />
);

// Menghitung rectangle draw gambar agar sama persis dengan CSS `object-contain object-bottom`
function getContainBottomRect(cw, ch, iw, ih) {
  const scale = Math.min(cw / iw, ch / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  return { dx: (cw - dw) / 2, dy: ch - dh, dw, dh };
}

function Reveal() {
  const boxRef = useRef(null);
  const canvasRef = useRef(null);
  const revealImgRef = useRef(null);
  const maskCanvasRef = useRef(null);
  const sizeRef = useRef({ w: 0, h: 0, dpr: 1 });
  const stateRef = useRef({
    inside: false,
    tx: 0,
    ty: 0,
    x: 0,
    y: 0,
    prevX: 0,
    prevY: 0,
    frame: 0,
    fadeFrames: 0,
    phase: 0,
  });

  useEffect(() => {
    maskCanvasRef.current = document.createElement('canvas');

    const loadReveal = () => {
      if (revealImgRef.current) return;
      const img = new Image();
      img.decoding = 'async';
      img.src = data.images.reveal;
      img.onload = () => { revealImgRef.current = img; };
      revealImgRef.current = img;
    };

    const syncSize = () => {
      const box = boxRef.current;
      const canvas = canvasRef.current;
      const mask = maskCanvasRef.current;
      if (!box || !canvas || !mask) return;
      const rect = box.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      if (sizeRef.current.w === w && sizeRef.current.h === h && sizeRef.current.dpr === dpr) return;
      sizeRef.current = { w, h, dpr };
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      mask.width = w * dpr;
      mask.height = h * dpr;
      canvas.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);
      mask.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncSize();
    const ro = new ResizeObserver(syncSize);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          loadReveal();
          io.disconnect();
        }
      },
      { rootMargin: '350px' }
    );
    if (boxRef.current) {
      ro.observe(boxRef.current);
      io.observe(boxRef.current);
    }

    return () => {
      ro.disconnect();
      io.disconnect();
      cancelAnimationFrame(stateRef.current.frame);
    };
  }, []);

  const stampBlob = (mctx, x, y, phase) => {
    const baseR = 118 + Math.sin(phase * 1.25) * 6;
    const drawLobe = (ox, oy, r, alpha) => {
      const g = mctx.createRadialGradient(x + ox, y + oy, r * 0.2, x + ox, y + oy, r);
      g.addColorStop(0, `rgba(255,255,255,${alpha})`);
      g.addColorStop(0.6, `rgba(255,255,255,${alpha * 0.72})`);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      mctx.fillStyle = g;
      mctx.beginPath();
      mctx.arc(x + ox, y + oy, r, 0, Math.PI * 2);
      mctx.fill();
    };
    drawLobe(0, 0, baseR, 0.96);
    drawLobe(Math.cos(phase) * 18, Math.sin(phase * 1.1) * 14, baseR * 0.65, 0.58);
    drawLobe(-Math.cos(phase * 0.8) * 16, Math.sin(phase * 1.4) * 16, baseR * 0.58, 0.48);
  };

  const tick = () => {
    const s = stateRef.current;
    const canvas = canvasRef.current;
    const mask = maskCanvasRef.current;
    const rImg = revealImgRef.current;
    const { w, h } = sizeRef.current;

    if (!canvas || !mask || !w || !h) {
      s.frame = 0;
      return;
    }

    const mctx = mask.getContext('2d');
    const ctx = canvas.getContext('2d');
    s.phase += 0.08;

    // Memudar perlahan seperti jejak cairan
    mctx.globalCompositeOperation = 'destination-out';
    mctx.fillStyle = 'rgba(0,0,0,0.038)';
    mctx.fillRect(0, 0, w, h);

    mctx.globalCompositeOperation = 'source-over';
    if (s.inside) {
      s.fadeFrames = 0;
      s.prevX = s.x;
      s.prevY = s.y;
      s.x += (s.tx - s.x) * 0.22;
      s.y += (s.ty - s.y) * 0.22;
      const dist = Math.hypot(s.x - s.prevX, s.y - s.prevY);
      const steps = Math.max(1, Math.ceil(dist / 8));
      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        stampBlob(mctx, s.prevX + (s.x - s.prevX) * t, s.prevY + (s.y - s.prevY) * t, s.phase + t * 0.2);
      }
    } else {
      s.fadeFrames += 1;
    }

    ctx.clearRect(0, 0, w, h);
    if (rImg && rImg.complete && rImg.naturalWidth > 0) {
      const { dx, dy, dw, dh } = getContainBottomRect(w, h, rImg.naturalWidth, rImg.naturalHeight);
      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(mask, 0, 0, w, h);
      ctx.globalCompositeOperation = 'source-in';
      if (data.images.revealFilter && data.images.revealFilter !== 'none') {
        ctx.filter = data.images.revealFilter;
      }
      ctx.drawImage(rImg, dx, dy, dw, dh);
      ctx.restore();
    }

    if (s.inside || s.fadeFrames < 115) {
      s.frame = requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, w, h);
      mctx.clearRect(0, 0, w, h);
      s.frame = 0;
    }
  };

  const handleMove = (e) => {
    if (!revealImgRef.current) {
      const img = new Image();
      img.decoding = 'async';
      img.src = data.images.reveal;
      revealImgRef.current = img;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const s = stateRef.current;
    s.tx = e.clientX - rect.left;
    s.ty = e.clientY - rect.top;
    if (!s.inside) {
      s.x = s.tx;
      s.y = s.ty;
      s.prevX = s.tx;
      s.prevY = s.ty;
      s.inside = true;
    }
    if (!s.frame) s.frame = requestAnimationFrame(tick);
  };

  const handleLeave = () => {
    stateRef.current.inside = false;
  };

  return (
    <div
      ref={boxRef}
      onPointerEnter={handleMove}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onPointerCancel={handleLeave}
      className="relative mx-auto aspect-[3/4] w-full max-w-[360px] touch-pan-y select-none [mask-image:linear-gradient(to_bottom,black_74%,transparent_100%)]"
    >
      <img
        src={data.images.portrait}
        alt={data.fullName}
        loading="lazy"
        decoding="async"
        draggable="false"
        className="absolute inset-0 h-full w-full object-contain object-bottom"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_0_20px_rgba(239,68,68,0.48)]"
      />
    </div>
  );
}

export default function AboutSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const sp = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.35 });

  // Paralaks multi-lapis yang menyambung mulus dari Home ke About
  const bgY = useTransform(sp, [0, 1], ['-45px', '45px']);
  const titleY = useTransform(sp, [0, 0.45, 1], [75, 0, -28]);
  const titleOpacity = useTransform(sp, [0.06, 0.28], [0, 1]);

  const colOpacity = useTransform(sp, [0.1, 0.32], [0, 1]);
  const leftY = useTransform(sp, [0, 0.48, 1], [55, 0, -34]);
  const centerY = useTransform(sp, [0, 0.48, 1], [95, 0, -16]);
  const centerScale = useTransform(sp, [0, 0.45], [0.92, 1]);
  const rightY = useTransform(sp, [0, 0.48, 1], [120, 0, -48]);

  return (
    <section
      ref={sectionRef}
      id="about"
      data-nav="about"
      className="relative z-30 -mt-20 flex min-h-screen flex-col justify-center overflow-hidden bg-gradient-to-b from-transparent via-[#050811] via-[12%] to-[#050811] px-6 pb-24 pt-36"
    >
      <motion.div style={{ y: bgY }} className="pointer-events-none absolute -inset-y-16 inset-x-0 will-change-transform">
        <TopoBackground />
      </motion.div>

      <motion.h2
        style={{ y: titleY, opacity: titleOpacity }}
        className="relative mb-10 text-center text-4xl font-extrabold will-change-transform md:text-5xl"
      >
        About Me
      </motion.h2>

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-3">
        <motion.div style={{ y: leftY, opacity: colOpacity }} className="will-change-transform">
          <p className="font-display text-5xl font-extrabold text-[#2563EB]">Hi, I’m</p>
          <h3 className="mb-6 text-4xl font-extrabold leading-tight xl:text-5xl">
            {data.firstName}<br />{data.lastName}
          </h3>
          <motion.a
            href={data.cv}
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -3, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className={ctaClass}
          >
            <Sheen />
            <FileText size={16} className="relative" />
            <span className="relative">View CV</span>
          </motion.a>
        </motion.div>

        <motion.div style={{ y: centerY, scale: centerScale, opacity: colOpacity }} className="will-change-transform">
          <Reveal />
        </motion.div>

        <motion.div style={{ y: rightY, opacity: colOpacity }} className="will-change-transform lg:pl-6">
          <p className="mb-6 text-base leading-relaxed text-[#94A3B8]">{data.bio}</p>
          <motion.button
            onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
            whileHover={{ y: -3, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className={ctaClass}
          >
            <Sheen />
            <Code size={16} className="relative" />
            <span className="relative">View Projects</span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
