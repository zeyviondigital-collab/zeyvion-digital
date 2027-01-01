"use client";

import { useState } from "react";
import { BrandLogo } from "../BrandLogo";

const storeLinks = [
  { href: "#packages", label: "Packages" },
  { href: "#compare", label: "Compare" },
  { href: "#scope", label: "What's covered" },
  { href: "#faqs", label: "FAQs" },
];

type Props = {
  links?: { href: string; label: string }[];
  cta?: string;
  /** Used where the full label does not fit. */
  shortCta?: string;
  home?: string;
  /** Runs before the jump to the form. */
  onReview?: () => void;
};

/** Short header for ad traffic: this page's sections and one action. */
export function UsHeader({ links = storeLinks, cta = "Request Free Initial Review", shortCta = "Free review", home, onReview }: Props) {
  const [open, setOpen] = useState(false);
  const review = () => { setOpen(false); onReview?.(); };
  return (
    <header className="us-header lux-header sticky top-0 z-50">
      <div className="px-5 sm:px-8 lg:px-12">
        <div className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between gap-3 py-3">
          <BrandLogo href={home} />
          <nav aria-label="On this page" className="hidden items-center gap-8 lg:flex">
            {links.map((link) => <a key={link.href} href={link.href} className="lux-nav-link !text-sm">{link.label}</a>)}
            <a href="#contact" onClick={review} className="us-btn us-btn-primary">{cta}</a>
          </nav>
          <div className="flex items-center gap-2 lg:hidden">
            <a href="#contact" onClick={review} className="us-btn us-btn-primary whitespace-nowrap !min-h-11 !px-3.5 !text-[13px]">{shortCta}</a>
            <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="us-menu" onClick={() => setOpen(!open)} className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/20 bg-white/[0.04] text-xl leading-none text-white">
              <span aria-hidden="true">{open ? "×" : "☰"}</span>
            </button>
          </div>
        </div>
      </div>
      {open && (
        <nav id="us-menu" aria-label="On this page" className="absolute inset-x-0 top-full border-y border-white/10 bg-[#070B20] px-5 py-3 lg:hidden">
          {links.map((link) => <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center text-base font-medium text-white">{link.label}</a>)}
        </nav>
      )}
    </header>
  );
}
