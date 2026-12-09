/**
 * Kitchen timers as plain data: no clock, no browser API. The time is always
 * passed in, so that a timer never drifts in a throttled tab, survives a
 * reload, and can be tested.
 */

export interface Timer {
  id: string;
  label: string;
  totalMs: number;
  /** Remaining time when paused, or at the moment `startedAt` was set. */
  remainingMs: number;
  startedAt: number | null;
  done: boolean;
  /** When it rang: an alarm nobody stopped is forgotten after a while. */
  doneAt?: number;
  /** The page it was started from (a recipe), to go back to it. */
  href?: string;
}

/** 23 h 59 min 59 s: beyond that, it is a calendar, not a kitchen timer. */
export const MAX_MS = (24 * 3600 - 1) * 1000;
/** An alarm left ringing is dropped this long after it went off. */
export const STALE_MS = 3600_000;

const clampMs = (ms: number) => Math.min(MAX_MS, Math.max(1000, Math.round(ms / 1000) * 1000));

export const isRunning = (t: Timer) => t.startedAt !== null && !t.done;
export const isPaused = (t: Timer) => t.startedAt === null && !t.done;

export function remainingOf(t: Timer, now: number): number {
  if (t.done) return 0;
  return t.startedAt === null ? t.remainingMs : Math.max(0, t.remainingMs - (now - t.startedAt));
}

/** The moment a running timer ends, or null when it is paused or done. */
export const endsAt = (t: Timer) => (isRunning(t) ? t.startedAt! + t.remainingMs : null);

export function create(id: string, label: string, ms: number, now: number, href?: string): Timer {
  const totalMs = clampMs(ms);
  return { id, label, totalMs, remainingMs: totalMs, startedAt: now, done: false, ...(href ? { href } : {}) };
}

/** Pause a running timer, resume a paused one. A finished timer is left alone. */
export function toggle(t: Timer, now: number): Timer {
  if (t.done) return t;
  if (t.startedAt === null) return { ...t, startedAt: now };
  return { ...t, remainingMs: remainingOf(t, now), startedAt: null };
}

/** Add time. On a finished timer, it starts again for that long. */
export function extend(t: Timer, ms: number, now: number): Timer {
  if (t.done) return create(t.id, t.label, ms, now, t.href);
  const left = remainingOf(t, now);
  const remainingMs = Math.min(MAX_MS, left + ms);
  const added = remainingMs - left;
  return {
    ...t,
    totalMs: Math.min(MAX_MS, t.totalMs + added),
    remainingMs,
    startedAt: t.startedAt === null ? null : now,
  };
}

/** Start again from the full duration. */
export const restart = (t: Timer, now: number): Timer => create(t.id, t.label, t.totalMs, now, t.href);

/** Marks the timers that have run out. `rang` lists the ones that just did. */
export function settle(list: Timer[], now: number): { list: Timer[]; rang: Timer[] } {
  const rang: Timer[] = [];
  const next = list.map((t) => {
    if (!isRunning(t) || remainingOf(t, now) > 0) return t;
    const done: Timer = { ...t, done: true, startedAt: null, remainingMs: 0, doneAt: t.startedAt! + t.remainingMs };
    rang.push(done);
    return done;
  });
  return rang.length ? { list: next, rang } : { list, rang };
}

/**
 * Timers read back from storage: anything malformed is dropped, the ones that
 * ended while the page was closed are marked done, and old alarms are forgotten.
 */
export function revive(raw: unknown, now: number): Timer[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const list: Timer[] = [];
  for (const item of raw as Array<Record<string, unknown>>) {
    if (!item || typeof item !== "object") continue;
    const { id, label, totalMs, remainingMs, startedAt, done, doneAt, href } = item;
    if (typeof id !== "string" || !id || seen.has(id)) continue;
    if (typeof label !== "string") continue;
    if (!Number.isFinite(totalMs) || !Number.isFinite(remainingMs)) continue;
    if ((totalMs as number) < 1000 || (totalMs as number) > MAX_MS) continue;
    if ((remainingMs as number) < 0 || (remainingMs as number) > MAX_MS) continue;
    if (startedAt !== null && !Number.isFinite(startedAt)) continue;
    // A clock set back, or a value written by hand: do not trust a start in the future.
    if (typeof startedAt === "number" && startedAt > now + 60_000) continue;
    seen.add(id);
    list.push({
      id,
      label: label.slice(0, 80),
      totalMs: totalMs as number,
      remainingMs: remainingMs as number,
      startedAt: done === true ? null : (startedAt as number | null),
      done: done === true,
      ...(typeof doneAt === "number" && Number.isFinite(doneAt) ? { doneAt } : {}),
      ...(typeof href === "string" && href.startsWith("/") && !href.startsWith("//") ? { href } : {}),
    });
  }
  return settle(list, now).list.filter((t) => !t.done || now - (t.doneAt ?? now) < STALE_MS);
}

/* -------------------------------------------------------------------------- */
/*  Display                                                                    */
/* -------------------------------------------------------------------------- */

/** 754 000 → "12:34", 3 723 000 → "1:02:03". Rounded up: a timer shows 0:01 until it rings. */
export function formatClock(ms: number): string {
  const s = Math.ceil(ms / 1000);
  const h = Math.floor(s / 3600);
  const min = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return h
    ? `${h}:${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`
    : `${min}:${String(sec).padStart(2, "0")}`;
}

/** A duration as a cook says it: "10 min", "1 min 30", "45 s", "1 h 05", "2 h". */
export function durationLabel(ms: number): string {
  const s = Math.round(ms / 1000);
  const h = Math.floor(s / 3600);
  const min = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (h) return min ? `${h} h ${String(min).padStart(2, "0")}` : `${h} h`;
  if (min) return sec ? `${min} min ${String(sec).padStart(2, "0")}` : `${min} min`;
  return `${sec} s`;
}

/** Minutes and seconds typed by hand, to milliseconds. Null when there is nothing to time. */
export function toMs(minutes: number, seconds: number): number | null {
  if (!Number.isFinite(minutes) || !Number.isFinite(seconds) || minutes < 0 || seconds < 0) return null;
  const ms = (Math.floor(minutes) * 60 + Math.floor(seconds)) * 1000;
  return ms >= 1000 ? Math.min(ms, MAX_MS) : null;
}
