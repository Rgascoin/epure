// mixe.mjs <recette> : pose la voix et la musique sur le Reel -> court-lea.mp4
import { SORTIE, contenu } from "./commun.mjs";
import { execFileSync as x } from "node:child_process";
const s = process.argv[2], D = `${SORTIE}/${s}`, o = `${D}/court-lea.mp4`, c = contenu(s).court, T = c.reduce((a, b) => a + b.s, 0);
let t=0,f=[],a=[];c.forEach((p,i)=>{const w=`${D}/son/${i}c.wav`,d=+x("ffprobe",["-v","error","-show_entries","format=duration","-of","csv=p=0",w]),deb=i?.08:.05,k=Math.max(1,d/(p.s-deb-.08));if(k>1.2)throw Error(`phrase ${i} trop longue (${k.toFixed(2)})`);a.push("-i",w);f.push(`[${i+2}]aresample=48000,aformat=channel_layouts=mono,atempo=${k.toFixed(4)},adelay=${Math.round((t+deb)*1000)}[p${i}]`);t+=p.s});
f.push(`${c.map((_,i)=>`[p${i}]`).join("")}amix=inputs=${c.length}:normalize=0:duration=longest,highpass=f=90,acompressor=threshold=-20dB:ratio=3:attack=5:release=80:makeup=2,apad,atrim=0:${T},pan=stereo|c0=c0|c1=c0,asplit[v][k]`,`[1]aresample=48000,volume=-11dB[m]`,`[m][k]sidechaincompress=threshold=0.03:ratio=5:attack=15:release=250[n]`,`[v][n]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=7,aresample=48000[z]`);
x("ffmpeg",["-v","error","-y","-i",`${D}/court-muet.mp4`,"-i",`${D}/son/musique.wav`,...a,"-filter_complex",f.join(";"),"-map","0:v","-map","[z]","-c:v","copy","-c:a","aac","-b:a","192k","-t",String(T),"-movflags","+faststart",o]);
