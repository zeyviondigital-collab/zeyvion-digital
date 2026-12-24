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
    <section className="relative isolate min-h-[760px] h-[calc(100svh-72px)] max-h-[1040px] overflow-hidden bg-[#101923]">
      <div className="absolute inset-0">
        <VillaCanvas key={view} view={view} />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080b18]/90 via-[#080b18]/50 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080b18]/90 via-transparent to-[#080b18]/20" />

      <div className="pointer-events-none relative z-10 mx-auto flex h-full min-h-[760px] max-w-7xl items-center px-5 pb-28 pt-16 sm:px-8">
        <div className="max-w-2xl">
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#d8bd8a]/40 bg-[#080b18]/55 px-4 py-3 backdrop-blur-xl">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e8d3a6] shadow-[0_0_16px_rgba(232,211,166,.9)]" />
            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#ead7b1]">Interactive 3D residence</span>
          </div>
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-cyan-200">ZEYVION ESTATES · DUBAI</p>
          <h1 className="mt-6 text-6xl font-light leading-[0.98] tracking-[-0.055em] text-white sm:text-7xl lg:text-[92px]">
            Architecture,<br />
            <span className="bg-gradient-to-r from-[#f0dfbd] via-[#d8bd8a] to-cyan-100 bg-clip-text font-semibold text-transparent">in another dimension.</span>
          </h1>
          <p className="mt-8 max-w-lg text-base leading-8 text-slate-100/85 sm:text-lg">
            Explore a sculptural private residence. Drag to orbit, scroll to zoom, and discover the architecture from every angle.
          </p>
          <a href="#collection" className="pointer-events-auto mt-10 inline-flex items-center gap-4 rounded-full bg-gradient-to-r from-[#e5d0a2] to-[#b99a63] px-8 py-4 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#111827] shadow-[0_12px_40px_rgba(216,189,138,.25)] transition hover:-translate-y-1">
            Explore the collection <span aria-hidden="true">↘</span>
          </a>
        </div>
      </div>

      <div className="absolute bottom-7 left-5 right-5 z-20 mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 sm:left-8 sm:right-8 sm:flex-row sm:items-end">
        <div className="rounded-2xl border border-white/15 bg-[#080b18]/70 p-2 backdrop-blur-xl">
          <p className="px-3 pb-2 pt-1 text-[8px] font-bold uppercase tracking-[0.24em] text-[#e8d3a6]">Choose your viewpoint</p>
          <div className="flex flex-wrap gap-1">
            {views.map((item) => (
              <button key={item.id} type="button" aria-pressed={view === item.id} onClick={() => setView(item.id)} className={`rounded-xl px-4 py-3 text-[9px] font-bold uppercase tracking-[0.15em] transition ${view === item.id ? "bg-[#e8d3a6] text-[#101923]" : "text-white/75 hover:bg-white/10 hover:text-white"}`}>
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <p className="rounded-full border border-white/10 bg-[#080b18]/65 px-4 py-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/75 backdrop-blur-xl">
          <span className="mr-2 text-[#e8d3a6]">↔</span> Drag to rotate · Scroll to zoom
        </p>
      </div>
    </section>
  );
}
