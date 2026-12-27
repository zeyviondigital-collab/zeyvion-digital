"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { similarBuildHref } from "../../portfolio/concepts";
import { money, photo, type Residence } from "./residences";

const RATE = 0.045;
const YEARS = 25;
const TIMES = ["10:00", "12:30", "16:00"];

const nextDays = () =>
  Array.from({ length: 5 }, (_, index) => {
    const day = new Date();
    day.setDate(day.getDate() + index + 1);
    return day.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  });

/** Mounted only while a residence is open, so every opening starts fresh. */
export function ResidenceDialog({ residence, onClose }: { residence: Residence; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [shot, setShot] = useState(0);
  const [deposit, setDeposit] = useState(25);
  const [days] = useState(nextDays);
  const [day, setDay] = useState(0);
  const [time, setTime] = useState(TIMES[0]);
  const [requested, setRequested] = useState(false);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = overflow; };
  }, []);

  const loan = residence.price * (1 - deposit / 100);
  const monthlyRate = RATE / 12;
  const monthly = (loan * monthlyRate) / (1 - (1 + monthlyRate) ** -(YEARS * 12));
  const chip = (on: boolean) => "min-h-11 border px-4 text-sm transition " + (on ? "border-[#d9c39a] bg-[#d9c39a] text-[#171613]" : "border-white/25 text-white/80 hover:border-white/60");

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
      aria-label={residence.name}
      className="m-auto h-[100dvh] max-h-none w-full max-w-none bg-[#121210] p-0 text-white backdrop:bg-black/75 lg:h-auto lg:max-h-[92vh] lg:max-w-6xl"
    >
      <div className="grid lg:grid-cols-[1.25fr_1fr]">
        <div className="lg:sticky lg:top-0 lg:self-start">
          <div className="relative aspect-[4/3] bg-[#1d1b17] lg:aspect-[5/5]">
            <img src={photo(residence.gallery[shot].id, 1400)} alt={`${residence.name}, ${residence.gallery[shot].label.toLowerCase()}`} className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="grid grid-cols-3 gap-1 pt-1">
            {residence.gallery.map((item, index) => (
              <button key={item.id} type="button" aria-pressed={shot === index} onClick={() => setShot(index)} className={"relative aspect-[3/2] overflow-hidden transition " + (shot === index ? "" : "opacity-55 hover:opacity-100")}>
                <img src={photo(item.id, 400)} alt="" className="absolute inset-0 h-full w-full object-cover" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 px-3 pb-2 pt-6 text-left text-xs">{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="p-6 sm:p-9">
          <div className="flex items-start justify-between gap-4">
            <p className="pt-2 text-sm text-[#d9c39a]">{residence.location}</p>
            <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className="grid h-11 w-11 shrink-0 place-items-center border border-white/25 text-xl hover:border-white">×</button>
          </div>
          <h3 className="mt-2 text-3xl font-light tracking-tight sm:text-4xl">{residence.name}</h3>
          <p className="mt-3 text-2xl tabular-nums text-[#e8d3a6]">{money(residence.price)}</p>
          <p className="mt-4 text-[15px] leading-7 text-white/75">{residence.summary}</p>
          <p className="mt-4 border-y border-white/15 py-4 text-sm">{residence.beds} bedrooms · {residence.baths} bathrooms · {residence.area}</p>
          <ul className="mt-4 grid gap-x-6 gap-y-2 text-sm text-white/75 sm:grid-cols-2">{residence.features.map((item) => <li key={item}>{item}</li>)}</ul>

          <div className="mt-8 bg-white/[0.05] p-5">
            <label htmlFor="deposit" className="flex justify-between text-sm"><span>Deposit</span><span className="tabular-nums">{deposit}% · {money(residence.price * deposit / 100)}</span></label>
            <input id="deposit" type="range" min={10} max={70} step={5} value={deposit} onChange={(event) => setDeposit(Number(event.target.value))} className="mt-3 w-full accent-[#d9c39a]" />
            <p className="mt-3 text-2xl font-light tabular-nums">{money(monthly)} <span className="text-sm text-white/60">a month</span></p>
            <p className="mt-1 text-xs text-white/55">Example only: {YEARS} years at {(RATE * 100).toFixed(1)}%.</p>
          </div>

          {requested ? (
            <div role="status" className="mt-8 border border-[#d9c39a]/50 p-5">
              <p className="text-lg">This is where a buyer would see their viewing confirmed.</p>
              <p className="mt-2 text-sm leading-6 text-white/70">You chose {days[day]} at {time}. This is a concept, so nothing was booked or sent.</p>
              <Link href={similarBuildHref("modern-estate")} className="mt-4 inline-flex min-h-12 items-center bg-[#d9c39a] px-5 text-sm font-semibold text-[#171613] hover:bg-[#f0dfbd]">Request Similar Build</Link>
            </div>
          ) : (
            <div className="mt-8">
              <h4 className="text-lg">Arrange a viewing</h4>
              <div className="mt-3 flex flex-wrap gap-2">{days.map((label, index) => <button key={label} type="button" aria-pressed={day === index} onClick={() => setDay(index)} className={chip(day === index)}>{label}</button>)}</div>
              <div className="mt-2 flex flex-wrap gap-2">{TIMES.map((label) => <button key={label} type="button" aria-pressed={time === label} onClick={() => setTime(label)} className={chip(time === label)}>{label}</button>)}</div>
              <button type="button" onClick={() => setRequested(true)} className="mt-5 min-h-12 w-full bg-[#d9c39a] text-sm font-semibold text-[#171613] transition hover:bg-[#f0dfbd]">Request this viewing</button>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
