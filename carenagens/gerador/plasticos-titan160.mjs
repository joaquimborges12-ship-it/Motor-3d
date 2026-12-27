// Carenagens e tanque da CG 160 Titan de 2022 a 2024, mais o que fica junto delas (farol, painel, banco, alças, lanterna, piscas).
// Cada peça é uma gaiola de pontos em mm (casco.mjs), com o lado direito medido nas fotos oficiais; `t` e `m` são pontos marcados na foto T ou M (fotocg.mjs) a uma distância do meio.
import {painelCG} from './painel-cg.mjs';
import {casco} from './casco.mjs';
import {naFoto,cruza,naLinhaF,volta} from './fotocg.mjs';
import {allen,caixa,chapa,cil,circulo,contorno,curva,grade,lim,Malha,mix,parafuso,placa,sub,soma,suave,torno,tubo,uni} from './geo.mjs';
const J=(...l)=>{const m=new Malha();l.forEach(x=>m.junta(x));return m},t=(u,v,z)=>naFoto('T',u,v,z),m=(u,v,z)=>naFoto('M',u,v,z),fora=p=>[0,0,p[2]>=0?1:-1];
/* O conjunto do farol sai das fotos F e T; conferido na lateral (M), fica 11 mm mais alto */
export const SOBE=11,sobe=m=>{m.v=m.v.map(p=>[p[0],p[1]+SOBE,p[2]]);return m};
const FURO_PISCA=naFoto('G',2131,745,152);
/* o mesmo, para o conjunto da frente, que na foto T está virado */const tf=(u,v,z)=>naFoto('G',u,v,z);
/* Gaiola em linhas e colunas: linhas = {nome:[pontos]}, todas com o mesmo tanto de pontos. Os nomes viram nome0, nome1... */
export function linhas(L,fecha){const pontos={},faces=[],n=Object.keys(L);n.forEach(k=>L[k].forEach((p,i)=>pontos[k+i]=p));for(let a=0;a<n.length-(fecha?0:1);a++)for(let i=0;i<L[n[0]].length-1;i++){const A=n[a],B=n[(a+1)%n.length];faces.push([A+i,A+(i+1),B+(i+1),B+i])}return {pontos,faces}}
export const seq=(k,a,b)=>Array.from({length:b-a+1},(_,i)=>k+(a+i));
export const uvLado=([x,y])=>[x,1100-y];
const tira=(k,s)=>k.trim().split(/\s+/);

/* Altura z da chapa do lado direito em cima do ponto [x,y] */
export function naChapa(m,[x,y]){
  let z=null;for(const [a,b,c] of m.t){const A=m.v[a],B=m.v[b],C=m.v[c],d=(B[1]-C[1])*(A[0]-C[0])+(C[0]-B[0])*(A[1]-C[1]);if(Math.abs(d)<1e-9)continue;const p=((B[1]-C[1])*(x-C[0])+(C[0]-B[0])*(y-C[1]))/d,q=((C[1]-A[1])*(x-C[0])+(A[0]-C[0])*(y-C[1]))/d,r=1-p-q;if(p<-1e-6||q<-1e-6||r<-1e-6)continue;const k=p*A[2]+q*B[2]+r*C[2];if(z===null||k>z)z=k}
  if(z===null){let e=1e9;for(const p of m.v){const d=(p[0]-x)**2+(p[1]-y)**2-(p[2]>100?1:0);if(d<e){e=d;z=p[2]}}}return z;
}
const cruzN=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function viraFora(m,c){m.t=m.t.map(([a,b,d])=>{const A=m.v[a],n=cruzN(sub(m.v[b],A),sub(m.v[d],A)),k=sub(A,c);return n[0]*k[0]+n[1]*k[1]+n[2]*k[2]<0?[a,d,b]:[a,b,d]});return m}
/* Relevo de quina viva em cima de uma chapa do lado direito: contorno [x,y,altura]; onde a altura é 0 ele nasce rente */
export function cunha(m,l,centro){
  const w=new Malha(),n=l.length,Z=l.map(p=>naChapa(m,p)),uv=p=>uvLado(p),a=l.map((p,i)=>{const q=[p[0],p[1],Z[i]+p[2]];return w.ponto(q,uv(q))}),b=l.map((p,i)=>{const q=[p[0],p[1],Z[i]-2];return w.ponto(q,uv(q))});
  const cx=l.reduce((s,p)=>s+p[0],0)/n,cy=l.reduce((s,p)=>s+p[1],0)/n,cz=l.reduce((s,p,i)=>s+Z[i]+p[2],0)/n,c=w.ponto([cx,cy,Math.max(cz,naChapa(m,[cx,cy])+(centro||.3))],uv([cx,cy]));
  for(let i=0;i<n;i++){const j=(i+1)%n;w.t.push([a[i],a[j],c],[a[i],b[i],b[j]],[a[i],b[j],a[j]])}return viraFora(w,[cx,cy,cz-14]);
}

/* ---------- Tanque ---------- */
export function tanque(){
  const g=linhas({
    c:[[436,820,0],[500,878,0],[560,929,0],[615,957,0],[672,976,0],[735,978,0],[800,964,0],[851,950,0],[884,900,0],[914,857,0]],
    p:[[442,818,42],[502,871,58],[561,921,66],[616,951,70],[673,970,70],[736,972,69],[801,957,66],[853,944,62],[889,900,56],[918,857,52]],
    h:[[455,803,84],[507,848,114],[562,896,131],[612,929,139],[666,948,137],[724,952,131],[784,941,126],[838,923,121],[890,896,108],[930,842,88]],
    b:[[436,752,112],[498,766,134],[555,803,150],[612,828,160],[672,840,164],[735,832,163],[800,812,160],[850,792,152],[905,785,120],[934,790,96]],
    k:[[398,690,116],[478,692,131],[540,718,137],[598,745,143],[650,755,145],[725,744,150],[785,731,149],[842,745,162],[902,752,118],[926,752,94]],
    l:[[389,674,116],[474,676,141],[537,703,146],[600,731,154],[652,739,155],[727,729,151],[784,719,151],[840,738,160],[898,738,114],[920,738,90]],
    u:[[392,668,84],[474,668,96],[538,694,100],[600,722,104],[652,730,104],[727,720,104],[784,710,102],[838,726,100],[894,728,84],[914,728,70]]});
  const corpo=casco({...g,vincos:[[seq('k',0,7),1.3],[seq('l',0,9),1.6],[seq('p',2,8),1.2],[seq('h',0,2),1.2],[seq('h',2,8),2],[['c8','p8','h8','b8'],1.6]],nivel:3,espelha:true,aba:4,fio:0,fora:p=>[p[0]-670,p[1]-800,p[2]]});
  /* tampa do bocal, rente ao tanque */
  const c=[790,960,0],d=uni([.24,1,0]);
  return {corpo,tampa:J(torno(c,d,[[0,4],[17,4],[18,5.4],[33,5.4],[36,4],[37,1],[43,1],[45,-1],[45,-8]],56),placa(contorno([[-10,-26,1],[10,-26,1],[12,0],[10,26,1],[-10,26,1],[-12,0]],3),0,3,{ch:1}).move(p=>{const q=soma(soma(c,d,5+p[2]),[d[1],-d[0],0],p[0]);return [q[0],q[1],p[1]]}))};
}

