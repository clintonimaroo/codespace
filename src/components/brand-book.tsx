// Clinton Imaro was here on 29th November 2026.
"use client";

import Image, { StaticImageData } from "next/image";
import React, { useEffect, useState } from "react";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import { Download, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo as MarkSvg } from "@/components/brand";

import Wordmark from "@/assets/images/wordmark.png";
import WordmarkWhite from "@/assets/images/wordmark-white.png";
import WordmarkBlack from "@/assets/images/wordmark-black.png";
import Wordtext from "@/assets/images/wordtext.png";
import Mark from "@/assets/images/logo.png";
import MarkWhite from "@/assets/images/logo-white.png";
import MarkBlack from "@/assets/images/logo-black.png";

const art = { Wordmark, WordmarkWhite, WordmarkBlack, Wordtext, Mark, MarkWhite, MarkBlack };

const kit = [
  { img: Wordmark, name: "logo/code-space-logo.png", label: "Logo", tone: "Indigo", bg: "#F7F7F7" },
  { img: WordmarkWhite, name: "logo/code-space-logo-white.png", label: "Logo", tone: "White", bg: "#5B5AD1" },
  { img: WordmarkBlack, name: "logo/code-space-logo-black.png", label: "Logo", tone: "Black", bg: "#FFFFFF" },
  { img: Mark, name: "mark/code-space-mark.png", label: "Mark", tone: "Indigo", bg: "#F7F7F7" },
  { img: MarkWhite, name: "mark/code-space-mark-white.png", label: "Mark", tone: "White", bg: "#0C0C21" },
  { img: MarkBlack, name: "mark/code-space-mark-black.png", label: "Mark", tone: "Black", bg: "#FFFFFF" },
];

const downloadKit = async () => {
  const zip = new JSZip();
  for (const f of kit) {
    const res = await fetch(f.img.src);
    zip.file(f.name, await res.blob());
  }
  saveAs(await zip.generateAsync({ type: "blob" }), "code-space-brand-kit.zip");
};

const downloadOne = async (img: StaticImageData, name: string) => {
  const res = await fetch(img.src);
  saveAs(await res.blob(), name.split("/").pop() || name);
};

const Lockup = ({ white, black, className }: { white?: boolean; black?: boolean; className?: string }) => (
  <Image src={white ? WordmarkWhite : black ? WordmarkBlack : Wordmark} alt="Code Space logo" className={cn("h-[1.6em] w-auto text-[20px]", className)} />
);

const KitButton = ({ className, light }: { className?: string; light?: boolean }) => (
  <button
    onClick={downloadKit}
    className={cn(
      "inline-flex h-12 items-center gap-2 rounded-none px-5 text-[13px] font-medium uppercase tracking-[0.3px]",
      light ? "bg-white text-[#0C0C21]" : "bg-[#5B5AD1] text-white",
      className
    )}
  >
    <Download size={16} />
    Download brand kit
  </button>
);

const colours = [
  { name: "Indigo", hex: "#5B5AD1", rgb: "91, 90, 209", ink: "#FFFFFF", role: "Primary. Logo, buttons, links" },
  { name: "Ink", hex: "#0C0C21", rgb: "12, 12, 33", ink: "#FFFFFF", role: "Text and dark surfaces" },
  { name: "Green", hex: "#55B76F", rgb: "85, 183, 111", ink: "#0C0C21", role: "Accents and success states" },
  { name: "Cloud", hex: "#F7F7F7", rgb: "247, 247, 247", ink: "#0C0C21", role: "Backgrounds and panels" },
];

const intro =
  "The Code Space identity in one place: our logo, colours, type and voice, and how to use them so everything we make looks like it came from the same place.";

const logoRules = [
  "Use the full logo on websites, decks, flyers and anything with room for both parts.",
  "The mark alone is for avatars, favicons, stickers and app icons.",
  "Always use the supplied files. Never retype the wordmark or redraw the mark.",
];

const spaceRules = [
  "Keep a clear zone around the logo equal to half the height of the mark.",
  "Nothing goes inside it: no text, edges or other logos.",
  "Minimum size: 96px wide for the full logo on screen, 24px for the mark.",
];

