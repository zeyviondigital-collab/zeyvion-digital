"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { SiteHeader } from "../../SiteHeader";

const products = [
  { id: 1, name: "Arc Desk Lamp", category: "Lighting", price: 189, color: "from-amber-100/20 to-orange-950/60", mark: "◒", detail: "Brushed aluminium · Warm LED" },
  { id: 2, name: "Forma Lounge Chair", category: "Furniture", price: 649, color: "from-stone-200/20 to-stone-800/70", mark: "◩", detail: "Sculpted oak · Natural linen" },
  { id: 3, name: "Sora Ceramic Vase", category: "Objects", price: 89, color: "from-violet-200/20 to-indigo-950/70", mark: "◉", detail: "Hand-finished · Matte ceramic" },
  { id: 4, name: "Line Side Table", category: "Furniture", price: 329, color: "from-cyan-100/20 to-slate-800/70", mark: "▱", detail: "Solid walnut · Satin finish" },
  { id: 5, name: "Halo Pendant", category: "Lighting", price: 249, color: "from-yellow-100/20 to-amber-950/70", mark: "◎", detail: "Soft diffusion · Dimmable" },
  { id: 6, name: "Tactile Tray", category: "Objects", price: 59, color: "from-rose-100/20 to-rose-950/70", mark: "▰", detail: "Cast stone · Organic form" },
];

