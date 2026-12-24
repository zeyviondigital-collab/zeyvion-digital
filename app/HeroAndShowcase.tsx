import Image from "next/image";

export function HeroAndShowcase() {
  return (
    <section id="studio" className="lux-hero relative isolate mx-auto w-full max-w-[1600px] overflow-hidden px-4 pb-16 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-10 lg:pt-28">
      <div className="lux-orb lux-orb-one" aria-hidden="true" />
      <div className="lux-orb lux-orb-two" aria-hidden="true" />
      <div className="lux-hero-grid" aria-hidden="true" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-10">
        <div className="max-w-3xl">
          <div className="mb-7 inline-flex max-w-full items-center gap-3 rounded-full border border-[#29D9FF]/25 bg-[#29D9FF]/[0.07] px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#B8E9FF] shadow-[0_10px_35px_rgba(0,0,0,.18)] backdrop-blur-xl sm:mb-8 sm:text-[10px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#29D9FF] shadow-[0_0_12px_#29D9FF]" />
            Independent digital studio <span className="text-white/25">/</span> Worldwide
          </div>

          <h1 className="max-w-4xl text-[clamp(2.7rem,7.3vw,6.7rem)] font-light leading-[.98] tracking-[-.065em] text-white">
            Digital, with
            <span className="block font-semibold">a higher <span className="lux-gold-text">standard.</span></span>
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-8 text-white/65 sm:mt-8 sm:text-base sm:leading-8">
            We design and build fast, mobile-ready websites, online stores, business automation and distinctive brand identities—planned around your customers, goals and budget.
          </p>

          <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
            <a href="#contact" className="lux-button lux-button-gold min-h-14 w-full justify-center sm:w-auto">Start a conversation <span aria-hidden="true">↗</span></a>
            <a href="#work" className="lux-button lux-button-quiet min-h-14 w-full justify-center sm:w-auto">Explore capabilities <span aria-hidden="true">↓</span></a>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-3 gap-3 border-t border-white/10 pt-6 sm:mt-14 sm:gap-6">
            <div><p className="text-[9px] font-semibold uppercase tracking-[.18em] text-[#29D9FF]">01 / Strategy</p><p className="mt-2 text-[11px] text-white/55 sm:text-xs">Purpose-led</p></div>
            <div><p className="text-[9px] font-semibold uppercase tracking-[.18em] text-[#29D9FF]">02 / Craft</p><p className="mt-2 text-[11px] text-white/55 sm:text-xs">Detail-focused</p></div>
            <div><p className="text-[9px] font-semibold uppercase tracking-[.18em] text-[#29D9FF]">03 / Delivery</p><p className="mt-2 text-[11px] text-white/55 sm:text-xs">Built to perform</p></div>
          </div>
        </div>

        <div className="lux-hero-visual relative mx-auto w-full max-w-[660px] lg:ml-auto">
          <div className="lux-visual-backdrop" aria-hidden="true" />
          <div className="lux-visual-frame">
            <div className="relative aspect-[.92] overflow-hidden sm:aspect-[1.04]">
              <Image src="/hero.png.jpg" alt="A visual impression of the Zeyvion Digital creative studio" fill priority quality={85} sizes="(max-width: 1024px) 100vw, 48vw" className="object-contain object-center" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080a0c]/90 via-[#080a0c]/10 to-[#080a0c]/10" />
              <div className="absolute inset-0 bg-[linear-gradient(125deg,rgba(91,74,255,.16),transparent_38%,rgba(3,8,28,.24))]" />
              <div className="absolute left-5 top-5 flex items-center gap-2 sm:left-7 sm:top-7"><span className="h-px w-7 bg-[#E7F7FF]" /><span className="text-[8px] font-semibold uppercase tracking-[.25em] text-white/80">The Zeyvion perspective</span></div>
              <div className="absolute bottom-6 left-5 right-5 sm:bottom-9 sm:left-8 sm:right-8">
                <p className="text-[9px] font-semibold uppercase tracking-[.28em] text-[#E7F7FF]">Thoughtful by design</p>
                <h2 className="mt-3 max-w-md text-3xl font-light leading-tight tracking-[-.04em] text-white sm:text-4xl">Make your next move <span className="font-semibold">mean more.</span></h2>
              </div>
            </div>
          </div>
          <div className="lux-floating-note hidden sm:block"><span className="lux-note-mark">✳</span><span><b>Designed with intent</b><small>Strategy · Design · Technology</small></span></div>
          <div className="lux-visual-index"><span>01</span><i /> <span>THE STUDIO</span></div>
        </div>
      </div>
    </section>
  );
}
