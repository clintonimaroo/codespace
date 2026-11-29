"use client";
import { LogoLarge } from "./brand";
import Link from "next/link";
import Container from "@/components/container";
import NewsletterForm from "@/components/newsletter-form";
import { other_links, quick_links, socials } from "@/data";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

interface FooterProps {
  variant?: "light" | "dark";
}

const Footer = ({ variant = "light" }: FooterProps) => {
  const pathname = usePathname();

  const isDark = variant === "dark" || pathname === "/about-us";
  const bgColor = isDark ? "bg-foreground" : "bg-white";
  const textColor = isDark ? "text-[#B6B6BC]" : "text-gray-500";
  const linkColor = isDark
    ? "text-white hover:text-primary"
    : "hover:text-primary";

  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isDark || !root.current) return;
    const html = document.documentElement;
    const prev = html.style.backgroundColor;
    html.style.backgroundColor = getComputedStyle(root.current).backgroundColor;
    return () => {
      html.style.backgroundColor = prev;
    };
  }, [isDark]);

  return (
    <div ref={root} className={bgColor}>
      <Container
        className={`container grid grid-cols-2 md:grid-cols-7 gap-10 pt-14 md:pt-20`}
      >
        <div className="col-span-2 w-full space-y-5">
          <LogoLarge />
          <p className={`text-[15px] sm:text-base ${textColor}`}>
            Code Space is a nonprofit community fiscally sponsored by The Hack
            Foundation Nonprofit EIN: 81-2908499.
          </p>
        </div>
        <ul className="footer-col space-y-2 col-span-1 text-[15px] sm:text-base">
          <li className="text-primary font-medium mb-3">Reach out to us</li>
          {socials.map((social) => (
            <li key={social.name} className={`footer-link origin-left ${linkColor}`}>
              <Link href={social.url} className="capitalize">
                {social.name}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="footer-col space-y-2 text-[15px] sm:text-base">
          <li className="text-primary font-medium mb-3">Quick Links</li>
          {quick_links.map((social) => (
            <li key={social.name} className={`footer-link origin-left ${linkColor}`}>
              <Link href={social.href}>
                {social.name}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="footer-col space-y-2 text-[15px] sm:text-base">
          <li className="text-primary font-medium mb-3">Others</li>
          {other_links.map((social) => (
            <li key={social.name} className={`footer-link origin-left ${linkColor}`}>
              <Link href={social.href}>
                {social.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="col-span-2 space-y-5">
          <h4 className="text-primary font-medium">
            Subscribe to our Newsletter
          </h4>
          <NewsletterForm isDark={isDark} />
        </div>
        <div
          className={`col-span-2 md:col-span-7 mt-8 md:mt-14 pt-5 pb-20 md:pb-24 border-t ${isDark && "border-[#222235]"}`}
        >
          <p className={`text-center ${textColor} font-normal text-sm`}>
            Copyright © {new Date().getFullYear()} Code Space | All rights
            reserved.
          </p>
        </div>
      </Container>
    </div>
  );
};

export default Footer;
