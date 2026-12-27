// Plásticos pintados só da Bros 150 de 2013 e 2014. Pontos em mm, achados juntando sete fotos da peça solta com duas da moto.
import {casco} from './casco.mjs';
import {FORMA,pele} from './paralama-bros150.mjs';
import {Malha,caixa,cruz,curva,mix,sub,torno,tubo,uni} from './geo.mjs';
import {calha,tronco} from './base.mjs';
import {tampaTras09} from './plasticos150.mjs';
import {G09} from './traseira150.mjs';
const le=s=>Object.fromEntries(s.trim().split(/\s*;\s*/).map(t=>{const [n,q]=t.trim().split(/\s+/);return [n,q.split(',').map(Number)]}));
const lados=s=>s.trim().split(/\s*,\s*/).map(f=>f.split(' '));
const v=(s,f)=>[s.split(' '),f];
/* Leva a beirada da peça uns mm para dentro: serve para o forro nunca aparecer em volta da peça pintada */
function recua(p,faces,mm){
  if(!mm)return p;const usos={},r=structuredClone(p),k=(a,b)=>[a,b].sort().join(' ');
  for(const f of faces)f.forEach((a,i)=>{const c=k(a,f[(i+1)%f.length]);usos[c]=(usos[c]||0)+1});
  const beira=new Set(Object.keys(usos).filter(c=>usos[c]===1).flatMap(c=>c.split(' ')));
  for(const n of beira){const d=[0,0,0];let q=0;for(const f of faces)if(f.includes(n)){q++;for(let c=0;c<3;c++)d[c]+=f.reduce((s,m)=>s+p[m][c],0)/f.length-p[n][c]}
    const l=Math.hypot(...d)||1;for(let c=0;c<3;c++)r[n][c]+=d[c]/l*mm}
  return r;
}
/* O computador alisa a gaiola e a superfície encolhe: os pontos são empurrados até a peça lisa passar por cima das medidas */
export function justa(p,f,{encolhe=0,...o},livres=[],voltas=4){
  const faces=typeof f==='string'?lados(f):f,alvo=recua(typeof p==='string'?le(p):p,faces,encolhe),pontos=structuredClone(alvo),nomes=Object.keys(alvo);
  for(let i=0;i<voltas;i++){const b=casco({pontos,faces,...o,nivel:3}).base;nomes.forEach((n,k)=>{if(!livres.includes(n))for(let c=0;c<3;c++)pontos[n][c]+=(alvo[n][c]-b[k][c])*.8})}
  return casco({pontos,faces,...o});
}
/* Aba do tanque: asa de cima abaulada, plano do meio, vale fundo que sai da ponta da frente, painel de baixo e braço de trás rebaixado */
export const aba13=(o={})=>justa(`T 683,933,122;u1 724,950,133;u2 776,961,142;C 846,962,150;u3 922,914,172;u4 997,860,174;D 1058,808,166;N 1082,769,161;F 1045,786,182;
  a 733,922,146;A0 791,900,183;A1 857,878,195;A2 920,850,198;A3 983,819,194;d0 730,943,143;d1 787,940,167;d2 860,933,183;d3 931,892,194;d4 1000,850,190;
  l1 735,911,132;l2 791,886,155;l3 851,852,159;I 910,806,155;v1 954,802,168;v2 999,795,177;y1 1009,785,183;y2 967,781,184;P 928,771,181;y3 901,741,165;y4 875,708,148;q 851,676,127;
  e3 879,752,138;e4 856,716,125;w1 840,792,139;S2 769,778,120;S1 748,778,114;w2 705,759,108;R 662,735,100;x1 724,713,99;x2 784,697,104;Q 839,673,108;xr 676,735,107;xa 727,721,111;xb 787,706,116;n1 780,738,122;n2 736,744,115;
  x3 852,635,99;B 864,597,88;xc 863,638,117;b 871,607,101;z1 917,646,104;z2 969,692,123;G 1022,735,146;k1 1015,766,170;k2 966,742,165;k3 921,707,146;k4 888,664,125`,
 `T u1 d0,T d0 a,u1 u2 d1 d0,d0 d1 A0 a,u2 C d2 d1,d1 d2 A1 A0,C u3 d3 d2,d2 d3 A2 A1,u3 u4 d4 d3,d3 d4 A3 A2,u4 D F d4,d4 F A3,D N F,
  T a l1,a A0 l2 l1,A0 A1 l3 l2,A1 A2 I l3,A2 A3 v1 I,A3 F v2 v1,F v2 y1,v2 v1 y2 y1,v1 I P y2,
  I P y3 e3,y3 y4 e4 e3,y4 q e4,I e3 w1,w1 e3 e4 n1,w1 n1 S2,S2 n1 n2 S1,S1 n2 w2,w2 n2 xa xr,w2 xr R,n2 n1 xb xa,n1 e4 q xb,R xr xa x1,xa xb x2 x1,xb q Q x2,q Q x3 xc,xc x3 B b,
  F y1 k1,N F k1 G,y1 y2 k2 k1,y2 P k2,P y3 k3 k2,y3 y4 k4 k3,y4 q xc k4,k1 k2 z2 G,k2 k3 z1 z2,k3 k4 z1,k4 xc b z1,b B z1`,
 {nivel:4,aba:7,fio:.9,fora:()=>[.1,.15,1],dobra:[0,.35,-.94],vincos:[v('A0 A1 A2 A3 F',2.4),v('a A0',.8),v('F v2 v1 I',2),v('F y1 y2 P y3 y4 q',2.6),v('I e3 e4 q',.8),v('xr xa xb q xc b',1.4)],
  cantos:{T:1.4,F:2.4,N:1.2,D:.8,C:.6,I:1.2,R:1.2,B:1.6,b:1,Q:.4,q:1.6,P:1,S1:.8,S2:.8},...o},['e3','e4','n1','n2','k1','k2','k3','k4','d0']);
