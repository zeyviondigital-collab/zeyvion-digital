import type { Metadata } from "next";
import DashboardDemo from "./DashboardDemo";

export const metadata: Metadata = {
  title: "Northstar — SaaS Dashboard Concept",
  description: "Explore an interactive sample analytics workspace with responsive dashboard views, reporting controls and illustrative business metrics by Zeyvion Digital.",
  robots: { index: false, follow: true },
  openGraph: {
    title: "Northstar — SaaS Dashboard Concept",
    description: "An interactive SaaS analytics dashboard concept by Zeyvion Digital.",
    type: "website",
  },
};

export default function Page() {
  return <DashboardDemo />;
}
