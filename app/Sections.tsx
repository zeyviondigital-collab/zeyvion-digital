
"use client";

import React, { useEffect, useState } from "react";
import { concepts } from "./portfolio/concepts";

type Currency = "PKR" | "USD";

type PackageItem = {
  name: string;
  subtitle: string;
  title: string;
  description: string;
  originalPrice: number;
  salePrice: number;
  features: string[];
  popular?: boolean;
};

const pakistanPackages: PackageItem[] = [
  {
    name: "Launch",
    subtitle: "For startups & small businesses",
    title: "Launch Your Brand",
    description: "A professional starting point for your online presence.",
    originalPrice: 25000,
    salePrice: 20000,
    features: [
      "1–3 Custom Pages",
      "Responsive Website Design",
      "WhatsApp Integration",
      "Contact Form",
      "Basic SEO Setup",
      "Social Media Links",
      "1 Revision Round",
    ],
  },
  {
    name: "Business Growth",
    subtitle: "For growing businesses",
    title: "Grow Your Business",
    description: "A polished website designed to attract and convert customers.",
    originalPrice: 55000,
    salePrice: 44000,
    features: [
      "Up to 7 Custom Pages",
      "Premium Website Design",
      "Lead Generation Forms",
      "SEO Foundation",
      "Google Analytics Setup",
      "Speed Optimization",
      "2 Revision Rounds",
    ],
    popular: true,
  },
  {
    name: "Professional",
    subtitle: "For established brands",
    title: "Build a Strong Brand",
    description: "A complete digital experience with advanced business features.",
    originalPrice: 95000,
    salePrice: 76000,
    features: [
      "Up to 12 Custom Pages",
      "Premium UI/UX Design",
      "Blog & Service Pages",
      "Advanced On-Page SEO",
      "Analytics & Search Console",
      "Performance Optimization",
      "30 Days Support",
    ],
  },
  {
    name: "E-Commerce",
    subtitle: "For online stores",
    title: "Sell Online",
    description: "Launch an online store with essential shopping functionality.",
    originalPrice: 150000,
    salePrice: 120000,
    features: [
      "Online Store Setup",
      "Up to 50 Products",
      "Shopping Cart & Checkout",
      "COD / Available Gateway Setup",
      "Order Management",
      "Shipping Configuration",
      "30 Days Support",
    ],
  },
  {
    name: "Custom Application",
    subtitle: "For advanced business needs",
    title: "Build Your Own Platform",
    description: "Custom software and web applications built around your workflow.",
    originalPrice: 250000,
    salePrice: 200000,
    features: [
      "Custom Web Application",
      "Full-Stack Development",
      "Database & API Integration",
      "Admin Dashboard",
      "User Authentication",
      "Custom Business Features",
      "Project-Based Support",
    ],
  },
];

const internationalPackages: PackageItem[] = [
  {
    name: "Launch",
    subtitle: "For startups & small businesses",
    title: "Launch Your Brand",
    description: "A professional starting point for your online presence.",
    originalPrice: 299,
    salePrice: 239,
    features: [
      "1–3 Custom Pages",
      "Responsive Website Design",
      "WhatsApp Integration",
      "Contact Form",
      "Basic SEO Setup",
      "Social Media Links",
      "1 Revision Round",
    ],
  },
  {
    name: "Business Growth",
    subtitle: "For growing businesses",
    title: "Grow Your Business",
    description: "A polished website designed to attract and convert customers.",
    originalPrice: 599,
    salePrice: 479,
    features: [
      "Up to 7 Custom Pages",
      "Premium Website Design",
      "Lead Generation Forms",
      "SEO Foundation",
      "Google Analytics Setup",
      "Speed Optimization",
      "2 Revision Rounds",
    ],
    popular: true,
  },
  {
    name: "Professional",
    subtitle: "For established brands",
    title: "Build a Strong Brand",
    description: "A complete digital experience with advanced business features.",
    originalPrice: 999,
    salePrice: 799,
    features: [
      "Up to 12 Custom Pages",
      "Premium UI/UX Design",
      "Blog & Service Pages",
      "Advanced On-Page SEO",
      "Analytics & Search Console",
      "Performance Optimization",
      "30 Days Support",
    ],
  },
  {
    name: "E-Commerce",
    subtitle: "For online stores",
    title: "Sell Online",
    description: "Launch an online store with essential shopping functionality.",
    originalPrice: 1499,
    salePrice: 1199,
    features: [
      "Online Store Setup",
      "Up to 50 Products",
      "Shopping Cart & Checkout",
      "Payment Gateway Setup",
      "Order Management",
      "Shipping Configuration",
      "30 Days Support",
    ],
  },
  {
    name: "Custom Application",
    subtitle: "For advanced business needs",
    title: "Build Your Own Platform",
    description: "Custom software and web applications built around your workflow.",
    originalPrice: 2499,
    salePrice: 1999,
    features: [
      "Custom Web Application",
      "Full-Stack Development",
      "Database & API Integration",
      "Admin Dashboard",
      "User Authentication",
      "Custom Business Features",
      "Project-Based Support",
    ],
  },
];

