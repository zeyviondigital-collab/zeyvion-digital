"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BrandLogo } from "./BrandLogo";

const links = [
  { href: "#about-studio-section", label: "About" },
  { href: "#services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "#pricing", label: "Packages" },
  { href: "#faqs", label: "FAQs" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const sectionHref = (href: string) => href.startsWith("#") && pathname !== "/" ? `/${href}` : href;

  return (
    <header className="lux-header sticky top-0 z-50">
      <div className="px-5 sm:px-8 lg:px-12">
      <div className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between gap-3 py-3 sm:min-h-[82px]">
        <BrandLogo onClick={() => setOpen(false)} />

        <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-8">
          {links.map((link) => (
            <Link key={link.href} href={sectionHref(link.href)} className="lux-nav-link">{link.label}</Link>
          ))}
          <a href="/zeyvion-walk-in/index.html" className="lux-nav-link whitespace-nowrap">3D Walk-In</a>
          <a href={sectionHref("#contact")} className="lux-button lux-button-gold">Start a project <span aria-hidden="true">↗</span></a>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <a href={sectionHref("#contact")} onClick={() => setOpen(false)} className="lux-button lux-button-gold px-4 py-2.5 text-[10px] sm:text-xs">Enquire <span aria-hidden="true">↗</span></a>
          <button type="button" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} aria-controls="mobile-site-navigation" onClick={() => setOpen((value) => !value)} className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/[0.04] text-white transition hover:border-[#29D9FF]/50">
            <span className="text-xl leading-none" aria-hidden="true">{open ? "×" : "☰"}</span>
          </button>
        </div>
      </div>
      </div>

      {open && (
        <nav id="mobile-site-navigation" aria-label="Mobile navigation" className="border-t border-white/10 bg-[#070B20]/98 px-4 pb-5 pt-3 shadow-2xl backdrop-blur-2xl lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-1 sm:px-2">
            {links.map((link, index) => (
              <Link key={link.href} href={sectionHref(link.href)} onClick={() => setOpen(false)} className="flex min-h-12 items-center justify-between rounded-xl px-4 text-sm font-medium text-white/80 transition hover:bg-white/[0.06] hover:text-[#E7F7FF]">
                <span>{link.label}</span><span className="text-[10px] tracking-widest text-[#29D9FF]">0{index + 1} ↗</span>
              </Link>
            ))}
            <a href="/zeyvion-walk-in/index.html" className="flex min-h-12 items-center justify-between rounded-xl px-4 text-sm font-medium text-white/80 transition hover:bg-white/[0.06] hover:text-[#E7F7FF]">
              <span>3D Walk-In</span><span className="text-[10px] tracking-widest text-[#29D9FF]">06 ↗</span>
            </a>
            <a href={sectionHref("#contact")} onClick={() => setOpen(false)} className="lux-button lux-button-gold mt-2 min-h-12 justify-center">Discuss your project <span aria-hidden="true">↗</span></a>
          </div>
        </nav>
      )}
    </header>
  );
}
