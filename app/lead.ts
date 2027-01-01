/** Campaign attribution and Lead tracking shared by the inquiry forms. Browser only. */

const ATTRIBUTION_KEY = "zeyvion-attribution";
const LEAD_KEY = "zeyvion-lead-tracked";
const DAY = 864e5;
const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

export type Attribution = Partial<Record<(typeof UTM)[number] | "ad_click" | "referrer" | "landing_page", string>>;

const clean = (value: string) => value.replace(/[\u0000-\u001F\u007F]+/g, " ").trim().slice(0, 100);

/** Remembers the campaign that started this visit, for this tab only. A new tagged click replaces it. */
export function captureAttribution(): Attribution {
  let saved: Attribution = {};
  try { saved = JSON.parse(sessionStorage.getItem(ATTRIBUTION_KEY) || "{}"); } catch { /* storage blocked */ }

  const query = new URLSearchParams(location.search);
  const now: Attribution = {};
  for (const key of UTM) if (query.get(key)) now[key] = clean(query.get(key)!);
  // Only the platform is noted. The click ID itself is a personal identifier, so it is not kept.
  if (query.has("fbclid")) now.ad_click = "Meta";
  else if (query.has("gclid") || query.has("gbraid") || query.has("wbraid")) now.ad_click = "Google";

  if (!Object.keys(now).length && saved.landing_page) return saved;
  try {
    const host = document.referrer && new URL(document.referrer).hostname;
    if (host && host !== location.hostname) now.referrer = clean(host);
  } catch { /* unreadable referrer */ }
  now.landing_page = location.pathname;
  try { sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(now)); } catch { /* storage blocked */ }
  return now;
}

/**
 * Sends one Meta "Lead" for a saved inquiry. Does nothing unless the visitor accepted ad measurement.
 * No name, email, phone or message is sent. A second inquiry within a day is not a new lead.
 */
export function trackLead(leadId: unknown) {
  if (typeof leadId !== "string" || !leadId || typeof window.fbq !== "function") return;
  try {
    if (Date.now() - Number(localStorage.getItem(LEAD_KEY)) < DAY) return;
    localStorage.setItem(LEAD_KEY, String(Date.now()));
  } catch { /* storage blocked: the event ID still lets Meta drop repeats */ }
  window.fbq("track", "Lead", {}, { eventID: leadId });
}

export const newSubmissionId = () =>
  typeof crypto.randomUUID === "function" ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}
