// Created by Clinton Imaro on 28th November 2026.
import NoteIcon, { NoteKind } from "@/components/note-icon";
import Image from "next/image";
import Link from "next/link";
import { Caveat, JetBrains_Mono } from "next/font/google";
import Container from "@/components/container";
import { BlogDoc } from "@/types";
import { formatDate } from "@/lib/utils";

export const hand = Caveat({ subsets: ["latin"], weight: ["400", "600"] });
export const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"] });

export const categories = [
  { key: "community", label: "Community" },
  { key: "events", label: "Events" },
  { key: "people", label: "People" },
  { key: "tech", label: "Tech and processes" },
] as const;

export const catLabel = (c: BlogDoc["category"]) => categories.find((x) => x.key === c)?.label || "Community";

const frames = ["#ECEBFB", "#E4F7EC", "#FFF1C7", "#FDE4EE", "#E1F0FD", "#F3EFE7"];
export const frameColor = (id: string) => frames[[...id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % frames.length];

export const authors = (b: BlogDoc) => {
  const names = [b.author?.name, ...(b.collaborators || []).map((c) => c.name)].filter(Boolean) as string[];
  if (names.length < 2) return names[0] || "Code Space";
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
};

export const date = (b: BlogDoc) => formatDate(b.createdAt);

export const Pic = ({ src, alt, className = "", sizes = "800px", priority }: { src?: string; alt: string; className?: string; sizes?: string; priority?: boolean }) => (
  <div className={`relative overflow-hidden bg-[#F1F1F6] ${className}`}>
    {src && <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />}
  </div>
);

export const Avatar = ({ b, size = 28 }: { b: BlogDoc; size?: number }) =>
  b.author?.profilePicture?.url ? (
    <Image src={b.author.profilePicture.url} alt={b.author.name} width={size} height={size} className="shrink-0 rounded-full object-cover" style={{ width: size, height: size }} />
  ) : (
    <span className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#ECEBFB] text-[11px] font-semibold text-[#4A49BC]" style={{ width: size, height: size }}>
      {(b.author?.name || "CS").split(" ").map((w) => w[0]).join("").slice(0, 2)}
    </span>
  );

export const Tags = ({ b }: { b: BlogDoc }) => (
  <div className={`flex flex-wrap gap-1.5 ${mono.className}`}>
    {[catLabel(b.category), ...(b.tags || [])].slice(0, 3).map((t) => (
      <span key={t} className="rounded-full bg-[#F1F1F6] px-2.5 py-1 text-[10.5px] uppercase tracking-[0.04em] text-[#3B3F4C]">{t}</span>
    ))}
  </div>
);

export const Card = ({ b }: { b: BlogDoc }) => (
  <Link href={`/blog/${b.id}`} className="group block">
    <Pic src={b.featuredImage?.url} alt={b.featuredImage?.alt || b.title} className="aspect-[16/9] rounded-[4px]" sizes="420px" />
    <h3 className="mt-4 text-[22px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0C0C21] group-hover:text-[#5B5AD1]">{b.title}</h3>
    <p className="mt-2 text-[13px] text-[#6B7385]">{date(b)}</p>
    <p className="mt-3 text-[13px] font-medium text-[#0C0C21]">By {authors(b)}</p>
    {b.excerpt && <p className="mt-3 text-[14px] leading-relaxed text-[#5B6478] line-clamp-3">{b.excerpt}</p>}
    <div className="mt-4"><Tags b={b} /></div>
  </Link>
);

const mix = (hex: string, to: string, t: number) => {
  const a = hex.match(/\w\w/g)!.map((h) => parseInt(h, 16));
  const b = to.match(/\w\w/g)!.map((h) => parseInt(h, 16));
  return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, "0")).join("");
};

const icons: Record<BlogDoc["category"], NoteKind> = { community: "people", events: "megaphone", people: "rocket", tech: "shapes" };

const stop = new Set("the and for with from that this have were was our you your are all into over more than just about their there they them what when will been even here also very one its it's has had not but out who how can".split(" "));

