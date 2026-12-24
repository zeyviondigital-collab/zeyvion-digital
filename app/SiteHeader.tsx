"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "#about-studio-section", label: "Studio" },
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#packages", label: "Packages" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080B18]/95 shadow-[0_8px_30px_rgba(0,0,0,.12)] backdrop-blur-2xl">
      <div className="mx-auto flex min-h-[68px] max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:min-h-[76px] sm:px-6 lg:px-8">
        <Link href="/" onClick={() => setOpen(false)} className="flex min-w-0 items-center gap-2" aria-label="Zeyvion Digital home">
          <span className="whitespace-nowrap text-[19px] font-black tracking-tight text-white sm:text-2xl">
            Zeyvion<span className="bg-gradient-to-r from-cyan-300 to-purple-500 bg-clip-text text-transparent">Digital</span>
          </span>
          <span className="hidden rounded border border-cyan-400/30 px-2 py-1 text-[9px] font-bold tracking-widest text-cyan-300 sm:inline-block">LLC</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex xl:gap-8">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="whitespace-nowrap text-sm font-semibold text-zinc-300 transition hover:text-cyan-300">
              {link.label}
            </a>
          ))}
          <a href="#contact" className="whitespace-nowrap rounded-full bg-gradient-to-r from-cyan-400 to-purple-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-purple-500/15 transition hover:-translate-y-0.5 hover:shadow-purple-500/30">
            Contact us <span aria-hidden="true">↗</span>
          </a>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <a href="#contact" onClick={() => setOpen(false)} className="rounded-full border border-cyan-300/35 bg-cyan-300/10 px-3.5 py-2.5 text-[11px] font-bold text-cyan-100 transition hover:bg-cyan-300/20 sm:px-4 sm:text-xs">
            Contact
          </a>
          <button
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-site-navigation"
            onClick={() => setOpen((value) => !value)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-white transition hover:border-cyan-300/40 hover:bg-white/10"
          >
            <span className="text-xl leading-none" aria-hidden="true">{open ? "×" : "☰"}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-site-navigation" aria-label="Mobile navigation" className="border-t border-white/10 bg-[#080B18]/98 px-4 pb-5 pt-3 shadow-2xl backdrop-blur-2xl lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-1 sm:px-2">
            {links.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center justify-between rounded-xl px-4 text-sm font-semibold text-zinc-200 transition hover:bg-white/[0.06] hover:text-cyan-200"
              >
                <span>{link.label}</span>
                <span className="text-xs text-cyan-300/70">0{index + 1} ↗</span>
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="mt-2 flex min-h-12 items-center justify-center rounded-xl bg-gradient-to-r from-cyan-400 to-purple-600 px-4 text-sm font-bold text-white">
              Start a project <span className="ml-2" aria-hidden="true">↗</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