const coRules = [
  "Both logos sit at the same visual height with 1.5x clear space between them.",
  "Code Space sits on the left when we host. The partner sits on the left when they do.",
  "No merged shapes and no divider lines. Use the colourway that suits the background.",
];

const type = [
  { role: "Primary", name: "Graphik", weights: "Light, Regular, Medium, Semibold, Bold", use: "Headlines, body copy, UI, captions and forms.", className: "font-sans" },
  { role: "Display", name: "Duplicate Sans", weights: "Light, Regular, Medium, Bold, Heavy", use: "Big moments: section titles, numbers and event names.", className: "font-duplicateSans" },
];

const voice = [
  { t: "Inclusive", d: "Write for a builder anywhere in Africa who is just getting started. No gatekeeping." },
  { t: "Plain", d: "Skip the jargon. If a 17 year old wouldn't get it on first read, rewrite it." },
  { t: "Motivating", d: "Every message should make someone want to build, apply or show up." },
];

const swap = { from: "Sign up for our program.", to: "Join a community where you can learn, grow and shape the future of tech." };

const usage = [
  { t: "General", d: "Don't use our name, logo or screenshots in a way that suggests we sponsor, endorse or partner with you unless we do. Your own brand should always be more prominent than ours." },
  { t: "Advertising and merchandise", d: "Talk to us before putting our logo on websites, products, packaging or anything commercial." },
  { t: "Education", d: "You're welcome to use our brand in teaching and articles, as long as it doesn't imply we're behind the work. No logos on book covers." },
  { t: "Names and domains", d: "Don't use \"Code Space\" in your company, product or domain name, or combine our logo with yours. Our only official site is codespaces.org." },
];

const misuse: { label: string; node: React.ReactNode }[] = [
  { label: "Don't write our name as one word", node: <span className="text-2xl font-semibold tracking-tight text-[#5B5AD1]">CodeSpace</span> },
  {
    label: "Don't change the lockup",
    node: (
      <div className="flex flex-col items-center gap-1.5">
        <Image src={Mark} alt="" className="w-7 h-auto" />
        <Image src={Wordtext} alt="" className="w-24 h-auto" />
      </div>
    ),
  },
  {
    label: "Don't flip or reshape the mark",
    node: (
      <>
        <Image src={Mark} alt="" className="w-10 h-auto -scale-x-100" />
        <Image src={Mark} alt="" className="w-10 h-auto scale-x-[0.6]" />
      </>
    ),
  },
  { label: "Don't add shadows or effects", node: <Image src={Mark} alt="" className="w-11 h-auto [filter:drop-shadow(3px_4px_2px_rgba(0,0,0,0.4))]" /> },
  { label: "Don't use colours outside our palette", node: <Image src={Mark} alt="" className="w-11 h-auto [filter:hue-rotate(150deg)_saturate(1.8)]" /> },
  {
    label: "Don't outline the logo",
    node: (
      <div className="w-11 h-11 [&_path]:fill-transparent [&_path]:stroke-[#5B5AD1] [&_path]:[stroke-width:1]">
        <MarkSvg width="100%" height="100%" viewBox="0 0 70 70" />
      </div>
    ),
  },
  { label: "Don't rotate the logo", node: <Lockup className="text-[14px] -rotate-[10deg]" /> },
  { label: "Don't stretch or squash it", node: <Lockup className="text-[14px] scale-x-[1.35] scale-y-75" /> },
];

const NoMark = ({ dark }: { dark?: boolean }) => (
  <span className={cn("inline-flex size-6 items-center justify-center rounded-full text-white", dark ? "bg-[#E5484D]" : "bg-[#E5484D]")}>
    <X size={13} strokeWidth={3} />
  </span>
);

const Guides = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("relative h-full min-h-[220px] grid grid-cols-[52px_1fr_52px] grid-rows-[52px_1fr_52px]", className)}>
    {["1 / 1", "1 / 3", "3 / 1", "3 / 3"].map((a) => (
      <div key={a} className="bg-[#5B5AD1]/[0.08]" style={{ gridArea: a }} />
    ))}
    <div className="pointer-events-none absolute inset-x-0 top-[52px] bottom-[52px] border-y border-dashed border-[#5B5AD1]/25" />
    <div className="pointer-events-none absolute inset-y-0 left-[52px] right-[52px] border-x border-dashed border-[#5B5AD1]/25" />
    <div className="col-start-2 row-start-2 flex items-center justify-center">{children}</div>
  </div>
);

