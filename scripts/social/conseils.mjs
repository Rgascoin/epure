// conseils.mjs <fiche> [--gpu] : carrousel et épingle d'un conseil (découpe en 3D, accord avec un vin). Atelier ouvert (pnpm dev).
// La fiche dit d'où viennent les images : `guide` (page de découpe, une étape par image) ou `film` (recette, un instant par image).
import { mkdirSync } from "node:fs";
import { SORTIE, contenu } from "./commun.mjs";

const fiche = process.argv[2];
const R = contenu(fiche);
process.argv[2] = R.film ?? "omelette"; // film-lib ouvre toujours un film : il fournit les polices et la carte graphique
const { open, base } = await import("../film-lib.mjs");
const out = `${SORTIE}/${fiche}`;
mkdirSync(out, { recursive: true });

const MENTION = "L’abus d’alcool est dangereux pour la santé, à consommer avec modération.";
const { browser, page } = await open({ width: 1080, height: 1350 });

/** Une étape de la découpe, telle que le site la dessine, notes comprises. */
async function planche(n) {
  const c = await browser.newContext({ viewport: { width: 620, height: 1000 }, deviceScaleFactor: 2, reducedMotion: "reduce", colorScheme: "light" });
  const p = await c.newPage();
  // L’atelier recharge parfois la page pendant qu’il compile : on réessaie.
  for (let essai = 1; ; essai++)
    try {
      await p.goto(`${base}${R.guide}?etape=${n}`, { waitUntil: "load", timeout: 60_000 });
      break;
    } catch (e) {
      if (essai === 4) throw e;
      await p.waitForTimeout(2000);
    }
  await p.addStyleTag({ content: "nextjs-portal{display:none}" });
  const h = p.locator(".group\\/plate").first();
  await h.scrollIntoViewIfNeeded();
  await p.waitForTimeout(5000);
  const box = await h.boundingBox();
  // Deux pixels de moins sur chaque bord : le cadre de la page.
  const img = await p.screenshot({ clip: { x: box.x + 2, y: box.y + 2, width: box.width - 4, height: box.height - 4 } });
  await c.close();
  return `data:image/png;base64,${img.toString("base64")}`;
}
const instant = (t) => page.evaluate(async (x) => (await window.__film.capture(x)).image, t);

const CSS = `*{box-sizing:border-box;margin:0}#o{position:fixed;inset:0;z-index:99999;background:#FFFDF6;color:#1B1712;font-family:var(--font-instrument),sans-serif;font-weight:600;text-align:center}
#o .h{position:absolute;left:0;right:0;top:64px;display:flex;flex-direction:column;align-items:center;font-family:var(--font-fraunces),serif;font-weight:650;letter-spacing:-.03em;line-height:1.08;z-index:2}
#o .h span{background:#FFFDF6;border-radius:16px;padding:.1em .3em .16em;margin-top:-4px;white-space:nowrap}#o .rouge span{background:#BF3A2B;color:#FFFDF6}
#o .h small{background:#1B1712;color:#FFFDF6;border-radius:14px;padding:.36em .7em;margin-top:14px;font:600 46px var(--font-instrument);letter-spacing:0;white-space:nowrap}
#o .n{background:#BF3A2B;color:#FFFDF6;border-radius:99px;width:92px;height:92px;line-height:88px;font-size:56px;margin-bottom:14px}
#o .p{position:absolute;left:70px;right:70px;bottom:64px;background:#F3EDE0;border-radius:26px;padding:32px 40px;font-size:43px;line-height:1.35}
#o .m{position:absolute;left:0;right:0;bottom:0;background:#1B1712;color:#FFFDF6;font-size:29px;padding:15px 20px;z-index:3}`;
const logo = `<svg viewBox="0 0 64 64" width="230"><circle cx="32" cy="32" r="29" fill="none" stroke="#F2EDE4" stroke-width="4"/><circle cx="37" cy="27" r="11.5" fill="#F0B323"/></svg>`;
const titre = (x) =>
  `<div class="h ${x.accroche ? "rouge" : ""}" style="font-size:${x.accroche ? 108 : 80}px">${x.n ? `<div class=n>${x.n}</div>` : ""}${x.titre.map((l) => `<span>${l}</span>`).join("")}${x.sous ? `<small>${x.sous}</small>` : ""}</div>`;
