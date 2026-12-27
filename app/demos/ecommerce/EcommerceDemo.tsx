"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { SiteHeader } from "../../SiteHeader";
import { ConceptBar } from "../ConceptBar";
import { BagDialog, type Line } from "./BagDialog";
import { ProductDialog } from "./ProductDialog";
import { products, usd, type Product } from "./products";

const filters = ["All", "Furniture", "Lighting", "Objects", "Saved"] as const;

export default function EcommerceDemo() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [saved, setSaved] = useState<number[]>([]);
  const [lines, setLines] = useState<Line[]>([]);
  const [open, setOpen] = useState<Product | null>(null);
  const [bagOpen, setBagOpen] = useState(false);

  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const visible = useMemo(() => {
    const text = query.toLowerCase().trim();
    return products
      .filter((item) => (filter === "All" || (filter === "Saved" ? saved.includes(item.id) : item.category === filter)) && `${item.name} ${item.detail}`.toLowerCase().includes(text))
      .sort((a, b) => (sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : 0));
  }, [filter, query, saved, sort]);

  const add = (product: Product, finish: string, quantity: number) => {
    const key = `${product.id}-${finish}`;
    setLines((old) => old.some((line) => line.key === key)
      ? old.map((line) => (line.key === key ? { ...line, quantity: line.quantity + quantity } : line))
      : [...old, { key, product, finish, quantity }]);
    setBagOpen(true);
  };
  const change = (key: string, quantity: number) => setLines((old) => (quantity < 1 ? old.filter((line) => line.key !== key) : old.map((line) => (line.key === key ? { ...line, quantity } : line))));
  const toggleSaved = (id: number) => setSaved((old) => (old.includes(id) ? old.filter((item) => item !== id) : [...old, id]));

  return (
    <main className="min-h-screen bg-[#f4f1eb] text-[#20231f]">
      <SiteHeader />
      <p className="bg-[#252b25] px-4 py-2.5 text-center text-sm text-[#f1e8d8]">Concept storefront · A premium shopping experience concept</p>
      <header className="mx-auto grid max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 py-4 sm:px-8">
        <Link href="/portfolio" className="inline-flex min-h-11 items-center text-sm text-[#5b5d53] hover:text-black">← <span className="ml-1 hidden sm:inline">All concepts</span><span className="ml-1 sm:hidden">Back</span></Link>
        <p className="text-xl font-semibold tracking-[.2em]">ATELIER</p>
        <button type="button" onClick={() => setBagOpen(true)} className="inline-flex min-h-11 items-center gap-2 justify-self-end rounded-full border border-[#cfc8ba] px-4 text-sm font-medium transition hover:bg-[#252b25] hover:text-white">Bag <span className="grid h-6 min-w-6 place-items-center rounded-full bg-[#252b25] px-1 text-xs text-white">{count}</span></button>
      </header>

      <section className="mx-auto max-w-[1440px] px-4 pb-16 sm:px-8 sm:pb-24">
        <div className="relative min-h-[560px] overflow-hidden bg-[#8d887a] sm:min-h-[660px]">
          <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=85" alt="Sunlit living room with a leather sofa and indoor plants" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#171b17]/80 via-[#171b17]/40 to-transparent" />
          <div className="relative flex min-h-[560px] max-w-2xl flex-col justify-center px-7 py-16 text-white sm:min-h-[660px] sm:px-16">
            <h1 className="text-5xl font-light leading-[1] tracking-[-.05em] sm:text-7xl lg:text-[84px]">A quieter kind of <em className="font-serif font-normal">beautiful.</em></h1>
            <p className="mt-7 max-w-sm text-base leading-7 text-white/85">Furniture, light and objects chosen to bring a little more intention to the everyday.</p>
            <div className="mt-9 flex flex-wrap gap-3"><a href="#collection" className="inline-flex min-h-12 items-center bg-[#e7ddca] px-7 text-sm font-semibold text-[#252b25] transition hover:bg-white">Shop the collection</a><button type="button" onClick={() => setOpen(products[6])} className="min-h-12 border border-white/60 px-6 text-sm font-semibold transition hover:bg-white hover:text-[#252b25]">See the Editor&apos;s pick</button></div>
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute right-[5%] top-1/2 hidden w-[43%] -translate-y-1/2 md:block">
            <div className="relative mx-auto aspect-[1.05/1] max-w-[560px]" style={{ perspective: "1400px" }}>
              <div className="absolute right-[7%] top-[5%] h-[76%] w-[67%] overflow-hidden rounded-[1.6rem] border border-white/30 bg-[#d8d0c2] shadow-[0_35px_90px_rgba(0,0,0,0.45)]" style={{ transform: "rotateY(-17deg) rotateX(5deg) rotateZ(3deg)", transformStyle: "preserve-3d" }}>
                <img src="https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=1000&q=85" alt="" className="h-full w-full object-cover" loading="lazy" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#151914]/85 to-transparent p-5 pt-16 text-white">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-white/70">Atelier collection</p>
                  <p className="mt-1 text-xl font-medium">Sora leather sofa</p>
                </div>
              </div>
              <div className="absolute bottom-[2%] left-[1%] w-[44%] overflow-hidden rounded-2xl border border-white/40 bg-[#f1eee7] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.38)]" style={{ transform: "rotateY(16deg) rotateX(8deg) rotateZ(-7deg)", transformStyle: "preserve-3d" }}>
                <img src="https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=700&q=85" alt="" className="aspect-[4/3] w-full object-cover" loading="lazy" />
                <div className="flex items-center justify-between px-2 py-3 text-[#252b25]"><span className="text-xs font-semibold">Arc Pendant</span><span className="text-[10px] uppercase tracking-widest text-[#77786e]">01 / 08</span></div>
              </div>
              <div className="absolute right-0 top-[2%] rounded-full border border-white/30 bg-[#18251e]/80 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#f3eadb] shadow-xl backdrop-blur">Curated objects · 3D-inspired art direction</div>
            </div>
          </div>
        </div>
      </section>

      <section id="collection" className="mx-auto max-w-[1440px] scroll-mt-24 px-4 pb-24 sm:px-8">
        <h2 className="text-4xl font-light tracking-[-.045em] sm:text-6xl">Find your <em className="font-serif">everyday.</em></h2>
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Filter products" className="-mx-4 flex gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">{filters.map((name) => <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)} className={"min-h-11 shrink-0 rounded-full border px-5 text-sm font-medium transition " + (filter === name ? "border-[#252b25] bg-[#252b25] text-white" : "border-[#cfc8ba] text-[#5b5d53] hover:border-[#252b25]")}>{name === "Saved" ? `Saved (${saved.length})` : name}</button>)}</div>
          <div className="flex gap-3"><input aria-label="Search the collection" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search" className="min-h-11 min-w-0 flex-1 border-b border-[#a9a394] bg-transparent text-base outline-none placeholder:text-[#77786e] focus:border-[#252b25] lg:w-44" /><select aria-label="Sort products" value={sort} onChange={(event) => setSort(event.target.value)} className="min-h-11 border-b border-[#a9a394] bg-transparent text-sm outline-none"><option value="featured">Featured</option><option value="low">Price, low to high</option><option value="high">Price, high to low</option></select></div>
        </div>
        <p role="status" className="mt-5 text-sm text-[#6b6c62]">{visible.length === 1 ? "1 piece" : `${visible.length} pieces`}</p>

        <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-5">
          {visible.map((item) => {
            const isSaved = saved.includes(item.id);
            return (
              <article key={item.id} className="group">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#e7e3da]">
                  <button type="button" onClick={() => setOpen(item)} aria-label={`View ${item.name}`} className="absolute inset-0"><img src={item.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" /></button>
                  {item.tag && <span className="pointer-events-none absolute left-3 top-3 bg-[#f4f1eb]/95 px-2.5 py-1 text-xs">{item.tag}</span>}
                  <button type="button" aria-pressed={isSaved} aria-label={isSaved ? `Remove ${item.name} from saved` : `Save ${item.name}`} onClick={() => toggleSaved(item.id)} className="absolute bottom-3 right-3 grid h-11 w-11 place-items-center rounded-full bg-[#f4f1eb]/95 text-xl hover:bg-white">{isSaved ? "♥" : "♡"}</button>
                </div>
                <div className="mt-4 gap-3 sm:flex sm:justify-between"><h3 className="font-medium tracking-tight">{item.name}</h3><span className="shrink-0 text-sm tabular-nums sm:pt-0.5">{usd(item.price)}</span></div>
                <p className="mt-1 text-sm text-[#6b6c62]">{item.detail}</p>
                <button type="button" onClick={() => add(item, item.finishes[0].name, 1)} aria-label={`Add ${item.name} to bag`} className="mt-3 min-h-11 w-full border border-[#252b25] text-sm font-medium transition hover:bg-[#252b25] hover:text-white">Add to bag</button>
              </article>
            );
          })}
        </div>
        {visible.length === 0 && <div className="py-16 text-center"><p className="text-lg">{filter === "Saved" && saved.length === 0 ? "Tap a heart to save a piece here." : "Nothing matches that search."}</p><button type="button" onClick={() => { setFilter("All"); setQuery(""); }} className="mt-4 min-h-11 border border-[#252b25] px-5 text-sm">Show everything</button></div>}
      </section>

      <section className="bg-[#dfd7c7] px-7 py-16 sm:px-16 sm:py-20"><div className="mx-auto grid max-w-[1310px] items-end gap-8 sm:grid-cols-2"><h2 className="text-3xl font-light leading-tight tracking-[-.04em] sm:text-5xl">Keep what matters.<br /><em className="font-serif">Make room for life.</em></h2><p className="max-w-md text-base leading-7 text-[#4f5148]">Good spaces are built slowly, with pieces that feel right, work well and stay with you.</p></div></section>
      <ConceptBar slug="commerce-considered" />
      <p className="px-5 py-6 text-center text-sm text-[#6b6c62]">Atelier is a fictional store. Products, prices and photography are for demonstration.</p>

      {open && <ProductDialog key={open.id} product={open} onClose={() => setOpen((now) => (now?.id === open.id ? null : now))} onAdd={add} onOpen={setOpen} />}
      {bagOpen && <BagDialog lines={lines} onClose={() => setBagOpen(false)} onChange={change} onComplete={() => setLines([])} />}
    </main>
  );
}
