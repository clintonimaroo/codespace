// Created by Clinton Imaro on 28th November 2026.
import Link from "next/link";
import { Boldonse, Caveat } from "next/font/google";
import Container from "@/components/container";

const display = Boldonse({ subsets: ["latin"], weight: "400" });
const hand = Caveat({ subsets: ["latin"], weight: ["500", "700"] });

export default function NotFoundView() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" style={{ backgroundImage: "linear-gradient(#5B5AD1 1px,transparent 1px),linear-gradient(90deg,#5B5AD1 1px,transparent 1px)", backgroundSize: "56px 56px", opacity: 0.08 }} />
      <Container className="relative flex flex-col items-center py-36 text-center md:py-48">
        <p className={`${hand.className} -rotate-2 text-[30px] text-[#5B5AD1]`}>not this page...</p>
        <h1 className={`${display.className} mt-3 text-[30px] leading-[1.3] md:text-[48px]`}>Catch the next event.</h1>
        <div className="mt-8">
          <Link href="/" className="inline-flex h-11 items-center bg-[#5B5AD1] px-5 text-[13px] font-medium uppercase tracking-[0.3px] text-white">Back home</Link>
        </div>
      </Container>
    </section>
  );
}
