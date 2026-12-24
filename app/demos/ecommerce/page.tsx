import type { Metadata } from "next";
import EcommerceDemo from "./EcommerceDemo";

export const metadata: Metadata = {
  title: "Commerce Atelier — Premium E-commerce Concept",
  description: "Explore a premium, interactive lifestyle storefront concept with product discovery, shopping bag interactions and responsive editorial design by Zeyvion Digital.",
  robots: { index: false, follow: true },
  openGraph: {
    title: "Commerce Atelier — E-commerce Concept",
    description: "A premium editorial storefront concept by Zeyvion Digital.",
    type: "website",
  },
};

export default function Page() {
  return <EcommerceDemo />;
}
