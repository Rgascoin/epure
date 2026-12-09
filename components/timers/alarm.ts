/**
 * The ring of a kitchen timer: three soft notes, repeated. Synthesised, no file to load.
 *
 * It is scheduled on the audio clock when the timer starts, not played from a
 * JavaScript timer when it ends: browsers slow the timers of a background tab
 * down (to one tick a minute after a while), the audio clock keeps time.
 */

const NOTES = [880, 1108.73, 1318.51];
/** Seconds between two phrases, and how long an alarm nobody stops keeps ringing. */
const EVERY = 1.3;
export const RING_SECONDS = 60;

interface Planned {
  /** Wall-clock end of the timer this ring was planned for. */
  at: number;
  /** The same moment on the audio clock. */
  t0: number;
  out: GainNode;
  voices: OscillatorNode[];
}

let ctx: AudioContext | null = null;
const planned = new Map<string, Planned>();
/** Set while the browser is switching the sound on (a moment, after a click). */
let asking: number | undefined;
let notify: (why: "sound" | "ringer") => void = () => {};

/** Called when the sound becomes available or stops being so, and when this tab starts or stops being the one that rings. */
export function onAudioChange(listener: (why: "sound" | "ringer") => void): void {
  notify = listener;
}

/**
 * Browsers only allow audio started from a user gesture: call this from a
 * click or a key press. The sound is on a moment later (see `audioReady`).
 */
export function unlockAudio(): void {
  try {
    if (!ctx) {
      const Ctx =
        window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const created = new Ctx();
      created.addEventListener("statechange", () => {
        if (created.state === "running") settled();
        notify("sound");
      });
      ctx = created;
    }
    if (ctx.state !== "running") {
      // A second of grace before the page says that the sound is off.
      window.clearTimeout(asking);
      asking = window.setTimeout(() => {
        settled();
        notify("sound");
      }, 1000);
      void ctx.resume().catch(() => {});
    }
  } catch {
    ctx = null;
  }
}

function settled() {
  window.clearTimeout(asking);
  asking = undefined;
}

/** The audio clock runs: rings can be planned on it. */
export const audioReady = () => ctx?.state === "running";

/** For the page: false when a running timer would end in silence (no click on this page yet). */
export const soundOn = () => audioReady() || asking !== undefined;

/** Plans the ring of a timer for `at` (a Date.now() value). Planning the same moment twice is free. */
export function planRing(id: string, at: number): void {
  if (!ctx) return;
  const existing = planned.get(id);
  if (existing && Math.abs(existing.at - at) < 40) return;
  cancelRing(id);
  const t0 = ctx.currentTime + Math.max(0, (at - Date.now()) / 1000);
  const out = ctx.createGain();
  out.connect(ctx.destination);
  const voices: OscillatorNode[] = [];
  for (let k = 0; k * EVERY < RING_SECONDS; k++) {
    NOTES.forEach((freq, i) => {
      const osc = ctx!.createOscillator();
      const gain = ctx!.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      const t = t0 + k * EVERY + i * 0.16;
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.22, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.8);
      osc.connect(gain).connect(out);
      osc.start(t);
      osc.stop(t + 0.85);
      voices.push(osc);
    });
  }
  planned.set(id, { at, t0, out, voices });
}

/** Silences a ring, planned or already sounding. */
export function cancelRing(id: string): void {
  const p = planned.get(id);
  if (!p) return;
  planned.delete(id);
  for (const osc of p.voices) {
    try {
      osc.stop();
    } catch {
      /* already stopped */
    }
  }
  p.out.disconnect();
}

/**
 * Called when a timer is seen to have run out. The planned ring normally
 * started on its own; if the audio clock fell behind (a laptop that slept),
 * or nothing was planned, ring now. Phones also vibrate.
 * `sound` is false in the tabs that leave the ringing to another one.
 */
export function ringNow(id: string, sound: boolean): void {
  if (ctx && sound && audioReady()) {
    const p = planned.get(id);
    if (!p || ctx.currentTime < p.t0 - 0.4) {
      cancelRing(id);
      planRing(id, Date.now());
    }
  }
  try {
    navigator.vibrate?.([250, 120, 250, 120, 500]);
  } catch {
    /* not allowed here */
  }
}

/** True when a ring is planned or sounding for this timer. */
export const hasRing = (id: string) => planned.has(id);

/** Drops every ring that no longer belongs to a timer in `keep`. */
export function cancelRingsExcept(keep: Set<string>): void {
  for (const id of [...planned.keys()]) if (!keep.has(id)) cancelRing(id);
}

/* -------------------------------------------------------------------------- */
/*  One tab rings                                                              */
/* -------------------------------------------------------------------------- */

/**
 * The site open in two tabs would ring twice. A Web Lock decides: the tab the
 * visitor last looked at takes it (from the other one if need be) and is the
 * only one to plan rings; the others wait in line and take over if it closes.
 * Without Web Locks (old browsers), every tab rings, as before.
 */
const LOCK = "epure:sonnerie";
const lockable = () => typeof navigator !== "undefined" && "locks" in navigator;

/** Releases the lock when this tab holds it. */
let release: (() => void) | null = null;
let queued: AbortController | null = null;
let stealing = false;
/** Bumps on every request: an older request that ends later knows it has been replaced. */
let turn = 0;

export const isRinger = () => !lockable() || release !== null;

function request(steal: boolean) {
  const mine = ++turn;
  queued?.abort();
  queued = steal ? null : new AbortController();
  stealing = steal;
  let got = false;
  navigator.locks
    .request(LOCK, steal ? { steal: true } : { signal: queued!.signal }, () => {
      got = true;
      if (mine !== turn) return; // replaced while it waited: let go at once
      stealing = false;
      queued = null;
      return new Promise<void>((resolve) => {
        release = resolve;
        notify("ringer");
      });
    })
    .catch(() => {
      if (mine !== turn) return; // a request this tab cancelled itself
      stealing = false;
      if (!got) return;
      // Another tab took the lock: it rings from now on. Wait in line in case it closes.
      release = null;
      cancelRingsExcept(new Set());
      notify("ringer");
      request(false);
    });
}

/** This tab is in front and has sound: it becomes the one that rings. */
export function claimRinger(): void {
  if (!lockable() || release || stealing) return;
  request(true);
}

/** No timer left: nothing to ring for (a held lock would also keep the page out of the back/forward cache). */
export function dropRinger(): void {
  if (!lockable() || (!release && !queued && !stealing)) return;
  turn++;
  stealing = false;
  queued?.abort();
  queued = null;
  release?.();
  release = null;
}
