"use client";
import Link from "next/link";
import { HeroAndShowcase } from "./HeroAndShowcase";
import { WorkAndServices } from "./WorkAndServices";
import { PackagesAndContact } from "./Sections";

function StudioSection() {
  const values = [
    {
      number: "01",
      title: "Innovation First",
      description:
        "We embrace modern technologies and creative thinking to develop smarter digital solutions.",
      icon: "✦",
    },
    {
      number: "02",
      title: "Quality Driven",
      description:
        "We focus on thoughtful design, reliable development and meaningful digital experiences.",
      icon: "◇",
    },
    {
      number: "03",
      title: "Client Focused",
      description:
        "Every project starts with understanding your goals and building around your business needs.",
      icon: "◎",
    },
    {
      number: "04",
      title: "Future Ready",
      description:
        "We create scalable digital experiences designed to support your business as it grows.",
      icon: "↗",
    },
  ];

  return (
    <section
      id="studio"
      className="relative scroll-mt-24 overflow-hidden border-y border-purple-400/15 bg-gradient-to-b from-[#0D1228] via-[#080B18] to-[#10102A] py-20 sm:py-28"
    >
      <div className="absolute -top-20 left-0 h-80 w-80 rounded-full bg-purple-600/20 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[150px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-xs uppercase tracking-[0.35em] text-cyan-300 mb-4">
            About Our Studio
          </p>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight">
            We Build Digital.
            <br />
            <span className="bg-gradient-to-r from-purple-300 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
              We Create Possibilities.
            </span>
          </h2>

          <p className="mt-6 text-sm sm:text-base text-slate-300 leading-relaxed">
            Zeyvion Digital LLC is a digital solutions studio focused on
            bringing technology, creativity and business strategy together.
            We help businesses build a stronger digital presence through
            modern websites, intelligent automation and creative digital
            experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center mt-16 sm:mt-20">
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-purple-600/20 via-blue-500/10 to-cyan-500/20 blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl border border-purple-400/25 bg-gradient-to-br from-[#171B3A] to-[#0D142B] p-8 sm:p-10 min-h-[330px] flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-400/10 blur-[80px] rounded-full" />

              <div className="relative">
                <span className="text-xs tracking-[0.3em] text-cyan-300 uppercase">
                  Our Philosophy
                </span>

                <h3 className="text-3xl sm:text-4xl font-bold text-white mt-6 leading-tight">
                  Technology with
                  <br />
                  <span className="text-cyan-300">Purpose.</span>
                  <br />
                  Creativity with
                  <br />
                  <span className="text-purple-300">Direction.</span>
                </h3>
              </div>

              <div className="relative mt-10 pt-6 border-t border-white/10 flex justify-between items-center">
                <span className="text-xs text-slate-400 tracking-widest">
                  ZEYVION DIGITAL LLC
                </span>
                <span className="text-2xl text-cyan-300">✦</span>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-purple-300">
                Who We Are
              </p>

              <h3 className="text-2xl sm:text-3xl font-bold text-white mt-3">
                A Creative Partner for Your Digital Journey.
              </h3>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mt-4">
                We combine web development, AI-powered automation,
                user experience design and digital creativity to help
                businesses move forward in an evolving digital world.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-6">
                <span className="text-2xl text-cyan-300">◎</span>
                <h4 className="text-lg font-bold text-white mt-4">
                  Our Mission
                </h4>
                <p className="text-sm text-slate-400 leading-relaxed mt-2">
                  To make modern digital solutions more accessible,
                  effective and valuable for businesses.
                </p>
              </div>

              <div className="rounded-2xl border border-purple-400/20 bg-purple-400/5 p-6">
                <span className="text-2xl text-purple-300">✧</span>
                <h4 className="text-lg font-bold text-white mt-4">
                  Our Vision
                </h4>
                <p className="text-sm text-slate-400 leading-relaxed mt-2">
                  To create meaningful digital experiences that
                  inspire innovation and long-term growth.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 sm:mt-28">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">
              What Makes Us Different
            </p>

            <h3 className="text-2xl sm:text-4xl font-bold text-white mt-4">
              Our Core Values.
            </h3>

            <p className="text-sm text-slate-400 mt-3 max-w-xl mx-auto">
              The principles behind every digital experience we create.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((value) => (
              <div
                key={value.number}
                className="group rounded-2xl border border-purple-400/20 bg-gradient-to-br from-[#171B36] to-[#0E1428] p-7 hover:border-cyan-400/50 hover:-translate-y-2 hover:shadow-xl hover:shadow-purple-900/20 transition-all duration-300"
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs tracking-widest text-slate-500">
                    {value.number}
                  </span>

                  <span className="text-3xl text-cyan-300 group-hover:text-purple-300 transition">
                    {value.icon}
                  </span>
                </div>

                <h4 className="text-lg font-bold text-white mt-8 group-hover:text-cyan-300 transition">
                  {value.title}
                </h4>

                <p className="text-sm text-slate-400 leading-relaxed mt-3">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 rounded-3xl border border-cyan-400/25 bg-gradient-to-r from-purple-700/25 via-blue-700/20 to-cyan-600/20 p-8 sm:p-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">
              Let's Work Together
            </p>

            <h3 className="text-2xl sm:text-3xl font-bold text-white mt-3">
              Have an Idea? Let's Build It.
            </h3>

            <p className="text-sm text-slate-300 mt-2">
              Turn your next digital idea into something meaningful.
            </p>
          </div>

          <a
            href="#contact"
            className="px-7 py-4 rounded-full bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-white text-sm font-bold hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
          >
            Let's Talk →
          </a>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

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
            <button
              type="button"
              onClick={() => scrollToSection("studio")}
              className="hover:text-cyan-300 transition-colors"
            >
              Studio
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("work")}
              className="hover:text-cyan-300 transition-colors"
            >
              Showcase
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("services")}
              className="hover:text-cyan-300 transition-colors"
            >
              Services
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("pricing")}
              className="hover:text-cyan-300 transition-colors"
            >
              Packages
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="hover:text-cyan-300 transition-colors"
            >
              Contact
            </button>
          </nav>

          <button
            type="button"
            onClick={() => scrollToSection("contact")}
            className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-[11px] sm:text-xs font-semibold uppercase text-white bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 hover:shadow-lg hover:shadow-cyan-500/20 hover:scale-105 transition-all"
          >
            Start Project
          </button>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="w-full flex-1">
        <HeroAndShowcase />
        <StudioSection />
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