/* ---------- Aba do tanque: por fora, pintada (lâmina de cima e triângulo de baixo); por dentro, preta ---------- */
export function abaExterna(){
  const P={T0:[659,914,166],T1:[709,928,158],T2:[772,923,168],T3:[824,911,175],T4:[862,900,177],T5:[902,885,179],F6:[944,853,189],F7:[1005,797,199],F8:[1054,740,196],
    R0:[662,907,169],R1:[717,903,188],R2:[780,884,206],R3:[831,866,217],R4:[880,849,221],R5:[927,833,221],R6:[968,808,217],R7:[1007,764,211],R8:[1043,714,203],
    W0:[667,898,169],W1:[725,886,201],W2:[771,866,223],W3:[803,828,233],W4:[846,781,229],W5:[884,761,227],W6:[930,735,220],W7:[957,722,214],v:[986,701,207],
    f0:[832,713,206],f1:[865,719,209],f2:[907,711,212],f3:[949,700,213],g0:t(1757,1241,205),g1:t(1824,1264,213),g2:t(1893,1290,219),g3:t(1950,1272,216),g4:t(2010,1263,210),
    p:[1095,679,184],e1:[1054,677,192],e2:[1013,668,194],e3:[976,655,195],e4:[935,633,187],e5:[907,604,173],e6:[901,571,163],
    d1:[848,655,191],d2:[861,630,183],d3:[879,598,173],h1:t(1876,1322,206),h2:t(1862,1360,192),m1:t(1820,1300,204),m2:t(1832,1350,192)};
  const F=[];for(const [a,b] of [['T','R'],['R','W']])for(let i=0;i<7;i++){const A=(k,i)=>k==='T'&&i>5?'F'+i:k+i;F.push([A(a,i),A(a,i+1),A(b,i+1),A(b,i)])}
  F.push(['F7','F8','R8','R7'],['R7','R8','v','W7'],['v','R8','e1','g4'],['R8','F8','p','e1'],['g4','e1','e2','g3'],['f0','f1','g1','g0'],['f1','f2','g2','g1'],['f2','f3','g3','g2'],['f3','v','g4','g3'],
    ['g0','g1','m1','d1'],['g1','g2','h1','m1'],['d1','m1','m2','d2'],['m1','h1','h2','m2'],['d2','m2','h2','d3'],['h2','e5','e6','d3'],['g2','g3','e3','h1'],['g3','e2','e3'],['h1','e3','e4','h2'],['h2','e4','e5']);
  return casco({pontos:P,faces:F,vincos:[[seq('R',0,7),2.6],[['g0','g1','g2'],2],[['g2','h1','h2','e6'],1.6],[['g2','g3','g4'],1],[['F6','F7','F8','p'],9]],cantos:{p:9,e6:9,f0:3,v:2,W4:2,T0:1,W0:1,F6:.5},nivel:4,aba:5,fora,uv:uvLado});
}
export function abaInterna(){
  const P={n0:[660,900,163],n1:[668,880,165],n2:[697,855,168],n3:[729,832,170],n4:[760,807,172],n5:[787,780,175],n6:[814,758,176],n7:[841,744,170],
    w0:[670,896,165],w1:[722,884,190],w2:[762,864,210],w3:[799,828,223],w4:[848,786,225],w5:[880,769,224],w6:[930,741,215],w7:[958,727,210],w8:[992,697,202],
    x1:[700,868,186],x2:[738,848,203],x3:[768,816,209],x4:[806,782,210],x5:[846,758,212],
    f0:[826,716,202],f1:[866,716,204],f2:[910,706,206],f3:[950,694,207],o0:[815,725,182],o1:[818,706,194],o2:[836,667,186],o3:[858,619,170],o4:[882,575,158],o5:[897,555,155],
    i1:[840,693,199],i2:[850,652,189],i3:[866,617,177],i4:[892,580,165]};
  const F=[['n0','n1','x1','w0'],['w0','x1','w1'],['n1','n2','x2','x1'],['x1','x2','w2','w1'],['n2','n3','x2'],['x2','n3','n4','x3'],['x2','x3','w3','w2'],['x3','n4','n5','x4'],['x3','x4','w4','w3'],['x4','n5','n6'],['x4','n6','n7','x5'],['x4','x5','w5','w4'],
    ['x5','f1','w5'],['w5','f1','f2','w6'],['w6','f2','f3','w7'],['w7','f3','w8'],['x5','n7','f0','f1'],['n7','o0','f0'],['o0','o1','f0'],['f0','o1','i1'],['o1','o2','i2','i1'],['o2','o3','i3','i2'],['o3','o4','i4','i3'],['o4','o5','i4']];
  const a=casco({pontos:P,faces:F,vincos:[[['w0','x1','x2','x3','x4','x5','f1'],1],[['n7','f0'],1.2]],cantos:{o5:9,n0:9},nivel:3,aba:8,fora});
  /* aletas do vão: duas travessas rentes, dentro do rebaixo preto (vaoAba) */
const L=vao(),base=new Malha().junta(a);for(const k of [.3,.64])a.junta(grade((s,t)=>{const q=k+mix(-.05,.06,s),A=L.dentro(q),B=L.fora(q),p=[mix(A[0],B[0],mix(-.03,1.03,t)),mix(A[1],B[1],mix(-.03,1.03,t))];return [...p,naChapa(base,p)+mix(.6,3,s)]},2,8)).junta(grade((s,t)=>{const q=k+.06,A=L.dentro(q),B=L.fora(q),p=[mix(A[0],B[0],mix(-.03,1.03,t)),mix(A[1],B[1],mix(-.03,1.03,t))];return [p[0],p[1],naChapa(base,p)+mix(3,.2,s)]},1,8));
  /* parte de dentro que se vê pela frente, atrás da aba */
  a.junta(casco({pontos:{a:[1050,672,186],b:[1010,662,186],c:[972,648,186],d:[930,626,178],e:[903,598,166],a1:[1030,672,130],b1:[1000,655,125],c1:[965,630,120],d1:[925,600,116],e1:[903,580,130]},faces:[['a','b','b1','a1'],['b','c','c1','b1'],['c','d','d1','c1'],['d','e','e1','d1']],cantos:{a:9,e:9,a1:9,e1:9},vincos:[[['b1','b'],1],[['c','c1'],1],[['d','d1'],1]],nivel:2,aba:3,fora}));
  return a;
}

/* Vão da aba, entre a parte preta e a pintada: contorno em cima da peça preta */
function vao(){const d=curva3([[732,862],[754,838],[780,808],[808,780]]),f=curva3([[752,872],[776,846],[798,818],[824,792]]);return {dentro:d,fora:f}}
const curva3d=l=>{const n=l.length-1,f=[0,1,2].map(k=>curva(l.map((p,i)=>[i/n,p[k]])));return q=>f.map(g=>g(q))};
const curva3=l=>{const n=l.length-1,x=curva(l.map((p,i)=>[i/n,p[0]])),y=curva(l.map((p,i)=>[i/n,p[1]]));return q=>[x(q),y(q)]};
export function vaoAba(m){const L=vao();return grade((s,t)=>{const A=L.dentro(s),B=L.fora(s),p=[mix(A[0],B[0],t),mix(A[1],B[1],t)];return [...p,naChapa(m,p)+.5]},24,8)}

