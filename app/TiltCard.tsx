"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** CSS-only depth: follows the mouse on desktop and the scroll position on touch screens. No WebGL. */
export function TiltCard({ children, className = "", max = 9 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const set = (x: number, y: number) => { el.style.transform = `perspective(900px) rotateX(${x.toFixed(2)}deg) rotateY(${y.toFixed(2)}deg)`; };

    if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const move = (event: PointerEvent) => {
        const box = el.parentElement!.getBoundingClientRect();
        set((0.5 - (event.clientY - box.top) / box.height) * max, ((event.clientX - box.left) / box.width - 0.5) * max * 1.4);
      };
      const leave = () => set(0, 0);
      const area = el.parentElement!;
      area.addEventListener("pointermove", move);
      area.addEventListener("pointerleave", leave);
      return () => { area.removeEventListener("pointermove", move); area.removeEventListener("pointerleave", leave); };
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const box = el.parentElement!.getBoundingClientRect();
      const offset = (box.top + box.height / 2) / innerHeight - 0.5;
      const side = (box.left + box.width / 2) / innerWidth - 0.5;
      set(Math.max(-1, Math.min(1, -offset * 1.6)) * max, side * max * 1.6);
    };
    const queue = () => { frame ||= requestAnimationFrame(update); };
    const observer = new IntersectionObserver(([entry]) => {
      removeEventListener("scroll", queue);
      if (entry.isIntersecting) { addEventListener("scroll", queue, { passive: true }); queue(); }
    });
    observer.observe(el.parentElement!);
    return () => { observer.disconnect(); removeEventListener("scroll", queue); cancelAnimationFrame(frame); };
  }, [max]);

  return (
    <div ref={ref} className={"transition-transform duration-200 ease-out will-change-transform " + className}>
      {children}
    </div>
  );
}
