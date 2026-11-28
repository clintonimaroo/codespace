// Created by Clinton Imaro on 28th November 2026.
import type { Metadata } from "next";
import Container from "@/components/container";
import { sections } from "@/components/code-of-conduct-content";

export const metadata: Metadata = {
  title: "Code of Conduct",
  description: "How we expect everyone to show up in Code Space spaces, online and in person.",
};

const body = "text-[15px] leading-[1.7] text-[#4B5266]";

export default function CodeOfConduct() {
  return (
    <div className="bg-white text-[#0C0C21]">
      <Container className="grid gap-10 pb-16 pt-16 md:grid-cols-12 md:pb-20 md:pt-24">
        <div className="md:col-span-7">
          <p className="text-[14px] font-semibold uppercase tracking-[0.04em] text-[#5B5AD1]">Code of conduct</p>
          <h1 className="mt-3 max-w-[560px] text-[32px] font-medium leading-[1.2] tracking-[-0.02em] md:text-[40px]">How we show up for each other, online and in person.</h1>
        </div>
        <div className="flex flex-col justify-end gap-5 md:col-span-5">
          <p className={body}>This applies to every Code Space chat, event and space. Read it once, then go build something with good people.</p>
          <div className="flex flex-wrap items-center gap-4 text-[14px]">
            <a href="mailto:hello@codespaces.org" className="rounded-full bg-[#5B5AD1] px-5 py-2.5 font-medium text-white transition-colors hover:bg-[#4B4AC0]">Report something</a>
            <span className="text-[#8A8FA3]">Last updated 28 November 2026</span>
          </div>
        </div>
      </Container>

      <Container className="grid gap-10 pb-24 md:grid-cols-12">
        <nav className="hidden md:col-span-3 md:block">
          <ul className="footer-col sticky top-28 space-y-2.5 text-[14px]">
            {sections.map((s, i) => (
              <li key={s.id} className="footer-link origin-left">
                <a href={`#${s.id}`} className="flex gap-3 text-[#4B5266] hover:text-[#0C0C21]">
                  <span className="w-5 tabular-nums text-[#A3A5B8]">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-9">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="grid scroll-mt-28 gap-4 border-t border-[#EEEEF3] py-10 first:border-t-0 first:pt-0 md:grid-cols-9 md:gap-10">
              <div className="md:col-span-3">
                <span className="text-[13px] tabular-nums text-[#A3A5B8]">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="mt-1 text-[20px] font-medium tracking-[-0.01em]">{s.title}</h2>
              </div>
              <div className="space-y-4 md:col-span-6">
                {s.body && <p className={body}>{s.body}</p>}
                {s.id === "report" && (
                  <div className="rounded-[14px] bg-[#ECEBFB] p-6">
                    <p className="text-[13px] text-[#5B5AD1]">Email us, anonymously if you like</p>
                    <a href="mailto:hello@codespaces.org" className="mt-1 inline-block text-[22px] font-medium tracking-[-0.01em] text-[#0C0C21] hover:text-[#5B5AD1]">hello@codespaces.org</a>
                    <p className="mt-2 text-[14px] text-[#4B5266]">At an event, any organiser can help right away.</p>
                  </div>
                )}
                {s.items && (
                  <ul className={`grid gap-x-8 gap-y-3 ${s.cols ? "sm:grid-cols-2" : ""}`}>
                    {s.items.map((t) => (
                      <li key={t} className={`flex gap-3 ${body}`}>
                        <span className="mt-[11px] size-1.5 shrink-0 rounded-full bg-[#5B5AD1]" />
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
                {s.after && <p className={body}>{s.after}</p>}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </div>
  );
}
