"use client";

import { useState } from "react";
import { AUDIENCES } from "./services";

/** Shows each kind of business where to start. Each item opens the form with that service chosen. */
export function AudiencePicker() {
  const [id, setId] = useState(AUDIENCES[0].id);
  const audience = AUDIENCES.find((item) => item.id === id)!;
  return (
    <div className="us-glass us-glass-still p-5 sm:p-7">
      <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">What kind of business do you run?</h2>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Your business">
        {AUDIENCES.map((item) => <button key={item.id} type="button" aria-pressed={item.id === id} onClick={() => setId(item.id)} className="us-chip">{item.label}</button>)}
      </div>
      <div aria-live="polite" className="mt-5 border-t border-white/15 pt-5">
        <p className="text-lg font-semibold text-white">{audience.lead}</p>
        <ul className="mt-2 divide-y divide-white/10">
          {audience.picks.map(([service, text]) => (
            <li key={service}>
              <a href="#contact" data-service={service} className="group flex min-h-14 items-center justify-between gap-4 py-2.5">
                <span><b className="block text-[15px] font-semibold text-white group-hover:text-[#9DEBFF]">{service}</b><span className="block text-sm leading-5 text-slate-300">{text}</span></span>
                <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-[#29D9FF]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5" /></svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