/* ---------- Tampas laterais ---------- */
export function tampaLateralA(){
  const P={a0:[232,690,122],a1:[350,684,132],a2:[463,665,142],b1:[540,696,145],b2:[598,723,152],b3:[650,732,154],b4:[729,721,152],b5:[824,706,158],
    r1:[365,647,158],r2:[438,627,174],k:[502,609,187],i1:t(1500,1349,176),i2:t(1600,1316,165),i3:[749,676,159],i4:[826,661,154],
    o0:t(1402,1412,182),o1:t(1505,1376,168),o2:t(1602,1345,158),o3:[755,654,154],o4:[832,632,151],
    m0:[236,664,122],m1:[322,602,146],m2:[412,570,168],m3:[472,543,175],l1:[346,556,144],l2:[415,483,178],pe:[472,463,181],kf:[489,598,188]};
  const F=[['a0','a1','r1'],['a1','a2','r2','r1'],['a2','b1','k','r2'],['b1','b2','i1','k'],['b2','b3','i2','i1'],['b3','b4','i3','i2'],['b4','b5','i4','i3'],['k','i1','o1','o0'],['i1','i2','o2','o1'],['i2','i3','o3','o2'],['i3','i4','o4','o3'],
    ['a0','r1','m1','m0'],['r1','r2','m2','m1'],['r2','k','kf','m2'],['m2','kf','m3'],['m0','m1','l1'],['m1','m2','l2','l1'],['m2','m3','pe','l2']];
  const a=casco({pontos:P,faces:F,vincos:[[['a0','r1','r2','k'],2],[['k','i1','i2','i3','i4'],1.6],[['m0','m1','m2','m3'],1.8],[['k','kf','m3','pe'],3]],cantos:{a0:9,k:3,pe:9,m3:3,b5:9,o4:9,o0:9,i4:3},nivel:4,aba:5,fora,uv:uvLado});
  const x=(u,v,h)=>[...t(u,v,172).slice(0,2),h];return a.junta(cunha(a,[x(1178,1452,0),x(1284,1514,9),x(1291,1592,9),x(1303,1628,0),x(1245,1548,0)],5)).junta(cunha(a,[x(1284,1513,9),x(1300,1520,0),x(1306,1625,0),x(1291,1592,9)],5));
}
export function tampaLateralB(){
  const P={n0:[232,658,114],n1:[338,554,137],n2:[414,481,172],n3:[472,459,176],n4:[492,532,179],n5:t(1354,1530,181),B0:[222,650,105],B1:[217,588,102],B2:[300,498,124],B3:[386,421,142],B4:[442,412,160],B5:t(1349,1738,172),B6:t(1376,1748,168),B7:t(1438,1553,170),B8:t(1396,1520,174),x1:[262,590,112],x2:[345,500,138]};
  const a=casco({pontos:P,faces:[['n0','B0','x1','n1'],['B0','B1','x1'],['x1','B1','B2','x2'],['n1','x1','x2','n2'],['x2','B2','B3','n2'],['n2','B3','B4','n3'],['n3','B4','B5'],['n3','B5','B6','B7'],['n3','B7','n4'],['n4','B7','B8','n5']],vincos:[[['B0','x1','x2','B3'],2.5],[['n3','n4','n5'],3],[['n3','B5'],3]],cantos:{B5:9,B6:9,B7:9,B8:9,n5:9,B3:3,B4:3},nivel:3,aba:9,fora});
  return a;
}

/* ---------- Rabeta ---------- */
export function rabeta(){
  const P={t0:[-318,886,42],t1:[-250,868,82],t2:[-165,842,112],t3:[-62,812,128],t4:[30,779,136],t5:[103,750,140],t6:[163,726,138],t7:[205,707,133],
    c1:[-252,858,90],c2:t(696,1099,124),c3:t(740,1139,150),c4:t(821,1168,173),c5:t(902,1199,172),c6:t(989,1240,156),w4:t(815,1193,172),w5:t(895,1222,164),w6:t(979,1252,151),
    b0:[-300,870,54],b1:[-256,843,80],b2:[-214,807,97],b3:[-150,768,112],b4:[-72,721,126],b5:[-8,691,139],b6:[44,665,146],q:[80,655,149],g1:[44,713,176],g2:[64,688,167],m3:[-66,760,152],m4:[-26,730,163],m5:[20,697,161]};
  const F=[['t0','t1','c1','b0'],['b0','c1','b1'],['t1','t2','c2','c1'],['t2','t3','c3','c2'],['t3','t4','c4','c3'],['t4','t5','c5','c4'],['t5','t6','c6','c5'],['t6','t7','c6'],['c4','c5','w5','w4'],['c5','c6','w6','w5'],['c6','t7','w6'],
    ['c1','c2','b2','b1'],['c2','m3','b3','b2'],['c2','c3','m3'],['c3','c4','w4','m3'],['m3','w4','g1','m4'],['b3','m3','m4','b4'],['m4','g1','g2','m5'],['b4','m4','m5','b5'],['m5','g2','q','b6'],['b5','m5','b6']];
  return casco({pontos:P,faces:F,vincos:[[['b0','c1','c2','c3','c4','c5','c6','t7'],3],[['c3','m3','m4','m5','q'],2.5]],cantos:{t0:9,t7:9,q:3,w4:9},nivel:4,aba:5,fora,uv:uvLado});
}
export function janelaRabeta(){const a=casco({pontos:{a:[14,752,168],b:[90,724,162],c:[150,706,148],d:[200,704,126],e:[58,682,152],f:[84,660,140],g:[130,668,132],h:[182,688,124],i:[90,695,150]},faces:[['a','b','i','e'],['b','c','h','i'],['c','d','h'],['e','i','g','f'],['i','h','g']],vincos:[[['a','i'],1.5],[['i','h'],1]],nivel:3,aba:4,fora});const x=(u,v,h)=>[...t(u,v,158).slice(0,2),h];return a.junta(cunha(a,[x(829,1198,0),x(949,1251,4),x(989,1278,0),x(944,1263,1)],2)).junta(cunha(a,[x(858,1236,0),x(974,1285,4),x(999,1303,0),x(949,1307,0)],1))}
export function rabetaCentral(){
  const g=linhas({c:[[-188,893,0],[-235,897,0],[-290,897,0],[-332,893,0]],a:[[-188,892,48],[-235,895,42],[-290,895,32],[-326,892,24]],b:[[-186,884,86],[-235,886,74],[-290,887,54],[-318,888,40]],e:[[-184,872,92],[-236,872,80],[-288,876,59],[-314,882,44]]});
  return casco({...g,vincos:[[seq('b',0,3),1.2]],nivel:3,espelha:true,meio:.5,aba:4,fora:p=>[0,1,0]});
}

