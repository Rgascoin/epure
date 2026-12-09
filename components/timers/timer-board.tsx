"use client";

import Link from "next/link";
import type { Route } from "next";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useState, type FormEvent } from "react";
import clsx from "clsx";
import { durationLabel, formatClock, isPaused, isRunning, toMs, type Timer } from "@/lib/timers";
import type { TimerPreset } from "@/lib/timer-presets";
import { TIMER_PATH } from "@/lib/tools";
import { Close, Pause, Play, Plus, Reset, Timer as TimerIcon } from "../icons";
import { useTimers } from "./store";
import { SoundNotice } from "./timers";

const digits = (value: string, max: number) => {
  const clean = value.replace(/\D/g, "").slice(0, 4);
  return clean === "" ? "" : String(Math.min(max, Number(clean)));
};

const quickLabel = (minutes: number) => (minutes % 60 === 0 ? `${minutes / 60} h` : `${minutes} min`);

/**
 * The standalone kitchen timer. One tap on a duration starts a timer; several
 * can run at once, each with its name. The timers are the same ones as in the
 * recipes (see ./store): they follow the reader around the site.
 */
export function TimerBoard({
  quick,
  eggs,
  fromRecipes,
}: {
  quick: number[];
  eggs: TimerPreset[];
  fromRecipes: TimerPreset[];
}) {
  const { timers, remaining, add, toggle, remove, extend, restart, muted, said, sound } = useTimers();
  const [minutes, setMinutes] = useState("5");
  const [seconds, setSeconds] = useState("");
  const [name, setName] = useState("");
  const [fresh, setFresh] = useState<string | null>(null);

  const custom = toMs(Number(minutes || 0), Number(seconds || 0));
  const anyRunning = timers.some(isRunning);

  /** Starts a timer. The name typed in the field wins over the default label, once. */
  const launch = (label: string, ms: number) => {
    setFresh(add(name.trim() || label, ms));
    setName("");
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (custom) launch(durationLabel(custom), custom);
  };

  // A new timer is brought into view (on a phone, the list is under the form).
  useEffect(() => {
    if (!fresh) return;
    document.getElementById(`minuteur-${fresh}`)?.scrollIntoView({
      block: "nearest",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }, [fresh]);

  // The screen stays on while something is being timed on this page.
  useEffect(() => {
    if (!anyRunning || !("wakeLock" in navigator)) return;
    let sentinel: WakeLockSentinel | null = null;
    let released = false;
    const request = async () => {
      try {
        const lock = await navigator.wakeLock.request("screen");
        if (released) void lock.release();
        else sentinel = lock;
      } catch {
        /* denied (low battery, etc.): not critical */
      }
    };
    const onVisible = () => document.visibilityState === "visible" && void request();
    void request();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      released = true;
      document.removeEventListener("visibilitychange", onVisible);
      void sentinel?.release();
    };
  }, [anyRunning]);

  const field =
    "h-12 w-full rounded-[12px] border-[1.5px] border-line-strong bg-transparent px-3 text-[1rem] text-fg placeholder:text-fg-3 transition-colors hover:border-fg focus:border-fg";
  const chip =
    "h-12 rounded-[12px] border-[1.5px] border-line-strong px-1 text-[0.9375rem] font-semibold whitespace-nowrap tabular transition-[transform,background-color,border-color] hover:border-fg hover:bg-fill active:scale-[0.96]";

  return (
    <section
      aria-label="Minuteur"
      className="container-page grid gap-x-16 gap-y-10 lg:grid-cols-12 lg:items-start"
      data-print="hide"
    >
      {/* ------------------------------------------------------------------ */}
      {/* Starting a timer                                                    */}
      {/* ------------------------------------------------------------------ */}
      <div className="lg:col-span-5">
        <div className="rounded-[var(--radius-card)] bg-elevated p-5 shadow-[var(--shadow-card)] ring-1 ring-line sm:p-7">
          <label className="block">
            <span className="text-eyebrow text-fg-3">Un nom, si vous en lancez plusieurs</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value.slice(0, 40))}
              placeholder="riz, four, pâte qui repose…"
              autoComplete="off"
              enterKeyHint="done"
              className={clsx(field, "mt-2")}
            />
          </label>

          <fieldset className="mt-7">
            <legend className="text-eyebrow text-fg-3">Une durée ronde</legend>
            <div className="mt-2 grid grid-cols-4 gap-2 xs:grid-cols-5">
              {quick.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => launch(quickLabel(q), q * 60_000)}
                  aria-label={`Lancer un minuteur de ${quickLabel(q)}`}
                  className={chip}
                >
                  {quickLabel(q)}
                </button>
              ))}
            </div>
          </fieldset>

          <form onSubmit={onSubmit} className="mt-7">
            <fieldset>
              <legend className="text-eyebrow text-fg-3">Ou sur mesure</legend>
              <div className="mt-2 flex items-end gap-2">
                <label className="min-w-0 flex-1">
                  <span className="sr-only">Minutes</span>
                  <span className="relative block">
                    <input
                      inputMode="numeric"
                      pattern="[0-9]*"
                      value={minutes}
                      onChange={(e) => setMinutes(digits(e.target.value, 1439))}
                      onFocus={(e) => e.target.select()}
                      placeholder="0"
                      autoComplete="off"
                      className={clsx(field, "h-14 pr-14 text-right font-mono text-[1.5rem] font-medium")}
                    />
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-y-0 right-3 grid place-items-center font-mono text-[0.8125rem] text-fg-3"
                    >
                      min
                    </span>
                  </span>
                </label>
                <label className="min-w-0 flex-1">
                  <span className="sr-only">Secondes</span>
                  <span className="relative block">
                    <input
                      inputMode="numeric"
                      pattern="[0-9]*"
                      value={seconds}
                      onChange={(e) => setSeconds(digits(e.target.value, 59))}
                      onFocus={(e) => e.target.select()}
                      placeholder="0"
                      autoComplete="off"
                      className={clsx(field, "h-14 pr-9 text-right font-mono text-[1.5rem] font-medium")}
                    />
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-y-0 right-3 grid place-items-center font-mono text-[0.8125rem] text-fg-3"
                    >
                      s
                    </span>
                  </span>
                </label>
                <button type="submit" disabled={!custom} className="btn btn-primary h-14 shrink-0 disabled:opacity-40">
                  <Play size={15} /> Lancer
                </button>
              </div>
            </fieldset>
          </form>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* The running timers                                                  */}
      {/* ------------------------------------------------------------------ */}
      {/* On a phone they come right after the form; on a desktop they stay in view on the right. */}
      <div className="lg:sticky lg:top-[calc(var(--header-h)+1.25rem)] lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-headline">En cours</h2>
          <p className="font-mono text-[0.8125rem] text-fg-3">
            {timers.length === 0 ? "aucun minuteur" : `${timers.length} minuteur${timers.length > 1 ? "s" : ""}`}
          </p>
        </div>
        {/* Said aloud: a timer starting or ending, never the countdown itself. */}
        <p className="sr-only" aria-live="assertive">
          {said}
        </p>
        {muted && <SoundNotice onClick={sound} className="mt-4 w-full" />}

        {timers.length === 0 ? (
          <div className="mt-4 grid place-items-center rounded-[var(--radius-card)] border-2 border-dashed border-line-strong px-6 py-14 text-center">
            <p className="font-mono text-[clamp(3.5rem,12vw,6rem)] leading-none font-medium text-fg-3/50 tabular">
              0:00
            </p>
            <p className="mt-5 -rotate-1 hand text-[1.6rem] text-ink">touchez une durée, il part tout seul</p>
          </div>
        ) : (
          <ul className="mt-4 grid gap-4">
            <AnimatePresence initial={false}>
              {timers.map((t) => (
                <TimerCard
                  key={t.id}
                  timer={t}
                  left={remaining(t)}
                  onToggle={() => toggle(t.id)}
                  onExtend={() => extend(t.id, 60_000)}
                  onRestart={() => restart(t.id)}
                  onRemove={() => remove(t.id)}
                />
              ))}
            </AnimatePresence>
          </ul>
        )}
        {timers.length > 0 && (
          <p className="mt-4 font-mono text-[0.8125rem] text-fg-3">
            L’écran reste allumé tant qu’un minuteur tourne. Vous pouvez lire une recette : ils vous suivent en bas de
            page.
          </p>
        )}
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Cooking times ready to start                                        */}
      {/* ------------------------------------------------------------------ */}
      <div className="space-y-8 lg:col-span-5">
        <PresetList title="Les œufs, départ eau bouillante" presets={eggs} onStart={launch} />
        <PresetList title="Des cuissons du carnet" presets={fromRecipes} onStart={launch} />
      </div>
    </section>
  );
}

