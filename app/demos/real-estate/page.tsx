import Link from "next/link";
import { ConceptBar } from "../ConceptBar";
import EstateCollection from "./EstateCollection";
import EstateHeader from "./EstateHeader";
import ImmersiveVilla from "./ImmersiveVilla";

export const metadata = {
  title: "Zeyvion Estates | Immersive Luxury Property Concept",
  description: "Explore a premium real-estate website concept featuring a photography-led interactive villa tour, curated property presentation and a refined enquiry journey by Zeyvion Digital.",
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: "Zeyvion Estates | Immersive Property Experience",
    description: "A luxury real-estate digital experience concept by Zeyvion Digital.",
    type: "website",
  },
};

export default function RealEstateDemo() {
  return (
    <main className="min-h-screen bg-[#090b0c] text-white selection:bg-[#d8bd8a]/30">
      <div className="border-b border-white/10 px-5 py-2.5 text-center text-sm text-white/65">
        <Link href="/portfolio" className="underline decoration-[#d8bd8a] underline-offset-4 hover:text-white">Concept demo by Zeyvion Digital</Link>
      </div>
      <EstateHeader />
      <ImmersiveVilla />
      <EstateCollection />

      <section id="philosophy" className="relative overflow-hidden border-y border-white/10 bg-[#10100e]">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:items-center">
          <div className="relative min-h-[420px] overflow-hidden">
            <div className="absolute inset-0 bg-cover bg-center bg-[#1d1b17]" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85')" }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-7 left-7">
              <p className="text-sm text-[#e8d3a6]">A sense of place</p>
              <p className="mt-2 text-2xl font-light text-white">Designed around you.</p>
            </div>
          </div>
          <div>
            <h2 className="mt-5 text-4xl font-light leading-tight tracking-tight sm:text-5xl">More than a property.<br /><span className="font-semibold text-[#e8d3a6]">A personal perspective.</span></h2>
            <p className="mt-7 text-base leading-8 text-white/75">The right home is about more than its address. It is about the way a space feels, the details that matter and the life you imagine there. Our concept experience puts clarity, care and considered design at the centre of every interaction.</p>
            <div className="mt-9 space-y-5">
              <div className="flex gap-4 border-b border-white/10 pb-5"><div><h3 className="text-sm font-semibold text-white">Thoughtfully curated</h3><p className="mt-1 text-sm leading-6 text-white/65">A considered selection, not an endless catalogue.</p></div></div>
              <div className="flex gap-4 border-b border-white/10 pb-5"><div><h3 className="text-sm font-semibold text-white">Personal by design</h3><p className="mt-1 text-sm leading-6 text-white/65">A more human and attentive digital journey.</p></div></div>
              <div className="flex gap-4"><div><h3 className="text-sm font-semibold text-white">Clarity at every step</h3><p className="mt-1 text-sm leading-6 text-white/65">Useful information, clear choices and considered details.</p></div></div>
            </div>
          </div>
        </div>
      </section>


      <section id="client-notes" className="border-y border-white/10 bg-[#0b0e12]">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
            <div>
              <h2 className="mt-5 text-4xl font-light leading-tight tracking-tight text-white sm:text-6xl">Quiet confidence.<br /><span className="font-semibold text-[#e8d3a6]">Exceptional detail.</span></h2>
            </div>
            <p className="max-w-xl text-base leading-8 text-white/75">A considered property experience is built around clarity, discretion and a genuine appreciation for architecture. Every part of this concept is designed to make discovery feel effortless, from the first impression to a private conversation.</p>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            <article className="border-t border-[#d8bd8a]/50 bg-white/[0.025] p-7 sm:p-8">
              <span className="text-sm text-[#d8bd8a]">Discover</span>
              <h3 className="mt-6 text-xl font-light text-white">A curated perspective</h3>
              <p className="mt-3 text-sm leading-7 text-white/65">Explore a focused selection of distinctive residences, presented with space to appreciate their character.</p>
            </article>
            <article className="border-t border-[#d8bd8a]/50 bg-white/[0.025] p-7 sm:p-8">
              <span className="text-sm text-[#d8bd8a]">Understand</span>
              <h3 className="mt-6 text-xl font-light text-white">Details with purpose</h3>
              <p className="mt-3 text-sm leading-7 text-white/65">Essential property information is organised clearly, helping visitors make informed next steps.</p>
            </article>
            <article className="border-t border-[#d8bd8a]/50 bg-white/[0.025] p-7 sm:p-8">
              <span className="text-sm text-[#d8bd8a]">Connect</span>
              <h3 className="mt-6 text-xl font-light text-white">A private conversation</h3>
              <p className="mt-3 text-sm leading-7 text-white/65">A direct enquiry path keeps the experience personal, considered and straightforward.</p>
            </article>
          </div>
        </div>
      </section>

      <ConceptBar slug="modern-estate" />
      <p className="px-5 py-6 text-center text-sm text-white/50">Zeyvion Estates is a fictional brand created to demonstrate design and development.</p>
    </main>
  );
}