/* ---------- Para-lama dianteiro de 2016 a 2024: frente com as duas orelhas, a gola em U no meio, as lâminas do lado, e a parte de trás que passa entre as bengalas ---------- */
export function pontosParalama(){
  const P={m:[1271.6,580.1,97.5],
    h0:[1189.5,618.5,91.6],h1:[1245.1,620.2,84.4],h2:[1300.6,610.4,83.5],h3:[1362.3,600.3,75.4],h4:[1425.5,581.7,67.8],h5:[1456.9,569.3,58.3],h6:[1476.2,559.5,50.5],
    c0:[1301.9,639.6,0],c1:[1331.8,635.4,0],c2:[1364.5,629.4,0],c3:[1402.4,620.7,0],c4:[1442.5,607.4,0],c5:[1476.9,587.9,0],c6:[1508,564,0],
    a0:[1286.4,638.2,38.9],a1:[1302.2,637.8,50.2],a2:[1341.9,630.8,45.6],a3:[1388.1,621.5,40.6],a4:[1436.1,604.3,34.8],a5:[1468.3,586.8,32.7],a6:[1497.2,563.1,29.3],
    v:[1224.7,638.9,53.4],
    o:[1174.5,636,71.8],
    j:[1285.8,596.4,94.8],
    k2:[1317.7,555.7,84.4],k3:[1357.6,559.7,74.9],k4:[1411.9,561.4,70.2],k5:[1450,560,61.9],
    q0:[1202.1,598.9,94.1],q1:[1206.2,562.8,106],q2:[1266.7,565.1,108.9],q3:[1308.6,546.6,93.5],
    b0:[1196.4,556.6,104.4],b1:[1231.8,503.5,106.9],b2:[1241.5,505.2,107.1],b3:[1278.7,526.9,100.6]},
  /* parte de trás: meio, ombro e beirada, da gola até a ponta redonda atrás do pneu */
    r={c:[[1302,628.9,0],[1225.7,626.3,0],[1160.9,607,0],[1102.4,576.7,0],[1050.9,527.3,0],[1000.6,449.8,0],[984.3,354.9,0],[983.4,275.4,0]],
    h:[[1296,620.9,58.1],[1217.7,620.8,62],[1149.8,605.1,62.8],[1103.6,565.3,59.2],[1052.9,520,62.1],[1012.3,444.5,53.2],[992.9,353.7,54.6],[989.1,279.6,33.9]],
    e:[[1235.4,549.9,64.9],[1192,523.3,65.6],[1161.5,506,68.6],[1135.2,506.7,67.8],[1088.2,470,63.7],[1041.2,408.7,57.9],[1015.9,344.8,52.7],[996,296.3,47]],
    a:[[1301.1,627.6,34.8],[1223.9,623.8,36.5],[1156.8,606.5,37.5],[1101.1,577.3,36.8],[1050.2,526,38.7],[1001.3,450.2,36],[986.7,354.7,32.7],[982.7,276.8,14.3]]};
  return {P,r}}
export function paralama({P,r}=pontosParalama()){
  const Fa=[['a0','a1','h1','v'],['v','h1','h0','o'],['c0','c1','a1','a0']];for(let i=1;i<6;i++)Fa.push(['c'+i,'c'+(i+1),'a'+(i+1),'a'+i],['a'+i,'a'+(i+1),'h'+(i+1),'h'+i]);
  Fa.push(['h0','h1','j'],['h0','j','q0'],['q0','j','m'],['q0','m','q2','q1'],['h1','h2','j'],['j','k2','m'],['m','k2','q3','q2'],['h2','h3','k3','j'],['j','k3','k2'],['h3','h4','k4','k3'],['h4','h5','k5','k4'],['h5','h6','k5'],['q1','q2','b3','b0'],['q2','q3','b3'],['b0','b3','b2','b1']);
  const f=casco({pontos:P,faces:Fa,vincos:[[seq('h',0,3),.65],[['h3','h4'],.3],[['h0','j','k2'],2.6],[['q1','q2','q3'],2]],cantos:{b1:9,b2:3,h0:3,o:3,q0:3,q1:2,q3:1},nivel:4,espelha:true,aba:3,fio:0,fora:p=>[0,1,0]});
  const C=[1315,306],tr=casco({...linhas({c:r.c,a:r.a,h:r.h,e:r.e}),vincos:[[seq('h',0,6),.9]],cantos:{e3:2,e0:3},nivel:4,espelha:true,aba:2.5,fio:0,fora:p=>[p[0]-C[0],p[1]-C[1],p[2]*2]});
  /* parede de dentro da gola e das orelhas, que desce até a parte de trás */
  const g=linhas({c:[P.c0,P.a0,P.v,P.o,P.h0,P.q0].map(p=>[p[0]+.5,p[1]-1.5,p[2]]),b:[[1300,626,0],[1287,624,34],[1222,617,58],[1177,602,64],[1186,585,72],[1204,574,70]]});
  const gola=casco({...g,cantos:{c3:2,c4:9,b4:3,c5:9,b5:9},nivel:3,espelha:true,aba:2,fio:0,fora:p=>[-1,0,-p[2]*.01]});
  /* ressalto de trás com o furo redondo do segundo parafuso: abre a chapa e cobre a abertura com o ressalto, que desce até a beirada */
  const H=[1134,537],perto=(m,x,y)=>{let w=0,z=0;for(const p of m.v){if(p[2]<20)continue;const q=1/((p[0]-x)**2+(p[1]-y)**2+4)**2;w+=q;z+=q*p[2]}return z/w},chapaT={v:tr.v.map(p=>[...p])};
  const abre=tr.t.filter(t=>!t.every(k=>Math.abs(tr.v[k][2])>20&&Math.hypot(tr.v[k][0]-H[0],tr.v[k][1]-H[1])<13));tr.t=abre;
  const borda=(g,d)=>{const c=Math.cos(g),n=Math.sin(g);return n>0?16+d:Math.min((16+d)/Math.max(Math.abs(c),1e-6),(29+d*.3)/Math.max(-n,1e-6))},voltas=[[3,-2.5],[1.2,1.6],[0,2.8],['c',2.8,8.6],['c',2,7.4],['c',-9,7.2]],apoio=new Malha();
  for(const s of [1,-1])apoio.junta(grade((a,b)=>{const [d,h,rc]=voltas[Math.round(a*(voltas.length-1))],g=b*2*Math.PI*s,R=d==='c'?rc:borda(g,d),x=H[0]+R*Math.cos(g),y=H[1]+R*Math.sin(g);return [x,y,s*(perto(chapaT,x,y)+h)]},voltas.length-1,72));
  return J(f,tr,gola,apoio);
}