function PresetList({
  title,
  presets,
  onStart,
}: {
  title: string;
  presets: TimerPreset[];
  onStart: (label: string, ms: number) => void;
}) {
  if (!presets.length) return null;
  return (
    <div>
      <h2 className="text-eyebrow text-fg-3">{title}</h2>
      <ul className="mt-2 border-t border-fg">
        {presets.map((p) => (
          <li key={p.label} className="flex items-center justify-between gap-4 border-b border-line py-2.5">
            <span className="min-w-0">
              <span className="block font-semibold">{p.label}</span>
              {p.recipe && (
                <Link
                  href={p.recipe.href as Route}
                  className="text-[0.875rem] text-fg-3 underline decoration-line-strong underline-offset-2 transition-colors hover:text-fg"
                >
                  la recette : {p.recipe.title}
                </Link>
              )}
            </span>
            <button
              type="button"
              onClick={() => onStart(p.label, p.minutes * 60_000)}
              aria-label={`Lancer le minuteur « ${p.label} », ${quickLabel(p.minutes)}`}
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-[10px] border-[1.5px] border-dashed border-ink/40 bg-tint px-3.5 text-[0.9375rem] font-medium text-ink tabular transition-[transform,border-color] hover:border-solid active:scale-[0.97]"
            >
              <TimerIcon size={17} /> {quickLabel(p.minutes)}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TimerCard({
  timer: t,
  left,
  onToggle,
  onExtend,
  onRestart,
  onRemove,
}: {
  timer: Timer;
  left: number;
  onToggle: () => void;
  onExtend: () => void;
  onRestart: () => void;
  onRemove: () => void;
}) {
  const progress = t.done ? 1 : 1 - left / t.totalMs;
  const paused = isPaused(t);
  const r = 44;
  const action = clsx(
    "inline-flex h-11 items-center gap-2 rounded-[11px] border-[1.5px] px-3 text-[0.9375rem] font-semibold transition-[transform,background-color,border-color] active:scale-[0.97] sm:px-3.5",
    t.done ? "border-white/45 hover:bg-white/15" : "border-line-strong hover:border-fg",
  );

  return (
    <m.li
      id={`minuteur-${t.id}`}
      layout
      initial={{ opacity: 0, y: 16, rotate: -1 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ type: "spring", stiffness: 420, damping: 34 }}
      className={clsx(
        "scroll-mt-[calc(var(--header-h)+1rem)] rounded-[var(--radius-card)] p-4 sm:p-6",
        t.done
          ? "animate-[ticket-shake_0.9s_ease-in-out_infinite] bg-accent text-on-accent shadow-[5px_5px_0_var(--fg)]"
          : "bg-elevated shadow-[var(--shadow-card)] ring-1 ring-line",
      )}
    >
      <div className="flex items-center gap-4 sm:gap-6">
        <svg viewBox="0 0 100 100" className="size-20 shrink-0 -rotate-90 sm:size-28" aria-hidden>
          <circle cx="50" cy="50" r={r} fill="none" stroke="currentColor" strokeOpacity="0.16" strokeWidth="7" />
          <circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke={t.done ? "currentColor" : "var(--accent)"}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={2 * Math.PI * r}
            strokeDashoffset={2 * Math.PI * r * (1 - progress)}
            style={{ transition: "stroke-dashoffset 1s linear" }}
          />
        </svg>
        <div className="min-w-0 flex-1">
          <p className={clsx("truncate text-eyebrow", t.done ? "opacity-85" : "text-fg-3")}>{t.label}</p>
          <p
            role="timer"
            aria-label={t.done ? `${t.label} : terminé` : `${t.label} : ${formatClock(left)} restantes`}
            className={clsx(
              "mt-1 leading-none font-medium tabular",
              t.done
                ? "font-display text-[clamp(2.25rem,8vw,3.75rem)] tracking-[-0.02em]"
                : "font-mono text-[clamp(2.75rem,11vw,5rem)] tracking-[-0.04em]",
              paused && "opacity-55",
            )}
          >
            {t.done ? "C’est prêt !" : formatClock(left)}
          </p>
          <p className={clsx("mt-2 font-mono text-[0.8125rem]", t.done ? "opacity-85" : "text-fg-3")}>
            {t.done ? `après ${durationLabel(t.totalMs)}` : `sur ${durationLabel(t.totalMs)}`}
            {paused && " · en pause"}
            {t.href && t.href !== TIMER_PATH && (
              <>
                {" · "}
                <Link href={t.href as Route} className="underline underline-offset-2">
                  retour à la recette
                </Link>
              </>
            )}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5 sm:gap-2">
        {t.done ? (
          <button
            type="button"
            onClick={onRemove}
            className="inline-flex h-11 items-center gap-2 rounded-[11px] bg-[#1B1712] px-4 text-[0.9375rem] font-semibold text-[#F2EDE4] transition-transform active:scale-[0.97]"
          >
            <Close size={15} /> Arrêter l’alarme
          </button>
        ) : (
          <button
            type="button"
            onClick={onToggle}
            className="inline-flex h-11 items-center gap-2 rounded-[11px] bg-fg px-4 text-[0.9375rem] font-semibold text-bg transition-transform active:scale-[0.97]"
          >
            {paused ? <Play size={14} /> : <Pause size={15} />} {paused ? "Reprendre" : "Pause"}
          </button>
        )}
        <button type="button" onClick={onExtend} className={action} aria-label={`Ajouter 1 minute à ${t.label}`}>
          <Plus size={15} /> 1 min
        </button>
        <button type="button" onClick={onRestart} className={action} aria-label={`Recommencer ${t.label}`}>
          <Reset size={15} /> <span className="hidden xs:inline">{t.done ? "Relancer" : "Recommencer"}</span>
        </button>
        {!t.done && (
          <button
            type="button"
            onClick={onRemove}
            className={clsx(action, "ml-auto px-3")}
            aria-label={`Supprimer le minuteur ${t.label}`}
          >
            <Close size={15} />
          </button>
        )}
      </div>
    </m.li>
  );
}
