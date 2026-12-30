// O que as sete partes da área "Freios e rodas" da Bros 160 usam: medidas de referência e formas repetidas.
// X para a frente, Y para cima, Z para a direita da moto, em milímetros. Versão ESDD com CBS (2018 em diante).
import {Malha,torno,cil,soma,uni,contorno,placa,dentro,circulo} from '../../carenagens/gerador/geo.mjs';
import Delaunator from '../../carenagens/gerador/node_modules/delaunator/index.js';
export const TAU=2*Math.PI,LD=[1,-1],Zd=[0,0,1],Ze=[0,0,-1];
export const J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m};
export const anel=(o,d,ri,re,a,b,ch=.6,n=48)=>torno(o,d,[[ri,a+ch],[ri+ch,a],[re-ch,a],[re,a+ch],[re,b-ch],[re-ch,b],[ri+ch,b],[ri,b-ch],[ri,a+ch]],n);
export const roda=(o,g,p)=>[o[0]+p[0]*Math.cos(g)-p[1]*Math.sin(g),o[1]+p[0]*Math.sin(g)+p[1]*Math.cos(g),p[2]];
/* Rodas */
export const CD=[1356,321,0],CT=[0,310,0],DZ=-54;
/* Bengala: t desce ao longo dela, o vai para a frente, z para a direita */
export const fa=[995,988],fb=[1200,574],fd=uni([fb[0]-fa[0],fb[1]-fa[1],0]),fn=[-fd[1],fd[0],0],cima=[-fd[0],-fd[1],0],T1=Math.hypot(fb[0]-fa[0],fb[1]-fa[1]);
export const F=(t,o=0,z=0)=>[fa[0]+fd[0]*t+fn[0]*o,fa[1]+fd[1]*t+fn[1]*o,z];
/* Pinça da frente: r se afasta do eixo da roda, q desce pelo disco. Lugar tirado da foto 22-50 do suplemento. */
const ap=3.32;export const er=[Math.cos(ap),Math.sin(ap),0],es=[-er[1],er[0],0];
export const Q=(r,q,z)=>[CD[0]+er[0]*r+es[0]*q,CD[1]+er[1]*r+es[1]*q,z],naQ=m=>m.move(p=>Q(...p));
/* Guidão, lado direito: x para a frente, y para cima, z para a ponta */
const bt=[842,1120,268],pt=[804,1112,388];export const dg=uni([pt[0]-bt[0],pt[1]-bt[1],pt[2]-bt[2]]);
const m0=soma(bt,dg,-58);export const lm=o=>soma(soma(soma(m0,dg,o[2]),[1,0,0],o[0]),[0,1,0],o[1]),naLm=m=>m.move(lm);
/* Relação: distância entre centros que fecha com 128 elos */
export const PASSO=12.7,ELOS=128,DC=48,DP=16,CZ=-64.4,PIN=[598.6,405.7],rc=DC*PASSO/TAU,rp=DP*PASSO/TAU;
/* Olhal de mangueira: anel no parafuso oco e gargalo até a borracha */
export function olhal(o,eixo,para,c=20){const d=uni(para);return J(torno(o,eixo,[[5.4,-5],[9.4,-5],[9.8,-4],[9.8,4],[9.4,5],[5.4,5]],56),cil(soma(o,d,8),soma(o,d,c),4,32),torno(soma(o,d,c-4),d,[[4,0],[6.6,1],[6.9,4],[6.4,7],[6.9,10],[6.4,13],[6.9,16],[6.4,20],[5.4,21]],44))}
export const sangrador=(o,d)=>torno(o,d,[[0,-9],[1.8,-9],[3.2,-6],[4,-5],[4,0],[5.8,0],[5.8,5.5],[3.4,6.2],[3,10],[3.8,11.4],[3.8,13],[2.8,15],[0,15]],18);
export const tampaSangrador=(o,d)=>J(torno(o,d,[[3.8,9],[5.2,9],[5.6,11],[5.2,17],[4,18.5],[0,18.5]],20));
/* Anel de borracha de seção redonda ou quadrada */
export const oring=(o,d,r,s=1.1,n=48)=>torno(o,d,Array.from({length:11},(_,i)=>[r+s*Math.cos(i/10*TAU),s*Math.sin(i/10*TAU)]),n);
export const plaquinha=(pts,passo,z0,z1,ch=1)=>placa(contorno(pts,passo),z0,z1,{ch});
/* Pista gasta do disco: funda, com riscos em volta e os furos abertos. zc = meio do disco */
export function pistaGasta(c,ri,ro,furos,zc){
  /* cinco sulcos largos em volta: seis anéis de pontos em cada um */
  const m=new Malha(),pts=[],h=[],n=30,N=200;for(let i=0;i<=n;i++){const r=ri+(ro-ri)*i/n;for(const [x,y] of circulo(c[0],c[1],r,N)){if(furos.some(f=>dentro([x,y],f)||f.some(q=>Math.hypot(q[0]-x,q[1]-y)<.7)))continue;pts.push([x,y]);h.push(1.3+.34*Math.cos(i/6*TAU))}}
  for(const f of furos)for(const p of f){pts.push(p);const r=Math.hypot(p[0]-c[0],p[1]-c[1]);h.push(1.3+.34*Math.cos((r-ri)/(ro-ri)*n/6*TAU))}
  const T=Delaunator.from(pts).triangles,o=pts.length;for(const s of [1,-1])pts.forEach((p,i)=>m.ponto([p[0],p[1],zc+s*h[i]]));
  for(let i=0;i<T.length;i+=3){const t=[T[i],T[i+1],T[i+2]],g=[0,1].map(e=>t.reduce((a,k)=>a+pts[k][e],0)/3),r=Math.hypot(g[0]-c[0],g[1]-c[1]);if(r<ri*.999||furos.some(f=>dentro(g,f)))continue;m.t.push([t[0],t[2],t[1]],t.map(k=>k+o))}
  for(const f of furos){const H=p=>1.3+.34*Math.cos((Math.hypot(p[0]-c[0],p[1]-c[1])-ri)/(ro-ri)*n/6*TAU),b=f.map(p=>m.ponto([p[0],p[1],zc+H(p)])),d=f.map(p=>m.ponto([p[0],p[1],zc-H(p)]));f.forEach((_,i)=>{const j=(i+1)%f.length;m.t.push([b[i],b[j],d[j]],[b[i],d[j],d[i]])})}
  return m}
