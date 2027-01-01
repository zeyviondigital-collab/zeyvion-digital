import type { ReactNode } from "react";
import { MetaPixel } from "./MetaPixel";

export default function UsLayout({ children }: { children: ReactNode }) {
  return <div lang="en-US">{children}<MetaPixel /></div>;
}
