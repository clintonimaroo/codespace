// Clinton Imaro was here on 28th November 2026.
import React from "react";

const INK = "#1E1B4B";

export type NoteKind = "people" | "rocket" | "megaphone" | "shapes" | "newspaper";

const art: Record<NoteKind, { lines: string[]; hatch: string[] }> = {
  people: {
    lines: [
      "M16 22c0-5 3.500-8.500 8-8.500s8.500 3.500 8.500 8.500-3.500 8.500-8.500 8.500S16 27 16 22z",
      "M9 51c0-9 6-15.500 15-15.500s15 6.500 15 15.500z",
      "M40 20c0-4 3-7 6.500-7s6.500 3 6.500 7-3 7-6.500 7S40 24 40 20z",
      "M43 36c7-1 12 4 12 13",
    ],
    hatch: ["M15 48l7-7M20 50l10-10M28 50l8-8"],
  },
  rocket: {
    lines: [
      "M45 8c7 1 11.500 5.500 11 12-4 12-14 22.500-26 26L18 34C21 23 33 10 45 8z",
      "M43 18a5 5 0 1 0 .01 0",
      "M26 42l-9 .5-4 8 9-3M22 38l-.5 9",
      "M17 48l-9 9M22 54l-6 6M12 44l-5 5",
    ],
    hatch: ["M30 40l12-13M25 36l9-10"],
  },
  megaphone: {
    lines: [
      "M10 27l24-9v27l-24-9z",
      "M34 18c3 0 4.500 6 4.500 13.500S37 45 34 45",
      "M10 27c-3.500 2-3.500 7.500 0 9.500",
      "M17 40l3 11h7l-3-9",
      "M42 21l9-5-3 6 9-4",
      "M43 32l11 1-5 4 10 0",
      "M42 44l9 5-3 2 8 4",
    ],
    hatch: ["M34 20l2 24M31 20l2 24"],
  },
  newspaper: {
    lines: [
      "M8 12h40v38c0 3-2 5-5 5H12c-3 0-4-2-4-4z",
      "M48 20h6v30c0 3-2 5-5 5",
      "M14 19h28",
      "M14 26h12v11H14z",
      "M30 27h12M30 32h12M30 37h10M14 43h28M14 48h22",
    ],
    hatch: ["M15 35l9-8M18 37l7-6"],
  },
  shapes: {
    lines: [
      "M22 8l14 25H8z",
      "M33 30h22l1 23H34z",
      "M20 38a12 12 0 1 0 .01 0",
      "M50 8v10M45 13h10",
    ],
    hatch: ["M12 46l8-8M14 52l13-13M24 54l7-7"],
  },
};

const Sketch = ({ k, ink = INK }: { k: NoteKind; ink?: string }) => {
  const a = art[k];
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <g stroke={ink} strokeWidth="2.2">{a.lines.map((d, i) => <path key={i} d={d} />)}</g>
      <g stroke={ink} strokeWidth="1.3" opacity="0.8">{a.hatch.map((d, i) => <path key={i} d={d} />)}</g>
    </g>
  );
};

const NoteIcon = ({ kind, index, size = 58, paper = "#C9C8F5", grid = "#A9A8EE", ink, tape }: { kind: NoteKind; index: number; size?: number; paper?: string; grid?: string; ink?: string; tape?: string }) => {
  const id = `note-${kind}-${paper.slice(1)}`;
  const shape = "M6 9H74V62Q62 61 58 74H6Z";
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" style={{ transform: `rotate(${index % 2 ? 4 : -4}deg)`, overflow: "visible" }} aria-hidden>
      <defs>
        <pattern id={id} width="8" height="8" patternUnits="userSpaceOnUse">
          <path d="M8 0H0V8" fill="none" stroke={grid} strokeWidth="0.7" />
        </pattern>
      </defs>
      <path d={shape} fill={paper} />
      <path d={shape} fill={`url(#${id})`} />
      <g transform="translate(14 17) scale(0.78)"><Sketch k={kind} ink={ink} /></g>
      <rect x="-4" y="1" width="26" height="9" fill={tape || paper} opacity="0.9" transform="rotate(-38 9 5)" />
      <rect x="58" y="1" width="26" height="9" fill={tape || paper} opacity="0.9" transform="rotate(38 71 5)" />
    </svg>
  );
};

export default NoteIcon;
