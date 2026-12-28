import { BRIEF_MESSAGE, whatsappHref } from "./whatsapp";

const steps = [
  { title: "Brief on WhatsApp", text: "Send your business name, what you sell and any sites you like." },
  { title: "Live preview link", text: "Open your site on your own phone and tell us what to change." },
  { title: "Launch and handover", text: "We put it on your domain and hand it over to you." },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="how-it-works" className="border-y border-white/10 bg-[#0B1128] px-5 py-10 sm:px-8 sm:py-12 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <h2 id="how-it-works" className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">How it works</h2>
          <a href={whatsappHref(BRIEF_MESSAGE)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-[15px] font-semibold text-[#9DEBFF] underline underline-offset-4 hover:text-white">Send your brief on WhatsApp</a>
        </div>
        <ol className="mt-7 grid gap-6 md:grid-cols-3 md:gap-8">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#29D9FF] text-base font-bold text-[#06101c]">{index + 1}</span>
              <div><h3 className="text-lg font-semibold text-white">{step.title}</h3><p className="mt-1 text-[15px] leading-6 text-white/75">{step.text}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
