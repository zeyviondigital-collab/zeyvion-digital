
import Link from "next/link";
import { SiteHeader } from "./SiteHeader";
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

function TrustSection() {
  const commitments = [
    {
      number: "01",
      title: "Clarity before commitment",
      description: "You receive a clear project scope, agreed deliverables and pricing before work begins.",
      detail: "No unclear surprises",
    },
    {
      number: "02",
      title: "Visible progress",
      description: "Key milestones and review points help you understand what is being built and what comes next.",
      detail: "Communication at every stage",
    },
    {
      number: "03",
      title: "Quality before launch",
      description: "We review responsive layouts, forms, navigation and essential page details before handover.",
      detail: "A considered launch checklist",
    },
    {
      number: "04",
      title: "A proper handover",
      description: "Project completion includes a clear handover and support terms defined in your proposal.",
      detail: "Know what happens next",
    },
  ];

  return (
    <section id="why-zeyvion" className="relative overflow-hidden border-y border-white/10 bg-[#090d19] px-5 py-24 sm:px-8 lg:px-12">
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[140px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-purple-600/10 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
          <div>
            <span className="inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/[0.06] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.28em] text-cyan-200">The Zeyvion standard</span>
            <h2 className="mt-7 text-4xl font-light leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Trust is built into
              <span className="mt-2 block bg-gradient-to-r from-cyan-200 via-blue-300 to-purple-300 bg-clip-text font-semibold text-transparent">every step.</span>
            </h2>
          </div>
          <p className="max-w-2xl text-sm leading-8 text-slate-300 sm:text-base">
            Choosing a digital partner should feel clear, not uncertain. Our approach is designed around transparent expectations, thoughtful communication and a careful finish—so you know what you are investing in.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2">
          {commitments.map((item) => (
            <article key={item.number} className="group bg-[#0d1322] p-7 transition hover:bg-[#111b2d] sm:p-9">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-[0.25em] text-cyan-300">{item.number} / 04</span>
                <span className="h-px w-12 bg-gradient-to-r from-cyan-300/70 to-transparent transition-all group-hover:w-20" />
              </div>
              <h3 className="mt-7 text-xl font-semibold text-white sm:text-2xl">{item.title}</h3>
              <p className="mt-3 max-w-md text-sm leading-7 text-slate-300">{item.description}</p>
              <p className="mt-6 text-[9px] font-bold uppercase tracking-[0.2em] text-cyan-200/80">{item.detail}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.025] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="text-sm font-semibold text-white">Want to know exactly what your project includes?</p>
            <p className="mt-2 text-xs leading-6 text-slate-400">Explore package details or send us your brief before making a decision.</p>
          </div>
          <a href="#packages" className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full border border-cyan-300/35 px-6 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-300/10">View transparent packages <span className="ml-3">↗</span></a>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#080B18] text-zinc-100">
      <SiteHeader />

      <main>
        <HeroAndShowcase />

        <StudioSection />\n\n        <TrustSection />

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
            <p className="mt-2 text-sm text-zinc-400">
              Digital Innovation. Creative Excellence.
            </p>
          </div>

          <div className="text-sm text-zinc-400">
            © {new Date().getFullYear()} Zeyvion Digital LLC. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
