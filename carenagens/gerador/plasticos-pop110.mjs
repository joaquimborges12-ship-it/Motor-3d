// Carenagens da Pop 110i, em mm. Cada lado é uma peça só, da ponta do farol até embaixo do banco (61405 e 61406).
// As linhas da lateral saíram do cruzamento de três fotos (foto-pop110.mjs); os vincos foram conferidos na foto da peça solta.
import {tubo,torno,placa,caixa,grade,contorno,curva,Malha,mix,soma,lim,allen,suave} from './geo.mjs';
import {casco} from './casco.mjs';
import {vidro,espelho} from './farol.mjs';
import {S,corrige,antes} from './foto-pop110.mjs';
const TAU=2*Math.PI;
export const LD=[1,-1],J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m};
const seq=(k,a,b)=>Array.from({length:b-a+1},(_,i)=>k+(a+i));
/* 'nome x,y,z; nome x,y,z' vira a lista de pontos da gaiola */
export const pts=s=>Object.fromEntries(s.trim().split(/\s*;\s*/).filter(Boolean).map(t=>{const [n,q]=t.split(/\s+/);return [n,q.split(',').map(Number)]}));
export const faces=s=>s.split(',').map(f=>f.trim().split(' '));
export const trilho=l=>{const n=l.length-1,c=[0,1,2].map(e=>curva(l.map((p,i)=>[i/n,p[e]])));return s=>c.map(f=>f(s))};
export const uvLado=([x,y])=>[x,1100-y];

/* Linhas, da de cima para a de baixo: T borda de cima, A crista, B fundo do degrau, C crista de baixo, D meio do campo, G vinco comprido, E borda de baixo.
   Atrás: G segue até embaixo do banco, f é a borda de cima e h a crista da parte que tem o nome em relevo. */
