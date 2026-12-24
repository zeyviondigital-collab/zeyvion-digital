"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "#collection", label: "The collection" },
  { href: "#philosophy", label: "Our philosophy" },
  { href: "#experience", label: "The experience" },
  { href: "#client-notes", label: "Client notes" },
];

export default function EstateHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080b18]/95 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-8 sm:py-5">
        <Link href="/demos/real-estate" onClick={() => setOpen(false)} className="group flex shrink-0 items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#d8bd8a]/40 bg-gradient-to-br from-[#d8bd8a]/20 to-purple-500/10 text-lg text-[#e8d3a6] sm:h-10 sm:w-10">Z</span>
          <span>
            <span className="block text-xs font-semibold tracking-[0.2em] text-white sm:text-sm">ZEYVION</span>
            <span className="mt-0.5 block text-[8px] tracking-[0.38em] text-[#d8bd8a] sm:text-[9px]">ESTATES</span>
          </span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-8 text-xs font-medium text-slate-300 lg:flex">
          {links.map((link) => <a key={link.href} href={link.href} className="transition hover:text-[#e8d3a6]">{link.label}</a>)}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <Link href="/#contact" className="inline-flex min-h-10 items-center rounded-full border border-[#d8bd8a]/45 bg-[#d8bd8a]/[0.07] px-3.5 text-[8px] font-bold uppercase tracking-[0.12em] text-[#ead7b1] transition hover:border-cyan-300/60 hover:bg-cyan-300/10 sm:px-5 sm:text-[10px] sm:tracking-[0.18em]">
            Private enquiry <span aria-hidden="true" className="ml-1.5">↗</span>
          </Link>
          <button type="button" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} onClick={() => setOpen(!open)} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-[#d8bd8a]/60 hover:text-[#e8d3a6] lg:hidden">
            <span className="text-lg leading-none" aria-hidden="true">{open ? "×" : "☰"}</span>
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile navigation" className="border-t border-white/10 bg-[#0c1321] px-5 py-4 shadow-2xl lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-1">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3.5 text-sm text-slate-200 transition hover:bg-white/[0.06] hover:text-[#e8d3a6]">{link.label}</a>
            ))}
            <Link href="/#contact" onClick={() => setOpen(false)} className="mt-2 rounded-xl bg-[#d8bd8a] px-4 py-3.5 text-center text-xs font-bold uppercase tracking-[0.16em] text-[#111827]">Start a conversation ↗</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
