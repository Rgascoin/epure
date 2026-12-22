import { useSyncExternalStore } from "react";

/**
 * What the site remembers for the reader, in the browser and nowhere else: the
 * recipes kept (« Mon carnet ») and the ones opened lately. Slugs only, the most
 * recent first; what a card needs comes from /carnet.json.
 */
export interface Notebook {
  saved: string[];
  seen: string[];
}

/** One recipe, as /carnet.json describes it. */
export interface NotebookCard {
  title: string;
  category: string;
  time: string;
  photo: string;
  focus?: string;
}

const KEY = "epure:carnet:v1";
export const SEEN_MAX = 24;
const EMPTY: Notebook = { saved: [], seen: [] };

const slugs = (raw: unknown) =>
  Array.isArray(raw)
    ? [...new Set(raw.filter((s): s is string => typeof s === "string" && /^[a-z0-9-]+$/.test(s)))]
    : [];

/** Reads what was saved, whatever state it is in. */
export function reviveNotebook(raw: unknown): Notebook {
  const o = (typeof raw === "object" && raw !== null ? raw : {}) as Partial<Notebook>;
  return { saved: slugs(o.saved), seen: slugs(o.seen).slice(0, SEEN_MAX) };
}

export const withSaved = (n: Notebook, slug: string): Notebook => ({
  ...n,
  saved: n.saved.includes(slug) ? n.saved.filter((s) => s !== slug) : [slug, ...n.saved],
});
export const withSeen = (n: Notebook, slug: string): Notebook => ({
  ...n,
  seen: [slug, ...n.seen.filter((s) => s !== slug)].slice(0, SEEN_MAX),
});

let current: Notebook | null = null;
const listeners = new Set<() => void>();

function read(): Notebook {
  try {
    return reviveNotebook(JSON.parse(window.localStorage.getItem(KEY) ?? "null"));
  } catch {
    return EMPTY;
  }
}
function commit(next: Notebook) {
  current = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* private mode, storage full: it lasts for this visit */
  }
  listeners.forEach((l) => l());
}

const snapshot = () => (current ??= read());
/** From the saved copy each time: another tab may have changed it. */
export const toggleSaved = (slug: string) => commit(withSaved(read(), slug));
export const markSeen = (slug: string) => commit(withSeen(read(), slug));

const onStorage = (e: StorageEvent) => {
  if (e.key !== KEY && e.key !== null) return;
  current = null;
  listeners.forEach((l) => l());
};
function subscribe(listener: () => void) {
  if (!listeners.size) window.addEventListener("storage", onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (!listeners.size) window.removeEventListener("storage", onStorage);
  };
}

/** Empty on the server and until the page is hydrated. */
export const useNotebook = () => useSyncExternalStore(subscribe, snapshot, () => EMPTY);

/* -------------------------------------------------------------------------- */
/*  Offline copies (public/sw.js)                                              */
/* -------------------------------------------------------------------------- */

/** Recipes readable without a network: the ones kept, and the last twelve opened. */
export const offlineSlugs = (n: Notebook) => [...new Set([...n.saved, ...n.seen.slice(0, 12)])];

export function keepOffline() {
  if (!("serviceWorker" in navigator)) return;
  const keep = offlineSlugs(snapshot());
  void navigator.serviceWorker.ready.then((r) => r.active?.postMessage({ type: "keep", slugs: keep }));
}
