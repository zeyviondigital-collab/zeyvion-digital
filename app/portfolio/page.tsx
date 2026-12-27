import Link from "next/link";
import { SiteHeader } from "../SiteHeader";
import { WhatsAppButton } from "../WhatsAppButton";
import { PortfolioGrid } from "./PortfolioGrid";

export const metadata = {
  title: "Portfolio | Interactive Digital Concepts by Zeyvion Digital",
  description: "Explore five interactive concept experiences by Zeyvion Digital across real estate, e-commerce, SaaS, AI automation and brand identity.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: "Zeyvion Digital Portfolio — Interactive Concept Collection",
    description: "Explore five interactive digital concepts spanning property experiences, premium commerce, SaaS, automation and brand identity.",
    url: "https://www.zeyviondigital.com/portfolio",
    siteName: "Zeyvion Digital",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zeyvion Digital Portfolio",
    description: "Five interactive digital concept experiences by Zeyvion Digital.",
  },
};

export default function PortfolioPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050716] text-white">
      <SiteHeader />

      <section className="relative isolate overflow-hidden border-b border-white/10 px-4 pb-16 pt-16 sm:px-6 sm:pb-24 sm:pt-24">
        <div className="pointer-events-none absolute -right-32 -top-24 h-[30rem] w-[30rem] rounded-full bg-[#5146E8]/20 blur-[130px]" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 h-[28rem] w-[28rem] rounded-full bg-[#29D9FF]/10 blur-[130px]" />
        <div className="relative mx-auto max-w-7xl">
          <Link href="/" className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.22em] text-[#29D9FF] transition hover:text-white">
            <span aria-hidden="true">←</span> Back to studio
          </Link>

          <div className="mt-12 grid items-end gap-10 lg:grid-cols-[1.2fr_.8fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#29D9FF]/25 bg-[#29D9FF]/[.07] px-4 py-2 text-[9px] font-semibold uppercase tracking-[.22em] text-[#B8E9FF]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#29D9FF] shadow-[0_0_12px_#29D9FF]" />
                The Zeyvion concept collection
              </span>
              <h1 className="mt-7 max-w-4xl text-5xl font-light leading-[.98] tracking-[-.065em] sm:text-7xl lg:text-[5.8rem]">
                Ideas made
                <span className="block bg-gradient-to-r from-[#E7F7FF] via-[#29D9FF] to-[#8B43FF] bg-clip-text pb-[.14em] font-semibold text-transparent">tangible.</span>
              </h1>
            </div>
            <div className="max-w-xl lg:justify-self-end">
              <p className="text-base leading-8 text-white/65 sm:text-lg">
                Explore working, browser-based concept experiences that bring our design and development approach to life—from immersive web journeys to interactive business tools.
              </p>
              <p className="mt-5 text-xs leading-6 text-white/40">
                These are original Zeyvion Digital demonstrations, not claims of completed client engagements, live customer systems or measured client results.
              </p>
            </div>
          </div>

          <div className="mt-14 grid max-w-3xl grid-cols-3 border-y border-white/10 py-5">
            <div className="pr-3">
              <p className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">05</p>
              <p className="mt-1 text-[8px] font-semibold uppercase tracking-[.16em] text-white/40 sm:text-[9px]">Interactive concepts</p>
            </div>
            <div className="border-l border-white/10 px-4 sm:px-7">
              <p className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">05</p>
              <p className="mt-1 text-[8px] font-semibold uppercase tracking-[.16em] text-white/40 sm:text-[9px]">Creative disciplines</p>
            </div>
            <div className="border-l border-white/10 pl-4 sm:pl-7">
              <p className="text-2xl font-semibold tracking-tight text-[#29D9FF] sm:text-3xl">Live</p>
              <p className="mt-1 text-[8px] font-semibold uppercase tracking-[.16em] text-white/40 sm:text-[9px]">Open in your browser</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[.28em] text-[#29D9FF]">Five concepts, five industries</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Built to be explored.</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-white/50">
            Every preview has a purpose: demonstrate the experience, interactions and decisions behind a considered digital product.
          </p>
        </div>

        <PortfolioGrid />
        </div>
      </section>

      <section className="border-t border-white/10 bg-gradient-to-r from-[#101A39] via-[#0B1128] to-[#11102c] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 md:flex-row md:items-center">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[.25em] text-[#29D9FF]">Your project, thoughtfully built</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Let’s shape your next digital move.</h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-white/55">Tell us what your business needs. We’ll discuss the scope, priorities and a clear way forward.</p>
          </div>
          <Link href="/#contact" className="lux-button lux-button-gold min-h-12 shrink-0">Start a conversation ↗</Link>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#050716] px-4 pb-28 pt-8 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/40">© {new Date().getFullYear()} Zeyvion Digital LLC. All rights reserved.</p>
          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-white/45">
            <Link href="/privacy-policy" className="transition hover:text-[#29D9FF]">Privacy</Link>
            <Link href="/terms-of-service" className="transition hover:text-[#29D9FF]">Terms</Link>
            <Link href="/refund-policy" className="transition hover:text-[#29D9FF]">Refunds</Link>
            <Link href="/#contact" className="transition hover:text-[#29D9FF]">Contact</Link>
          </nav>
        </div>
      </footer>
      <WhatsAppButton />
    </main>
  );
}