/* Frente do farol: cúpula inteira, sem vinco no meio, beira de baixo em curva e pernas finas com a dobra ao comprido */
export const bico13=(o={})=>justa(`M 1056,1118,0;t1 1028,1121,53;T 994,1126,107;m1 1091,1099,0;a1 1075,1099,50;a2 1040,1098,99;m2 1122,1075,0;c1 1108,1076,49;c2 1075,1071,95;m3 1151,1046,0;d1 1136,1046,45;d2 1107,1046,83;B 1175,1015,0;b1 1156,1017,41;b2 1130,1024,76;O 1103,1030,105;
  e0 1010,1096,120;e1 1029,1064,134;e2 1050,1030,137;E 1068,997,133;s2 1062,1056,120;s3 1086,1012,121;V 1055,979,123;W 1000,997,108;k1 1136,977,93;k2 1162,931,72;Ka 1174,877,55;Kb 1150,874,58;g1 1086,973,121;g2 1135,930,88;w1 1055,946,97;w2 1108,914,76`,
 `M t1 a1 m1,t1 T a2 a1,m1 a1 c1 m2,a1 a2 c2 c1,m2 c1 d1 m3,c1 c2 d2 d1,m3 d1 b1 B,d1 d2 b2 b1,T e0 a2,e0 e1 s2 a2,a2 s2 c2,c2 s2 O d2,d2 O b2,e1 e2 s3 s2,s2 s3 O,e2 E V s3,O k1 g1 s3,s3 V g1,V W w1 g1,k1 k2 g2 g1,g1 g2 w2 w1,k2 Ka Kb g2,g2 Kb w2`,
 {espelha:true,nivel:4,aba:5,fio:.8,fora:()=>[1,.4,.2],vincos:[v('T a2 s2',.7),v('W g1',.6),v('g1 g2 Kb',.9)],cantos:{T:1.4,W:1.8,Ka:1.6,Kb:1.4,E:1,V:1,O:.5},...o},['g1','g2','s2','s3']);
/* Para-lama da frente. As linhas de trás e da ponta são as de paralama-bros150.mjs; as do meio são novas: o canal fundo que sai da chapa dos parafusos
   e morre num degrau redondo no meio da peça, e o vinco de lado que desce da ponta da orelha. Colunas: meio, beira do fundo do canal, crista, vinco de lado, beirada. */
const MEIO=[
  [[1118,812,0],[1114,812,18],[1106,829,42],[1101,803,61],[1102,764,73]],
  [[1138,818,0],[1130,818,21],[1081,871,76],[1088,857,80],[1118,768,90]],
  [[1189,818,0],[1184,818,23],[1152,861,64],[1130,839,83],[1159,784,89]],
  [[1243,817,0],[1239,817,22],[1216,860,53],[1186,825,83],[1222,798,82]],
  [[1296,817,0],[1289,818,17],[1262,856,48],[1248,823,80],[1258,797,86]],
  [[1318,846,0],[1314,847,24],[1300,849,42],[1289,820,79],[1288,797,93]]];
