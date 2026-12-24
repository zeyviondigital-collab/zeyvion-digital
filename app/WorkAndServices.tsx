
import Image from "next/image";
import Link from "next/link";
import { ServiceInquiryLink } from "./ServiceInquiryLink";

const projects = [
  {
    number: "01",
    title: "Website Development",
    category: "WEB DESIGN & DEVELOPMENT",
    description:
      "Modern, responsive and high-performance websites designed to turn visitors into customers.",
    icon: "🌐",
    image: "/website-project.png",
    gradient: "from-[#8B43FF]/30 via-[#29D9FF]/10 to-transparent",
    glow: "group-hover:shadow-[#29D9FF]/20",
  },
  {
    number: "02",
    title: "AI & Business Automation",
    category: "ARTIFICIAL INTELLIGENCE",
    description:
      "Smart AI assistants, automated workflows and intelligent business solutions.",
    icon: "🤖",
    image: "/ai-automation.png",
    gradient: "from-[#8B43FF]/35 via-[#5146E8]/10 to-transparent",
    glow: "group-hover:shadow-[#5146E8]/20",
  },
  {
    number: "03",
    title: "E-Commerce Solutions",
    category: "ONLINE STORES",
    description:
      "Professional online stores, product experiences and e-commerce systems.",
    icon: "🛍️",
    image: "/ecommerce.png",
    gradient: "from-[#29D9FF]/25 via-[#8B43FF]/10 to-transparent",
    glow: "group-hover:shadow-[#8B43FF]/20",
  },
  {
    number: "04",
    title: "Branding & Graphic Design",
    category: "CREATIVE DESIGN",
    description:
      "Memorable brand identities, logos and marketing creatives for growing businesses.",
    icon: "🎨",
    image: "/branding.png",
    gradient: "from-[#5146E8]/30 via-[#5146E8]/10 to-transparent",
    glow: "group-hover:shadow-[#5146E8]/20",
  },
];

const services = [
  {
    num: "01",
    title: "Custom Web Development",
    desc: "Business websites, landing pages and modern web applications.",
    icon: "🌐",
    image: "/custom-web-development.png",
  },
  {
    num: "02",
    title: "AI Automation",
    desc: "AI-powered workflows, chatbots and productivity solutions.",
    icon: "⚡",
    image: "/ai-automation-service.png",
  },
  {
    num: "03",
    title: "Digital Marketing",
    desc: "SEO, content strategy and performance-focused campaigns.",
    icon: "📈",
    image: "/digital-marketing.png",
  },
  {
    num: "04",
    title: "UI/UX Design",
    desc: "Beautiful interfaces and user-friendly digital experiences.",
    icon: "✨",
    image: "/ui-ux-design.png",
  },
  {
    num: "05",
    title: "E-Commerce Development",
    desc: "Online stores and e-commerce experiences for brands.",
    icon: "🛒",
    image: "/ecommerce.png",
  },
  {
    num: "06",
    title: "Brand Identity Design",
    desc: "Logos, visual identities and complete brand systems.",
    icon: "🎯",
    image: "/branding-design-service.png",
  },
  {
    num: "07",
    title: "Software Solutions",
    desc: "Custom dashboards, web applications and business tools.",
    icon: "💻",
    image: "/software-solutions.png",
  },
  {
    num: "08",
    title: "Content Creation",
    desc: "Professional social media creatives and digital content.",
    icon: "🎬",
    image: "/content-creation.png",
  },
  {
    num: "09",
    title: "Digital Consulting",
    desc: "Digital strategy and technology guidance for businesses.",
    icon: "💡",
    image: "/work-showcase.png",
  },
];

