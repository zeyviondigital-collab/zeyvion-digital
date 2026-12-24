
import Image from "next/image";

export function HeroAndShowcase() {
  return (
    <section
      id="studio"
      className="relative mx-auto w-full max-w-7xl overflow-hidden px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8 lg:pt-28"
    >
      {/* Futuristic Background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/25 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute top-48 left-0 w-[450px] h-[450px] bg-cyan-500/20 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-blue-600/20 blur-[140px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-5xl">
        <div className="mb-7 inline-flex max-w-full items-center gap-2 rounded-full border border-purple-400/40 bg-purple-500/15 px-3 py-2 text-[9px] font-semibold tracking-[0.12em] text-cyan-100 shadow-[0_0_25px_rgba(139,92,246,0.15)] backdrop-blur-xl sm:mb-8 sm:px-4 sm:text-sm sm:tracking-normal">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          DIGITAL INNOVATION • CREATIVE GROWTH • 2026
        </div>

        <h1 className="max-w-5xl break-words text-[clamp(2.45rem,8.4vw,4.2rem)] font-bold leading-[1.02] tracking-[-0.045em] text-white sm:text-6xl md:text-7xl lg:text-8xl">
          We Build Digital
          <br />
          Experiences That
          <br />
          <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            Grow Businesses.
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-300 sm:mt-8 sm:text-xl sm:leading-relaxed">
          From stunning websites and branding to AI-powered solutions
          and digital growth systems, Zeyvion Digital helps ambitious
          businesses build their future online.
        </p>

        <div className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:gap-4">
          <a
            href="#contact"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 px-6 py-4 text-center text-sm font-bold text-white shadow-lg shadow-blue-900/20 transition duration-300 hover:shadow-[0_0_40px_rgba(59,130,246,0.5)] sm:w-auto sm:px-8"
          >
            Start Your Project →
          </a>

          <a
            href="#work"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-cyan-400/30 bg-blue-500/10 px-6 py-4 text-center text-sm font-semibold text-white backdrop-blur-xl transition duration-300 hover:border-purple-400/60 hover:bg-purple-500/20 sm:w-auto sm:px-8"
          >
            Explore Our Work
          </a>
        </div>

        <div className="mt-9 flex flex-col gap-3 text-xs text-slate-300 sm:mt-12 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-4 sm:text-sm">
          <span>✦ Worldwide Digital Services</span>
          <span>✦ Creative & Technology</span>
          <span>✦ Built for Business Growth</span>
        </div>
      </div>

      {/* Optimized Showcase Image */}
      <div className="group relative mt-12 rounded-2xl bg-gradient-to-r from-purple-500 via-cyan-400 to-blue-600 p-[1px] shadow-2xl shadow-purple-500/20 sm:mt-20 sm:rounded-3xl">
        <div className="relative overflow-hidden rounded-[15px] sm:rounded-[23px]">
          <div className="absolute inset-0 bg-gradient-to-t from-[#080B20]/80 via-transparent to-purple-900/10 z-10 pointer-events-none" />

          <Image
            src="/hero.png.jpg"
            alt="Zeyvion Digital creative studio"
            width={1600}
            height={900}
            priority
            quality={80}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 1200px"
            className="h-[230px] w-full object-cover object-center sm:h-[430px] md:h-[560px] motion-safe:transition motion-safe:duration-700 sm:group-hover:scale-[1.02]"
          />

          <div className="absolute bottom-4 left-4 right-4 z-20 sm:bottom-10 sm:left-10 sm:right-auto">
            <p className="text-[9px] uppercase tracking-[0.2em] text-cyan-300 sm:text-xs sm:tracking-[0.25em]">
              The Future Starts Here
            </p>
            <h2 className="mt-2 text-xl font-bold leading-tight text-white sm:text-4xl">
              Think Bigger. Build Better.
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
