
const projects = [
  {
    number: "01",
    title: "Website Development",
    category: "WEB DESIGN & DEVELOPMENT",
    description: "Modern, responsive and high-performance websites designed to turn visitors into customers.",
    icon: "🌐",
    gradient: "from-blue-500/20 to-cyan-500/5",
  },
  {
    number: "02",
    title: "AI & Business Automation",
    category: "ARTIFICIAL INTELLIGENCE",
    description: "Smart AI assistants, automated workflows and intelligent business solutions.",
    icon: "🤖",
    gradient: "from-violet-500/20 to-purple-500/5",
  },
  {
    number: "03",
    title: "E-Commerce Solutions",
    category: "ONLINE STORES",
    description: "Professional online stores, product experiences and e-commerce systems.",
    icon: "🛍️",
    gradient: "from-amber-500/20 to-orange-500/5",
  },
  {
    number: "04",
    title: "Branding & Graphic Design",
    category: "CREATIVE DESIGN",
    description: "Memorable brand identities, logos and marketing creatives for growing businesses.",
    icon: "🎨",
    gradient: "from-pink-500/20 to-rose-500/5",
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
        className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28"
      >
        <div className="absolute top-20 right-0 w-72 h-72 bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative">
          <p className="text-xs uppercase tracking-[0.3em] text-amber-400 mb-3">
            What We Create
          </p>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight">
              Digital Solutions.
              <br />
              <span className="text-zinc-500">Real Possibilities.</span>
            </h2>

            <p className="text-zinc-400 text-sm sm:text-base max-w-md leading-relaxed">
              Technology, creativity and innovation combined to
              help businesses build a stronger digital presence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
            {projects.map((project) => (
              <div
                key={project.number}
                className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${project.gradient} bg-zinc-900/70 p-7 sm:p-10 hover:border-amber-400/40 hover:-translate-y-1 transition-all duration-500`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs tracking-[0.25em] text-amber-400">
                    PROJECT TYPE / {project.number}
                  </span>
                  <span className="text-3xl">{project.icon}</span>
                </div>

                <div className="mt-12">
                  <p className="text-[10px] sm:text-xs tracking-[0.25em] text-zinc-500">
                    {project.category}
                  </p>

                  <h3 className="text-2xl sm:text-3xl font-bold text-white mt-3 group-hover:text-amber-300 transition">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed max-w-md">
                    {project.description}
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-white/10 flex justify-between items-center">
                  <span className="text-xs text-zinc-500">
                    ZEYVION DIGITAL
                  </span>
                  <a
                    href="#contact"
                    className="text-sm text-amber-300 hover:text-white transition"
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
        className="relative border-y border-white/10 bg-[#09090d] py-20 sm:py-28"
      >
        <div className="absolute left-0 top-1/3 w-80 h-80 bg-blue-600/10 blur-[130px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-xs uppercase tracking-[0.3em] text-amber-400 mb-3">
            Our Expertise
          </p>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight">
            Everything Digital.
            <br />
            <span className="text-zinc-500">One Creative Partner.</span>
          </h2>

          <p className="mt-5 text-zinc-400 max-w-2xl text-sm sm:text-base leading-relaxed">
            From your first website to advanced digital systems,
            explore solutions designed to move your business forward.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
            {services.map(([num, title, desc, icon]) => (
              <a
                key={num}
                href="#contact"
                className="group p-7 rounded-2xl border border-white/10 bg-white/[0.025] hover:bg-white/[0.06] hover:border-amber-400/40 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono text-amber-400">
                    / {num}
                  </span>
                  <span className="text-2xl group-hover:scale-125 transition duration-300">
                    {icon}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-white mt-8 group-hover:text-amber-300 transition">
                  {title}
                </h3>

                <p className="text-sm text-zinc-400 mt-3 leading-relaxed">
                  {desc}
                </p>

                <div className="mt-7 text-xs text-amber-400">
                  Explore Service ↗
                </div>
              </a>
            ))}
          </div>

          <div className="mt-14 p-7 sm:p-10 rounded-3xl border border-amber-400/20 bg-gradient-to-r from-amber-400/10 via-purple-500/5 to-blue-500/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <p className="text-amber-300 text-xs tracking-widest uppercase">
                Have a Project in Mind?
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mt-3">
                Let's Build Something Great.
              </h3>
              <p className="text-zinc-400 text-sm mt-2">
                Tell us your vision. We'll help bring it to life.
              </p>
            </div>

            <a
              href="#contact"
              className="px-7 py-4 rounded-full bg-amber-400 text-black text-sm font-bold hover:bg-amber-300 hover:scale-105 transition"
            >
              Discuss Your Project →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
