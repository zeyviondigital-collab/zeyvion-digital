
"use client";

import React, { useState } from "react";

const packages = [
  {
    name: "Starter",
    subtitle: "Perfect for startups & small businesses",
    oldPrice: "$499",
    price: "$399",
    discount: "20% OFF",
    description: "Launch a professional online presence and start growing your brand.",
    features: [
      "Up to 5 Custom Pages",
      "Responsive Website Design",
      "Basic SEO Setup",
      "Contact Form Integration",
      "Mobile Optimization",
      "Post-launch Support",
    ],
    popular: false,
    color: "from-cyan-400 to-blue-500",
  },
  {
    name: "Professional",
    subtitle: "For growing and ambitious businesses",
    oldPrice: "$999",
    price: "$799",
    discount: "20% OFF",
    description: "A premium digital experience designed to elevate your business.",
    features: [
      "Up to 10 Custom Pages",
      "Premium UI/UX Design",
      "Brand Identity Design",
      "Advanced SEO Setup",
      "Payment Integration",
      "Priority Support",
    ],
    popular: true,
    color: "from-purple-400 to-cyan-400",
  },
  {
    name: "Enterprise",
    subtitle: "For established and expanding brands",
    oldPrice: "$1,999",
    price: "$1,599",
    discount: "20% OFF",
    description: "Advanced digital solutions tailored around your business goals.",
    features: [
      "Custom Web Application",
      "Full-Stack Development",
      "Database & API Integration",
      "Admin Dashboard",
      "Advanced Functionality",
      "Maintenance Options",
    ],
    popular: false,
    color: "from-blue-500 to-purple-500",
  },
];

