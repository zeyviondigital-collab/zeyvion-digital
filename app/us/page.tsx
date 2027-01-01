import type { Metadata } from "next";
import Image from "next/image";
import { concepts } from "../portfolio/concepts";
import { US_MESSAGE } from "../whatsapp";
import { WhatsAppButton } from "../WhatsAppButton";
import { AudiencePicker } from "./AudiencePicker";
import { ConsultationForm } from "./ConsultationForm";
import { SapphireGem } from "./SapphireGem";
import { UsFooter } from "./UsFooter";
import { UsHeader } from "./UsHeader";
import { COSTS, FAQS, PACKAGES, SERVICE_GROUPS } from "./services";

const title = "Websites, Software & Marketing for US Small Businesses";
const description = "One remote team for websites, Shopify stores, custom software, AI automation, local SEO, and ads. Serving Dallas and businesses across the US. Book a free consultation.";
const url = "https://www.zeyviondigital.com/us";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/us" },
  openGraph: { type: "website", siteName: "Zeyvion Digital", locale: "en_US", title: `${title} | Zeyvion Digital`, description, url, images: ["/opengraph-image.jpg"] },
  twitter: { card: "summary_large_image", title: `${title} | Zeyvion Digital`, description, images: ["/opengraph-image.jpg"] },
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Zeyvion Digital",
  legalName: "Zeyviondigital LLC",
  url: "https://www.zeyviondigital.com",
  email: "osama@zeyviondigital.com",
  address: { "@type": "PostalAddress", streetAddress: "30 N Gould St Ste R", addressLocality: "Sheridan", addressRegion: "WY", postalCode: "82801", addressCountry: "US" },
};

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#demos", label: "Demos" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faqs", label: "FAQs" },
];

/** The shared portfolio text uses British spelling. */
const american = (text: string) => text.replace("enquiry", "inquiry").replace("colour", "color");

const Gem = () => <svg viewBox="0 0 12 12" className="mt-[7px] h-2.5 w-2.5 shrink-0" aria-hidden="true"><path d="M6 0l6 6-6 6-6-6z" fill="#29D9FF" /></svg>;

