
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
  const steps = [
    { number: "01", title: "Understand", description: "We learn about your business, audience, goals and the problem your project needs to solve." },
    { number: "02", title: "Define", description: "You receive a clear scope, deliverables, timeline and quotation to review before work begins." },
    { number: "03", title: "Create", description: "We develop the agreed experience and share progress at the review points set for your project." },
    { number: "04", title: "Review & launch", description: "We check the agreed pages and functionality, address feedback and prepare the handover." },
  ];

  const principles = [
    { title: "Clear scope", description: "Know what is included, what is optional and what falls outside the agreed scope." },
    { title: "Transparent costs", description: "Understand project fees and any separate third-party costs before approving the work." },
    { title: "Responsive by design", description: "Layouts are planned for mobile, tablet and desktop—not just one screen size." },
    { title: "Direct communication", description: "Discuss your project with the team and keep decisions and next steps clear." },
  ];

  return (
    <section id="why-zeyvion" className="relative isolate overflow-hidden border-y border-white/10 bg-[#080b16] px-5 py-24 sm:px-8 lg:px-12">
      <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-cyan-500/[0.08] blur-[140px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-violet-600/[0.09] blur-[140px]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[1fr_.8fr] lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[0.06] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.26em] text-cyan-200">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" /> The Zeyvion approach
            </span>
            <h2 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
              A better digital partner starts with
              <span className="mt-2 block bg-gradient-to-r from-cyan-200 via-blue-300 to-violet-300 bg-clip-text text-transparent">a clearer process.</span>
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-8 text-slate-300 sm:text-base">
            Trust should come from knowing who you are working with, what you are paying for and what happens next. We make those details part of the project—not an afterthought.
          </p>
        </div>

        <div className="journey-track mt-14">
          <div className="journey-rail" aria-hidden="true">
            {steps.map((step) => (
              <div key={step.number} className="journey-rail-step">
                <span>{step.number}</span>
              </div>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <details
                key={step.number}
                open={index === 0}
                className="journey-reveal group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] transition duration-500 hover:-translate-y-1 hover:border-cyan-200/50 hover:bg-white/[0.06] hover:shadow-[0_18px_55px_-30px_rgba(34,211,238,0.45)] open:border-cyan-200/30 open:bg-cyan-200/[0.045] sm:p-1"
              >
                <summary className="flex min-h-[210px] cursor-pointer list-none flex-col p-6 sm:p-7 [&::-webkit-details-marker]:hidden">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-[0.22em] text-cyan-200">{step.number} / 04</span>
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-lg text-cyan-100 transition duration-500 group-open:rotate-45 group-open:border-cyan-200/50 group-open:bg-cyan-200/10">+</span>
                  </div>
                  <h3 className="mt-8 text-xl font-semibold text-white">{step.title}</h3>
                  <span className="mt-auto pt-4 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 transition-colors group-open:text-cyan-100">Select to explore</span>
                </summary>
                <div className="px-6 pb-7 sm:px-7">
                  <div className="mb-4 h-px w-full bg-gradient-to-r from-cyan-200/40 to-transparent" />
                  <p className="text-sm leading-7 text-slate-300">{step.description}</p>
                </div>
              </details>
            ))}
          </div>
        </div>

        <div className="mt-20 grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-violet-200">Built around your confidence</p>
            <h3 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">The details that make working together easier.</h3>
            <p className="mt-5 text-sm leading-7 text-slate-300">A professional experience is more than a polished screen. It is clear expectations, thoughtful execution and a handover that explains what comes next.</p>
            <a href="#contact" className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#090d19] transition hover:bg-cyan-100">Talk about your project <span className="ml-3">↗</span></a>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {principles.map((item, index) => (
              <div key={item.title} className="rounded-2xl border border-white/10 bg-[#0d1322]/90 p-6">
                <span className="text-[10px] font-bold tracking-[0.2em] text-violet-200">0{index + 1} / PRINCIPLE</span>
                <h4 className="mt-4 text-lg font-semibold text-white">{item.title}</h4>
                <p className="mt-2 text-sm leading-7 text-slate-300">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 overflow-hidden rounded-3xl border border-cyan-200/20 bg-gradient-to-r from-cyan-300/[0.09] via-blue-400/[0.07] to-violet-400/[0.09] p-7 sm:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-cyan-100">Explore our design direction</span>
              <h3 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">See a concept experience in action.</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">Our showcase includes concept demonstrations created to illustrate design and functionality. They are examples of our approach, not claimed client projects or customer results.</p>
            </div>
            <a href="/demos/real-estate" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full border border-white/30 bg-black/20 px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] text-white transition hover:border-cyan-100 hover:bg-black/35">View concept demo <span className="ml-3">↗</span></a>
          </div>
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

        <StudioSection />

        <TrustSection />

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