export default function EcommerceDemo() {
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState<Record<number, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const visible = products.filter((p) => category === "All" || p.category === category);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = useMemo(() => products.reduce((sum, p) => sum + p.price * (cart[p.id] || 0), 0), [cart]);
  const add = (id: number) => { setCart((old) => ({ ...old, [id]: (old[id] || 0) + 1 })); setNotice("Added to your sample bag"); };
  return (
    <main className="min-h-screen bg-[#080B16] text-[#F4F2EC]">
      <SiteHeader />
      <div className="border-b border-[#D8C39A]/20 bg-[#D8C39A]/[.07] px-4 py-2 text-center text-[10px] font-semibold uppercase tracking-[.2em] text-[#E8D7B4]">Interactive concept store · Sample products · No real purchases</div>
      <section className="relative overflow-hidden border-b border-white/10 px-4 pb-16 pt-16 sm:px-6 sm:pb-24 sm:pt-24">
        <div className="pointer-events-none absolute -right-20 top-0 h-96 w-96 rounded-full bg-[#B99B68]/10 blur-[120px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <div><Link href="/portfolio" className="text-[10px] uppercase tracking-[.2em] text-[#D9C39A] hover:text-white">← Portfolio / Concept 02</Link>
            <p className="mt-10 text-[10px] font-semibold uppercase tracking-[.3em] text-[#D9C39A]">Objects for considered living</p>
            <h1 className="mt-5 max-w-2xl text-5xl font-light leading-[1.03] tracking-[-.06em] sm:text-7xl">Less, but <span className="block font-semibold text-[#D9C39A]">better.</span></h1>
            <p className="mt-6 max-w-lg text-sm leading-7 text-white/55 sm:text-base">A refined storefront concept where thoughtful product storytelling meets a simple, reassuring shopping journey.</p>
            <div className="mt-8 flex flex-wrap gap-3"><a href="#collection" className="lux-button lux-button-gold">Explore collection ↘</a><button onClick={() => setCartOpen(true)} className="lux-button lux-button-quiet">Your bag ({count})</button></div>
          </div>
          <div className="relative min-h-[330px] overflow-hidden rounded-[2rem] border border-[#D9C39A]/20 bg-[radial-gradient(ellipse_at_50%_35%,rgba(217,195,154,.18),transparent_55%),linear-gradient(135deg,#24231f,#101116_65%)] p-8 sm:min-h-[430px]">
            <div className="absolute inset-5 rounded-[1.5rem] border border-white/10" />
            <div className="absolute left-1/2 top-1/2 grid h-48 w-48 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#E8D7B4]/25 bg-gradient-to-br from-[#E8D7B4]/20 to-transparent shadow-[0_0_100px_rgba(217,195,154,.12)] sm:h-64 sm:w-64"><span className="text-8xl font-extralight text-[#E8D7B4]/80 sm:text-9xl">◒</span></div>
            <div className="absolute bottom-8 left-8"><p className="text-[9px] uppercase tracking-[.28em] text-[#D9C39A]">The signature edit</p><p className="mt-2 text-xl font-light">Form meets feeling.</p></div>
            <span className="absolute right-8 top-8 text-[9px] tracking-[.25em] text-white/40">ATELIER / 001</span>
          </div>
        </div>
      </section>
      <section id="collection" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><div><p className="text-[10px] uppercase tracking-[.28em] text-[#D9C39A]">The collection</p><h2 className="mt-3 text-3xl font-light tracking-tight sm:text-5xl">Made to be lived with.</h2></div><div className="flex flex-wrap gap-2">{["All","Furniture","Lighting","Objects"].map((v) => <button key={v} onClick={() => setCategory(v)} className={`rounded-full border px-4 py-2 text-xs transition ${category === v ? "border-[#D9C39A] bg-[#D9C39A] text-[#16140f]" : "border-white/15 text-white/55 hover:border-[#D9C39A]/50"}`}>{v}</button>)}</div></div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{visible.map((p, i) => <article key={p.id} className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[.025] transition hover:-translate-y-1 hover:border-[#D9C39A]/35">
          <div className={`relative grid aspect-[4/3] place-items-center overflow-hidden bg-gradient-to-br ${p.color}`}><div className="absolute inset-4 rounded-xl border border-white/10" /><span className="text-8xl font-extralight text-white/65 transition duration-500 group-hover:scale-110">{p.mark}</span><span className="absolute left-5 top-5 text-[9px] uppercase tracking-[.2em] text-white/55">Edition / 0{i + 1}</span></div>
          <div className="p-5"><p className="text-[9px] uppercase tracking-[.22em] text-[#D9C39A]">{p.category}</p><div className="mt-2 flex items-start justify-between gap-3"><div><h3 className="text-lg font-medium">{p.name}</h3><p className="mt-1 text-xs text-white/40">{p.detail}</p></div><span className="text-sm tabular-nums">${p.price}</span></div><button onClick={() => add(p.id)} className="mt-5 flex min-h-11 w-full items-center justify-center rounded-full border border-white/15 text-[10px] font-semibold uppercase tracking-[.16em] transition hover:border-[#D9C39A] hover:bg-[#D9C39A] hover:text-[#17140f]">Add to bag <span className="ml-2">＋</span></button></div>
        </article>)}</div>
        <p className="mt-8 text-center text-[10px] leading-6 text-white/35">All products, prices and checkout interactions are illustrative demo content.</p>
      </section>
      {cartOpen && <div className="fixed inset-0 z-[70] flex justify-end bg-black/65 backdrop-blur-sm" onClick={() => setCartOpen(false)}><aside role="dialog" aria-modal="true" aria-label="Sample shopping bag" onClick={(e) => e.stopPropagation()} className="h-full w-full max-w-md overflow-y-auto border-l border-white/10 bg-[#101116] p-6 sm:p-8"><div className="flex items-center justify-between"><div><p className="text-[9px] uppercase tracking-[.25em] text-[#D9C39A]">Your selection</p><h2 className="mt-2 text-2xl">Shopping bag <span className="text-white/40">({count})</span></h2></div><button onClick={() => setCartOpen(false)} className="grid h-10 w-10 place-items-center rounded-full border border-white/15">×</button></div>
        <div className="mt-8 space-y-5">{products.filter(p => cart[p.id]).map(p => <div key={p.id} className="flex items-center justify-between gap-4 border-b border-white/10 pb-4"><div><p className="font-medium">{p.name}</p><p className="mt-1 text-xs text-white/45">${p.price} · Qty {cart[p.id]}</p></div><div className="flex items-center gap-2"><button aria-label={`Remove one ${p.name}`} onClick={() => setCart(old => ({...old,[p.id]:Math.max(0,(old[p.id]||0)-1)}))} className="h-8 w-8 rounded-full border border-white/15">−</button><button aria-label={`Add one ${p.name}`} onClick={() => add(p.id)} className="h-8 w-8 rounded-full border border-white/15">＋</button></div></div>)}</div>
        {count === 0 ? <p className="mt-12 text-center text-sm text-white/45">Your bag is waiting for something considered.</p> : <><div className="mt-8 flex justify-between border-t border-white/15 pt-5"><span className="text-sm text-white/55">Sample subtotal</span><strong>${total.toLocaleString()}</strong></div><button onClick={() => setNotice("Demo checkout only — no payment or order has been created.")} className="lux-button lux-button-gold mt-6 w-full justify-center">Continue to demo checkout ↗</button></>}
        {notice && <p role="status" className="mt-4 rounded-xl border border-[#D9C39A]/20 bg-[#D9C39A]/[.07] p-3 text-xs leading-5 text-[#E8D7B4]">{notice}</p>}<p className="mt-6 text-[10px] leading-5 text-white/35">This is a demonstration. No payment details are collected and no order is submitted.</p></aside></div>}
      <footer className="border-t border-white/10 px-4 py-8 text-center text-xs text-white/35">Commerce Atelier · A Zeyvion Digital concept experience · <Link href="/portfolio" className="text-[#D9C39A]">Back to portfolio</Link></footer>
    </main>
  );
}