/* ---------- Frente ---------- */
/* Contornos do farol montado, visto de frente (foto F): [distância do meio, altura], em px */
const DOBRA=[[372,338],[240,410],[118,508]],FRISO=[[328,388],[240,446],[111,523]];
/* Furo redondo numa chapa: some com o miolo, encosta a borda no círculo e dobra um colarinho para dentro */
export function fura(m,c,r,fundo,ang=0){
  const co=Math.cos(ang),si=Math.sin(ang),d=p=>{const x=p[0]-c[0],y=p[1]-c[1];return [x*co+y*si,(y*co-x*si)*1.0]},R=m.v.map(p=>Math.hypot(...d(p))),lado=m.v.map(p=>p[2]>c[2]-22);
  m.t=m.t.filter(t=>!t.every(i=>R[i]<r&&lado[i]));const usa=new Set(m.t.flat()),borda=[];
  for(const i of usa)if(lado[i]&&R[i]<r){const p=m.v[i],k=r/(R[i]||1);m.v[i]=[c[0]+(p[0]-c[0])*k,c[1]+(p[1]-c[1])*k,p[2]];borda.push(m.v[i])}
  const z=g=>{let w=0,s=0;for(const p of borda){let e=Math.abs(Math.atan2(p[1]-c[1],p[0]-c[0])-g);e=Math.min(e,2*Math.PI-e);const q=Math.exp(-((e/.12)**2))+1e-9;w+=q;s+=q*p[2]}return s/w};
  return m.junta(grade((k,v)=>{const g=v*2*Math.PI-Math.PI;return [c[0]+r*Math.cos(g),c[1]+r*Math.sin(g),z(g)-fundo*k]},3,64));
}
export function lateralFarol(){
  const e=(u,v)=>naLinhaF(u,v,DOBRA),f=(u,v)=>naLinhaF(u,v,FRISO);
  const P={A0:tf(2008,637,138),A1:[1008,1008,121],A2:[1053,1001,104],A3:[1090,1000,78],A4:[1117,984,63],A5:[1141,964,52],D:[1170,941,39],Ar:tf(2003,655,143),
    s1:tf(2060,661,147),s2:tf(2120,684,152),G:tf(2175,711,150),g1:e(2262,724),g2:e(2350,744),D2:[1168,936,40],p1:f(2300,752),p2:f(2365,760),F:[1098,946,130],
    k1:[1099,922,147],k2:[1122,881,137],k3:[1151,843,123],e1:[1125,897,127],e2:[1150,862,121],H:[1171,832,114],
    R1:tf(2030,730,151),R2:tf(2065,785,154),R3:tf(2095,828,156),R4:tf(2135,862,153),R5:tf(2190,897,148),R6:tf(2245,927,140),R7:tf(2288,955,130),N:tf(2310,992,118),
    w1:tf(2338,978,118),w2:tf(2350,1030,115),j1:tf(2391,984,110),J:[1184,822,106],I:[1202,779,97],kk:tf(2420,1063,99),K:tf(2345,1079,109),V:tf(2211,955,132),Va:tf(2262,977,126),V1:tf(2243,1008,128),V2:tf(2292,1052,120)};
  const F=[['A0','A1','s1','Ar'],['A1','A2','s2','s1'],['A2','A3','G','s2'],['A3','A4','g1','G'],['A4','A5','g2','g1'],['A5','D','g2'],['G','g1','p1','F'],['g1','g2','p2','p1'],['g2','D','D2','p2'],['G','F','e1','k1'],['k1','e1','e2','k2'],['k2','e2','H','k3'],
    ['Ar','s1','R1'],['s1','s2','R2','R1'],['s2','G','k1','R3'],['s2','R3','R2'],['k1','k2','R4','R3'],['k2','k3','R5','R4'],['k3','R7','R6','R5'],['k3','H','w1','R7'],['R7','w1','N'],['H','J','j1','w1'],['w1','j1','w2','N'],['N','w2','V2','Va'],['Va','V2','V1','V'],['w2','j1','kk','K'],['w2','K','V2'],['j1','J','I','kk']];
  const a=casco({pontos:P,faces:F,vincos:[[['Ar','s1','s2','G'],.6],[['G','g1','g2','D'],2],[['G','k1','k2','k3'],1.7],[['j1','kk'],2]],cantos:{D:9,D2:9,F:1,H:.5,N:3,V:9,I:9,A0:2,Ar:2,K:2,G:1,J:2,j1:1,kk:9},nivel:4,aba:5,fora,uv:uvLado});
  return fura(a,FURO_PISCA,24.5,9);
}

const LENTE={c:[[1190,937,0],[1214,905,0],[1229,868,0],[1232,830,0],[1227,790,0],[1214,765,0]],a:[[1181,939,33],[1207,906,36],[1223,868,37],[1227,831,35],[1223,791,31],[1214,767,24]],b:[[1152,943,68],[1185,908,71],[1206,871,69],[1215,834,66],[1215,794,60],[1212,770,48]],e:[[1107,945,104],[1134,908,103],[1168,873,99],[1186,836,94],[1194,801,87],[1207,774,76]]};
/* friso preto fino que contorna o vidro dos lados e embaixo */
export const molduraLente=(r=2.6)=>{const l=[...LENTE.e.slice(0,6),LENTE.b[5],LENTE.a[5]].map(p=>[p[0]-3,p[1],p[2]+1.5]);return tubo([...l.map((p,i)=>i>4?[p[0],p[1]-2.5,p[2]]:p),[LENTE.c[5][0]-3,LENTE.c[5][1]-3,0],...l.map((p,i)=>i>4?[p[0],p[1]-2.5,-p[2]]:[p[0],p[1],-p[2]]).reverse()],r,{lados:10,passo:5})};
export const lente=()=>casco({...linhas(LENTE),vincos:[],cantos:{e0:3,e5:3},nivel:4,espelha:true,aba:10,fora:()=>[1,0,0]});
/* Fundo do farol: o mesmo contorno, mais para trás */
const naLente=(()=>{const n=LENTE.e.length,I=[...Array(n).keys()],f=I.map(i=>[0,1,2].map(k=>curva([[-LENTE.e[i][2],LENTE.e[i][k]*(k===2?-1:1)],[-LENTE.b[i][2],LENTE.b[i][k]*(k===2?-1:1)],[-LENTE.a[i][2],LENTE.a[i][k]*(k===2?-1:1)],[0,LENTE.c[i][k]],[LENTE.a[i][2],LENTE.a[i][k]],[LENTE.b[i][2],LENTE.b[i][k]],[LENTE.e[i][2],LENTE.e[i][k]]])));
  return (s,q)=>{const w=I.map(i=>LENTE.e[i][2]*q);return [0,1,2].map(k=>curva(I.map(i=>[i/(n-1),f[i][k](w[i])]))(s))}})();
