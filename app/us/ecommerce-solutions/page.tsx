import type { Metadata } from "next";
import Link from "next/link";
import { UsSolutions } from "../UsSolutions";

const title = "Website Repair & E-Commerce Solutions";
const description = "WordPress and WooCommerce repair from $149, store redesigns from $699, and complete e-commerce stores from $1,499. Request a free initial review.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/us/ecommerce-solutions" },
  openGraph: { type: "website", siteName: "Zeyvion Digital", locale: "en_US", title: `${title} | Zeyvion Digital`, description, url: "https://www.zeyviondigital.com/us/ecommerce-solutions", images: ["/opengraph-image.jpg"] },
  twitter: { card: "summary_large_image", title: `${title} | Zeyvion Digital`, description, images: ["/opengraph-image.jpg"] },
};

export default function Page() {
  return (
    <>
      <UsSolutions />
      <footer className="border-t border-white/10 bg-[#050716] px-5 pb-28 pt-8 text-sm text-slate-300 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <p>© {new Date().getFullYear()} Zeyvion Digital LLC. All rights reserved.</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6">
            {[["/privacy-policy", "Privacy Policy"], ["/terms-of-service", "Terms of Service"], ["/refund-policy", "Refund Policy"]].map(([href, label]) => <Link key={href} href={href} className="py-2.5 hover:text-[#29D9FF]">{label}</Link>)}
          </nav>
        </div>
      </footer>
    </>
  );
}
