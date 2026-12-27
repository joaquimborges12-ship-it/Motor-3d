// Traseira da Biz 125 de 2018 em diante (33700, 33600 e 33650): lanterna e piscas numa peça só de vidro, tampa em cima dela, alça e carcaça preta, em mm na moto montada.
// Os cantos do vidro saíram de três fotos da peça solta resolvidas junto com as fotos oficiais (erro de 1 a 3 mm).
import {fina} from './frente-biz25.mjs';
import {Malha,sub,norma,uni,cruz,mix,lim,curva,grade,tubo,placa,contorno} from './geo.mjs';
const K=(s,f)=>[s.split(' '),f],DOIS=[1,-1];
const C={T0:[-289,795,0],T1:[-249,788,53],W:[-192,741,72],V:[-187,738,78],P:[-149,718,159],G:[-156,675,135],H:[-171,663,89],J:[-206,713,62],B0:[-214,708,0]};
const txt=o=>Object.entries(o).map(([k,v])=>k+' '+v.map(x=>+x.toFixed(1)).join(',')).join(';');
/* ---------- Vidro ---------- */
export const lenteTras=()=>fina(txt({...C,t:[-279,793,27],n0:[-253,752,0],n:[-243,750,38],b:[-212,709.5,33],m:[-179,704,112],u0:[-262,805,0],u:[-250,803,28],u1:[-229,797,54],F:[-222,789,63]}),
 'T0 t n n0,t T1 W n,n0 n b B0,n W J b,W V m J,V P G m,m G H J,T0 t u u0,t T1 u1 u,T1 F u1,T1 W F',
 [K('T0 t T1',4),K('T1 W',3),K('W J',1.4)],{T1:3,W:2.5,V:2.5,P:2.5,G:1.2,H:3,J:2.2,F:3,u1:3},{espelha:true,aba:5,fora:()=>[-1,.1,.2]});
