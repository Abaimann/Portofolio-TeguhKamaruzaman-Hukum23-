import { useMemo } from 'react';

// Field dievaluasi SEKALI per simpul grid (Float32Array) lalu dirender ke tile PNG offscreen (~100x lebih cepat)
const S = 720, N = 64, step = S / N, T = Math.PI * 2;
const field = (x, y) => {
  const u = x / S, v = y / S;
  return (
    Math.sin(T * u + 1.7 * Math.sin(T * v)) +
    0.8 * Math.cos(T * (2 * v - u)) +
    0.6 * Math.sin(T * (2 * u + v) + 2) +
    0.35 * Math.cos(T * (3 * u - 2 * v))
  );
};

let cachedSegments = null;
function getSegments() {
  if (cachedSegments) return cachedSegments;
  const stride = N + 1;
  const grid = new Float32Array(stride * stride);
  for (let i = 0; i <= N; i++) {
    const x = i * step;
    for (let j = 0; j <= N; j++) {
      grid[i * stride + j] = field(x, j * step);
    }
  }

  const segs = [];
  for (let level = -2.1; level <= 2.1; level += 0.35) {
    for (let i = 0; i < N; i++) {
      const x = i * step;
      const row0 = i * stride;
      const row1 = (i + 1) * stride;
      for (let j = 0; j < N; j++) {
        const y = j * step;
        const v0 = grid[row0 + j] - level;
        const v1 = grid[row1 + j] - level;
        const v2 = grid[row1 + j + 1] - level;
        const v3 = grid[row0 + j + 1] - level;
        // Skip sel yang seluruh sudutnya di sisi yang sama (mayoritas sel)
        if ((v0 > 0 && v1 > 0 && v2 > 0 && v3 > 0) || (v0 <= 0 && v1 <= 0 && v2 <= 0 && v3 <= 0)) continue;

        const c = [[x, y], [x + step, y], [x + step, y + step], [x, y + step]];
        const val = [v0, v1, v2, v3];
        const pts = [];
        for (let k = 0; k < 4; k++) {
          const n = (k + 1) % 4;
          if ((val[k] > 0) !== (val[n] > 0)) {
            const t = val[k] / (val[k] - val[n]);
            pts.push(c[k][0] + t * (c[n][0] - c[k][0]), c[k][1] + t * (c[n][1] - c[k][1]));
          }
        }
        for (let k = 0; k + 3 < pts.length; k += 4) {
          segs.push(pts[k], pts[k + 1], pts[k + 2], pts[k + 3]);
        }
      }
    }
  }
  cachedSegments = segs;
  return segs;
}

const tileCache = {};
function getTileUrl(light) {
  const key = light ? 'light' : 'dark';
  if (tileCache[key]) return tileCache[key];
  if (typeof document === 'undefined') return '';
  const canvas = document.createElement('canvas');
  canvas.width = S;
  canvas.height = S;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  ctx.strokeStyle = light ? 'rgba(15,23,42,0.06)' : 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 1.2;
  ctx.lineCap = 'round';
  const segs = getSegments();
  ctx.beginPath();
  for (let i = 0; i < segs.length; i += 4) {
    ctx.moveTo(segs[i], segs[i + 1]);
    ctx.lineTo(segs[i + 2], segs[i + 3]);
  }
  ctx.stroke();
  tileCache[key] = canvas.toDataURL('image/png');
  return tileCache[key];
}

export default function TopoBackground({ light = false, className = '' }) {
  const url = useMemo(() => getTileUrl(light), [light]);
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        backgroundImage: url ? `url(${url})` : undefined,
        backgroundRepeat: 'repeat',
        backgroundSize: `${S}px ${S}px`,
      }}
    />
  );
}
