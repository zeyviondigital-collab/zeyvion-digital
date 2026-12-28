
"use client";

import React, { useEffect, useState } from "react";
import { concepts } from "./portfolio/concepts";

type Currency = "PKR" | "USD";

type PackageItem = {
  name: string;
  subtitle: string;
  title: string;
  description: string;
  pkr: number;
  usd: number;
  features: string[];
  recommended?: boolean;
  example?: { label: string; href: string };
};

// Keep these in step with public/zeyvion-walk-in/content.js
const packages: PackageItem[] = [
  {
    name: "Starter Website",
    subtitle: "For new and local businesses",
    title: "Starter Business Website",
    description: "A clean website that makes it easy for customers to message you on WhatsApp.",
    pkr: 25000,
    usd: 99,
    features: ["5 pages", "Mobile-first design", "WhatsApp ready"],
  },
  {
    name: "3D Signature Store",
    subtitle: "For brands selling online",
    title: "3D Signature Shopify / E-Commerce Store",
    description: "An online store with depth and movement that stays quick on a phone.",
    pkr: 45000,
    usd: 179,
    features: ["Shopify or e-commerce store", "Lightweight 3D-tilt product cards", "Floating hero section", "Fast mobile checkout"],
    recommended: true,
  },
  {
    name: "3D Walk-In Studio",
    subtitle: "For brands that want to be remembered",
    title: "3D Walk-In Studio Experience",
    description: "Visitors scroll to walk through your own 3D space.",
    pkr: 85000,
    usd: 349,
    features: ["Full scroll-through 3D showcase", "Built like our own walk-in studio", "Works on phone, tablet and desktop", "3 revisions included"],
    example: { label: "See a live example", href: "/zeyvion-walk-in/index.html" },
  },
];

const PRICING_NOTE = "Domain, hosting, and Shopify subscription billed separately at actual cost (or assisted setup available).";

type ExtraService = {
  name: string;
  description: string;
  pkr: number;
  usd: number;
  recurring?: string;
  /** Smaller website jobs. Keep these below the Starter Website price. */
  website?: boolean;
};

const extraServices: ExtraService[] = [
  {
    name: "Landing Page",
    description: "One focused page for a product or campaign. Need 5 pages? Choose the Starter Website.",
    pkr: 15000,
    usd: 59,
    website: true,
  },
  {
    name: "Website Redesign",
    description: "A fresh look for the website you already have. New pages or a full rebuild are quoted as a package.",
    pkr: 20000,
    usd: 79,
    website: true,
  },
  {
    name: "Website Maintenance",
    description: "Updates, backups and routine website care.",
    pkr: 5000,
    usd: 49,
    recurring: "/ month",
    website: true,
  },
  {
    name: "Logo & Brand Identity",
    description: "Professional logo, colors and brand identity.",
    pkr: 15000,
    usd: 149,
  },
  {
    name: "AI & Business Automation",
    description: "Automate repetitive business tasks and workflows.",
    pkr: 40000,
    usd: 499,
  },
  {
    name: "SEO Management",
    description: "Ongoing SEO improvements and reporting.",
    pkr: 15000,
    usd: 199,
    recurring: "/ month",
  },
  {
    name: "Social Media Management",
    description: "Content planning and social media management.",
    pkr: 25000,
    usd: 299,
    recurring: "/ month",
  },
  {
    name: "Content Creation",
    description: "Creative content for websites and digital platforms.",
    pkr: 15000,
    usd: 149,
  },
];

function formatPrice(value: number, currency: Currency) {
  if (currency === "PKR") {
    return `Rs. ${value.toLocaleString("en-PK")}`;
  }

  return `$${value.toLocaleString("en-US")}`;
}

const serviceGroups = [
  { title: "Smaller website jobs", note: "For when you don't need a full package. Each starts below the 5-page Starter Website.", items: extraServices.filter((item) => item.website), grid: "sm:grid-cols-2 lg:grid-cols-3" },
  { title: "Other services", note: "Separate work, not part of the website packages.", items: extraServices.filter((item) => !item.website), grid: "sm:grid-cols-2 lg:grid-cols-6 lg:[&>*]:col-span-2 lg:[&>*:nth-last-child(-n+2)]:col-span-3 sm:max-lg:[&>*:last-child]:col-span-2" },
];

