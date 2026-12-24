"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "#about-studio-section", label: "Studio" },
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#packages", label: "Packages" },
  { href: "#faqs", label: "FAQs" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="lux-header sticky top-0 z-50">
      <div className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:min-h-[82px] sm:px-6 lg:px-8">
        <Link href="/" onClick={() => setOpen(false)} className="group flex min-w-0 items-center gap-3" aria-label="Zeyvion Digital home">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#72E7C0]/35 bg-gradient-to-br from-[#C5F8E8]/20 to-white/[0.025] text-lg font-semibold text-[#C5F8E8] shadow-[inset_0_1px_0_rgba(255,255,255,.12),0_8px_28px_rgba(0,0,0,.22)] transition group-hover:border-[#C5F8E8]/70">Z</span>
          <span className="min-w-0">
            <span className="block whitespace-nowrap text-[18px] font-semibold tracking-[-0.045em] text-white sm:text-[21px]">ZEYVION<span className="text-[#72E7C0]">.</span></span>
            <span className="mt-0.5 block text-[8px] font-semibold uppercase tracking-[0.31em] text-white/45">Digital studio · LLC</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex xl:gap-9">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="lux-nav-link">{link.label}</a>
          ))}
          <a href="#contact" className="lux-button lux-button-gold">Start a project <span aria-hidden="true">↗</span></a>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <a href="#contact" onClick={() => setOpen(false)} className="lux-button lux-button-gold px-4 py-2.5 text-[10px] sm:text-xs">Enquire <span aria-hidden="true">↗</span></a>
          <button type="button" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} aria-controls="mobile-site-navigation" onClick={() => setOpen((value) => !value)} className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/[0.04] text-white transition hover:border-[#72E7C0]/50">
            <span className="text-xl leading-none" aria-hidden="true">{open ? "×" : "☰"}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-site-navigation" aria-label="Mobile navigation" className="border-t border-white/10 bg-[#061311]/98 px-4 pb-5 pt-3 shadow-2xl backdrop-blur-2xl lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-1 sm:px-2">
            {links.map((link, index) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center justify-between rounded-xl px-4 text-sm font-medium text-white/80 transition hover:bg-white/[0.06] hover:text-[#C5F8E8]">
                <span>{link.label}</span><span className="text-[10px] tracking-widest text-[#72E7C0]">0{index + 1} ↗</span>
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="lux-button lux-button-gold mt-2 min-h-12 justify-center">Discuss your project <span aria-hidden="true">↗</span></a>
          </div>
        </nav>
      )}
    </header>
  );
}
