import type { Metadata } from "next";
import EcommerceDemo from "./EcommerceDemo";

export const metadata: Metadata = {
  title: "Commerce Atelier — E-commerce Concept",
  description: "Explore a premium e-commerce storefront concept by Zeyvion Digital.",
};

export default function Page() {
  return <EcommerceDemo />;
}