const keywords = (b: BlogDoc) => {
  const seen = new Set<string>();
  return `${b.title} ${b.excerpt || ""} ${(b.tags || []).join(" ")}`
    .split(/[^A-Za-z0-9']+/)
    .filter((w) => w.length > 3 && !stop.has(w.toLowerCase()) && !/^\d+$/.test(w))
    .filter((w) => !seen.has(w.toLowerCase()) && seen.add(w.toLowerCase()))
    .slice(0, 14);
};

export const Canvas = ({ seed, words, children, className = "" }: { seed: string; words: string[]; children: React.ReactNode; className?: string }) => {
  const c = frameColor(seed);
  return (
    <div className={`relative overflow-hidden rounded-[4px] ${className}`} style={{ background: c }}>
      <div className={`pointer-events-none absolute inset-0 hidden md:block ${hand.className}`} aria-hidden>
        {words.map((w, i) => (
          <span key={w} className="absolute whitespace-nowrap" style={{ left: `${i % 2 ? 80 + ((i * 7) % 12) : 2 + ((i * 7) % 12)}%`, top: `${4 + ((Math.floor(i / 2) * 97) % 86)}%`, fontSize: 22 + ((i * 7) % 12), transform: `rotate(${((i * 11) % 24) - 12}deg)`, color: mix(c, "#000000", 0.2) }}>{w}</span>
        ))}
      </div>
      {children}
    </div>
  );
};

export const Frame = ({ b, children, className = "" }: { b: BlogDoc; children: React.ReactNode; className?: string }) => (
  <Canvas seed={b.id} words={keywords(b)} className={className}>{children}</Canvas>
);

export const CanvasNote = ({ seed, kind, size = 120 }: { seed: string; kind: NoteKind; size?: number }) => {
  const c = frameColor(seed);
  return <NoteIcon kind={kind} index={1} size={size} paper={mix(c, "#000000", 0.08)} grid={mix(c, "#000000", 0.16)} ink="#1E1B4B" />;
};

export const FrameNote = ({ b, size = 120 }: { b: BlogDoc; size?: number }) => {
  const c = frameColor(b.id);
  return <NoteIcon kind={icons[b.category] || "people"} index={1} size={size} paper={mix(c, "#000000", 0.08)} grid={mix(c, "#000000", 0.16)} ink="#1E1B4B" />;
};

export const scatter = (list: string[]): [string, number, number, number, number][] => list.map((w, i) => [w, ...names[i % names.length].slice(1)] as [string, number, number, number, number]);

const names: [string, number, number, number, number][] = [
  ["Tunde", 46, 14, -8, 30], ["Amara", 58, 62, 6, 34], ["Zainab", 70, 22, -4, 40], ["Kwame", 84, 70, 8, 30], ["Chidi", 92, 16, -10, 28],
  ["Fatima", 62, 36, 4, 26], ["Femi", 77, 46, -6, 32], ["Ngozi", 52, 80, 5, 28], ["Seyi", 88, 40, 10, 26], ["Kofi", 66, 84, -7, 30],
  ["Ada", 96, 66, -5, 36], ["Halima", 80, 10, 3, 26], ["Ibrahim", 47, 46, -3, 24], ["Dayo", 72, 64, 9, 28], ["Esther", 90, 86, -4, 26], ["Yemi", 56, 8, 7, 24],
];

export const Hero = ({ label = "Blog", title = "Stories, ideas, and experiences from the people who make our community.", words = names }: { label?: string; title?: string; words?: [string, number, number, number, number][] } = {}) => (
  <section className="relative overflow-hidden border-b border-[#EEEEF3] bg-white">
    <div className={`pointer-events-none absolute inset-0 hidden md:block ${hand.className}`} aria-hidden>
      {words.map(([n, x, y, r, f], i) => (
        <span key={n} className="absolute whitespace-nowrap text-[#5B5AD1]" style={{ left: `${x}%`, top: `${y}%`, fontSize: f, transform: `rotate(${r}deg)`, opacity: i % 3 === 0 ? 0.5 : 0.3 }}>{n}</span>
      ))}
    </div>
    <Container className="relative py-16 md:py-20">
      <p className="text-[14px] font-medium text-[#5B5AD1]">{label}</p>
      <h1 className="mt-3 max-w-[500px] text-[32px] font-medium leading-[1.2] tracking-[-0.02em] text-[#0C0C21] md:text-[38px]">{title}</h1>
    </Container>
  </section>
);

const XLogo = "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z";
const InLogo = "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";

export const ShareLinks = ({ x, linkedin }: { x: string; linkedin: string }) => (
  <>
    {[[x, XLogo, "Share on X"], [linkedin, InLogo, "Share on LinkedIn"]].map(([href, d, label]) => (
      <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="inline-flex size-8 items-center justify-center rounded-full bg-[#F1F1F6] text-[#0C0C21] hover:bg-[#ECEBFB]">
        <svg viewBox="0 0 24 24" className="size-[13px]" fill="currentColor"><path d={d} /></svg>
      </a>
    ))}
  </>
);
