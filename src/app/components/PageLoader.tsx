"use client";

import { useEffect, useState } from "react";
import { Ripple } from "@/components/loading-ui/ripple";

export default function PageLoader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const finishLoading = () => setIsLoading(false);

    if (document.readyState === "complete") {
      finishLoading();
      return;
    }

    window.addEventListener("load", finishLoading, { once: true });
    return () => window.removeEventListener("load", finishLoading);
  }, []);

  if (!isLoading) return null;

  return (
    <div className="page-loader" role="status" aria-label="Cargando sitio">
      <Ripple className="page-loader__ripple" aria-hidden="true" />
      {/* <span className="sr-only">Cargando sitio…</span> */}
    </div>
  );
}
