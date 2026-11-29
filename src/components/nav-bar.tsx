// Clinton Imaro was here on 28th November 2026.
"use client";
import React from "react";
import { LogoLarge } from "./brand";
import { Button } from "./ui/button";
import Link from "next/link";
import { links } from "@/data";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { MenuIcon, X } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import * as VisuallyHidden from "@radix-ui/react-visually-hidden";
import Container from "@/components/container";
import SlideButton from "@/components/slide-button";
import Image from "next/image";
import AboutPanel, { aboutItems, mediaItems } from "@/components/about-panel";
import type { LatestPost } from "@/lib/latest-post";
import WordmarkWhite from "@/assets/images/wordmark-white.png";
import { ChevronDown } from "lucide-react";

const NavBar = ({ latestPost = null }: { latestPost?: LatestPost }) => {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [menu, setMenu] = React.useState<"about" | "media" | null>(null);
  const aboutOpen = menu !== null;
  const [shown, setShown] = React.useState<"about" | "media">("about");
  const menus: Record<string, { key: "about" | "media"; items: { href: string }[] }> = {
    "/about-us": { key: "about", items: aboutItems.filter((i) => i.href !== "/events") },
    "/media": { key: "media", items: mediaItems },
  };
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const [headH, setHeadH] = React.useState(110);
  React.useLayoutEffect(() => {
    const measure = () => wrapRef.current && setHeadH(wrapRef.current.offsetHeight);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  React.useEffect(() => {
    if (!aboutOpen) return;
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setMenu(null);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [aboutOpen]);
  const [isAnnouncementBannerVisible, setIsAnnouncementBannerVisible] =
    React.useState(false);

  React.useEffect(() => {
    setOpen(false);
    setMenu(null);
  }, [pathname]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Prefetch the most common routes
  React.useEffect(() => {
    const prefetchLinks = async () => {
      const linksToPreload = ["/blog", "/gallery", "/events"];
      linksToPreload.forEach(async (href) => {
        const link = document.createElement("link");
        link.rel = "prefetch";
        link.href = href;
        document.head.appendChild(link);
      });
    };
    prefetchLinks();
  }, []);

  // Sync mobile browser theme color with the announcement banner visibility on home
  React.useEffect(() => {
    const defaultThemeColor = "#5B5AD1";
    const bannerThemeColor = "#5B5AD1";
    const setThemeColor = (color: string) => {
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", color);
      // iOS Safari uses the apple-mobile-web-app-status-bar-style in standalone mode
      const appleMeta = document.querySelector(
        'meta[name="apple-mobile-web-app-status-bar-style"]',
      );
      if (appleMeta) appleMeta.setAttribute("content", color);
    };

    const shouldUseBannerColor =
      pathname === "/" && isAnnouncementBannerVisible;
    setThemeColor(shouldUseBannerColor ? bannerThemeColor : defaultThemeColor);
  }, [pathname, isAnnouncementBannerVisible]);

  return (
    <>
      {/* Hackfest 2024 Banner */}

      {isAnnouncementBannerVisible && pathname === "/" && (
        <>
          <div
            aria-hidden
            className="fixed inset-x-0 top-0 z-50 pointer-events-none bg-white sm:bg-[#5B5AD1]"
            style={{ height: "env(safe-area-inset-top)" }}
          />
          <div className="relative w-full bg-white sm:bg-[#5B5AD1] text-base">
            <Container>
              <Link
                href="/gallery"
                className="w-full py-3.5 text-black sm:text-white block hover:opacity-90 transition-opacity text-left sm:text-center pr-8"
                style={{
                  fontSize: "16px",
                  lineHeight: "24px",
                  fontWeight: 400,
                }}
              >
                Fusion Tech Fest - Recap
              </Link>
            </Container>
            <button
              type="button"
              aria-label="Close banner"
              onClick={() => setIsAnnouncementBannerVisible(false)}
              className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 text-black/60 hover:text-black sm:text-white/90 sm:hover:text-white"
            >
              <X size={16} />
            </button>
          </div>
        </>
      )}

      {/* NavBar */}
      <div
        ref={wrapRef}
        className="relative z-40"
      >
      <Container className="container relative z-10 flex items-center justify-between py-8 md:pb-8 md:pt-4">
        <Link href={"/"} className="relative">
          <span className={cn("block transition-opacity duration-[250ms]", aboutOpen ? "opacity-0" : "opacity-100")}>
            <LogoLarge />
          </span>
          <Image src={WordmarkWhite} alt="Code Space" priority className={cn("absolute left-0 top-1/2 h-[18px] w-auto -translate-y-1/2 transition-opacity duration-[250ms]", aboutOpen ? "opacity-100" : "pointer-events-none opacity-0")} />
        </Link>

        <ul className={cn("lg:flex flex-row items-center gap-x-5 hidden font-duplicateSans transition-colors duration-[250ms]", aboutOpen && "text-white")}>
          {links.map((link) =>
            menus[link.href] ? (
              <li key={link.name}>
                <button
                  onClick={() => {
                    const key = menus[link.href].key;
                    setShown(key);
                    setMenu((m) => (m === key ? null : key));
                  }}
                  aria-expanded={menu === menus[link.href].key}
                  className={cn(
                    "inline-flex items-center gap-1 transition-colors duration-[250ms]",
                    aboutOpen ? "text-white" : menus[link.href].items.some((i) => pathname.startsWith(i.href)) ? "text-primary" : "hover:text-primary",
                  )}
                >
                  {link.name}
                  <ChevronDown size={14} className={cn("transition-transform duration-200", menu === menus[link.href].key && "rotate-180")} />
                </button>
              </li>
            ) : (
              <li
                key={link.name}
                className={cn({
                  "text-primary": !aboutOpen && pathname.startsWith(link.href),
                })}
              >
                <Link className={aboutOpen ? "hover:opacity-80" : "hover:text-primary"} href={link.href}>
                  {link.name}
                </Link>
              </li>
            ),
          )}
        </ul>
        <SlideButton href="https://forms.gle/hhuLVupnm2F1AGa96" light={aboutOpen} className="hidden h-11 lg:inline-flex">
          Join our Community
        </SlideButton>
        <Sheet open={open} onOpenChange={setOpen}>
          <VisuallyHidden.Root>
            <SheetTitle>Menu</SheetTitle>
          </VisuallyHidden.Root>
          <SheetTrigger asChild onClick={() => setOpen(true)}>
            <Button
              size="icon-sm"
              variant="ghost"
              className="lg:hidden bg-primary hover:bg-primary/95 hover:text-white text-white"
            >
              <MenuIcon size={24} />
            </Button>
          </SheetTrigger>
          <SheetContent side="top" className="w-full h-[100dvh] border-0 p-0">
            <div className="flex flex-col h-full bg-white">
              <div className="flex justify-between items-center p-4">
                <Link href="/" onClick={() => setOpen(false)}>
                  <LogoLarge />
                </Link>
                <Button
                  size="icon-sm"
                  variant="ghost"
                  onClick={() => setOpen(false)}
                  className="bg-primary hover:bg-primary/95 hover:text-white text-white"
                >
                  <X size={24} />
                </Button>
              </div>
              <div className="flex flex-col px-4">
                <nav className="space-y-6">
                  {links.map((link) => (
                    <div key={link.name}>
                      <Link
                        href={link.href}
                        className={cn(
                          "block text-2xl hover:text-primary transition-colors",
                          pathname.startsWith(link.href)
                            ? "text-primary"
                            : "text-black",
                        )}
                      >
                        {link.name}
                      </Link>
                      {menus[link.href] && (
                        <div className="mt-3 ml-1 space-y-2.5">
                          {(link.href === "/media" ? mediaItems : aboutItems)
                            .filter((i) => i.href !== link.href)
                            .map((i) => (
                              <Link key={i.href} href={i.href} className="block text-base text-black/60 hover:text-primary">
                                {i.name}
                              </Link>
                            ))}
                        </div>
                      )}
                    </div>
                  ))}
                </nav>
                <Button size="lg" className="w-full mt-8">
                  <a
                    href="https://forms.gle/hhuLVupnm2F1AGa96"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Join our Community
                  </a>
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </Container>
      <div
        aria-hidden={!aboutOpen}
        style={{ paddingTop: headH }}
        className={cn(
          "absolute inset-x-0 top-0 hidden lg:block bg-[#5B5AD1] transition-[opacity,visibility] duration-[250ms] ease-out",
          aboutOpen ? "visible opacity-100" : "invisible opacity-0 pointer-events-none",
        )}
      >
        <div className="grid">
          {(["about", "media"] as const).map((m) => (
            <div key={m} className={cn("[grid-area:1/1] [&>div]:h-full", shown === m ? "visible" : "invisible")} aria-hidden={shown !== m}>
              <AboutPanel headerHeight={headH} menu={m} post={latestPost} />
            </div>
          ))}
        </div>
      </div>
      </div>
    </>
  );
};

export default NavBar;
