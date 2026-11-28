// Clinton Imaro was here on 28th November 2026.
"use client";

import Image, { StaticImageData } from "next/image";
import React, { useEffect, useState } from "react";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import { Download, Plus, Minus, X } from "lucide-react";
import { cn } from "@/lib/utils";
import SpaceBadge from "@/components/space-badge";
import { Logo as MarkSvg } from "@/components/brand";

import Wordmark from "@/assets/images/wordmark.png";
import WordmarkWhite from "@/assets/images/wordmark-white.png";
import WordmarkBlack from "@/assets/images/wordmark-black.png";
import Wordtext from "@/assets/images/wordtext.png";
import Mark from "@/assets/images/logo.png";
import MarkWhite from "@/assets/images/logo-white.png";
import MarkBlack from "@/assets/images/logo-black.png";

const sections = [
  { id: "introduction", label: "Introduction", items: [] as { id: string; label: string }[] },
  {
    id: "trademarks",
    label: "Trademarks",
    items: [
      { id: "logo", label: "Logo" },
      { id: "clear-space", label: "Clear space" },
      { id: "co-branding", label: "Co-branding" },
      { id: "misuse", label: "Misuse" },
    ],
  },
  { id: "colour", label: "Colour", items: [] },
  { id: "typography", label: "Typography", items: [] },
  { id: "voice", label: "Voice", items: [] },
  { id: "usage", label: "Usage", items: [] },
];

const kit = [
  { img: Wordmark, name: "logo/code-space-logo.png" },
  { img: WordmarkWhite, name: "logo/code-space-logo-white.png" },
  { img: WordmarkBlack, name: "logo/code-space-logo-black.png" },
  { img: Mark, name: "mark/code-space-mark.png" },
  { img: MarkWhite, name: "mark/code-space-mark-white.png" },
  { img: MarkBlack, name: "mark/code-space-mark-black.png" },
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
  saveAs(await res.blob(), name);
};

const Lockup = ({ white, black, className }: { white?: boolean; black?: boolean; className?: string }) => (
  <Image
    src={white ? WordmarkWhite : black ? WordmarkBlack : Wordmark}
    alt="Code Space logo"
    className={cn("h-[1.6em] w-auto text-[20px]", className)}
  />
);

const Captions = ({ items }: { items: React.ReactNode[] }) => (
  <div className="grid gap-4 sm:grid-cols-3 pt-5 text-[13px] leading-relaxed text-[#0C0C21]/55">
    {items.map((t, i) => (
      <p key={i}>{t}</p>
    ))}
  </div>
);

const Sheet = ({
  id,
  title,
  intro,
  children,
  captions,
}: {
  id: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
  captions?: React.ReactNode[];
}) => (
  <section id={id} className="scroll-mt-28">
    <h2 className="text-2xl md:text-3xl font-medium tracking-tight text-[#0C0C21]">{title}</h2>
    {intro && <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#0C0C21]/60">{intro}</p>}
    <div className="mt-7">{children}</div>
    {captions && <Captions items={captions} />}
  </section>
);

const Tile = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <div className={cn("relative rounded-xl bg-[#F7F7F7] overflow-hidden", className)}>{children}</div>
);

const DownloadChip = ({ onClick, dark }: { onClick: () => void; dark?: boolean }) => (
  <button
    onClick={onClick}
    className={cn(
      "absolute right-3 bottom-3 inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[12px] font-medium opacity-0 group-hover:opacity-100 transition-opacity",
      dark ? "bg-white/15 text-white" : "bg-white text-[#0C0C21]"
    )}
  >
    <Download size={13} /> PNG
  </button>
);

const Guides = ({ children }: { children: React.ReactNode }) => (
  <div className="relative h-full min-h-[220px] grid grid-cols-[44px_1fr_44px] grid-rows-[44px_1fr_44px] sm:grid-cols-[60px_1fr_60px] sm:grid-rows-[60px_1fr_60px]">
    {["1 / 1", "1 / 3", "3 / 1", "3 / 3"].map((a) => (
      <div key={a} className="bg-[#5B5AD1]/[0.08]" style={{ gridArea: a }} />
    ))}
    <div className="pointer-events-none absolute inset-x-0 top-[44px] bottom-[44px] sm:top-[60px] sm:bottom-[60px] border-y border-dashed border-[#5B5AD1]/25" />
    <div className="pointer-events-none absolute inset-y-0 left-[44px] right-[44px] sm:left-[60px] sm:right-[60px] border-x border-dashed border-[#5B5AD1]/25" />
    <span className="absolute left-[52px] top-3 sm:left-[70px] text-[11px] text-[#5B5AD1]/70">0.5x</span>
    <div className="col-start-2 row-start-2 flex items-center justify-center">{children}</div>
  </div>
);

