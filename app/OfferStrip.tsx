"use client";

import { OFFER_CODE, OFFER_MESSAGE, whatsappHref } from "./whatsapp";

/**
 * First-visit offer. It sits in the page flow above the header, so it never covers content.
 * Visibility and currency come from <html data-offer data-currency>, set before first paint
 * by OFFER_SCRIPT, so nothing jumps while the page loads.
 */
export function OfferStrip() {
  const dismiss = () => {
    document.documentElement.dataset.offer = "hidden";
    try { localStorage.setItem("zeyvion-offer-dismissed", "1"); } catch { /* private mode: hidden for this page only */ }
  };

  return (
    <aside aria-label="First-time visitor offer" className="offer-strip border-b border-[#29D9FF]/30 bg-[#14235a] text-white">
      <div className="relative mx-auto grid max-w-7xl grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2 py-2.5 pl-4 pr-4 sm:pl-6 md:grid-cols-[1fr_auto] md:gap-x-6 md:gap-y-0 md:pr-16 lg:pl-8">
        <p className="col-span-2 pr-10 text-[15px] font-semibold leading-6 md:col-span-1 md:pr-0">
          First-time visitor offer: <span className="offer-pkr">Rs. 5,000</span><span className="offer-usd">$20</span> off the 3D Signature Store. Code <span className="whitespace-nowrap rounded bg-white/15 px-1.5 py-0.5 font-bold tracking-wide">{OFFER_CODE}</span>
        </p>
        <a href={whatsappHref(OFFER_MESSAGE)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-full bg-[#29D9FF] px-4 text-sm font-bold text-[#06101c] hover:bg-[#9DEBFF] md:row-span-2 md:px-5">Claim on WhatsApp</a>
        <p className="text-[13px] leading-[1.35] text-white/85">One use per customer. Applies to our build fee only, not domain, hosting or Shopify subscription.</p>
        <button type="button" onClick={dismiss} aria-label="Dismiss offer" className="absolute right-1.5 top-1.5 grid h-11 w-11 place-items-center rounded-full text-2xl leading-none text-white/80 hover:bg-white/10 hover:text-white md:top-1/2 md:-translate-y-1/2">×</button>
      </div>
    </aside>
  );
}
