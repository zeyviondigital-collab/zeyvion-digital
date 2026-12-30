import { whatsappHref } from "../whatsapp";
import { GlassCard } from "./GlassCard";
import { SapphireGem } from "./SapphireGem";
import { priceText, usd, type Plan } from "./packages";

export function WhatsAppLink({ message, children, className = "" }: { message: string; children: string; className?: string }) {
  return (
    <a href={whatsappHref(message)} target="_blank" rel="noopener noreferrer" className={"us-btn us-btn-whatsapp " + className}>
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 5.5h16v11H11l-4.5 3.5v-3.5H4z" /></svg>
      {children}
    </a>
  );
}

function Price({ plan }: { plan: Plan }) {
  return (
    <p className="mt-6">
      <span className="block text-sm text-slate-300">Starting at</span>
      <span className="text-5xl font-bold tracking-[-0.045em] text-white tabular-nums">{usd(plan.price)}</span>
      {plan.monthly && <span className="ml-1.5 text-base text-slate-300">/month</span>}
    </p>
  );
}

function Features({ plan, wide }: { plan: Plan; wide?: boolean }) {
  return (
    <ul className={"grid content-start gap-x-8 gap-y-3 text-[15px] leading-6 text-slate-200 " + (wide ? "sm:grid-cols-2 lg:gap-x-6" : "")}>
      {plan.features.map((feature) => (
        <li key={feature} className="flex gap-3">
          <svg viewBox="0 0 12 12" className="mt-[7px] h-2.5 w-2.5 shrink-0" aria-hidden="true"><path d="M6 0l6 6-6 6-6-6z" fill="#29D9FF" /></svg>
          {feature}
        </li>
      ))}
    </ul>
  );
}

function Actions({ plan, onChoose }: { plan: Plan; onChoose: (plan: Plan) => void }) {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <button type="button" onClick={() => onChoose(plan)} aria-label={`Get started with ${plan.name}`} className={"us-btn flex-1 " + (plan.recommended ? "us-btn-primary" : "us-btn-glass")}>Get Started</button>
      <WhatsAppLink className="flex-1" message={`Hi Zeyvion, I'm interested in ${plan.name} (starting at ${priceText(plan)}). My website is: `}>WhatsApp</WhatsAppLink>
    </div>
  );
}

export function PlanCard({ plan, onChoose }: { plan: Plan; onChoose: (plan: Plan) => void }) {
  if (plan.recommended)
    return (
      <GlassCard id={plan.id} className="us-glass-featured grid gap-x-12 gap-y-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <SapphireGem className="pointer-events-none absolute right-4 top-4 w-20 opacity-80 sm:w-36 lg:right-6 lg:top-7 lg:w-40" />
        <div className="relative flex flex-col">
          <p className="self-start rounded-full bg-gradient-to-r from-[#E7F7FF] to-[#29D9FF] px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#050716]">RECOMMENDED</p>
          <h3 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{plan.name}</h3>
          <p className="mt-3 max-w-md text-base leading-7 text-slate-200">{plan.bestFor}</p>
          <Price plan={plan} />
          <div className="mt-auto max-w-md"><Actions plan={plan} onChoose={onChoose} /></div>
        </div>
        <div className="relative border-t border-white/15 pt-7 lg:border-l lg:border-t-0 lg:pl-12 lg:pr-44 lg:pt-2"><Features plan={plan} wide /></div>
      </GlassCard>
    );

  return (
    <GlassCard id={plan.id} className="flex flex-col p-6 sm:p-8">
      <h3 className="text-2xl font-semibold tracking-tight text-white">{plan.name}</h3>
      <p className="mt-2 text-[15px] leading-6 text-slate-300">{plan.bestFor}</p>
      <Price plan={plan} />
      <div className="mt-6 flex-1 border-t border-white/10 pt-6"><Features plan={plan} /></div>
      <Actions plan={plan} onChoose={onChoose} />
    </GlassCard>
  );
}
