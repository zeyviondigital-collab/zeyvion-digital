import type { Metadata } from "next";
import DashboardDemo from "./DashboardDemo";

export const metadata: Metadata = {
  title: "Northstar — SaaS Dashboard Concept",
  description: "Explore a sample analytics dashboard concept by Zeyvion Digital.",
};

export default function Page() {
  return <DashboardDemo />;
}