type StorePackage = {
  name: string;
  subtitle: string;
  pkr: number;
  usd: number;
  productLimit: string;
  features: string[];
  featured?: boolean;
};

const storePackages: StorePackage[] = [
  {
    name: "Essential Store",
    subtitle: "A beautiful first store for a small business.",
    pkr: 29900,
    usd: 199,
    productLimit: "Up to 20 products",
    features: ["Premium responsive storefront", "Product categories & product pages", "Cart and WhatsApp / COD order flow", "Basic shipping rules", "Store handover guide"],
  },
  {
    name: "Growth Store",
    subtitle: "More control as your catalogue grows.",
    pkr: 49900,
    usd: 349,
    productLimit: "Up to 50 products",
    featured: true,
    features: ["Everything in Essential", "Advanced collection & filter layout", "Customer-friendly checkout flow", "Order and inventory setup", "Basic analytics & SEO foundation", "2 revision rounds"],
  },
  {
    name: "Signature Store",
    subtitle: "A richer shopping experience for ambitious brands.",
    pkr: 89900,
    usd: 649,
    productLimit: "Up to 100 products",
    features: ["Everything in Growth", "Premium product storytelling pages", "Enhanced search & merchandising", "Payment gateway integration where supported", "Shipping and notification configuration", "30 days post-launch support"],
  },
];

type ExtraService = {
  name: string;
  description: string;
  pkr: number;
  usd: number;
  recurring?: string;
};

