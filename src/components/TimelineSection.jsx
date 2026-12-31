import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { data } from '../data';
import TopoBackground from './TopoBackground';

function Item({ item, index, active, dim, onEnter, last, itemRef }) {
  return (
    <li
      ref={itemRef}
      tabIndex={0}
      onMouseEnter={onEnter}
      onFocus={onEnter}
      className={`group relative flex gap-4 pb-8 outline-none transition-all duration-300 ${
        active ? 'opacity-100' : `${dim} hover:opacity-85`
      }`}
    >
      {!last && (
        <span
          className={`absolute bottom-0 left-3 top-7 w-px transition-colors duration-300 ${
            active
              ? 'bg-gradient-to-b from-white/70 via-white/25 to-white/10'
              : 'bg-white/15'
          }`}
        />
      )}
      <span
        className={`relative z-10 grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold transition-all duration-300 ${
          active
            ? 'scale-125 bg-white text-slate-900 shadow-[0_0_20px_rgba(255,255,255,0.8)]'
            : 'bg-white/10 text-white/70'
        }`}
      >
        {index + 1}
      </span>
      <div className={`flex-1 transition-transform duration-300 ease-out ${active ? 'translate-x-2' : ''}`}>
        <div className="flex items-center gap-3">
          <span
            className={`grid h-7 w-7 shrink-0 place-items-center rounded-md text-xs font-extrabold transition-all duration-300 ${
              active
                ? 'bg-white text-[#2563EB] shadow-md shadow-white/15'
                : 'bg-white/15 text-white'
            }`}
          >
            {item.school[0]}
          </span>
          <span className="flex-1 text-sm font-bold">{item.school}</span>
          <span className="rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 text-[10px] font-medium text-[#94A3B8]">
            {item.years}
          </span>
        </div>
        <p className="mt-2 font-bold">{item.major}</p>
        <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
          <span>{item.note}</span>
          <span aria-hidden="true" className="text-white/30">•</span>
          <span className="rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-0.5 text-[11px]">
            {item.level}
          </span>
        </p>
      </div>
    </li>
  );
}

function Column({ title, items, dim, scrollable = false, className = '', listClass = '' }) {
  const [scrollActive, setScrollActive] = useState(0);
  const [hovered, setHovered] = useState(null);
  const listRef = useRef(null);
  const itemRefs = useRef([]);

  const handleScroll = () => {
    if (!scrollable || !listRef.current) return;
    const list = listRef.current;
    const targetY = list.scrollTop + list.clientHeight * 0.38;
    let closest = 0;
    let bestDist = Infinity;
    itemRefs.current.forEach((el, i) => {
      if (!el) return;
      const center = el.offsetTop + el.offsetHeight * 0.42;
      const dist = Math.abs(center - targetY);
      if (dist < bestDist) {
        bestDist = dist;
        closest = i;
      }
    });
    setScrollActive(closest);
  };

  const active = hovered !== null ? hovered : scrollActive;

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      <h3 className="mb-4 text-xl font-extrabold">{title}</h3>
      <ol
        ref={listRef}
        onScroll={handleScroll}
        onMouseLeave={() => setHovered(null)}
        className={`relative px-2 ${listClass}`}
      >
        {items.map((item, i) => (
          <Item
            key={i}
            item={item}
            index={i}
            dim={dim}
            active={active === i}
            onEnter={() => setHovered(i)}
            last={i === items.length - 1}
            itemRef={(el) => { itemRefs.current[i] = el; }}
          />
        ))}
      </ol>
    </motion.div>
  );
}

export default function TimelineSection() {
  return (
    <section data-nav="about" className="relative bg-[#050811] px-6 py-20">
      <TopoBackground />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-2">
        <Column
          title="Education"
          items={data.education}
          dim="opacity-50"
          className="self-start lg:sticky lg:top-28"
          listClass="pt-10"
        />
        <Column
          title="Experience"
          items={data.experience}
          dim="opacity-40"
          scrollable
          listClass="max-h-[460px] overflow-y-auto py-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_82%,transparent)]"
        />
      </div>
    </section>
  );
}
