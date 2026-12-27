"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { similarBuildHref } from "../../portfolio/concepts";
import { usd, type Product } from "./products";

export type Line = { key: string; product: Product; finish: string; quantity: number };
type Props = { lines: Line[]; onClose: () => void; onChange: (key: string, quantity: number) => void; onComplete: () => void };

const FREE_FROM = 150;

export function BagDialog({ lines, onClose, onChange, onComplete }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [express, setExpress] = useState(false);
  const [done, setDone] = useState<number | null>(null);
  useEffect(() => { if (ref.current && !ref.current.open) ref.current.showModal(); }, []);

  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = lines.reduce((sum, line) => sum + line.quantity * line.product.price, 0);
  const delivery = express ? 35 : subtotal >= FREE_FROM ? 0 : 15;

  return (
    <dialog ref={ref} onClose={onClose} onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }} aria-label="Shopping bag" className="mb-0 ml-auto mr-0 mt-0 h-[100dvh] max-h-none w-full max-w-md bg-[#f4f1eb] p-0 text-[#252b25] backdrop:bg-[#151813]/60">
      <div className="flex min-h-full flex-col p-6 sm:p-8">
        <div className="flex items-center justify-between"><h2 className="text-2xl font-light">{done === null ? `Your bag (${count})` : "Sample order complete"}</h2><button type="button" onClick={() => ref.current?.close()} aria-label="Close bag" className="grid h-11 w-11 place-items-center rounded-full border border-[#cfc8ba] text-xl">×</button></div>

        {done !== null ? (
          <div role="status" className="mt-8">
            <p className="text-base leading-7">A real customer would see their order for {usd(done)} confirmed here, with delivery updates by email.</p>
            <p className="mt-3 text-sm leading-6 text-[#5b5d53]">This is a concept demo. Nothing was ordered and no payment was taken.</p>
            <Link href={similarBuildHref("commerce-considered")} className="mt-6 inline-flex min-h-12 items-center bg-[#252b25] px-6 text-sm font-semibold text-white hover:bg-[#7d6540]">Request Similar Build</Link>
          </div>
        ) : lines.length === 0 ? (
          <div className="mt-10"><p>Your bag is empty.</p><button type="button" onClick={() => ref.current?.close()} className="mt-4 min-h-12 bg-[#252b25] px-6 text-sm font-semibold text-white">See the collection</button></div>
        ) : (
          <>
            <p className="mt-5 text-sm">{subtotal >= FREE_FROM ? "Standard delivery is free on this order." : `Add ${usd(FREE_FROM - subtotal)} more for free delivery.`}</p>
            <div className="mt-2 h-1.5 bg-[#ddd6c8]"><div className="h-full bg-[#7d6540] transition-[width] duration-500" style={{ width: `${Math.min(100, (subtotal / FREE_FROM) * 100)}%` }} /></div>
            <ul className="mt-6">{lines.map((line) => <li key={line.key} className="flex gap-4 border-b border-[#d8d3c9] py-4"><img src={line.product.image} alt="" className="h-24 w-20 object-cover" /><div className="min-w-0 flex-1"><p className="font-medium">{line.product.name}</p><p className="text-sm text-[#6b6c62]">{line.finish}</p><div className="mt-2 flex items-center gap-1"><button type="button" aria-label={`One less ${line.product.name}`} onClick={() => onChange(line.key, line.quantity - 1)} className="h-10 w-10 border border-[#cfc8ba]">−</button><span className="w-8 text-center tabular-nums">{line.quantity}</span><button type="button" aria-label={`One more ${line.product.name}`} onClick={() => onChange(line.key, line.quantity + 1)} className="h-10 w-10 border border-[#cfc8ba]">+</button></div></div><div className="flex flex-col items-end justify-between"><span className="text-sm tabular-nums">{usd(line.product.price * line.quantity)}</span><button type="button" onClick={() => onChange(line.key, 0)} className="min-h-10 text-sm underline underline-offset-4">Remove</button></div></li>)}</ul>
            <fieldset className="mt-6 text-sm"><legend className="font-medium">Delivery</legend>
              <label className="mt-1 flex min-h-11 cursor-pointer items-center gap-3"><input type="radio" name="delivery" checked={!express} onChange={() => setExpress(false)} className="h-4 w-4 accent-[#252b25]" />Standard, 3 to 5 days<span className="ml-auto">{subtotal >= FREE_FROM ? "Free" : usd(15)}</span></label>
              <label className="flex min-h-11 cursor-pointer items-center gap-3"><input type="radio" name="delivery" checked={express} onChange={() => setExpress(true)} className="h-4 w-4 accent-[#252b25]" />Express, next day<span className="ml-auto">{usd(35)}</span></label>
            </fieldset>
            <div className="mt-auto pt-6"><p className="flex justify-between border-t border-[#252b25] pt-4 text-lg"><span>Total</span><strong className="tabular-nums">{usd(subtotal + delivery)}</strong></p><button type="button" onClick={() => { setDone(subtotal + delivery); onComplete(); }} className="mt-4 min-h-12 w-full bg-[#252b25] text-sm font-semibold text-white transition hover:bg-[#7d6540]">Place sample order</button><p className="mt-3 text-sm text-[#6b6c62]">Demo only. We never ask for payment details here.</p></div>
          </>
        )}
      </div>
    </dialog>
  );
}
