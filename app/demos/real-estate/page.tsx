import ImmersiveVilla from "./ImmersiveVilla";
import Link from "next/link";

export const metadata = {
  title: "Zeyvion Estates | Immersive Luxury Property Concept",
  description: "Explore a premium real-estate website concept featuring an interactive 3D villa, curated property presentation and a refined enquiry journey by Zeyvion Digital.",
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

const properties = [
  {
    id: "01",
    name: "The Azure Residence",
    location: "Emirates Hills · Dubai",
    type: "Villa",
    beds: 5,
    baths: 6,
    area: "5,200 sq ft",
    price: "$2,450,000",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=90",
    tag: "Signature residence",
  },
  {
    id: "02",
    name: "Palm View Penthouse",
    location: "Palm Jumeirah · Dubai",
    type: "Apartment",
    beds: 3,
    baths: 4,
    area: "2,850 sq ft",
    price: "$1,180,000",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=90",
    tag: "New collection",
  },
  {
    id: "03",
    name: "The Courtyard Estate",
    location: "Saadiyat Island · Abu Dhabi",
    type: "Villa",
    beds: 4,
    baths: 5,
    area: "4,100 sq ft",
    price: "$1,760,000",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=90",
    tag: "Private collection",
  },
];

type SearchParams = { type?: string; location?: string };

export default function RealEstateDemo({
  searchParams,
}: {
  searchParams?: SearchParams;
}) {
  const selectedType = searchParams?.type ?? "Any property";
  const location = (searchParams?.location ?? "").toLowerCase().trim();
  const visibleProperties = properties.filter((property) => {
    const typeMatches = selectedType === "Any property" || property.type === selectedType;
    const locationMatches =
      !location ||
      property.location.toLowerCase().includes(location) ||
      property.name.toLowerCase().includes(location);
    return typeMatches && locationMatches;
  });

  return (
    <main className="min-h-screen overflow-hidden bg-[#080b18] text-white selection:bg-cyan-300/30">
      <div className="border-b border-white/10 bg-[#080b18]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400 sm:px-8">
          <span>Private property collection · Dubai & beyond</span>
          <span className="hidden text-cyan-300 sm:inline">A Zeyvion Digital concept experience</span>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080b18]/90 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <Link href="/demos/real-estate" className="group flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#d8bd8a]/40 bg-gradient-to-br from-[#d8bd8a]/20 to-purple-500/10 text-lg text-[#e8d3a6]">Z</span>
            <span>
              <span className="block text-sm font-semibold tracking-[0.2em] text-white">ZEYVION</span>
              <span className="mt-0.5 block text-[9px] tracking-[0.38em] text-[#d8bd8a]">ESTATES</span>
            </span>
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-9 text-xs font-medium text-slate-300 lg:flex">
            <a href="#collection" className="transition hover:text-[#e8d3a6]">The collection</a>
            <a href="#philosophy" className="transition hover:text-[#e8d3a6]">Our philosophy</a>
            <a href="#experience" className="transition hover:text-[#e8d3a6]">The experience</a>
            <a href="#client-notes" className="transition hover:text-[#e8d3a6]">Client notes</a>
          </nav>
          <Link href="/#contact" className="rounded-full border border-[#d8bd8a]/50 bg-[#d8bd8a]/[0.07] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#ead7b1] transition hover:border-cyan-300/60 hover:bg-cyan-300/10 hover:text-cyan-100">
            Private enquiry <span aria-hidden="true" className="ml-2">↗</span>
          </Link>
        </div>
      </header>

      <ImmersiveVilla />

      <section className="relative z-10 mx-auto -mt-8 max-w-6xl px-5 sm:px-8">
        <form action="/demos/real-estate#collection" method="get" className="grid gap-4 rounded-2xl border border-white/10 bg-[#111a2a]/95 p-5 shadow-[0_25px_90px_rgba(0,0,0,.45)] backdrop-blur-2xl sm:grid-cols-[1.1fr_.9fr_auto] sm:items-end sm:p-7">
          <label className="block text-[9px] font-bold uppercase tracking-[0.24em] text-slate-300">
            Preferred location
            <input name="location" defaultValue={searchParams?.location ?? ""} placeholder="Enter a city or community" className="mt-3 w-full border-b border-white/20 bg-transparent px-0 py-3 text-sm font-normal normal-case tracking-normal text-white placeholder:text-slate-500 outline-none transition focus:border-cyan-300" />
          </label>
          <label className="block text-[9px] font-bold uppercase tracking-[0.24em] text-slate-300">
            Residence type
            <select name="type" defaultValue={selectedType} className="mt-3 w-full border-b border-white/20 bg-[#111a2a] px-0 py-3 text-sm font-normal normal-case tracking-normal text-white outline-none transition focus:border-cyan-300">
              <option>Any property</option><option>Villa</option><option>Apartment</option>
            </select>
          </label>
          <button className="rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-8 py-4 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#07111d] transition hover:brightness-110 hover:shadow-[0_0_30px_rgba(34,211,238,.2)]">
            Find a residence <span aria-hidden="true" className="ml-2">→</span>
          </button>
        </form>
      </section>

      <section id="collection" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-28 sm:px-8">
        <div className="mb-14 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-cyan-300">The signature collection / 01</p>
            <h2 className="mt-5 max-w-2xl text-4xl font-light leading-tight tracking-tight sm:text-6xl">Spaces that speak<br /><span className="bg-gradient-to-r from-white via-[#e8d3a6] to-cyan-200 bg-clip-text font-semibold text-transparent">without saying a word.</span></h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-300">Explore a handpicked selection of architectural homes, each with its own character, atmosphere and sense of place.</p>
        </div>
        {visibleProperties.length ? (
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {visibleProperties.map((property) => (
              <article key={property.id} className="group overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#151e30] to-[#0d1422] transition duration-500 hover:-translate-y-2 hover:border-cyan-300/30 hover:shadow-[0_24px_65px_rgba(0,0,0,.35)]">
                <div className="relative h-72 overflow-hidden sm:h-80">
                  <div className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-110" style={{ backgroundImage: `url('${property.image}')` }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080b18]/80 via-transparent to-black/15" />
                  <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-[#080b18]/65 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#f0dfbd] backdrop-blur-xl">{property.tag}</span>
                  <span className="absolute bottom-5 right-5 rounded-full border border-white/20 bg-[#080b18]/65 px-4 py-2 text-xs font-semibold text-white backdrop-blur-xl">{property.price}</span>
                  <span className="absolute bottom-5 left-5 text-[9px] font-bold tracking-[0.25em] text-white/70">RESIDENCE / {property.id}</span>
                </div>
                <div className="p-6 sm:p-7">
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-cyan-200">{property.location}</p>
                  <h3 className="mt-3 text-2xl font-medium tracking-tight text-white">{property.name}</h3>
                  <div className="mt-6 grid grid-cols-3 gap-2 border-y border-white/10 py-5 text-center">
                    <div><p className="text-sm font-semibold text-white">{property.beds}</p><p className="mt-1 text-[8px] uppercase tracking-[0.16em] text-slate-400">Bedrooms</p></div>
                    <div><p className="text-sm font-semibold text-white">{property.baths}</p><p className="mt-1 text-[8px] uppercase tracking-[0.16em] text-slate-400">Bathrooms</p></div>
                    <div><p className="text-sm font-semibold text-white">{property.area}</p><p className="mt-1 text-[8px] uppercase tracking-[0.16em] text-slate-400">Area</p></div>
                  </div>
                  <a href="#enquire" className="mt-6 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#e8d3a6] transition group-hover:gap-5 group-hover:text-cyan-200">Request private details <span aria-hidden="true">↗</span></a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-12 text-center text-slate-300">No concept residences match your search. Try another location or select any property type.</div>
        )}
        <p className="mt-7 text-[10px] leading-6 text-slate-400">Demonstration only: property names, availability and pricing are illustrative portfolio content, not live listings or offers for sale.</p>
      </section>

      <section id="philosophy" className="relative overflow-hidden border-y border-white/10 bg-[#0d1422]">
        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-purple-600/15 blur-[130px]" />
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:items-center">
          <div className="relative min-h-[420px] overflow-hidden rounded-2xl border border-white/10">
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=90')" }} />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080b18]/70 via-transparent to-transparent" />
            <div className="absolute bottom-7 left-7">
              <p className="text-[9px] font-bold uppercase tracking-[0.28em] text-cyan-200">A sense of place</p>
              <p className="mt-2 text-2xl font-light text-white">Designed around you.</p>
            </div>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-cyan-300">The Zeyvion approach / 02</p>
            <h2 className="mt-5 text-4xl font-light leading-tight tracking-tight sm:text-5xl">More than a property.<br /><span className="font-semibold text-[#e8d3a6]">A personal perspective.</span></h2>
            <p className="mt-7 text-sm leading-8 text-slate-300">The right home is about more than its address. It is about the way a space feels, the details that matter and the life you imagine there. Our concept experience puts clarity, care and considered design at the centre of every interaction.</p>
            <div className="mt-9 space-y-5">
              <div className="flex gap-4 border-b border-white/10 pb-5"><span className="text-sm text-cyan-300">01</span><div><h3 className="text-sm font-semibold text-white">Thoughtfully curated</h3><p className="mt-1 text-xs leading-6 text-slate-400">A considered selection, not an endless catalogue.</p></div></div>
              <div className="flex gap-4 border-b border-white/10 pb-5"><span className="text-sm text-cyan-300">02</span><div><h3 className="text-sm font-semibold text-white">Personal by design</h3><p className="mt-1 text-xs leading-6 text-slate-400">A more human and attentive digital journey.</p></div></div>
              <div className="flex gap-4"><span className="text-sm text-cyan-300">03</span><div><h3 className="text-sm font-semibold text-white">Clarity at every step</h3><p className="mt-1 text-xs leading-6 text-slate-400">Useful information, clear choices and considered details.</p></div></div>
            </div>
          </div>
        </div>
      </section>


      <section id="client-notes" className="border-y border-white/10 bg-[#0d1422]">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-cyan-300">The experience, in their words / 04</p>
            <h2 className="mt-5 text-4xl font-light leading-tight tracking-tight text-white sm:text-6xl">Thoughtful service.<br /><span className="font-semibold text-[#e8d3a6]">Considered at every detail.</span></h2>
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-300">A premium property journey should feel personal, clear and effortless. These illustrative quotes demonstrate how verified client feedback could be presented once a real project has been completed.</p>
          </div>
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            <article className="rounded-2xl border border-white/10 bg-white/[0.035] p-7 sm:p-9">
              <p className="text-2xl tracking-[0.2em] text-[#e8d3a6]">★★★★★</p>
              <p className="mt-7 text-lg font-light leading-8 text-white">“The experience feels calm and considered. Every detail makes it easier to imagine the property as a home.”</p>
              <div className="mt-8 border-t border-white/10 pt-5"><p className="text-xs font-semibold text-white">Illustrative buyer profile</p><p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-slate-400">Sample feedback · Concept only</p></div>
            </article>
            <article className="rounded-2xl border border-[#d8bd8a]/30 bg-gradient-to-b from-[#d8bd8a]/[0.08] to-white/[0.025] p-7 sm:p-9">
              <p className="text-2xl tracking-[0.2em] text-[#e8d3a6]">★★★★★</p>
              <p className="mt-7 text-lg font-light leading-8 text-white">“A beautifully organised journey, with the right information presented at exactly the right moment.”</p>
              <div className="mt-8 border-t border-white/10 pt-5"><p className="text-xs font-semibold text-white">Illustrative seller profile</p><p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-slate-400">Sample feedback · Concept only</p></div>
            </article>
            <article className="rounded-2xl border border-white/10 bg-white/[0.035] p-7 sm:p-9">
              <p className="text-2xl tracking-[0.2em] text-[#e8d3a6]">★★★★★</p>
              <p className="mt-7 text-lg font-light leading-8 text-white">“The visual presentation captures the character of each residence without overwhelming the details.”</p>
              <div className="mt-8 border-t border-white/10 pt-5"><p className="text-xs font-semibold text-white">Illustrative investor profile</p><p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-slate-400">Sample feedback · Concept only</p></div>
            </article>
          </div>
          <p className="mt-7 text-center text-[10px] leading-6 text-slate-400">All quotes and profile labels above are fictional demonstration content, not endorsements or reviews from actual customers.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="grid gap-10 rounded-3xl border border-white/10 bg-[#111a2a] p-8 sm:p-12 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-cyan-300">A more personal approach / 05</p>
            <h2 className="mt-5 text-4xl font-light leading-tight text-white sm:text-5xl">People behind<br /><span className="font-semibold text-[#e8d3a6]">the experience.</span></h2>
            <p className="mt-6 text-sm leading-7 text-slate-300">A dedicated advisory team concept, designed to make every enquiry feel personal from the first conversation.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
              <div className="h-56 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=85')" }} />
              <div className="p-5"><p className="text-sm font-semibold text-white">Private Client Advisor</p><p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-[#e8d3a6]">Illustrative team profile</p></div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
              <div className="h-56 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=900&q=85')" }} />
              <div className="p-5"><p className="text-sm font-semibold text-white">Property Consultant</p><p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-[#e8d3a6]">Illustrative team profile</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#141d31] via-[#10182a] to-[#111026] p-8 shadow-[0_25px_80px_rgba(0,0,0,.25)] sm:p-14">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-cyan-300">The next step / 03</p>
              <h2 className="mt-5 text-4xl font-light leading-tight tracking-tight sm:text-6xl">A remarkable home<br />begins with <span className="font-semibold text-[#e8d3a6]">a conversation.</span></h2>
              <p className="mt-6 max-w-xl text-sm leading-7 text-slate-300">Tell us what you are looking for. This portfolio concept connects to the Zeyvion Digital enquiry experience.</p>
            </div>
            <Link href="/#contact" className="inline-flex items-center justify-center gap-4 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-8 py-4 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#07111d] transition hover:-translate-y-1 hover:shadow-[0_0_35px_rgba(34,211,238,.22)]">Enquire with Zeyvion <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <section id="enquire" className="border-t border-white/10 bg-[#080b18] px-5 py-12 text-center">
        <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-slate-400">A digital property experience concept by</p>
        <Link href="/" className="mt-3 inline-block text-lg font-bold tracking-tight text-white">Zeyvion<span className="bg-gradient-to-r from-cyan-300 to-purple-400 bg-clip-text text-transparent">Digital</span></Link>
        <div className="mt-5"><span className="inline-flex rounded-full border border-cyan-300/25 bg-cyan-300/[0.06] px-4 py-2 text-[9px] font-bold uppercase tracking-[0.2em] text-cyan-200">Concept Demo · Portfolio Experience</span></div>
        <p className="mt-4 text-[10px] text-slate-500">ZEYVION ESTATES is a fictional real-estate brand concept created to demonstrate design and development capabilities.</p>
        <Link href="/" className="mt-6 inline-block text-xs text-slate-300 transition hover:text-cyan-200">← Return to Zeyvion Digital</Link>
      </section>
    </main>
  );
}