export function lateral(){
  const p=pts(`
   T0 1064,829,104; T1 1030,851,113; T2 991,879,128; T3 916,821,112; T4 838,768,84; T5 832,741,84; T6 792,700,80; T7 742,649,78; T8 706,606,76;
   A0 1149,725,90; A1 1107,756,113; A2 1050,796,136; A3 997,833,160; A4 955,818,154; A5 899,794,128; A6 846,760,97;
   B0 1142,706,91; B1 1098,737,117; B2 1043,770,137; B3 963,807,150; B4 925,782,145; B5 846,745,104;
   C0 1149,694,89; C1 1118,698,127; C2 1060,732,143; C3 1008,757,154; C4 945,778,164; C5 915,744,157; C6 862,697,136; C7 806,642,117; C8 757,592,102;
   D2 1050,697,147; D3 990,690,151; D4 925,690,154; D5 872,646,146; D6 812,592,132; D7 752,552,117;
   G2 1096,680,138; G3 1040,649,139; G4 936,594,129; G5 865,555,119; G6 812,524,112;
   E1 1107,669,99; E2 1053,641,106; E3 999,610,112; E4 951,581,111; E5 921,560,102; E6 897,533,91; E7 881,497,80; M 862,418,64; F1 821,431,63;
   n4 893,842,0; n5 842,772,0; n6 796,714,0; n7 744,657,0; n8 706,614,0`);
  for(const k in p)p[k]=corrige(p[k]);
  /* Metade de trás, cruzada de novo nas fotos B, L e R já com as rodas na medida certa. G é a quina de cima do degrau, w o fundo dele, h a quina de baixo, que chega em K; de K o vinco desce até Q.
     s é o degrau embaixo do banco, f a borda de cima e l a aba que vira para dentro. */
  Object.assign(p,pts(`T8 668,622,66; G7 725,534,97; G8 682,541,102; G9 588,568,106; G10 508,592,103; G11 426,617,98; V 768,473,76; w1 682,508,80; w2 590,541,83; w3 505,578,90;
   h1 690,500,96; h2 600,528,110; h3 520,551,128; J 446,573,146; K 406,573,159; q1 457,512,134; p1 492,511,126; Q 511,451,108; h5 320,605,161; z1 234,624,156; Z 205,656,152; s1 311,628,143; s2 381,610,133;
   f0 632,631,66; f1 572,645,68; f2 500,641,84; f3 430,632,94; f4 381,628,122; f5 311,641,134; F2 700,466,79; F3 610,457,92; F6 402,482,120; F5 304,519,128; F7 283,543,132; F8 260,583,144; q2 352,548,150;
   l2 700,456,56; l3 610,446,60; lq 484,438,64; l6 396,472,78; l5 298,510,92; l7 274,538,104`));
  /* Entre a quina B e a quina C há dois degraus com um sulco entre eles, como na peça solta: u é o pé do degrau de cima e v o pé do degrau de baixo */
  const par2=[['B0','C0',1.5,.3,.8],['B1','C1',7,.26,.84],['B2','C2',10,.24,.84],['B3','C3',11,.2,.86],['B3','C4',11,.22,.82],['B4','C5',12,.22,.8],['B5','C6',10,.2,.72],['T6','C7',4,.3,.7]];
  par2.forEach(([a,b,d,ku,kv],i)=>{for(const [n,k,h] of [['u',ku,d],['v',kv,d*.85]])p[n+'x'+i]=p[a].map((v,e)=>mix(v,p[b][e],k)-[.1,.45,.89][e]*h)});
  const f=[],tira=(a,b,n)=>{for(let i=0;i<n;i++)f.push([a[i],a[i+1],b[i+1],b[i]])};
  f.push(['T0','A0','A1'],['T0','A1','A2','T1'],['T1','A2','A3','T2'],['T2','A3','A4','T3'],['T3','A4','A5'],['T3','A5','A6','T4'],['T4','A6','B5','T5'],
    ['A0','B0','B1','A1'],['A1','B1','B2','A2'],['A2','B2','B3','A3'],['A3','B3','B4','A4'],['A4','B4','B5','A5'],['A5','B5','A6'],
    ...[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6]].flatMap(([i,j])=>{const a=par2[i],b=par2[j];return [a[0]===b[0]?[a[0],'ux'+i,'ux'+j]:[a[0],'ux'+i,'ux'+j,b[0]],['ux'+i,'vx'+i,'vx'+j,'ux'+j],['vx'+i,a[1],b[1],'vx'+j]]}),['B5','ux6','ux7','T6','T5'],['ux6','vx6','vx7','ux7'],['vx6','C6','C7','vx7'],['T6','ux7','vx7','C7','T7'],['C7','C8','T8','T7'],
    ['C1','G2','D2','C2'],['C2','D2','D3','C3'],['C3','D3','D4','C4'],['C4','D4','D5','C5'],['C5','D5','D6','C6'],['C6','D6','D7','C7'],['C7','D7','G8','C8'],
    ['G2','G3','D3','D2'],['G3','G4','D4','D3'],['G4','G5','D5','D4'],['G5','G6','D6','D5'],['G6','G7','D7','D6'],['G7','G8','D7'],
    ['T8','C8','G8','f0'],['f0','G8','G9','f1'],['f1','G9','G10','f2'],['f2','G10','G11','f3'],['f3','G11','s2','f4'],['f4','s2','s1','f5'],['f5','s1','Z'],['s2','G11','J','K'],['s1','s2','K','h5'],['Z','s1','h5','z1'],
    ['C0','E1','G2','C1'],['G2','E1','E2','G3'],['G3','E2','E3'],['G3','E3','E4','G4'],['G4','E4','E5','G5'],['G5','E5','E6','G6'],['G6','E6','E7','G7'],['G7','E7','M','F1'],['G7','F1','V'],
    ['G7','V','w1','G8'],['G8','w1','w2','G9'],['G9','w2','w3','G10'],['G10','w3','G11'],['V','h1','w1'],['w1','h1','h2','w2'],['w2','h2','h3','w3'],['w3','h3','J','G11'],
    ['V','F2','h1'],['h1','F2','F3','h2'],['h2','F3','p1','h3'],['h3','p1','J'],['F3','Q','p1'],['K','J','p1','q1'],['q1','p1','Q'],['K','q1','q2','h5'],['q1','Q','F6'],['q1','F6','F5','q2'],['q2','F5','F7'],['q2','F7','F8','h5'],['h5','F8','z1'],
    ['V','F2','l2'],['F2','F3','l3','l2'],['F3','Q','lq','l3'],['Q','F6','l6','lq'],['F6','F5','l5','l6'],['F5','F7','l7','l5'],['F7','F8','l7']);
  const cantos={};for(const k of ['T0','T2','A0','B0','C0','M','V','T4','T5','Z','F8'])cantos[k]=9;Object.assign(cantos,{E1:0,Q:1.4,K:1.6,G11:1.6,F5:1.5,C1:1.4,A3:1.2,E5:.4});
  const lado=casco({pontos:p,faces:f,nivel:4,aba:4,fio:.8,fora:()=>[.1,.1,1],uv:q=>uvLado(antes(q)),cantos,vincos:[[seq('A',0,3),3.4],[seq('A',3,5),3],[['A5','A6'],2],[seq('B',0,5),3.2],[seq('ux',0,7),2.8],[seq('vx',0,7),2.8],[['C0','C1','C2','C3','C4'],3.4],[['C4','C5'],2.6],[['C5','C6'],2.6],[['C6','C7'],2.2],
    [['C1','G2','G3','G4','G5'],2.8],[['G5','G6','G7','G8'],2.4],[['G8','G9','G10','G11'],2.7],[['V','w1','w2','w3','G11'],2],[['V','h1','h2','h3','J'],2.8],[['J','K'],1],[['K','h5','z1'],2.8],[['K','q1','Q'],2.6],[['J','p1','Q'],2],[['G11','s2','s1','Z'],2.8],[['V','F2','F3','Q','F6','F5','F7','F8'],3],[['T5','T6','T7','T8'],1.6],[['T2','A3'],2]]});
  /* volta de cima do pescoço, até a emenda no meio da moto */
  const q={...Object.fromEntries(['T4','T5','T6','T7','T8'].map(k=>[k,p[k]])),n4:p.n5,n5:corrige([838,752,0]),n6:p.n6,n7:p.n7,n8:[665,624,0],m4:corrige([842,774,46]),m5:corrige([836,752,46]),m6:corrige([796,714,46]),m7:corrige([744,656,46]),m8:[667,622,42]};
  const g=[];for(let i=4;i<8;i++)g.push(['T'+i,'T'+(i+1),'m'+(i+1),'m'+i],['m'+i,'m'+(i+1),'n'+(i+1),'n'+i]);
  for(const k of ['n4','n5','n6','n7','n8'])q[k]=[q[k][0],q[k][1],.6];
  const volta=casco({pontos:q,faces:g,nivel:3,aba:3,fio:.8,fora:()=>[-.6,1,.2],uv:()=>[0,0],cantos:{T4:9,T5:9,T8:9,m4:1,m8:1,n4:9,n8:9},vincos:[]});
  const pe=peSeta();pe.uv=pe.v.map(p=>uvLado(antes(p)));return J(lado,volta,pe);
}
/* ---------- Visor preto, em cima do farol: dois bicos em cima e dois vincos que descem até a ponta ---------- */
export function visor(){
  const p=pts(`c0 1029,942,0; c1 1058,914,0; c2 1090,880,0; c3 1120,846,0; c4 1143,816,0; m0 1022,943,34; m1 1053,917,38; m2 1086,882,40; m3 1116,848,37; m4 1139,817,30;
    r0 1003,943,67; r1 1032,919,79; r2 1064,881,82; r3 1097,848,72; r4 1127,818,54; e0 982,934,88; e1 983,915,113; e2 992,880,129; e3 1031,852,114; e4 1066,829,105; e5 1100,820,82`);
  const f=[];for(let i=0;i<4;i++)f.push(['c'+i,'c'+(i+1),'m'+(i+1),'m'+i],['m'+i,'m'+(i+1),'r'+(i+1),'r'+i]);f.push(['r0','r1','e1','e0'],['r1','r2','e2','e1'],['r2','r3','e3','e2'],['r3','r4','e5','e4'],['r3','e4','e3']);
  return casco({pontos:p,faces:f,espelha:true,nivel:4,aba:3,fio:.8,fora:()=>[1,.5,0],cantos:{r0:1.6,e0:1.4,e2:1.6,e4:9},vincos:[[['r0','r1','r2','r3','r4'],2.2]],uv:([x,y,z])=>[z,1100-y]});
}
/* ---------- Queixo preto: segura o farol por baixo e segue para trás, embaixo da borda da lateral ---------- */
export function queixo(){
  const p=pts(`a0 1172,704,0; a1 1166,703,46; a2 1150,703,78; a3 1142,699,85; b0 1172,692,0; b1 1167,690,48; b2 1151,688,81; b3 1150,686,90; c0 1150,668,0; c1 1146,666,50; c2 1118,664,92; c3 1106,668,97;
    d0 1082,622,0; d1 1078,622,52; d2 1040,622,96; d3 1050,638,104; e0 1010,574,0; e1 1008,574,52; e2 975,578,98; e3 985,602,110; g0 966,540,0; g1 962,540,50; g2 930,545,92; g3 944,574,108`);
  const f=[],l=['a','b','c','d','e','g'];for(let i=0;i<5;i++)for(let j=0;j<3;j++)f.push([l[i]+j,l[i]+(j+1),l[i+1]+(j+1),l[i+1]+j]);
  return casco({pontos:p,faces:f,espelha:true,nivel:3,aba:3,fora:()=>[1,-1,0],cantos:{},vincos:[[['b0','b1','b2','b3'],2],[['b2','c2','d2','e2','g2'],1.2]]});
}
/* ---------- Farol em escudo: cantos de cima em ponta, lados que fecham para baixo e base redonda. Medido em B, L e R já corrigidas ---------- */
const FAROL={c:[[1118,838],[1137,814],[1151,789],[1161,765],[1164,745],[1160,729],[1152,717]],e:[[1062,848,103],[1077,821,93],[1099,794,81],[1119,767,71],[1132,745,58],[1145,731,41],[1151,722,20]]};
export function farol(poe){
  const {c,e}=FAROL,fila=(q,fx,fy)=>c.map((p,i)=>[mix(p[0],e[i][0],fx),mix(p[1],e[i][1],fy),e[i][2]*q]),L={c:c.map(p=>[...p,0]),a:fila(.36,.09,.05),b:fila(.72,.42,.36),e:e.map(p=>[...p])},V=vidro(L,{cantos:{e0:9,e6:0},aba:9}),y=772,x=1138;
  poe('farol_lente','vidro',V.lente(),60);
  poe('farol_refletor','visor_farol',espelho(V.na,{y,raio:[53,82],funda:46,cols:[-1,-.8,-.6,-.42,-.25,-.08,.08,.25,.42,.6,.8,1],uv:p=>[(p[2]+110)/220,(p[1]-690)/190]}),42);
  /* contorno oval do refletor e borracha preta em volta da lente */
  const ov=Array.from({length:97},(_,i)=>{const g=i/96*TAU,yy=y+52*Math.sin(g),zz=80*Math.cos(g);let s=0,m=1e9;for(let k=0;k<=60;k++){const p=V.na(k/60,0);if(Math.abs(p[1]-yy)<m){m=Math.abs(p[1]-yy);s=k/60}}const w=V.na(s,1)[2],p=V.na(s,lim(zz/w,-.97,.97));return [p[0]-3.5,yy,p[2]]});
  poe('farol_borda','friso_vidro',tubo(ov,1.5,{lados:8,passo:6}),60);
  const bd=[...e.map(p=>p),[1152,718,0]],volta=[...bd,...bd.slice(0,-1).reverse().map(p=>[p[0],p[1],-p[2]])];
  poe('farol_guarnicao','preto',J(tubo(volta.map(p=>[p[0]-3,p[1]-(p[1]<740?3:p[1]>840?4:0),p[2]*1.012]),2.6,{lados:10,passo:5}),tubo([e[0],[1086,846,72],[1106,840,38],[1114,839,0],[1106,840,-38],[1086,846,-72],[e[0][0],e[0][1],-e[0][2]]].map(p=>[p[0]-4,p[1]-4,p[2]]),2.6,{lados:10,passo:6})),36);
  /* lâmpada de vidro com a base de metal */
  poe('farol_lampada','friso_vidro',torno([x-20,y,0],[1,0,0],[[7,-6],[7.5,2],[8,12],[7.4,18],[5,23],[0,25]],32),40);poe('farol_soquete','prata',torno([x-20,y,0],[1,0,0],[[15,-6],[14,-1],[10,1],[4,1],[3,14],[0,15]],36),40);
}
/* ---------- Para-lama da frente: ponta comprida, duas abas largas por fora das bengalas e a parte de trás, tudo numa peça ---------- */
function pontaParalama(){
  const p=pts(`c0 1043,625,0; c1 1085,648,0; c2 1122,661,0; c3 1158,666,0; c4 1205,658,0; c5 1258,642,0; c6 1310,622,0; c7 1352,604,0; c8 1385,588,0;
    k0 1040,626,58; k1 1082,646,62; k2 1120,657,62; k3 1156,661,60; k4 1204,651,57; k5 1257,634,52; k6 1309,614,44; k7 1351,598,34; k8 1383,586,14;
    m0 1024,616,98; m1 1066,618,108; m2 1098,621,106; m3 1128,622,94; m4 1186,623,77; m5 1246,609,66; m6 1302,596,55; m7 1346,588,42; m8 1379,583,20;
    e0 1002,590,106; e1 1052,556,121; e2 1090,526,127; e3 1114,527,121; e4 1146,574,93; e5 1194,586,80; e6 1244,590,71; e7 1300,588,60; e8 1344,584,46`);
  const f=[];for(let i=0;i<8;i++)f.push(['c'+i,'c'+(i+1),'k'+(i+1),'k'+i],['k'+i,'k'+(i+1),'m'+(i+1),'m'+i]);
  f.push(['m0','m1','e1','e0'],['m1','m2','e2','e1'],['m2','m3','e3','e2'],['m3','m4','e4','e3'],['m4','e5','e4'],['m4','m5','e6','e5'],['m5','m6','e7','e6'],['m6','m7','e8','e7'],['m7','m8','e8']);
  return casco({pontos:p,faces:f,espelha:true,nivel:4,aba:4,fio:.8,fora:()=>[.3,1,0],uv:([x,y,z])=>[x,500+200*Math.atan2(z,y-470)],cantos:{e0:1.3,e2:1.6,e3:1.4},vincos:[[seq('k',0,7),1.5],[['m0','m1','m2','m3'],1.6],[['m2','e2'],2],[['m3','m4','m5'],.9]]});
}
/* Parte de trás do para-lama da frente: nasce embaixo da ponta, desce atrás da roda e acaba em ponta redonda, com quatro degraus no meio das costas.
   Medida nas fotos de estúdio (três quartos) e na lateral, já nas medidas certas: não passa pela correção geral */