const Dont = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="relative rounded-xl bg-white px-6 pt-8 pb-5">
    <span className="absolute right-4 top-4 inline-flex size-6 items-center justify-center rounded-full bg-[#E5484D] text-white">
      <X size={13} strokeWidth={3} />
    </span>
    <div className="flex h-16 items-center justify-around gap-6">{children}</div>
    <p className="mt-5 text-center text-[13px] text-[#0C0C21]/55">{label}</p>
  </div>
);

const colours = [
  { name: "Ink", hex: "#0C0C21", rgb: "12, 12, 33", text: "text-white", role: "Text and dark surfaces" },
  { name: "Indigo", hex: "#5B5AD1", rgb: "91, 90, 209", text: "text-white", role: "Primary. Logo, buttons, links" },
  { name: "Green", hex: "#55B76F", rgb: "85, 183, 111", text: "text-[#0C0C21]", role: "Accents and success states" },
  { name: "Cloud", hex: "#F7F7F7", rgb: "247, 247, 247", text: "text-[#0C0C21]", role: "Backgrounds and panels" },
];

const ColourStack = () => {
  const render = (i: number): React.ReactNode => {
    const c = colours[i];
    return (
      <div
        className={cn("relative h-full w-full p-5 md:p-8", i > 0 && "rounded-tl-2xl md:rounded-tl-3xl", c.text)}
        style={{ background: c.hex }}
      >
        <p className="text-base md:text-lg font-semibold">{c.name}</p>
        <p className="mt-1 text-xs md:text-sm opacity-70">HEX {c.hex}</p>
        <p className="text-xs md:text-sm opacity-70">RGB {c.rgb}</p>
        <p className="mt-2 hidden sm:block text-xs md:text-sm opacity-70">{c.role}</p>
        {i < colours.length - 1 && (
          <div className="absolute top-32 left-10 md:top-40 md:left-40 right-0 bottom-0">{render(i + 1)}</div>
        )}
      </div>
    );
  };
  return <div className="relative w-full aspect-[3/4] sm:aspect-[4/3] rounded-xl overflow-hidden">{render(0)}</div>;
};

const ways = [
  { name: "Indigo on Cloud", bg: "#F7F7F7", logo: "indigo" },
  { name: "White on Indigo", bg: "#5B5AD1", logo: "white" },
  { name: "White on Ink", bg: "#0C0C21", logo: "white" },
  { name: "Black on Cloud", bg: "#F7F7F7", logo: "black" },
] as const;

