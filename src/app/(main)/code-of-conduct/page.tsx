// Created by Clinton Imaro on 28th November 2026.
import type { Metadata } from "next";
import { Caveat } from "next/font/google";
import Container from "@/components/container";
import { sections, S } from "@/components/code-of-conduct-content";

const hand = Caveat({ subsets: ["latin"], weight: ["400"] });

export const metadata: Metadata = {
  title: "Code of Conduct",
  description: "How we keep every Code Space space safe, welcoming and respectful, online and in person.",
};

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
      <Container className="grid gap-10 pb-16 pt-16 md:grid-cols-12 md:pt-24">
        <div className="md:col-span-7">
          <p className={`text-[30px] leading-none text-[#5B5AD1] ${hand.className}`}>the house rules</p>
          <h1 className="mt-3 text-[32px] font-medium leading-[1.2] tracking-[-0.02em] md:text-[40px]">Code of conduct</h1>
        </div>
        <div className="flex flex-col justify-end gap-4 md:col-span-5">
          <p className={body}>How we keep every Code Space space safe, welcoming and respectful, online and in person.</p>
          <div className="flex flex-wrap items-center gap-6 text-[14px]">
            <span className="text-[#8A8FA3]">Last updated 28 November 2026</span>
            <a href="mailto:hello@codespaces.org" className="font-medium text-[#5B5AD1] hover:text-[#0C0C21]">Report something: hello@codespaces.org</a>
          </div>
        </div>
      </Container>

      <Container className="grid gap-10 pb-24 md:grid-cols-12">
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
