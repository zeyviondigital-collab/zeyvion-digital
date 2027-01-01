"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { captureAttribution, newSubmissionId, trackLead } from "./lead";
import { concepts } from "./portfolio/concepts";

export type Currency = "PKR" | "USD";

type InquiryFormProps = {
  currency: Currency;
  /** Leave out to fix the currency and hide the currency field. */
  onCurrencyChange?: (value: Currency) => void;
  pkg: string;
  onPkgChange: (value: string) => void;
  options: { value: string; label: string }[];
  /** Shown under the package field. */
  summary?: ReactNode;
  /** Extra lines saved at the top of the project details in HubSpot. */
  context?: () => string;
};

/** The one inquiry form for the whole site. It posts to /api/contact, which saves the lead in HubSpot. */
export function InquiryForm({ currency, onCurrencyChange, pkg, onPkgChange, options, summary, context }: InquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const submissionId = useRef("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [budget, setBudget] = useState("Not decided yet");
  const [message, setMessage] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [website, setWebsite] = useState("");

  useEffect(() => { captureAttribution(); }, []);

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
    onPkgChange("Custom Project");
    setSelectedService(`Similar build: ${concept.title}`);
    setMessage(`Concept of interest: ${concept.title} (${concept.category})\n\nI would like something similar for my business. `);
  }, []);

  // Budget ranges are listed per currency, so a change of currency clears the choice.
  useEffect(() => setBudget("Not decided yet"), [currency]);

  // HUBSPOT CRM FORM SUBMISSION
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    submissionId.current ||= newSubmissionId(); // kept for a retry, so a repeat can be recognized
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
          message: context ? `${context()}\n\n${message}` : message,
          website,
          submissionId: submissionId.current,
          attribution: captureAttribution(),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "Your inquiry could not be submitted. Please try again."
        );
      }

      trackLead(result.leadId);
      submissionId.current = "";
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
                <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.015] p-6 backdrop-blur-xl sm:p-9">
        {submitted ? (
          <div className="py-16 text-center">
            <div className="mb-6 text-5xl text-[#29D9FF]">✓</div>

            <h3 className="text-2xl font-bold text-white">
              Inquiry Submitted Successfully!
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              Thank you for contacting Zeyvion Digital. Your project
              inquiry has been received. Our team can now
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

              {onCurrencyChange && (
              <div>
                <label htmlFor="pricing-currency" className="mb-2 block text-xs text-zinc-400">
                  Pricing Currency
                </label>
                <select
                  id="pricing-currency"
                  value={currency}
                  onChange={(e) =>
                    onCurrencyChange?.(e.target.value as Currency)
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#050716] px-4 py-4 text-sm text-white outline-none focus:border-[#29D9FF]"
                >
                  <option value="PKR">Pakistan - PKR</option>
                  <option value="USD">International - USD</option>
                </select>
              </div>
              )}

              <div>
                <label htmlFor="selected-package" className="mb-2 block text-xs text-zinc-400">
                  Selected Package / Service
                </label>
                <select
                  id="selected-package"
                  value={pkg}
                  onChange={(e) => onPkgChange(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-black px-4 py-4 text-sm text-white outline-none focus:border-[#29D9FF]"
                >
                  <option value="">Not decided yet</option>
                  {options.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </div>

              {summary}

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
                  maxLength={context ? 5400 : 6000}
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
                Your details are sent to our project {onCurrencyChange ? "enquiry" : "inquiry"} system for review. We do not ask for payment card details here. We aim to respond within 24 business hours. You can also email osama@zeyviondigital.com.
              </p>
            </form>
          </>
        )}
      </div>
  );
}
