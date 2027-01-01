import Link from "next/link";
import { PrivacyChoices } from "./MetaPixel";

const LEGAL = [["/privacy-policy", "Privacy Policy"], ["/terms-of-service", "Terms of Service"], ["/refund-policy", "Refund Policy"]];

export function UsFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#050716] px-5 pb-28 pt-8 text-sm text-slate-300 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-3">
        <p>© {new Date().getFullYear()} Zeyvion Digital LLC. All rights reserved.</p>
        <nav aria-label="Legal" className="flex flex-wrap gap-x-6">
          {LEGAL.map(([href, label]) => <Link key={href} href={href} className="py-2.5 hover:text-[#29D9FF]">{label}</Link>)}
          <PrivacyChoices />
        </nav>
      </div>
    </footer>
  );
}
