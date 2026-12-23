// Petite musique originale (ukulele, basse, shaker), calculee ici : musique.mjs <sortie.wav> <secondes> <graine>
import { writeFileSync } from "node:fs";
const [o,d,g]=process.argv.slice(2), S=44100, D=+d, N=Math.round(S*D), L=new Float32Array(N), R=new Float32Array(N), q=+g;
let z=1234+q*77; const rnd=()=>((z=(z*1664525+1013904223)>>>0)/2**32)*2-1;
const bpm=[108,112,104][q%3], b=60/bpm, ton=[0,2,-3][q%3], hz=n=>261.63*2**((n+ton)/12);
const acc=[[0,4,7,12],[9,12,16,21],[5,9,12,17],[7,11,14,19]], bas=[0,-3,5-12,7-12], mel=[[12,16,19,16],[12,16,21,19],[17,16,12,14],[14,19,17,14]];
function corde(t,f,v,p,decl){const s=Math.floor(t*S),P=S/f,M=Math.floor(P),fr=P-M,B=new Float32Array(M+2);for(let i=0;i<B.length;i++)B[i]=rnd();for(let k=0;k<2;k++)for(let i=1;i<B.length;i++)B[i]=(B[i]+B[i-1])/2;let w=0;const n=Math.min(N-s,Math.floor(S*decl*3));for(let i=0;i<n;i++){const a=B[w%B.length],c=B[(w+1)%B.length],y=(1-fr)*a+fr*c;B[w%B.length]=0.5*(a+c)*0.996;w++;const e=y*v*Math.exp(-i/S/decl)*Math.min(1,i/60);L[s+i]+=e*(1-p);R[s+i]+=e*(1+p)}}
function basse(t,f,v){const s=Math.floor(t*S),n=Math.min(N-s,Math.floor(S*.5));for(let i=0;i<n;i++){const y=Math.sin(2*Math.PI*f*i/S)*v*Math.exp(-i/S/.22)*Math.min(1,i/200);L[s+i]+=y;R[s+i]+=y}}
function shaker(t,v){const s=Math.floor(t*S),n=Math.min(N-s,2600);let p=0;for(let i=0;i<n;i++){const x=rnd(),y=(x-p)*v*Math.exp(-i/500)*Math.min(1,i/200);p=x;L[s+i]+=y*.8;R[s+i]+=y*1.2}}
for(let m=0;m*4*b<D-.3;m++){const c=m%4,t=m*4*b;for(const [x,v,up] of [[0,.26,0],[1,.17,0],[1.5,.13,1],[2.5,.15,1],[3,.2,0],[3.5,.12,1]])(up?[...acc[c]].reverse():acc[c]).forEach((n,i)=>{const u=t+x*b+i*.012;if(u<D-.2)corde(u,hz(n),v,-.25,.45)});
for(const x of [0,2])if(t+x*b<D-.2)basse(t+x*b,hz(bas[c]+(x?7:0))/2,.24);for(let x=0;x<8;x++)if(t+x*b/2<D-.1)shaker(t+x*b/2,x%2?.05:.025);
if(m>=1)mel[c].forEach((n,i)=>{const u=t+[0,1.5,2.5,3][i]*b;if(u<D-.3&&(m+i+q)%5)corde(u,hz(n+12),.16,.35,.35)})}
let pk=0;for(let i=0;i<N;i++){const f=Math.min(1,(N-i)/S/.8);L[i]*=f;R[i]*=f;pk=Math.max(pk,Math.abs(L[i]),Math.abs(R[i]))}
const B=Buffer.alloc(44+N*4);B.write("RIFF",0);B.writeUInt32LE(36+N*4,4);B.write("WAVEfmt ",8);B.writeUInt32LE(16,16);B.writeUInt16LE(1,20);B.writeUInt16LE(2,22);B.writeUInt32LE(S,24);B.writeUInt32LE(S*4,28);B.writeUInt16LE(4,32);B.writeUInt16LE(16,34);B.write("data",36);B.writeUInt32LE(N*4,40);for(let i=0;i<N;i++){B.writeInt16LE(L[i]/pk*29000|0,44+i*4);B.writeInt16LE(R[i]/pk*29000|0,46+i*4)}writeFileSync(o,B);
