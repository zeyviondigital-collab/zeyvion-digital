
import Image from "next/image";

export function HeroAndShowcase() {
  return (
    <section
      id="studio"
      className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-20 sm:pt-28 sm:pb-28 overflow-hidden"
    >
      {/* Futuristic Background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/25 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute top-48 left-0 w-[450px] h-[450px] bg-cyan-500/20 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-blue-600/20 blur-[140px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-5xl">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-400/40 bg-purple-500/15 text-cyan-200 text-xs sm:text-sm mb-8 backdrop-blur-xl shadow-[0_0_25px_rgba(139,92,246,0.15)]">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          DIGITAL INNOVATION • CREATIVE GROWTH • 2026
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[1.05]">
          We Build Digital
          <br />
          Experiences That
          <br />
          <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            Grow Businesses.
          </span>
        </h1>

        <p className="mt-8 text-base sm:text-xl text-slate-300 max-w-2xl leading-relaxed">
          From stunning websites and branding to AI-powered solutions
          and digital growth systems, Zeyvion Digital helps ambitious
          businesses build their future online.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <a
            href="#contact"
            className="px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-white font-bold text-sm text-center hover:scale-105 hover:shadow-[0_0_40px_rgba(59,130,246,0.5)] transition duration-300"
          >
            Start Your Project →
          </a>

          <a
            href="#work"
            className="px-8 py-4 rounded-full border border-cyan-400/30 bg-blue-500/10 backdrop-blur-xl text-white font-semibold text-sm text-center hover:bg-purple-500/20 hover:border-purple-400/60 transition duration-300"
          >
            Explore Our Work
          </a>
        </div>

        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 text-sm text-slate-300">
          <span>✦ Worldwide Digital Services</span>
          <span>✦ Creative & Technology</span>
          <span>✦ Built for Business Growth</span>
        </div>
      </div>

      {/* Optimized Showcase Image */}
      <div className="relative mt-16 sm:mt-20 rounded-3xl p-[1px] bg-gradient-to-r from-purple-500 via-cyan-400 to-blue-600 shadow-2xl shadow-purple-500/20 group">
        <div className="relative rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-[#080B20]/80 via-transparent to-purple-900/10 z-10 pointer-events-none" />

          <Image
            src="/hero.png.jpg"
            alt="Zeyvion Digital creative studio"
            width={1600}
            height={900}
            priority
            quality={80}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 1200px"
            className="w-full h-[260px] sm:h-[430px] md:h-[560px] object-cover group-hover:scale-[1.03] transition duration-700"
          />

          <div className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 z-20">
            <p className="text-cyan-300 text-xs tracking-[0.25em] uppercase">
              The Future Starts Here
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-white mt-2">
              Think Bigger. Build Better.
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