/* Pontos da linha do meio de uma mangueira, do começo ao fim */
export function linhaDoMeio(p,n=24){const c=[];for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],d=p[i+1],e=p[i+2]||d;for(let j=0;j<12;j++){const t=j/12,t2=t*t,t3=t2*t;c.push([0,1,2].map(k=>.5*(2*b[k]+(d[k]-a[k])*t+(2*a[k]-5*b[k]+4*d[k]-e[k])*t2+(3*b[k]-a[k]-3*d[k]+e[k])*t3)))}}c.push(p.at(-1));
  const ac=[0];for(let i=1;i<c.length;i++)ac.push(ac[i-1]+Math.hypot(...c[i].map((x,k)=>x-c[i-1][k])));return Array.from({length:n},(_,q)=>{const d=q/(n-1)*ac.at(-1);let i=0;while(i<ac.length-2&&ac[i+1]<d)i++;const t=(d-ac[i])/((ac[i+1]-ac[i])||1);return c[i].map((x,k)=>Math.round((x+(c[i+1][k]-x)*t)*10)/10)})}

/* Normais certas da pista gasta: seguem a onda dos sulcos, sem depender dos triângulos */
export function alisaPista(p,c,ri,ro){const w=5*TAU/(ro-ri);for(let i=0;i<p.pos.length;i+=3){const x=p.pos[i]-c[0],y=p.pos[i+1]-c[1],r=Math.hypot(x,y),z=p.nor[i+2];if(Math.abs(z)<.7||r<ri+.3||r>ro-.3)continue;const k=.34*w*Math.sin(w*(r-ri)),n=Math.hypot(k,1);p.nor[i]=k*x/r/n;p.nor[i+1]=k*y/r/n;p.nor[i+2]=Math.sign(z)/n}}
