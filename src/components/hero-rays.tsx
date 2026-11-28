// Created by Clinton Imaro on 28th November 2026.
import { rayPaths } from "@/components/about-panel";

export default function HeroRays() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg viewBox="0 0 1600 700" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full">
        {rayPaths.map((d, i) => (
          <path key={i} d={d} fill="#F3F3F7" />
        ))}
      </svg>
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white to-transparent" />
    </div>
  );
}
