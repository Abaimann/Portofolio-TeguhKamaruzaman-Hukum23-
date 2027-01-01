import { useEffect } from 'react';

// Pembatas kecepatan scroll (mouse / trackpad desktop) agar transisi paralaks, zoom, & galeri terasa halus dan terkendali.
// Tidak mengganggu touch scroll mobile, keyboard, navigasi anchor, atau kontainer yang punya scroll internal sendiri.
const MAX_SPEED = 900;        // maksimum perpindahan vertikal (px/detik)
const MAX_PENDING = 460;      // batas jarak scroll yang boleh mengantre
const MAX_WHEEL_EVENT = 140;  // batas satu lonjakan event wheel/trackpad
const EASING_MS = 120;        // kurva perlambatan lembut saat mendekati target

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

function hasOwnVerticalScroll(element, direction) {
  for (
    let el = element;
    el && el !== document.body && el !== document.documentElement;
    el = el.parentElement
  ) {
    if (el.nodeType !== 1) continue;
    if (el.matches('textarea,select,input,[contenteditable="true"]')) return true;
    if (el.scrollHeight <= el.clientHeight + 2) continue;
    const style = window.getComputedStyle(el);
    if (!/auto|scroll|overlay/.test(style.overflowY)) continue;
    if (direction > 0 && el.scrollTop < el.scrollHeight - el.clientHeight - 2) return true;
    if (direction < 0 && el.scrollTop > 2) return true;
  }
  return false;
}

export default function SmoothScroll() {
  useEffect(() => {
    if (
      !window.matchMedia ||
      !window.requestAnimationFrame ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return undefined;
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let target = window.scrollY;
    let frame = 0;
    let lastTime = 0;

    const endPage = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const cancel = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
      target = window.scrollY;
    };

    const animate = (now) => {
      const dt = lastTime ? clamp(now - lastTime, 1, 40) : 16.67;
      lastTime = now;
      const current = window.scrollY;
      const limit = endPage();
      target = clamp(target, 0, limit);
      const distance = target - current;

      if (Math.abs(distance) < 0.8) {
        if (Math.abs(distance) > 0.01) {
          window.scrollTo({ top: target, behavior: 'instant' });
        }
        frame = 0;
        lastTime = 0;
        return;
      }

      const eased = distance * (1 - Math.exp(-dt / EASING_MS));
      const maxStep = (MAX_SPEED * dt) / 1000;
      const change = clamp(eased, -maxStep, maxStep);
      window.scrollTo({ top: clamp(current + change, 0, limit), behavior: 'instant' });
      frame = requestAnimationFrame(animate);
    };

    const onWheel = (e) => {
      if (
        reduced.matches ||
        e.defaultPrevented ||
        !e.cancelable ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        !e.deltaY ||
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ||
        document.body.style.overflow === 'hidden'
      ) {
        return;
      }
      if (hasOwnVerticalScroll(e.target, e.deltaY)) return;

      const current = window.scrollY;
      const limit = endPage();
      if ((e.deltaY < 0 && current <= 0) || (e.deltaY > 0 && current >= limit)) {
        cancel();
        return;
      }

      // Sinkronkan target ke posisi aktual ketika baru mulai scroll (mis. usai klik Navbar/panah)
      if (!frame) target = current;

      const multiplier = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
      const amount = clamp(e.deltaY * multiplier, -MAX_WHEEL_EVENT, MAX_WHEEL_EVENT);
      target = clamp(target + amount, current - MAX_PENDING, current + MAX_PENDING);
      target = clamp(target, 0, limit);

      e.preventDefault();
      if (!frame) frame = requestAnimationFrame(animate);
    };

    const onClick = (e) => {
      if (e.target?.closest?.('a[href^="#"], a[href^="/"], button')) cancel();
    };

    const onKeyDown = (e) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(e.key)) {
        cancel();
      }
    };

    const onVisibility = () => {
      if (document.hidden) cancel();
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    document.addEventListener('click', onClick, true);
    document.addEventListener('keydown', onKeyDown, true);
    document.addEventListener('touchstart', cancel, { passive: true });
    window.addEventListener('hashchange', cancel, { passive: true });
    window.addEventListener('popstate', cancel, { passive: true });
    window.addEventListener('resize', cancel, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    reduced.addEventListener?.('change', cancel);

    return () => {
      cancel();
      window.removeEventListener('wheel', onWheel);
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('keydown', onKeyDown, true);
      document.removeEventListener('touchstart', cancel);
      window.removeEventListener('hashchange', cancel);
      window.removeEventListener('popstate', cancel);
      window.removeEventListener('resize', cancel);
      document.removeEventListener('visibilitychange', onVisibility);
      reduced.removeEventListener?.('change', cancel);
    };
  }, []);

  return null;
}
