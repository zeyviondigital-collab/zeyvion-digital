"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { InquiryForm } from "../InquiryForm";
import { WhatsAppButton } from "../WhatsAppButton";
import { PlanCard, WhatsAppLink } from "./PlanCard";
import { PlanCompare } from "./PlanCompare";
import { SapphireGem } from "./SapphireGem";
import { StoreFinder } from "./StoreFinder";
import { UsHeader } from "./UsHeader";
import { FAQS, NOT_INCLUDED, TERMS } from "./copy";
import { FREE_REVIEW, GROUPS, PLANS, planValue, priceText, serviceOf, type Plan, type PlanGroup } from "./packages";

const GENERAL_MESSAGE = "Hi Zeyvion, I'd like a free initial review of my website. The address is: ";
const OPTIONS = [
  { value: FREE_REVIEW, label: FREE_REVIEW },
  ...PLANS.map((plan) => ({ value: planValue(plan), label: `${plan.name} - from ${priceText(plan)}` })),
  { value: "Custom Project", label: "Custom Project" },
];
const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

export function UsSolutions() {
  const [group, setGroup] = useState<PlanGroup>("ecommerce");
  const [pkg, setPkg] = useState("");
  const tabs = useRef<Record<string, HTMLButtonElement | null>>({});
  const campaign = useRef("");
  const plan = PLANS.find((item) => planValue(item) === pkg);

  // Ads can link straight to a package or tab: ?plan=store-recovery or ?tab=care
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const linked = PLANS.find((item) => item.id === query.get("plan"));
    const tab = linked?.group ?? GROUPS.find((item) => item.id === query.get("tab"))?.id;
    if (tab) setGroup(tab);
    if (linked) setPkg(planValue(linked));
    campaign.current = ["utm_source", "utm_medium", "utm_campaign", "utm_content"]
      .filter((key) => query.get(key)).map((key) => `${key}=${query.get(key)!.replace(/\s+/g, " ").slice(0, 60)}`).join(", ");
  }, []);

  const choose = (item: Plan) => { setPkg(planValue(item)); scrollTo("contact"); };
  const review = () => { setPkg(FREE_REVIEW); scrollTo("contact"); };
  const see = (item: Plan) => {
    setGroup(item.group);
    requestAnimationFrame(() => scrollTo(item.id));
  };
  const onTabKey = (event: KeyboardEvent) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    const next = GROUPS[(GROUPS.findIndex((item) => item.id === group) + step + GROUPS.length) % GROUPS.length].id;
    setGroup(next);
    tabs.current[next]?.focus();
  };

  const summary = plan ? [["Service", serviceOf(plan)], ["Package", plan.name], ["Starting price", `${priceText(plan)} USD`]]
    : pkg === FREE_REVIEW ? [["Service", FREE_REVIEW], ["Price", "Free"]] : null;
  const context = () => [
    ...(summary ?? [["Package", pkg || "Not decided yet"]]).map(([key, value]) => `${key}: ${value}`),
    "Page: /us/ecommerce-solutions",
    ...(campaign.current ? [`Campaign: ${campaign.current}`] : []),
  ].join("\n");

  return (
    <div className="us-page min-h-screen bg-[#050716] text-slate-100">
      <UsHeader onReview={review} />
      <main>
        <section className="relative isolate overflow-hidden px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:px-12 lg:pb-20 lg:pt-14">
          <SapphireGem className="pointer-events-none absolute -right-16 top-0 -z-10 w-72 opacity-25 sm:w-96 lg:hidden" />
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center">
            <div>
              <h1 className="text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.045em] text-white sm:text-6xl xl:text-7xl">Get your online store fixed, rebuilt, or automated.</h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">Website repair starts at $149 and complete stores at $1,499. You approve a written scope and quote before any work begins.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button type="button" onClick={review} className="us-btn us-btn-primary !px-7">Request Free Initial Review</button>
                <a href="#packages" className="us-btn us-btn-glass !px-7">See packages</a>
              </div>
            </div>
            <div className="relative lg:pt-32">
              <SapphireGem className="pointer-events-none absolute left-1/2 top-[-34px] hidden w-[27rem] -translate-x-1/2 lg:block" />
              <StoreFinder onSee={see} onChoose={choose} />
            </div>
          </div>
        </section>

        <section id="packages" className="us-section border-t border-white/10 bg-[#080D20]">
          <div className="mx-auto max-w-7xl">
            <h2 className="us-h2">Website Repair &amp; <span className="whitespace-nowrap">E-Commerce</span> Solutions</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">All prices are starting prices in US dollars. We confirm the final scope after a technical audit.</p>
            <div role="tablist" aria-label="Package type" onKeyDown={onTabKey} className="mt-9 grid grid-cols-3 rounded-2xl border border-[#29D9FF]/25 bg-[#0B1128] p-1.5 sm:inline-grid sm:min-w-[34rem]">
              {GROUPS.map((item) => (
                <button key={item.id} ref={(el) => { tabs.current[item.id] = el; }} type="button" role="tab" id={`tab-${item.id}`} aria-controls={`panel-${item.id}`} aria-selected={group === item.id} tabIndex={group === item.id ? 0 : -1} onClick={() => setGroup(item.id)}
                  className={"min-h-12 rounded-xl px-1.5 text-sm font-semibold transition-colors sm:text-base " + (group === item.id ? "bg-gradient-to-r from-[#D8FFF1] to-[#29D9FF] text-[#06101c]" : "text-slate-200 hover:text-white")}>{item.tab}</button>
              ))}
            </div>
            {GROUPS.map((item) => {
              const plans = PLANS.filter((entry) => entry.group === item.id).sort((a, b) => Number(!!b.recommended) - Number(!!a.recommended));
              return (
                <div key={item.id} role="tabpanel" id={`panel-${item.id}`} aria-labelledby={`tab-${item.id}`} hidden={group !== item.id}>
                  <p className="mt-6 text-base text-slate-300">{item.intro}</p>
                  <div className="mt-6 grid gap-5 lg:grid-cols-3 lg:gap-6">
                    {plans.map((entry) => <div key={entry.id} className={"us-stage " + (entry.recommended ? "lg:col-span-3" : "")}><PlanCard plan={entry} onChoose={choose} /></div>)}
                    {item.id === "repair" && (
                      <div className="flex flex-col rounded-3xl border border-dashed border-[#29D9FF]/35 p-6 sm:p-8">
                        <h3 className="text-2xl font-semibold tracking-tight text-white">Not sure what&apos;s wrong?</h3>
                        <p className="mt-2 text-[15px] leading-6 text-slate-300">Send your website address and tell us what you&apos;re seeing. We take a first look and reply with the package that fits, at no cost. It does not replace the full technical audit.</p>
                        <button type="button" onClick={review} className="us-btn us-btn-glass mt-6 lg:mt-auto">Request Free Initial Review</button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section id="compare" className="us-section">
          <div className="mx-auto max-w-7xl">
            <h2 className="us-h2 mb-8">Compare packages</h2>
            <PlanCompare onChoose={choose} />
          </div>
        </section>

        <section id="scope" className="us-section border-y border-white/10 bg-[#080D20]">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
            <div>
              <h2 className="us-h2">What the price covers, and what it doesn&apos;t</h2>
              <p className="mt-7 font-semibold text-white">Billed separately</p>
              <ul className="mt-3 space-y-2 text-base text-slate-300">{NOT_INCLUDED.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
            <dl className="divide-y divide-white/10 border-y border-white/10">
              {TERMS.map(([title, text]) => <div key={title} className="grid gap-1 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6"><dt className="font-semibold text-white">{title}</dt><dd className="text-base leading-7 text-slate-300">{text}</dd></div>)}
            </dl>
          </div>
        </section>

        <section id="faqs" className="us-section">
          <div className="mx-auto max-w-4xl">
            <h2 className="us-h2">Common questions</h2>
            <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {FAQS.map(([q, a]) => (
                <details key={q} className="group">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-4 text-lg font-medium text-white [&::-webkit-details-marker]:hidden">{q}<span aria-hidden="true" className="text-2xl font-light text-[#29D9FF] transition group-open:rotate-45">+</span></summary>
                  <p className="max-w-2xl pb-6 text-base leading-7 text-slate-300">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="us-section border-t border-white/10 bg-[#080D20]">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="us-h2">Tell us about your store</h2>
              <p className="mt-4 max-w-md text-lg leading-8 text-slate-200">Include your website address and what you want fixed or built.</p>
              <ol className="mt-8 space-y-5 text-base leading-7 text-slate-300">
                <li><b className="block font-semibold text-white">1. We take a first look</b>The initial review is free and carries no obligation.</li>
                <li><b className="block font-semibold text-white">2. You get a written scope and quote</b>It lists the deliverables, the timeline, and any third-party costs.</li>
                <li><b className="block font-semibold text-white">3. Work starts when you approve it</b>Nothing is charged before you accept the quote.</li>
              </ol>
              <WhatsAppLink message={GENERAL_MESSAGE} className="mt-8 !px-7">Message us on WhatsApp</WhatsAppLink>
              <address className="mt-8 border-t border-white/10 pt-6 text-base not-italic leading-7 text-slate-300">
                <b className="font-semibold text-white">Zeyvion Digital LLC</b><br />30 N Gould St Ste R, Sheridan, WY 82801<br />
                <a className="text-[#9DEBFF] underline underline-offset-4" href="mailto:osama@zeyviondigital.com">osama@zeyviondigital.com</a>
              </address>
            </div>
            <InquiryForm
              currency="USD" pkg={pkg} onPkgChange={setPkg} options={OPTIONS} context={context}
              summary={summary && (
                <dl data-testid="selection" className="grid gap-x-4 gap-y-1 rounded-xl border border-[#29D9FF]/30 bg-[#29D9FF]/[0.07] px-4 py-3 text-sm sm:grid-cols-3">
                  {summary.map(([key, value]) => <div key={key} className="flex justify-between gap-3 sm:block"><dt className="text-slate-300">{key}</dt><dd className="font-semibold text-white">{value}</dd></div>)}
                </dl>
              )}
            />
          </div>
        </section>
      </main>
      <WhatsAppButton message={GENERAL_MESSAGE} compact />
    </div>
  );
}
