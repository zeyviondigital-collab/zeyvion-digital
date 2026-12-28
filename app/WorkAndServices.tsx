
import Image from "next/image";
import Link from "next/link";
import { ServiceInquiryLink } from "./ServiceInquiryLink";

const walks = [
  {
    href: "/atelier-walk-in",
    image: "/atelier-walk-in/poster.jpg",
    kind: "E-commerce",
    title: "Walk into the store",
    text: "A 3D boutique. Step inside, change the finish of a sofa and add it to your bag.",
  },
  {
    href: "/estate-walk-in",
    image: "/estate-walk-in/poster.jpg",
    kind: "Real estate",
    title: "Walk through the villa",
    text: "From the pool to the sea terrace, by day or by evening, without leaving your phone.",
  },
];

const services = [
  {
    num: "01",
    title: "Custom Web Development",
    desc: "Business websites, landing pages and modern web applications.",
    image: "/custom-web-development.png",
  },
  {
    num: "02",
    title: "AI Automation",
    desc: "AI-powered workflows, chatbots and productivity solutions.",
    image: "/ai-automation-service.png",
  },
  {
    num: "03",
    title: "Digital Marketing",
    desc: "SEO, content strategy and performance-focused campaigns.",
    image: "/digital-marketing.png",
  },
  {
    num: "04",
    title: "UI/UX Design",
    desc: "Beautiful interfaces and user-friendly digital experiences.",
    image: "/ui-ux-design.png",
  },
  {
    num: "05",
    title: "E-Commerce Development",
    desc: "Online stores and e-commerce experiences for brands.",
    image: "/ecommerce.png",
  },
  {
    num: "06",
    title: "Brand Identity Design",
    desc: "Logos, visual identities and complete brand systems.",
    image: "/branding-design-service.png",
  },
  {
    num: "07",
    title: "Software Solutions",
    desc: "Custom dashboards, web applications and business tools.",
    image: "/software-solutions.png",
  },
  {
    num: "08",
    title: "Content Creation",
    desc: "Professional social media creatives and digital content.",
    image: "/content-creation.png",
  },
  {
    num: "09",
    title: "Digital Consulting",
    desc: "Digital strategy and technology guidance for businesses.",
    image: "/digital-consulting.jpg",
  },
];

export function WorkAndServices() {
  return (
    <>
      <section
        id="work"
        className="relative px-5 py-20 sm:px-8 sm:py-28 lg:px-12 overflow-hidden"
      >
        <div className="absolute top-10 right-0 w-96 h-96 bg-[#5146E8]/20 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#29D9FF]/15 blur-[130px] rounded-full pointer-events-none" />

        <div className="relative mx-auto max-w-7xl">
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

          {/* Showcase banner: the words are real text, the picture is only decoration */}
          <div className="relative mb-10 overflow-hidden rounded-3xl border border-[#5146E8]/30 bg-[#04051a] shadow-2xl shadow-[#5146E8]/20 lg:aspect-video">
            <div className="relative aspect-[1.15] w-full overflow-hidden lg:absolute lg:inset-0 lg:aspect-auto">
              <Image
                src="/work-showcase-visual.jpg"
                alt="Website, AI automation, e-commerce and branding concepts by Zeyvion Digital"
                fill
                quality={75}
                sizes="(max-width: 1023px) 180vw, 1280px"
                className="object-cover object-right"
              />
            </div>
            <div className="relative p-7 sm:p-10 lg:flex lg:h-full lg:w-[41%] lg:flex-col lg:justify-center lg:py-0 lg:pl-14 lg:pr-0">
              <h3 className="text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl xl:text-5xl">
                Turning Ideas Into Powerful{" "}
                <span className="block bg-gradient-to-r from-[#B06BFF] to-[#29D9FF] bg-clip-text pb-[0.15em] text-transparent">
                  Digital Experiences.
                </span>
              </h3>
              <p className="mt-4 max-w-md text-sm leading-7 text-slate-300 sm:text-base">
                From stunning websites to intelligent systems, we craft solutions that help businesses grow, innovate and lead in the digital world.
              </p>
              <Link href="/portfolio" className="mt-7 inline-flex min-h-12 items-center self-start rounded-full bg-gradient-to-r from-[#D8FFF1] to-[#29D9FF] px-7 text-sm font-bold text-[#06101c] transition hover:scale-105">
                Explore our concepts →
              </Link>
            </div>
          </div>

          {/* The two 3D walk-ins */}
          <div className="grid gap-5 sm:gap-7 md:grid-cols-2">
            {walks.map((walk) => (
              <a key={walk.href} href={walk.href} className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0B1128] transition duration-500 hover:border-[#29D9FF]/60">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={walk.image} alt="" fill quality={75} sizes="(max-width: 767px) 100vw, 640px" className="object-cover transition-transform duration-1000 group-hover:scale-[1.04]" />
                </div>
                <div className="flex flex-1 flex-col items-start p-6 sm:p-8">
                  <p className="text-sm font-semibold text-[#9DEBFF]">{walk.kind} · 3D concept</p>
                  <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">{walk.title}</h3>
                  <p className="mb-6 mt-2 max-w-md text-sm leading-6 text-slate-300 sm:text-base">{walk.text}</p>
                  <span className="mt-auto inline-flex min-h-11 items-center rounded-full bg-gradient-to-r from-[#D8FFF1] to-[#29D9FF] px-6 text-sm font-bold text-[#06101c]">Walk in →</span>
                </div>
              </a>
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
        className="relative border-y border-[#5146E8]/20 bg-gradient-to-b from-[#0B1128] via-[#080D20] to-[#0B1128] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 overflow-hidden"
      >
        <div className="absolute left-0 top-1/3 w-96 h-96 bg-[#8B43FF]/20 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute right-0 bottom-0 w-96 h-96 bg-[#5146E8]/20 blur-[140px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto">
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
                <div className="relative aspect-video overflow-hidden bg-[#080B20]">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    quality={75}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center group-hover:scale-[1.025] transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#050716]/60 to-transparent to-30%" />
                </div>

                <div className="relative p-7 pt-6">
                  <h3 className="flex items-start justify-between gap-4 text-xl font-semibold text-white group-hover:text-[#29D9FF] transition">
                    {service.title}
                    <span className="pt-1 text-xs font-bold tracking-[0.2em] text-[#29D9FF]">{service.num}</span>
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
              className="px-7 py-4 rounded-full bg-gradient-to-r from-[#D8FFF1] to-[#29D9FF] text-[#06101c] text-sm font-bold hover:scale-105 hover:shadow-[0_12px_34px_rgba(41,160,255,0.2)] transition"
            >
              Discuss Your Project →
            </ServiceInquiryLink>
          </div>
        </div>
      </section>
    </>
  );
}
