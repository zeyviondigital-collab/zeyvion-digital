"use client";

import Link from "next/link";
import { useState } from "react";
import { SimilarBuildLink } from "../SimilarBuildLink";
import { categories, concepts } from "./concepts";
import { ConceptMockup } from "./ConceptMockup";
import { similarBuildMessage, whatsappHref } from "../whatsapp";

export function PortfolioGrid() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const visible = concepts.filter((item) => active === "All" || item.category === active);

  return (
    <>
      <div role="group" aria-label="Filter concepts by category" className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        {categories.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={active === name}
            onClick={() => setActive(name)}
            className={"min-h-11 shrink-0 rounded-full border px-5 text-sm font-medium transition " + (active === name ? "border-[#29D9FF] bg-[#29D9FF] text-[#06101c]" : "border-white/20 text-white/75 hover:border-white/50 hover:text-white")}
          >
            {name}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{visible.length === 1 ? "1 concept shown" : `${visible.length} concepts shown`}</p>

      <div className="grid gap-6 md:grid-cols-6">
        {visible.map((item, index) => {
          const large = active !== "All" || index < 2;
          return (
            <article
              key={item.slug}
              className={"flex flex-col overflow-hidden rounded-[1.5rem] bg-[#0D1530] ring-1 ring-white/10 " + (large ? "md:col-span-6 lg:grid lg:grid-cols-[1.45fr_1fr]" : "md:col-span-3 xl:col-span-2 md:last:col-span-6 xl:last:col-span-2")}
            >
              <ConceptMockup concept={item} large={large} priority={index === 0} />
              <div className={"flex flex-1 flex-col " + (large ? "justify-center p-6 sm:p-9" : "p-6")}>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
                  <span className="rounded-full bg-[#29D9FF]/15 px-3 py-1 font-semibold text-[#9DEBFF]">Concept Demo</span>
                  <span className="text-white/60">{item.number} · {item.category}</span>
                </div>
                {item.highlight && <p className="mt-4 text-base font-semibold text-[#9DEBFF]">{item.highlight.label}</p>}
                <h3 className={(item.highlight ? "mt-1.5 " : "mt-4 ") + "font-semibold tracking-tight " + (large ? "text-3xl sm:text-4xl" : "text-2xl")}>{item.title}</h3>
                <dl className="mt-5 space-y-3 text-[15px] leading-6">
                  <div><dt className="font-semibold text-white/60">Problem</dt><dd className="text-white/85">{item.problem}</dd></div>
                  <div><dt className="font-semibold text-[#9DEBFF]">Solution</dt><dd className="text-white">{item.solution}</dd></div>
                </dl>
                {item.highlight && <p className="mt-5 text-[15px] leading-6 text-white/85">{item.highlight.text}</p>}
                <p className="mt-5 text-sm text-white/55">{item.tags.join(" · ")}</p>
                <div className={"mt-auto flex flex-wrap gap-3 pt-7 " + (large ? "lg:mt-0" : "")}>
                  {item.walk && <a href={item.walk} aria-label={`Walk in, in 3D: ${item.title}`} className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#29D9FF] px-6 text-sm font-bold text-[#06101c] transition hover:bg-[#9DEBFF]">Walk in, in 3D</a>}
                  <Link href={item.href} aria-label={`${item.walk ? "Open the full site" : "Open interactive concept"}: ${item.title}`} className={"inline-flex min-h-12 items-center justify-center rounded-full px-5 text-sm font-bold transition " + (item.walk ? "border border-white/30 text-white hover:border-[#29D9FF] hover:text-[#9DEBFF]" : "bg-[#29D9FF] text-[#06101c] hover:bg-[#9DEBFF]")}>{item.walk ? "Open the full site" : "Open interactive concept"}</Link>
                  <SimilarBuildLink slug={item.slug} label={`Request Similar Build: ${item.title}`} className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-5 text-sm font-semibold text-white transition hover:border-[#29D9FF] hover:text-[#9DEBFF]">Request Similar Build</SimilarBuildLink>
                  <a href={whatsappHref(similarBuildMessage(item.title))} target="_blank" rel="noopener noreferrer" aria-label={`Ask on WhatsApp: ${item.title}`} className="inline-flex min-h-12 items-center px-2 text-sm font-semibold text-[#7ff0a8] underline underline-offset-4 transition hover:text-white">Ask on WhatsApp</a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