/* Espelho redondo com facetas em pé, compridas, cada uma levemente arqueada; nos dois cantos de cima, um triângulo com raios. Chega até a borda do vidro. */
const ESP=[1140,848],RE=[84,83],COLS=[-104,-76,-56,-37,-18,18,37,56,76,104],TOMBO=[.12,-.2,.16,-.12,0,.12,-.16,.2,-.12];
const meiaLente=curva([...LENTE.e].reverse().map(p=>[p[1],p[2]])),noVidro=(y,q)=>{let a=0,b=1;for(let i=0;i<16;i++){const m=(a+b)/2;if(naLente(m,q)[1]>y)a=m;else b=m}return naLente((a+b)/2,q)};
/* empurra para a frente o que ficaria atrás do vidro: `sobe` é o quanto o vidro da moto está mais alto que LENTE, `larg(y)` o quanto está mais largo */
export const naFrenteDoVidro=(m,subiu,larg,folga=2.5)=>m.move(p=>{const y=p[1]-subiu,w=meiaLente(lim(y,774,945))*larg(p[1]),q=p[2]/w;if(Math.abs(q)>1.04||y>990||p[0]<1080)return p;const x=noVidro(Math.min(y,936),lim(q,-1,1))[0]+folga-Math.max(0,y-936)*1.35,k=lim((1.04-Math.abs(q))/.16);return p[0]<x?[mix(p[0],x,k*k*(3-2*k)),p[1],p[2]]:p});
export function refletor(){
  const zs=[],ys=[];for(let i=0;i<COLS.length-1;i++)for(let k=0;k<=15;k++)zs.push([mix(COLS[i]+(k?0:.05),COLS[i+1]-(k===15?.05:0),k/15),i]);for(let y=950;y>=762;y-=1.1)ys.push(y);
  const m=grade((a,b)=>{const y0=ys[Math.round(a*(ys.length-1))],[z0,i]=zs[Math.round(b*(zs.length-1))],w=meiaLente(lim(y0,774,945)),q=lim(z0/w,-1,1),p=noVidro(y0,q),y=p[1],z=p[2],r=Math.hypot((y-ESP[1])/RE[0],z/RE[1]),beira=lim(Math.min((1-Math.abs(q))*w,y-naLente(1,q)[1],naLente(0,q)[1]-y)/5);
    const f=(z-COLS[i])/(COLS[i+1]-COLS[i])-.5,L=COLS[i+1]-COLS[i],alto=y>ESP[1]+4,t=Math.max(0,1-r*r),d=66*t*t/(t+.18),
      dentroR=2+d+lim((1-r)*3)*(L*.3*(.25-f*f)+(alto?-1:1)*TOMBO[i]*L*f+(alto?3:0));
    const g=Math.atan2(y-(ESP[1]+10),Math.abs(z)-50)*6.5,h=g-Math.floor(g),fora=2;
    return [p[0]-1.6-beira*(r<1?dentroR:fora),y,z]},ys.length-1,zs.length-1);
  m.uv=m.v.map(p=>[(p[2]+110)/220,(p[1]-760)/190]);return m;
}
export const bandeja=()=>grade((s,v)=>{const q=mix(-1,1,v),p=naLente(s,q),c=[1150,862],d=Math.max(Math.abs(q),Math.abs(2*s-1));return [p[0]-(d<.9?109:d>.99?22:15),p[1]+(p[1]-c[1])*.02,p[2]*mix(1.08,1.03,Math.min(1,s*1.6))]},40,60);
/* Rebaixo em V na testa da bolha, marcado na foto F: a chapa cai de uma vez na linha de cima e do lado de fora, e volta aos poucos */
function vincoBolha(m){
  const F=volta('F'),lab=curva([[0,364],[45,349],[82,331],[111,296]]),lado=curva([[290,112],[331,103],[398,84],[440,78]]),n=uni([.66,.75,0]);
  const fd=p=>{if(p[0]<1080)return 0;const [u,v]=F(p),h=Math.abs(u-513);if(h>116||v<285||v>440)return 0;const dl=v-lab(Math.min(h,111)),dx=(lado(v)-h);if(dl<=0||dx<=0)return 0;const larg=mix(20,34,lim(h/100)),q=Math.min(dl/larg,dx/Math.max(4,lado(v)-78));return -4.2*lim(q)*(1-suave(372,440,v))};
  const perto=p=>{if(p[0]<1080||p[1]<930)return false;const [u,v]=F(p);return Math.abs(u-513)<125&&v>280&&v<450};
  for(let k=0;k<2;k++){const meio=new Map(),T=[],M=(a,b)=>{const c=a<b?a+'_'+b:b+'_'+a;if(!meio.has(c)){meio.set(c,m.v.length);m.v.push(m.v[a].map((x,i)=>(x+m.v[b][i])/2));if(m.uv)m.uv.push([0,0])}return meio.get(c)};
    const marca=m.t.map(t=>t.some(i=>perto(m.v[i]))),ar=new Set();m.t.forEach((t,q)=>{if(marca[q])for(let i=0;i<3;i++)M(t[i],t[(i+1)%3])});
    m.t.forEach((t,q)=>{const [a,b,c]=t;if(marca[q]){const x=M(a,b),y=M(b,c),z=M(c,a);T.push([a,x,z],[x,b,y],[z,y,c],[x,y,z]);return}
      /* vizinho: abre só no lado que foi cortado, para não sobrar fresta */let l=[a,b,c],pol=[];for(let i=0;i<3;i++){const A=l[i],B=l[(i+1)%3],k=A<B?A+'_'+B:B+'_'+A;pol.push(A);if(meio.has(k))pol.push(meio.get(k))}for(let i=1;i<pol.length-1;i++)T.push([pol[0],pol[i],pol[i+1]])});m.t=T}
  m.v=m.v.map(p=>{const d=fd(p);return d?soma(p,n,d):p});return m;
}
export function queixo(){
  /* queixo em V, com os dois braços que sobem por baixo da carenagem pintada */
  const q=linhas({t:[[1218,759,0],[1216,763,30],[1212,769,60],[1202,776,94],[1146,765,105],[1080,818,122],[1058,846,122]],l:[[1219,746,0],[1216,751,30],[1209,759,62],[1197,767,94],[1140,756,103],[1074,810,118],[1052,842,118]],u:[[1164,736,0],[1163,738,30],[1158,743,56],[1149,751,78],[1115,754,90],[1068,806,105],[1048,838,106]],r:[[1108,745,0],[1108,746,30],[1106,748,50],[1101,753,66],[1094,762,76],[1062,804,97],[1046,836,98]]});
  return casco({...q,vincos:[[seq('l',0,6),1.6],[['t0','l0','u0','r0'],2],[seq('t',0,3),2]],cantos:{l0:2,t0:9,t3:2,l3:2},nivel:3,espelha:true,meio:1.6,aba:3,fora:()=>[0,-1,0]});
}
export function faixaLente(a){
  /* faixa preta entre a carenagem pintada e a lente, com os degraus de quina viva; a fileira w dobra para trás e fecha a fresta por baixo da carenagem */
  for(const s of [1,-1]){const z=p=>[p[0],p[1],p[2]*s],o=[[1095,949,125],[1124,896,123],[1149,861,117],[1170,832,111],[1182,822,103],[1200,780,95]],i=[[1102,954,105],[1131,908,106],[1154,882,103.5],[1178,852,98],[1190,817,92],[1198,781,84]];
    a.junta(casco({...linhas({w:o.map((p,k)=>z([p[0]-16,p[1],p[2]+(k>4?0:5)])),o:o.map(z),i:i.map(z)}),vincos:[[seq('o',0,5),2]],cantos:{w0:9,o0:9,i0:9,w5:9,o5:9,i5:9},nivel:3,aba:5,fora}));
    const O=curva3d(o),I=curva3d(i);for(const [A,B,C,q] of [[.36,1.0,.1,.5],[1.0,1.7,.66,.62],[2.0,2.55,1.6,.62]]){const p=[[0,1,2].map(k=>mix(O(A/5)[k],I(A/5)[k],.12)),[0,1,2].map(k=>mix(O(B/5)[k],I(B/5)[k],q)),[0,1,2].map(k=>mix(O(C/5)[k],I(C/5)[k],.16))],nr=uni(cruzN(sub(p[1],p[0]),sub(p[2],p[0]))),d=nr[2]<0?-1:1,al=[0,1].map(i=>soma(p[i],nr,d*(i?1.6:3.4))),m=new Malha(),id=[...al,p[2],p[0],p[1]].map(q=>m.ponto(z(q)));
      /* degrau: triângulo chato que levanta na quina de baixo */for(const f of [[0,1,2],[0,3,4],[0,4,1],[0,2,3],[1,4,2]])m.t.push(f.map(i=>id[i]));a.junta(viraFora(m,z(soma(p[0],nr,-d*20))))}}
  return a;
}
export function bolha(){
  const g=linhas({c:[[1064,1063,0],[1095,1048,0],[1122,1030,0],[1146,1006,0],[1169,978,0],[1194,940,0]],a:[[1060,1054,45],[1091,1040,42],[1117,1022,38],[1140,999,33],[1162,973,27],[1186,940,17]],b:[[1044,1037,85],[1074,1023,77],[1104,1008,66],[1127,990,55],[1153,965,42],[1178,940,29]],e:[[995,1003,115],[1036,998,107],[1086,998,82],[1111,987,64],[1138,964,50],[1168,940,37]]});
  const a=vincoBolha(casco({...g,vincos:[[seq('b',0,3),1.3]],cantos:{c5:9,e0:9,e5:9,b0:1},nivel:4,espelha:true,meio:1.5,aba:4,fora:()=>[1,1,0]}));
  a.junta(queixo());faixaLente(a);
  return a;
}
export function aranha(){
  const a=placa([[1004,1006],[1040,955],[1046,915],[1078,868],[1086,832],[1096,796],[1112,800],[1118,870],[1102,940],[1086,985],[1046,1008]],-97,97,{passo:10,ch:12});
  for(const k of [1,-1])a.junta(placa([[2150,880],[2215,893],[2305,945],[2325,1005],[2262,1025],[2195,960]].map(([u,v])=>tf(u,v,112).slice(0,2)).map(p=>[p[0],p[1]+SOBE]),k>0?104:-112,k>0?112:-104,{passo:10,ch:3}));
  return a;
}
/* Pisca: gota deitada, com a lente na frente. `c` é o centro da base, d o sentido (1 frente, -1 trás) */
export function pisca(c,s,d,esc=1){
  const w=curva([[0,17],[.12,23],[.3,25.5],[.55,22],[.8,13],[.94,6],[1,1.5]]),L=84*esc,P=(q,g,k=1)=>{const r=w(q)*esc*k;return [c[0]+d*(r*1.18*Math.cos(g)+(q*-6)),c[1]+r*Math.sin(g)+q*3,s*(c[2]+q*L)]};
  const cor=J(grade((a,b)=>P(a,mix(Math.PI*.56,Math.PI*1.44,b)),24,24),grade((a,b)=>P(0,b*2*Math.PI,1-a),1,28)),len=grade((a,b)=>P(a,mix(-Math.PI*.56,Math.PI*.56,b)),24,20),/* refletor em concha, com frisos em pé */fundo=grade((a,b)=>{const q=mix(.02,.97,a),g=mix(-1,1,b)*Math.PI/2,p=P(q,g,.95),r=w(q)*esc,v=Math.sin(g)**2,f=Math.abs((a*11)%1-.5)*2;return [c[0]+d*(r*(.3*v-.62*(1-v))+q*-6+3.2*(f-.5)*(1-v)),p[1],p[2]]},110,14);
  return {cor,len,fundo,lamp:torno([c[0]-d*10,c[1]+2,s*(c[2]+30*esc)],[d,0,0],[[5,-6],[6.4,0],[6.8,8],[5.2,14],[2.6,17],[0,17.6]],20)};
}