/* ponto da frente do vidro do meio: u de -1 a 1 na largura, v de 0 (em cima) a 1 (embaixo) */
const cv=l=>[0,1,2].map(k=>curva(l.map(([t,p])=>[t,p[k]]))),MEIO=cv([[0,C.T0],[.5,[-252,751.5,0]],[1,C.B0]]),LADO=cv([[0,C.T1],[.62,C.W],[1,C.J]]);
const noMeio=(u,v,f=0)=>{const a=Math.abs(u),c=MEIO.map(g=>g(v)),l=LADO.map(g=>g(v)),k=a**1.45;return [mix(c[0],l[0],k)+f,mix(c[1],l[1],k),l[2]*u]};
/* Fundo vermelho em gomos compridos que acompanham a curva da borda de cima */
const degrau=v=>{if(v<.3)return 1.5+v*4;const d=(v-.3)/.7*3,f=d-Math.floor(d);return f<.85?3.4*(f/.85):3.4*(1-f)/.15};
export const lanterna=()=>{const m=grade((s,t)=>noMeio((s*2-1)*.95,mix(.03,.98,t),7+degrau(t)),60,150);m.uv=m.v.map(([,y,z])=>[(z+80)/160,(y-706)/98]);return m};
/* fecha o fundo por cima e pelos lados, embaixo da faixa clara */
export const lanternaDentro=()=>{const m=new Malha();m.junta(grade((s,t)=>{const p=noMeio((s*2-1)*.95,.03,8);return [p[0]+30*t,p[1]+5*t,p[2]]},50,4));return m};
/* prateleira preta entre a tampa e a lateral pintada */
const PRATELEIRA=[[[-236,789,54],[-181,789,65],[-92,790,75]],[[-192,758,74],[-131,750,104],[-60,742,118]]];
export const ladosLanterna=()=>{const m=new Malha(),L=PRATELEIRA.map(l=>[0,1,2].map(k=>curva(l.map((p,i)=>[i/2,p[k]]))));for(const s of DOIS)m.junta(grade((a,b)=>L[0].map((g,k)=>mix(g(a),L[1][k](a),b)*(k===2?s:1)),16,4));m.junta(placa([[-190,748,1],[-130,748,1],[-130,790,1],[-205,790,1]],-50,50));for(const s of DOIS)m.junta(grade((a,b)=>{const p=[-186,mix(790,742,b),mix(54,60,b)],q=[-92,mix(770,704,b),mix(101,99,b)];return [0,1,2].map(k=>mix(p[k],q[k],a)*(k===2?s:1))},8,6)).junta(grade((a,t)=>{const p=noMeio(s*mix(.945,.985,t),mix(.02,.97,a),mix(8,14,t));return [p[0]+26*t,p[1]+2*t,p[2]]},50,6));return m};
/* faixa clara em V no alto do vidro */
export const faixaV=()=>grade((a,b)=>noMeio((a*2-1)*.93,mix(.2,.29,b),2.5),40,3);
/* As duas lanças claras que entram do pisca para dentro do vermelho */
export const lancas=()=>{const m=new Malha();for(const s of DOIS)m.junta(grade((a,b)=>{const u=mix(.99,.5,a),h=(1-a)**.8*.13,v=.73+(b-.5)*2*h;return noMeio(s*u,v,3+7*Math.abs(b-.5)*2*(1-a))},24,8));return m};
/* ---------- Pisca: plano do vidro, moldura preta fina, faixa lisa, serrilha de cima e refletor em quadros ---------- */
const plano=(()=>{const a=C.V,n=cruz(sub(C.P,a),sub(C.H,a));return (y,z,f=0)=>[a[0]-(n[1]*(y-a[1])+n[2]*(z-a[2]))/n[0]+f,y,z]})();
const entre=(p,q,y)=>mix(p[2],q[2],lim((y-p[1])/(q[1]-p[1]))),zFora=y=>(y>C.P[1]?entre(C.P,C.V,y):y>C.G[1]?entre(C.G,C.P,y):entre(C.H,C.G,y))-2.5;
const zBeira=y=>(y>C.J[1]?mix(C.J[2],C.V[2],Math.min(1,(y-C.J[1])/(C.V[1]-C.J[1]))):entre(C.H,C.J,y))+2;
const yTopo=z=>mix(C.V[1],C.P[1],(z-C.V[2])/(C.P[2]-C.V[2]));
export const refletorTras=()=>{const m=new Malha(),Y=[671,682,694,706,718];
  for(let j=0;j<4;j++)for(let i=0;i<5;i++)m.junta(grade((a,b)=>{const y=mix(Y[j],Y[j+1],b),d=zBeira(y),e=mix(d,Math.max(d,zFora(y)),(i+a)/5),yy=Math.min(y,yTopo(e)-5);return plano(yy,e,5+1.6*Math.sin(Math.PI*a)+8*Math.sin(Math.PI*b)**.8)},8,10));
  return m};
export const serrilha=()=>grade((a,b)=>{const z=mix(80,154,a);return plano(yTopo(z)-1.5-6*b,z,5+3*b+.8*Math.sin(a*30*Math.PI*2))},240,2);
export const lampadasPisca=()=>{const m=new Malha();for(const [y,z] of [[701,117],[689,120]])m.junta(grade((a,b)=>{const g=b*2*Math.PI,h=a*Math.PI/2;return plano(y+3*Math.cos(h)*Math.sin(g),z+6*Math.cos(h)*Math.cos(g),13-4*Math.sin(h))},8,24));return m};
export const contornoPisca=()=>{const o=['V','P','G','H'].map(k=>C[k]),c=[0,1,2].map(k=>o.reduce((s,p)=>s+p[k],0)/4),q=o.map(p=>{const d=sub(c,p),n=norma(d);return p.map((x,k)=>x+d[k]/n*5+(k?0:4))});return tubo([...q,plano(712,68,4)],1.4,{lados:8,passo:4,fecha:true})};
/* ---------- Tampa em cima da lanterna: facetada em seta, com a borda de trás em V e o bisel ---------- */
export const tampaRabeta=()=>fina('r0 -274,800,0;r 0,0,0;r1 -238,793,55;k0 -270,809,0;k1 -237,803,57;a0 -200,824,0;a1 -186,818,60;c0 -110,831,0;c1 -105,826,66;s1 -180,791,66;c2 -92,794,76'.replace('r 0,0,0;',''),
 'r0 r1 k1 k0,k0 k1 a1 a0,a0 a1 c1 c0,k1 s1 a1,r1 s1 k1,a1 s1 c2 c1',[K('k0 k1',2.6),K('k1 a1 c1',2.2),K('k1 s1',.6),K('r0 k0 a0',1.6),K('s1 a1',.5)],{r1:3,k1:1.5,c2:2,s1:1},{espelha:true,meio:.7,aba:5,fora:()=>[-.2,1,.1]});
