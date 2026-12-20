
const projects = [
  {
    number: "01",
    title: "Website Development",
    category: "WEB DESIGN & DEVELOPMENT",
    description: "Modern, responsive and high-performance websites designed to turn visitors into customers.",
    icon: "🌐",
    gradient: "from-blue-600/30 via-cyan-500/10 to-transparent",
    glow: "group-hover:shadow-cyan-500/20",
  },
  {
    number: "02",
    title: "AI & Business Automation",
    category: "ARTIFICIAL INTELLIGENCE",
    description: "Smart AI assistants, automated workflows and intelligent business solutions.",
    icon: "🤖",
    gradient: "from-violet-600/35 via-purple-500/10 to-transparent",
    glow: "group-hover:shadow-purple-500/20",
  },
  {
    number: "03",
    title: "E-Commerce Solutions",
    category: "ONLINE STORES",
    description: "Professional online stores, product experiences and e-commerce systems.",
    icon: "🛍️",
    gradient: "from-cyan-500/25 via-blue-500/10 to-transparent",
    glow: "group-hover:shadow-blue-500/20",
  },
  {
    number: "04",
    title: "Branding & Graphic Design",
    category: "CREATIVE DESIGN",
    description: "Memorable brand identities, logos and marketing creatives for growing businesses.",
    icon: "🎨",
    gradient: "from-fuchsia-600/30 via-purple-500/10 to-transparent",
    glow: "group-hover:shadow-fuchsia-500/20",
  },
];

const services = [
  ["01", "Custom Web Development", "Business websites, landing pages and modern web applications.", "🌐"],
  ["02", "AI Automation", "AI-powered workflows, chatbots and productivity solutions.", "⚡"],
  ["03", "Digital Marketing", "SEO, content strategy and performance-focused campaigns.", "📈"],
  ["04", "UI/UX Design", "Beautiful interfaces and user-friendly digital experiences.", "✨"],
  ["05", "E-Commerce Development", "Online stores and e-commerce experiences for brands.", "🛒"],
  ["06", "Brand Identity Design", "Logos, visual identities and complete brand systems.", "🎯"],
  ["07", "Software Solutions", "Custom dashboards, web applications and business tools.", "💻"],
  ["08", "Content Creation", "Professional social media creatives and digital content.", "🎬"],
  ["09", "Digital Consulting", "Digital strategy and technology guidance for businesses.", "💡"],
];

