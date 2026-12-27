// Lateral da Pop 110i (61405 e 61406), em mm na moto montada: uma peça só, da ponta do farol até embaixo do banco.
// Os pontos saíram do cruzamento de cinco fotos da peça solta (três de lado, uma de frente e uma de trás), com a câmera de cada foto achada pelo contorno.
import {Malha,grade,mix,contorno,suave} from './geo.mjs';
import {casco} from './casco.mjs';
import {antes} from './foto-pop110.mjs';
const J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m};
const seq=(k,a,b)=>Array.from({length:b-a+1},(_,i)=>k+(a+i));
const pts=s=>Object.fromEntries(s.trim().split(/\s*;\s*/).map(t=>{const [n,q]=t.trim().split(/\s+/);return [n,q.split(',').map(Number)]}));
/* Linhas, da de cima para a de baixo: T borda de cima, A primeira dobra, B e u o degrau fino, v e C a segunda faixa, D meio do campo, G dobra mole de baixo, E borda de baixo.
   Atrás: G segue reto até embaixo do banco, h é a dobra de baixo da asa, K-q1-Q a quina das facetas, f a borda de cima, s a dobra da aba e l a volta de baixo. */
const PONTOS=pts(`
   T0 1106,789,93; T1 1058,852,104; T2 989,900,137; T3 894,838,103; T4 795,782,50; T5 779,750,54; T6 752,714,55; T7 706,669,56; T8 658,625,57;
   A0 1136,742,69; A1 1094,782,111; A2 1040,824,147; A3 994,856,161; A4 940,842,134; A5 883,823,98; A6 819,791,45; B0 1125,727,73; B1 1071,765,105;
   B2 1016,799,131; B3 954,827,148; B4 894,810,121; B5 820,777,73; C0 1132,716,70; C1 1098,726,123; C2 1030,765,153; C3 984,787,169; C4 942,797,173;
   C5 883,759,160; C6 816,701,127; C7 770,659,109; C8 727,618,101; D2 1031,701,138; D3 987,718,151; D4 937,725,157; D5 865,676,143; D6 787,615,122;
   D7 726,576,111; G2 1106,717,122; G3 1062,692,134; G4 994,657,137; G5 882,600,123; G6 792,556,107; E1 1092,688,91; E2 1034,659,100; E3 978,630,102;
   E4 922,599,98; E5 894,576,95; E6 874,535,93; E7 860,491,84; M 842,445,68; F1 800,458,76; G7 730,533,103; G8 672,544,104; G9 582,572,101;
   G10 499,600,99; G11 431,620,94; V 757,472,69; w1 666,513,82; w2 571,555,94; w3 487,592,106; h1 673,501,94; h2 586,530,118; h3 504,557,140;
   J 438,572,146; K 406,573,159; q1 462,507,133; p1 485,509,127; Q 504,444,98; h5 308,602,157; z1 223,627,152; Z 196,655,146; s1 283,632,136;
   s2 363,610,140; f0 623,617,51; f1 576,645,30; f2 487,632,83; f3 402,627,108; f4 360,622,134; f5 296,651,134; F2 676,463,78; F3 594,454,88;
   F6 426,476,112; F5 352,507,128; F7 314,524,136; F8 260,589,154; q2 371,537,150; l2 682,461,69; l3 600,450,79; lq 506,438,89; l6 422,470,103;
   l5 346,505,119; l7 307,524,128; ux0 1127,724,72; vx0 1130,719,71; ux1 1079,753,111; vx1 1090,737,118; ux2 1020,789,138; vx2 1026,775,147; ux3 963,815,154;
   vx3 976,799,163; ux4 950,817,156; vx4 946,805,166; ux5 878,792,122; vx5 858,759,133; ux6 812,751,86; vx6 797,708,107; ux7 755,696,71; vx7 756,669,90;
   E0 1136,709,68; f6 203,678,134; fa 585,625,46; k4 924,600,76; k5 897,577,73; k6 877,536,71; k7 863,492,62`);
