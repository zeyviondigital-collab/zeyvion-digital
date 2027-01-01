"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useUsVisit } from "./market";
import { similarBuildHref } from "./portfolio/concepts";

/** "Request Similar Build". US visitors go back to the US form instead of the main homepage. */
export function SimilarBuildLink({ slug, className, label, children }: { slug: string; label?: string; className?: string; children: ReactNode }) {
  const us = useUsVisit();
  return <Link href={us ? `/us?concept=${slug}#contact` : similarBuildHref(slug)} className={className} aria-label={label}>{children}</Link>;
}