export function WorkAndServices() {
  return (
    <>
      {/* PROJECT SHOWCASE */}
      <section
        id="work"
        className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28 overflow-hidden"
      >
        <div className="absolute top-10 right-0 w-96 h-96 bg-purple-600/20 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/15 blur-[130px] rounded-full pointer-events-none" />

        <div className="relative">
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-300 mb-3">
            What We Create
          </p>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight">
              Digital Solutions.
              <br />
              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Real Possibilities.
              </span>
            </h2>

            <p className="text-slate-300 text-sm sm:text-base max-w-md leading-relaxed">
              Technology, creativity and innovation combined to
              help businesses build a stronger digital presence.
            </p>
          </div>

          {/* NEW WORK SHOWCASE IMAGE */}
          <div className="relative mb-10 overflow-hidden rounded-3xl border border-purple-400/30 shadow-2xl shadow-purple-900/20">
            <img
              src="/work-showcase.png"
              alt="Zeyvion Digital creative project showcase"
              className="block w-full h-auto object-cover"
            />
          </div>

          {/* PROJECT CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
            {projects.map((project) => (
              <div
                key={project.number}
                className={`group relative overflow-hidden rounded-3xl border border-purple-400/20 bg-gradient-to-br ${project.gradient} bg-[#10152B] p-7 sm:p-10 hover:border-cyan-400/60 hover:-translate-y-2 hover:shadow-2xl ${project.glow} transition-all duration-500`}
              >
                <div className="absolute -right-16 -top-16 w-52 h-52 rounded-full bg-cyan-400/10 blur-[70px] group-hover:bg-purple-400/20 transition duration-500" />

                <div className="relative flex items-center justify-between">
                  <span className="text-xs tracking-[0.25em] text-cyan-300">
                    PROJECT TYPE / {project.number}
                  </span>
                  <span className="text-4xl group-hover:scale-125 group-hover:rotate-6 transition duration-500">
                    {project.icon}
                  </span>
                </div>

                <div className="relative mt-12">
                  <p className="text-[10px] sm:text-xs tracking-[0.25em] text-slate-400">
                    {project.category}
                  </p>

                  <h3 className="text-2xl sm:text-3xl font-bold text-white mt-3 group-hover:text-cyan-300 transition">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-md">
                    {project.description}
                  </p>
                </div>

                <div className="relative mt-8 pt-5 border-t border-white/10 flex justify-between items-center">
                  <span className="text-xs text-slate-400">
                    ZEYVION DIGITAL
                  </span>
                  <a
                    href="#contact"
                    className="text-sm text-cyan-300 hover:text-white transition"
                  >
                    Start a Project →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="relative border-y border-purple-400/20 bg-gradient-to-b from-[#11152B] via-[#0B1022] to-[#10102A] py-20 sm:py-28 overflow-hidden"
      >
        <div className="absolute left-0 top-1/3 w-96 h-96 bg-blue-600/20 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute right-0 bottom-0 w-96 h-96 bg-purple-600/20 blur-[140px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-300 mb-3">
            Our Expertise
          </p>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight">
            Everything Digital.
            <br />
            <span className="bg-gradient-to-r from-purple-300 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
              One Creative Partner.
            </span>
          </h2>

          <p className="mt-5 text-slate-300 max-w-2xl text-sm sm:text-base leading-relaxed">
            From your first website to advanced digital systems,
            explore solutions designed to move your business forward.
          </p>

          {/* SERVICE CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
            {services.map(([num, title, desc, icon]) => (
              <a
                key={num}
                href="#contact"
                className="group relative overflow-hidden p-7 rounded-2xl border border-purple-400/20 bg-gradient-to-br from-[#1A1B3B] to-[#10172D] hover:border-cyan-400/60 hover:-translate-y-2 hover:shadow-[0_15px_45px_rgba(59,130,246,0.15)] transition-all duration-300"
              >
                <div className="absolute -right-12 -top-12 w-36 h-36 bg-purple-500/10 rounded-full blur-[55px] group-hover:bg-cyan-400/20 transition duration-500" />

                <div className="relative flex justify-between items-center">
                  <span className="text-xs font-mono text-cyan-300">
                    / {num}
                  </span>
                  <span className="text-3xl group-hover:scale-125 group-hover:rotate-6 transition duration-300">
                    {icon}
                  </span>
                </div>

                <h3 className="relative text-xl font-semibold text-white mt-8 group-hover:text-cyan-300 transition">
                  {title}
                </h3>

                <p className="relative text-sm text-slate-300 mt-3 leading-relaxed">
                  {desc}
                </p>

                <div className="relative mt-7 text-xs text-cyan-300 group-hover:text-purple-300 transition">
                  Explore Service ↗
                </div>
              </a>
            ))}
          </div>

          {/* PROJECT CTA */}
          <div className="relative mt-14 p-7 sm:p-10 rounded-3xl border border-cyan-400/30 bg-gradient-to-r from-purple-700/30 via-blue-700/20 to-cyan-600/20 shadow-[0_0_45px_rgba(79,70,229,0.12)] flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <p className="text-cyan-300 text-xs tracking-widest uppercase">
                Have a Project in Mind?
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mt-3">
                Let's Build Something Great.
              </h3>
              <p className="text-slate-300 text-sm mt-2">
                Tell us your vision. We'll help bring it to life.
              </p>
            </div>

            <a
              href="#contact"
              className="px-7 py-4 rounded-full bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-white text-sm font-bold hover:scale-105 hover:shadow-[0_0_30px_rgba(34,211,238,0.35)] transition"
            >
              Discuss Your Project →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