const FACES=`
   T0 A0 A1,T0 A1 A2 T1,T1 A2 A3 T2,T2 A3 A4 T3,T3 A4 A5,T3 A5 A6 T4,T4 A6 B5 T5,A0 B0 B1 A1,A1 B1 B2 A2,A2 B2 B3 A3,
   A3 B3 B4 A4,A4 B4 B5 A5,A5 B5 A6,B0 ux0 ux1 B1,ux0 vx0 vx1 ux1,vx0 C0 C1 vx1,B1 ux1 ux2 B2,ux1 vx1 vx2 ux2,vx1 C1 C2 vx2,B2 ux2 ux3 B3,
   ux2 vx2 vx3 ux3,vx2 C2 C3 vx3,B3 ux3 ux4,ux3 vx3 vx4 ux4,vx3 C3 C4 vx4,B3 ux4 ux5 B4,ux4 vx4 vx5 ux5,vx4 C4 C5 vx5,B4 ux5 ux6 B5,ux5 vx5 vx6 ux6,
   vx5 C5 C6 vx6,B5 ux6 ux7 T6 T5,ux6 vx6 vx7 ux7,vx6 C6 C7 vx7,T6 ux7 vx7 C7 T7,C7 C8 T8 T7,C1 G2 D2 C2,C2 D2 D3 C3,C3 D3 D4 C4,C4 D4 D5 C5,
   C5 D5 D6 C6,C6 D6 D7 C7,C7 D7 G8 C8,G2 G3 D3 D2,G3 G4 D4 D3,G4 G5 D5 D4,G5 G6 D6 D5,G6 G7 D7 D6,G7 G8 D7,T8 C8 G8 f0,
   f0 G8 G9 fa,fa G9 f1,f1 G9 G10 f2,f2 G10 G11 f3,f3 G11 s2 f4,f4 s2 s1 f5,f5 s1 Z f6,s2 G11 J K,s1 s2 K h5,Z s1 h5 z1,
   C0 E0 G2 C1,E0 E1 G2,G2 E1 E2 G3,G3 E2 E3,G3 E3 E4 G4,G4 E4 E5 G5,G5 E5 E6 G6,G6 E6 E7 G7,G7 E7 M F1,G7 F1 V,
   G7 V w1 G8,G8 w1 w2 G9,G9 w2 w3 G10,G10 w3 G11,V h1 w1,w1 h1 h2 w2,w2 h2 h3 w3,w3 h3 J G11,V F2 h1,h1 F2 F3 h2,
   h2 F3 p1 h3,h3 p1 J,F3 Q p1,K J p1 q1,q1 p1 Q,K q1 q2 h5,q1 Q F6,q1 F6 F5 q2,q2 F5 F7,q2 F7 F8 h5,
   h5 F8 z1,V F2 l2,F2 F3 l3 l2,F3 Q lq l3,Q F6 l6 lq,F6 F5 l5 l6,F5 F7 l7 l5,F7 F8 l7,E4 k4 k5 E5,E5 k5 k6 E6,
   E6 k6 k7 E7`.trim().split(/\s*,\s*/).map(f=>f.split(' '));
