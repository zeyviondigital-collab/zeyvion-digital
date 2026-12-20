
import Link from "next/link";
import { HeroAndShowcase } from "./HeroAndShowcase";
import { WorkAndServices } from "./WorkAndServices";
import { PackagesAndContact } from "./Sections";

export default function HomePage() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#080B18] text-slate-100 flex flex-col justify-between">

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-purple-400/15 bg-[#080B18]/90 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">

          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-400 flex items-center justify-center text-white font-bold text-base sm:text-lg shadow-lg shadow-purple-500/20">
              Z
            </div>

            <div>
              <span className="text-sm sm:text-base font-semibold tracking-wider text-white uppercase block">
                Zeyvion<span className="text-cyan-400">Digital</span>
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-[0.2em] text-slate-500 uppercase block">
                Wyoming, USA
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex gap-8 text-sm text-slate-400">
            <a href="#studio" className="hover:text-cyan-300 transition-colors">Studio</a>
            <a href="#work" className="hover:text-cyan-300 transition-colors">Showcase</a>
            <a href="#services" className="hover:text-cyan-300 transition-colors">Services</a>
            <a href="#pricing" className="hover:text-cyan-300 transition-colors">Packages</a>
            <a href="#contact" className="hover:text-cyan-300 transition-colors">Contact</a>
          </nav>

          <a
            href="#contact"
            className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-[11px] sm:text-xs font-semibold uppercase text-white bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 hover:shadow-lg hover:shadow-cyan-500/20 hover:scale-105 transition-all"
          >
            Start Project
          </a>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="w-full flex-1">
        <HeroAndShowcase />
        <WorkAndServices />
        <PackagesAndContact />
      </main>

      {/* FOOTER */}
      <footer className="border-t border-purple-400/15 bg-[#060918] py-10 sm:py-12 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-6">

          <div>
            <p className="text-white font-semibold uppercase text-sm">
              Zeyvion Digital LLC
            </p>
            <p className="mt-1">
              30 N Gould St Ste R, Sheridan, WY 82801, USA
              {" "}•{" "}
              osama@zeyviondigital.com
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
            <Link href="/privacy-policy" className="hover:text-cyan-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-cyan-300 transition-colors">
              Terms of Service
            </Link>
            <Link href="/refund-policy" className="hover:text-cyan-300 transition-colors">
              Refund Policy
            </Link>
          </div>

          <p>
            © 2026 Zeyvion Digital LLC. All rights reserved.
          </p>
        </div>
      </footer>

    </div>
  );
}
