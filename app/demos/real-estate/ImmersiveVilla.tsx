"use client";

import { useEffect, useState } from "react";

const scenes = [
  {
    eyebrow: "01 / The arrival",
    title: "An entrance\nthat makes a statement.",
    copy: "A first impression shaped by architecture, light and quiet grandeur.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2200&q=90",
  },
  {
    eyebrow: "02 / The living space",
    title: "Room to breathe.\nSpace to belong.",
    copy: "Sculptural interiors, considered materials and a seamless connection to the outdoors.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=90",
  },
  {
    eyebrow: "03 / The horizon",
    title: "Where the day\nends beautifully.",
    copy: "An infinity-edge moment with nothing between you and the view.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=90",
  },
];

export default function ImmersiveVilla() {
  const [active, setActive] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onScroll = () => {
      const section = document.getElementById("immersive-villa");
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height - window.innerHeight)));
      setActive(Math.min(2, Math.floor(progress * 3)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const move = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setTilt({
      x: ((event.clientY - rect.top) / rect.height - 0.5) * -5,
      y: ((event.clientX - rect.left) / rect.width - 0.5) * 7,
    });
  };

  return (
    <section id="immersive-villa" className="relative h-[100svh] min-h-[620px] bg-[#080b18]">
      <div className="relative flex h-full min-h-[620px] items-center overflow-hidden">
        {scenes.map((scene, index) => (
          <div
            key={scene.eyebrow}
            aria-hidden={active !== index}
            className={`absolute inset-0 transition-opacity duration-1000 ${active === index ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            <div
              className="absolute inset-[-3%] scale-[1.08] bg-cover bg-center transition-transform duration-700 ease-out will-change-transform"
              style={{
                backgroundImage: `url('${scene.image}')`,
                transform: active === index ? `scale(1.08) translate3d(${tilt.y * 1.15}px, ${tilt.x * 1.15}px, 0)` : "scale(1.16)",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#080b18]/95 via-[#080b18]/65 to-[#080b18]/10" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080b18] via-transparent to-[#080b18]/35" />
          </div>
        ))}

        <div
          onMouseMove={move}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8"
          style={{ perspective: "1200px" }}
        >
          <div
            className="max-w-3xl transition-transform duration-500 ease-out"
            style={{ transform: `rotateX(${tilt.x * 0.18}deg) rotateY(${tilt.y * 0.18}deg)` }}
          >
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#d8bd8a]/35 bg-[#080b18]/45 px-4 py-2.5 backdrop-blur-xl">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(103,232,249,.9)]" />
              <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#ead7b1]">Immersive residence experience</span>
            </div>
            <p className="text-[10px] font-bold uppercase tracking-[0.38em] text-cyan-200">{scenes[active].eyebrow}</p>
            <h1 className="mt-6 whitespace-pre-line text-5xl font-light leading-[1.04] tracking-[-0.045em] text-white sm:text-7xl lg:text-[88px]">
              {scenes[active].title.split("\n")[0]}<br />
              <span className="bg-gradient-to-r from-[#f0dfbd] via-[#d8bd8a] to-cyan-200 bg-clip-text font-semibold text-transparent">{scenes[active].title.split("\n")[1]}</span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-8 text-slate-200/80 sm:text-lg">{scenes[active].copy}</p>
            <a href="#collection" className="mt-10 inline-flex items-center gap-4 rounded-full bg-gradient-to-r from-[#e5d0a2] to-[#b99a63] px-7 py-4 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#111827] shadow-[0_12px_40px_rgba(216,189,138,.2)] transition hover:-translate-y-1">
              Explore the residence <span aria-hidden="true">↘</span>
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-5 right-5 z-20 mx-auto flex max-w-7xl items-end justify-between sm:left-8 sm:right-8">
          <div className="flex gap-2">
            {scenes.map((scene, index) => (
              <button
                key={scene.eyebrow}
                type="button"
                aria-label={`Show scene ${index + 1}: ${scene.eyebrow}`}
                aria-pressed={active === index}
                onClick={() => setActive(index)}
                className={`h-1.5 rounded-full transition-all duration-500 ${active === index ? "w-14 bg-[#e8d3a6]" : "w-6 bg-white/35 hover:bg-white/70"}`}
              />
            ))}
          </div>
          <p className="hidden text-[9px] font-semibold uppercase tracking-[0.28em] text-white/65 sm:block">Move your cursor to explore the depth <span className="ml-2 text-cyan-200">↓</span></p>
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#e8d3a6] sm:hidden">{String(active + 1).padStart(2, "0")} / 03</p>
        </div>
      </div>
    </section>
  );
}
