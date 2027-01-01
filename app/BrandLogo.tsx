import Link from "next/link";

export function BrandLogo({ onClick, href = "/" }: { onClick?: () => void; href?: string }) {
  return (
    <Link href={href} onClick={onClick} className="group flex min-w-0 items-center gap-3" aria-label="ZEYVION. Digital studio · LLC, home">
      <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-[15px] border border-[#29D9FF]/35 bg-[linear-gradient(145deg,rgba(41,217,255,.13),rgba(91,74,255,.16)_58%,rgba(255,255,255,.035))] shadow-[inset_0_1px_0_rgba(255,255,255,.22),0_8px_30px_rgba(30,102,255,.18)] transition duration-500 group-hover:-translate-y-0.5 group-hover:border-[#E7F7FF]/75 group-hover:shadow-[0_0_28px_rgba(41,217,255,.22)]" aria-hidden="true">
        <svg viewBox="0 0 48 48" className="h-8 w-8 overflow-visible" fill="none">
          <defs>
            <linearGradient id="zeyvion-mark" x1="8" y1="7" x2="39" y2="41" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F3FBFF" />
              <stop offset=".48" stopColor="#29D9FF" />
              <stop offset="1" stopColor="#9B78FF" />
            </linearGradient>
          </defs>
          <path d="M11 13.5H36L12 34.5H37" stroke="url(#zeyvion-mark)" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 8.5H40V39.5H8V8.5Z" stroke="url(#zeyvion-mark)" strokeOpacity=".24" strokeWidth="1" />
          <circle cx="38.5" cy="9.5" r="2.1" fill="#E7F7FF" />
        </svg>
        <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[#29D9FF] shadow-[0_0_10px_#29D9FF]" />
      </span>
      <span className="min-w-0">
        <span className="block whitespace-nowrap text-[18px] font-semibold tracking-[-0.045em] text-white sm:text-[21px]">ZEYVION<span className="text-[#29D9FF]">.</span></span>
        <span className="mt-0.5 block whitespace-nowrap text-[9px] font-semibold uppercase tracking-[.2em] text-white/60 sm:tracking-[.28em]">Digital studio · LLC</span>
      </span>
    </Link>
  );
}
