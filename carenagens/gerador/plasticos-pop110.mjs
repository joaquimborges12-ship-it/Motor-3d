// Carenagens da Pop 110i, em mm. Cada lado é uma peça só, da ponta do farol até embaixo do banco (61405 e 61406).
// As linhas da lateral saíram do cruzamento de três fotos (foto-pop110.mjs); os vincos foram conferidos na foto da peça solta.
import {tubo,torno,placa,caixa,grade,contorno,curva,Malha,mix,soma,allen,suave} from './geo.mjs';
import {casco} from './casco.mjs';
import {farol150} from './farol150.mjs';
import {S} from './foto-pop110.mjs';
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
   G2 1096,680,138; G3 1040,649,139; G4 936,594,129; G5 865,555,119; G6 812,524,112; G7 756,509,106; G8 700,515,103; G9 624,539,97; G10 536,563,92; G11 452,583,88;
   E1 1107,669,99; E2 1053,641,106; E3 999,610,112; E4 951,581,111; E5 921,560,102; E6 897,533,91; E7 881,497,80; M 862,418,64;
   F1 821,431,63; V 785,447,70; F2 688,427,74; F3 598,412,76; Q 531,404,76; F5 430,428,78; F6 340,470,84; F7 282,512,92; F8 243,566,104; Z 208,625,112;
   h1 700,476,97; h2 610,512,127; h3 520,539,142; K 441,553,147; h5 340,581,136; q1 487,478,112; q2 372,515,118;
   f0 690,586,74; f1 640,602,78; f2 600,612,72; f3 540,600,66; f4 450,601,66; f5 340,611,84;
   n4 893,842,0; n5 842,772,0; n6 796,714,0; n7 744,657,0; n8 706,614,0`);
  const f=[],tira=(a,b,n)=>{for(let i=0;i<n;i++)f.push([a[i],a[i+1],b[i+1],b[i]])};
  f.push(['T0','A0','A1'],['T0','A1','A2','T1'],['T1','A2','A3','T2'],['T2','A3','A4','T3'],['T3','A4','A5'],['T3','A5','A6','T4'],['T4','A6','B5','T5'],
    ['A0','B0','B1','A1'],['A1','B1','B2','A2'],['A2','B2','B3','A3'],['A3','B3','B4','A4'],['A4','B4','B5','A5'],['A5','B5','A6'],
    ['B0','C0','C1','B1'],['B1','C1','C2','B2'],['B2','C2','C3','B3'],['B3','C3','C4'],['B3','C4','C5','B4'],['B4','C5','C6','B5'],['B5','C6','T6','T5'],['C6','C7','T7','T6'],['C7','C8','T8','T7'],
    ['C1','G2','D2','C2'],['C2','D2','D3','C3'],['C3','D3','D4','C4'],['C4','D4','D5','C5'],['C5','D5','D6','C6'],['C6','D6','D7','C7'],['C7','D7','G8','C8'],
    ['G2','G3','D3','D2'],['G3','G4','D4','D3'],['G4','G5','D5','D4'],['G5','G6','D6','D5'],['G6','G7','D7','D6'],['G7','G8','D7'],
    ['C8','G8','G9','f0'],['T8','C8','f0'],['f0','G9','f1'],['f1','G9','G10','f2'],['f2','G10','f3'],['f3','G10','G11','f4'],['G11','K','h5','f4'],['f4','h5','f5'],['f5','h5','Z'],
    ['C0','E1','G2','C1'],['G2','E1','E2','G3'],['G3','E2','E3'],['G3','E3','E4','G4'],['G4','E4','E5','G5'],['G5','E5','E6','G6'],['G6','E6','E7','G7'],['G7','E7','M','F1'],['G7','F1','V'],
    ['G7','V','h1','G8'],['G8','h1','h2','G9'],['G9','h2','h3','G10'],['G10','h3','K','G11'],
    ['V','F2','h1'],['h1','F2','F3','h2'],['h2','F3','q1','h3'],['h3','q1','K'],['F3','Q','q1'],['K','q1','F5','q2'],['q1','Q','F5'],['K','q2','h5'],['q2','F5','F6'],['q2','F6','F7','h5'],['h5','F7','F8','Z']);
  const cantos={};for(const k of ['T0','T2','A0','B0','C0','M','V','T4','T5','Z','f2'])cantos[k]=9;Object.assign(cantos,{E1:0,Q:1.2,K:1.2,C1:1.4,A3:1.2,E5:.4});
  const lado=casco({pontos:p,faces:f,nivel:3,aba:4,fio:.8,fora:()=>[.1,.1,1],uv:uvLado,cantos,vincos:[[seq('A',0,3),2.6],[seq('A',3,5),2],[seq('B',0,5),2.2],[['C0','C1','C2','C3','C4'],2.6],[['C4','C5'],1.8],[['C5','C6'],1.1],[['C6','C7'],.5],
    [['C1','G2','G3','G4','G5','G6'],2],[['G6','G7','G8'],2.2],[['G8','G9','G10','G11'],2.6],[['V','h1','h2','h3','K'],3],[['K','h5','Z'],2.2],[['K','q1','Q'],1.8],[['T8','f0'],1.5],[['T5','T6','T7','T8'],1],[['T2','A3'],1.2]]});
  /* volta de cima do pescoço, até a emenda no meio da moto */
  const q={...Object.fromEntries(['T4','T5','T6','T7','T8'].map(k=>[k,p[k]])),n4:p.n5,n5:[838,752,0],n6:p.n6,n7:p.n7,n8:p.n8,m4:[842,774,46],m5:[836,752,46],m6:[796,714,46],m7:[744,656,46],m8:[708,612,46],a:[916,821,112],b:[912,828,70]};
  const g=[];for(let i=4;i<8;i++)g.push(['T'+i,'T'+(i+1),'m'+(i+1),'m'+i],['m'+i,'m'+(i+1),'n'+(i+1),'n'+i]);
  for(const k of ['n4','n5','n6','n7','n8'])q[k]=[q[k][0],q[k][1],.6];
  const volta=casco({pontos:Object.fromEntries(Object.entries(q).filter(([k])=>!/^[ab]$/.test(k))),faces:g,nivel:3,aba:3,fio:.8,fora:()=>[-.6,1,.2],uv:()=>[0,0],cantos:{T4:9,T5:9,T8:9,m4:1,m8:1,n4:9,n8:9},vincos:[]});
  return J(lado,volta);
}
/* ---------- Visor preto, em cima do farol: dois bicos em cima e dois vincos que descem até a ponta ---------- */
export function visor(){
  const p=pts(`c0 1027,940,0; c1 1058,914,0; c2 1090,880,0; c3 1120,846,0; c4 1143,816,0; m0 1021,944,34; m1 1053,917,38; m2 1086,882,40; m3 1116,848,37; m4 1139,817,30;
    r0 1000,951,68; r1 1032,919,79; r2 1064,881,82; r3 1097,848,72; r4 1127,818,54; e0 980,944,84; e1 983,915,113; e2 992,880,129; e3 1031,852,114; e4 1066,829,105; e5 1100,820,82`);
  const f=[];for(let i=0;i<4;i++)f.push(['c'+i,'c'+(i+1),'m'+(i+1),'m'+i],['m'+i,'m'+(i+1),'r'+(i+1),'r'+i]);f.push(['r0','r1','e1','e0'],['r1','r2','e2','e1'],['r2','r3','e3','e2'],['r3','r4','e5','e4'],['r3','e4','e3']);
  return casco({pontos:p,faces:f,espelha:true,nivel:4,aba:3,fio:.8,fora:()=>[1,.5,0],cantos:{r0:1.6,e0:1.4,e2:1.6,e4:9},vincos:[[['r1','r2','r3','r4'],1.1]],uv:([x,y,z])=>[z,1100-y]});
}
/* ---------- Queixo preto: segura o farol por baixo e segue para trás, embaixo da borda da lateral ---------- */
export function queixo(){
  const p=pts(`a0 1172,704,0; a1 1166,703,46; a2 1150,703,78; a3 1142,699,85; b0 1172,692,0; b1 1167,690,48; b2 1151,688,81; b3 1150,686,90; c0 1150,668,0; c1 1146,666,50; c2 1118,664,92; c3 1106,668,97;
    d0 1082,622,0; d1 1078,622,52; d2 1040,622,96; d3 1050,638,104; e0 1010,574,0; e1 1008,574,52; e2 975,578,98; e3 985,602,110; g0 966,540,0; g1 962,540,50; g2 930,545,92; g3 944,574,108`);
  const f=[],l=['a','b','c','d','e','g'];for(let i=0;i<5;i++)for(let j=0;j<3;j++)f.push([l[i]+j,l[i]+(j+1),l[i+1]+(j+1),l[i+1]+j]);
  return casco({pontos:p,faces:f,espelha:true,nivel:3,aba:3,fora:()=>[1,-1,0],cantos:{},vincos:[[['b0','b1','b2','b3'],2],[['b2','c2','d2','e2','g2'],1.2]]});
}
/* ---------- Farol grande, com a lente até as bordas da lateral ---------- */
export function farol(poe){
  farol150({poe,F:(x,y,z)=>[x,y,z],y0:660,lampada:[1172,754],raio:[50,62],
    c:[[1146,820],[1162,797],[1174,772],[1182,746],[1185,722],[1180,703]],a:[[1143,820,30],[1159,797,30],[1171,772,30],[1179,746,29],[1182,722,26],[1177,703,20]],
    b:[[1126,820,66],[1142,797,69],[1155,772,69],[1164,746,66],[1169,722,58],[1168,704,42]],e:[[1068,828,102],[1093,801,102],[1116,774,99],[1136,747,94],[1149,723,87],[1161,704,66]]});
}
/* ---------- Para-lama da frente: ponta comprida e duas abas largas por fora das bengalas ---------- */
export function paralama(){
  const p=pts(`c0 1043,625,0; c1 1085,648,0; c2 1122,661,0; c3 1158,666,0; c4 1205,658,0; c5 1258,642,0; c6 1310,622,0; c7 1352,604,0; c8 1385,588,0;
    k0 1040,626,58; k1 1082,646,62; k2 1120,657,62; k3 1156,661,60; k4 1204,651,57; k5 1257,634,52; k6 1309,614,44; k7 1351,598,34; k8 1383,586,14;
    m0 1024,616,98; m1 1066,618,108; m2 1098,621,106; m3 1128,622,94; m4 1186,623,77; m5 1246,609,66; m6 1302,596,55; m7 1346,588,42; m8 1379,583,20;
    e0 1002,590,106; e1 1052,556,121; e2 1090,526,127; e3 1114,527,121; e4 1146,574,93; e5 1194,586,80; e6 1244,590,71; e7 1300,588,60; e8 1344,584,46`);
  const f=[];for(let i=0;i<8;i++)f.push(['c'+i,'c'+(i+1),'k'+(i+1),'k'+i],['k'+i,'k'+(i+1),'m'+(i+1),'m'+i]);
  f.push(['m0','m1','e1','e0'],['m1','m2','e2','e1'],['m2','m3','e3','e2'],['m3','m4','e4','e3'],['m4','e5','e4'],['m4','m5','e6','e5'],['m5','m6','e7','e6'],['m6','m7','e8','e7'],['m7','m8','e8']);
  return casco({pontos:p,faces:f,espelha:true,nivel:4,aba:4,fio:.8,fora:()=>[.3,1,0],uv:([x,y,z])=>[x,500+200*Math.atan2(z,y-470)],cantos:{e0:1.3,e2:1.6,e3:1.4},vincos:[[seq('k',0,7),1.5],[['m0','m1','m2','m3'],1.6],[['m2','e2'],2],[['m3','m4','m5'],.9]]});
}
/* Saia de trás da roda da frente, com cinco frisos de cada lado */
export function saia(){
  const tras=trilho([S(1103,618,60),S(1086,665,62),S(1070,715,63),S(1065,765,62),S(1064,820,58),S(1070,872,46)]),frente=trilho([S(1172,622,60),S(1152,672,63),S(1122,730,64),S(1106,790,63),S(1096,838,58),S(1080,880,46)]);
  const P=(s,t,d=0)=>{const a=mix(-1,1,t),b=Math.abs(a),k=b<.62?0:(b-.62)/.38,q=tras(s),r=frente(s);return [mix(q[0],r[0],k)-d*(b<.62?1:0),mix(q[1],r[1],k),Math.sign(a)*(q[2]*(b<.62?b/.62*.9:.9+.1*Math.sqrt(k))+(b<.62?0:d))]};
  const m=J(grade(P,40,56));for(let i=0;i<5;i++){const s0=.5+i*.062;for(const l of [0,1])m.junta(grade((u,v)=>{const s=mix(s0,s0+.03,u),t=l?mix(.8,.93,v):mix(.2,.07,v);return P(s+.012*v,t,.4+4*Math.sin(Math.PI*u)*Math.min(1,(1-v)*4+.1))},6,10))}
  return m;
}
/* ---------- Setas: carcaça preta, aro de seis pontas e lente abaulada ---------- */
function seta(poe,id,aro,base,b,cor='lente_ambar'){
  const n=aro.length,m=[0,1,2].map(e=>aro.reduce((a,p)=>a+p[e],0)/n),el=Array.from({length:n*8},(_,i)=>{const a=aro[Math.floor(i/8)],q=aro[(Math.floor(i/8)+1)%n],t=i%8/8;return [0,1,2].map(e=>mix(a[e],q[e],t))}),bl=Array.from({length:n*8},(_,i)=>{const a=base[Math.floor(i/8)],q=base[(Math.floor(i/8)+1)%n],t=i%8/8;return [0,1,2].map(e=>mix(a[e],q[e],t))}),N=n*8;
  const casca=grade((s,t)=>{const i=Math.round(t*N)%N,h=.5-.5*Math.cos(s*Math.PI);return [0,1,2].map(e=>mix(bl[i][e],el[i][e],s)+(el[i][e]-m[e])*.14*Math.sin(s*Math.PI))},12,N),
    lente=(f,r)=>grade((s,t)=>{const i=Math.round(t*N)%N,k=Math.cos(s*Math.PI/2),h=Math.sin(s*Math.PI/2);return [0,1,2].map(e=>mix(m[e],el[i][e],k*r)+b[e]*(f+(1-f)*h**1.2)*(f<0?-.6:1))},10,N);
  const doisLados=x=>J(x,x.espelhada()),aba=grade((s,t)=>{const i=Math.round(t*N)%N;return [0,1,2].map(e=>mix(el[i][e],mix(m[e],el[i][e],.9),s)+b[e]*.12*(1-s))},1,N);
  poe('r_'+id,'preto',doisLados(J(casca,aba)),34);poe('r_'+id+'_lente',cor,doisLados(lente(.05,.91)),40);
  /* fundo prateado e lâmpada atrás da lente */
  const fu=grade((s,t)=>{const i=Math.round(t*N)%N,k=.9*(1-s);return [0,1,2].map(e=>mix(m[e],el[i][e],k)-b[e]*1.1*Math.sqrt(s))},6,N),bu=[0,1,2].map(e=>m[e]-b[e]*.5);
  poe('r_'+id+'_fundo','ambar',doisLados(fu),40);
}
export function setas(poe){
seta(poe,'pisca_f',[[1045,702,153],[1032,728,159],[1001,726,190],[990,701,206],[1001,676,192],[1029,668,159]],[[1044,702,138],[1028,725,144],[986,722,154],[968,700,154],[986,678,148],[1024,671,140]],[8,0,8]);
  const y=S(165,547,140)[1],[x0]=S(150,547,112),[x1]=S(184,547,170);
  seta(poe,'pisca_t',[[x0,y-2,108],[x0+3,y+25,114],[x0+10,y+30,140],[x1,y+3,174],[x0+12,y-28,146],[x0+3,y-29,114]],[[x0+18,y-2,96],[x0+28,y+18,98],[x0+58,y+17,112],[x0+82,y-4,118],[x0+58,y-20,112],[x0+26,y-22,98]],[-9,0,3]);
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
/* Lanterna grande em trapézio, inclinada para baixo */
export function lanterna(poe){
  const g=(d,r)=>{const q=[['a0',[42,464,0]],['a1',[43,465,62]],['b0',[76,526,0]],['b1',[79,527,74]],['s1',[121,499,91]],['s2',[136,540,91]],['s0',[137,543,0]],['u1',[122,498,0]]].map(([k,[u,v,z]])=>{const p=S(u,v,z);return [k,[p[0]+d,p[1]+(k[0]==='a'||k==='s1'||k==='u1'?-r:r),Math.max(0,p[2]-r)]]});
    return casco({pontos:Object.fromEntries(q),faces:[['a0','a1','b1','b0'],['a1','s1','s2','b1'],['b0','b1','s2','s0'],['a0','a1','s1','u1']],espelha:true,nivel:4,aba:0,fio:0,fora:p=>[p[0]>-160?0:-1,0,p[2]*.02],cantos:{a1:2.2,b1:2.2,s1:3,s2:3},vincos:[[['a0','a1'],2.4],[['a1','b1'],2],[['b0','b1'],2.2],[['a1','s1'],2.6],[['b1','s2'],2.6]]})};
  poe('r_lanterna_fundo','fundo_vermelho',g(9,5),30);poe('r_lanterna_lente','lente_vermelha',g(0,0),30);
  poe('r_lanterna_friso','fundo_vermelho',J(...[-48,-32,-16,0,16,32,48].map(z=>{const a=S(50,474,0),b=S(78,520,0);return tubo([[a[0]+6,a[1],z],[b[0]+6,b[1],z*1.12]],1.5,{lados:6})}),...[.3,.6].map(t=>{const a=S(mix(44,77,t),mix(466,525,t),0);return tubo([[a[0]+5,a[1],-60],[a[0]+5,a[1],60]],1.4,{lados:6})})),40);
}
/* ---------- Para-lama de trás: desce atrás da roda e leva a placa e o refletor ---------- */
export function paralamaTras(poe){
  const t=[[134,546,97],[128,576,97],[112,600,93],[84,641,88],[52,684,78],[22,732,62],[4,764,48],[-3,779,36]],f=[[242,573,99],[206,580,99],[168,614,95],[122,668,88],[88,704,78],[52,741,62],[22,767,48],[4,781,34]],p={},g=[];
  t.forEach((q,i)=>{p['c'+i]=S(q[0]-(i<2?0:4),q[1],0);p['s'+i]=S(q[0]-(i<2?0:2),q[1],q[2]*.86);p['e'+i]=S(q[0]+6,q[1]+3,q[2]);p['f'+i]=S(...f[i]);if(i)for(const [a,b] of ['cs','se','ef'])g.push([a+(i-1),a+i,b+i,b+(i-1)])});
  poe('paralama_traseiro','preto',casco({pontos:p,faces:g,espelha:true,nivel:3,aba:4,fio:.6,fora:()=>[-1,.4,.3],cantos:{e7:1,f7:1},vincos:[[seq('e',0,7),1.6],[seq('s',0,7),1]]}),34);
  /* placa sem número, com dois parafusos, e o refletor vermelho */
  const a=S(104,583,0),b=S(48,668,0),d=[b[0]-a[0],b[1]-a[1]],L=Math.hypot(...d),e=[d[0]/L,d[1]/L],n=[e[1],-e[0]],P=(k,z,h)=>[a[0]+e[0]*k+n[0]*h,a[1]+e[1]*k+n[1]*h,z],s=n[0]<0?1:-1;
  const pl=placa([[-4,-93,1],[-4,93,1],[156,93,1],[156,-93,1]],0,1.6,{passo:30,ch:.4}).move(q=>P(q[0],q[1],s*(10+q[2])));
  poe('r_placa','placa_moto',pl,30);poe('r_placa_faixa','preto_fosco',placa([[-1,-90,1],[-1,90,1],[21,90,1],[21,-90,1]],0,.4,{passo:40,ch:.1}).move(q=>P(q[0],q[1],s*(11.8+q[2]))),30);
  poe('r_placa_parafusos','zinco',J(...[-62,62].map(z=>torno(P(10,z,s*11.6),[n[0]*s,n[1]*s,0],[[6,0],[6,2],[4,4],[0,4]],18))),34);
  poe('r_placa_base','preto',placa([[0,-80,1],[0,80,1],[60,72],[120,60,1],[120,-60,1],[60,-72]],-10,10,{passo:20,ch:3}).move(q=>P(q[0],q[1],q[2]*s)),34);
  const r=S(30,727,0),rp=(k,z,h)=>[r[0]+e[0]*k+n[0]*h*s,r[1]+e[1]*k+n[1]*h*s,z],cx=(w,c,h0,h1)=>placa([[-c,-w,1],[-c,w,1],[c,w,1],[c,-w,1]],h0,h1,{passo:30,ch:1.5}).move(q=>rp(q[0],q[1],q[2]));
  poe('r_refletor_base','preto',cx(50,17,-6,9),34);poe('r_refletor','lanterna_acesa',cx(46,13,8,12),34);
}
