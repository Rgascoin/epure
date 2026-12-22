"use client";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { withoutQuery } from "@/lib/audience";

/**
 * Page views and loading speed, counted by Vercel without any cookie.
 * Only the address of the page leaves the browser: what follows « ? » is
 * dropped, since it can hold the words typed in the search field.
 */
export function Audience() {
  return (
    <>
      <Analytics beforeSend={withoutQuery} />
      <SpeedInsights beforeSend={withoutQuery} />
    </>
  );
}
