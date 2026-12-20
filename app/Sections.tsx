
"use client";

import React, { useState } from "react";

const packages = [
  {
    name: "Starter",
    subtitle: "For startups & small businesses",
    price: "$499",
    description: "Build a powerful digital presence for your business.",
    features: [
      "Up to 5 Custom Pages",
      "Responsive Website Design",
      "Basic SEO Setup",
      "Contact Form Integration",
      "Mobile Optimization",
      "Post-launch Support",
    ],
    popular: false,
  },
  {
    name: "Professional",
    subtitle: "For growing businesses",
    price: "$999",
    description: "A complete digital experience designed to grow your brand.",
    features: [
      "Up to 10 Custom Pages",
      "Premium UI/UX Design",
      "Brand Identity Design",
      "Advanced SEO Setup",
      "Payment Integration",
      "Priority Support",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    subtitle: "For ambitious businesses",
    price: "$1,999",
    description: "Advanced digital solutions built around your business.",
    features: [
      "Custom Web Application",
      "Full-Stack Development",
      "Database & API Integration",
      "Admin Dashboard",
      "Advanced Functionality",
      "Maintenance Options",
    ],
    popular: false,
  },
];

export function PackagesAndContact() {
  const [submitted, setSubmitted] = useState(false);
  const [pkg, setPkg] = useState(
    "Professional - $999"
  );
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
        className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24 sm:py-32"
      >
        <div className="absolute top-20 left-1/3 w-96 h-96 bg-amber-500/10 blur-[140px] rounded-full pointer-events-none" />

        <div className="relative text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-amber-400">
            Investment & Packages
          </span>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white mt-5">
            Choose Your
            <span className="block bg-gradient-to-r from-amber-200 to-amber-500 bg-clip-text text-transparent">
              Growth Plan.
            </span>
          </h2>

          <p className="text-zinc-400 mt-6 text-sm sm:text-base leading-relaxed">
            Flexible digital solutions designed for startups,
            growing brands and established businesses.
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6">
          {packages.map((p) => (
            <div
              key={p.name}
              className={`relative flex flex-col justify-between p-7 sm:p-8 rounded-3xl border transition-all duration-500 hover:-translate-y-2 ${
                p.popular
                  ? "border-amber-400/70 bg-gradient-to-b from-amber-400/10 to-zinc-950 shadow-[0_0_45px_rgba(245,158,11,0.10)]"
                  : "border-white/10 bg-zinc-900/60 hover:border-white/30"
              }`}
            >
              <div>
                {p.popular && (
                  <span className="inline-block px-4 py-2 rounded-full bg-amber-400 text-black text-[10px] font-bold uppercase tracking-wider mb-5">
                    ★ Most Popular
                  </span>
                )}

                <p className="text-xs text-amber-300 uppercase tracking-widest">
                  {p.name} Plan
                </p>

                <h3 className="text-2xl font-bold text-white mt-3">
                  {p.name === "Starter"
                    ? "Launch Your Brand"
                    : p.name === "Professional"
                    ? "Scale Your Business"
                    : "Build Without Limits"}
                </h3>

                <p className="text-sm text-zinc-400 mt-3">
                  {p.subtitle}
                </p>

                <div className="mt-7">
                  <span className="text-4xl sm:text-5xl font-bold text-white">
                    {p.price}
                  </span>
                  <span className="text-xs text-zinc-500 ml-2">
                    USD / starting at
                  </span>
                </div>

                <p className="text-sm text-zinc-400 mt-5 leading-relaxed">
                  {p.description}
                </p>

                <div className="border-t border-white/10 mt-7 pt-7">
                  <p className="text-xs text-zinc-500 uppercase tracking-widest mb-5">
                    What's Included
                  </p>

                  <ul className="space-y-4">
                    {p.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex gap-3 text-sm text-zinc-300"
                      >
                        <span className="text-amber-400">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                onClick={() => pickPkg(`${p.name} - ${p.price}`)}
                className={`mt-9 w-full py-4 rounded-full font-bold text-sm transition-all duration-300 ${
                  p.popular
                    ? "bg-amber-400 text-black hover:bg-amber-300 hover:shadow-lg hover:shadow-amber-400/20"
                    : "bg-white/10 text-white hover:bg-white hover:text-black"
                }`}
              >
                Choose {p.name} →
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-zinc-500 mt-8">
          All prices are starting estimates. Final quotes depend on project scope.
        </p>
      </section>

      {/* CONTACT SECTION */}

      <section
        id="contact"
        className="relative border-t border-white/10 bg-[#08080c] py-24 sm:py-32"
      >
        <div className="absolute right-0 top-20 w-96 h-96 bg-blue-600/10 blur-[140px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-14 lg:gap-24">

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-amber-400">
              Let's Work Together
            </p>

            <h2 className="text-4xl sm:text-6xl font-bold text-white mt-6 leading-tight">
              Your Next Big
              <span className="block bg-gradient-to-r from-amber-200 to-amber-500 bg-clip-text text-transparent">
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
                className="block p-5 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-amber-400/40 transition"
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

          <div className="p-6 sm:p-9 rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.015] backdrop-blur-xl">

            {submitted ? (
              <div className="text-center py-16">
                <div className="text-5xl text-amber-400 mb-6">
                  ✓
                </div>

                <h3 className="text-2xl font-bold text-white">
                  Email Draft Prepared!
                </h3>

                <p className="text-sm text-zinc-400 mt-4 leading-relaxed">
                  Your email application should have opened
                  with your project details. Please send the
                  email to complete your inquiry.
                </p>

                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-8 px-6 py-3 rounded-full border border-white/20 text-white text-sm"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <>
                <p className="text-xs text-amber-400 uppercase tracking-widest">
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
                      className="w-full px-4 py-4 rounded-xl bg-black/60 border border-white/10 text-white text-sm outline-none focus:border-amber-400 transition"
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
                      className="w-full px-4 py-4 rounded-xl bg-black/60 border border-white/10 text-white text-sm outline-none focus:border-amber-400 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-zinc-400 mb-2">
                      Selected Package
                    </label>
                    <select
                      value={pkg}
                      onChange={(e) => setPkg(e.target.value)}
                      className="w-full px-4 py-4 rounded-xl bg-black border border-white/10 text-white text-sm outline-none focus:border-amber-400"
                    >
                      {packages.map((p) => (
                        <option key={p.name} value={`${p.name} - ${p.price}`}>
                          {p.name} - {p.price}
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
                      className="w-full px-4 py-4 rounded-xl bg-black border border-white/10 text-white text-sm outline-none focus:border-amber-400"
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
                      className="w-full px-4 py-4 rounded-xl bg-black/60 border border-white/10 text-white text-sm outline-none focus:border-amber-400 transition resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-full bg-gradient-to-r from-amber-300 to-amber-500 text-black font-bold text-sm hover:shadow-xl hover:shadow-amber-400/20 hover:scale-[1.02] transition"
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