/* ---------- Alça: lâmina larga e chata, deitada para fora, com a face de cima lisa e a beirada de fora em pé ---------- */
const ALCA=[[0,[-181,829,101]],[.08,[-165,825,106]],[.28,[-118,808,121]],[.42,[-86,793,131]],[.62,[-35,776,143]],[.82,[10,757,152]],[1,[40,743,156]]];
export function alca(){const m=new Malha(),c=[0,1,2].map(k=>curva(ALCA.map(([t,p])=>[t,p[k]]))),w=curva([[0,7],[.06,11.5],[.3,14],[.55,18],[.8,17],[.95,9],[1,3]]),h=curva([[0,4],[.1,5.5],[.5,6.5],[.85,6],[1,2.5]]),g=curva([[0,.75],[.3,.6],[.6,.42],[1,.35]]);
  for(const s of DOIS){m.junta(grade((u,v)=>{const a=v*2*Math.PI,q=x=>Math.sign(x)*Math.abs(x)**.42,A=w(u)*q(Math.cos(a)),B=h(u)*q(Math.sin(a))+(Math.sin(a)>0?1.2*Math.sin(a):0),t=g(u);return [c[0](u)+B*.28,c[1](u)-A*Math.sin(t)+B*Math.cos(t),s*(c[2](u)+A*Math.cos(t)+B*Math.sin(t))]},90,64,{tampa:true}));
    m.junta(grade((u,v)=>{const a=v*2*Math.PI,k=Math.min(1,u*2.6),p=[mix(-140,-166,k*(2-k)),mix(814,798,k*(2-k)),mix(112,0,u)],l=mix(30,9,k*(2-k)),e=mix(4,7,k);return [p[0]+l*Math.cos(a),p[1]+e*Math.sin(a),s*p[2]]},36,28))}
  return m}
/* ---------- Carcaça preta: sai do contorno do vidro e corre por baixo da lateral pintada até sumir ---------- */
export const carcaca=()=>fina(txt({p0:[-184,738,77],p1:[-146,718,158],p2:[-153,675,134],p3:[-168,663,89],p4:[-203,712,62],e0:[-186,756,64],e1:[-108,706,112],f:[-40,655,129],f2:[-70,650,118],b1:[-140,648,94],c0:[-211,706,0],cm:[-209,707,33],d0:[-189,690,0],d1:[-185,690,45],g0:[-162,646,0],g1:[-154,646,50],u1:[-134,643,74],u2:[-68,645,92],u3:[-38,647,108]}),
 'p0 p1 e1 e0,p1 f e1,p1 p2 f,p2 p3 b1 f2,p2 f2 f,c0 cm d1 d0,cm p4 d1,d0 d1 g1 g0,d1 p4 p3,d1 p3 b1 g1,b1 f2 u2 u1,f2 f u3 u2,g1 b1 u1',
 [K('p1 f',3),K('p0 p1 p2 p3 p4 cm c0',3),K('p3 b1',1.4),K('b1 f2 f',1.4),K('d0 d1',1.4)],{f:3,p1:3,p2:2,p3:3,e0:3,p0:3,p4:2,g1:1},{espelha:true,aba:5,fora:()=>[-.6,-.1,1]});
export const olhoGato=()=>placa(contorno([[-34,-12.5,1],[34,-12.5,1],[34,12.5,1],[-34,12.5,1]],2),0,4,{ch:1.2}).move(([z,b,c])=>[-175-c*.87-b*.55,669+b*.85-c*.4,z]);
