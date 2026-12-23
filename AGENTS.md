<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Recipes

Every recipe lives in `content/recipes/<slug>/` and must follow `docs/guide-redaction-recettes.md` on every point.
Start from `docs/recette-brief.md` (short brief) and the tools: `pnpm recipes:photos`, `pnpm recipes:images … --from`, `pnpm recipes:new`, then `pnpm recipes:check -t <slug>` until it is clean (a production build refuses recipes that break a mandatory rule).
Tag recipes for seasonal collections with `tags` (vocabulary in `lib/tags.ts`, calendar in `lib/collections.ts`).
The site is non-commercial (no ads, no affiliate links, nothing for sale); some photos rely on that (Creative Commons « NonCommercial », listed by `pnpm recipes:licences`). Do not add any monetisation without replacing them first.
Sauces are a category of their own (« Sauce »). A sauce declares the dishes it goes with (`pairings`: the dish page then shows the sauce, never the other way round) and what the sauce lab can do with it (`lab`: one dial, a few additions, named blends); `docs/recette-brief.md`, « Sauces », has the rules. `lib/sauces.ts` reads the pairings, `lib/sauce-lab.ts` resolves a lab choice.
To write and publish a whole batch on your own (scheduled sessions included), follow `docs/publier-un-lot.md` step by step: drafts, `pnpm recipes:release <slugs>`, pull request, squash merge, production check.

## Outils

The « Outils » section (`/outils`) is declared in `lib/tools.ts`: the header menu, the footer, the hub, the home page block, the sitemap and `llms.txt` all read that list. A new tool is an entry there plus its page under `app/outils/<slug>/` (metadata, JSON-LD and `opengraph-image.tsx`, like the existing ones).
« Découpe » (`/outils/decoupe`) is one tool with categories (« Poisson », « Volaille »), declared in `cutCategories` (same file) and listed with their gestures by `lib/cuts.ts`; a category has its page at `/outils/decoupe/<categorie>`, each gesture its page at `/outils/decoupe/<categorie>/<slug>`. Both pages are shared components (`components/gestes/category-page.tsx`, `guide-page.tsx`); a route file only gives its category. A gesture is data (`GestureGuide`, `lib/gestures/guide.ts`), one file each in `lib/fish/guides/` or `lib/poultry/guides/`; `lib/gestures/index.ts` gathers them all. To add a category: an entry in `cutCategories`, its guides in `guidesOf`, its plates in `lib/gestures/load.ts`, its drawing in `components/tools/tool-art.tsx`, its two routes.
A guide names its `plate`, the 3D stage that plays its steps, one pose per step (`lib/gestures/load.ts` lists them). What all plates share (camera, tools, motion, notes, board colours) is in `lib/plate/`. Fish: `lib/fish/species/` (proportions, fins, bones, colours), `stage.ts` for a whole fish, `salmon-stage.ts`, `gravlax-stage.ts` and `cod-stage.ts` for fillets, solids cut by `lib/fish/fillet.ts`. Poultry: the bird is made of distance fields (`lib/plate/solid.ts` meshes them in the browser, once per visit): `lib/poultry/bird.ts` holds its anatomy (joints, skin, carcass, bones) and the cuts, `bird-stage.ts` what the raw and the roasted plates share, `magret.ts` the duck breast. Move a joint or a cut there and every piece follows; two pieces that touch must keep complementary faces (the volume test in `tests/poultry.test.ts` catches a gap). The flat drawings of `lib/poultry/plate.ts` are traced from that model: trace them again if its outline changes.
A note that describes the result of a gesture carries `after: true`. Tests do not see a badly placed blade or note: look at every step, on a phone and a desktop, light and dark, and at frames taken during the gesture. To link a recipe to a gesture, add it to the guide's `recipes` (the recipe page then shows the link, and the guide lists the recipe); do not edit the recipe. With `at` (the title of the recipe step where the gesture is made) the link sits in that step and in cooking mode; without it, the recipe gets a card under its method. Raw poultry is never rinsed, board and knife are washed after it, and it is cooked at 74 °C at its heart: the poultry guides say so and must keep saying it.
Timers are one site-wide store (`components/timers/store.ts`, pure logic in `lib/timers.ts`): recipe steps and the standalone timer share it, and the floating tray is mounted once in `components/providers.tsx`. The ring is planned on the audio clock (`components/timers/alarm.ts`); with the site open in several tabs, only one rings.
« Accordeur de vins » (`/outils/vins`, `docs/accordeur-de-vins.md`) reads the wine from the recipe's `pairing`; `lib/wine/` only explains it. Its pages: the tool, `/avec/<recette>` (one per entry of `lib/wine/dishes.ts`), `/familles/<famille>`. **Alcohol wording (loi Évin)**: describe origin, grape, colour, aromas, taste, serving temperature, and nothing else. Never invite to drink, praise, celebrate, mention a quantity to enjoy, a brand, an estate, a price or a shop. Every page and block that names a wine carries `HEALTH_NOTICE`, and every dish has a drink without alcohol. `tests/wine.test.ts` enforces it.

« Labo des sauces » (`/outils/sauces`) has no data of its own: it lists every sauce that declares a `lab` block and resolves the visitor's choice with `lib/sauce-lab.ts` (pure, and free of the recipes list so that the browser does not download every recipe; the page passes `labSauces()` down). A new sauce with a `lab` block appears there by itself.
`pnpm test` checks the tools' metadata lengths, sitemap entries, recipe links and fish geometry (`tests/tools.test.ts`, `tests/timers.test.ts`), the bird's geometry (`tests/poultry.test.ts`), and the lab's logic and the pairings (`tests/sauces.test.ts`).

## Films

A recipe can have a film (3D, silent, one chapter per step): `content/recipes/<slug>/film.ts` is its script, a small data file; `docs/films-3d.md` is all you need to write one (`pnpm film:new`, `film:check`, `film:sheet`, `film:export`, `film:publish`), without opening the engine in `lib/film/`. The export leaves the videos in `public/films/<slug>/` and `film.json` beside the script: that is what the site reads (`components/film/`). `film:publish` then moves the videos to Cloudflare R2: never commit those of a new film, only its `film.json`. A film with `draft: true` stays off the site. Recipe titles of steps are the link between a recipe and its film: renaming a step means updating `film.ts` and exporting again (a test says so). three.js is only loaded by the workbench `/experiences/film/<slug>`, a 404 in production.

## Réseaux sociaux

Instagram, Pinterest and YouTube: `docs/reseaux-sociaux.md` explains how to make the posts of a recipe, where the files are kept and how to hand the calendar over to Buffer. The texts are in `social/contenus/`, the schedule in `social/calendrier.json`, the tools in `scripts/social/`. Videos and images stay in a private bucket: never commit them. Only the owner moves a post from `a-valider` to `pret`.

## Images

Recipe photos are imported in the code and shown with `next/image`. They are not resized on the fly: `pnpm build` runs `scripts/image-variants.mjs` before `next build`, which writes one WebP copy per width of `lib/photo-widths.json` to `public/photos/<slug>/` (not committed), and `lib/image-loader.ts` points `next/image` at them (`lib/define-recipe.ts` tags each photo with its recipe for that). A bare `next build` leaves the site without photos: always build with `pnpm build`. Do not switch back to the default loader: Vercel's image service has a monthly quota on this plan and answers « 402 Payment Required » once it is used up (it took most photos down in December 2026). Adding a width adds a file per photo to every deployment.
