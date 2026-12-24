import type { Metadata } from "next";
import BrandIdentityDemo from "./BrandIdentityDemo";

export const metadata: Metadata = {
  title: "Brand Identity Lab | Zeyvion Digital",
  description: "Explore an interactive brand identity studio with editable brand details, colour palettes, typography direction and downloadable concept assets.",
  robots: { index: false, follow: true },
  openGraph: {
    title: "Brand Identity Lab — Interactive Concept",
    description: "An interactive brand identity and visual system concept by Zeyvion Digital.",
    type: "website",
  },
};

export default function BrandIdentityPage() {
  return <BrandIdentityDemo />;
}
