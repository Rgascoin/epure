import { useSyncExternalStore } from "react";
import {
  create,
  durationLabel,
  endsAt,
  extend as extendTimer,
  isRunning,
  remainingOf,
  restart as restartTimer,
  revive,
  settle,
  toggle as toggleTimer,
  type Timer,
} from "@/lib/timers";
import { TIMER_PATH } from "@/lib/tools";
import {
  audioReady,
  cancelRing,
  cancelRingsExcept,
  claimRinger,
  dropRinger,
  hasRing,
  isRinger,
  onAudioChange,
  planRing,
  RING_SECONDS,
  ringNow,
  soundOn,
  unlockAudio,
} from "./alarm";

/**
 * One set of timers for the whole site, outside React: a timer started in a
 * recipe keeps running (and ringing) while you read another page, and the
 * standalone tool shows the same ones. They are saved in the browser, so a
 * reload does not lose a cooking time.
 */

const KEY = "epure:minuteurs:v1";

export interface TimersSnapshot {
  timers: Timer[];
  /** Current time, refreshed when a displayed second changes. 0 on the server and before hydration. */
  now: number;
  /** False when a timer would end in silence: the page was reloaded and nobody has touched it yet. */
  sound: boolean;
  /** The last thing worth saying aloud (« lancé », « c’est prêt »), for screen readers. */
  said: string;
}

const EMPTY: TimersSnapshot = { timers: [], now: 0, sound: true, said: "" };
let snapshot = EMPTY;
/** What the clocks show, to tell a tick that changes nothing on screen. */
let face = "";
let hydrated = false;
let clock: number | undefined;
const listeners = new Set<() => void>();

function save(timers: Timer[]) {
  try {
    if (timers.length) window.localStorage.setItem(KEY, JSON.stringify(timers));
    else window.localStorage.removeItem(KEY);
  } catch {
    /* private mode, storage full: the timers still work for this visit */
  }
}

/**
 * Rings follow the timers: one planned per running timer, none for the others.
 * Only in the tab that rings (see alarm.ts), and only once the sound is on.
 */
function syncRings(timers: Timer[]) {
  const audible = new Set<string>();
  if (audioReady() && isRinger()) {
    const now = Date.now();
    for (const t of timers) {
      const end = endsAt(t);
      if (end !== null) {
        planRing(t.id, end);
        audible.add(t.id);
      } else if (t.done) {
        // Still sounding until someone stops it (or the ring runs out). A tab that
        // takes over while an alarm sounds carries it on.
        if (!hasRing(t.id) && t.doneAt !== undefined && now - t.doneAt < RING_SECONDS * 1000) planRing(t.id, now);
        audible.add(t.id);
      }
    }
  }
  cancelRingsExcept(audible);
}

/** The tab in front, with sound and something to time, is the one that rings. */
function wantRinger() {
  if (snapshot.timers.length && audioReady() && document.visibilityState === "visible") claimRinger();
}

const announce = (rang: Timer[], said: string) =>
  rang.length ? rang.map((t) => `${t.label} : c’est prêt.`).join(" ") : said;

function tick() {
  const now = Date.now();
  const { list, rang } = settle(snapshot.timers, now);
  for (const t of rang) ringNow(t.id, isRinger());
  commit(list, now, rang.length ? "change" : "tick", announce(rang, snapshot.said));
}

/**
 * "tick": only the time moved. "change": the timers did, so save them and
 * re-plan the rings. "sync": another tab changed them, nothing to save.
 */
function commit(timers: Timer[], now: number, mode: "tick" | "change" | "sync" = "change", said = snapshot.said) {
  const shown = timers.map((t) => Math.ceil(remainingOf(t, now) / 1000)).join();
  const sound = soundOn();
  // The clock ticks four times a second to end on time, the page only changes once a second.
  const same = mode === "tick" && shown === face && sound === snapshot.sound;
  face = shown;
  if (!same) snapshot = { timers, now, sound, said };
  if (mode === "change") save(timers);
  if (mode !== "tick") syncRings(timers);
  const running = timers.some(isRunning);
  if (running && clock === undefined) clock = window.setInterval(tick, 250);
  if (!running && clock !== undefined) {
    window.clearInterval(clock);
    clock = undefined;
  }
  if (!timers.length) dropRinger();
  if (!same) listeners.forEach((l) => l());
}

