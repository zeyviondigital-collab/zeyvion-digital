"use client";

import { useState } from "react";
import { ResidenceDialog } from "./ResidenceDialog";
import { money, photo, residences, type Residence } from "./residences";

const field = "mt-1 block min-h-12 w-full border-b border-white/30 bg-[#171612] text-base text-white outline-none focus:border-[#d9c39a]";

export default function EstateCollection() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("Any");
  const [beds, setBeds] = useState(0);
  const [sort, setSort] = useState("featured");
  const [saved, setSaved] = useState<string[]>([]);
  const [savedOnly, setSavedOnly] = useState(false);
  const [open, setOpen] = useState<Residence | null>(null);

  const text = query.toLowerCase().trim();
  const visible = residences
    .filter((home) =>
      (type === "Any" || home.type === type) &&
      home.beds >= beds &&
      (!savedOnly || saved.includes(home.id)) &&
      `${home.name} ${home.location}`.toLowerCase().includes(text))
    .sort((a, b) => (sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : 0));

  const toggleSaved = (id: string) => setSaved((old) => (old.includes(id) ? old.filter((item) => item !== id) : [...old, id]));
  const reset = () => { setQuery(""); setType("Any"); setBeds(0); setSavedOnly(false); };

  return (
    <section id="collection" className="mx-auto max-w-7xl scroll-mt-20 px-5 pb-24 sm:px-8">
      <div className="relative z-10 -mt-8 grid gap-5 bg-[#171612] p-5 shadow-[0_25px_70px_rgba(0,0,0,.45)] sm:grid-cols-2 sm:p-7 lg:grid-cols-4">
        <label className="text-sm text-white/65">Location or name<input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try Dubai" className={field + " placeholder:text-white/40"} /></label>
        <label className="text-sm text-white/65">Type<select value={type} onChange={(event) => setType(event.target.value)} className={field}><option value="Any">Any type</option><option>Villa</option><option>Apartment</option></select></label>
        <label className="text-sm text-white/65">Bedrooms<select value={beds} onChange={(event) => setBeds(Number(event.target.value))} className={field}><option value={0}>Any number</option><option value={3}>3 or more</option><option value={4}>4 or more</option><option value={5}>5 or more</option></select></label>
        <label className="text-sm text-white/65">Sort by<select value={sort} onChange={(event) => setSort(event.target.value)} className={field}><option value="featured">Featured</option><option value="low">Price, low to high</option><option value="high">Price, high to low</option></select></label>
      </div>

      <div className="mb-10 mt-20 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <h2 className="max-w-2xl text-4xl font-light leading-tight tracking-tight sm:text-6xl">Spaces that speak without saying a word.</h2>
        <div className="flex shrink-0 items-center gap-4 text-sm text-white/70">
          <span role="status">{visible.length} of {residences.length} homes</span>
          <button type="button" aria-pressed={savedOnly} onClick={() => setSavedOnly((on) => !on)} className={"min-h-11 border px-4 transition " + (savedOnly ? "border-[#d9c39a] bg-[#d9c39a] text-[#171613]" : "border-white/30 hover:border-white")}>Saved ({saved.length})</button>
        </div>
      </div>

      {visible.length > 0 ? (
        <div className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((home) => {
            const isSaved = saved.includes(home.id);
            return (
              <article key={home.id} className="group">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#1d1b17]">
                  <button type="button" onClick={() => setOpen(home)} aria-label={`View ${home.name}`} className="absolute inset-0">
                    <img src={photo(home.gallery[0].id, 900)} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
                  </button>
                  <span className="pointer-events-none absolute left-4 top-4 bg-[#121210]/85 px-3 py-1.5 text-xs text-[#f0dfbd]">{home.tag}</span>
                  <button type="button" aria-pressed={isSaved} aria-label={isSaved ? `Remove ${home.name} from saved` : `Save ${home.name}`} onClick={() => toggleSaved(home.id)} className="absolute right-3 top-3 grid h-11 w-11 place-items-center bg-[#121210]/85 text-xl text-[#f0dfbd] hover:bg-black">{isSaved ? "♥" : "♡"}</button>
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4"><h3 className="text-2xl font-light tracking-tight">{home.name}</h3><span className="tabular-nums text-[#e8d3a6]">{money(home.price)}</span></div>
                <p className="mt-1 text-sm text-white/60">{home.location}</p>
                <p className="mt-3 border-t border-white/15 pt-3 text-sm text-white/80">{home.beds} bed · {home.baths} bath · {home.area}</p>
                <button type="button" onClick={() => setOpen(home)} className="mt-4 min-h-11 border-b border-[#d9c39a] text-sm font-medium text-[#e8d3a6] hover:text-white">View home and arrange a visit</button>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="bg-white/[0.05] p-10 text-center">
          <p className="text-lg">{savedOnly && saved.length === 0 ? "You have not saved a home yet." : "No homes match those filters."}</p>
          <button type="button" onClick={reset} className="mt-4 min-h-11 border border-[#d9c39a] px-5 text-sm text-[#e8d3a6]">Show all homes</button>
        </div>
      )}
      <p className="mt-10 text-sm text-white/50">Demonstration only. Homes, prices and availability are illustrative, not live listings.</p>

      {open && <ResidenceDialog residence={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
