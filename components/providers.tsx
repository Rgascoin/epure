"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { Offline } from "./offline";
import { TimerTray } from "./timers/timers";

const loadFeatures = () => import("./motion-features").then((mod) => mod.default);

/**
 * - LazyMotion + `m` components: animation features are code-split and
 *   fetched after hydration, so they never delay first paint.
 * - Every animation honours the OS "reduce motion" setting.
 * - The tray of running timers is mounted once here: a timer started in a
 *   recipe or in the timer tool follows the reader from page to page.
 */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">
        {children}
        <TimerTray />
        <Offline />
      </MotionConfig>
    </LazyMotion>
  );
}
