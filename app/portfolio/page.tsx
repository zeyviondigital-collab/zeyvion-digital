import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "../SiteHeader";

const concepts = [
  {
    number: "01",
    category: "REAL ESTATE EXPERIENCE",
    title: "The Modern Estate",
    description: "An editorial property experience with immersive photography, an interactive villa tour and considered enquiry flow.",
    image: "/website-project.png",
    href: "/demos/real-estate",
    action: "Explore live concept",
    live: true,
    tags: ["Property", "Immersive tour", "Responsive"],
  },
  {
    number: "02",
    category: "E-COMMERCE",
    title: "Commerce, considered.",
    description: "A premium online-store direction focused on product discovery, clear product information and a friction-aware shopping journey.",
    image: "/ecommerce.png",
    href: "/demos/ecommerce",
    action: "Explore live concept",
    live: true,
    tags: ["Online store", "Product UX", "Conversion"],
  },
  {
    number: "03",
    category: "SAAS & DASHBOARDS",
    title: "Clarity in every metric.",
    description: "A dashboard concept for bringing operational data, useful insights and everyday workflows into one calm interface.",
    image: "/software-solutions.png",
    href: "/demos/saas-dashboard",
    action: "Explore live concept",
    live: true,
    tags: ["SaaS", "Analytics", "Dashboard UX"],
  },
  {
    number: "04",
    category: "AI & AUTOMATION",
    title: "Workflows that work smarter.",
    description: "An AI-enabled business automation concept showing how repetitive tasks and customer touchpoints can be made more efficient.",
    image: "/ai-automation.png",
    href: "/demos/ai-automation",
    action: "Explore live concept",
    live: true,
    tags: ["AI workflows", "Automation", "Business systems"],
  },
  {
    number: "05",
    category: "BRAND IDENTITY",
    title: "A distinctive visual voice.",
    description: "A brand identity direction bringing together visual language, typography and consistent digital applications.",
    image: "/branding.png",
    href: "/demos/brand-identity",
    action: "Explore live concept",
    live: true,
    tags: ["Identity", "Art direction", "Digital design"],
  },
];

export const metadata = {
  title: "Portfolio & Concept Projects | Zeyvion Digital",
  description: "Explore selected concept work from Zeyvion Digital across web experiences, commerce, SaaS, AI automation and brand identity.",
};

