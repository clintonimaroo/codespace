// Clinton Imaro was here on 29th November 2026.
"use client";
import { useEffect, useState } from "react";

const layers: [string, string][] = [
  ["transparent 0%, black 33.3%, black 66.7%, transparent 100%", "0.085rem"],
  ["transparent 33.3%, black 66.7%, black 100%", "0.214rem"],
  ["transparent 66.7%, black 100%", "1rem"],
];

const Blur = ({ dir, className, style }: { dir: "top" | "bottom"; className: string; style?: React.CSSProperties }) => (
  <div aria-hidden className={`pointer-events-none fixed inset-x-0 z-30 hidden h-20 md:block ${className}`} style={style}>
    {layers.map(([m, b]) => (
      <div key={b} className="absolute inset-0" style={{ maskImage: `linear-gradient(to ${dir}, ${m})`, WebkitMaskImage: `linear-gradient(to ${dir}, ${m})`, backdropFilter: `blur(${b})`, WebkitBackdropFilter: `blur(${b})` }} />
    ))}
  </div>
);

export default function EdgeBlur() {
  const [top, setTop] = useState(0);
  useEffect(() => {
    const on = () => setTop(Math.min(1, window.scrollY / 120));
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <>
      <Blur dir="top" className="top-0" style={{ opacity: top }} />
      <Blur dir="bottom" className="bottom-0" />
    </>
  );
}
