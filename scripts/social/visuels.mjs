// visuels.mjs <recette> [court|images] [--gpu] : images du Reel sans son, carrousel, miniature. Atelier ouvert (pnpm dev).
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { open, slug, rest } from "../film-lib.mjs";
import { SORTIE, contenu } from "./commun.mjs";
const R = contenu(slug), out = `${SORTIE}/${slug}`, tmp = `${SORTIE}/_tmp/${slug}-${rest[0] || "tout"}`;
const quoi=rest[0]; mkdirSync(out,{recursive:true}); mkdirSync(tmp,{recursive:true});
const CSS=`*{box-sizing:border-box;margin:0}#o{position:fixed;inset:0;z-index:99999;font-family:var(--font-instrument),sans-serif;font-weight:600;color:#1B1712;display:flex;flex-direction:column;align-items:center;text-align:center}
#o .t{font-family:var(--font-fraunces),serif;font-weight:650;letter-spacing:-.03em;line-height:1.08;display:flex;flex-direction:column;align-items:center}
#o .t span{background:#FFFDF6;border-radius:16px;padding:.1em .3em .16em;margin-top:-4px;white-space:nowrap}#o .rouge .t span{background:#BF3A2B;color:#FFFDF6}
#o .s{background:#1B1712;color:#FFFDF6;border-radius:14px;padding:.36em .7em;margin-top:14px;white-space:nowrap}
#o .n{background:#BF3A2B;color:#FFFDF6;font-family:var(--font-fraunces),serif;border-radius:99px;width:92px;height:92px;line-height:88px;font-size:56px;margin:0 auto 14px}
#o .b{display:flex;flex-direction:column;align-items:center}`;
const logo=`<svg viewBox="0 0 64 64" width="250"><circle cx="32" cy="32" r="29" fill="none" stroke="#F2EDE4" stroke-width="4"/><circle cx="37" cy="27" r="11.5" fill="#F0B323"/></svg>`;
const bloc=(x,ft,fs,top)=>`<div class="b ${x.accroche?"rouge":""}" style="margin-top:${top}px">${x.n?`<div class=n>${x.n}</div>`:""}<div class=t style="font-size:${ft}px">${x.titre.map(l=>`<span>${l}</span>`).join("")}</div>${x.sous?`<div class=s style="font-size:${fs}px">${x.sous}</div>`:""}</div>`;
async function calque(page,html,fichier,transparent){
  await page.evaluate(({html,CSS,transparent})=>{let s=document.getElementById("oc");if(!s){s=document.createElement("style");s.id="oc";document.head.append(s)}
    s.textContent=CSS+(transparent?"html,body{background:transparent!important}body>*:not(#o){display:none!important}":"");let o=document.getElementById("o");if(!o){o=document.createElement("div");o.id="o";document.body.append(o)}o.innerHTML=html},{html,CSS,transparent});
  await page.evaluate(()=>document.fonts.ready);
  const deborde=await page.evaluate(()=>[...document.querySelectorAll("#o *")].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.width<innerWidth&&(r.left<20||r.right>innerWidth-20||r.bottom>innerHeight)}).map(e=>e.textContent.slice(0,40)));
  if(deborde.length) console.log("DEBORDE",fichier,deborde[0]);
  const carte=await page.evaluate(()=>[...document.querySelectorAll("#o div")].some(e=>e.scrollHeight>e.clientHeight+3&&e.clientHeight>300));if(carte)console.log("CARTE TROP PLEINE",fichier);
  await page.screenshot({path:fichier,omitBackground:!!transparent,...(fichier.endsWith("jpg")?{type:"jpeg",quality:93}:{})});
}
const image=async(page,t)=>page.evaluate(x=>window.__film.capture(x).image??Promise.resolve(window.__film.capture(x)).then(s=>s.image),t);
if(quoi!=="images"){
  const FPS=30, pages=await Promise.all([1,2,3,4].map(()=>open({width:1080,height:1920}))), jobs=[]; let debut=0; const segs=[];
  for(const x of R.court){const N=Math.round(x.s*FPS);segs.push({...x,debut:debut/FPS,fin:(debut+N)/FPS});for(let k=0;k<N;k++)jobs.push([debut+k,x.de+(x.a-x.de)*k/N]);debut+=N}
  let i=0; await Promise.all(pages.map(async({page})=>{while(i<jobs.length){const [n,t]=jobs[i++];writeFileSync(`${tmp}/${String(n).padStart(5,"0")}.jpg`,Buffer.from((await image(page,t)).split(",")[1],"base64"))}}));
  for(const [k,x] of segs.entries()) await calque(pages[0].page,bloc(x,x.accroche?128:88,46,x.accroche?250:290),`${tmp}/c${k}.png`,true);
  await Promise.all(pages.map(p=>p.browser.close()));
  const ent=segs.flatMap((x,k)=>["-loop","1","-framerate",String(FPS),"-t",String(x.fin-x.debut),"-i",`${tmp}/c${k}.png`]);
  let f=segs.map((x,k)=>`[${k+1}]format=rgba,${k?"fade=in:st=0:d=0.18:alpha=1,":""}setpts=PTS+${x.debut}/TB[o${k}]`).join(";"), v="[0]";
  segs.forEach((x,k)=>{f+=`;${v}[o${k}]overlay=eof_action=pass:enable='gte(t,${x.debut})*lt(t,${x.fin-0.001})'[v${k}]`;v=`[v${k}]`});
  execFileSync("ffmpeg",["-v","error","-y","-framerate",String(FPS),"-i",`${tmp}/%05d.jpg`,...ent,"-filter_complex",`${f};${v}scale=out_range=tv,format=yuv420p[z]`,"-map","[z]","-c:v","libx264","-preset","medium","-tune","animation","-crf","19","-color_range","tv","-frames:v",String(debut),"-movflags","+faststart",`${out}/court-muet.mp4`]);
  console.log(slug,"court",debut/FPS,"s");
}
if(quoi!=="court"){
  const c=await open({width:1080,height:1350});
  for(const [k,x] of R.carrousel.entries()){
    let h;
    if(x.liste) h=`<div style="position:absolute;inset:0;background:#EFEBE4;padding:80px"><div style="background:#FFFDF6;border-radius:36px;height:100%;padding:64px 76px;text-align:left"><div style="font:650 92px var(--font-fraunces);letter-spacing:-.03em;margin-bottom:28px">${x.liste}</div>${x.lignes.map(([a,b])=>`<div style="display:flex;justify-content:space-between;gap:20px;border-top:2px solid #E5DFD3;padding:${x.lignes.length>8?16:22}px 0;font-size:${x.lignes.length>8?40:43}px"><span>${a}</span><span style="color:#BF3A2B;white-space:nowrap">${b}</span></div>`).join("")}${x.note?`<div style="font-size:33px;color:#5d5449;margin-top:18px">${x.note}</div>`:""}</div></div>`;
    else if(x.fin) h=`<div style="position:absolute;inset:0;background:#1B1712;color:#F2EDE4;display:flex;flex-direction:column;align-items:center;justify-content:center">${logo}<div style="font:600 104px/1.05 var(--font-fraunces);letter-spacing:-.03em;margin:90px 0 44px">${x.fin.join("<br>")}</div><div style="font-size:45px;color:#d6cec1;margin-bottom:56px">La recette complète : lien dans la bio</div><div style="background:#F0B323;color:#1B1712;border-radius:99px;padding:24px 46px;font-size:52px">epure-cuisine.fr</div></div>`;
    else h=`<img data-plein src="${await image(c.page,x.t)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover${x.accroche?";transform:translateY(5%) scale(1.22)":""}"><div style="position:relative">${bloc(x,x.accroche?112:86,46,x.accroche?76:64)}</div>${x.pied?`<div style="position:absolute;left:70px;right:70px;bottom:64px;background:#FFFDF6;border-radius:26px;padding:32px 40px;font-size:43px;line-height:1.35">${x.pied}</div>`:""}`;
    await calque(c.page,h,`${out}/carrousel-${k+1}.jpg`);
  }
  await c.browser.close();
  const m=await open({width:1280,height:720}); const x=R.miniature;
  await calque(m.page,`<img data-plein src="${await image(m.page,x.t)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:translateX(15%) scale(1.32)"><div class="rouge" style="position:absolute;left:52px;top:52px;display:flex;flex-direction:column;align-items:flex-start"><div class=t style="font-size:104px;align-items:flex-start">${x.titre.map(l=>`<span>${l}</span>`).join("")}</div><div class=s style="font-size:48px">${x.sous}</div></div>`,`${out}/miniature-youtube.jpg`);
  await m.browser.close(); console.log(slug,"images ok");
}
rmSync(tmp,{recursive:true,force:true});