export default function UsPage() {
  return (
    <div className="us-page min-h-screen bg-[#050716] text-slate-100">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      <UsHeader links={LINKS} cta="Book a Free Consultation" shortCta="Free consult" home="/us" />
      <main>
        <section className="relative isolate overflow-hidden px-5 pb-16 pt-10 sm:px-8 sm:pt-16 lg:px-12 lg:pb-24 lg:pt-14">
          <SapphireGem className="pointer-events-none absolute -right-16 top-0 -z-10 w-72 opacity-25 sm:w-96 lg:hidden" />
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center">
            <div>
              <h1 className="text-[2.5rem] font-semibold leading-[1.04] tracking-[-0.045em] text-white sm:text-6xl xl:text-7xl"><span className="block">One Partner.</span> Every Digital Possibility.</h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">Websites, online stores, software, and marketing for small businesses, contractors, and retailers in Dallas and across the US. Our team works with you remotely.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contact" className="us-btn us-btn-primary !px-7">Book a Free Consultation</a>
                <a href="#demos" className="us-btn us-btn-glass !px-7">Explore Live Demos</a>
              </div>
              <p className="mt-6 text-[15px] leading-6 text-slate-300">Websites start at $499. You approve a written quote before work begins.</p>
            </div>
            <div className="relative lg:pt-32">
              <SapphireGem className="pointer-events-none absolute left-1/2 top-[-34px] hidden w-[27rem] -translate-x-1/2 lg:block" />
              <AudiencePicker />
            </div>
          </div>
        </section>

        <section id="services" className="us-section border-t border-white/10 bg-[#080D20]">
          <div className="mx-auto max-w-7xl">
            <h2 className="us-h2">Everything your business needs online</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">Start with one service and add others when you need them. All prices are starting prices in US dollars.</p>
            <div className="mt-12 space-y-14">
              {SERVICE_GROUPS.map((group) => (
                <div key={group.title} className="grid gap-x-12 gap-y-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]">
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight text-white">{group.title}</h3>
                    <p className="mt-2 max-w-sm text-base leading-7 text-slate-300">{group.text}</p>
                  </div>
                  <ul className="grid gap-x-10 sm:grid-cols-2">
                    {group.items.map((item) => (
                      <li key={item.name} className="border-t border-white/15">
                        <a href="#contact" data-service={item.name} className="group block h-full py-5">
                          <b className="text-lg font-semibold text-white group-hover:text-[#9DEBFF]">{item.name}</b>
                          <span className="mt-1.5 block text-[15px] leading-6 text-slate-300">{item.text}</span>
                          <span className="mt-2 block text-[15px] font-semibold text-[#9DEBFF]">{item.price}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="demos" className="us-section">
          <div className="mx-auto max-w-7xl">
            <h2 className="us-h2">Try our live demos</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">These are working concepts for made-up businesses, not client projects. Open one and click around.</p>
            <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-6">
              {concepts.map((item, index) => (
                <li key={item.slug} className={index < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
                  <a href={item.href} tabIndex={-1} aria-hidden="true" className="block overflow-hidden rounded-2xl border border-[#a0cdff]/20">
                    <Image src={`/concept-shots/${item.slug}-desktop.jpg`} alt="" width={1440} height={780} sizes={index < 2 ? "(min-width: 1024px) 610px, (min-width: 640px) 46vw, 90vw" : "(min-width: 1024px) 400px, (min-width: 640px) 46vw, 90vw"} className="h-auto w-full" />
                  </a>
                  <p className="mt-4 text-sm font-semibold text-[#9DEBFF]">Concept demo: {item.category}</p>
                  <h3 className="mt-1 text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-6 text-slate-300">{american(item.solution)}</p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <a href={item.href} className="us-btn us-btn-glass" aria-label={`Open demo: ${item.title}`}>Open demo</a>
                    {item.walk && <a href={item.walk} className="us-btn us-btn-glass" aria-label={`3D walk-through: ${item.title}`}>3D walk-through</a>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="pricing" className="us-section border-y border-white/10 bg-[#080D20]">
          <div className="mx-auto max-w-7xl">
            <h2 className="us-h2">Website packages</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">Starting prices in US dollars for our work. Hosting, domain, and paid tools are separate.</p>
            <div className="mt-10 grid gap-5 lg:grid-cols-3 lg:gap-6">
              {PACKAGES.map((item) => (
                <div key={item.name} className={"us-glass flex flex-col p-6 sm:p-8 " + (item.recommended ? "us-glass-featured" : "")}>
                  <h3 className="text-2xl font-semibold tracking-tight text-white">{item.name}</h3>
                  <p className="mt-2 text-[15px] leading-6 text-slate-200">{item.bestFor}</p>
                  <p className="mt-6"><span className="block text-sm text-slate-200">Starting at</span><span className="text-5xl font-bold tracking-[-0.045em] text-white tabular-nums">{item.price}</span></p>
                  <ul className="mt-6 grid gap-3 border-t border-white/15 pt-6 text-[15px] leading-6 text-slate-200">{item.includes.map((line) => <li key={line} className="flex gap-3"><Gem />{line}</li>)}<li className="flex gap-3"><Gem />Ready in {item.timeline}</li></ul>
                  <p className="mb-8 mt-6 text-sm leading-6 text-slate-300">{item.scope}{item.example && <> <a href={item.example} className="text-[#9DEBFF] underline underline-offset-4">See an example</a></>}</p>
                  <a href="#contact" data-service={`${item.name} - ${item.price}`} aria-label={`Ask about this package: ${item.name}`} className={"us-btn mt-auto " + (item.recommended ? "us-btn-primary" : "us-btn-glass")}>Ask about this package</a>
                </div>
              ))}
            </div>
            <p className="mt-8 text-base leading-7 text-slate-300">Need a store repair, a redesign, or a larger store? <a href="/us/ecommerce-solutions" className="text-[#9DEBFF] underline underline-offset-4">See store repair and e-commerce packages</a></p>
            <h3 className="mt-16 text-2xl font-semibold tracking-tight text-white sm:text-3xl">How costs, timing, and support work</h3>
            <dl className="mt-6 grid gap-x-12 lg:grid-cols-2">
              {COSTS.map(([term, text]) => <div key={term} className="border-t border-white/15 py-5"><dt className="font-semibold text-white">{term}</dt><dd className="mt-1 text-base leading-7 text-slate-300">{text}</dd></div>)}
            </dl>
          </div>
        </section>

        <section id="faqs" className="us-section">
          <div className="mx-auto max-w-4xl">
            <h2 className="us-h2">Common questions</h2>
            <div className="mt-8 divide-y divide-white/15 border-y border-white/15">
              {FAQS.map(([question, answer]) => (
                <details key={question} className="group">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-4 text-lg font-medium text-white [&::-webkit-details-marker]:hidden">{question}<span aria-hidden="true" className="text-2xl font-light text-[#29D9FF] transition group-open:rotate-45">+</span></summary>
                  <p className="max-w-2xl pb-6 text-base leading-7 text-slate-300">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="us-section border-t border-white/10 bg-[#080D20]">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
            <div>
              <h2 className="us-h2">Book a free consultation</h2>
              <p className="mt-4 max-w-md text-lg leading-8 text-slate-200">Tell us what you need. We&apos;ll reply with next steps, and you decide from there.</p>
              <address className="mt-8 text-base not-italic leading-8 text-slate-300">
                <b className="font-semibold text-white">Zeyviondigital LLC</b><br />
                <a className="text-[#9DEBFF] underline underline-offset-4" href="mailto:osama@zeyviondigital.com">osama@zeyviondigital.com</a><br />
                WhatsApp: <a className="text-[#9DEBFF] underline underline-offset-4" href="https://wa.me/13073461753" target="_blank" rel="noopener noreferrer">+1 (307) 346-1753</a><br />
                Registered address: 30 N Gould St Ste R, Sheridan, WY 82801
              </address>
            </div>
            <ConsultationForm />
          </div>
        </section>
      </main>
      <UsFooter />
      <WhatsAppButton message={US_MESSAGE} compact />
    </div>
  );
}
