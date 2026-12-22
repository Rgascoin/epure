"use client";

import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useEffect } from "react";
import clsx from "clsx";
import { formatClock, isPaused, isRunning } from "@/lib/timers";
import { TIMER_PATH } from "@/lib/tools";
import { fr } from "@/lib/format";
import { Close, Pause, Play, Timer as TimerIcon } from "../icons";
import { hydrateTimers, useTimers } from "./store";

function formatMinutes(minutes: number) {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest ? `${h} h ${String(rest).padStart(2, "0")}` : `${h} h`;
}

/* -------------------------------------------------------------------------- */
/*  Step button                                                                */
/* -------------------------------------------------------------------------- */

/** Start / pause / live countdown, shown on each recipe step that involves waiting. */
export function TimerButton({
  id,
  label,
  minutes,
  tone = "light",
  size = "md",
  className,
}: {
  id: string;
  label: string;
  minutes: number;
  tone?: "light" | "dark";
  size?: "md" | "lg";
  className?: string;
}) {
  const { get, start, toggle, remaining } = useTimers();
  const pathname = usePathname();
  const t = get(id);
  const left = t ? remaining(t) : minutes * 60_000;
  const running = !!t && isRunning(t);
  const paused = !!t && isPaused(t);
  const progress = t ? 1 - left / t.totalMs : 0;

  return (
    <button
      type="button"
      onClick={() => (t && !t.done ? toggle(id) : start(id, label, minutes * 60_000, pathname))}
      className={clsx(
        "relative inline-flex items-center gap-2.5 overflow-hidden rounded-[10px] border-[1.5px] font-medium tabular transition-[transform,background-color,border-color] duration-300 active:scale-[0.97]",
        size === "lg" ? "h-14 px-6 text-[1.125rem]" : "h-10 px-3.5 text-[0.9375rem]",
        tone === "dark"
          ? clsx("text-[#F2EDE4]", t ? "border-[#F2EDE4]/60 bg-white/5" : "border-dashed border-[#F2EDE4]/40")
          : t?.done
            ? "border-accent bg-accent text-on-accent"
            : clsx("bg-tint text-ink", t ? "border-ink/50" : "border-dashed border-ink/40 hover:border-solid"),
        className,
      )}
    >
      {t && !t.done && (
        <span
          aria-hidden
          className={clsx(
            "absolute inset-y-0 left-0 transition-[width] duration-300 ease-linear",
            tone === "dark" ? "bg-accent/35" : "bg-[color-mix(in_srgb,var(--accent)_20%,transparent)]",
          )}
          style={{ width: `${progress * 100}%` }}
        />
      )}
      <span className="relative flex items-center gap-2">
        {running ? <Pause size={15} /> : paused ? <Play size={14} /> : <TimerIcon size={17} />}
        <span>{t ? (t.done ? "C’est prêt !" : formatClock(left)) : formatMinutes(minutes)}</span>
        {!t && <span className="font-normal">· lancer</span>}
        {paused && <span className="font-normal">· en pause</span>}
        <span className="sr-only">
          {t && !t.done
            ? ` : ${running ? "mettre en pause" : "reprendre"} le minuteur « ${label} »`
            : ` : minuteur « ${label} »`}
        </span>
      </span>
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/*  Tray of running timers                                                     */
/* -------------------------------------------------------------------------- */

/**
 * Timers lodged in a bar at the bottom of a phone (recipe page, cooking mode):
 * one slim line each, so that they never hide the text above. `except`: the
 * timer that already has its own button in the bar.
 */
export function TimerSlots({ except, className }: { except?: string; className?: string }) {
  const { timers, remaining, toggle, remove, muted, sound } = useTimers();
  const list = timers.filter((t) => t.id !== except);
  if (!list.length && !muted) return null;
  return (
    <div className={clsx("no-scrollbar flex snap-x gap-2 overflow-x-auto", className)}>
      {muted && (
        <button
          type="button"
          onClick={sound}
          className="h-11 shrink-0 snap-start rounded-[11px] border-[1.5px] border-accent px-3 text-[0.875rem] font-semibold"
        >
          Réactiver la sonnerie
        </button>
      )}
      {list.map((t) => (
        <div
          key={t.id}
          className={clsx(
            "flex h-11 min-w-0 flex-1 snap-start items-center gap-1 rounded-[11px] pl-3",
            t.done ? "bg-accent text-on-accent" : "bg-white/10 text-[#F2EDE4]",
            list.length > 1 && "min-w-[13.5rem]",
          )}
        >
          <p className="min-w-0 flex-1">
            <span className="block text-[0.9375rem] leading-none font-semibold tabular">
              {t.done ? "C’est prêt !" : formatClock(remaining(t))}
            </span>
            <span className="mt-1 block truncate text-[0.75rem] leading-none opacity-80">{t.label}</span>
          </p>
          {!t.done && (
            <button
              type="button"
              onClick={() => toggle(t.id)}
              className="grid size-10 shrink-0 place-items-center"
              aria-label={isPaused(t) ? `Reprendre ${t.label}` : `Mettre en pause ${t.label}`}
            >
              {isPaused(t) ? <Play size={14} /> : <Pause size={14} />}
            </button>
          )}
          <button
            type="button"
            onClick={() => remove(t.id)}
            className="grid size-10 shrink-0 place-items-center"
            aria-label={t.done ? `Arrêter l’alarme ${t.label}` : `Supprimer le minuteur ${t.label}`}
          >
            <Close size={15} />
          </button>
        </div>
      ))}
    </div>
  );
}

/** Said aloud: a timer starting or ending, never the countdown itself. */
export function TimerSaid() {
  const { said } = useTimers();
  return (
    <p className="sr-only" role="status">
      {said}
    </p>
  );
}

/**
 * Fixed at the bottom of every page (mounted once, in the root layout), so a
 * timer follows you around the site. Hidden on the timer tool, which shows the
 * same timers in full, and on a recipe read on a phone: its bar holds them.
 */
export function TimerTray() {
  const { timers, remaining, toggle, remove, muted, sound } = useTimers();
  const pathname = usePathname();

  useEffect(() => {
    hydrateTimers();
  }, []);

  // Blink the tab title when a timer is done (handy when the tab is in the background).
  const finished = timers.find((t) => t.done)?.label ?? null;
  useEffect(() => {
    if (finished === null) return;
    const alarm = `⏰ ${finished} : c’est prêt`;
    let base = document.title;
    const id = window.setInterval(() => {
      // The page may have changed meanwhile: its title is the one to give back.
      if (document.title !== alarm) base = document.title;
      document.title = document.title === alarm ? base : alarm;
    }, 1000);
    return () => {
      window.clearInterval(id);
      if (document.title === alarm) document.title = base;
    };
  }, [finished]);

  if (pathname === TIMER_PATH) return null;

  return (
    <>
      <TimerSaid />
      <div
        data-print="hide"
        className={clsx(
          "pointer-events-none fixed inset-x-0 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-[60] flex flex-col items-center gap-2 px-4 lg:bottom-6",
          pathname.startsWith("/recettes/") && "max-lg:hidden",
        )}
      >
        {muted && <SoundNotice onClick={sound} className="pointer-events-auto" />}
        <AnimatePresence initial={false}>
          {timers.map((t) => {
            const left = remaining(t);
            const p = t.totalMs ? 1 - left / t.totalMs : 1;
            const elsewhere = t.href && t.href !== pathname;
            return (
              <m.div
                key={t.id}
                layout
                initial={{ opacity: 0, y: 20, rotate: -2 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className={clsx(
                  "pointer-events-auto flex items-center gap-3 rounded-[12px] py-1.5 pr-1.5 pl-2",
                  t.done
                    ? "bg-accent text-on-accent shadow-[3px_3px_0_#1B1712]"
                    : "bg-[#1B1712] text-[#F2EDE4] shadow-[3px_3px_0_var(--accent)]",
                  t.done && "animate-[ticket-shake_0.9s_ease-in-out_infinite]",
                )}
              >
                <svg viewBox="0 0 36 36" className="size-9 shrink-0 -rotate-90" aria-hidden>
                  <circle
                    cx="18"
                    cy="18"
                    r="15"
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity="0.2"
                    strokeWidth="3"
                  />
                  <circle
                    cx="18"
                    cy="18"
                    r="15"
                    fill="none"
                    stroke={t.done ? "currentColor" : "var(--accent)"}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 15}
                    strokeDashoffset={2 * Math.PI * 15 * (1 - p)}
                    style={{ transition: "stroke-dashoffset 1s linear" }}
                  />
                </svg>
                <div className="min-w-0 flex-1 pr-1">
                  <p className="text-[1.0625rem] leading-none font-semibold tabular">
                    {t.done ? "C’est prêt !" : formatClock(left)}
                    {isPaused(t) && <span className="ml-2 text-[0.75rem] font-normal">en pause</span>}
                  </p>
                  {elsewhere ? (
                    <Link
                      href={t.href as Route}
                      className="mt-1 block max-w-[13rem] truncate text-[0.75rem] underline decoration-current/40 underline-offset-2 opacity-85 hover:opacity-100"
                    >
                      {t.label}
                      <span className="sr-only">
                        {" "}
                        : {t.href === TIMER_PATH ? "ouvrir le minuteur" : "retourner à la recette"}
                      </span>
                    </Link>
                  ) : (
                    <p className="mt-1 max-w-[13rem] truncate text-[0.75rem] opacity-75">{t.label}</p>
                  )}
                </div>
                {!t.done && (
                  <button
                    type="button"
                    onClick={() => toggle(t.id)}
                    className="grid size-9 place-items-center rounded-[9px] bg-white/10 transition-colors hover:bg-white/20"
                    aria-label={isPaused(t) ? `Reprendre ${t.label}` : `Mettre en pause ${t.label}`}
                  >
                    {isPaused(t) ? <Play size={14} /> : <Pause size={14} />}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => remove(t.id)}
                  className="grid size-9 place-items-center rounded-[9px] bg-white/10 transition-colors hover:bg-white/20"
                  aria-label={t.done ? `Arrêter l’alarme ${t.label}` : `Supprimer le minuteur ${t.label}`}
                >
                  <Close size={15} />
                </button>
              </m.div>
            );
          })}
        </AnimatePresence>
      </div>
    </>
  );
}

/**
 * After a reload, the browser keeps the page silent until it is touched: a
 * running timer would end without a sound. Any click switches it back on;
 * this button says so.
 */
export function SoundNotice({ onClick, className }: { onClick: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={clsx(
        "inline-flex min-h-10 items-center gap-2 rounded-[12px] border-[1.5px] border-accent bg-bg px-3.5 py-2 text-left text-[0.875rem] font-semibold text-fg shadow-[3px_3px_0_var(--accent)]",
        className,
      )}
    >
      <TimerIcon size={16} />
      <span>{fr("Sonnerie coupée : touchez ici pour la réactiver")}</span>
    </button>
  );
}