function costasParalama(){
  const tras=trilho([[1034,646,0],[985,618,0],[948,577,0],[921,538,0],[904,494,0],[894,448,0],[888,400,0],[888,350,0],[891,303,0],[900,268,0]]),frente=trilho([[1062,612,0],[1029,562,0],[1004,526,0],[985,490,0],[971,452,0],[961,410,0],[951,365,0],[941,325,0],[928,296,0],[904,270,0]]);
  const largura=curva([[0,54],[.3,57],[.6,55],[.8,50],[.9,43],[.95,33],[.98,21],[1,4]]);
  const P=(s,t,d=0)=>{const a=mix(-1,1,t),g=a*Math.PI/2,k=(1-Math.cos(g))**1.6,q=tras(s),r=frente(s);return [mix(q[0],r[0],k)-d,mix(q[1],r[1],k),Math.sign(g)*largura(s)*Math.abs(Math.sin(g))**.8]};
  const m=J(grade((s,t)=>P(s,1-t),64,50),grade((s,t)=>{const o=P(s,t),e=1-Math.abs(2*t-1)**10;return [o[0]+2.5*e*(1-s**12),o[1]+1.5*s**12,o[2]*(1-.06*e)]},64,50));
  for(let i=0;i<4;i++){const s0=.6+i*.055;m.junta(grade((u,v)=>P(mix(s0,s0+.045,u),mix(.77,.23,v),1+7*Math.sin(Math.PI*u**.6)*Math.min(1,Math.sin(Math.PI*v)*4)),10,24))}
  m.uv=m.uv.map(()=>[1010,260]);return m;
}
/* O para-lama inteiro, numa peça só. corrige acerta a parte da frente */
export const paralama=()=>J(pontaParalama().move(p=>corrige(p)),costasParalama());
/* ---------- Setas: carcaça preta e lente de dois planos com friso. T, M e B são as linhas de cima, do meio (a quina) e de baixo; b é a altura da quina ---------- */
const adensa=(l,k)=>l.flatMap((p,i)=>{const q=l[(i+1)%l.length];return Array.from({length:k},(_,j)=>[0,1,2].map(e=>mix(p[e],q[e],j/k)))});
function seta(poe,id,{T,M,B,b,base,n=13}){
  const lin=l=>{const a=[0];for(let i=1;i<l.length;i++)a.push(a[i-1]+Math.hypot(...l[i].map((x,e)=>x-l[i-1][e])));return t=>{const d=t*a.at(-1);let i=0;while(i<l.length-2&&a[i+1]<d)i++;const k=(d-a[i])/(a[i+1]-a[i]);return [0,1,2].map(e=>mix(l[i][e],l[i+1][e],k))}},[ft,fm,fb]=[T,M,B].map(lin);
  const aro=[...T,M.at(-1),...[...B].reverse(),M[0]],el=adensa(aro,8),N=el.length,c=[0,1,2].map(e=>aro.reduce((a,p)=>a+p[e],0)/aro.length),fora=(p,k)=>p.map((x,e)=>c[e]+(x-c[e])*k);
  const face=(s,t,d=0)=>{const m=fm(t),o=s<.5?ft(t):fb(t),k=Math.abs(1-2*s),h=Math.min(1,(1-(2*t-1)**4)*1.25);return [0,1,2].map(e=>mix(m[e],o[e],k)+b[e]*(h*(1-k**1.5)+.12*(1-k**8)+d))};
  const dois=x=>J(x,x.espelhada()),casca=grade((s,t)=>{const p=el[Math.round(t*N)%N],q=base(p);return [0,1,2].map(e=>mix(q[e],fora(p,1.09)[e],id==='pisca_t'?(e===0?s:Math.sin(s*Math.PI/2)):Math.sin(s*Math.PI/2))-b[e]*.12)},12,N),aba=grade((s,t)=>{const p=el[Math.round(t*N)%N],f=fora(p,mix(1.09,.99,s));return f.map((x,e)=>x+b[e]*(s===0?-.12:s<.7?.14:-.05))},4,N);
  poe('r_'+id,'preto',dois(J(casca,aba)),34);poe('r_'+id+'_lente','bulbo',dois(grade((s,t)=>face(s,t),16,24)),40);
  /* frisos da lente */
  poe('r_'+id+'_frisos','lente_ambar',dois(J(...Array.from({length:n},(_,i)=>{const t=(i+.8)/(n+.6);return tubo([0,.12,.25,.38,.5,.62,.75,.88,1].map(s=>face(.04+s*.92,t,-.03)),.8,{lados:6,passo:9})}))),40);
}
const SETA={T:[[1001,739,197],[1019,749,153]],M:[[998,718,212],[1035,720,152]],B:[[1005,693,192],[1020,687,154]]};
/* Pé da seta da frente, pintado junto com a lateral */
function peSeta(){
  const {T,M,B}=SETA,el=adensa([...T,M[1],B[1],B[0],M[0]],6),N=el.length,c=[1016,718,176],r=(p,k)=>[c[0]+(p[0]-c[0])*k,c[1]+(p[1]-c[1])*k,p[2]];
  /* encosta na lateral, sobe até a carcaça preta e fecha atrás dela */
  return grade((s,t)=>{const p=el[Math.round((1-t)*N)%N],a=[1012+(p[0]-1016)*1.75,718+(p[1]-718)*1.35,136-(1012-p[0])*.02],b=r([p[0]-15,p[1],p[2]-9],1.13),d=r([p[0]-15,p[1],p[2]-9],.9);const k=s/.85;return s<=.85?[mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k**1.25)]:b.map((x,e)=>mix(x,d[e],(s-.85)/.15))},12,N);
}
export function setas(poe){
  seta(poe,'pisca_f',{...SETA,b:[8,0,5],base:p=>[p[0]-19,mix(p[1],718,.12),p[2]-11]});
  seta(poe,'pisca_t',{T:[[-96,690,121],[-95,698,142],[-103,681,180]],M:[[-98,668,119],[-108,668,184]],B:[[-100,648,121],[-101,640,143],[-106,657,180]],b:[-9,0,3],base:p=>[-18,mix(668,p[1],.35),mix(102,p[2],.15)]});
}
/* ---------- Rabeta: dois lados pretos com o contorno da lanterna, e a tampa do meio (80110, 80120 e 80115) ---------- */
export function rabeta(){
  const l=(a,k)=>a.map((q,i)=>[k+i,S(...q)]),p=Object.fromEntries([
    ...l([[41,448,66],[110,450,84],[180,468,96],[260,491,102],[360,522,105],[440,551,104],[472,566,103],[527,640,99],[640,712,88],[735,738,82]],'t'),
    ...l([[41,454,69],[112,464,90],[182,488,103],[260,514,108],[360,547,111],[430,576,111],[490,622,109],[548,690,97],[640,734,85],[715,742,78]],'k'),
    ...l([[42,463,68],[137,540,96],[200,549,100],[270,580,101],[350,609,103],[425,641,104],[472,656,101],[580,741,88],[640,767,76],[702,747,72]],'b'),['m',S(122,497,95)],['g1',S(136,574,96)],['g2',S(200,573,99)],['d1',S(112,449,62)]]),f=[];
  for(let i=0;i<9;i++){f.push(['t'+i,'t'+(i+1),'k'+(i+1),'k'+i]);if(i)f.push(['k'+i,'k'+(i+1),'b'+(i+1),'b'+i])}f.push(['k0','k1','m','b0'],['k1','b1','m'],['b1','b2','g2','g1'],['t0','d1','t1']);
  return casco({pontos:p,faces:f,vincos:[[seq('k',0,8),1.8],[['b1','b2','b3'],1.2]],cantos:{t0:9,b0:9,m:1.6,b1:2,b8:2,t9:9,b9:9,g1:9,g2:2,d1:9},nivel:3,aba:3,fio:.6,fora:()=>[0,.3,1]});
}
export function tampaRabeta(){
  const p=Object.fromEntries([['a0',[40,447,0]],['a1',[41,448,64]],['b0',[72,443,0]],['b1',[74,445,66]],['c0',[118,446,0]],['c1',[118,449,60]],['e0',[41,461,0]],['e1',[42,462,64]]].map(([k,q])=>[k,S(...q)]));
  return casco({pontos:p,faces:[['a0','a1','b1','b0'],['b0','b1','c1','c0'],['a0','a1','e1','e0']],espelha:true,nivel:3,aba:3,fora:()=>[-.3,1,0],cantos:{a1:3,e1:3,c1:9,b1:1},vincos:[[['a0','a1'],2.5],[['b0','b1'],1]]});
}
/* Lanterna baixa e larga: seis lados, mais larga logo abaixo da borda de cima, com moldura vermelha */
export function lanterna(poe){
  /* s de cima para baixo, z de um lado ao outro; a face é quase plana, inclinada para baixo, e os lados viram para a frente */
  const X=curva([[0,-287],[.5,-243],[1,-204]]),Y=curva([[0,764],[.5,727],[1,687]]),W=curva([[0,74],[.12,86],[.24,90],[.6,83],[.9,75],[1,69]]);
  /* face em planos, como na foto: meio reto, lados virando para a frente a partir de 70% da largura e a barra de baixo dobrada para dentro */
  const face=(s,t,d=0,k=1)=>{const q=2*t-1,z=W(s)*q*k,v=Math.max(0,Math.abs(q)-.7)/.3*15+Math.max(0,s-.68)/.32*13+Math.max(0,.1-s)/.1*4;return [X(s)+v+d,Y(s)+d*.55,z]};
  const pele=(d,k,a=0,b=1)=>grade((s,t)=>face(mix(a,b,s),1-t,d,k),50,40),lado=grade((s,t)=>{const g=t*4,i=Math.floor(g)%4,f=g-Math.floor(g),p=i===0?face(0,f):i===1?face(f,1):i===2?face(1,1-f):face(1-f,0);return [p[0]+s*(i===0?8:24),p[1]-s*4+(i%2?0:s*4),p[2]*(1-s*.03)]},3,120);
  const lente=pele(0,1);lente.uv=lente.v.map((_,i)=>{const n=41,s=Math.floor(i/n)/50,t=i%n/40;return [W(s)*(1-2*t),s*120]});poe('r_lanterna_lente','acrilico',lente,14);poe('r_lanterna_lado','vermelho',lado,30);
  /* beiral preto entre o alto da lente e a tampa da rabeta */
  poe('r_lanterna_beiral','preto',grade((s,t)=>{const p=face(0,1-t),k=s<.2?1.03:mix(1.05,1.22,(s-.2)/.8);return [p[0]-3+s*74,p[1]+2+s*30-Math.max(0,.25-s)*6,p[2]*k]},8,40),40);
  /* plástico preto em volta da lanterna: moldura estreita, mais alta embaixo, que entra na rabeta */
  poe('r_lanterna_nicho','preto',grade((s,t)=>{const g=(1-t)*4,i=Math.floor(g)%4,f=g-Math.floor(g),p=i===0?face(0,f):i===1?face(f,1):i===2?face(1,1-f):face(1-f,0),b=lim((722-p[1])/36),u=lim((p[1]-750)/13),k=s<.15?0:s<.4?1:1.08,d=s<.15?11:s<.4?14:s<.6?34:95;return [p[0]+d+k*b*6-k*u*12,727+(p[1]-727)*(1+k*.1)-k*b*20+k*u*16,p[2]*(1+k*(.09+b*.12))]},6,120),34);
}
/* ---------- Banco, com o degrau entre piloto e garupa e o gancho preto embaixo do bico; alça de tubo com quinas ---------- */
export function banco(){
  const c=l=>curva(l),topo=c([[-297,797],[-290,807],[-275,816],[-245,824],[-200,828],[-100,828],[0,822],[70,815],[135,808],[190,802],[238,789],[290,772],[345,761],[420,755],[490,756],[532,745],[562,729],[588,708],[606,690],[617,676],[622,664]]),
    baixo=c([[-297,791],[-270,786],[-206,784],[-98,755],[-16,729],[62,701],[124,677],[198,655],[268,634],[337,620],[407,621],[458,628],[511,636],[565,639],[595,642],[612,649],[622,662]]),
    larg=c([[-297,10],[-291,38],[-280,60],[-260,82],[-225,101],[-180,115],[-98,128],[0,139],[100,144],[200,148],[300,149],[395,147],[455,131],[510,113],[555,99],[585,85],[604,66],[616,42],[622,12]]);
  const pf=[[0,0,1],[.3,0,.995],[.56,0,.98],[.74,0,.93],[.88,0,.82],[.97,0,.62],[1,0,.38],[.985,0,.14],[.95,0,.02],[.86,0,-.02]],ac=pf.map((_,i)=>i/(pf.length-1)),fz=curva(pf.map((p,i)=>[ac[i],p[0]])),fy=curva(pf.map((p,i)=>[ac[i],p[2]]));
  return grade((s,t)=>{const x=-297+919*(.5-.5*Math.cos(Math.PI*mix(s,.5-.5*Math.cos(Math.PI*s),.25))),q=2*t-1,a=Math.abs(q),w=larg(x),T=topo(x),b=baixo(x);
    /* no lugar do piloto o ombro é mais redondo, o que marca o degrau */
    const r=suave(180,300,x)*(1-suave(560,660,x));return [x,mix(b,T,fy(a)-r*.05*Math.sin(Math.PI*lim(a*1.7,0,1))),Math.sign(q)*w*fz(a)]},150,72);
}
/* Bandeja preta embaixo do banco: fecha a fresta entre o banco e a rabeta */
export function fundoBanco(){
  const y=curva([[-284,790],[-206,786],[-98,757],[-16,731],[62,703],[124,679],[215,650]]),w=curva([[-284,40],[-245,74],[-206,90],[-98,117],[0,128],[100,131],[215,132]]);
  return grade((s,t)=>{const x=mix(-284,215,s),q=2*t-1,a=Math.abs(q),k=lim(a/.8),z=Math.sign(q)*w(x);return a<.8?[x,y(x)-26,z*k*.96]:[x,y(x)-26+34*(a-.8)/.2,z*mix(.96,1,(a-.8)/.2)]},40,20);
}
export function ganchoBanco(){
  const l=[[560,646],[596,656,1],[606,648],[603,628],[592,617],[570,615],[562,628]];return J(placa(l,-56,56,{passo:12,ch:4}),...LD.flatMap(s=>[0,1,2,3].map(i=>tubo([[567+i*10,646+i*2,57*s],[565+i*10,632,59*s],[569+i*9,619,57*s]],3,{lados:8,passo:5}))));
}
export const ALCA=[[101,624,137],[84,617,160],[62,622,172],[53,636,176],[66,674,199],[82,708,220],[77,718,223],[62,723,223],[18,741,218],[2,744,215],[-7,741,206],[-14,730,170],[-20,716,126]];
export const alca=()=>J(...LD.map(s=>J(tubo(ALCA.map(p=>[p[0],p[1],p[2]*s]),8.5,{lados:18,passo:5}),torno([103,617,130*s],[0,0,s],[[0,14],[14,12],[17,0]],24))));
/* ---------- Para-lama de trás: desce atrás da roda e leva a placa e o refletor ---------- */
export function paralamaTras(poe){
  const t=[[134,546,97],[128,576,97],[112,600,93],[84,641,88],[52,684,78],[22,732,62],[4,764,48],[-3,779,36]],f=[[242,573,99],[206,580,99],[168,614,95],[122,668,88],[88,704,78],[52,741,62],[22,767,48],[4,781,34]],p={},g=[];
  t.forEach((q,i)=>{p['c'+i]=S(q[0]-(i<2?0:4),q[1],0);p['s'+i]=S(q[0]-(i<2?0:2),q[1],q[2]*.86);p['e'+i]=S(q[0]+6,q[1]+3,q[2]);p['f'+i]=S(...f[i]);if(i)for(const [a,b] of ['cs','se','ef'])g.push([a+(i-1),a+i,b+i,b+(i-1)])});
  poe('paralama_traseiro','preto',casco({pontos:p,faces:g,espelha:true,nivel:3,aba:4,fio:.6,fora:()=>[-1,.4,.3],cantos:{e7:1,f7:1},vincos:[[seq('e',0,7),3],[seq('s',0,7),3]]}),16);
  /* placa sem número, com dois parafusos, e o refletor vermelho */
  const a=S(104,583,0),b=S(48,668,0),d=[b[0]-a[0],b[1]-a[1]],L=Math.hypot(...d),e=[d[0]/L,d[1]/L],n=[e[1],-e[0]],P=(k,z,h)=>[a[0]+e[0]*k+n[0]*h,a[1]+e[1]*k+n[1]*h,z],s=n[0]<0?1:-1;
  const pl=placa([[-4,-82,1],[-4,82,1],[142,82,1],[142,-82,1]],0,1.6,{passo:30,ch:.4}).move(q=>P(q[0],q[1],s*(10+q[2])));
  poe('r_placa','placa_moto',pl,30);poe('r_placa_faixa','preto_fosco',placa([[-2,-79,1],[-2,79,1],[20,79,1],[20,-79,1]],0,.4,{passo:40,ch:.1}).move(q=>P(q[0],q[1],s*(11.8+q[2]))),30);
  poe('r_placa_parafusos','zinco',J(...[-62,62].map(z=>torno(P(10,z,s*11.6),[n[0]*s,n[1]*s,0],[[6,0],[6,2],[4,4],[0,4]],18))),34);
  poe('r_placa_base','preto',placa([[0,-80,1],[0,80,1],[60,72],[120,60,1],[120,-60,1],[60,-72]],-10,10,{passo:20,ch:3}).move(q=>P(q[0],q[1],q[2]*s)),34);
  poe('r_placa_encaixe','preto',placa([[-46,-58,1],[-46,58,1],[-18,58,1],[-4,24,1],[8,0,1],[-4,-24,1],[-18,-58,1]],2,8,{passo:20,ch:1.6}).move(q=>P(q[0],q[1],q[2]*s)),30);
  const r=S(30,727,0),rp=(k,z,h)=>[r[0]+e[0]*k+n[0]*h*s,r[1]+e[1]*k+n[1]*h*s,z],cx=(w,c,h0,h1)=>placa([[-c,-w,1],[-c,w,1],[c,w,1],[c,-w,1]],h0,h1,{passo:30,ch:1.5}).move(q=>rp(q[0],q[1],q[2]));
  poe('r_refletor_base','preto',cx(43,17,-6,9),34);poe('r_refletor_degrau','preto',cx(48,22,-10,3),34);poe('r_refletor','vermelho',cx(39.5,13,8,12),34);
}
