// Created by Clinton Imaro on 29th November 2026.
"use client";

import React, { useEffect, useRef, useState } from "react";

const Digit = ({ d, delay, go }: { d: number; delay: number; go: boolean }) => (
  <span className="relative inline-block h-[1em] overflow-hidden leading-none tabular-nums">
    <span
      className="block"
      style={{
        transform: `translateY(${go ? -(d + 10) : 0}em)`,
        transition: go ? `transform 1.6s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms` : "none",
      }}
    >
      {Array.from({ length: 20 }, (_, i) => (
        <span key={i} className="block h-[1em]">{i % 10}</span>
      ))}
    </span>
  </span>
);

export default function RollingNumber({ value, suffix = "" }: { value: number | string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [go, setGo] = useState(false);
  const text = Number(value).toLocaleString("en-US");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setGo(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setGo(true);
        io.disconnect();
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  let n = 0;
  return (
    <span ref={ref} className="inline-flex items-baseline" aria-label={`${text}${suffix}`}>
      <span aria-hidden className="inline-flex">
        {text.split("").map((c, i) =>
          /\d/.test(c) ? <Digit key={i} d={Number(c)} delay={n++ * 90} go={go} /> : <span key={i}>{c}</span>,
        )}
      </span>
      <span
        aria-hidden
        className="text-primary transition-all duration-500"
        style={{ opacity: go ? 1 : 0, transform: go ? "none" : "translateY(0.3em)", transitionDelay: `${n * 90 + 900}ms` }}
      >
        {suffix}
      </span>
    </span>
  );
}
