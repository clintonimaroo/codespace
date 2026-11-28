// Clinton Imaro was here on 28th November 2026.
import React from "react";

const INK = "#1E1B4B";

export type NoteKind = "people" | "rocket" | "megaphone" | "shapes" | "newspaper" | "mic" | "camera" | "pen" | "quote" | "tv" | "notebook" | "spotlight" | "envelope";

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
      "M8 12c13-1 27-1 40 0 1 13 1 26 0 38 0 3-2 5-5 5-11 1-21 1-31 0-3 0-4-2-4-5-1-12-1-25 0-38z",
      "M48 20c2 0 4 0 6 1 0 9 0 19-1 29 0 3-2 5-5 5",
      "M14 19c9-1 19-1 28 0",
      "M14 26c4-1 8-1 12 0 1 4 1 7 0 11-4 1-8 1-12 0-1-4-1-7 0-11z",
      "M30 27c4 0 8 0 12 0M30 32c4 0 8 0 12 0M30 37c3 0 7 0 10 0M14 43c9 0 19 0 28 0M14 48c7 0 15 0 22 0",
    ],
    hatch: ["M15 35l9-8M18 37l7-6"],
  },
  mic: {
    lines: [
      "M25 9c1-4 4-6 7-6s7 2 8 6c1 6 1 13 0 19-1 4-4 6-8 6s-7-2-8-6c-1-6-1-13 1-19z",
      "M16 21c0 9 6 16 16 16 9 0 16-7 16-16",
      "M32 37c0 4 1 7 0 11",
      "M21 50c7-1 15-1 22 1",
      "M51 9l4-3M53 16h5M9 9L5 6M7 16H2",
    ],
    hatch: ["M27 11c4 1 8 1 12 0M26 16c4 1 9 1 14 0M26 21c5 1 9 1 14 0"],
  },
  camera: {
    lines: [
      "M7 21c4-1 8-1 12 0l4-7c5-1 11-1 16 0l3 7c5 0 9 0 12 1 2 1 3 3 3 5v22c0 2-1 4-4 4-15 1-31 1-46 0-2 0-4-2-4-5V26c0-3 2-5 4-5z",
      "M31 27c6 0 10 4 10 10s-4 10-10 10-10-4-10-10 4-10 10-10z",
      "M31 32c3 0 5 2 5 5",
      "M46 27c2 0 3 0 4 1",
      "M9 9l3 4M16 5l1 5",
    ],
    hatch: ["M23 41l7-8M25 45l9-10"],
  },
  pen: {
    lines: [
      "M15 45c1-4 2-8 4-11l23-24c2-2 5-2 7 0s2 5 0 7L26 41c-3 2-7 3-11 4z",
      "M19 34c3 1 5 3 7 7",
      "M38 13c3 1 5 3 7 7",
      "M5 55c6-3 10 0 15-2s9-4 14-1 10 1 16-2",
    ],
    hatch: ["M22 38l18-19M25 40l16-17"],
  },
  quote: {
    lines: [
      "M9 11c14-1 29-1 43 0 3 0 5 2 5 5v20c0 3-2 5-5 5-8 1-16 1-24 1l-10 10c0-3 1-7 0-10H9c-3 0-5-2-5-5V16c0-3 2-5 5-5z",
      "M17 22c-3 2-4 5-3 9 2 0 4 0 5-1 0-2 0-4-2-4M28 22c-3 2-4 5-3 9 2 0 4 0 5-1 0-2 0-4-2-4",
    ],
    hatch: ["M37 23c4 0 8 0 12 0M37 29c3 0 6 0 10 0M37 35c2 0 5 0 7 0"],
  },
  tv: {
    lines: [
      "M8 17c14-1 30-1 44 0 3 0 4 2 4 4v24c0 3-1 5-4 5-15 1-29 1-44 0-3 0-4-2-4-5V21c0-2 1-4 4-4z",
      "M21 5c3 4 6 8 9 12 3-4 6-8 10-12",
      "M30 50c0 2 0 4 1 6M19 57c8-1 15-1 22 0",
      "M48 24c1 0 2 1 2 2",
    ],
    hatch: ["M11 40c4-4 8-8 12-12M14 45c6-6 12-12 18-18"],
  },
  notebook: {
    lines: [
      "M16 7c10-1 20-1 30 0 3 0 4 2 4 4v39c0 3-1 4-4 4-10 1-20 1-30 0z",
      "M11 13c3-2 6-2 9 0M11 21c3-2 6-2 9 0M11 29c3-2 6-2 9 0M11 37c3-2 6-2 9 0M11 45c3-2 6-2 9 0",
      "M26 17c6 0 12 0 18 0M26 25c6 0 12 0 18 0M26 33c4 0 8 0 12 0",
    ],
    hatch: ["M27 44l6-6M31 46l8-8"],
  },
  spotlight: {
    lines: [
      "M8 19c5-4 11-7 16-10 3 3 5 7 7 11-5 3-11 6-16 9-2-3-5-6-7-10z",
      "M29 21c8 9 15 19 23 31M20 29c3 8 5 17 7 25",
      "M45 26c1 2 1 4 3 5 2 0 4 1 5 1-2 1-3 3-4 4 0 2 1 4 1 5-2-1-4-2-5-3-2 1-3 2-5 3 0-2 1-4 1-5-1-1-3-3-4-4 2 0 4-1 5-1 1-2 2-3 3-5z",
      "M14 29c-1 4-1 9 0 13",
    ],
    hatch: ["M12 21l6 8M16 18l6 9"],
  },
  envelope: {
    lines: [
      "M7 16c15-1 31-1 46 0 1 10 1 21 0 32-15 1-31 1-46 0-1-11-1-22 0-32z",
      "M7 17c8 6 15 12 23 17 8-5 15-11 23-17",
      "M8 47c6-5 12-10 17-15M52 47c-6-5-11-10-17-15",
      "M42 40c1-2 4-2 4 0 0-2 3-2 4 0 0 2-4 4-4 5-1-1-4-3-4-5z",
    ],
    hatch: ["M12 44l6-6M15 46l7-6"],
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
