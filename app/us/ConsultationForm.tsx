"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { captureAttribution, newSubmissionId, trackLead } from "../lead";
import { concepts } from "../portfolio/concepts";
import { guessZone, nextWeekdays, US_ZONES, WINDOWS } from "./schedule";
import { PACKAGES, SERVICE_GROUPS } from "./services";

const BUDGETS = ["Not sure yet", "Under $250", "$250 - $500", "$500 - $1,000", "$1,000 - $3,000", "$3,000 - $5,000", "$5,000+"];
const NOT_SURE = "Not sure yet";
const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL?.trim();
const BLANK = { name: "", company: "", email: "", phone: "", service: NOT_SURE, budget: NOT_SURE, message: "", day: "", time: "", website: "" };
type Values = typeof BLANK;

function Field({ id, label, optional, children }: { id: string; label: string; optional?: boolean; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="us-label">{label}{optional && <span> (optional)</span>}</label>
      {children}
    </div>
  );
}

/** US consultation request. Saves through /api/contact like every other form on the site. */
export function ConsultationForm() {
  const [values, setValues] = useState<Values>(BLANK);
  const [zone, setZone] = useState("America/Chicago");
  const [days, setDays] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const [sent, setSent] = useState({ email: "", slot: "", emailed: false });
  const submissionId = useRef("");
  const sending = useRef(false);
  const done = useRef<HTMLDivElement>(null);

  const set = (key: keyof Values) => (event: { target: { value: string } }) => setValues((now) => ({ ...now, [key]: event.target.value }));

  useEffect(() => {
    captureAttribution();
    setZone(guessZone());
    // Any link on the page with data-service fills in the service before jumping here.
    const pick = (event: MouseEvent) => {
      const service = (event.target as Element).closest?.<HTMLElement>("a[data-service]")?.dataset.service;
      if (service) { setStatus("idle"); setValues((now) => ({ ...now, service })); }
    };
    document.addEventListener("click", pick);
    const concept = concepts.find((item) => item.slug === new URLSearchParams(location.search).get("concept"));
    if (concept) setValues((now) => ({ ...now, message: now.message || `I'd like something similar to the "${concept.title}" demo. ` }));
    return () => document.removeEventListener("click", pick);
  }, []);

  useEffect(() => {
    const next = nextWeekdays(zone);
    setDays(next);
    setValues((now) => (now.day && !next.includes(now.day) ? { ...now, day: "" } : now));
  }, [zone]);

  // The confirmation is much shorter than the form, so bring it into view.
  useEffect(() => {
    if (status !== "sent") return;
    done.current?.focus({ preventScroll: true });
    done.current?.scrollIntoView({ behavior: "instant", block: "center" });
  }, [status]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (sending.current) return;
    sending.current = true;
    submissionId.current ||= newSubmissionId();
    setStatus("sending");
    setError("");
    const zoneName = US_ZONES.find(([id]) => id === zone)![1];
    const slot = values.day ? `${values.day}, ${values.time || "any time"}, ${zoneName} time` : "";
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name, company: values.company, email: values.email, phone: values.phone, package: values.service, budget: values.budget,
          message: values.message, website: values.website, currency: "USD", consultation: slot, form: "US consultation",
          submissionId: submissionId.current, attribution: captureAttribution(),
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.success) throw new Error(result.error);
      trackLead(result.leadId);
      submissionId.current = "";
      setSent({ email: values.email, slot, emailed: !!result.acknowledgementSent });
      setValues(BLANK);
      setStatus("sent");
    } catch (problem) {
      const reason = problem instanceof Error && !(problem instanceof TypeError) ? problem.message : "";
      setError(reason || "We couldn't send your request. Check your connection and try again.");
      setStatus("idle");
    } finally {
      sending.current = false;
    }
  };

  if (status === "sent")
    return (
      <div ref={done} tabIndex={-1} role="status" className="us-panel outline-none">
        <h3 className="text-2xl font-semibold text-white sm:text-3xl">We have your request</h3>
        <p className="mt-4 text-base leading-7 text-slate-200">We aim to reply to {sent.email} within 24 business hours.{sent.emailed && " We've also emailed you a confirmation."}</p>
        {sent.slot && <p className="mt-4 text-base leading-7 text-slate-200">You asked for <b className="font-semibold text-white">{sent.slot}</b>. This time is not booked until we confirm it by email.</p>}
        <button type="button" onClick={() => setStatus("idle")} className="us-btn us-btn-glass mt-8">Send another request</button>
      </div>
    );

  return (
    <form onSubmit={submit} className="us-panel grid gap-5" aria-label="Book a free consultation">
      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor="c-website">Leave this field empty</label>
        <input id="c-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set("website")} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="c-name" label="Name"><input id="c-name" className="us-input" required minLength={2} maxLength={120} autoComplete="name" value={values.name} onChange={set("name")} /></Field>
        <Field id="c-company" label="Business name"><input id="c-company" className="us-input" required maxLength={150} autoComplete="organization" value={values.company} onChange={set("company")} /></Field>
        <Field id="c-email" label="Email"><input id="c-email" type="email" className="us-input" required maxLength={254} autoComplete="email" value={values.email} onChange={set("email")} /></Field>
        <Field id="c-phone" label="Phone" optional><input id="c-phone" type="tel" className="us-input" maxLength={30} autoComplete="tel" value={values.phone} onChange={set("phone")} /></Field>
        <Field id="c-service" label="Service">
          <select id="c-service" className="us-input" value={values.service} onChange={set("service")}>
            <option>{NOT_SURE}</option>
            <optgroup label="Packages">{PACKAGES.map((item) => <option key={item.name} value={`${item.name} - ${item.price}`}>{item.name}, from {item.price}</option>)}</optgroup>
            {SERVICE_GROUPS.map((group) => <optgroup key={group.title} label={group.title}>{group.items.map((item) => <option key={item.name}>{item.name}</option>)}</optgroup>)}
          </select>
        </Field>
        <Field id="c-budget" label="Budget"><select id="c-budget" className="us-input" value={values.budget} onChange={set("budget")}>{BUDGETS.map((item) => <option key={item}>{item}</option>)}</select></Field>
      </div>
      <Field id="c-message" label="What do you need?"><textarea id="c-message" rows={3} className="us-input" required minLength={10} maxLength={2000} value={values.message} onChange={set("message")} /></Field>

      <fieldset className="border-t border-white/15 pt-5">
        <legend className="float-left w-full text-base font-semibold text-white">Preferred time for a call <span className="font-normal text-slate-300">(optional)</span></legend>
        <div className="clear-both grid gap-5 pt-4 sm:grid-cols-3">
          <Field id="c-day" label="Day"><select id="c-day" className="us-input" value={values.day} onChange={set("day")}><option value="">No preference</option>{days.map((day) => <option key={day}>{day}</option>)}</select></Field>
          <Field id="c-time" label="Time"><select id="c-time" className="us-input" value={values.time} onChange={set("time")} disabled={!values.day}><option value="">Any time</option>{WINDOWS.map((item) => <option key={item}>{item}</option>)}</select></Field>
          <Field id="c-zone" label="Time zone"><select id="c-zone" className="us-input" value={zone} onChange={(event) => setZone(event.target.value)}>{US_ZONES.map(([id, name]) => <option key={id} value={id}>{name}</option>)}</select></Field>
        </div>
        <p className="mt-3 text-sm leading-6 text-slate-300">We confirm the time by email.{BOOKING_URL && <> Or <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="text-[#9DEBFF] underline underline-offset-4">book a time on our calendar</a>.</>}</p>
      </fieldset>

      {error && <p role="alert" className="rounded-xl border border-red-300/40 bg-red-500/10 p-4 text-[15px] leading-6 text-red-200">{error} You can also email <a className="underline" href="mailto:osama@zeyviondigital.com">osama@zeyviondigital.com</a>.</p>}
      <button type="submit" disabled={status === "sending"} className="us-btn us-btn-primary w-full !text-base disabled:opacity-60">{status === "sending" ? "Sending..." : "Book a Free Consultation"}</button>
      <p className="text-sm leading-6 text-slate-300">We use these details to reply to this request. Sending it does not sign you up for marketing emails or texts. See our <a href="/privacy-policy" className="text-[#9DEBFF] underline underline-offset-4">Privacy Policy</a>.</p>
    </form>
  );
}
