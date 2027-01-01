"use client";

import { useEffect, useState } from "react";
import { useUsVisit } from "./market";
import { AD_MESSAGE, US_MESSAGE, whatsappHref } from "./whatsapp";

/** Floating chat link. Steps aside while the enquiry form is on screen so it never covers a field. */
export function WhatsAppButton({ message, compact = false }: { message?: string; /** Icon only on phones. */ compact?: boolean }) {
  const [hidden, setHidden] = useState(false);
  const usVisit = useUsVisit();

  useEffect(() => {
    const form = document.querySelector("#contact form");
    if (!form) return;
    const observer = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting));
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={whatsappHref(message ?? (usVisit ? US_MESSAGE : AD_MESSAGE))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      tabIndex={hidden ? -1 : undefined}
      aria-hidden={hidden || undefined}
      className={"fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 inline-flex min-h-14 items-center gap-2.5 rounded-full bg-[#25D366] " + (compact ? "px-4 sm:px-5" : "px-5") + " text-[15px] font-bold text-[#04210f] shadow-[0_10px_30px_-6px_rgba(0,0,0,.6)] transition hover:bg-[#4be383] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:bottom-6 sm:right-6 " + (hidden ? "pointer-events-none translate-y-6 opacity-0" : "")}
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 5.5h16v11H11l-4.5 3.5v-3.5H4z" />
        <path d="M8 9.5h8M8 12.8h5" />
      </svg>
      {!compact && <span className="sm:hidden">WhatsApp</span>}
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
