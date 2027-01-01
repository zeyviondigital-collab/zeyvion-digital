"use client";

import { useEffect, useState } from "react";

/** True when this browsing session started on a /us page. Set before paint by OFFER_SCRIPT. */
export function useUsVisit() {
  const [us, setUs] = useState(false);
  useEffect(() => setUs(document.documentElement.dataset.market === "us"), []);
  return us;
}