const uv=q=>{const [x,y]=antes(q);return [x,1100-y]};
let casca;
function lado110(){
  if(casca)return casca;
  const p=structuredClone(PONTOS),cantos={};
  for(const k of ['T0','T2','A0','B0','C0','E0','M','V','T4','T5','Z','f6','f1','fa','k4','k7'])cantos[k]=9;
  Object.assign(cantos,{E1:0,Q:3,K:3,G11:1.6,F7:2.4,A3:3,C4:2,B3:2,E5:.4,F1:9});
  const lado=casco({pontos:p,faces:FACES,nivel:4,aba:4,fio:.8,fora:()=>[.1,.1,1],uv,cantos,vincos:[[seq('A',0,4),3.4],[['A4','A5','A6'],2.4],[seq('B',0,5),3.2],[seq('ux',4,6),2.4],[seq('vx',4,6),2.4],[seq('C',0,7),3.2],
    [seq('G',2,6),1.6],[['G6','G7','G8','G9','G10','G11'],3],[['V','w1','w2','w3','G11'],3.2],[['E4','E5','E6','E7','M'],2.6],[['V','h1','h2','h3','J','K'],3.2],[['K','h5','z1'],3],[['K','q1','Q'],3],
    [['s2','s1','Z'],2.8],[['G11','s2'],2],[['V','F2','F3','Q','F6','F5','F7','F8'],3],[['T5','T6','T7','T8'],1.6],[['T2','A3'],2.6]]});
  return casca=lado;
}
/* ---------- Encaixe da seta: moldura baixa em volta do buraco, mais alta na frente. Contorno medido na peça solta ---------- */
const HEX=[[961,707],[988,746],[1036,754],[1058,721],[1046,679],[1007,670],[971,686]],ARO=contorno(HEX.flatMap((p,i)=>{const q=HEX[(i+1)%7];return [.16,.5,.84].map(t=>[mix(p[0],q[0],t),mix(p[1],q[1],t)])}),2),MEIO=[1012,713];
function altura([x,y]){
  const {v,t}=lado110();let z=-1e9;
  for(const [a,b,c] of t){const [p,q,r]=[v[a],v[b],v[c]],d=(q[1]-r[1])*(p[0]-r[0])+(r[0]-q[0])*(p[1]-r[1]);if(!d)continue;
    const i=((q[1]-r[1])*(x-r[0])+(r[0]-q[0])*(y-r[1]))/d,j=((r[1]-p[1])*(x-r[0])+(p[0]-r[0])*(y-r[1]))/d;if(i>=0&&j>=0&&i+j<=1)z=Math.max(z,i*p[2]+j*q[2]+(1-i-j)*r[2])}
  return z;
}
/* Boca da moldura: na frente ela sobe até a borda da lente da seta (z 153); atrás fica perto da chapa, embaixo da carcaça preta */
const BOCA=[[1013,752.5],[1042,719],[1023.5,683],[988,682],[970,716],[987,746]];
function boca(q){
  const d=[q[0]-MEIO[0],q[1]-MEIO[1]];let k=1;
  for(let i=0;i<6;i++){const a=BOCA[i],b=BOCA[(i+1)%6],e=[b[0]-a[0],b[1]-a[1]],w=[a[0]-MEIO[0],a[1]-MEIO[1]],D=d[0]*e[1]-d[1]*e[0],t=(w[0]*e[1]-w[1]*e[0])/D,s=(w[0]*d[1]-w[1]*d[0])/D;if(t>0&&s>=-1e-6&&s<=1+1e-6)k=t}
  const p=[MEIO[0]+d[0]*k,MEIO[1]+d[1]*k],z=altura(p)+3;return [...p,mix(z,Math.max(z,153),suave(1000,1022,p[0]))];
}
/* Ponto da boca na direção do ponto p da lente, um pouco para dentro */
export function bocaSeta(p){const b=boca([MEIO[0]+(p[0]-MEIO[0])*3,MEIO[1]+(p[1]-MEIO[1])*3]);return [mix(b[0],MEIO[0],.05),mix(b[1],MEIO[1],.05),b[2]-2]}
function moldura(){
  const n=ARO.length;
  return grade((s,t)=>{const q=ARO[Math.round((1-t)*n)%n],b=boca(q),v=(k,h)=>{const x=mix(q[0],b[0],k),y=mix(q[1],b[1],k),z=altura([x,y]);return [x,y,z+h]},alto=b[2]-altura(b);
    return [()=>v(-.08,-3),()=>v(0,.3),()=>v(.3,mix(0,alto,.42)),()=>v(.6,mix(0,alto,.76)),()=>v(.9,alto*.98),()=>b,()=>[mix(b[0],MEIO[0],.05),mix(b[1],MEIO[1],.05),b[2]-1.5],()=>[mix(b[0],MEIO[0],.1),mix(b[1],MEIO[1],.1),altura(b)-20],()=>[mix(b[0],MEIO[0],.16),mix(b[1],MEIO[1],.16),altura(b)-22],()=>[mix(b[0],MEIO[0],.52),mix(b[1],MEIO[1],.52),altura(b)-22],()=>[mix(b[0],MEIO[0],.54),mix(b[1],MEIO[1],.54),altura(b)-30]][Math.round(s*10)]()},10,n);
}
export function lateral110(){
  const p=PONTOS,lado=lado110();
  /* volta de cima do pescoço, até a emenda no meio da moto */
  const q=Object.fromEntries(['T4','T5','T6','T7','T8'].map(k=>[k,p[k]])),g=[];
  for(let i=4;i<9;i++){const t=p['T'+i];q['m'+i]=[t[0]+6,t[1]+7,t[2]*.55];q['n'+i]=[t[0]+8,t[1]+10,.6];if(i<8)g.push(['T'+i,'T'+(i+1),'m'+(i+1),'m'+i],['m'+i,'m'+(i+1),'n'+(i+1),'n'+i])}
  const volta=casco({pontos:q,faces:g,nivel:3,aba:3,fio:.8,fora:()=>[-.6,1,.2],uv:()=>[0,0],cantos:{T4:9,T5:9,T8:9,m4:1,m8:1,n4:9,n8:9},vincos:[]});
  const pe=moldura();pe.uv=pe.v.map(uv);
  /* o encaixe da seta é fundo: a chapa abre dentro da moldura, e o fundo tem o furo do fio */
  const quanto=([x,y])=>{let k=1;for(let i=0;i<6;i++){const a=BOCA[i],b=BOCA[(i+1)%6],o=(b[0]-a[0])*(MEIO[1]-a[1])-(b[1]-a[1])*(MEIO[0]-a[0]);k=Math.min(k,((b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]))/o)}return k};
  const chapa=new Malha(),k=lado.v.map(q=>q[2]>60?quanto(q):-1),fica=lado.t.filter(t=>t.some(i=>k[i]<=0)),beira=new Set(fica.flat().filter(i=>k[i]>0));
  chapa.uv=lado.uv;chapa.t=fica;chapa.v=lado.v.map((q,i)=>{if(!beira.has(i))return q;const e=.97/(1-k[i]),p=[MEIO[0]+(q[0]-MEIO[0])*e,MEIO[1]+(q[1]-MEIO[1])*e];return [...p,altura(p)]});
  return J(chapa,volta,pe);
}