/* Metade da frente: um teto só, largo e liso, que cai redondo nas beiradas. Cada linha: x e y do meio, x, y e z da beirada, cheio do teto */
const TETO=[[1365,834,1348,787,95,2.1],[1428,811,1410,769,88.5,2.3],[1489,779,1470,747,77.5,2.4],[1533,753,1503,731,69,2.4]];
const teto=([x,y,xe,ye,ze,n])=>[0,.27,.54,.8,1].map(t=>[mix(x,xe,t**2),ye+(y-ye)*(1-t**n)**(1/n),ze*t]);
/* ponta cortada em três retas: a da frente e um chanfro de cada lado */
const PONTA=[[1574,720,0],[1574,720,11],[1571,720,22],[1551,718,42],[1531,714,60]];
export function paralama13({simples}={}){
  const b=FORMA[2013],F=[...b.slice(0,6),...MEIO,...TETO.map(teto),PONTA],n=F.length;
  const nome=(i,j)=>'cgkme'[j]+i,pontos=Object.fromEntries(F.flatMap((l,i)=>l.map((q,j)=>[nome(i,j),q]))),faces=[];
  for(let i=0;i<n-1;i++)for(let j=0;j<4;j++)faces.push([nome(i,j),nome(i+1,j),nome(i+1,j+1),nome(i,j+1)]);
  const longo=(j,a,z)=>Array.from({length:z-a+1},(_,i)=>nome(a+i,j)),corte=(i,a,z)=>Array.from({length:z-a+1},(_,j)=>nome(i,a+j));
  const o={espelha:true,nivel:3,fio:.8,fora:()=>[.3,1,0],
    vincos:[[longo(2,0,4),1.6],[longo(2,7,9),1.8],[longo(2,9,11),.5],[longo(1,6,10),.9],[longo(3,7,9),1.8],[longo(3,9,10),.7],[corte(4,0,2),2],[corte(5,0,2),1.6],[corte(6,2,4),2],[corte(7,2,4),3],[corte(10,0,1),1.4],[corte(11,0,1),.8],[longo(1,5,6),1.6]],
    cantos:{e0:1.4,k7:2.4,m7:1.6,e7:2.4,[nome(n-1,2)]:1.2,[nome(n-1,4)]:2.4}};
  const m=casco({pontos,faces,...o,aba:simples?0:2.4});if(simples)return m;
  const t=new Malha().junta(m).junta(pele(casco({pontos,faces,...o,aba:0})));
  /* os quatro furos da mesa, com o ressalto em volta */
  for(const k of [.24,.76])for(const a of [1,-1]){const q=j=>F[5][j].map((x,e)=>x+(b[6][j][e]-x)*k),A=q(1),B=q(2),c=[0,1,2].map(e=>(A[e]+B[e])/2),h=uni(cruz(sub(B,A),sub(b[6][2],F[5][2]))),N=h[1]<0?h.map(x=>-x):h;
    t.junta(torno([c[0],c[1]-1,c[2]*a],[N[0],N[1],N[2]*a],[[9.5,-1.5],[9.2,2.2],[8.4,2.9],[5.2,2.9],[4.6,2.2],[4.6,-3],[0,-3]],28))}
  return t;
}

