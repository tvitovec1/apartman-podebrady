"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

declare global { interface Window { dataLayer?: Record<string, unknown>[]; gtag?: (...args: unknown[]) => void; } }

export function trackEvent(event: string, parameters: Record<string, unknown> = {}) {
  window.dataLayer?.push({ event, ...parameters });
}

export function Analytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID;
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    const update = () => setAllowed(localStorage.getItem("cookie-choice") === "accepted");
    update(); window.addEventListener("analytics-consent-change", update);
    return () => window.removeEventListener("analytics-consent-change", update);
  }, []);
  useEffect(() => {
    const marks = new Set<number>();
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const progress = height > 0 ? Math.round((window.scrollY / height) * 100) : 100;
      [25, 50, 75, 90].forEach((depth) => {
        if (progress >= depth && !marks.has(depth)) { marks.add(depth); trackEvent("scroll_depth", { percent: depth }); }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!id || !allowed) return null;
  return <><Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive"/><Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${id}',{anonymize_ip:true});`}</Script></>;
}
