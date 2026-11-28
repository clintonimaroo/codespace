// Created by Clinton Imaro on 28th November 2026.
import { cn } from "@/lib/utils";

export default function SlideButton({ href, children, className, light, arrow, newTab = true }: { href: string; children: React.ReactNode; className?: string; light?: boolean; arrow?: boolean; newTab?: boolean }) {
  return (
    <a
      href={href}
      {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn("inline-flex h-12 items-center gap-2 text-[13px] font-medium uppercase tracking-[0.3px]", arrow ? "justify-between px-3" : "justify-center px-5", light ? "bg-white text-[#5B5AD1]" : "bg-[#5B5AD1] text-white", className)}
    >
      <span className="whitespace-nowrap">{children}</span>
      {arrow && (
        <svg aria-hidden viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14" />
          <path d="M12 5l7 7-7 7" />
        </svg>
      )}
    </a>
  );
}
