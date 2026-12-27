"use client";

import { useEffect, useRef, useState } from "react";
import { products, usd, type Product } from "./products";

type Props = { product: Product; onClose: () => void; onAdd: (product: Product, finish: string, quantity: number) => void; onOpen: (product: Product) => void };

export function ProductDialog({ product, onClose, onAdd, onOpen }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [finish, setFinish] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const pairs = products.filter((item) => item.category !== product.category).slice(product.id % 3, (product.id % 3) + 3);

  useEffect(() => { if (ref.current && !ref.current.open) ref.current.showModal(); }, []);

  return (
    <dialog ref={ref} onClose={onClose} onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }} aria-label={product.name} className="m-auto h-[100dvh] max-h-none w-full max-w-none bg-[#f4f1eb] p-0 text-[#252b25] backdrop:bg-[#151813]/60 md:h-auto md:max-h-[92vh] md:max-w-5xl">
      <div className="grid md:grid-cols-2">
        <div className="relative aspect-square bg-[#e7e3da] md:aspect-auto md:min-h-[620px]"><img src={product.image} alt={product.name} className="absolute inset-0 h-full w-full object-cover" /></div>
        <div className="p-6 sm:p-10">
          <div className="flex items-start justify-between gap-4"><p className="pt-2 text-sm text-[#7d6540]">{product.category}</p><button type="button" onClick={() => ref.current?.close()} aria-label="Close" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#cfc8ba] text-xl hover:border-[#252b25]">×</button></div>
          <h3 className="mt-2 text-4xl font-light tracking-[-.04em]">{product.name}</h3>
          <p className="mt-2 text-lg tabular-nums">{usd(product.price)}</p>
          <p className="mt-5 text-base leading-7 text-[#5b5d53]">{product.story} {product.detail}.</p>

          <p className="mt-7 text-sm font-medium">Finish: {product.finishes[finish].name}</p>
          <div className="mt-2 flex gap-3">{product.finishes.map((item, index) => <button key={item.name} type="button" aria-label={item.name} aria-pressed={finish === index} onClick={() => setFinish(index)} className={"h-11 w-11 rounded-full border-4 border-[#f4f1eb] ring-2 transition " + (finish === index ? "ring-[#252b25]" : "ring-[#cfc8ba] hover:ring-[#7d6540]")} style={{ backgroundColor: item.colour }} />)}</div>
          {finish > 0 && <p className="mt-2 text-sm text-[#6b6c62]">The photo shows {product.finishes[0].name}.</p>}

          <div className="mt-7 flex gap-3">
            <div className="flex items-center border border-[#cfc8ba]"><button type="button" aria-label="Fewer" onClick={() => setQuantity((n) => Math.max(1, n - 1))} className="h-12 w-11 text-lg">−</button><span aria-live="polite" className="w-7 text-center tabular-nums">{quantity}</span><button type="button" aria-label="More" onClick={() => setQuantity((n) => Math.min(9, n + 1))} className="h-12 w-11 text-lg">+</button></div>
            <button type="button" onClick={() => { onAdd(product, product.finishes[finish].name, quantity); ref.current?.close(); }} className="min-h-12 flex-1 bg-[#252b25] px-4 text-sm font-semibold text-white transition hover:bg-[#7d6540]">Add to bag, {usd(product.price * quantity)}</button>
          </div>

          <div className="mt-8 border-t border-[#d8d3c9]">
            {[["Dimensions", product.size], ["Care", product.care], ["Delivery", "Sample delivery options are shown in the bag."]].map(([title, text], index) => <details key={title} open={index === 0} className="border-b border-[#d8d3c9]"><summary className="cursor-pointer py-3.5 text-sm font-medium">{title}</summary><p className="pb-4 text-sm text-[#5b5d53]">{text}</p></details>)}
          </div>

          <p className="mt-7 text-sm font-medium">Goes well with</p>
          <div className="mt-3 grid grid-cols-3 gap-3">{pairs.map((item) => <button key={item.id} type="button" onClick={() => onOpen(item)} className="text-left"><img src={item.image} alt="" className="aspect-square w-full object-cover" /><span className="mt-2 block text-[13px] leading-5">{item.name}</span></button>)}</div>
        </div>
      </div>
    </dialog>
  );
}