export function PackagesAndContact() {
  const [submitted, setSubmitted] = useState(false);
  const [pkg, setPkg] = useState("Professional - $799");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [budget, setBudget] = useState("Not decided yet");
  const [message, setMessage] = useState("");

  const pickPkg = (value: string) => {
    setPkg(value);
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `New Project Inquiry - ${name}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPackage: ${pkg}\nBudget: ${budget}\n\nProject Details:\n${message}`
    );

    window.location.href =
      `mailto:osama@zeyviondigital.com?subject=${subject}&body=${body}`;

    setSubmitted(true);
  };

  return (
    <>
      {/* PRICING SECTION */}

      <section
        id="pricing"
        className="relative overflow-hidden max-w-7xl mx-auto px-4 sm:px-6 py-24 sm:py-32"
      >
        {/* Background Effects */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-purple-600/15 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-cyan-500/10 blur-[140px] rounded-full pointer-events-none" />

        <div className="relative text-center max-w-3xl mx-auto mb-16">

          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-purple-400/30 bg-purple-500/10 text-purple-300 text-xs font-bold uppercase tracking-[0.2em]">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            Special Launch Offers
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mt-7 leading-tight">
            Invest In Your
            <span className="block bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Digital Growth.
            </span>
          </h2>

          <p className="text-zinc-400 mt-6 text-sm sm:text-base leading-relaxed">
            Premium digital solutions at special promotional prices.
            Choose the package that matches your business goals.
          </p>

          <div className="mt-8 inline-flex items-center gap-3 px-5 py-3 rounded-2xl border border-cyan-400/20 bg-cyan-400/5">
            <span className="text-2xl">✦</span>
            <span className="text-sm text-cyan-200 font-semibold">
              Enjoy 20% promotional savings on our packages
            </span>
          </div>
        </div>

        {/* PACKAGE CARDS */}

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">

          {packages.map((p) => (
            <div
              key={p.name}
              className={`relative flex flex-col justify-between rounded-[28px] p-[1px] transition-all duration-500 hover:-translate-y-2 ${
                p.popular
                  ? "bg-gradient-to-br from-purple-400 via-cyan-400 to-blue-500 shadow-[0_0_55px_rgba(139,92,246,0.18)] md:scale-[1.04] z-10"
                  : "bg-gradient-to-br from-white/20 to-white/5"
              }`}
            >
              <div className="relative flex flex-col justify-between h-full rounded-[27px] p-7 sm:p-8 bg-[#0B1020] overflow-hidden">

                <div className={`absolute -top-24 -right-24 w-56 h-56 rounded-full blur-[90px] opacity-20 bg-gradient-to-br ${p.color} pointer-events-none`} />

                <div className="relative">

                  <div className="flex items-center justify-between gap-3 mb-7">

                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
                      {p.name} Plan
                    </span>

                    <span className="px-3 py-1.5 rounded-full text-[10px] font-extrabold tracking-wider text-white bg-gradient-to-r from-purple-600 to-blue-500">
                      {p.discount}
                    </span>

                  </div>

                  {p.popular && (
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-400/40 text-cyan-200 text-[10px] font-bold uppercase tracking-wider mb-5">
                      <span>★</span>
                      Most Popular
                    </div>
                  )}

                  <h3 className="text-2xl sm:text-3xl font-bold text-white">
                    {p.name === "Starter"
                      ? "Launch Your Brand"
                      : p.name === "Professional"
                      ? "Scale Your Business"
                      : "Build Without Limits"}
                  </h3>

                  <p className="text-sm text-zinc-400 mt-3 min-h-[42px]">
                    {p.subtitle}
                  </p>

                  {/* PRICE */}

                  <div className="mt-8">

                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="text-lg text-zinc-500 line-through decoration-red-400 decoration-2">
                        {p.oldPrice}
                      </span>

                      <span className="px-2.5 py-1 rounded-lg bg-green-400/10 border border-green-400/20 text-green-300 text-[10px] font-bold">
                        SAVE 20%
                      </span>
                    </div>

                    <div className="flex items-end gap-2 mt-2">
                      <span className={`text-5xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-r ${p.color} bg-clip-text text-transparent`}>
                        {p.price}
                      </span>
                    </div>

                    <p className="text-xs text-zinc-500 mt-2">
                      USD · Promotional starting price
                    </p>

                  </div>

                  <p className="text-sm text-zinc-400 mt-6 leading-relaxed">
                    {p.description}
                  </p>

                  {/* FEATURES */}

                  <div className="border-t border-white/10 mt-8 pt-7">

                    <p className="text-xs text-zinc-300 uppercase tracking-[0.2em] font-bold mb-6">
                      What's Included
                    </p>

                    <ul className="space-y-4">
                      {p.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-sm text-zinc-300"
                        >
                          <span className="flex items-center justify-center w-5 h-5 rounded-full bg-cyan-400/10 text-cyan-300 text-xs shrink-0">
                            ✓
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                  </div>

                </div>

                {/* BUTTON */}

                <button
                  onClick={() =>
                    pickPkg(`${p.name} - ${p.price} (Sale Price)`)
                  }
                  className={`relative mt-10 w-full py-4 rounded-full font-bold text-sm transition-all duration-300 hover:scale-[1.02] ${
                    p.popular
                      ? "bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 text-white shadow-lg shadow-purple-500/20 hover:shadow-cyan-400/20"
                      : "border border-white/15 bg-white/[0.05] text-white hover:border-cyan-400/50 hover:bg-cyan-400/10"
                  }`}
                >
                  Choose {p.name} →
                </button>

              </div>
            </div>
          ))}

        </div>

        <p className="text-center text-xs text-zinc-500 mt-10 leading-relaxed">
          Promotional starting prices. Final quotes depend on project
          requirements and scope. Hosting, domain, paid plugins,
          advertising budgets and third-party API costs are quoted separately.
        </p>

      </section>

      {/* CONTACT SECTION */}

      <section
        id="contact"
        className="relative overflow-hidden border-t border-white/10 bg-[#080B18] py-24 sm:py-32"
      >

        <div className="absolute right-0 top-20 w-96 h-96 bg-purple-600/15 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute left-0 bottom-0 w-96 h-96 bg-cyan-500/10 blur-[140px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-14 lg:gap-24">

          <div>

            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">
              Let's Work Together
            </p>

            <h2 className="text-4xl sm:text-6xl font-bold text-white mt-6 leading-tight">
              Your Next Big
              <span className="block bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Idea Starts Here.
              </span>
            </h2>

            <p className="text-zinc-400 mt-7 leading-relaxed max-w-md">
              Have a project in mind? Tell us about your vision.
              Let's create something extraordinary together.
            </p>

            <div className="mt-10 space-y-4">

              <a
                href="mailto:osama@zeyviondigital.com"
                className="block p-5 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-cyan-400/40 transition"
              >
                <p className="text-xs text-zinc-500 uppercase tracking-widest">
                  Email Us
                </p>
                <p className="text-white mt-2 font-medium">
                  osama@zeyviondigital.com
                </p>
              </a>

              <a
                href="https://wa.me/13073461753"
                target="_blank"
                rel="noopener noreferrer"
                className="block p-5 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-green-400/40 transition"
              >
                <p className="text-xs text-zinc-500 uppercase tracking-widest">
                  WhatsApp
                </p>
                <p className="text-white mt-2 font-medium">
                  +1 307 346 1753
                </p>
              </a>

              <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.03]">
                <p className="text-xs text-zinc-500 uppercase tracking-widest">
                  Business Headquarters
                </p>
                <p className="text-white mt-2 font-medium leading-relaxed">
                  Zeyviondigital LLC
                  <br />
                  30 N Gould St Ste R
                  <br />
                  Sheridan, WY 82801, USA
                </p>
              </div>

            </div>
          </div>

          {/* INQUIRY FORM */}

          <div className="p-6 sm:p-9 rounded-3xl border border-purple-400/20 bg-gradient-to-br from-purple-500/[0.08] via-white/[0.03] to-cyan-500/[0.06] backdrop-blur-xl">

            {submitted ? (

              <div className="text-center py-16">

                <div className="text-5xl text-cyan-400 mb-6">
                  ✓
                </div>

                <h3 className="text-2xl font-bold text-white">
                  Email Draft Prepared!
                </h3>

                <p className="text-sm text-zinc-400 mt-4 leading-relaxed">
                  Your email application should have opened with your
                  project details. Please send the email to complete
                  your inquiry.
                </p>

                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-8 px-6 py-3 rounded-full border border-white/20 text-white text-sm hover:border-cyan-400 transition"
                >
                  Send Another Inquiry
                </button>

              </div>

            ) : (

              <>

                <p className="text-xs text-cyan-300 uppercase tracking-widest">
                  Project Inquiry
                </p>

                <h3 className="text-2xl sm:text-3xl font-bold text-white mt-3">
                  Tell Us About Your Project.
                </h3>

                <p className="text-sm text-zinc-400 mt-3 mb-8">
                  Share a few details and let's get started.
                </p>

                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >

                  <div>
                    <label className="block text-xs text-zinc-400 mb-2">
                      Full Name *
                    </label>

                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-4 py-4 rounded-xl bg-black/50 border border-white/10 text-white text-sm outline-none focus:border-cyan-400 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-zinc-400 mb-2">
                      Business Email *
                    </label>

                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-4 py-4 rounded-xl bg-black/50 border border-white/10 text-white text-sm outline-none focus:border-cyan-400 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-zinc-400 mb-2">
                      Selected Package
                    </label>

                    <select
                      value={pkg}
                      onChange={(e) => setPkg(e.target.value)}
                      className="w-full px-4 py-4 rounded-xl bg-black border border-white/10 text-white text-sm outline-none focus:border-cyan-400"
                    >
                      {packages.map((p) => (
                        <option
                          key={p.name}
                          value={`${p.name} - ${p.price} (Sale Price)`}
                        >
                          {p.name} - {p.price} (Sale Price)
                        </option>
                      ))}

                      <option value="Custom Project">
                        Custom Project
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-zinc-400 mb-2">
                      Estimated Budget
                    </label>

                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full px-4 py-4 rounded-xl bg-black border border-white/10 text-white text-sm outline-none focus:border-cyan-400"
                    >
                      <option>Not decided yet</option>
                      <option>Under $500</option>
                      <option>$500 - $1,000</option>
                      <option>$1,000 - $3,000</option>
                      <option>$3,000 - $5,000</option>
                      <option>$5,000+</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-zinc-400 mb-2">
                      Project Details *
                    </label>

                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us what you want to build..."
                      className="w-full px-4 py-4 rounded-xl bg-black/50 border border-white/10 text-white text-sm outline-none focus:border-cyan-400 transition resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 text-white font-bold text-sm hover:shadow-xl hover:shadow-purple-500/20 hover:scale-[1.02] transition"
                  >
                    Prepare Project Inquiry →
                  </button>

                  <p className="text-center text-[11px] text-zinc-500">
                    Your email application will open to send your inquiry.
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
