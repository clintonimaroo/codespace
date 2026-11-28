// Created by Clinton Imaro on 28th November 2026.
import { pageMeta } from "@/lib/site";
import type { Metadata } from "next";
import Container from "@/components/container";
import InkPhoto from "@/components/ink-photo";
import { sections, S } from "@/components/code-of-conduct-content";

export const metadata: Metadata = pageMeta("/code-of-conduct", "Code of Conduct", "How we keep every Code Space space safe, welcoming and respectful, online and in person.");

const body = "text-[15px] leading-[1.7] text-[#4B5266]";
const nn = (i: number) => String(i + 1).padStart(2, "0");

const Items = ({ s }: { s: S }) =>
  s.items ? (
    <ul className={`grid gap-x-8 gap-y-3 ${s.cols ? "sm:grid-cols-2" : ""}`}>
      {s.items.map((t) => (
        <li key={t} className={`flex gap-3 ${body}`}>
          <span className="mt-[11px] size-1.5 shrink-0 rounded-full bg-[#5B5AD1]" />
          {s.id === "values" && t.includes(": ") ? (
            <span><span className="font-medium text-[#0C0C21]">{t.split(": ")[0]}.</span> {t.split(": ").slice(1).join(": ")}</span>
          ) : t}
        </li>
      ))}
    </ul>
  ) : null;

export default function CodeOfConduct() {
  return (
    <div className="bg-white text-[#0C0C21]">
      <section className="relative overflow-hidden">
        <InkPhoto src="/images/media/crowd-run.jpg" />
        <Container className="relative grid min-h-[480px] items-center gap-10 py-24 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="text-[14px] font-semibold uppercase tracking-[0.04em] text-[#5B5AD1]">Code of conduct</p>
            <h1 className="mt-3 max-w-[560px] text-[32px] font-medium leading-[1.2] tracking-[-0.02em] md:text-[40px]">Keeping Code Space safe, welcoming and respectful for everyone.</h1>
          </div>
          <div className="space-y-5 md:col-span-5">
            <p className="text-[15px] leading-[1.7] text-[#2A2F45]">This applies to every Code Space chat, event and space, online and in person.</p>
            <div className="flex flex-wrap items-center gap-4 text-[14px]">
              <a href="mailto:hello@codespaces.org" className="inline-flex h-11 items-center bg-[#5B5AD1] px-5 text-[13px] font-medium uppercase tracking-[0.3px] text-white">Report something</a>
              <span className="font-medium text-[#2A2F45]">Last updated 28 November 2026</span>
            </div>
          </div>
        </Container>
      </section>

      <Container className="grid gap-10 pb-24 pt-20 md:grid-cols-12">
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
            <section key={s.id} id={s.id} className="scroll-mt-28 border-t border-[#EEEEF3] py-10 first:border-t-0 first:pt-0">
              <span className="text-[13px] tabular-nums text-[#A3A5B8]">{nn(i)}</span>
              <h2 className="mb-4 mt-1 text-[22px] font-medium tracking-[-0.01em]">{s.title}</h2>
              <div className="space-y-4">
                {s.body && <p className={body}>{s.body}</p>}
                {s.id === "report" && (
                  <div className="pt-2">
                    <p className="text-[13px] text-[#8A8FA3]">Email us, anonymously if you like</p>
                    <a href="mailto:hello@codespaces.org" className="mt-1 inline-block text-[26px] font-medium tracking-[-0.02em] text-[#5B5AD1] hover:text-[#0C0C21]">hello@codespaces.org</a>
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
