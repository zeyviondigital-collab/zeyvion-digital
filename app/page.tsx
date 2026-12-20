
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
        "Every project is built with attention to detail, performance, reliability, and long-term value.",
      icon: "◇",
    },
    {
      number: "03",
      title: "Client Focused",
      description:
        "We believe in clear communication, collaborative partnerships, and solutions built around your goals.",
      icon: "◎",
    },
  ];

  return (
    <section
      id="about-studio-section"
      className="scroll-mt-24 relative overflow-hidden bg-[#080B18] px-5 py-24 sm:px-8 lg:px-12"
    >
      <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-purple-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.3em] text-cyan-300">
            About Our Studio
          </span>

          <h2 className="mt-7 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            We Build Digital
            <span className="block bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500 bg-clip-text text-transparent">
              Experiences That Matter.
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-zinc-400 sm:text-lg">
            Zeyvion Digital is a creative digital studio focused on building
            modern websites, intelligent automation, powerful brands, and
            technology-driven business solutions.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {values.map((item) => (
            <div
              key={item.number}
              className="group rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:bg-white/[0.06]"
            >
              <div className="mb-7 flex items-center justify-between">
                <span className="text-sm font-bold tracking-widest text-cyan-400">
                  {item.number}
                </span>
                <span className="text-3xl text-purple-400 transition group-hover:scale-110">
                  {item.icon}
                </span>
              </div>

              <h3 className="mb-4 text-xl font-bold text-white">
                {item.title}
              </h3>

              <p className="leading-7 text-zinc-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-3xl border border-purple-400/20 bg-gradient-to-r from-purple-600/10 via-blue-600/10 to-cyan-500/10 p-8 text-center sm:p-12">
          <h3 className="text-2xl font-bold text-white sm:text-3xl">
            Your Vision. Our Digital Expertise.
          </h3>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-zinc-400">
            From the first idea to the final launch, we help businesses
            establish a stronger and smarter digital presence.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-flex rounded-full bg-gradient-to-r from-cyan-400 to-purple-600 px-8 py-4 font-bold text-white shadow-lg shadow-purple-500/20 transition hover:scale-105"
          >
            Start a Project
          </a>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#080B18] text-zinc-100">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080B18]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Link href="/" className="group flex items-center gap-2">
            <span className="text-2xl font-black tracking-tight text-white sm:text-3xl">
              Zeyvion
              <span className="bg-gradient-to-r from-cyan-300 to-purple-500 bg-clip-text text-transparent">
                Digital
              </span>
            </span>
            <span className="hidden rounded border border-cyan-400/30 px-2 py-1 text-[9px] font-bold tracking-widest text-cyan-300 sm:inline-block">
              LLC
            </span>
          </Link>

          <nav className="flex items-center gap-3 overflow-x-auto text-xs font-semibold text-zinc-300 sm:gap-6 sm:text-sm">
            <a
              href="#about-studio-section"
              className="whitespace-nowrap transition hover:text-cyan-300"
            >
              Studio
            </a>
            <a
              href="#work"
              className="whitespace-nowrap transition hover:text-cyan-300"
            >
              Work
            </a>
            <a
              href="#services"
              className="whitespace-nowrap transition hover:text-cyan-300"
            >
              Services
            </a>
            <a
              href="#packages"
              className="whitespace-nowrap transition hover:text-cyan-300"
            >
              Packages
            </a>
            <a
              href="#contact"
              className="whitespace-nowrap rounded-full bg-gradient-to-r from-cyan-400 to-purple-600 px-4 py-2 font-bold text-white transition hover:opacity-90 sm:px-5"
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main>
        <HeroAndShowcase />

        <StudioSection />

        <div id="work" className="scroll-mt-24">
          <WorkAndServices />
        </div>

        <div id="packages" className="scroll-mt-24">
          <PackagesAndContact />
        </div>
      </main>

      <footer className="border-t border-white/10 bg-[#050711] px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          <div>
            <Link href="/" className="text-2xl font-black text-white">
              Zeyvion
              <span className="bg-gradient-to-r from-cyan-300 to-purple-500 bg-clip-text text-transparent">
                Digital
              </span>
            </Link>
            <p className="mt-2 text-sm text-zinc-500">
              Digital Innovation. Creative Excellence.
            </p>
          </div>

          <div className="text-sm text-zinc-500">
            © {new Date().getFullYear()} Zeyvion Digital LLC. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