function update(change: (list: Timer[], now: number) => Timer[], said?: string) {
  // Every action comes from a click or a key press: the moment to unlock the sound.
  unlockAudio();
  const now = Date.now();
  const { list, rang } = settle(snapshot.timers, now);
  for (const t of rang) ringNow(t.id, isRinger());
  commit(change(list, now), now, "change", said ?? announce(rang, snapshot.said));
  wantRinger();
}

const started = (label: string, ms: number) => `Minuteur ${label} lancé : ${durationLabel(ms)}.`;

const map = (id: string, change: (t: Timer, now: number) => Timer) =>
  update((list, now) => list.map((t) => (t.id === id ? change(t, now) : t)));

let serial = 0;

export const timerActions = {
  /** Start (or start again) the timer of a recipe step. */
  start(id: string, label: string, ms: number, href?: string) {
    update(
      (list, now) => {
        const fresh = create(id, label, ms, now, href);
        return list.some((t) => t.id === id) ? list.map((t) => (t.id === id ? fresh : t)) : [...list, fresh];
      },
      started(label, ms),
    );
  },
  /** A free timer, from the standalone tool (its tray entry links back to the tool). Returns its id. */
  add(label: string, ms: number): string {
    const id = `libre-${Date.now().toString(36)}-${(serial++).toString(36)}`;
    update((list, now) => [...list, create(id, label, ms, now, TIMER_PATH)], started(label, ms));
    return id;
  },
  toggle: (id: string) => map(id, toggleTimer),
  extend: (id: string, ms: number) => map(id, (t, now) => extendTimer(t, ms, now)),
  restart: (id: string) => map(id, restartTimer),
  remove(id: string) {
    cancelRing(id);
    update((list) => list.filter((t) => t.id !== id));
  },
  /** Switches the sound back on: any click does, this one says so. */
  sound: () => update((list) => list),
};

/**
 * Reads the saved timers, once, after hydration (the server renders none).
 * A restored timer can only ring after a first click or key press on the
 * page: browsers refuse sound before that (`muted` tells the page to say so).
 */
export function hydrateTimers() {
  if (hydrated) return;
  hydrated = true;
  let saved: unknown = null;
  try {
    saved = JSON.parse(window.localStorage.getItem(KEY) ?? "null");
  } catch {
    saved = null;
  }
  const now = Date.now();
  const restored = revive(saved, now);
  if (restored.length || snapshot.timers.length) {
    const ids = new Set(snapshot.timers.map((t) => t.id));
    commit([...restored.filter((t) => !ids.has(t.id)), ...snapshot.timers], now);
  }

  // The sound came on (or went off, or this tab started ringing): plan the rings again
  // on the audio clock as it is now, and tell the page.
  onAudioChange((why) => {
    for (const t of snapshot.timers) if (isRunning(t)) cancelRing(t.id);
    commit(snapshot.timers, Date.now(), "sync");
    // Not when another tab has just taken the ringing over: two windows side by
    // side would take it back from each other for ever.
    if (why === "sound") wantRinger();
  });
  // After a reload some browsers still allow sound (the visitor has already
  // clicked on the site): try, and say so on the page if it stays off.
  if (restored.some(isRunning)) unlockAudio();
  // Restored timers are silent until the first gesture the browser counts as one
  // (a tap ends on pointerup; a mouse press and a key count at once).
  const unlock = (e: Event) => {
    if (e.type === "pointerdown" && (e as PointerEvent).pointerType !== "mouse") return;
    if (snapshot.timers.length && !audioReady()) unlockAudio();
  };
  for (const type of ["pointerdown", "pointerup", "keydown"] as const)
    window.addEventListener(type, unlock, { passive: true });
  // Two tabs open: stopping an alarm in one stops it in the other.
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY) return;
    let other: unknown = null;
    try {
      other = JSON.parse(e.newValue ?? "null");
    } catch {
      return;
    }
    const t = Date.now();
    commit(revive(other, t), t, "sync");
  });
  // Back on a tab that slept: catch up at once rather than at the next tick.
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "visible") return;
    if (snapshot.timers.some(isRunning)) tick();
    wantRinger();
  });
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
const getSnapshot = () => snapshot;
const getServerSnapshot = () => EMPTY;

export function useTimers() {
  const { timers, now, sound, said } = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return {
    timers,
    now,
    /** A timer is running and would end in silence: offer to switch the sound back on. */
    muted: !sound && timers.some(isRunning),
    said,
    remaining: (t: Timer) => remainingOf(t, now),
    get: (id: string) => timers.find((t) => t.id === id),
    ...timerActions,
  };
}
