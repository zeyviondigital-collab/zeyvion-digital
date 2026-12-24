"use client";

import { useEffect, useState, type MouseEvent } from "react";

const scenes = [
  {
    eyebrow: "01 / Arrival",
    title: "Architecture,\nwith presence.",
    copy: "A cinematic first look at a private residence shaped by light, proportion and timeless materials.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2400&q=90",
    detail: "THE EXTERIOR",
  },
  {
    eyebrow: "02 / The living space",
    title: "Interiors made\nto be experienced.",
    copy: "Natural textures, sculptural furniture and generous spaces come together in a calm, considered home.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2400&q=90",
    detail: "THE INTERIOR",
  },
  {
    eyebrow: "03 / The horizon",
    title: "A quieter kind\nof extraordinary.",
    copy: "An open-air retreat where the architecture gives way to the view and every detail feels intentional.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2400&q=90",
    detail: "THE RETREAT",
  },
];

export default function ImmersiveVilla() {
  const [active, setActive] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const move = (event: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    setTilt({
      x: ((event.clientY - rect.top) / rect.height - 0.5) * -9,
      y: ((event.clientX - rect.left) / rect.width - 0.5) * 12,
    });
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % scenes.length);
    }, 8500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative isolate min-h-[760px] h-[calc(100svh-72px)] max-h-[1040px] overflow-hidden bg-[#080b18]">
      <div
        className="absolute inset-0"
        onMouseMove={move}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        style={{ perspective: "1600px" }}
      >
        {scenes.map((scene, index) => (
          <div
            key={scene.eyebrow}
            aria-hidden={active !== index}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ${active === index ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            <div
              className="absolute inset-[-5%] will-change-transform transition-transform duration-700 ease-out"
              style={{
                transform: active === index
                  ? `translate3d(${tilt.y * 0.8}px, ${tilt.x * 0.8}px, 70px) rotateX(${tilt.x * 0.12}deg) rotateY(${tilt.y * 0.12}deg) scale(1.08)`
                  : "translate3d(0,0,0) scale(1.17)",
              }}
            >
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${scene.image}')` }} />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#070a13]/95 via-[#070a13]/65 to-[#070a13]/5" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080b18] via-transparent to-[#080b18]/25" />
            <div className="absolute inset-0 opacity-20 mix-blend-soft-light" style={{ backgroundImage: "linear-gradient(115deg, transparent 35%, rgba(255,255,255,.16) 50%, transparent 65%)" }} />
          </div>
        ))}

        <div className="pointer-events-none absolute right-[7%] top-[17%] hidden h-[62%] w-[32%] rounded-[2rem] border border-white/20 bg-white/[0.035] shadow-[0_35px_100px_rgba(0,0,0,.4)] backdrop-blur-[2px] [transform:rotateY(-13deg)_rotateX(4deg)] lg:block" />
        <div className="pointer-events-none absolute right-[11%] top-[22%] hidden h-[52%] w-[27%] overflow-hidden rounded-[1.6rem] border border-[#e8d3a6]/40 shadow-[0_30px_90px_rgba(0,0,0,.55)] lg:block">
          <div className="absolute inset-0 bg-cover bg-center opacity-90" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85')" }} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080b18]/80 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <p className="text-[9px] uppercase tracking-[0.28em] text-[#e8d3a6]">Curated living</p>
            <p className="mt-2 text-xl font-light text-white">A home beyond the expected.</p>
          </div>
        </div>

        <div className="relative z-10 mx-auto flex min-h-[760px] h-full max-w-7xl items-center px-5 pb-20 pt-16 sm:px-8">
          <div className="max-w-3xl" style={{ transform: `perspective(1200px) rotateX(${tilt.x * 0.12}deg) rotateY(${tilt.y * 0.12}deg) translateZ(35px)` }}>
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#d8bd8a]/40 bg-[#080b18]/55 px-4 py-3 backdrop-blur-xl">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e8d3a6] shadow-[0_0_16px_rgba(232,211,166,.9)]" />
              <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#ead7b1]">A private residence experience</span>
            </div>
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-cyan-200">{scenes[active].eyebrow}</p>
            <h1 className="mt-6 whitespace-pre-line text-6xl font-light leading-[0.98] tracking-[-0.055em] text-white sm:text-7xl lg:text-[100px]">
              {scenes[active].title.split("\n")[0]}<br />
              <span className="bg-gradient-to-r from-[#f0dfbd] via-[#d8bd8a] to-cyan-100 bg-clip-text font-semibold text-transparent">{scenes[active].title.split("\n")[1]}</span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-8 text-slate-100/85 sm:text-lg">{scenes[active].copy}</p>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a href="#collection" className="inline-flex items-center gap-4 rounded-full bg-gradient-to-r from-[#e5d0a2] to-[#b99a63] px-8 py-4 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#111827] shadow-[0_12px_40px_rgba(216,189,138,.25)] transition hover:-translate-y-1">Explore the collection <span aria-hidden="true">↘</span></a>
              <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-white/65">{scenes[active].detail} · DUBAI</span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-5 right-5 z-20 mx-auto flex max-w-7xl items-end justify-between sm:left-8 sm:right-8">
          <div className="flex items-center gap-3">
            {scenes.map((scene, index) => (
              <button key={scene.eyebrow} type="button" aria-label={`Show scene ${index + 1}: ${scene.eyebrow}`} aria-pressed={active === index} onClick={() => setActive(index)} className={`h-1.5 rounded-full transition-all duration-500 ${active === index ? "w-16 bg-[#e8d3a6]" : "w-7 bg-white/40 hover:bg-white/80"}`} />
            ))}
          </div>
          <p className="hidden text-[9px] font-semibold uppercase tracking-[0.28em] text-white/70 sm:block">An immersive digital showcase <span className="ml-2 text-[#e8d3a6]">↓</span></p>
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#e8d3a6] sm:hidden">{String(active + 1).padStart(2, "0")} / 03</p>
        </div>
      </div>
    </section>
  );
}
