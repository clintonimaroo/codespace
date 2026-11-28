// Created by Clinton Imaro on 28th November 2026.
const W = 1600;
const H = 700;

const rays = (() => {
  const cx = W / 2;
  const cy = H + 90;
  const n = 16;
  const a0 = 0.02;
  const a1 = Math.PI - 0.02;
  const step = (a1 - a0) / n;
  const R = 2200;
  const pt = (r: number, ang: number) => `${(cx + r * Math.cos(ang)).toFixed(1)},${(cy - r * Math.sin(ang)).toFixed(1)}`;
  return Array.from({ length: n }).map((_, i) => {
    const t = a0 + i * step;
    const w = step * 0.5;
    const d = step * 0.22 * (i % 2 ? 1 : -1);
    const rm = 420 + (i % 3) * 170;
    return `M${pt(200, t)} L${pt(rm, t)} L${pt(rm, t + d)} L${pt(R, t + d)} L${pt(R, t + d + w)} L${pt(rm, t + d + w)} L${pt(rm, t + w)} L${pt(200, t + w)}Z`;
  });
})();

export default function HeroRays() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full">
        {rays.map((d, i) => (
          <path key={i} d={d} fill="#F3F3F7" />
        ))}
      </svg>
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white via-white/70 to-transparent" />
    </div>
  );
}
