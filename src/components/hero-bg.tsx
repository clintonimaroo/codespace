// Created by Clinton Imaro on 28th November 2026.
import { Boldonse } from "next/font/google";

const display = Boldonse({ subsets: ["latin"], weight: "400" });

export default function HeroBg() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-6 flex justify-center overflow-hidden [mask-image:linear-gradient(to_bottom,black,transparent_85%)]">
      <span className={`${display.className} whitespace-nowrap text-[180px] leading-none text-transparent md:text-[300px]`} style={{ WebkitTextStroke: "1px rgba(91,90,209,0.18)" }}>BUILD</span>
    </div>
  );
}