/* ---------- O que não se toca: farol, painel, piscas, banco, alças, lanterna e suporte da placa ---------- */
export function banco(){
  const g=linhas({c:[[-206,890,0],[-150,899,0],[-30,883,0],[58,866,0],[106,840,0],[160,816,0],[235,801,0],[320,800,0],[388,812,0],[434,838,0],[459,848,0]],
    s:[[-204,888,46],[-148,894,64],[-28,877,84],[60,859,94],[112,831,101],[166,809,105],[238,796,103],[322,795,92],[392,805,72],[440,832,58],[468,836,54]],
    w:[[-196,877,73],[-132,872,102],[-20,846,129],[70,816,143],[126,786,150],[186,766,152],[256,746,149],[332,742,140],[402,742,124],[446,768,112],[466,792,92]],
    b:[[-182,864,78],[-112,850,108],[0,806,131],[92,762,138],[152,735,140],[216,714,140],[286,699,136],[350,689,128],[399,685,121],[421,700,118],[440,742,108]],
    f:[[-178,858,60],[-110,842,70],[0,796,80],[92,752,90],[152,725,90],[216,706,90],[286,692,90],[350,684,90],[390,684,84],[405,700,80],[420,742,70]]});
  return casco({...g,vincos:[[seq('s',2,6),.9],[seq('b',0,10),2],[['c3','s3'],.5]],nivel:4,espelha:true,aba:3,fio:0,fora:p=>[p[0]*0,p[1]-700,p[2]]});
}
export function alca(){
  const g=linhas({o:[[-82,805,112],[-120,830,145],[-163,855,165],[-230,879,142],[-290,893,102],[-326,894,72]],i:[[-58,820,108],[-96,848,124],[-150,879,134],[-222,897,113],[-284,904,82],[-322,900,60]],n:[[-66,808,100],[-106,834,118],[-156,864,130],[-224,882,108],[-284,892,76],[-318,890,58]],u:[[-86,797,106],[-126,819,139],[-172,842,158],[-236,866,134],[-294,884,95],[-324,887,66]]},true);
  return casco({...g,vincos:[[seq('o',0,5),2.5],[seq('i',0,5),2],[seq('n',0,5),1],[seq('u',0,5),2]],nivel:3,aba:0,fio:0,fora:p=>[0,p[1]-(p[2]>150?870:850),0]});
}
export function traseira(add){
  add('lanterna_fundo','fundo_vermelho',grade((s,v)=>{const a=mix(-1,1,v),y=mix(876,786,s),x=curva([[786,-216],[830,-256],[876,-300]])(y),w=curva([[786,34],[830,58],[876,46]])(y);return [x+8,y,a*w*.96]},12,16),40);
  add('lanterna_lente','lente_vermelha',grade((s,v)=>{const a=mix(-1,1,v),y=mix(880,780,s),x=curva([[780,-212],[830,-264],[880,-312]])(y),w=curva([[780,34],[830,62],[880,48]])(y);return [x-10*(1-a*a)*Math.sin(Math.PI*lim(s*.9+.1)),y,a*w]},24,28),60);
  add('miolo_rabeta','preto_fosco',placa([[-312,882],[-205,884],[-60,806],[90,722],[170,704],[60,660],[-30,682],[-120,738],[-205,776],[-250,836]],-54,54,{ch:16}),40);
  /* braço, suporte da placa e placa */
  const L=J(placa(contorno([[-318,742],[-262,752],[-205,772],[-100,742],[-60,706,1],[-120,716],[-200,712],[-228,688],[-262,684],[-300,706]],8),-46,46,{passo:9,ch:10}),
    casco({...linhas({a:[[-262,704,0],[-300,640,0],[-335,560,0],[-374,492,0]],b:[[-258,706,40],[-296,642,36],[-332,562,26],[-368,496,14]],d:[[-240,712,76],[-276,655,78],[-300,618,74],[-318,590,34]],e:[[-222,706,70],[-262,640,66],[-296,580,40],[-340,520,14]]}),vincos:[[seq('b',0,3),1.4]],nivel:3,espelha:true,aba:8,fora:()=>[-1,0,0]}));
  add('suporte_placa','preto',L,38);
  const pl=(x,y,z)=>{const d=[-.5,-.866],n=[-.866,.5];return [-292+d[0]*y+n[0]*z,668+d[1]*y+n[1]*z,x]};
  add('placa','placa',placa([[-99,8,1],[99,8,1],[99,176,1],[-99,176,1]],12,14,{passo:99,ch:.6}).move(p=>pl(p[0],p[1],p[2])),30);
  add('placa_verso','preto',placa([[-99,8,1],[99,8,1],[99,176,1],[-99,176,1]],9,12,{passo:99,ch:.6}).move(p=>pl(p[0],p[1],p[2])),30);
  for(const s of [1,-1]){for(const y of [2,46])add('paraf_placa'+s+y,'zinco',parafuso(pl(50*s,y,14),[-.866,.5,0],5,4));
    add('gancho'+s,'preto_brilho',tubo([[70,676,118*s],[78,650,150*s],[70,634,156*s],[58,640,158*s],[60,652,156*s]],4,{lados:10,passo:4}));
    add('trava_garupa'+s,'preto',tubo([[60,690,110*s],[88,668,124*s],[120,664,124*s],[170,680,118*s],[196,694,108*s]],8,{lados:12}))}
  add('luz_placa','preto',caixa([-296,700,0],[34,22,54],6));
}
const PISCA_D=[FURO_PISCA[0]+12,FURO_PISCA[1]+3+SOBE,190],PISCA_T=[-276,724,122];
export function piscas(add){
  for(const [n,c,d,e] of [['diant',PISCA_D,1,1.06],['tras',PISCA_T,-1,1]])for(const s of [1,-1]){const p=pisca([c[0],c[1],c[2]],s,d,e),cx=c[0]-d*4;
    add(`pisca_${n}${s}`,'preto',J(p.cor,n==='diant'?J(cil([FURO_PISCA[0],FURO_PISCA[1]+SOBE,s*128],[FURO_PISCA[0]+3,FURO_PISCA[1]+SOBE,s*158],23.5,36,22),cil([FURO_PISCA[0]+3,FURO_PISCA[1]+SOBE,s*156],[cx,c[1],s*(c[2]+3)],21,32,17)):cil([cx,c[1],s*40],[cx,c[1],s*(c[2]+3)],17,28,15)),44);
    add(`pisca_fundo_${n}${s}`,'refletor_pisca',p.fundo,12);add(`pisca_lente_${n}${s}`,'vidro',p.len,60);add(`pisca_lamp_${n}${s}`,'bulbo',p.lamp)}
}
export function farol(ad){const add=(id,mat,m,a)=>ad(id,mat,sobe(m),a);
  add('farol_bandeja','preto_fosco',bandeja());add('farol_refletor','visor_refletor',refletor(),42);add('farol_lente','vidro',lente(),60);
  add('farol_lampada','cristal',J(tubo([[1140,848,0],[1186,848,0]],q=>9*(q>.9?.75:1),{lados:20})));add('farol_soquete','cromado',J(torno([1136,848,0],[1,0,0],[[24,0],[24,6],[20,9],[13,9],[12,14],[9,14]],32)));
  add('farol_filamento','lampada',cil([1146,848,0],[1172,848,0],3.2,12));add('farol_capuz','inox',J(torno([1180,848,0],[1,0,0],[[11.5,-9],[12,-2],[11,4],[8,7.5],[4,9],[0,9.4]],32)));
  /* lâmpada pequena, no canto do lado direito e do esquerdo */for(const k of [1,-1])add('farol_lanterna'+k,'cristal',cil([1122,915,76*k],[1140,912,78*k],5,14,3.5));
  /* faixa canelada nos dois lados do vidro */for(const k of [1,-1])add('farol_frisos'+k,'friso_vidro',grade((s,v)=>{const p=naLente(mix(.03,.98,s),k*mix(mix(.95,.86,lim(s*2)),1,v));return [p[0]-.7-.9*Math.sin(Math.PI*v)*Math.abs(((s*70)%1)-.5)*2,p[1],p[2]]},280,4),20);
}
/* Painel: a moldura de painel-cg.mjs, encostada na bolha da moto (opcoes.bolha; sem ela, a da Titan 2022) */
export const painel160=(add,opcoes={})=>painelCG(add,{bolha:sobe(bolha()),...opcoes});
export function restoTitan160(solta){const o=[],add=(id,mat,q,a)=>o.push(solta('r_'+id,mat,q,a));
  farol(add);painel160(add);piscas(add);traseira(add);add('banco','banco',banco(),60);for(const s of [1,-1])add('alca'+s,'alca',s>0?alca():alca().espelhada(),44);
  for(const s of [1,-1])add('janela_rabeta'+s,'fosco',s>0?janelaRabeta():janelaRabeta().espelhada(),25);return o}

export function plasticosTitan160({poe,par}){
  const tq=tanque();poe('tanque','tanque',tq.corpo,60);poe('tampa_tanque','metal',tq.tampa,34);
  par('aba','pintura',abaExterna(),44);const ai=abaInterna();par('aba_interna','fosco',ai,34);par('vao_aba','furo',vaoAba(ai),40);
  par('tampa_lateral','lateral',tampaLateralA(),34);par('tampa_lateral_b','textura_cg',tampaLateralB(),30);
  par('paraf_lateral','inox',allen([459,443,177],[0,0,1],7));
  par('rabeta','rabeta',rabeta(),44);poe('rabeta_central','fosco',rabetaCentral(),44);
  poe('paralama_dianteiro','pintura2',paralama(),46);
  par('lateral_farol','bico',sobe(lateralFarol()),27);poe('bolha','fosco',sobe(bolha()),44);poe('aranha','fosco',aranha(),36);
}
