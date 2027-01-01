"use client";

import { useEffect, useState } from "react";

const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim();
const CHOICE_KEY = "zeyvion-ad-measurement";
const OPEN_EVENT = "zeyvion:privacy-choices";

type PixelQueue = ((...args: unknown[]) => void) & { callMethod?: (...args: unknown[]) => void; queue: unknown[]; loaded: boolean; version: string; push: unknown };

const optOutSignal = () => (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;

function loadPixel(id: string) {
  if (window.fbq) return;
  const fbq = ((...args: unknown[]) => { if (fbq.callMethod) fbq.callMethod(...args); else fbq.queue.push(args); }) as PixelQueue;
  fbq.queue = []; fbq.loaded = true; fbq.version = "2.0"; fbq.push = fbq;
  window.fbq = fbq;
  (window as Window & { _fbq?: unknown })._fbq = fbq;
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.append(script);
  fbq("set", "autoConfig", false, id); // no automatic button, form or page-data collection
  fbq("init", id);
  fbq("track", "PageView");
}

/** Meta Pixel for the US pages. Nothing loads until the visitor accepts; Global Privacy Control counts as a no. */
export function MetaPixel() {
  const [asking, setAsking] = useState(false);

  useEffect(() => {
    if (!PIXEL_ID) return;
    let choice: string | null = null;
    try { choice = localStorage.getItem(CHOICE_KEY); } catch { /* storage blocked */ }
    if (optOutSignal()) choice = "no";
    if (choice === "yes") loadPixel(PIXEL_ID);
    else if (!choice) setAsking(true);
    const open = () => setAsking(true);
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  if (!PIXEL_ID || !asking) return null;

  const choose = (choice: "yes" | "no") => {
    try { localStorage.setItem(CHOICE_KEY, choice); } catch { /* applies to this page only */ }
    setAsking(false);
    if (choice === "yes" && !optOutSignal()) loadPixel(PIXEL_ID);
    if (choice === "no" && window.fbq) location.reload(); // drops a Pixel that is already running
  };

  return (
    <section aria-label="Privacy choices" className="us-consent">
      <p>May we use the Meta Pixel to measure our ads? It sets cookies and tells Meta that you visited. <a href="/privacy-policy">Privacy Policy</a></p>
      <div>
        <button type="button" onClick={() => choose("no")} className="us-btn us-btn-glass">Decline</button>
        <button type="button" onClick={() => choose("yes")} className="us-btn us-btn-glass">Accept</button>
      </div>
    </section>
  );
}

export function PrivacyChoices() {
  if (!PIXEL_ID) return null;
  return <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))} className="py-2.5 hover:text-[#29D9FF]">Privacy choices</button>;
}
