import Link from "next/link";

const properties = [
  {
    id: "01",
    name: "The Azure Residence",
    location: "Dubai, United Arab Emirates",
    type: "Villa",
    beds: 5,
    baths: 6,
    area: "5,200 sq ft",
    price: "$2,450,000",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85",
    tag: "Featured",
  },
  {
    id: "02",
    name: "Palm View Penthouse",
    location: "Palm Jumeirah, Dubai",
    type: "Apartment",
    beds: 3,
    baths: 4,
    area: "2,850 sq ft",
    price: "$1,180,000",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
    tag: "New listing",
  },
  {
    id: "03",
    name: "The Courtyard Estate",
    location: "Abu Dhabi, UAE",
    type: "Villa",
    beds: 4,
    baths: 5,
    area: "4,100 sq ft",
    price: "$1,760,000",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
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
  const location = (searchParams?.location ?? "").toLowerCase();
  const visibleProperties = properties.filter((property) => {
    const typeMatches = selectedType === "Any property" || property.type === selectedType;
    const locationMatches =
      !location ||
      property.location.toLowerCase().includes(location) ||
      property.name.toLowerCase().includes(location);
    return typeMatches && locationMatches;
  });

  return (
    <main className="min-h-screen bg-[#0b111b] text-white">
      <div className="border-b border-white/10 bg-[#0b111b]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <Link href="/demos/real-estate" className="text-xl font-semibold tracking-[0.16em]">
            ZEYVION<span className="text-[#d8bd8a]"> ESTATES</span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-white/70 md:flex">
            <a href="#properties" className="transition hover:text-[#e6cf9f]">Properties</a>
            <a href="#approach" className="transition hover:text-[#e6cf9f]">Our approach</a>
            <a href="#contact" className="transition hover:text-[#e6cf9f]">Contact</a>
          </nav>
          <Link href="/#contact" className="rounded-full border border-[#d8bd8a]/60 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#ead7b1] transition hover:bg-[#d8bd8a] hover:text-[#111827]">
            Enquire
          </Link>
        </div>
      </div>

      <section className="relative isolate overflow-hidden">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{ backgroundImage: "linear-gradient(90deg, rgba(7,13,22,.92), rgba(7,13,22,.55) 55%, rgba(7,13,22,.15)), url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2200&q=90')" }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b111b] via-transparent to-black/10" />
        <div className="mx-auto flex min-h-[660px] max-w-7xl items-center px-5 py-24 sm:px-8 lg:min-h-[740px]">
          <div className="max-w-3xl">
            <p className="mb-7 text-xs font-semibold uppercase tracking-[0.38em] text-[#e2c995]">A considered way to live</p>
            <h1 className="text-5xl font-light leading-[1.08] tracking-tight sm:text-7xl">
              Find a place<br />to <span className="font-semibold text-[#e2c995]">belong.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/75 sm:text-lg">
              Exceptional homes. Thoughtful guidance. A more personal approach to discovering your next address.
            </p>
            <a href="#properties" className="mt-10 inline-flex items-center gap-4 border-b border-[#d8bd8a] pb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#f0dfbd]">
              Explore the collection <span aria-hidden="true">↘</span>
            </a>
          </div>
        </div>
        <div className="absolute bottom-7 right-8 hidden text-right text-[10px] uppercase tracking-[0.28em] text-white/60 lg:block">
          <div>Architecture · Place · Perspective</div>
          <div className="mt-2 text-[#e2c995]">Concept experience / 01</div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-10 max-w-6xl px-5 sm:px-8">
        <form action="/demos/real-estate#properties" method="get" className="grid gap-3 rounded-2xl border border-white/10 bg-[#121c29]/95 p-4 shadow-2xl backdrop-blur-xl sm:grid-cols-[1fr_1fr_auto] sm:p-5">
          <label className="block text-xs uppercase tracking-widest text-white/55">
            Location
            <input name="location" defaultValue={searchParams?.location ?? ""} placeholder="City, community or property" className="mt-2 w-full rounded-lg border border-white/10 bg-[#0b111b] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none focus:border-[#d8bd8a]" />
          </label>
          <label className="block text-xs uppercase tracking-widest text-white/55">
            Property type
            <select name="type" defaultValue={selectedType} className="mt-2 w-full rounded-lg border border-white/10 bg-[#0b111b] px-4 py-3 text-sm text-white outline-none focus:border-[#d8bd8a]">
              <option>Any property</option>
              <option>Villa</option>
              <option>Apartment</option>
            </select>
          </label>
          <button className="self-end rounded-lg bg-[#d8bd8a] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#111827] transition hover:bg-[#f0dfbd]">
            Search homes
          </button>
        </form>
      </section>

      <section id="properties" className="mx-auto max-w-7xl scroll-mt-12 px-5 py-24 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#d8bd8a]">The collection</p>
            <h2 className="mt-4 text-3xl font-light tracking-tight sm:text-5xl">Homes with a point of view.</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-white/55">A curated selection of distinctive residences chosen for their character, setting and enduring appeal.</p>
        </div>
        {visibleProperties.length ? (
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {visibleProperties.map((property) => (
              <article key={property.id} className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111a26]">
                <div className="relative h-72 overflow-hidden">
                  <div className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105" style={{ backgroundImage: `url('${property.image}')` }} />
                  <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/45 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-white backdrop-blur">{property.tag}</span>
                  <span className="absolute bottom-5 right-5 text-sm font-semibold text-white">{property.price}</span>
                </div>
                <div className="p-6">
                  <p className="text-xs uppercase tracking-[0.16em] text-[#d8bd8a]">{property.location}</p>
                  <h3 className="mt-3 text-xl font-medium">{property.name}</h3>
                  <div className="mt-6 flex flex-wrap gap-4 border-t border-white/10 pt-5 text-xs text-white/60">
                    <span>{property.beds} Bedrooms</span><span>{property.baths} Bathrooms</span><span>{property.area}</span>
                  </div>
                  <a href="#contact" className="mt-7 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#e2c995]">Request details <span aria-hidden="true">→</span></a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-10 text-center text-white/65">
            No concept properties match those filters. Try another location or choose any property type.
          </div>
        )}
        <p className="mt-6 text-xs leading-6 text-white/40">Illustrative concept listings and sample pricing for demonstration only. No property is represented as currently available for sale.</p>
      </section>

      <section id="approach" className="border-y border-white/10 bg-[#101925]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#d8bd8a]">Beyond the address</p>
            <h2 className="mt-5 text-3xl font-light leading-tight sm:text-4xl">A more thoughtful property journey.</h2>
          </div>
          <p className="text-sm leading-8 text-white/65">From the first conversation to the final viewing, the experience is designed around clarity, discretion and considered advice. Tell us what matters most, and explore possibilities with confidence.</p>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-5xl px-5 py-24 text-center sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#d8bd8a]">Start a conversation</p>
        <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-light leading-tight sm:text-6xl">Your next chapter starts with a conversation.</h2>
        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/60">This concept enquiry links back to the Zeyvion Digital contact form for demonstration purposes.</p>
        <Link href="/#contact" className="mt-9 inline-flex rounded-full bg-[#d8bd8a] px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#111827] transition hover:bg-[#f0dfbd]">Contact Zeyvion Digital</Link>
      </section>

      <footer className="border-t border-white/10 px-5 py-8 text-center text-xs text-white/45">
        <p className="mb-3 inline-flex rounded-full border border-[#d8bd8a]/30 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e2c995]">Concept Demo · Portfolio Experience</p>
        <p>ZEYVION ESTATES · A fictional real-estate brand concept by Zeyvion Digital.</p>
        <Link href="/" className="mt-4 inline-block text-white/65 transition hover:text-[#e2c995]">← Back to Zeyvion Digital</Link>
      </footer>
    </main>
  );
}