export function WorkAndServices() {
  return (
    <>
      <section
        id="work"
        className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28 overflow-hidden"
      >
        <div className="absolute top-10 right-0 w-96 h-96 bg-[#5146E8]/20 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#29D9FF]/15 blur-[130px] rounded-full pointer-events-none" />

        <div className="relative">
          <p className="text-xs uppercase tracking-[0.3em] text-[#29D9FF] mb-3">
            What We Create
          </p>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight">
              Digital Solutions.
              <br />
              <span className="bg-gradient-to-r from-[#29D9FF] via-[#8B43FF] to-[#5146E8] bg-clip-text text-transparent">
                Real Possibilities.
              </span>
            </h2>

            <p className="text-slate-300 text-sm sm:text-base max-w-md leading-relaxed">
              Explore capabilities that solve practical business needs—from a credible first website to connected digital systems.
            </p>
          </div>

          {/* Optimized Showcase Image */}
          <div className="relative mb-10 overflow-hidden rounded-3xl border border-[#5146E8]/30 shadow-2xl shadow-[#5146E8]/20">
            <Image
              src="/work-showcase.png"
              alt="Zeyvion Digital creative project showcase"
              width={1600}
              height={900}
              quality={75}
              sizes="(max-width: 768px) 100vw, 1200px"
              className="block w-full h-auto object-cover"
            />
          </div>

          {/* Project Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
            {projects.map((project) => (
              <div
                key={project.number}
                className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${project.gradient} bg-[#0B1128] hover:border-[#29D9FF]/60 hover:-translate-y-2 hover:shadow-2xl ${project.glow} transition-all duration-500`}
              >
                <div className="relative h-56 sm:h-64 overflow-hidden bg-[#080B20]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    quality={75}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
                    className="object-contain object-center group-hover:scale-[1.025] transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#050716] via-[#050716]/15 to-transparent" />

                  <span className="absolute top-4 left-4 text-xs tracking-[0.2em] text-white bg-black/50 backdrop-blur-md border border-white/20 px-3 py-2 rounded-full">
                    CAPABILITY / {project.number}
                  </span>

                  <span className="absolute bottom-4 right-5 text-4xl drop-shadow-lg">
                    {project.icon}
                  </span>
                </div>

                <div className="relative p-7 sm:p-10 pt-5">
                  <div className="absolute -right-16 -top-16 w-52 h-52 rounded-full bg-[#29D9FF]/10 blur-[70px] group-hover:bg-[#5146E8]/20 transition duration-500" />

                  <div className="relative">
                    <p className="text-[10px] sm:text-xs tracking-[0.25em] text-slate-400">
                      {project.category}
                    </p>

                    <h3 className="text-2xl sm:text-3xl font-bold text-white mt-3 group-hover:text-[#B8E9FF] transition">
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

                    <ServiceInquiryLink
                      serviceName={project.title}
                      className="text-sm text-[#29D9FF] hover:text-white transition"
                    >
                      Discuss this capability →
                    </ServiceInquiryLink>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Link href="/portfolio" className="lux-button lux-button-quiet min-h-12 border border-[#29D9FF]/30 px-7">
              Explore the full concept portfolio <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section
        id="services"
        className="relative border-y border-[#5146E8]/20 bg-gradient-to-b from-[#0B1128] via-[#080D20] to-[#0B1128] py-20 sm:py-28 overflow-hidden"
      >
        <div className="absolute left-0 top-1/3 w-96 h-96 bg-[#8B43FF]/20 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute right-0 bottom-0 w-96 h-96 bg-[#5146E8]/20 blur-[140px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-xs uppercase tracking-[0.3em] text-[#29D9FF] mb-3">
            Our Expertise
          </p>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight">
            Everything Digital.
            <br />
            <span className="bg-gradient-to-r from-[#D8FFF1] via-[#29D9FF] to-[#5146E8] bg-clip-text text-transparent">
              One Creative Partner.
            </span>
          </h2>

          <p className="mt-5 text-slate-300 max-w-2xl text-sm sm:text-base leading-relaxed">
            From your first website to advanced digital systems, explore
            solutions designed to move your business forward.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
            {services.map((service) => (
              <ServiceInquiryLink
                key={service.num}
                serviceName={service.title}
                className="group relative overflow-hidden rounded-2xl border border-[#5146E8]/20 bg-gradient-to-br from-[#111B3A] to-[#080B20] hover:border-[#29D9FF]/60 hover:-translate-y-2 hover:shadow-[0_18px_50px_rgba(0,0,0,0.42)] transition-all duration-300"
              >
                <div className="relative h-52 sm:h-56 overflow-hidden bg-[#080B20]">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    quality={75}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain object-center p-3 group-hover:scale-[1.025] transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#050716] via-[#050716]/15 to-transparent" />

                  <span className="absolute top-4 left-4 text-xs font-mono text-white bg-black/50 backdrop-blur-md border border-white/20 px-3 py-2 rounded-full">
                    / {service.num}
                  </span>

                  <span className="absolute bottom-4 right-4 text-3xl drop-shadow-lg">
                    {service.icon}
                  </span>
                </div>

                <div className="relative p-7 pt-2">
                  <h3 className="text-xl font-semibold text-white group-hover:text-[#29D9FF] transition">
                    {service.title}
                  </h3>

                  <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                    {service.desc}
                  </p>

                  <div className="mt-7 text-xs text-[#E7F7FF] group-hover:text-white transition">
                    Discuss this service ↗
                  </div>
                </div>
              </ServiceInquiryLink>
            ))}
          </div>

          <div className="relative mt-14 p-7 sm:p-10 rounded-3xl border border-[#29D9FF]/30 bg-gradient-to-r from-[#5146E8]/30 via-[#8B43FF]/20 to-[#29D9FF]/20 shadow-[0_18px_55px_rgba(0,0,0,0.28)] flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <p className="text-[#29D9FF] text-xs tracking-widest uppercase">
                Have a Project in Mind?
              </p>

              <h3 className="text-2xl sm:text-3xl font-bold text-white mt-3">
                Let's Build Something Great.
              </h3>

              <p className="text-slate-300 text-sm mt-2">
                Tell us your vision. We'll help bring it to life.
              </p>
            </div>

            <ServiceInquiryLink
              serviceName="Custom digital project"
              className="px-7 py-4 rounded-full bg-gradient-to-r from-[#D8FFF1] via-[#29D9FF] to-[#5146E8] text-[#17140f] text-sm font-bold hover:scale-105 hover:shadow-[0_12px_34px_rgba(41,160,255,0.2)] transition"
            >
              Discuss Your Project →
            </ServiceInquiryLink>
          </div>
        </div>
      </section>
    </>
  );
}