const packageValue = (item: PackageItem, currency: Currency) =>
  `${item.name} - ${formatPrice(currency === "PKR" ? item.pkr : item.usd, currency)} (${currency})`;

const serviceValue = (item: ExtraService, currency: Currency) =>
  `${item.name} - ${formatPrice(currency === "PKR" ? item.pkr : item.usd, currency)} ${currency}`;

export function PackagesAndContact() {
  const [currency, setCurrency] = useState<Currency>("USD");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const [pkg, setPkg] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [budget, setBudget] = useState("Not decided yet");
  const [message, setMessage] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [website, setWebsite] = useState("");

  useEffect(() => {
    const handleServiceSelected = (event: Event) => {
      const serviceName = (event as CustomEvent<string>).detail;
      if (!serviceName) return;
      setSelectedService(serviceName);
      setMessage((current) => current ? "Service of interest: " + serviceName + "\n\n" + current : "Service of interest: " + serviceName + "\n\n");
    };
    window.addEventListener("zeyvion:service-selected", handleServiceSelected);
    return () => window.removeEventListener("zeyvion:service-selected", handleServiceSelected);
  }, []);

  // "Request Similar Build" links arrive as /?concept=<slug>#contact
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("concept");
    const concept = concepts.find((item) => item.slug === slug);
    if (!concept) return;
    setPkg("Custom Project");
    setSelectedService(`Similar build: ${concept.title}`);
    setMessage(`Concept of interest: ${concept.title} (${concept.category})\n\nI would like something similar for my business. `);
  }, []);

  // Visitors whose device is set to Pakistan time start in PKR (same rule as the walk-in).
  useEffect(() => {
    try {
      if (Intl.DateTimeFormat().resolvedOptions().timeZone !== "Asia/Karachi") return;
    } catch {
      return;
    }
    setCurrency("PKR");
  }, []);

  const pickPkg = (value: string) => {
    setPkg(value);
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const changeCurrency = (value: Currency) => {
    setCurrency(value);
    document.documentElement.dataset.currency = value; // keeps the offer strip in the same currency

    // Keep the same choice, shown in the new currency.
    const samePackage = packages.find((item) => packageValue(item, currency) === pkg);
    const sameService = extraServices.find((item) => serviceValue(item, currency) === pkg);
    if (samePackage) setPkg(packageValue(samePackage, value));
    if (sameService) setPkg(serviceValue(sameService, value));
    setBudget("Not decided yet");
  };

  // HUBSPOT CRM FORM SUBMISSION
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSubmitting(true);
    setSubmitError("");
    setSubmitted(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          currency,
          package: pkg,
          budget,
          message,
          website,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "Your inquiry could not be submitted. Please try again."
        );
      }

      setSubmitted(true);
      setName("");
      setEmail("");
      setBudget("Not decided yet");
      setMessage("");
      setSelectedService("");
      setWebsite("");
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* PRICING SECTION */}

      <section
        id="pricing"
        className="relative overflow-hidden bg-[#080D20] px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
      >
        <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#5146E8]/10 blur-[140px]" />
        <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-[#29D9FF]/10 blur-[140px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="inline-flex rounded-full border border-[#29D9FF]/20 bg-[#29D9FF]/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.3em] text-[#29D9FF]">
              Investment & Packages
            </span>

            <h2 className="mt-7 text-4xl font-black tracking-tight text-white sm:text-5xl md:text-6xl">
              The Right Plan for
              <span className="block pb-[0.15em] bg-gradient-to-r from-[#29D9FF] via-[#8B43FF] to-[#5146E8] bg-clip-text text-transparent">
                Your Next Big Move.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-7 text-zinc-400 sm:text-base">
              Clear starting prices for Pakistan and international projects. Compare what is included, understand separate costs and choose a starting point that fits your goals.
            </p>
          </div>

          {/* CURRENCY SWITCH */}

          <div className="mb-10 flex flex-col items-center gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
              Select Your Pricing Currency
            </p>

            <div className="flex w-full max-w-[340px] flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-1.5 sm:w-auto sm:flex-row sm:rounded-full">
              <button
                type="button"
                onClick={() => changeCurrency("PKR")}
                className={`w-full rounded-xl px-4 py-3 text-xs font-bold transition sm:w-auto sm:rounded-full sm:px-6 sm:text-sm ${
                  currency === "PKR"
                    ? "bg-gradient-to-r from-[#D8FFF1] to-[#29D9FF] text-[#06101c] shadow-lg"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Pakistan · PKR
              </button>

              <button
                type="button"
                onClick={() => changeCurrency("USD")}
                className={`rounded-full px-6 py-3 text-sm font-bold transition ${
                  currency === "USD"
                    ? "bg-gradient-to-r from-[#D8FFF1] to-[#29D9FF] text-[#06101c] shadow-lg"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                International · USD
              </button>
            </div>

          </div>

          {/* PACKAGE CARDS */}

          <div className="mx-auto grid max-w-xl grid-cols-1 gap-6 lg:max-w-none lg:grid-cols-3">
            {packages.map((p) => (
              <div
                key={p.name}
                className={`relative flex flex-col justify-between overflow-hidden rounded-3xl border p-7 transition duration-300 hover:-translate-y-2 sm:p-8 ${
                  p.recommended
                    ? "border-[#29D9FF]/60 bg-gradient-to-b from-[#29D9FF]/10 via-[#5146E8]/[0.06] to-[#090B18] shadow-[0_0_40px_rgba(34,211,238,0.10)]"
                    : "border-white/10 bg-white/[0.035] hover:border-[#29D9FF]/40"
                }`}
              >
                {p.recommended && (
                  <div className="mb-5 inline-flex self-start rounded-full bg-gradient-to-r from-[#E7F7FF] to-[#8B43FF] px-3 py-2 text-[11px] font-black uppercase tracking-wider text-[#050711] sm:absolute sm:right-5 sm:top-5 sm:mb-0 sm:text-[10px]">
                    Recommended
                  </div>
                )}

                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#29D9FF]">
                    {p.name}
                  </span>

                  <h3 className="mt-3 text-2xl font-bold text-white sm:mt-5">
                    {p.title}
                  </h3>

                  <p className="mt-3 text-sm text-zinc-400">
                    {p.subtitle}
                  </p>

                  <p className="mt-4 text-sm leading-6 text-zinc-400">
                    {p.description}
                  </p>

                  <div className="mt-7">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="text-4xl font-black tracking-tight text-white sm:text-5xl">
                        {formatPrice(currency === "PKR" ? p.pkr : p.usd, currency)}
                      </span>
                      <span className="text-xs text-zinc-400">
                        starting at
                      </span>
                    </div>
                  </div>

                  <div className="mt-8 border-t border-white/10 pt-7">
                    <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
                      What's Included
                    </p>

                    <ul className="space-y-4">
                      {p.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex gap-3 text-sm leading-6 text-zinc-300"
                        >
                          <span className="font-bold text-[#29D9FF]">✓</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    {p.example && (
                      <a href={p.example.href} className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-[#29D9FF] underline underline-offset-4 hover:text-white">
                        {p.example.label}
                      </a>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    pickPkg(packageValue(p, currency))
                  }
                  className={`mt-9 w-full rounded-full py-4 text-sm font-bold transition ${
                    p.recommended
                      ? "bg-gradient-to-r from-[#D8FFF1] to-[#29D9FF] text-[#06101c] shadow-lg shadow-[#29D9FF]/20 hover:opacity-90"
                      : "border border-white/15 bg-white/[0.06] text-white hover:border-[#29D9FF]/50 hover:bg-white/10"
                  }`}
                >
                  Choose {p.name} →
                </button>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-8 max-w-3xl rounded-2xl border border-[#29D9FF]/30 bg-[#29D9FF]/[0.07] px-5 py-4 text-center text-base font-semibold leading-7 text-white">
            {PRICING_NOTE}
          </p>

          <p className="mx-auto mt-5 max-w-4xl text-center text-sm leading-6 text-zinc-300">
            All prices are starting estimates, not a final invoice. Before work begins, you receive a written scope and quotation. Renewals, paid tools, taxes and payment fees are separate unless your quotation explicitly includes them. No work starts without your approval.
          </p>

          {/* EXTRA SERVICES */}

          <div className="mt-28">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#29D9FF]">
                Beyond Website Development
              </span>

              <h3 className="mt-5 text-3xl font-black text-white sm:text-4xl">
                Additional Services
              </h3>

              <p className="mt-4 text-sm leading-7 text-zinc-400">
                Add more capabilities to your business with our creative,
                marketing and technology services.
              </p>
            </div>

            {serviceGroups.map((group) => (
              <div key={group.title} className="mb-12 last:mb-0">
                <h4 className="text-xl font-bold text-white">{group.title}</h4>
                <p className="mb-5 mt-1 text-sm leading-6 text-zinc-400">{group.note}</p>
                <div className={`grid gap-5 ${group.grid}`}>
              {group.items.map((service) => {
                const price =
                  currency === "PKR" ? service.pkr : service.usd;

                return (
                  <div
                    key={service.name}
                    className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.035] p-6 transition hover:-translate-y-1 hover:border-[#29D9FF]/40"
                  >
                    <h5 className="text-lg font-bold text-white">
                      {service.name}
                    </h5>

                    <p className="mt-3 min-h-[48px] text-sm leading-6 text-zinc-400">
                      {service.description}
                    </p>

                    <div className="mt-auto pt-6">
                      <p className="text-xs text-zinc-400">
                        Starting at
                      </p>
                      <p className="mt-1 text-2xl font-black text-[#29D9FF]">
                        {formatPrice(price, currency)}
                        {service.recurring && (
                          <span className="ml-2 text-xs font-normal text-zinc-400">
                            {service.recurring}
                          </span>
                        )}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        pickPkg(
                          `${service.name} - ${formatPrice(price, currency)} ${currency}`
                        )
                      }
                      className="mt-6 w-full rounded-full border border-white/15 px-4 py-3 text-xs font-bold text-white transition hover:border-[#29D9FF]/50 hover:bg-[#29D9FF]/10"
                    >
                      Enquire Now →
                    </button>
                  </div>
                );
              })}
                </div>
              </div>
            ))}
          </div>

          {/* DOMAIN AND HOSTING */}

          <div className="mt-20 overflow-hidden rounded-3xl border border-[#29D9FF]/20 bg-gradient-to-r from-[#29D9FF]/[0.08] via-[#8B43FF]/[0.07] to-[#5146E8]/[0.10] p-7 sm:p-10">
            <div className="grid gap-8 md:grid-cols-2 md:items-center">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#29D9FF]">
                  Domain & Hosting
                </span>

                <h3 className="mt-4 text-2xl font-black text-white sm:text-3xl">
                  Your Website Needs a Home.
                </h3>

                <p className="mt-4 text-sm leading-7 text-zinc-400">
                  We can help you register your domain, select hosting
                  and configure your website for launch.
                </p>
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                  <p className="font-bold text-white">
                    Domain Registration & Renewal
                  </p>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">
                    Domain purchase and yearly renewal are charged
                    separately at the provider's current price.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                  <p className="font-bold text-white">
                    Hosting & Server Subscription
                  </p>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">
                    Hosting, server resources and renewals are billed
                    separately according to the selected provider and plan.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#29D9FF]/20 bg-[#29D9FF]/[0.06] p-5">
                  <p className="font-bold text-[#29D9FF]">
                    Setup & Management Service
                  </p>
                  <p className="mt-2 text-sm text-zinc-300">
                    {currency === "PKR" ? "Rs. 5,000" : "$49"} one-time
                    starting fee for domain/hosting setup and configuration.
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-7 text-sm leading-6 text-zinc-300">
              Third-party subscriptions, premium themes, plugins, paid APIs,
              email services, taxes and payment gateway fees are not included
              unless specifically stated in your quotation.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}

      <section
        id="contact"
        className="relative overflow-hidden border-t border-white/10 bg-[#080D20] px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
      >
        <div className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-[#5146E8]/10 blur-[140px]" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 rounded-full bg-[#29D9FF]/[0.07] blur-[140px]" />

        <div className="relative mx-auto grid max-w-7xl gap-14 md:grid-cols-2 lg:gap-24">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#29D9FF]">
              Let's Work Together
            </span>

            <h2 className="mt-6 text-4xl font-black leading-tight text-white sm:text-6xl">
              Your Next Big
              <span className="block pb-[0.15em] bg-gradient-to-r from-[#29D9FF] via-[#8B43FF] to-[#5146E8] bg-clip-text text-transparent">
                Idea Starts Here.
              </span>
            </h2>

            <p className="mt-7 max-w-md leading-7 text-zinc-400">
              Have a project in mind? Tell us about your vision.
              Let's create something extraordinary together.
            </p>

            <div className="mt-9 rounded-2xl border border-[#29D9FF]/15 bg-[#29D9FF]/[0.045] p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#B8E9FF]">What happens next</p>
              <div className="mt-5 space-y-5">
                <div className="flex gap-4"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#29D9FF]/30 bg-[#29D9FF]/[0.08] text-xs font-bold text-[#29D9FF]">01</span><div><p className="font-semibold text-white">Share your project</p><p className="mt-1 text-sm leading-6 text-zinc-400">Tell us what you want to build, your goals and the services you need.</p></div></div>
                <div className="flex gap-4"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#29D9FF]/30 bg-[#29D9FF]/[0.08] text-xs font-bold text-[#29D9FF]">02</span><div><p className="font-semibold text-white">We review the details</p><p className="mt-1 text-sm leading-6 text-zinc-400">Your project brief is saved in our enquiry system for review.</p></div></div>
                <div className="flex gap-4"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#29D9FF]/30 bg-[#29D9FF]/[0.08] text-xs font-bold text-[#29D9FF]">03</span><div><p className="font-semibold text-white">Discuss the next steps</p><p className="mt-1 text-sm leading-6 text-zinc-400">We discuss deliverables, timeline, pricing and any third-party costs before you decide.</p></div></div>
              </div>
            </div>

            <div className="mt-10 space-y-4">
              <a
                href="mailto:osama@zeyviondigital.com"
                className="block rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-[#29D9FF]/40"
              >
                <p className="text-xs uppercase tracking-widest text-zinc-400">
                  Email Us
                </p>
                <p className="mt-2 font-medium text-white">
                  osama@zeyviondigital.com
                </p>
              </a>

              <a
                href="https://wa.me/13073461753"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-[#29D9FF]/40"
              >
                <p className="text-xs uppercase tracking-widest text-zinc-400">
                  WhatsApp
                </p>
                <p className="mt-2 font-medium text-white">
                  +1 307 346 1753
                </p>
              </a>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-xs uppercase tracking-widest text-zinc-400">
                  Business Headquarters
                </p>
                <p className="mt-2 font-medium leading-relaxed text-white">
                  Zeyvion Digital LLC
                  <br />
                  30 N Gould St Ste R
                  <br />
                  Sheridan, WY 82801, USA
                </p>
              </div>
            </div>
          </div>

          {/* HUBSPOT CRM INQUIRY FORM */}

          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.015] p-6 backdrop-blur-xl sm:p-9">
            {submitted ? (
              <div className="py-16 text-center">
                <div className="mb-6 text-5xl text-[#29D9FF]">✓</div>

                <h3 className="text-2xl font-bold text-white">
                  Inquiry Submitted Successfully!
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                  Thank you for contacting Zeyvion Digital. Your project
                  inquiry has been saved in our CRM. Our team can now
                  review your details and get back to you.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setSubmitError("");
                  }}
                  className="mt-8 rounded-full border border-white/20 px-6 py-3 text-sm text-white transition hover:border-[#29D9FF]"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <>
                <span className="text-xs font-bold uppercase tracking-widest text-[#29D9FF]">
                  Project Inquiry
                </span>

                <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                  Tell Us About Your Project.
                </h3>

                <p className="mb-8 mt-3 text-sm text-zinc-400">
                  Share your requirements, preferred budget and goals. We will review your brief and discuss a clear next step before any commitment.
                </p>

                {submitError && (
                  <div
                    role="alert"
                    className="mb-6 rounded-xl border border-red-400/30 bg-red-500/10 p-4 text-sm leading-6 text-red-300"
                  >
                    {submitError}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
                    <label htmlFor="project-website">Leave this field empty</label>
                    <input id="project-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
                  </div>
                  <div>
                    <label htmlFor="project-name" className="mb-2 block text-xs text-zinc-400">
                      Full Name *
                    </label>
                    <input
                      id="project-name"
                      type="text"
                      required
                      maxLength={120}
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-white/10 bg-[#050716] px-4 py-4 text-sm text-white outline-none transition focus:border-[#29D9FF]"
                    />
                  </div>

                  <div>
                    <label htmlFor="project-email" className="mb-2 block text-xs text-zinc-400">
                      Business Email *
                    </label>
                    <input
                      id="project-email"
                      type="email"
                      required
                      maxLength={254}
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-4 text-sm text-white outline-none transition focus:border-[#29D9FF]"
                    />
                  </div>

                  <div>
                    <label htmlFor="pricing-currency" className="mb-2 block text-xs text-zinc-400">
                      Pricing Currency
                    </label>
                    <select
                      id="pricing-currency"
                      value={currency}
                      onChange={(e) =>
                        changeCurrency(e.target.value as Currency)
                      }
                      className="w-full rounded-xl border border-white/10 bg-[#050716] px-4 py-4 text-sm text-white outline-none focus:border-[#29D9FF]"
                    >
                      <option value="PKR">Pakistan - PKR</option>
                      <option value="USD">International - USD</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="selected-package" className="mb-2 block text-xs text-zinc-400">
                      Selected Package / Service
                    </label>
                    <select
                      id="selected-package"
                      value={pkg}
                      onChange={(e) => setPkg(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-black px-4 py-4 text-sm text-white outline-none focus:border-[#29D9FF]"
                    >
                      <option value="">Not decided yet</option>
                      {packages.map((p) => (
                        <option
                          key={p.name}
                          value={packageValue(p, currency)}
                        >
                          {p.name} - {formatPrice(currency === "PKR" ? p.pkr : p.usd, currency)}
                        </option>
                      ))}

                      {extraServices.map((service) => {
                        const price =
                          currency === "PKR" ? service.pkr : service.usd;

                        return (
                          <option
                            key={service.name}
                            value={`${service.name} - ${formatPrice(price, currency)} ${currency}`}
                          >
                            {service.name} - {formatPrice(price, currency)}
                            {service.recurring || ""}
                          </option>
                        );
                      })}

                      <option value="Domain & Hosting Setup">
                        Domain & Hosting Setup
                      </option>
                      <option value="Custom Project">
                        Custom Project
                      </option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="estimated-budget" className="mb-2 block text-xs text-zinc-400">
                      Estimated Budget
                    </label>
                    <select
                      id="estimated-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-black px-4 py-4 text-sm text-white outline-none focus:border-[#29D9FF]"
                    >
                      <option>Not decided yet</option>
                      {currency === "PKR" ? (
                        <>
                          <option>Under Rs. 25,000</option>
                          <option>Rs. 25,000 - Rs. 75,000</option>
                          <option>Rs. 75,000 - Rs. 150,000</option>
                          <option>Rs. 150,000 - Rs. 300,000</option>
                          <option>Rs. 300,000+</option>
                        </>
                      ) : (
                        <>
                          <option>Under $500</option>
                          <option>$500 - $1,000</option>
                          <option>$1,000 - $3,000</option>
                          <option>$3,000 - $5,000</option>
                          <option>$5,000+</option>
                        </>
                      )}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="project-details" className="mb-2 block text-xs text-zinc-400">
                      Project Details *
                    </label>
                    {selectedService && (
                      <p className="mb-2 rounded-lg border border-[#29D9FF]/20 bg-[#29D9FF]/[0.06] px-3 py-2 text-xs text-[#B8E9FF]">
                        Selected service: {selectedService}
                      </p>
                    )}
                    <textarea
                      id="project-details"
                      rows={4}
                      required
                      minLength={10}
                      maxLength={6000}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us what you want to build..."
                      className="w-full resize-none rounded-xl border border-white/10 bg-black/50 px-4 py-4 text-sm text-white outline-none transition focus:border-[#29D9FF]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-full bg-gradient-to-r from-[#D8FFF1] to-[#29D9FF] py-4 text-sm font-bold text-[#06101c] transition hover:scale-[1.02] hover:shadow-xl hover:shadow-[#5146E8]/20 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
                  >
                    {submitting
                      ? "Submitting Your Inquiry..."
                      : "Submit Project Inquiry →"}
                  </button>

                  <p className="text-center text-xs leading-5 text-zinc-300">
                    Your details are sent to our project enquiry system for review. We do not ask for payment card details here. We aim to respond within 24 business hours. You can also email osama@zeyviondigital.com.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
