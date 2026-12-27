// Carenagem do farol (o "bico") das Bros 150, feita a partir das gaiolas de pontos-bros150.mjs.
import {casco} from './casco.mjs';
import {Malha,grade,mix,tubo,torno,curva} from './geo.mjs';
import * as G from './pontos-bros150.mjs';
export const le=s=>Object.fromEntries(s.trim().split(/\s*;\s*/).map(t=>{const [n,q]=t.trim().split(/\s+/);return [n,q.split(',').map(Number)]}));
const lados=s=>s.trim().split(/\s*,\s*/).map(f=>f.split(' '));
/* O computador alisa a gaiola e com isso a superfície encolhe. Aqui os pontos são empurrados até a peça lisa passar por cima das medidas. */
export function justa(g,o,voltas=4,livres=[]){
  const alvo=typeof g.p==='string'?le(g.p):g.p,faces=lados(g.f),pontos=structuredClone(alvo),nomes=Object.keys(alvo);
  for(let i=0;i<voltas;i++){const b=casco({pontos,faces,...o,nivel:3}).base;nomes.forEach((n,k)=>{if(!livres.includes(n))for(let c=0;c<3;c++)pontos[n][c]+=(alvo[n][c]-b[k][c])*.8})}
  return casco({pontos,faces,...o});
}
const v=(s,f)=>[s.split(' '),f];
export function bico03(){
  const p=le(G.bico03.p);
  const m=justa(G.bico03,{espelha:true,nivel:4,aba:4,fio:.8,fora:()=>[1,.2,.25],uv:q=>q.slice(0,2),
    vincos:[v('p43 p42 p41 p40',2.6),v('p03 p13 p23 p33 p43',.45),v('p43 q F1',2),v('F1 F15 F2 f2 F3',1.6),v('F2 G1 G2 K5',1.2),v('F2 L2 H',1.8)],
    cantos:{O1:1.6,O2:1.6,S:2.2,L2:2,K0:2,H:2,W1:1,F1:.8,F2:1.2,ov:1}},4,['K4','K5','K6','K7','K3','G2','e0','p03']);
  /* lâmina de baixo, que liga as duas pernas */
  const a=p.W2,b=p.K7,z0=mix(a[2],b[2],.5)+3,cx=mix(a[0],b[0],.5)-3,cy=mix(a[1],b[1],.62);
  m.junta(grade((s,t)=>{const g=t*Math.PI*2,z=mix(-z0,z0,s),x=Math.cos(g)*6.5,y=Math.sin(g)*9;return [cx+x*.88+y*.48,cy-x*.48+y*.88,z]},24,28));
  /* pino do meio e orelha do parafuso */
  m.junta(tubo([[p.W0[0]-4,p.W0[1]+4,0],[cx,cy+4,0]],1.7,{lados:10,passo:6}));
  const o=[mix(p.F3[0],p.W0[0],.45)-1,mix(p.F3[1],p.W0[1],.45),0];
  m.junta(torno(o,[.82,-.57,0],[[9,-3],[9,2],[8,3.2],[4,3.2],[4,-3]],28));
  return [m,o];
}
/* Vidro da 2003: segue a boca do farol, com a face um pouco abaulada. Fileiras de cima para baixo em mm */
export function vidro03(){
  const p=le(G.bico03.p),L={c:[],a:[],b:[],e:[]};
  for(let i=0;i<6;i++){const s=i/5,e=mix(-.01,1.01,s),q=(A,B)=>A.map((x,k)=>mix(x,B[k],e)),bar=Math.sin(Math.PI*s);
    const c=q(p.ov,p.O3),l=q(p.O1,p.O2),t=q(p.ot1,p.o2);
    L.c.push([c[0]-2+bar*7,c[1],0]);L.a.push([mix(c[0],t[0],.9)-2+bar*6.6,t[1],25]);L.b.push([l[0]-2+bar*5.2,l[1],49]);L.e.push([l[0]-3+bar*3.4,mix(l[1],mix(p.O1[1],p.O2[1],.5),.04),l[2]+1])}
  return L;
}
/* Tampa lateral de trás da 2003: a aba que entra embaixo do banco, o canal, a quina ao longo da peça e o painel de baixo */
export const tampaLateral03=()=>justa(G.tampa03,{nivel:4,aba:4,fio:.8,fora:()=>[.05,.1,1],uv:q=>q.slice(0,2),
  vincos:[v('T A1 F1 F2',2),v('F3 F4 R1',2),v('G1 G2 G3 G4',.8),v('C0 C1 C2 C3 C4',1.3),v('C1 D1 D2 D3',.4)],
  cantos:{T:1.6,A1:2,A2:2,A5:2,F2:2,F3:2,A6:2,R0:2.4,R1:2,R2:2.4,V:1.3,N1:.8,N2:.8,B4:.6}},4,['G5','C5','B5']);
