/*
 * Recipes without a network: the ones kept in « Mon carnet » and the last ones
 * opened stay readable in a house with no signal.
 *
 * Online, nothing changes: every page is asked from the network first, so a
 * recipe corrected this morning is the one you read. The copies only serve when
 * the network does not answer. Files whose address changes with their content
 * (/_next/static, /photos) come from the copy.
 *
 * To take it all back one day: replace this file by one that deletes the caches
 * and calls registration.unregister().
 */
const PAGES = "epure-pages-v1";
const FILES = "epure-fichiers-v1";
const OFFLINE = "/hors-connexion";
const ALWAYS = [OFFLINE, "/mon-carnet", "/carnet.json"];
const FILES_MAX = 500;

const fixed = (path) => path.startsWith("/_next/static/") || path.startsWith("/photos/");
const recipe = (path) => /^\/recettes\/[a-z0-9-]+$/.test(path);

/** The files a page needs, found in its HTML: scripts, styles, fonts, and one size of its main photo. */
function filesOf(html) {
  const files = new Set(html.match(/\/_next\/static\/[\w\-./~%]+\.(?:js|css|woff2)/g) || []);
  const photo = html.match(/\/photos\/[\w-]+\/hero-w(?:750|828|960|1080)\.webp\?v=[\w-]+/);
  if (photo) files.add(photo[0]);
  return [...files];
}

async function keepFiles(urls) {
  const cache = await caches.open(FILES);
  await Promise.all(
    urls.map(async (url) => {
      if (await cache.match(url)) return;
      const r = await fetch(url).catch(() => null);
      if (r && r.ok) await cache.put(url, r);
    }),
  );
}

async function keepPage(path) {
  const r = await fetch(path, { credentials: "same-origin" }).catch(() => null);
  if (!r || !r.ok) return;
  const copy = r.clone();
  await (await caches.open(PAGES)).put(path, r);
  if ((copy.headers.get("content-type") || "").includes("html")) await keepFiles(filesOf(await copy.text()));
}

/** Oldest first: what goes is what no recent page has asked for. */
async function trimFiles() {
  const cache = await caches.open(FILES);
  const keys = await cache.keys();
  for (const key of keys.slice(0, Math.max(0, keys.length - FILES_MAX))) await cache.delete(key);
}

self.addEventListener("install", (event) => {
  event.waitUntil(Promise.all(ALWAYS.map(keepPage)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(names.filter((n) => n.startsWith("epure-") && n !== PAGES && n !== FILES).map((n) => caches.delete(n))),
      )
      .then(() => self.clients.claim()),
  );
});

// The page says which recipes to keep: the missing ones come in, the others go.
self.addEventListener("message", (event) => {
  if (!event.data || event.data.type !== "keep" || !Array.isArray(event.data.slugs)) return;
  const wanted = event.data.slugs
    .slice(0, 80)
    .map((slug) => `/recettes/${slug}`)
    .filter(recipe);
  event.waitUntil(
    (async () => {
      const cache = await caches.open(PAGES);
      const have = (await cache.keys()).map((r) => new URL(r.url).pathname);
      await Promise.all(have.filter((p) => recipe(p) && !wanted.includes(p)).map((p) => cache.delete(p)));
      for (const path of wanted.filter((p) => !have.includes(p))) await keepPage(path);
      await trimFiles();
    })(),
  );
});

async function page(request, path) {
  try {
    const r = await fetch(request);
    // A page already kept is brought up to date each time it is read.
    if (r.ok && (ALWAYS.includes(path) || recipe(path))) {
      const cache = await caches.open(PAGES);
      if (await cache.match(path)) {
        const copy = r.clone();
        const text = r.clone();
        await cache.put(path, copy);
        if (path !== "/carnet.json") void text.text().then((html) => keepFiles(filesOf(html)));
      }
    }
    return r;
  } catch (error) {
    const cache = await caches.open(PAGES);
    const kept = await cache.match(path);
    if (kept) return kept;
    if (request.mode === "navigate") return (await cache.match(OFFLINE)) || Response.error();
    throw error;
  }
}

async function file(request, url) {
  const cache = await caches.open(FILES);
  const kept = await cache.match(request, { ignoreVary: true });
  if (kept) return kept;
  try {
    return await fetch(request);
  } catch (error) {
    // Another size of the same photo does the job.
    const same = url.pathname.match(/^\/photos\/[\w-]+\/\w+-w/);
    const near = same && (await cache.keys()).find((r) => new URL(r.url).pathname.startsWith(same[0]));
    if (near) return cache.match(near);
    throw error;
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (request.headers.has("range")) return;
  if (fixed(url.pathname)) event.respondWith(file(request, url));
  else if (request.mode === "navigate" || url.pathname === "/carnet.json")
    event.respondWith(page(request, url.pathname));
});
