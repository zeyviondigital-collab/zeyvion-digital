"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

/** Glass panel that leans toward the mouse and catches light under it. Touch screens get a still card. */
export function GlassCard({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  const move = (event: PointerEvent) => {
    const el = ref.current;
    if (!el || event.pointerType !== "mouse") return;
    const box = el.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    // Wide cards lean less, so their edges travel about as far as a narrow card's.
    const lean = Math.min(5, 1900 / box.width);
    el.style.setProperty("--rx", `${((0.5 - y) * lean).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((x - 0.5) * lean).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
  };
  const leave = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };

  return (
    <div ref={ref} id={id} onPointerMove={move} onPointerLeave={leave} className={"us-glass " + className}>
      {children}
    </div>
  );
}
