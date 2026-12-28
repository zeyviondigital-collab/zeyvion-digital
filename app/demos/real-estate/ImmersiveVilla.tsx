"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

const scenes = [
  {
    id: "arrival",
    label: "The arrival",
    title: "A statement in stone.",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2000&q=82",
    position: "center 52%",
  },
  {
    id: "living",
    label: "The living",
    title: "Light. Space. Serenity.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=82",
    position: "center 55%",
  },
  {
    id: "retreat",
    label: "The retreat",
    title: "Your own quiet world.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2000&q=82",
    position: "center 52%",
  },
  {
    id: "details",
    label: "The details",
    title: "Every detail, considered.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=82",
    position: "center 55%",
  },
  {
    id: "exterior",
    label: "The estate",
    title: "Made for a life well lived.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=82",
    position: "center 55%",
  },
];

export default function ImmersiveVilla() {
  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  // Load the first view straight away and the others once the page is up.
  const [ready, setReady] = useState(false);
  useEffect(() => { const timer = setTimeout(() => setReady(true), 600); return () => clearTimeout(timer); }, []);
  const startX = useRef(0);
  const lastX = useRef(0);
  const moved = useRef(false);

  const go = (direction: number) => {
    setActive((current) => (current + direction + scenes.length) % scenes.length);
    setDragOffset(0);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") { event.preventDefault(); go(1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); go(-1); }
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    startX.current = event.clientX;
    lastX.current = event.clientX;
    moved.current = false;
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const delta = event.clientX - startX.current;
    lastX.current = event.clientX;
    if (Math.abs(delta) > 5) moved.current = true;
    setDragOffset(Math.max(-110, Math.min(110, delta * 0.22)));
  };

  const onPointerUp = () => {
    if (!dragging) return;
    const delta = lastX.current - startX.current;
    setDragging(false);
    setDragOffset(0);
    if (Math.abs(delta) > 55) go(delta < 0 ? 1 : -1);
  };

  return (
    <section className="relative isolate min-h-[760px] overflow-hidden bg-[#090b0c] text-white sm:min-h-[820px] lg:h-[min(920px,calc(100svh-72px))] lg:min-h-[760px]">
      <div
        className={`absolute inset-0 cursor-grab touch-pan-y select-none overflow-hidden ${dragging ? "cursor-grabbing" : ""}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
        tabIndex={0}
        aria-label="Villa photography. Drag, or use the left and right arrow keys"
        role="group"
      >
        {scenes.map((scene, index) => (
          <div
            key={scene.id}
            className="absolute inset-0 transition-[opacity,transform] duration-1000 ease-[cubic-bezier(.2,.7,.2,1)]"
            style={{
              opacity: active === index ? 1 : 0,
              transform: active === index
                ? `scale(1.04) translateX(${dragOffset}px)`
                : `scale(1.12) translateX(${index < active ? "-2%" : "2%"})`,
              backgroundImage: ready || index === active ? `url("${scene.image}")` : undefined,
              backgroundSize: "cover",
              backgroundPosition: scene.position,
              backgroundRepeat: "no-repeat",
              backgroundColor: "#090b0c",
              pointerEvents: "none",
            }}
          />
        ))}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080a0b]/90 via-[#080a0b]/55 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080a0b]/90 via-transparent to-[#080a0b]/20" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_42%,transparent_15%,rgba(0,0,0,.24)_100%)]" />
      </div>

      <div className="pointer-events-none relative z-10 mx-auto flex min-h-[760px] max-w-[1440px] flex-col justify-between px-5 pb-16 pt-12 sm:min-h-[820px] sm:px-9 sm:pb-20 sm:pt-16 lg:h-full lg:min-h-0 lg:px-16 lg:pb-20 lg:pt-14">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-[#d9c39a]" />
            <span className="text-sm text-[#e9d8b8]">Private collection</span>
          </div>
          <span className="rounded-full border border-white/25 bg-black/20 px-4 py-1.5 text-sm text-white/85 backdrop-blur-md">Dubai</span>
        </div>

        <div className="max-w-[680px] pb-24 pt-24 sm:pb-28 lg:pb-28">
          <p className="mb-5 text-base text-[#e6d0a6]">{scenes[active].label}</p>
          <h1 className="max-w-[660px] text-[clamp(3.4rem,8vw,7.4rem)] font-light leading-[0.91] tracking-[-0.065em] text-white drop-shadow-[0_8px_35px_rgba(0,0,0,.35)]">
            {scenes[active].title}
          </h1>
          <p className="mt-7 max-w-[430px] text-sm leading-7 text-white/85 sm:text-base sm:leading-8">
            A considered collection of exceptional spaces, where architecture, natural textures and light come together.
          </p>
          <div className="pointer-events-auto mt-8 flex flex-wrap gap-3">
            <a href="/estate-walk-in" className="inline-flex min-h-12 items-center bg-[#d9c39a] px-7 py-4 text-sm font-semibold text-[#171613] shadow-[0_12px_45px_rgba(0,0,0,.25)] transition hover:bg-[#f0dfbd]">Walk the villa in 3D</a>
            <a href="#collection" className="inline-flex min-h-12 items-center border border-white/50 bg-black/25 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-black">Discover the collection</a>
          </div>
        </div>

        <div className="pointer-events-auto flex flex-col justify-between gap-5 border-t border-white/25 pt-5 sm:flex-row sm:items-end">
          <div className="flex flex-wrap gap-2">
            {scenes.map((scene, index) => (
              <button
                key={scene.id}
                type="button"
                aria-pressed={active === index}
                onClick={() => setActive(index)}
                className={`min-h-11 border px-4 py-2 text-sm backdrop-blur-md transition ${active === index ? "border-[#e3cda4] bg-[#e3cda4] text-[#171613]" : "border-white/35 bg-black/25 text-white hover:border-white/70 hover:bg-black/45"}`}
              >
                {scene.label}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between gap-5 sm:justify-end">
            <p className="hidden text-sm text-white/80 sm:block">Drag to explore</p>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => go(-1)} aria-label="Previous view" className="grid h-11 w-11 place-items-center border border-white/40 bg-black/25 text-lg text-white transition hover:bg-white hover:text-black">←</button>
              <span className="min-w-12 text-center text-sm tabular-nums text-[#e6d0a6]">{active + 1} / {scenes.length}</span>
              <button type="button" onClick={() => go(1)} aria-label="Next view" className="grid h-11 w-11 place-items-center border border-white/40 bg-black/25 text-lg text-white transition hover:bg-white hover:text-black">→</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