const mention = R.type === "vin" ? `<div class=m>${MENTION}</div>` : "";
const dessous = R.type === "vin" ? 100 : 64;

async function poser(html, fichier) {
  await page.evaluate(
    ({ html, CSS }) => {
      let s = document.getElementById("oc");
      if (!s) document.head.append((s = Object.assign(document.createElement("style"), { id: "oc" })));
      s.textContent = CSS;
      let o = document.getElementById("o");
      if (!o) document.body.append((o = Object.assign(document.createElement("div"), { id: "o" })));
      o.innerHTML = html;
    },
    { html, CSS },
  );
  await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.querySelectorAll("#o img")].map((i) => i.decode())]));
  const deborde = await page.evaluate(() =>
    [...document.querySelectorAll("#o span,#o small,#o .p,#o .m,#o .c")]
      .filter((e) => {
        const r = e.getBoundingClientRect();
        return r.left < 0 || r.right > innerWidth || r.bottom > innerHeight || e.scrollHeight > e.clientHeight + 6;
      })
      .map((e) => e.textContent.slice(0, 40)),
  );
  if (deborde.length) console.log("DEBORDE", fichier, deborde[0]);
  await page.screenshot({ path: `${out}/${fichier}`, type: "jpeg", quality: 93 });
}
const fond = async (x) =>
  x.etape
    ? `<img src="${await planche(x.etape)}" style="position:absolute;left:0;top:${x.accroche ? 330 : 262}px;width:100%">`
    : `<img src="${await instant(x.t)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover${x.accroche ? ";transform:translateY(5%) scale(1.15)" : ""}">`;

let premier;
for (const [k, x] of R.carrousel.entries()) {
  let h;
  if (x.liste)
    h = `<div style="position:absolute;inset:0;background:#EFEBE4;padding:80px 80px 110px"><div class=c style="background:#FFFDF6;border-radius:36px;height:100%;padding:60px 70px;text-align:left"><div style="font:650 84px/1.08 var(--font-fraunces);letter-spacing:-.03em;margin-bottom:34px">${x.liste}</div>${x.lignes.map(([a, b]) => `<div style="border-top:2px solid #E5DFD3;padding:30px 0;font-size:${x.lignes.length === 1 ? 58 : 46}px;line-height:1.35"><div style="color:#BF3A2B">${a}</div><div>${b}</div></div>`).join("")}</div></div>`;
  else if (x.fin)
    h = `<div style="position:absolute;inset:0;background:#1B1712;color:#F2EDE4;display:flex;flex-direction:column;align-items:center;justify-content:center">${logo}<div style="font:600 96px/1.05 var(--font-fraunces);letter-spacing:-.03em;margin:80px 0 40px">${x.fin.join("<br>")}</div><div style="font-size:43px;color:#d6cec1;margin-bottom:52px">${x.lien}</div><div style="background:#F0B323;color:#1B1712;border-radius:99px;padding:24px 46px;font-size:52px">epure-cuisine.fr</div></div>`;
  else {
    const f = await fond(x);
    premier ??= { x, f };
    h = `${f}${titre(x)}${x.pied ? `<div class=p style="bottom:${dessous}px">${x.pied}</div>` : ""}`;
  }
  await poser(h + mention, `carrousel-${k + 1}.jpg`);
}
if (R.textes.pinterest_photo) {
  await page.setViewportSize({ width: 1000, height: 1500 });
  await poser(`${premier.f.replace(/top:\d+px/, "top:400px")}${titre({ ...premier.x, titre: R.epingle ?? premier.x.titre })}<div class=p style="background:#F0B323;left:200px;right:200px;font-size:48px">epure-cuisine.fr</div>`, "epingle.jpg");
}
await browser.close();
console.log(fiche, R.carrousel.length, "images ok");
