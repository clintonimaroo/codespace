// Created by Clinton Imaro on 28th November 2026.
"use client";
import { useEffect } from "react";

export default function EmailCopier({ scope = ".hc" }: { scope?: string }) {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest(`${scope} a[href^="mailto"]`) as HTMLAnchorElement | null;
      if (!a) return;
      e.preventDefault();
      const email = a.getAttribute("href")!.replace("mailto:", "");
      navigator.clipboard.writeText(email);
      const target = [...a.childNodes].find((n) => n.nodeType === 3 && n.textContent?.includes("@")) as Text | undefined;
      if (!target || a.dataset.copied) return;
      a.dataset.copied = "1";
      target.textContent = "copied!";
      setTimeout(() => {
        target.textContent = email;
        delete a.dataset.copied;
      }, 1500);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [scope]);
  return null;
}
