import type { Metadata } from "next";
import AutomationDemo from "./AutomationDemo";

export const metadata: Metadata = {
  title: "Flowstate — AI Automation Concept",
  description: "Explore an interactive sample business automation workflow by Zeyvion Digital.",
};

export default function Page() {
  return <AutomationDemo />;
}