const extraServices: ExtraService[] = [
  {
    name: "Logo & Brand Identity",
    description: "Professional logo, colors and brand identity.",
    pkr: 15000,
    usd: 149,
  },
  {
    name: "Landing Page",
    description: "A focused landing page for your product or campaign.",
    pkr: 15000,
    usd: 149,
  },
  {
    name: "Website Redesign",
    description: "Refresh your existing website with a modern look.",
    pkr: 25000,
    usd: 249,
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
    name: "Website Maintenance",
    description: "Updates, backups and routine website care.",
    pkr: 5000,
    usd: 49,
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

export function PackagesAndContact() {
  const [currency, setCurrency] = useState<Currency>("USD");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const [pkg, setPkg] = useState("Business Growth - $479 (USD)");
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

  const packages =
    currency === "PKR" ? pakistanPackages : internationalPackages;

  const pickPkg = (value: string) => {
    setPkg(value);
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const changeCurrency = (value: Currency) => {
    setCurrency(value);

    const defaultPackage =
      value === "PKR"
        ? "Business Growth - Rs. 44,000 (PKR)"
        : "Business Growth - $479 (USD)";

    setPkg(defaultPackage);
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
        className="relative overflow-hidden bg-[#080D20] px-4 py-24 sm:px-6 sm:py-32"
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
              <span className="block bg-gradient-to-r from-[#29D9FF] via-[#8B43FF] to-[#5146E8] bg-clip-text text-transparent">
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
                    ? "bg-gradient-to-r from-[#E7F7FF] to-[#8B43FF] text-[#050711] shadow-lg"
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
                    ? "bg-gradient-to-r from-[#E7F7FF] to-[#5146E8] text-white shadow-lg"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                International · USD
              </button>
            </div>

            <span className="rounded-full border border-green-400/20 bg-green-400/10 px-4 py-2 text-xs font-bold text-green-300">
              20% launch pricing · clear scope before work
            </span>
          </div>

          {/* PACKAGE CARDS */}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {packages.map((p) => (
              <div
                key={p.name}
                className={`relative flex flex-col justify-between overflow-hidden rounded-3xl border p-7 transition duration-300 hover:-translate-y-2 sm:p-8 ${
                  p.popular
                    ? "border-[#29D9FF]/60 bg-gradient-to-b from-[#29D9FF]/10 via-[#5146E8]/[0.06] to-[#090B18] shadow-[0_0_40px_rgba(34,211,238,0.10)]"
                    : "border-white/10 bg-white/[0.035] hover:border-[#29D9FF]/40"
                }`}
              >
                {p.popular && (
                  <div className="mb-5 inline-flex rounded-full bg-gradient-to-r from-[#E7F7FF] to-[#8B43FF] px-3 py-2 text-[9px] font-black uppercase tracking-wider text-[#050711] sm:absolute sm:right-5 sm:top-5 sm:mb-0 sm:text-[10px]">
                    ★ Most Popular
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
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-zinc-400 line-through">
                        {formatPrice(p.originalPrice, currency)}
                      </span>

                      <span className="rounded-full bg-red-500/15 px-3 py-1 text-[10px] font-bold text-red-300">
                        20% OFF
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap items-baseline gap-2">
                      <span className="text-4xl font-black tracking-tight text-white sm:text-5xl">
                        {formatPrice(p.salePrice, currency)}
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
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    pickPkg(
                      `${p.name} - ${formatPrice(p.salePrice, currency)} (${currency})`
                    )
                  }
                  className={`mt-9 w-full rounded-full py-4 text-sm font-bold transition ${
                    p.popular
                      ? "bg-gradient-to-r from-[#E7F7FF] to-[#5146E8] text-white shadow-lg shadow-[#5146E8]/20 hover:opacity-90"
                      : "border border-white/15 bg-white/[0.06] text-white hover:border-[#29D9FF]/50 hover:bg-white/10"
                  }`}
                >
                  Choose {p.name} →
                </button>
              </div>
            ))}
          </div>

          <section className="mt-20 rounded-[2rem] border border-[#29D9FF]/20 bg-[radial-gradient(ellipse_at_top,rgba(41,217,255,0.10),transparent_58%),linear-gradient(145deg,rgba(20,30,64,0.9),rgba(7,11,27,0.96))] p-5 sm:p-9">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#8DEBFF]">Made to sell · Store collection</span>
              <h3 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-5xl">Your online store, <span className="bg-gradient-to-r from-[#9DEBFF] to-[#9B83FF] bg-clip-text text-transparent">beautifully built.</span></h3>
              <p className="mt-4 text-sm leading-7 text-zinc-300 sm:text-base">Start with the essentials, then choose more capability as your business grows. Product limits and included features are shown upfront.</p>
            </div>
            <div className="grid gap-5 lg:grid-cols-3">
              {storePackages.map((store) => (
                <article key={store.name} className={`relative flex flex-col rounded-[1.5rem] border p-6 sm:p-7 ${store.featured ? "border-[#68DFFF]/70 bg-[#132344]/90 shadow-[0_18px_60px_rgba(41,217,255,0.12)]" : "border-white/10 bg-[#080E21]/80"}`}>
                  {store.featured && <span className="mb-4 inline-flex w-fit rounded-full bg-[#9DEBFF] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-[#07101f]">Best for growing stores</span>}
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#8DEBFF]">{store.name}</p>
                  <p className="mt-3 text-sm leading-6 text-zinc-300">{store.subtitle}</p>
                  <p className="mt-6 text-3xl font-black tracking-tight text-white">{formatPrice(currency === "PKR" ? store.pkr : store.usd, currency)}<span className="ml-2 text-xs font-medium text-zinc-400">starting at</span></p>
                  <p className="mt-2 text-xs font-semibold text-[#B9D8FF]">{store.productLimit}</p>
                  <ul className="mt-6 flex-1 space-y-3 border-t border-white/10 pt-6">
                    {store.features.map((feature) => <li key={feature} className="flex gap-3 text-sm leading-6 text-zinc-300"><span className="font-bold text-[#73E6FF]">✓</span><span>{feature}</span></li>)}
                  </ul>
                  <button type="button" onClick={() => pickPkg(`${store.name} - ${formatPrice(currency === "PKR" ? store.pkr : store.usd, currency)} (${currency})`)} className={`mt-8 min-h-12 w-full rounded-full text-sm font-bold transition ${store.featured ? "bg-gradient-to-r from-[#C5F5FF] to-[#9B83FF] text-[#07101f] hover:brightness-110" : "border border-white/20 bg-white/[0.04] text-white hover:border-[#8DEBFF]/70 hover:bg-white/[0.08]"}`}>Build my store <span aria-hidden="true">→</span></button>
                </article>
              ))}
            </div>
            <p className="mt-7 text-center text-xs leading-6 text-zinc-400">Gateway approval and transaction fees, paid apps, domain, hosting, taxes, product data entry beyond the stated limit and third-party subscriptions are separate. Final scope is confirmed in writing before work begins.</p>
            <p className="mt-5 text-center text-xs leading-6 text-[#B9D8FF]">Optional enhancements such as 3D product viewers, custom motion and advanced integrations can be scoped separately after reviewing your products and requirements.</p>
          </section>

          <p className="mt-8 text-center text-xs leading-6 text-zinc-400">
            All prices are starting estimates, not a final invoice. Before work begins, you receive a written scope and quotation. Domain, hosting, renewals, paid tools, taxes and payment fees are separate unless your quotation explicitly includes them. No work starts without your approval.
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

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {extraServices.map((service) => {
                const price =
                  currency === "PKR" ? service.pkr : service.usd;

                return (
                  <div
                    key={service.name}
                    className="rounded-2xl border border-white/10 bg-white/[0.035] p-6 transition hover:-translate-y-1 hover:border-[#29D9FF]/40"
                  >
                    <h4 className="text-lg font-bold text-white">
                      {service.name}
                    </h4>

                    <p className="mt-3 min-h-[48px] text-sm leading-6 text-zinc-400">
                      {service.description}
                    </p>

                    <div className="mt-6">
                      <p className="text-xs text-zinc-400">
                        Starting at
                      </p>
                      <p className="mt-1 text-2xl font-black text-[#29D9FF]">
                        {formatPrice(price, currency)}
                      </p>
                      {service.recurring && (
                        <span className="text-xs text-zinc-400">
                          {service.recurring}
                        </span>
                      )}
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

            <p className="mt-7 text-xs leading-6 text-zinc-400">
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
        className="relative overflow-hidden border-t border-white/10 bg-[#080D20] py-24 sm:py-32"
      >
        <div className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-[#5146E8]/10 blur-[140px]" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 rounded-full bg-[#29D9FF]/[0.07] blur-[140px]" />

        <div className="relative mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 md:grid-cols-2 lg:gap-24">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#29D9FF]">
              Let's Work Together
            </span>

            <h2 className="mt-6 text-4xl font-black leading-tight text-white sm:text-6xl">
              Your Next Big
              <span className="block bg-gradient-to-r from-[#29D9FF] via-[#8B43FF] to-[#5146E8] bg-clip-text text-transparent">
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
                  Zeyviondigital LLC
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
                      {packages.map((p) => (
                        <option
                          key={p.name}
                          value={`${p.name} - ${formatPrice(p.salePrice, currency)} (${currency})`}
                        >
                          {p.name} - {formatPrice(p.salePrice, currency)}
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
                    className="w-full rounded-full bg-gradient-to-r from-[#E7F7FF] to-[#5146E8] py-4 text-sm font-bold text-white transition hover:scale-[1.02] hover:shadow-xl hover:shadow-[#5146E8]/20 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
                  >
                    {submitting
                      ? "Submitting Your Inquiry..."
                      : "Submit Project Inquiry →"}
                  </button>

                  <p className="text-center text-[11px] leading-5 text-zinc-400">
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