/* Tampa lateral de trás: a mesma peça da 2009, com a quina do meio mais viva, como nas fotos da peça solta */
export const tampa13=P=>tampaTras09((p,f,k,c,o)=>P(p.replace(/c1 208,222,121/,'c1 208,222,122.5').replace(/c2 235,238.5,132/,'c2 236,239,133.5').replace(/c3 265,257,140/,'c3 265,256,140.5').replace(/c4 295,274.5,143/,'c4 296,273.5,142.4').replace(/s2 253,233,123/,'s2 253,233,126').replace(/s1 240,222.5,119/,'s1 240,222.5,120'),f,[v('c1 c2 c3 c4',1.2),v('c4 a8',1),v('a1 c1',.6)],c,o));
/* Furo fundo com o parafuso lá dentro: [aro da cor da peça, fundo escuro, parafuso] */
export const furo13=(o,d,r=7.5)=>[torno(o,d,[[r*1.35,-3],[r*1.32,.5],[r*1.12,1.5],[r,.9],[r*.96,-.6],[r*.9,-3]],36),torno(o,d,[[r*.98,-.5],[r*.7,-.1],[0,-.1]],28),torno(o,d,[[r*.66,-.2],[r*.64,.35],[r*.5,.7],[r*.32,.7],[r*.3,.1],[0,.1]],24)];
/* ---------- Traseira: lanterna, para-lama traseiro e placa, em px da foto lateral oficial da 2009, que tem as mesmas peças ---------- */
const pg=s=>Object.fromEntries(Object.entries(le(s)).map(([n,q])=>[n,G09(...q)]));
/* A lente abraça os dois lados: a beira de cima desce da ponta de trás até o lado, e embaixo ela fecha estreita */
const LENTE=pg(`c0 61.5,159.5,0;a0 62.5,159.7,30;k0 66,161.5,52;d0 82,170,61;e0 100,179.5,63;c1 70,172.5,0;a1 71,172.5,26;k1 74.5,173,45;d1 87,177.5,55;e1 100.5,183,58;c2 79.5,184.5,0;a2 80.5,184.5,21;k2 83.5,184.5,36;d2 92,186,46;e2 100.5,187.5,49;c3 92,193.4,0;a3 92.5,193.4,14;k3 94,193.4,25;d3 97.5,193.2,32;e3 101,192.8,37`);
const FL=[];for(let i=0;i<3;i++)for(const [x,y] of ['ca','ak','kd','de'])FL.push([x+i,x+(i+1),y+(i+1),y+i]);
export function lanterna13(){
  const o={faces:FL,espelha:true,nivel:3,fora:()=>[-1,-.2,.2],vincos:[v('k0 k1 k2 k3',.5)],cantos:{e0:1.2,e3:1,c3:.6}},dentro=k=>Object.fromEntries(Object.entries(LENTE).map(([n,[x,y,z]])=>[n,[x+k,y+k*.12,z*(1-k*.012)]]));
  const lente=casco({...o,pontos:LENTE,aba:2,fio:.4}),fundo=casco({...o,pontos:Object.fromEntries(Object.entries(dentro(9)).map(([n,q])=>n[0]==='e'?[n,[LENTE[n][0]-3,q[1],q[2]-3]]:[n,q])),aba:1,fio:.4});
  /* frisos deitados do refletor */
  for(let i=1;i<7;i++){const s=i/7*3,j=Math.min(2,Math.floor(s)),f=s-j,q=dentro(5),l=['c','a','k','d'].map(n=>q[n+j].map((x,c)=>mix(x,q[n+(j+1)][c],f)));fundo.junta(tubo([...[...l].reverse(),...l.slice(1).map(([x,y,z])=>[x,y,-z])],1.6,{lados:6,passo:9}))}
  return [lente,fundo];
}
export function paralamaTras13(){
  /* tira preta entre a lente e a alça, com o lado que segue para a frente */
  const t=casco({pontos:pg(`T0 58.5,154,0;T1 59.2,154,30;T2 62.5,154.8,55;T3 80,158.5,67;T4 101,163.5,71;T5 122,178,77;T6 152,195,86;L0 61,160.2,0;L1 62,160.4,30;L2 65.5,162.2,52.5;L3 81.5,170.7,61.5;L4 100.5,180.2,63.5;L5 122,191,74;L6 152,205,85;M4 101.5,194,37;M5 122,203,58;M6 150,215,73`),
    faces:lados('T0 T1 L1 L0,T1 T2 L2 L1,T2 T3 L3 L2,T3 T4 L4 L3,T4 T5 L5 L4,L4 L5 M5 M4,T5 T6 L6 L5,L5 L6 M6 M5'),espelha:true,nivel:3,aba:5,fio:.4,fora:()=>[-1,.1,.3],vincos:[v('L4 L5 L6',.6)],cantos:{M4:1.4,T0:.6}});
  /* a língua: face com o rebaixo em V, lados dobrados para a frente e ponta redonda */
  t.junta(casco({pontos:pg(`c0 97,194,0;m0 97,194,22;e0 98,194.5,44;f0 107,197,50;c1 87.5,205.5,0;m1 86.6,204.8,24;e1 88,206.5,50;f1 100.5,213,55;c2 77,220.5,0;m2 76,219.8,28;e2 77.6,221.5,66;f2 91,227.5,71;c3 59,241.8,0;m3 59.4,242.2,28;e3 60.6,243.5,59;f3 69,250,63;c4 41.5,263,0;m4 42,263.4,23;e4 43.6,265,45;f4 47,268,48;c5 33,272.8,0;m5 34.2,272.4,19;e5 37.5,270.8,34;f5 40,272,37;g5 35.5,274.6,20;h5 34,275,0`),
    faces:lados([0,1,2,3,4].map(i=>`c${i} c${i+1} m${i+1} m${i},m${i} m${i+1} e${i+1} e${i},e${i} e${i+1} f${i+1} f${i}`).join(',')+',c5 m5 g5 h5,m5 e5 f5 g5'),
    espelha:true,nivel:3,aba:2.5,fio:.5,fora:()=>[-.8,.6,0],vincos:[v('e0 e1 e2 e3 e4 e5 m5 c5',1.1),v('m0 m1 m2',.8)]}));
  /* para-lama de dentro, em cima da roda */
  t.junta(calha(G09,[96,238],curva([[96,194],[108,192],[140,206],[190,240],[238,284]]),curva([[96,40],[110,64],[160,84],[238,62]]),curva([[96,3],[140,12],[205,10],[238,0]])));
  return t;
}
export const luzPlaca13=()=>caixa(G09(88.5,203),[30,16,62],4);
export const refletor13=()=>caixa(G09(82.5,209),[9,16,70],3);
export const placa13=()=>tronco(G09(79,212.5),G09(48,249),98,98,1.2,1.2);
