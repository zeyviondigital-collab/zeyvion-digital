"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { SiteHeader } from "../../SiteHeader";
import { ConceptBar } from "../ConceptBar";

const palettes = [
  { name: "Obsidian", note: "Quiet confidence", colors: ["#111827", "#D6B77A", "#F5F1E8", "#667085"] },
  { name: "Cobalt", note: "Digital precision", colors: ["#071A35", "#39C6F0", "#EAF7FF", "#7C8DA8"] },
  { name: "Terracotta", note: "Warm character", colors: ["#34201D", "#D98262", "#F8EDE5", "#A98A7D"] },
  { name: "Verdant", note: "Natural clarity", colors: ["#142B25", "#A7C99A", "#F1F3E9", "#7F9B8C"] },
];

const typeStyles = [
  { name: "Editorial", heading: "Georgia, serif", body: "Arial, sans-serif", sample: "A considered point of view." },
  { name: "Modern", heading: "Arial, sans-serif", body: "Arial, sans-serif", sample: "A considered point of view." },
  { name: "Technical", heading: "Trebuchet MS, sans-serif", body: "Verdana, sans-serif", sample: "A considered point of view." },
];

export default function BrandIdentityDemo() {
  const [paletteIndex, setPaletteIndex] = useState(0);
  const [typeIndex, setTypeIndex] = useState(0);
  const [brandName, setBrandName] = useState("AUREL");
  const [tagline, setTagline] = useState("Made clear. Made memorable.");
  const [status, setStatus] = useState("");
  const palette = palettes[paletteIndex];
  const type = typeStyles[typeIndex];
  const brand = useMemo(() => ({ name: brandName.trim() || "AUREL", tagline, palette: palette.name, colors: palette.colors, typography: type.name }), [brandName, tagline, palette, type]);

  const copyColor = async (hex: string) => {
    try { await navigator.clipboard.writeText(hex); setStatus(hex + " copied to clipboard"); }
    catch { setStatus("Clipboard unavailable in this browser. Select the HEX value to copy it."); }
  };

  const download = (filename: string, content: string, mime: string) => {
    const file = new Blob([content], { type: mime });
    const url = URL.createObjectURL(file);
    const anchor = document.createElement("a");
    anchor.href = url; anchor.download = filename; anchor.click();
    URL.revokeObjectURL(url);
    setStatus(filename + " downloaded");
  };

  const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 180"><rect width="720" height="180" fill="${palette.colors[0]}"/><path d="M58 45h88L58 135h88" fill="none" stroke="${palette.colors[1]}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><text x="190" y="105" fill="${palette.colors[2]}" font-family="Arial,sans-serif" font-size="62" letter-spacing="8">${brand.name.replace(/[<>&"]/g, "")}</text></svg>`;

  return <main className="min-h-screen bg-[#080B16] text-[#F4F6FA]">
    <SiteHeader />
    <div className="border-b border-[#29D9FF]/15 bg-[#29D9FF]/[.045] px-4 py-2 text-center text-[11px] font-semibold uppercase tracking-[.2em] text-[#9DEBFF]">Brand identity lab · Interactive design system · Fictional concept</div>
    <section className="mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 sm:pt-14">
      <Link href="/portfolio" className="text-[10px] uppercase tracking-[.2em] text-[#29D9FF]">← Portfolio / Concept 05</Link>
      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_.75fr] lg:items-end">
        <div><p className="text-[10px] font-semibold uppercase tracking-[.28em] text-[#29D9FF]">Identity, with intention</p><h1 className="mt-4 max-w-3xl text-5xl font-light leading-[1.03] tracking-[-.06em] sm:text-7xl">A brand is more than <span className="font-semibold text-[#9DEBFF]">a mark.</span></h1></div>
        <p className="max-w-xl text-sm leading-7 text-white/70">Explore a working identity playground. Change the name, palette and typography, then export the logo artwork and a concise brand specification.</p>
      </div>
      <div className="mt-10 grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(300px,.65fr)]">
        <section className="self-start overflow-hidden xl:sticky xl:top-28 rounded-[1.75rem] border border-white/10 bg-[#0D1427]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-7"><div><p className="text-sm font-semibold">Live identity preview</p><p className="mt-1 text-[10px] text-white/60">Your changes update the brand system instantly.</p></div><span className="rounded-full border border-emerald-400/20 bg-emerald-400/[.06] px-3 py-1.5 text-[11px] text-emerald-200">Live preview</span></div>
          <div className="p-5 sm:p-8">
            <div className="grid min-h-[300px] place-items-center rounded-2xl p-8 text-center transition-colors duration-300 sm:min-h-[380px]" style={{background:palette.colors[0], color:palette.colors[2]}}>
              <div><div className="mx-auto mb-7 grid h-16 w-16 place-items-center border" style={{borderColor:palette.colors[1],color:palette.colors[1]}}><span className="text-4xl font-light">A</span></div><p className="text-4xl font-semibold tracking-[.22em] sm:text-6xl" style={{fontFamily:type.heading}}>{brand.name}</p><p className="mt-5 text-[10px] uppercase tracking-[.28em]" style={{color:palette.colors[1]}}>{tagline}</p></div>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3"><div className="rounded-xl border border-white/10 bg-white/[.025] p-4"><p className="text-[11px] uppercase tracking-[.2em] text-white/60">Primary type</p><p className="mt-3 text-lg" style={{fontFamily:type.heading}}>Aa Bb Cc</p><p className="mt-1 text-[10px] text-white/60">{type.name} heading</p></div><div className="rounded-xl border border-white/10 bg-white/[.025] p-4"><p className="text-[11px] uppercase tracking-[.2em] text-white/60">Supporting type</p><p className="mt-3 text-lg" style={{fontFamily:type.body}}>Aa Bb Cc</p><p className="mt-1 text-[10px] text-white/60">Body typography</p></div><div className="rounded-xl border border-white/10 bg-white/[.025] p-4"><p className="text-[11px] uppercase tracking-[.2em] text-white/60">Brand character</p><p className="mt-3 text-sm font-medium">{palette.note}</p><p className="mt-1 text-[10px] text-white/60">{palette.name} palette</p></div></div>
          </div>
        </section>
        <aside className="space-y-5">
          <section className="rounded-[1.5rem] border border-white/10 bg-[#0D1427] p-5 sm:p-6"><p className="text-[11px] font-semibold uppercase tracking-[.22em] text-[#29D9FF]">01 / Brand details</p><label className="mt-5 block text-xs text-white/70">Brand name<input maxLength={22} value={brandName} onChange={e=>setBrandName(e.target.value)} className="mt-2 min-h-11 w-full rounded-xl border border-white/10 bg-[#080D1A] px-3 text-sm text-white outline-none focus:border-[#29D9FF]/50"/></label><label className="mt-4 block text-xs text-white/70">Tagline<input maxLength={48} value={tagline} onChange={e=>setTagline(e.target.value)} className="mt-2 min-h-11 w-full rounded-xl border border-white/10 bg-[#080D1A] px-3 text-sm text-white outline-none focus:border-[#29D9FF]/50"/></label></section>
          <section className="rounded-[1.5rem] border border-white/10 bg-[#0D1427] p-5 sm:p-6"><p className="text-[11px] font-semibold uppercase tracking-[.22em] text-[#29D9FF]">02 / Colour direction</p><div className="mt-4 grid grid-cols-2 gap-2">{palettes.map((p,i)=><button key={p.name} onClick={()=>setPaletteIndex(i)} className={`rounded-xl border p-3 text-left transition ${paletteIndex===i?"border-[#29D9FF]/60 bg-[#29D9FF]/[.07]":"border-white/10 hover:border-white/30"}`}><span className="flex gap-1.5">{p.colors.map(c=><i key={c} className="h-6 flex-1 rounded-md" style={{background:c}}/>)}</span><span className="mt-2 block text-xs">{p.name}</span></button>)}</div><div className="mt-4 space-y-2">{palette.colors.map((c,i)=><button key={c} onClick={()=>copyColor(c)} className="flex min-h-10 w-full items-center gap-3 rounded-lg border border-white/10 px-3 text-left text-[10px] hover:border-[#29D9FF]/40"><span className="h-5 w-5 rounded-md" style={{background:c}}/><span className="flex-1 text-white/60">{["Primary","Accent","Light","Muted"][i]}</span><span className="font-mono text-white/80">{c}</span><span className="text-[#29D9FF]">Copy</span></button>)}</div></section>
          <section className="rounded-[1.5rem] border border-white/10 bg-[#0D1427] p-5 sm:p-6"><p className="text-[11px] font-semibold uppercase tracking-[.22em] text-[#29D9FF]">03 / Typography</p><div className="mt-4 grid gap-2">{typeStyles.map((t,i)=><button key={t.name} onClick={()=>setTypeIndex(i)} className={`flex min-h-12 items-center justify-between rounded-xl border px-4 text-left text-xs transition ${typeIndex===i?"border-[#29D9FF]/60 bg-[#29D9FF]/[.07]":"border-white/10 hover:border-white/30"}`}><span>{t.name}</span><span className="text-white/60" style={{fontFamily:t.heading}}>Aa Bb</span></button>)}</div></section>
          <section className="rounded-[1.5rem] border border-white/10 bg-[#0D1427] p-5 sm:p-6"><p className="text-[11px] font-semibold uppercase tracking-[.22em] text-[#29D9FF]">04 / Export your kit</p><div className="mt-4 grid gap-2"><button onClick={()=>download("aurel-logo.svg",logoSvg,"image/svg+xml")} className="min-h-11 rounded-full bg-gradient-to-r from-[#E7F7FF] to-[#29D9FF] px-4 text-xs font-bold text-[#06101c]">Download logo · SVG ↗</button><button onClick={()=>download("brand-specification.json",JSON.stringify(brand,null,2),"application/json")} className="min-h-11 rounded-full border border-white/15 px-4 text-xs font-semibold hover:border-[#29D9FF]/50">Download brand specification · JSON</button></div>{status&&<p role="status" className="mt-3 text-[10px] leading-5 text-[#9DEBFF]">{status}</p>}<p className="mt-3 text-[11px] leading-5 text-white/60">Exports are generated in your browser. This is a concept tool, not a registered trademark or a final client identity.</p></section>
        </aside>
      </div>
    </section>
   <ConceptBar slug="distinctive-visual-voice" />
 <footer className="border-t border-white/10 px-4 py-7 text-center text-[10px] text-white/60"><Link href="/portfolio" className="hover:text-[#29D9FF]">Back to the concept collection ↗</Link></footer>
  </main>;
}