export default function PortfolioPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050716] text-white">
      <SiteHeader />
      <section className="relative isolate overflow-hidden border-b border-white/10 px-4 pb-16 pt-20 sm:px-6 sm:pb-24 sm:pt-28">
        <div className="pointer-events-none absolute -right-32 -top-24 h-[30rem] w-[30rem] rounded-full bg-[#5146E8]/20 blur-[130px]" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 h-[28rem] w-[28rem] rounded-full bg-[#29D9FF]/10 blur-[130px]" />
        <div className="relative mx-auto max-w-7xl">
          <Link href="/" className="text-xs font-semibold uppercase tracking-[.22em] text-[#29D9FF] transition hover:text-white">← Back to studio</Link>
          <div className="mt-12 grid items-end gap-8 lg:grid-cols-[1.2fr_.8fr]">
            <div>
              <span className="inline-flex rounded-full border border-[#29D9FF]/25 bg-[#29D9FF]/[.07] px-4 py-2 text-[10px] font-semibold uppercase tracking-[.22em] text-[#B8E9FF]">Selected concept work</span>
              <h1 className="mt-7 max-w-4xl text-5xl font-light leading-[1.02] tracking-[-.06em] sm:text-7xl lg:text-8xl">Ideas made <span className="block bg-gradient-to-r from-[#E7F7FF] via-[#29D9FF] to-[#8B43FF] bg-clip-text font-semibold text-transparent">tangible.</span></h1>
            </div>
            <div className="max-w-xl lg:justify-self-end">
              <p className="text-base leading-8 text-white/65 sm:text-lg">A closer look at the digital experiences and creative directions we build. Explore the live concept, then discover the kinds of solutions we can shape around your business.</p>
              <p className="mt-5 text-xs leading-6 text-white/40">Transparency note: these are Zeyvion Digital concept projects and demonstrations, not claims of completed client engagements or client results.</p>
            </div>
          </div>
          <div className="mt-14 flex flex-wrap gap-3">
            <span className="rounded-full border border-white/10 bg-white/[.04] px-4 py-2 text-xs text-white/65">Web experiences</span>
            <span className="rounded-full border border-white/10 bg-white/[.04] px-4 py-2 text-xs text-white/65">E-commerce</span>
            <span className="rounded-full border border-white/10 bg-white/[.04] px-4 py-2 text-xs text-white/65">SaaS & dashboards</span>
            <span className="rounded-full border border-white/10 bg-white/[.04] px-4 py-2 text-xs text-white/65">AI automation</span>
            <span className="rounded-full border border-white/10 bg-white/[.04] px-4 py-2 text-xs text-white/65">Brand identity</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[.28em] text-[#29D9FF]">The collection</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Concepts with a purpose.</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-white/50">Each direction is designed around a real business need: clarity, usability, performance and trust.</p>
        </div>

        <div className="grid gap-7 md:grid-cols-2">
          {concepts.map((item) => (
            <article key={item.number} className="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-[#111B3A] to-[#080B20] transition duration-500 hover:-translate-y-1 hover:border-[#29D9FF]/35 hover:shadow-[0_24px_80px_rgba(41,217,255,.08)]">
              <div className="relative aspect-[16/9] overflow-hidden bg-[#080B20]">
                <Image src={item.image} alt={item.title + " concept visual"} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain p-3 transition duration-700 group-hover:scale-[1.025]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050716]/80 via-transparent to-transparent" />
                <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-[#050716]/70 px-3 py-2 text-[9px] font-semibold tracking-[.18em] text-white/80 backdrop-blur-xl">{item.category}</span>
                <span className="absolute bottom-5 right-5 flex items-center gap-3 rounded-full border border-white/20 bg-[#050716]/65 px-4 py-2.5 text-[10px] font-semibold tracking-[.22em] text-white/85 shadow-[0_8px_30px_rgba(0,0,0,.25)] backdrop-blur-xl"><span className="text-[#29D9FF]">{item.number}</span><span className="h-3 w-px bg-white/25" /><span className="text-white/45">0{concepts.length} COLLECTION</span></span>
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap gap-2">{item.tags.map(tag => <span key={tag} className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] text-white/45">{tag}</span>)}</div>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">{item.title}</h3>
                <p className="mt-3 max-w-xl text-sm leading-7 text-white/55">{item.description}</p>
                <div className="mt-7 border-t border-white/10 pt-5">
                  {item.live ? (
                    <Link href={item.href} className="inline-flex min-h-11 items-center rounded-full bg-gradient-to-r from-[#E7F7FF] to-[#29D9FF] px-5 text-xs font-bold text-[#06101c] transition hover:shadow-[0_0_28px_rgba(41,217,255,.22)]">{item.action} ↗</Link>
                  ) : (
                    <span className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-5 text-xs font-semibold text-white/45">Concept direction · Preview soon</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10 bg-gradient-to-r from-[#101A39] via-[#0B1128] to-[#11102c] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 md:flex-row md:items-center">
          <div><p className="text-[10px] font-semibold uppercase tracking-[.25em] text-[#29D9FF]">Have something in mind?</p><h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Let’s shape your next digital move.</h2><p className="mt-3 max-w-xl text-sm leading-7 text-white/55">Tell us what your business needs. We’ll discuss the scope, priorities and a clear way forward.</p></div>
          <Link href="/#contact" className="lux-button lux-button-gold min-h-12 shrink-0">Start a conversation ↗</Link>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#050716] px-4 py-8 sm:px-6">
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
    </main>
  );
}
