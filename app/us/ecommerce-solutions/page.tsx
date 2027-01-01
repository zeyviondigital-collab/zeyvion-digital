import type { Metadata } from "next";
import { UsFooter } from "../UsFooter";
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
      <UsFooter />
    </>
  );
}
