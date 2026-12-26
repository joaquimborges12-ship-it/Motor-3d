// Moto que já está pronta na área Carenagens: lê o modelo do site, tira peso e acha sozinho os contornos e vincos de cada plástico.
import {readFileSync} from 'fs';
import {inflateRawSync} from 'zlib';
import {MeshoptSimplifier as MS} from 'meshoptimizer';
import {Malha,sub,cruz,uni,dot,norma,soma,tubo} from '../../carenagens/gerador/geo.mjs';
import {J,poda} from './comum.mjs';
await MS.ready;
/* Lista de {id,mat,m}: pontos iguais já soldados, em mm da moto */
export function abreMoto(arquivo){
  const c={};new Function('window',readFileSync(new URL('../../'+arquivo,import.meta.url),'utf8'))(c);const D=Object.values(c.CARENAGENS)[0],b=inflateRawSync(Buffer.from(D.bin,'base64'));
  const le=(onde,q,n,L,Tipo)=>{const t=q*n,u=new Uint8Array(t*L);for(let i=0;i<t;i++)for(let k=0;k<L;k++)u[i*L+k]=b[onde+k*t+i];const d=new Tipo(u.buffer),o=new Tipo(t);for(let k=0;k<n;k++){let a=0;for(let i=0;i<q;i++){a+=d[k*q+i];o[i*n+k]=a;a=o[i*n+k]}}return o};
  return D.pecas.map(p=>{const q=le(p.p,p.n,3,2,Int16Array),ix=le(p.i,p.t,1,p.w,p.w===2?Uint16Array:Uint32Array),m=new Malha(),chave=new Map(),novo=[];
    for(let i=0;i<p.n;i++){const k=q[i*3]+','+q[i*3+1]+','+q[i*3+2];if(!chave.has(k))chave.set(k,m.ponto([q[i*3]/20+660,q[i*3+1]/20+560,q[i*3+2]/20]));novo.push(chave.get(k))}
    for(let i=0;i<p.t;i+=3){const f=[novo[ix[i]],novo[ix[i+1]],novo[ix[i+2]]];if(f[0]!==f[1]&&f[1]!==f[2]&&f[0]!==f[2])m.t.push(f)}return {id:p.id,mat:p.mat,m}});
}
/* Menos triângulos, sem sair mais que `erro` mm da forma */
export function leve(m,erro=.5){
  const pos=new Float32Array(m.v.flat()),idx=new Uint32Array(m.t.flat()),esc=MS.getScale(pos,3),[r]=MS.simplify(idx,pos,3,0,erro/esc,[]),o=new Malha(),mapa=new Map(),v=i=>{if(!mapa.has(i))mapa.set(i,o.ponto(m.v[i]));return mapa.get(i)};
  for(let i=0;i<r.length;i+=3)o.t.push([v(r[i]),v(r[i+1]),v(r[i+2])]);return o;
}
/* Bordas soltas e quinas com mais de `ang` graus, emendadas em linhas; ficam só as que têm pelo menos `min` mm */
export function quinas(m,ang,min=60,ate=181){
  const ar=new Map(),n=m.t.map(([a,b,c])=>uni(cruz(sub(m.v[b],m.v[a]),sub(m.v[c],m.v[a]))));
  m.t.forEach((f,i)=>{for(let k=0;k<3;k++){const a=f[k],b=f[(k+1)%3],q=a<b?a+','+b:b+','+a;if(!ar.has(q))ar.set(q,[]);ar.get(q).push(i)}});
  const viz=new Map(),liga=(a,b)=>{for(const [x,y] of [[a,b],[b,a]]){if(!viz.has(x))viz.set(x,new Set());viz.get(x).add(y)}};
  const c1=Math.cos(ang*Math.PI/180),c2=Math.cos(Math.min(180,ate)*Math.PI/180);
  for(const [q,fs] of ar){const [a,b]=q.split(',').map(Number);if(fs.length===1){if(ate>180)liga(a,b);continue}const d=dot(n[fs[0]],n[fs[1]]);if(d<c1&&(ate>180||d>=c2))liga(a,b)}
  const linhas=[];while(true){let de=null;for(const [k,s] of viz)if(s.size){if(de===null||s.size===1)de=k;if(s.size===1)break}if(de===null)break;
    const l=[de];let a=de,ant=null;while(true){const s=viz.get(a);if(!s.size)break;let b=null,mel=-.2;for(const x of s){if(ant===null){b=x;break}const d=dot(uni(sub(m.v[a],m.v[ant])),uni(sub(m.v[x],m.v[a])));if(d>mel){mel=d;b=x}}if(b===null)break;s.delete(b);viz.get(b).delete(a);l.push(b);ant=a;a=b}
    if(l.length<2){viz.get(de).clear();continue}linhas.push(l.map(i=>m.v[i]))}
  const L=l=>l.reduce((s,p,i)=>i?s+norma(sub(p,l[i-1])):0,0);
  return linhas.map(l=>[L(l),l]).filter(x=>x[0]>=min).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
}
/* Junta as linhas de várias peças sem repetir: uma chapa tem duas bordas coladas, e só a primeira fica */
export function tracos(r=1.3,perto=7,min=60){
  const cel=new Map(),C=perto,k=p=>p.map(x=>Math.floor(x/C)),tem=p=>{const [a,b,c]=k(p);for(let x=-1;x<2;x++)for(let y=-1;y<2;y++)for(let z=-1;z<2;z++)for(const q of cel.get([a+x,b+y,c+z].join())||[])if(norma(sub(p,q))<perto)return true;return false};
  const denso=l=>{const o=[l[0]];for(let i=1;i<l.length;i++){const d=sub(l[i],l[i-1]),n=Math.max(1,Math.ceil(norma(d)/4));for(let j=1;j<=n;j++)o.push(soma(l[i-1],d,j/n))}return o};
  const alisa=l=>{for(let r=0;r<3;r++)l=l.map((p,i)=>!i||i===l.length-1?p:p.map((v,e)=>.5*v+.25*(l[i-1][e]+l[i+1][e])));return l};
  return linhas=>{const out=[];for(const l of linhas){let a=[],partes=[];for(const p of denso(l))if(tem(p)){if(a.length)partes.push(a);a=[]}else a.push(p);if(a.length)partes.push(a);
      for(const q of partes)if(q.length*4>=min){q.forEach(p=>{const c=k(p).join();if(!cel.has(c))cel.set(c,[]);cel.get(c).push(p)});out.push(poda(alisa(q),.35))}}
    return out.length?J(out.map(l=>tubo(l,r,{lados:5,passo:400}))):null}
}