const Grab = ({ img, name, label = "Download logo", dark, className, style, children }: { img: StaticImageData; name: string; label?: string; dark?: boolean; className?: string; style?: React.CSSProperties; children: React.ReactNode }) => (
  <div className={cn("group relative", className)} style={style}>
    {children}
    <button
      onClick={() => downloadOne(img, name)}
      className={cn(
        "absolute right-5 bottom-4 inline-flex items-center gap-2 text-[14px] font-medium opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100",
        dark ? "text-white" : "text-[#5B5AD1]"
      )}
    >
      {label} <Download size={16} />
    </button>
  </div>
);

const PartnerMark = ({ className }: { className?: string }) => <Image src="/images/brands/paystack.png" alt="Paystack" width={180} height={40} className={cn("h-7 sm:h-9 w-auto max-w-none shrink-0", className)} />;

const Times = () => <span className="text-[22px] font-light leading-none text-[#0B0B26]/50">×</span>;

const cell = "border border-dashed border-[#5B5AD1]/25 -ml-px -mt-px";
const tag = "absolute left-2 top-1.5 text-[12px] font-medium text-[#5B5AD1]/70";

const CoBrandGuide = () => {
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const u = narrow ? 18 : 44;
  const logo = "h-4 sm:h-9 w-auto max-w-none shrink-0";
  const columns = `${u}px auto ${u * 1.5}px auto ${u}px`;
  const rows = `${u}px ${u * 1.4}px ${u}px`;
  const shaded = ["1 / 1", "1 / 3", "1 / 5", "3 / 1", "3 / 3", "3 / 5"];
  return (
    <div className="grid gap-4">
      <div className="overflow-x-auto bg-[#F7F7F7] px-4 py-10 sm:px-6 sm:py-12">
        <div className="mx-auto w-fit border border-dashed border-[#5B5AD1]/25 flex items-center" style={{ padding: u, gap: u * 0.75 }}>
          <Lockup className={logo} />
          <Times />
          <PartnerMark className={logo} />
        </div>
      </div>
      <div className="overflow-x-auto bg-[#F7F7F7] px-4 py-10 sm:px-6 sm:py-12">
        <div className="relative mx-auto w-fit grid pl-px pt-px" style={{ gridTemplateColumns: columns, gridTemplateRows: rows }}>
          {Array.from({ length: 15 }).map((_, index) => {
            const row = Math.floor(index / 5) + 1;
            const col = (index % 5) + 1;
            const area = `${row} / ${col}`;
            return (
              <div key={area} className={cn(cell, "relative", shaded.includes(area) && "bg-[#5B5AD1]/[0.08]")} style={{ gridArea: area }}>
                {area === "1 / 1" && !narrow && <span className={tag}>x</span>}
                {area === "1 / 3" && !narrow && <span className={tag}>1.5x</span>}
                {area === "2 / 2" && <div className="flex h-full items-center px-1"><Lockup className={logo} /></div>}
                {area === "2 / 3" && <div className="flex h-full items-center justify-center"><Times /></div>}
                {area === "2 / 4" && <div className="flex h-full items-center px-1"><PartnerMark className={logo} /></div>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};


const Head = ({ title, text, light }: { title: string; text: string; light?: boolean }) => (
  <div className="grid gap-4 md:grid-cols-[1fr_1.2fr] md:items-end">
    <h2 className={`text-3xl md:text-5xl font-medium tracking-tight ${light ? "text-white" : "text-[#0C0C21]"}`}>{title}</h2>
    <p className={`text-[16px] leading-relaxed ${light ? "text-white/70" : "text-[#0C0C21]/60"}`}>{text}</p>
  </div>
);

const Wrap = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`w-full max-w-[1400px] mx-auto px-7 sm:px-14 lg:px-16 ${className}`}>{children}</div>
);

const Rules = ({ items, light }: { items: string[]; light?: boolean }) => (
  <div className={`grid gap-6 sm:grid-cols-3 pt-8 text-[14px] leading-relaxed ${light ? "text-white/65" : "text-[#0C0C21]/60"}`}>
    {items.map((t) => (
      <p key={t}>{t}</p>
    ))}
  </div>
);

const ways = [
  { name: "White on Indigo", bg: "#5B5AD1", logo: "white", img: art.WordmarkWhite, file: "code-space-logo-white.png" },
  { name: "Indigo on Cloud", bg: "#F7F7F7", logo: "indigo", img: art.Wordmark, file: "code-space-logo.png" },
  { name: "White on Ink", bg: "#0C0C21", logo: "white", img: art.WordmarkWhite, file: "code-space-logo-white.png" },
  { name: "Black on Cloud", bg: "#F7F7F7", logo: "black", img: art.WordmarkBlack, file: "code-space-logo-black.png" },
] as const;

const HeroBand = () => {
  const [i, setI] = useState(0);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((n) => (n + 1) % ways.length), 3200);
    return () => clearTimeout(t);
  }, [i, tick]);
  const dark = ways[i].bg !== "#F7F7F7";
  return (
    <Grab img={ways[i].img} name={ways[i].file} dark={dark} className="transition-colors duration-700" style={{ background: ways[i].bg }}>
      <div className="relative h-[260px] sm:h-[380px] md:h-[440px]">
        {ways.map((w, n) => (
          <div key={w.name} className={cn("absolute inset-0 flex items-center justify-center transition-opacity duration-700", n === i ? "opacity-100" : "opacity-0")}>
            <Lockup white={w.logo === "white"} black={w.logo === "black"} className="text-[28px] sm:text-[48px] lg:text-[64px]" />
          </div>
        ))}
        <div className="absolute left-5 bottom-4 flex items-center gap-4">
          <div className="flex gap-1.5">
            {ways.map((w, n) => (
              <button
                key={w.name}
                aria-label={w.name}
                onClick={() => {
                  setI(n);
                  setTick((t) => t + 1);
                }}
                className={cn("h-1.5 rounded-full transition-all duration-500", n === i ? "w-5" : "w-1.5", dark ? (n === i ? "bg-white" : "bg-white/35") : n === i ? "bg-[#0C0C21]" : "bg-[#0C0C21]/20")}
              />
            ))}
          </div>
          <span className={cn("text-[13px] font-medium transition-colors duration-700", dark ? "text-white/70" : "text-[#0C0C21]/50")}>{ways[i].name}</span>
        </div>
      </div>
    </Grab>
  );
};

const BrandBook = () => (
  <div className="bg-white text-[#0C0C21]">
    <Wrap className="pt-10 pb-16 md:pt-36">
      <p className="text-[13px] font-medium uppercase tracking-[0.3px] text-[#5B5AD1]">Brand guidelines</p>
      <div className="mt-4 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <h1 className="text-[36px] sm:text-5xl md:text-7xl font-medium tracking-tight leading-[1.05]">The Code Space brand</h1>
        <div>
          <p className="text-base sm:text-lg text-[#0C0C21]/60 leading-relaxed">{intro}</p>
          <KitButton className="mt-6" />
        </div>
      </div>
    </Wrap>

    <HeroBand />

    <Wrap className="py-24 space-y-10">
      <Head title="Logo" text="Our mark and wordmark together. Use the full logo wherever there is room, and the mark on its own for small spaces." />
      <div className="grid gap-4 md:grid-cols-3">
        <Grab img={art.Wordmark} name="code-space-logo.png" className="md:col-span-2 aspect-[16/9] bg-[#F7F7F7] flex items-center justify-center"><Lockup className="text-[24px] sm:text-[34px]" /></Grab>
        <Grab img={art.MarkWhite} name="code-space-mark-white.png" label="Download mark" dark className="aspect-[16/9] md:aspect-auto bg-[#0C0C21] flex items-center justify-center"><Image src={art.MarkWhite} alt="" className="w-20 h-auto" /></Grab>
      </div>
      <Rules items={logoRules} />
    </Wrap>

    <section className="bg-[#F7F7F7]">
      <Wrap className="py-24 space-y-10">
        <Head title="Clear space" text="Give it room. The clear zone is half the height of the mark, on every side." />
        <div className="grid gap-4 md:grid-cols-2">
          <div className="bg-white"><Guides><Lockup className="text-[20px]" /></Guides></div>
          <div className="bg-white"><Guides><Image src={art.Mark} alt="" className="w-16 h-auto" /></Guides></div>
        </div>
        <Rules items={spaceRules} />
      </Wrap>
    </section>

    <Wrap className="py-24 space-y-10">
      <Head title="Co-branding" text="When we partner with someone, both logos share the stage at the same height." />
      <CoBrandGuide />
      <Rules items={coRules} />
    </Wrap>

    <section>
      {colours.map((c) => (
        <div key={c.name} style={{ background: c.hex, color: c.ink }}>
          <Wrap className="py-10 md:py-14 grid gap-2 sm:grid-cols-4 sm:items-end">
            <p className="text-3xl md:text-5xl font-medium tracking-tight">{c.name}</p>
            <p className="text-[14px] opacity-75">HEX {c.hex}</p>
            <p className="text-[14px] opacity-75">RGB {c.rgb}</p>
            <p className="text-[14px] opacity-75">{c.role}</p>
          </Wrap>
        </div>
      ))}
    </section>

    <Wrap className="py-24 space-y-14">
      <Head title="Typography" text="Graphik does most of the work. Duplicate Sans adds character to the big moments." />
      {type.map((t) => (
        <div key={t.name} className="grid gap-6 md:grid-cols-[1fr_2fr] border-t border-[#0C0C21]/10 pt-10">
          <div>
            <p className="text-[13px] text-[#0C0C21]/45">{t.role}</p>
            <p className={`mt-2 text-2xl ${t.className}`}>{t.name}</p>
            <p className="mt-2 text-[14px] text-[#0C0C21]/55">{t.use}</p>
            <p className="mt-1 text-[13px] text-[#0C0C21]/40">{t.weights}</p>
          </div>
          <p className={`text-5xl md:text-7xl leading-[1.05] tracking-tight ${t.className}`}>Build what&apos;s next, together.</p>
        </div>
      ))}
    </Wrap>

    <section className="bg-[#0C0C21]">
      <Wrap className="py-24 space-y-12">
        <Head light title="Voice" text="We sound like a friend who's a few steps ahead: warm, plain and encouraging." />
        <div className="grid gap-10 md:grid-cols-3">
          {voice.map((v) => (
            <div key={v.t}>
              <p className="text-xl text-white font-medium">{v.t}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-white/60">{v.d}</p>
            </div>
          ))}
        </div>
        <div className="grid gap-6 sm:grid-cols-2 border-t border-white/10 pt-10">
          <p className="text-lg sm:text-xl text-white/35 line-through">{swap.from}</p>
          <p className="text-lg sm:text-xl text-white">{swap.to}</p>
        </div>
      </Wrap>
    </section>

    <Wrap className="py-24 space-y-10">
      <Head title="Please don't" text="The logo only works if it looks the same everywhere." />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {misuse.map((m) => (
          <div key={m.label} className="relative bg-[#F7F7F7] px-5 pt-10 pb-5">
            <span className="absolute right-4 top-4"><NoMark /></span>
            <div className="flex h-16 items-center justify-center gap-5">{m.node}</div>
            <p className="mt-5 text-[13px] text-[#0C0C21]/55">{m.label}</p>
          </div>
        ))}
      </div>
    </Wrap>

    <Wrap className="pb-24 space-y-10">
      <Head title="Using our brand" text="Our name and logo belong to the community. Here's how to use them fairly." />
      <div className="grid gap-x-14 md:grid-cols-2">
        {usage.map((u) => (
          <div key={u.t} className="border-t border-[#0C0C21]/10 py-7">
            <p className="text-lg font-medium">{u.t}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-[#0C0C21]/60">{u.d}</p>
          </div>
        ))}
      </div>
    </Wrap>

  </div>
);

export default BrandBook;