const HeroLogo = () => {
  const [i, setI] = useState(0);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((n) => (n + 1) % ways.length), 3200);
    return () => clearTimeout(t);
  }, [i, tick]);
  const dark = ways[i].bg !== "#F7F7F7";
  return (
    <div className="relative overflow-hidden rounded-xl aspect-[4/3] sm:aspect-[16/7] transition-colors duration-700" style={{ background: ways[i].bg }}>
      {ways.map((w, n) => (
        <div key={w.name} className={cn("absolute inset-0 flex items-center justify-center transition-opacity duration-700", n === i ? "opacity-100" : "opacity-0")}>
          <Lockup white={w.logo === "white"} black={w.logo === "black"} className="text-[22px] sm:text-[36px] lg:text-[46px]" />
        </div>
      ))}
      <div className="absolute inset-x-0 bottom-5 flex items-center justify-center gap-4">
        <span className={cn("text-[12px] font-medium transition-colors duration-700", dark ? "text-white/70" : "text-[#0C0C21]/50")}>{ways[i].name}</span>
        <div className="flex gap-1.5">
          {ways.map((w, n) => (
            <button
              key={w.name}
              aria-label={w.name}
              onClick={() => {
                setI(n);
                setTick((t) => t + 1);
              }}
              className={cn(
                "h-1.5 rounded-full transition-all duration-500",
                n === i ? "w-5" : "w-1.5",
                dark ? (n === i ? "bg-white" : "bg-white/35") : n === i ? "bg-[#0C0C21]" : "bg-[#0C0C21]/20"
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const Nav = ({ active }: { active: string }) => {
  const [open, setOpen] = useState("trademarks");
  return (
    <nav className="hidden lg:block sticky top-28 self-start w-48 shrink-0">
      <ul className="space-y-1">
        {sections.map((s) => {
          const on = active === s.id || s.items.some((i) => i.id === active);
          const expanded = open === s.id && s.items.length > 0;
          return (
            <li key={s.id}>
              <div className="flex items-center justify-between">
                <a href={`#${s.id}`} className={cn("py-1.5 text-[17px] font-medium transition-colors", on ? "text-[#0C0C21]" : "text-[#0C0C21]/35 hover:text-[#0C0C21]/70")}>
                  {s.label}
                </a>
                {s.items.length > 0 && (
                  <button onClick={() => setOpen(expanded ? "" : s.id)} className="text-[#0C0C21]/35" aria-label={`Toggle ${s.label}`}>
                    {expanded ? <Minus size={15} /> : <Plus size={15} />}
                  </button>
                )}
              </div>
              {expanded && (
                <ul className="mb-2 mt-1 space-y-1 pl-3">
                  {s.items.map((i) => (
                    <li key={i.id}>
                      <a href={`#${i.id}`} className={cn("block py-0.5 text-[14px] transition-colors", active === i.id ? "text-[#5B5AD1]" : "text-[#0C0C21]/40 hover:text-[#0C0C21]/70")}>
                        {i.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

const useActive = () => {
  const [active, setActive] = useState("introduction");
  useEffect(() => {
    const ids = sections.flatMap((s) => [s.id, ...s.items.map((i) => i.id)]);
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-25% 0px -65% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
};

const BrandBook = () => {
  const active = useActive();
  return (
    <div className="bg-white text-[#0C0C21]">
      <div className="w-full max-w-[1400px] mx-auto px-7 sm:px-14 lg:px-16 pt-32 pb-24">
        <div className="flex flex-col items-center text-center">
              <SpaceBadge>Code Space brand guidelines</SpaceBadge>
              <h1 className="mt-5 text-3xl md:text-4xl lg:text-5xl font-medium leading-snug"><span className="sr-only">Code Space brand guidelines: </span>Design assets and guidelines</h1>
              <p className="mt-3 max-w-xl text-lg subtitle">Everything you need to use the Code Space name, logo and colours the right way.</p>
              <button onClick={downloadKit} className="mt-7 inline-flex h-12 items-center gap-2 rounded-none bg-[#5B5AD1] px-5 text-[13px] font-medium uppercase tracking-[0.3px] text-white">
                <Download size={16} />
                Download brand kit
              </button>
        </div>
        <div className="mt-16 flex gap-14">
          <Nav active={active} />
          <div className="min-w-0 flex-1 space-y-24">
          <section id="introduction" className="scroll-mt-28">
            <HeroLogo />
            <Captions
              items={[
                "This page covers the basics of the Code Space identity: our logo, colours, type and voice, and how to use them so everything we make looks like it came from the same place.",
                "Use it as a reference whenever you design for Code Space, write about us, or put our name next to yours at an event.",
                <>
                  <span className="font-medium text-[#0C0C21]">One ask:</span> keep the marks as they are. If something here doesn&apos;t cover what you need, email hello@codespaces.org before you improvise.
                </>,
              ]}
            />
          </section>

          <div id="trademarks" className="scroll-mt-28 space-y-24">
              <Sheet
                id="logo"
                title="Logo"
                intro="The Code Space logo pairs our mark with the wordmark. Use the full logo wherever there is room, and the mark on its own for small spaces."
                captions={[
                  "Use the full logo on websites, decks, flyers and anything with space for both parts.",
                  "The mark alone is for avatars, favicons, stickers and app icons.",
                  "Always use the supplied files. Never retype the wordmark or redraw the mark.",
                ]}
              >
                <div className="grid gap-4 md:grid-cols-[1.6fr_1fr]">
                  <Tile className="group aspect-[16/9] flex items-center justify-center">
                    <Lockup className="text-[22px] sm:text-[32px]" />
                    <DownloadChip onClick={() => downloadOne(Wordmark, "code-space-logo.png")} />
                  </Tile>
                  <Tile className="group aspect-[16/9] md:aspect-auto flex items-center justify-center">
                    <Image src={Mark} alt="Code Space mark" className="w-20 sm:w-24 h-auto" />
                    <DownloadChip onClick={() => downloadOne(Mark, "code-space-mark.png")} />
                  </Tile>
                </div>
              </Sheet>

              <Sheet
                id="clear-space"
                title="Clear space"
                intro="Give the logo room to breathe. Keep a clear zone around it equal to half the height of the mark."
                captions={[
                  "Nothing else goes inside the clear zone: no text, edges or other logos.",
                  "The same rule applies to the mark on its own and to co-branded lockups.",
                  "Minimum size: 96px wide for the full logo on screen, 24px for the mark.",
                ]}
              >
                <div className="grid gap-4 md:grid-cols-2">
                  <Tile>
                    <Guides>
                      <Lockup className="text-[18px] sm:text-[22px]" />
                    </Guides>
                  </Tile>
                  <Tile>
                    <Guides>
                      <Image src={Mark} alt="" className="w-16 h-auto" />
                    </Guides>
                  </Tile>
                </div>
              </Sheet>

              <Sheet
                id="co-branding"
                title="Co-branding"
                intro="When we partner with another organisation, both logos sit at the same visual height with 1.5x clear space between them."
                captions={[
                  "Code Space sits on the left when we host. The partner sits on the left when they do.",
                  "Don't merge the logos into one shape or add a divider line between them.",
                  "Use the colourway that matches the background, for both logos.",
                ]}
              >
                <Tile className="py-14 sm:py-20 px-6 flex items-center justify-center gap-8 sm:gap-14">
                  <Lockup className="text-[16px] sm:text-[22px]" />
                  <span className="text-[#0C0C21]/25 text-lg">&times;</span>
                  <Image src="/images/brands/paystack.png" alt="Paystack" width={180} height={40} className="w-28 sm:w-40 h-auto" />
                </Tile>
              </Sheet>

              <Sheet id="misuse" title="Misuse" intro="Our logo only works if it looks the same everywhere. Please don't do any of these.">
                <div className="rounded-2xl bg-[#F7F7F7] p-3 sm:p-5 grid gap-3 md:grid-cols-2">
                  <Dont label="Don't write our name as one word">
                    <span className="text-2xl font-semibold tracking-tight text-[#5B5AD1]">CodeSpace</span>
                  </Dont>
                  <Dont label="Don't change the lockup arrangement">
                    <div className="flex flex-col items-center gap-1.5">
                      <Image src={Mark} alt="" className="w-7 h-auto" />
                      <Image src={Wordtext} alt="" className="w-24 h-auto" />
                    </div>
                  </Dont>
                  <Dont label="Don't flip or reshape the mark">
                    <Image src={Mark} alt="" className="w-11 h-auto -scale-x-100" />
                    <Image src={Mark} alt="" className="w-11 h-auto -scale-y-100" />
                    <Image src={Mark} alt="" className="w-11 h-auto scale-x-[0.6]" />
                  </Dont>
                  <Dont label="Don't add shadows or effects">
                    <Image src={Mark} alt="" className="w-11 h-auto [filter:drop-shadow(3px_4px_2px_rgba(0,0,0,0.4))]" />
                    <Lockup className="text-[14px] [filter:drop-shadow(3px_4px_2px_rgba(0,0,0,0.4))]" />
                  </Dont>
                  <Dont label="Don't use colours outside our palette">
                    <Image src={Mark} alt="" className="w-11 h-auto [filter:hue-rotate(150deg)_saturate(1.8)]" />
                    <Lockup className="text-[14px] [filter:hue-rotate(80deg)_saturate(1.6)]" />
                  </Dont>
                  <Dont label="Don't outline the logo">
                    <div className="w-11 h-11 [&_path]:fill-transparent [&_path]:stroke-[#5B5AD1] [&_path]:[stroke-width:1]">
                      <MarkSvg width="100%" height="100%" viewBox="0 0 70 70" />
                    </div>
                    <span className="text-xl font-semibold tracking-wide text-transparent [-webkit-text-stroke:1px_#5B5AD1]">CODE SPACE</span>
                  </Dont>
                  <Dont label="Don't rotate the logo">
                    <Image src={Mark} alt="" className="w-11 h-auto rotate-[30deg]" />
                    <Lockup className="text-[14px] -rotate-[10deg]" />
                  </Dont>
                  <Dont label="Don't stretch or squash it">
                    <Image src={Mark} alt="" className="w-16 h-9" />
                    <Lockup className="text-[14px] scale-x-[1.35] scale-y-75" />
                  </Dont>
                </div>
              </Sheet>
            </div>

            <Sheet
              id="colour"
              title="Colour"
              intro="Indigo leads. It's the colour people should remember us by. Ink carries text and dark surfaces, green is a supporting accent, and Cloud keeps things light."
            >
              <ColourStack />
            </Sheet>

            <Sheet
              id="typography"
              title="Typography"
              intro="We use two typefaces. Graphik does most of the work. Duplicate Sans adds character to big moments."
              captions={[
                "Graphik is for headlines, body copy, UI, captions and forms.",
                "Duplicate Sans is for large display moments: section titles, numbers and event names.",
                "Keep headlines short and tight. Let body copy breathe at 1.5 line height.",
              ]}
            >
              <div className="grid gap-4 md:grid-cols-2">
                <Tile className="p-8 sm:p-10">
                  <p className="text-[13px] text-[#0C0C21]/45">Primary</p>
                  <p className="mt-3 text-[88px] sm:text-[104px] leading-none font-semibold tracking-tight">Aa</p>
                  <p className="mt-8 text-2xl font-medium">Graphik</p>
                  <p className="mt-1 text-[13px] text-[#0C0C21]/50">Light, Regular, Medium, Semibold, Bold</p>
                </Tile>
                <Tile className="p-8 sm:p-10">
                  <p className="text-[13px] text-[#0C0C21]/45">Display</p>
                  <p className="mt-3 font-duplicateSans text-[88px] sm:text-[104px] leading-none">Aa</p>
                  <p className="mt-8 font-duplicateSans text-2xl">Duplicate Sans</p>
                  <p className="mt-1 text-[13px] text-[#0C0C21]/50">Light, Regular, Medium, Bold, Heavy</p>
                </Tile>
              </div>
            </Sheet>

            <Sheet id="voice" title="Voice" intro="We sound like a friend who's a few steps ahead: warm, plain and encouraging.">
              <div className="grid gap-4 md:grid-cols-3">
                {[
                  { t: "Inclusive", d: "Write for a builder anywhere in Africa who is just getting started. No gatekeeping." },
                  { t: "Plain", d: "Skip the jargon. If a 17 year old wouldn't get it on first read, rewrite it." },
                  { t: "Motivating", d: "Every message should make someone want to build, apply or show up." },
                ].map((x) => (
                  <Tile key={x.t} className="p-6">
                    <p className="text-lg font-medium">{x.t}</p>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#0C0C21]/60">{x.d}</p>
                  </Tile>
                ))}
              </div>
              <Tile className="mt-4 p-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <p className="text-[12px] text-[#0C0C21]/40">Instead of</p>
                  <p className="mt-1 text-[15px] text-[#0C0C21]/45 line-through">Sign up for our program.</p>
                </div>
                <div>
                  <p className="text-[12px] text-[#0C0C21]/40">Write</p>
                  <p className="mt-1 text-[15px]">Join a community where you can learn, grow and shape the future of tech.</p>
                </div>
              </Tile>
            </Sheet>

            <Sheet id="usage" title="Using our brand" intro="Our name and logo belong to the community. Here's how to use them fairly.">
              <div className="grid gap-4 md:grid-cols-2">
                {[
                  { t: "General", d: "Don't use our name, logo or screenshots in a way that suggests we sponsor, endorse or partner with you unless we do. Your own brand should always be more prominent than ours." },
                  { t: "Advertising and merchandise", d: "Talk to us before putting our logo on websites, products, packaging or anything commercial, especially if you've worked with us on an event or programme." },
                  { t: "Education", d: "You're welcome to use our brand materials in teaching and articles, as long as it doesn't imply we're behind the work. We don't allow our logo on book covers." },
                  { t: "Names and domains", d: "Don't use \"Code Space\" in your company, product or domain name, or combine our logo with yours. Our only official site is codespaces.org." },
                ].map((x) => (
                  <Tile key={x.t} className="p-6">
                    <p className="text-lg font-medium">{x.t}</p>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#0C0C21]/60">{x.d}</p>
                  </Tile>
                ))}
              </div>
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
                <p className="text-[14px] text-[#0C0C21]/60">Questions about using the brand? hello@codespaces.org</p>
                <button onClick={downloadKit} className="inline-flex h-12 items-center gap-2 rounded-none bg-[#5B5AD1] px-5 text-[13px] font-medium uppercase tracking-[0.3px] text-white">
                  <Download size={16} />
                  Download brand kit
                </button>
              </div>
            </Sheet>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandBook;
