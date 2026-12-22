"use client";

import { useEffect } from "react";

/** Registers the service worker that keeps recipes readable without a network (public/sw.js). */
export function Offline() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    // Once the page has settled: it must never slow down a first visit.
    const id = window.setTimeout(() => void navigator.serviceWorker.register("/sw.js").catch(() => {}), 3000);
    return () => window.clearTimeout(id);
  }, []);
  return null;
}
