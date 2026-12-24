import type { Metadata } from "next";
import AutomationDemo from "./AutomationDemo";

export const metadata: Metadata = {
  title: "Flowstate — AI Automation Concept",
  description: "Explore an interactive workflow builder concept with configurable sample steps and a simulated automation run by Zeyvion Digital.",
  robots: { index: false, follow: true },
  openGraph: {
    title: "Flowstate — AI Automation Concept",
    description: "An interactive business workflow automation concept by Zeyvion Digital.",
    type: "website",
  },
};

export default function Page() {
  return <AutomationDemo />;
}
