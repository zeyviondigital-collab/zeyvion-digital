"use client";

import { useState } from "react";
import { PLANS, priceText, type Plan } from "./packages";

const PROBLEMS: [string, string][] = [
  ["One thing on my site is broken", "website-quick-fix"],
  ["Customers can't check out", "store-recovery"],
  ["My site looks dated", "professional-redesign"],
  ["I want to dropship with CJ", "dropshipping-pro"],
  ["I need a complete store", "premium-ecommerce"],
  ["Stock and orders are too manual", "advanced-automation"],
  ["I need someone to maintain it", "essential-care"],
];

/** Turns the visitor's problem into the matching package. */
export function StoreFinder({ onSee, onChoose }: { onSee: (plan: Plan) => void; onChoose: (plan: Plan) => void }) {
  const [picked, setPicked] = useState("store-recovery");
  const plan = PLANS.find((item) => item.id === picked)!;

  return (
    <div className="us-glass us-glass-still p-5 sm:p-7">
      <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">What&apos;s going on with your store?</h2>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Your situation">
        {PROBLEMS.map(([label, id]) => (
          <button key={id} type="button" aria-pressed={picked === id} onClick={() => setPicked(id)} className="us-chip">{label}</button>
        ))}
      </div>
      <div aria-live="polite" className="mt-5 border-t border-white/15 pt-5">
        <p className="text-sm text-slate-300">Where to start</p>
        <p className="mt-1 flex flex-wrap items-baseline justify-between gap-x-4 text-2xl font-semibold text-white">{plan.name}<span className="text-lg text-[#9DEBFF]">from {priceText(plan)}</span></p>
        <p className="mt-2 text-[15px] leading-6 text-slate-300 sm:min-h-12">{plan.bestFor}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button type="button" onClick={() => onChoose(plan)} className="us-btn us-btn-primary flex-1">Get Started</button>
          <button type="button" onClick={() => onSee(plan)} className="us-btn us-btn-glass flex-1">See what&apos;s included</button>
        </div>
      </div>
    </div>
  );
}