/* Carenagem do farol de 2009 a 2012: cúpula cheia que emenda nas pernas numa curva só, fresta fina de cada lado e a aba de baixo da perna, com a ponta para trás */
export function bico09(){
  const p=le(G.bico09.p);
  const m=justa(G.bico09,{espelha:true,nivel:4,aba:5,fio:.8,fora:()=>[1,.2,.25],uv:q=>q.slice(0,2),
    vincos:[v('N d1 d2 K',2),v('c1 c2',.5),v('c2 c3 K',1)],
    cantos:{T:1,S:1,N:3,A:1.6,Q3:1.4,ft:2.4,fi:1.3,fo:1.3,p42:.6,M:.6,K:1}},4,['K','K4','I3','p42','M','T']);
  return m;
}
/* Vidro de 2009: fileiras de cima para baixo, com a beira acompanhando a perna por dentro */
export function vidro09(V,F){
  const p=le(G.bico09.p),x=curva([p.p42,p.I1,p.I2,p.I3,p.K].map(q=>[-q[1],q[0]])),z=curva([p.p42,p.I1,p.I2,p.I3,p.K].map(q=>[-q[1],q[2]])),L={c:V.c.map(q=>F(...q,0)),a:[],b:[],e:[]};
  V.e.forEach((q,i)=>{const [,y]=F(...q),e=[x(-y)-2.5,y,z(-y)-1],c=L.c[i],o=F(...q)[0];L.e.push(e);
    for(const [k,f] of [['a',.31],['b',.64]]){const g=F(...V[k][i]);L[k].push([mix(c[0],e[0],(g[0]-c[0])/(o-c[0])),g[1],e[2]*f])}});
  return {...L,lampada:F(...V.lampada).slice(0,2),y0:V.y0};
}
/* Aba do tanque de 2009 a 2012, com a ponta de trás em rabo de peixe. fora(x,y,z): z mínimo naquele lugar, para não entrar no tanque */
export function aba09({uv,minimo,recuo=0,...o}){
  const g={f:G.aba09.f,p:Object.fromEntries(Object.entries(le(G.aba09.p)).map(([n,[x,y,z]])=>[n,[x,y,Math.max(z,minimo(x,y,z))]]))};
  const m=justa(g,{nivel:4,aba:5,fio:.8,fora:()=>[.1,.1,1],uv,
    vincos:[v('c1 c2 c3 c4 c5',1),v('c5 c6 c7 c8',1),v('h6 h7 h9 h10 A11',1.4),v('A7 h7',1)],
    cantos:{A0:1.6,A1:1.4,A11:1.4,B7:1.2,B13:1.4,B14:1.2,V1:.8,V4:1,V5:.8,A8:.8,B10:.4},...o},4,['c1','B6','B8','B14','B12','A1','V5']);
  return recuo?m.move(([x,y,z])=>[x,y,z-recuo]):m;
}
