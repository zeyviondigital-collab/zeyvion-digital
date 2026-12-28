"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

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
        <Link href="/" onClick={() => setOpen(false)} className="group flex min-w-0 items-center gap-3" aria-label="Zeyvion Digital home">
          <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-[15px] border border-[#29D9FF]/35 bg-[linear-gradient(145deg,rgba(41,217,255,.13),rgba(91,74,255,.16)_58%,rgba(255,255,255,.035))] shadow-[inset_0_1px_0_rgba(255,255,255,.22),0_8px_30px_rgba(30,102,255,.18)] transition duration-500 group-hover:-translate-y-0.5 group-hover:border-[#E7F7FF]/75 group-hover:shadow-[0_0_28px_rgba(41,217,255,.22)]" aria-hidden="true">
            <svg viewBox="0 0 48 48" className="h-8 w-8 overflow-visible" fill="none">
              <defs>
                <linearGradient id="zeyvion-mark" x1="8" y1="7" x2="39" y2="41" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#F3FBFF" />
                  <stop offset=".48" stopColor="#29D9FF" />
                  <stop offset="1" stopColor="#9B78FF" />
                </linearGradient>
              </defs>
              <path d="M11 13.5H36L12 34.5H37" stroke="url(#zeyvion-mark)" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M8 8.5H40V39.5H8V8.5Z" stroke="url(#zeyvion-mark)" strokeOpacity=".24" strokeWidth="1" />
              <circle cx="38.5" cy="9.5" r="2.1" fill="#E7F7FF" />
            </svg>
            <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[#29D9FF] shadow-[0_0_10px_#29D9FF]" />
          </span>
          <span className="min-w-0">
            <span className="block whitespace-nowrap text-[18px] font-semibold tracking-[-0.045em] text-white sm:text-[21px]">ZEYVION<span className="text-[#29D9FF]">.</span></span>
            <span className="mt-0.5 block whitespace-nowrap text-[9px] font-semibold uppercase tracking-[.2em] text-white/60 sm:tracking-[.28em]">Digital studio · LLC</span>
          </span>
        </Link>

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
