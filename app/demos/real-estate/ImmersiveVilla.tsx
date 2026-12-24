"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

const VillaCanvas = dynamic(() => import("./VillaCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center bg-[#101923] text-xs uppercase tracking-[0.25em] text-[#e8d3a6]">
      Preparing your private residence...
    </div>
  ),
});

const views = [
  { id: "arrival" as const, label: "Arrival" },
  { id: "pool" as const, label: "Poolside" },
  { id: "elevated" as const, label: "Aerial view" },
];

export default function ImmersiveVilla() {
  const [view, setView] = useState<(typeof views)[number]["id"]>("arrival");

  return (
    <section className="relative isolate min-h-[850px] overflow-hidden bg-[#080d18] lg:h-[min(900px,calc(100svh-72px))] lg:min-h-[760px]">
      <div className="absolute inset-x-0 top-[300px] h-[420px] sm:top-[260px] sm:h-[500px] lg:inset-y-0 lg:left-[34%] lg:right-0 lg:h-auto">
        <VillaCanvas key={view} view={view} />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080b18]/10 via-transparent to-[#080b18]/95 lg:bg-gradient-to-r lg:from-[#080b18] lg:via-[#080b18]/90 lg:via-35% lg:to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_76%_44%,rgba(33,83,100,.16),transparent_52%)]" />

      <div className="relative z-10 mx-auto flex min-h-[850px] max-w-7xl flex-col px-5 pb-44 pt-16 sm:px-8 lg:h-full lg:min-h-[760px] lg:justify-center lg:pb-24 lg:pt-12">
        <div className="max-w-[590px]">
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#d8bd8a]/35 bg-[#080b18]/70 px-4 py-3 backdrop-blur-xl">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e8d3a6] shadow-[0_0_16px_rgba(232,211,166,.9)]" />
            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#ead7b1]">Interactive 3D residence</span>
          </div>
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-cyan-200">ZEYVION ESTATES · DUBAI</p>
          <h1 className="mt-5 max-w-[570px] text-[clamp(3.1rem,7.2vw,6.4rem)] font-light leading-[0.94] tracking-[-0.06em] text-white">
            Architecture,<br />
            <span className="bg-gradient-to-r from-[#f0dfbd] via-[#d8bd8a] to-cyan-100 bg-clip-text font-semibold text-transparent">in another dimension.</span>
          </h1>
          <p className="mt-6 max-w-[430px] text-sm leading-7 text-slate-200/90 sm:text-base sm:leading-8">
            Discover a contemporary private residence shaped by light, stone and open space. Explore the architecture from every angle.
          </p>
          <a href="#collection" className="pointer-events-auto mt-8 inline-flex min-h-12 items-center gap-4 rounded-full bg-gradient-to-r from-[#e5d0a2] to-[#b99a63] px-7 py-4 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#111827] shadow-[0_12px_40px_rgba(216,189,138,.22)] transition hover:-translate-y-1">
            Explore the collection <span aria-hidden="true">↘</span>
          </a>
          <div className="mt-8 hidden items-center gap-7 border-t border-white/10 pt-5 sm:flex lg:max-w-[440px]">
            <div><p className="text-lg font-light text-[#e8d3a6]">01</p><p className="mt-1 text-[8px] uppercase tracking-[0.2em] text-slate-400">Signature residence</p></div>
            <div className="h-8 w-px bg-white/15" />
            <div><p className="text-lg font-light text-[#e8d3a6]">360°</p><p className="mt-1 text-[8px] uppercase tracking-[0.2em] text-slate-400">Interactive viewing</p></div>
            <div className="h-8 w-px bg-white/15" />
            <div><p className="text-lg font-light text-[#e8d3a6]">Dubai</p><p className="mt-1 text-[8px] uppercase tracking-[0.2em] text-slate-400">Inspired setting</p></div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-5 left-4 right-4 z-20 mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 sm:bottom-7 sm:left-8 sm:right-8 sm:flex-row sm:items-end">
        <div className="rounded-2xl border border-white/15 bg-[#080b18]/85 p-2 shadow-2xl backdrop-blur-xl">
          <p className="px-3 pb-2 pt-1 text-[8px] font-bold uppercase tracking-[0.24em] text-[#e8d3a6]">Explore viewpoints</p>
          <div className="flex flex-wrap gap-1">
            {views.map((item) => (
              <button key={item.id} type="button" aria-pressed={view === item.id} onClick={() => setView(item.id)} className={`min-h-10 rounded-xl px-4 py-3 text-[9px] font-bold uppercase tracking-[0.15em] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300 ${view === item.id ? "bg-[#e8d3a6] text-[#101923]" : "text-white/75 hover:bg-white/10 hover:text-white"}`}>
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <p className="rounded-full border border-white/10 bg-[#080b18]/80 px-4 py-3 text-[9px] font-semibold uppercase tracking-[0.16em] text-white/80 backdrop-blur-xl">
          <span className="mr-2 text-[#e8d3a6]">↔</span> Drag to rotate · Scroll to zoom
        </p>
      </div>
    </section>
  );
}
