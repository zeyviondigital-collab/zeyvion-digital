
export function HeroAndShowcase() {
  return (
    <section
      id="studio"
      className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-20 sm:pt-28 sm:pb-28 overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute top-10 right-0 w-96 h-96 bg-amber-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-5xl">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-300 text-xs sm:text-sm mb-8 backdrop-blur-xl">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          DIGITAL INNOVATION • CREATIVE GROWTH • 2026
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[1.05]">
          We Build Digital
          <br />
          Experiences That
          <br />
          <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-blue-400 bg-clip-text text-transparent">
            Grow Businesses.
          </span>
        </h1>

        <p className="mt-8 text-base sm:text-xl text-zinc-400 max-w-2xl leading-relaxed">
          From stunning websites and branding to AI-powered solutions
          and digital growth systems, Zeyvion Digital helps ambitious
          businesses build their future online.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <a
            href="#contact"
            className="px-8 py-4 rounded-full bg-gradient-to-r from-amber-300 to-amber-500 text-black font-bold text-sm text-center hover:scale-105 hover:shadow-[0_0_35px_rgba(245,158,11,0.3)] transition duration-300"
          >
            Start Your Project →
          </a>

          <a
            href="#work"
            className="px-8 py-4 rounded-full border border-white/20 bg-white/5 backdrop-blur-xl text-white font-semibold text-sm text-center hover:bg-white/10 hover:border-amber-400/50 transition duration-300"
          >
            Explore Our Work
          </a>
        </div>

        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 text-sm text-zinc-400">
          <span>✦ Worldwide Digital Services</span>
          <span>✦ Creative & Technology</span>
          <span>✦ Built for Business Growth</span>
        </div>
      </div>

      {/* Showcase Image */}
      <div className="relative mt-16 sm:mt-20 rounded-3xl overflow-hidden border border-white/15 shadow-2xl shadow-amber-500/10 group">
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10" />
        <img
          src="/hero.png.jpg"
          alt="Zeyvion Digital creative studio"
          className="w-full h-[260px] sm:h-[430px] md:h-[560px] object-cover group-hover:scale-[1.02] transition duration-700"
        />
        <div className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 z-20">
          <p className="text-amber-300 text-xs tracking-[0.25em] uppercase">
            The Future Starts Here
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold text-white mt-2">
            Think Bigger. Build Better.
          </h2>
        </div>
      </div>
    </section>
  );
}
