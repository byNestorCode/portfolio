"use client";

import { useEffect, useState } from "react";
import { Ripple } from "@/components/loading-ui/ripple";

export default function PageLoader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    const finishLoading = () => {
      // Keep the loader visible long enough to see at least one ripple cycle.
      hideTimer = setTimeout(() => setIsLoading(false), 1800);
    };

    if (document.readyState === "complete") {
      finishLoading();
      return;
    }

    window.addEventListener("load", finishLoading, { once: true });
    return () => {
      window.removeEventListener("load", finishLoading);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, []);

  if (!isLoading) return null;

  return (
    <div className="page-loader" role="status" aria-label="Cargando sitio">
      <Ripple className="page-loader__ripple text-[#0ea5e9]" aria-hidden="true" />
      {/* <span className="sr-only">Cargando sitio…</span> */}
    </div>
  );
}
