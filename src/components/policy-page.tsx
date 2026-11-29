// Created by Clinton Imaro on 29th November 2026.
import Container from "@/components/container";
import InkPhoto from "@/components/ink-photo";

export type S = { id: string; title: string; body?: string; items?: string[]; cols?: boolean; after?: string; email?: string; emailNote?: string; lead?: boolean };

const body = "text-[15px] leading-[1.7] text-[#4B5266]";
const nn = (i: number) => String(i + 1).padStart(2, "0");

const Items = ({ s }: { s: S }) =>
  s.items ? (
    <ul className={`grid gap-x-8 gap-y-3 ${s.cols ? "sm:grid-cols-2" : ""}`}>
      {s.items.map((t) => (
        <li key={t} className={`flex gap-3 ${body}`}>
          <span className="mt-[11px] size-1.5 shrink-0 rounded-full bg-[#5B5AD1]" />
          {s.lead && t.includes(": ") ? (
            <span><span className="font-medium text-[#0C0C21]">{t.split(": ")[0]}.</span> {((r) => r.charAt(0).toUpperCase() + r.slice(1))(t.split(": ").slice(1).join(": "))}</span>
          ) : t}
        </li>
      ))}
    </ul>
  ) : null;

type Props = { label: string; title: string; intro: string; updated: string; cta: { label: string; href: string }; sections: S[]; photo?: string };

export default function PolicyPage({ label, title, intro, updated, cta, sections, photo = "/images/media/crowd-run.jpg" }: Props) {
  return (
    <div className="bg-white text-[#0C0C21]">
      <section className="relative overflow-hidden">
        <InkPhoto src={photo} />
        <Container className="relative grid items-center gap-6 py-12 md:min-h-[480px] md:grid-cols-12 md:gap-10 md:py-24">
          <div className="md:col-span-7">
            <p className="text-[13px] font-semibold uppercase tracking-[0.04em] text-[#5B5AD1] md:text-[14px]">{label}</p>
            <h1 className="mt-3 max-w-[560px] text-[28px] font-medium leading-[1.2] tracking-[-0.02em] md:text-[40px]">{title}</h1>
          </div>
          <div className="space-y-5 md:col-span-5">
            <p className="text-[15px] leading-[1.7] text-[#2A2F45]">{intro}</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3 text-[14px]">
              <a href={cta.href} className="inline-flex h-11 items-center bg-[#5B5AD1] px-5 text-[13px] font-medium uppercase tracking-[0.3px] text-white">{cta.label}</a>
              <span className="font-medium text-[#2A2F45]">Last updated {updated}</span>
            </div>
          </div>
        </Container>
      </section>

      <Container className="grid gap-10 pb-14 pt-8 md:grid-cols-12 md:pb-24 md:pt-20">
        <nav className="hidden md:col-span-3 md:block">
          <ul className="footer-col sticky top-28 space-y-2.5 text-[14px]">
            {sections.map((s, i) => (
              <li key={s.id} className="footer-link origin-left">
                <a href={`#${s.id}`} className="flex gap-3 text-[#4B5266] hover:text-[#0C0C21]">
                  <span className="w-5 tabular-nums text-[#A3A5B8]">{nn(i)}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-9">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-28 border-t border-[#EEEEF3] py-8 first:border-t-0 first:pt-0 md:py-10">
              <span className="text-[13px] tabular-nums text-[#A3A5B8]">{nn(i)}</span>
              <h2 className="mb-4 mt-1 text-[20px] font-medium tracking-[-0.01em] md:text-[22px]">{s.title}</h2>
              <div className="space-y-4">
                {s.body && <p className={body}>{s.body}</p>}
                {s.email && (
                  <div className="pt-2">
                    {s.emailNote && <p className="text-[13px] text-[#8A8FA3]">{s.emailNote}</p>}
                    <a href={`mailto:${s.email}`} className="mt-1 inline-block break-all text-[22px] font-medium tracking-[-0.02em] text-[#5B5AD1] hover:text-[#0C0C21] md:text-[26px]">{s.email}</a>
                  </div>
                )}
                <Items s={s} />
                {s.after && <p className={body}>{s.after}</p>}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </div>
  );
}
