// Carenagens da CG 160 Titan e Fan de 2025 e 2026. O tanque de metal fica escondido embaixo de três capas de plástico.
// Medidas em mm. U(u,v,z) é um ponto da foto lateral da edição especial de 2026, a uma distância z do meio; V, da foto de três quartos da Titan de 2025. Os pontos escritos direto em mm saíram do cruzamento das duas (fotocg.mjs).
import {casco as liso} from './casco.mjs';
import {naFoto} from './fotocg.mjs';
import {allen,caixa,chapa,cil,contorno,curva,grade,Malha,mix,parafuso,placa,soma,torno,tubo,uni} from './geo.mjs';
import {cunha,linhas,naChapa,painel160,pisca,seq,uvLado} from './plasticos-titan160.mjs';
import {uvPara} from './plasticos-titan160-2016.mjs';
const TAU=Math.PI*2,fora=p=>[0,0,p[2]>=0?1:-1];
const J=(...l)=>{const m=new Malha();l.forEach(x=>m.junta(x));return m},U=(u,v,z)=>naFoto('U',u,v,z),V=(u,v,z)=>naFoto('V',u,v,z),lu=l=>l.map(p=>U(...p)),u=(a,b,z)=>naFoto('u',a,b,z),v=(a,b,z)=>naFoto('v',a,b,z); // letra minúscula: peça que vira com o guidão
const noU=o=>Object.fromEntries(Object.entries(o).map(([k,p])=>[k,U(...p)]));
/* O alisamento encolhe a gaiola; aqui ela é aumentada antes, para a chapa pronta passar em cima dos pontos medidos */
function casco(o,voltas=3,forca=.75){
  const alvo=o.pontos,n=Object.keys(alvo);let P=alvo;
  for(let v=0;v<voltas;v++){const b=liso({...o,pontos:P,nivel:2}).base;P=Object.fromEntries(n.map((k,i)=>[k,alvo[k].map((x,c)=>c===2&&o.espelha&&!x?0:P[k][c]+(x-b[i][c])*forca)]))}
  return liso({...o,pontos:P});
}

/* ---------- Capas do tanque ---------- */
/* Emenda entre a capa do lado e a do meio */
const EMENDA=[[1445,757,48],[1500,700,50],[1565,648,51],[1640,621,56],[1710,608,65],[1760,608,73],[1820,625,77],[1875,645,76],[1915,678,70],[1950,738,58]];
export const uvTanque=([x,y,z])=>[x,500+200*Math.atan2(z,y-720)];
export function capaTanque(){
  const P={...linhas({t:lu(EMENDA),s:lu([[1441,785,80],[1500,722,94],[1562,680,105],[1637,655,115],[1705,648,146],[1762,648,177]]),m:lu([[1398,832,104],[1480,805,130],[1555,780,144],[1625,755,152],[1690,745,154],[1752,745,160]]),
    k:lu([[1320,922,126],[1420,935,132],[1530,900,135],[1620,872,134],[1700,858,134],[1765,845,150]]),l:lu([[1300,937,128],[1400,962,148],[1513,984,161],[1532,972,158],[1526,943,138],[1546,930,135],[1625,908,130],[1712,882,130]])}).pontos,
    P1:[739,911,206],m5:[724,841,157],vc:[768,801,163],P2:[836,887,203],P3:[869,838,215],P4:[802,804,206],b2:[842,889,187],f3:[892,825,212],x:U(1957,745,100),e6:U(1812,840,168),n1:[801,787,184],n2:[791,780,162],y1:[1012,776,126],y2:[1002,752,130],y3:[968,806,158]};
  const F=[];for(let i=0;i<5;i++)F.push([`t${i}`,`t${i+1}`,`s${i+1}`,`s${i}`],[`s${i}`,`s${i+1}`,`m${i+1}`,`m${i}`],[`m${i}`,`m${i+1}`,`k${i+1}`,`k${i}`]);
  F.push(['t5','t6','P1','s5'],['t6','t7','P2','P1'],['t7','t8','x','P2'],['t8','t9','x'],['s5','P1','m5'],['m5','P1','P4','vc'],['vc','P4','n1','n2'],['m5','vc','n2','k5'],['P1','P2','P3','P4'],['P4','P3','f3','n1'],['P2','b2','f3','P3'],['P2','x','b2'],['x','f3','b2'],['k5','n2','e6'],['x','y1','y2','y3'],['x','y3','f3'],
    ['k0','k1','l1','l0'],['k1','l3','l2','l1'],['k1','k2','l4','l3'],['k2','l5','l4'],['k2','k3','l6','l5'],['k3','k4','l7','l6'],['k4','k5','e6','l7']);
  return casco({pontos:P,faces:F,vincos:[[['P1','P4'],4],[['P4','P3'],4],[['P1','P2'],1.6],[['P2','P3'],3.4],[['P4','n1'],4],[seq('k',0,4),2],[['m5','vc'],.4]],cantos:{t0:3,t9:9,y1:3,y2:3,l0:9,l2:4,l3:4,l4:4,l7:9,f3:9,x:3,P1:.6,P3:9,P4:9,P2:3.4,n1:9,n2:9,e6:2,b2:3},nivel:4,aba:4,fora:p=>[p[0]-670,p[1]-790,p[2]],uv:uvTanque});
}
/* Capa do meio: preta, do guidão até o banco, com o bocal na frente */
export function capaCentral(){
  const g=linhas({c:lu([[1433,753,0],[1492,694,0],[1556,641,0],[1640,611,0],[1705,598,0],[1757,596,0],[1820,611,0],[1880,629,0],[1932,646,0],[1969,732,0]]),a:lu([[1434,753,28],[1493,694.5,29],[1557,641.5,30],[1640,611.5,33],[1705,598.5,40],[1757,596.5,46],[1820,611.5,50],[1880,629.5,49],[1931,647,42],[1967,732,34]]),
    b:lu(EMENDA.map(([u,v,z],i)=>[u+(i>7?4:0),v-3.5+(i>7?-2:0),z-1.5]))});
  return casco({...g,vincos:[[seq('a',0,9),.8],[['c8','a8','b8'],2]],cantos:{b0:9,b9:9,b8:1},nivel:4,espelha:true,aba:9,fora:p=>[p[0]-670,p[1]-790,0]});
}

/* ---------- Aba: a asa em ponta, com o vinco de baixo e a boca de ar preta na frente ---------- */
const W={w8:[818,901,179],wa:[832,884,194],wf:[894,826,222],w6:[806,785,190],w7:[834,770,214],w5:[886,710,222],w1:[993,832,200],wb:[966,822,217],w3:[986,803,220],w4:[1079,691,198],w9:[1060,668,204],tip:[1108,657,193],w2:[1012,804,187],w10:[1096,682,184]};
export function abaExterna(){
  const P={...W,m1:[928,800,224],m2:[935,742,222],m3:[1026,745,214],sa:[905,867,192],sb:[902,855,206],c1:[940,722,216],bx:[1000,679,206],ta:[690,734,133],tb:U(1800,848,166),tl:U(1840,896,178)};
  return casco({pontos:P,faces:[['ta','tb','tl'],['tb','w6','w7','tl'],['tl','w7','w5'],['w8','sa','sb','wa'],['sa','w1','wb','sb'],['wa','sb','wf'],['sb','wb','m1','wf'],['wb','w3','m1'],['w6','wf','m1','w7'],['w7','m1','m2','c1'],['m1','w3','m3','m2'],['m2','m3','w9','c1'],['m3','w4','w9'],['w7','c1','w5'],['c1','w9','bx','w5'],['w9','w4','tip','bx'],['w1','w2','w3','wb'],['w4','w10','tip']],
    vincos:[[['wa','sb','wb','w3'],4],[['w1','wb'],1],[['w7','c1','w9'],2.6],[['w6','w7','w5'],2.6]],cantos:Object.fromEntries(['ta','w8','w1','w2','w3','w4','w5','w6','tip','w10','wa','wf','wb'].map(k=>[k,9])),nivel:4,aba:0,fio:0,fora,uv:uvLado});
}
/* Parte preta: o braço que vem de trás por baixo da capa do tanque, com trechos retos e quina no encontro deles, e a caixa de quatro lados embaixo da asa */
export function abaInterna(){
  const P={...linhas({u:lu([[1528,946,126],[1572,926,126],[1610,912,126],[1703,886,112],[1742,884,108],[1840,906,130],[1945,931,160]]),r:lu([[1522,978,133],[1580,960,132],[1635,944,131],[1730,915,127],[1775,910,124],[1870,925,149],[1962,940,176]]),
    g:lu([[1575,1000,133],[1610,990,128],[1640,994,123],[1730,960,120],[1766,955,120],[1830,967,122],[1935,941,164]]),h:lu([[1580,1004,100],[1612,994,98],[1642,999,96],[1728,978,92],[1764,975,92],[1835,985,98],[1905,1012,110]])}).pontos,
    q:[897,679,193],c1:U(1920,1038,160),c2:U(1985,1040,158),c3:[1000,653,192],c4:[1029,654,173],b1:U(1902,1069,130),b2:U(1980,1066,132),w5:[886,706,214],w4:[1090,664,186]};
  const F=[];for(let i=0;i<6;i++)for(const [a,b] of ['ur','rg','gh'])F.push([a+i,a+(i+1),b+(i+1),b+i]);
  const m=casco({pontos:P,faces:[...F,['u6','w5','q','r6'],['r6','q','c1','g6'],['g6','c1','b1','h6'],['q','c3','c2','c1'],['c1','c2','b2','b1'],['c2','c3','c4','b2'],['w5','w4','c3','q'],['w4','c4','c3']],
    vincos:[[seq('r',0,6).concat('q'),2.2],[seq('g',0,6),3],[['q','c1','b1'],4],[['q','c3'],4],[['c1','c2','c3'],4],[['g6','b1'],1]],cantos:{u0:9,u6:9,w5:9,w4:9,r0:9,g0:9,g1:3,g2:3,g3:1.6,g4:1.6,g5:1.5,r3:.8,r4:.8,u3:1,u4:1,q:3,c1:3,c2:3,c3:4,c4:9,b1:9,b2:9,h0:9,h6:3},nivel:4,aba:6,fora:p=>[0,.2,1]});
  /* duas aletas em cima do braço */
  for(const l of [[[1574,924],[1600,934],[1627,948]],[[1627,913],[1655,922],[1686,935]]]){const q=l.map(([a,b])=>{const p=U(a,b,128);return [p[0],p[1],naChapa(m,p)]});m.junta(tubo([[q[0][0],q[0][1],q[0][2]+1],[q[1][0],q[1][1],q[1][2]+4],[q[2][0],q[2][1],q[2][2]+5]],4.6,{lados:4}))}
  return m;
}
/* Boca de ar na frente da asa: o plástico dobra para dentro numa parede preta, com três aletas presas nela e a barra comprida na beira */
export function bocaAba(){
  const g=linhas({d:[[958,803,214],[1004,746,208],[1050,687,197]],e:[[983.5,802,216.5],[1030,746,205.5],[1076.5,690.5,194.5]],f:[[991,800,197],[1036,745,191],[1079,690,181]],g:[[1003,801,190],[1046,745,184],[1087,689,176]],h:[[1004,802,199],[1047,746,194],[1088,690,188]],k:[[1013,803,192],[1056,747,187],[1097,688,182]],l:[[1009,800,183],[1052,744,178],[1093,685,173]],i:[[994,798,160],[1034,742,154],[1072,682,148]],j:[[956,800,142],[992,735,138],[1026,672,134]]});
  const m=casco({...g,vincos:[[seq('f',0,2),2],[seq('g',0,2),3],[seq('h',0,2),3.4],[seq('k',0,2),3.4],[seq('l',0,2),3]],cantos:Object.fromEntries([...'defghklij'].flatMap(c=>[[c+0,9],[c+2,9]])),nivel:3,aba:0,fio:0,fora:p=>[1,.6,1]});
  m.junta(casco({pontos:{a:[970,816,204],b:[1010,803,184],c:[1000,750,128],d:[945,806,140],e:[1000,780,156]},faces:[['a','b','e','d'],['b','c','e'],['e','c','d']],cantos:{a:9,b:9,c:9,d:9},nivel:2,aba:3,fora:()=>[.3,1,0]})); // fecha o vão entre a asa e o tanque
  /* prateleira preta que entra por baixo da capa do tanque e fecha a emenda da asa com ela */
  m.junta(casco({pontos:{a0:[692,733,126],a1:[752,757,165],a2:[787,776,183],a3:[807,785,191],am:[850,805.5,208],a4:[894,826.5,221.5],a5:[832,884,193],b0:[700,745,100],b1:[745,765,110],b2:[792,790,120],b3:[815,800,130],bm:[840,815,140],b4:[850,840,140],b5:[830,870,140]},faces:[['a0','a1','b1','b0'],['a1','a2','b2','b1'],['a2','a3','b3','b2'],['a3','am','bm','b3'],['am','a4','b4','bm'],['a4','a5','b5','b4']],cantos:{a0:9,a1:3,a2:3,am:3,a3:9,a4:9,a5:9,b0:9,b5:9},nivel:2,aba:0,fio:0,fora:()=>[0,1,.3]}));
  for(const t of [.2,.48,.76]){const p=(a,x)=>[0,1,2].map(c=>mix(g.pontos[a+0][c],g.pontos[a+2][c],x)),a=p('e',t),b=p('h',t+.13);m.junta(tubo([[a[0],a[1],a[2]-9],[mix(a[0],b[0],.5),mix(a[1],b[1],.5),mix(a[2],b[2],.5)-6],[b[0],b[1],b[2]-6]],4.4,{lados:4,passo:4}))}
  return m;
}

/* ---------- Tampa lateral: placa em losango com chanfro em volta, e a peça de baixo com o vinco e o rasgo ---------- */
export function tampaLateralA(){
  const P=noU({t0:[1157,914,119],g0:[1164,940,124],h0:[1178,962,125],b0:[1174,980,116],t1:[1230,926,128],g1:[1225,946,138],h1:[1204,1006,137],b1:[1205,1025,126],t2:[1307,938,134],g2:[1310,965,147],h2:[1284,1055,151],b2:[1283,1071,140],
    t3:[1400,962,138],g3:[1395,987,152],h3:[1364,1099,160],b3:[1364,1116,149],t4:[1500,985,141],g4:[1480,1010,153],h4:[1440,1090,159],b4:[1440,1106,149],t5:[1549,1004,140],g5:[1525,1027,150],h5:[1498,1078,155],b5:[1508,1093,146],e1:[1546,1031,141]});
  const F=[];for(const [a,b] of ['tg','gh','hb'])for(let i=0;i<5;i++)F.push([a+i,a+(i+1),b+(i+1),b+i]);F.push(['t5','e1','g5'],['g5','e1','b5','h5']);
  return casco({pontos:P,faces:F,vincos:[[seq('g',0,5),1.6],[seq('h',0,5),4],[['g5','h5'],2.2]],cantos:{t0:9,b0:9,b3:3,b5:9,e1:3,t5:9,h3:3,h1:1.5,g1:1},nivel:4,aba:7,fora,uv:uvLado});
}
export function tampaLateralB(){
  const P=noU({a0:[1168,970,110],a1:[1204,1029,122],a2:[1283,1075,136],a3:[1364,1120,145],a4:[1510,1096,142],i0:[1176,955,100],i1:[1212,1012,108],i2:[1291,1058,122],i3:[1368,1100,131],i4:[1504,1076,128],r1:[1262,1110,125],r2:[1307,1181,133],f1:[1318,1202,128],f2:[1400,1196,146],f3:[1478,1184,150],m:[1396,1160,152],q1:[1128,1043,98],q2:[1165,1112,96],q3:[1246,1220,102]});
  return casco({pontos:P,faces:[['i0','i1','a1','a0'],['i1','i2','a2','a1'],['i2','i3','a3','a2'],['i3','i4','a4','a3'],['a0','a1','r1','q1'],['q1','r1','q2'],['r1','r2','q3','q2'],['r2','f1','q3'],['a1','a2','m','r1'],['r1','m','f2','r2'],['r2','f2','f1'],['a2','a3','a4','m'],['m','a4','f3','f2']],
    vincos:[[['a1','r1','r2','f1'],2.6],[seq('a',0,4),4]],cantos:{a0:9,a4:9,i0:9,i4:9,a3:3,f3:3,f1:9,q3:9,q1:2},nivel:4,aba:7,fora,uv:uvLado});
}
const decal=(m,l,d=.7)=>placa(l,0,.6,{passo:3,ch:0}).move(p=>[p[0],p[1],naChapa(m,p)+d+p[2]]);
/* Caixa facetada ao lado do cilindro: uma face plana com chanfro em volta e o rebaixo que afunda até o rasgo comprido em pé */
const RASGO=[[1554,1038],[1565,1045],[1553,1087],[1540,1086]];
export function caixaAr(){
  const P=noU({a:[1540,1027,157],b:[1554,1010,160],c:[1620,999,162],d:[1676,1021,146],n:[1666,1056,141],e:[1654,1094,136],f:[1566,1119,144],g:[1516,1100,148],A:[1560,1017,166],C:[1622,1005,168],D:[1655,1014,166],M:[1642,1050,167],E:[1632,1084,164],F:[1545,1103,158],G:[1526,1092,155],
    s1:[...RASGO[0],165],s2:[1606,1060,167.5],s3:[1604,1080,165],s4:[...RASGO[3],158.5],t1:[...RASGO[1],155],t2:[...RASGO[2],150]}),o=[...'abcdnefg'],B={};for(const k of o)B[k+'0']=[P[k][0],P[k][1],66];
  const F=[['a','b','A'],['b','c','C','A'],['c','d','D','C'],['d','n','M','D'],['n','e','E','M'],['e','f','F','E'],['f','g','G','F'],['g','a','A','G'],['A','C','s2','s1'],['C','D','M','s2'],['M','E','s3','s2'],['E','F','s4','s3'],['F','G','s4'],['G','A','s1','s4'],['s1','s2','t1'],['s2','s3','t2','t1'],['s3','s4','t2'],['s1','t1','t2','s4']];
  o.forEach((k,n)=>{const q=o[(n+1)%o.length];F.push([k,q,q+'0',k+'0'])});
  const v=l=>l.split(' ').map(x=>[[...x],3.4]),r=[['s4','s1','t1','t2','s4'],['s1','s2'],['s3','s4']].map(l=>[l,4]);
  return casco({pontos:{...P,...B},faces:F,vincos:[...v('ACDMEFGA dD eE fF gG bA ab bc cd dn ne ef fg ga'),...r,...o.filter(k=>k!=='n').map(k=>[[k,k+'0'],2])],cantos:Object.fromEntries([...o,...'ACDEFG'].map(k=>[k,2.4]).concat(['s1','s4','t1','t2'].map(k=>[k,9]))),nivel:4,aba:0,fio:0,fora:p=>[p[0]-600,p[1]-590,p[2]-105]});
}

/* ---------- Rabeta: a lâmina brilhante do lado, a carcaça preta da lanterna e a tampa preta perto do banco ---------- */
export function rabeta(){
  const P=noU({t0:[560,688,72],t1:[650,716,92],t2:[745,745,99],t3:[830,772,111],t4:[930,806,121],n0:[572,700,79],n1:[660,732,102],n2:[755,766,111],n3:[840,790,122],k:[935,818,133],
    l1:[640,744,98],l2:[715,784,107],l3:[800,822,117],l4:[824,852,121],l5:[836,882,120],k1:[1000,880,133],k2:[1055,934,130],b1:[880,922,115],b2:[944,953,118],b3:[1022,944,125],m:[930,890,133],o1:[945,811,117],o2:[1062,934,121]});
  return casco({pontos:P,faces:[['t0','t1','n1','n0'],['t1','t2','n2','n1'],['t2','t3','n3','n2'],['t3','t4','k','n3'],['n0','n1','l1'],['n1','n2','l2','l1'],['n2','n3','l3','l2'],['n3','k','m','l4'],['n3','l4','l3'],['l4','m','b1','l5'],['m','b2','b1'],['k','k1','m'],['m','k1','b3','b2'],['k1','k2','b3'],['t4','o1','k'],['k','o1','o2','k1'],['k1','o2','k2']],
    vincos:[[seq('n',0,3).concat('k'),1.5],[['k','k1','k2'],2.6]],cantos:{t0:9,l5:3,b2:2,k2:9,t4:3,o1:3,o2:9,b3:2},nivel:4,aba:6,fora,uv:uvLado});
}
/* Tampa preta entre a lâmina, o banco e o amortecedor, com o vinco em ponta */
export function pontaBanco(){return casco({pontos:noU({a:[900,778,112],b:[990,822,121],c:[1072,866,126],d:[1100,888,127],e:[1062,932,122],f:[985,853,118],g:[940,812,115]}),faces:[['a','b','f','g'],['b','c','f'],['c','d','f'],['d','e','f']],vincos:[[['f','d'],2]],cantos:{a:9,d:3,e:9,g:3},nivel:3,aba:5,fora})}
/* Carcaça preta: por cima da lanterna, com o vinco que desce em curva até a ponta de baixo */
export function rabetaCentral(){
  const P={c0:U(503,668,0),c1:U(600,682,0),c2:U(690,705,0),a0:U(503,668.4,44),a1:U(600,683,56),a2:U(690,706,62),s0:U(508,686,62),s1:U(552,695,76),s2:U(640,722,90),s3:U(715,752,99),
    v0:U(528,722,71),v1:U(585,722,85),v2:U(640,745,95),v3:U(672,776,101),v4:U(740,806,107),v5:U(800,833,112),v6:U(822,855,116),
    w0:U(546,765,57),w1:U(606,803,64),w2:U(680,832,78),w3:U(758,862,95),w4:U(803,880,107),w5:U(832,884,114),x3:U(780,790,103),x4:U(806,816,113)};
  return casco({pontos:P,faces:[['c0','c1','a1','a0'],['c1','c2','a2','a1'],['a0','a1','s1','s0'],['a1','a2','s2','s1'],['a2','s3','s2'],['s0','s1','v1','v0'],['s1','s2','v2','v1'],['s2','s3','v3','v2'],['s3','x3','v4','v3'],['x3','x4','v5','v4'],['x4','v6','v5'],['v0','v1','w1','w0'],['v1','v2','v3','w1'],['v3','v4','w2','w1'],['v4','v5','w3','w2'],['v5','v6','w5','w4'],['v5','w4','w3']],
    vincos:[[seq('a',0,2),2.2],[['v1','v2','v3','v4','v5'],1.9],[['s0','s1'],.6]],cantos:{a0:3,s0:2,v0:2,w0:3,c2:9,w5:4},nivel:4,espelha:true,meio:.6,aba:7,fora:p=>[0,p[1]-815,p[2]]});
}
/* Lanterna em trapézio de seis cantos: contorno [distância do meio, posição de cima (0) para baixo (1)] */
const LANT=[[0,0],[44,0],[69,.5],[52,.93],[40,1],[0,1]],eixoL=(t,z,f=0)=>{const a=U(507,690,0),b=U(544,762,0);return [mix(a[0],b[0],t)+z*z*.0035+f,mix(a[1],b[1],t)+f*.3,z]};
export function traseira(add,semPlaca){
  const pol=[];for(let i=0;i<5;i++)for(let k=0;k<12;k++)pol.push([mix(LANT[i][0],LANT[i+1][0],k/12),mix(LANT[i][1],LANT[i+1][1],k/12)]);pol.push(LANT[5]);const volta=[...pol,...pol.slice(1,-1).reverse().map(([z,t])=>[-z,t])],n=volta.length;
  const disco=(k,f)=>grade((s,q)=>{const [z,t]=volta[Math.round(q*n)%n],Z=z*s*k,T=mix(.5,t,s*k);return eixoL(T,Z,f(s,Z,T))},26,n);
  add('lanterna_lente','lente_vermelha',disco(1,s=>-9*(1-s**5)),40);
  /* fundo com quatro LEDs em pé, cada um numa concha */
  add('lanterna_fundo','fundo_vermelho',disco(.97,(s,z,t)=>{const c=((z+56)/28)%1-.5;return 9+(s>.97?-6:0)-6*c*c*4*(1-s**6)-(Math.abs(t-.5)<.03?5:0)}),30);
  add('lanterna_led','lanterna_acesa',J(...[-42,-14,14,42].flatMap(z=>[.3,.68].map(t=>{const p=eixoL(t,z,5);return caixa(p,[5,13,15],2)}))),30);
  const e=LANT.map(([z,t])=>eixoL(t,z)),d=LANT.map(([z,t])=>eixoL(mix(.5,t,.95),z*.96,12)),m=[[0,-.16],[46,-.16],[77,.46],[60,1.06],[44,1.2],[0,1.2]].map(([z,t])=>eixoL(t,z,3));
  add('moldura_lanterna','fosco',casco({...linhas({d,e,m}),vincos:[[seq('e',0,5),3],[seq('m',0,5),2]],cantos:{e1:2,e2:2,e4:2,m1:2,m2:2,m4:2},nivel:3,espelha:true,aba:10,fora:()=>[-1,.1,0]}),30);
  add('miolo_rabeta','preto_fosco',placa([[545,700],[700,730],[850,775],[1010,850],[1040,930],[950,960],[860,915],[800,870],[720,838],[610,795],[560,762]].map(([a,b])=>U(a,b,40).slice(0,2)),-58,58,{ch:14}),40);
  /* para-lama de dentro, que fecha embaixo da rabeta */
  const pl=l=>lu(l);
  add('paralama_dentro','preto',casco({...linhas({c:pl([[756,872,0],[800,892,0],[870,930,0],[940,972,0],[1010,974,0],[1060,985,0]]),h:pl([[756,874,74],[800,896,80],[870,934,86],[940,977,90],[1010,977,94],[1058,990,96]]),t:pl([[766,862,88],[806,882,96],[876,918,104],[944,955,109],[1010,957,113],[1040,962,114]])}),vincos:[[seq('h',0,5),2]],nivel:3,espelha:true,aba:5,fora:()=>[0,-1,0]}),34);
  /* braço da placa: sai de trás da rabeta, leva a luz da placa e os piscas, e desce com o suporte comprido */
  const g=linhas({t:pl([[422,834,33],[470,833,36],[520,816,40],[610,802,48],[690,832,58],[766,862,66]]),s:pl([[421,836,42],[470,836,47],[522,828,62],[612,812,72],[692,840,78],[766,866,82]]),b:pl([[422,878,42],[470,880,47],[530,884,66],[596,866,78],[690,860,84],[766,862,88]]),u:pl([[424,880,33],[472,884,36],[532,900,46],[590,884,60],[690,876,66],[766,880,70]])});
  const tampa=casco({...linhas({c:g.pontos.t0?[0,1,2,3,4,5].map(i=>[...g.pontos['t'+i].slice(0,2),0]):[],...Object.fromEntries([...'tsbu'].map(k=>[k,seq(k,0,5).map(q=>g.pontos[q])])),f:[0,1,2,3,4,5].map(i=>[...g.pontos['u'+i].slice(0,2),0])}),vincos:[[seq('s',0,5),2.4],[seq('b',0,5),2.4]],cantos:{t3:2,s3:3,u3:2,b3:3,s2:1.5,b2:1.5},nivel:3,espelha:true,aba:4,fora:p=>[0,p[1]-735,p[2]*.6]});
  add('suporte_placa','preto',J(tampa,
    ...(semPlaca?[]:[casco({...linhas({c:pl([[474,918,0],[452,960,0],[440,994,0],[376,1108,0],[345,1172,0]]),a:pl([[474,918,40],[450,960,58],[440,994,52],[378,1108,22],[346,1172,9]]),b:pl([[514,930,44],[494,968,60],[466,1012,52],[398,1106,24],[350,1174,10]])}),vincos:[[seq('a',0,4),2.4],[['c2','a2','b2'],1.4]],cantos:{a0:2,a1:1.5,a4:2},nivel:3,espelha:true,aba:7,fora:()=>[-1,.4,0]})]),
    placa(contorno([[474,890],[520,880],[536,905],[512,945],[494,945],[478,918]].map(([a,b])=>U(a,b,0).slice(0,2)),4),-34,34,{passo:12,ch:4})),32);
  /* luz da placa: vidro vermelho em cima e o refletor embaixo, num bloco só */
  const q=(a,b,z,e)=>caixa([U(a,b,0)[0],U(a,b,0)[1],0],[e,z,82],2);
  add('luz_placa','lente_vermelha',q(423,846,17,8),30);add('refletor_tras','lente_vermelha',q(421,867,18,7),30);add('luz_placa_vidro','leitoso',caixa(U(446,886,0),[30,9,56],2),30);
  const o=U(486,935,0),D=[-.5,-.866],K=[-.866,.5],pp=(x,y,z)=>[o[0]+D[0]*y+K[0]*z,o[1]+D[1]*y+K[1]*z,x];
  if(!semPlaca){
  add('placa','placa',placa([[-99,8,1],[99,8,1],[99,176,1],[-99,176,1]],40,42,{passo:99,ch:.6}).move(p=>pp(...p)),30);add('placa_verso','preto',J(placa([[-99,8,1],[99,8,1],[99,176,1],[-99,176,1]],37,40,{passo:99,ch:.6}),placa([[-46,14],[46,14],[40,60],[-40,60]],8,38,{passo:14,ch:3})).move(p=>pp(...p)),30);
  for(const s of [1,-1])for(const y of [22,50])add('paraf_placa'+s+y,'zinco',parafuso(pp(50*s,y,42),[-.866,.5,0],5,4));
  }
  for(const s of [1,-1])add('gancho'+s,'preto_brilho',tubo([[1010,940,118],[1003,955,128],[1004,972,136],[1016,974,138],[1024,962,136],[1026,945,126]].map(([a,b,z])=>[...U(a,b,z).slice(0,2),z*s]),4.4,{lados:10,passo:4}));
}

/* ---------- Banco e alças ---------- */
export function banco(){
  const g=linhas({c:lu([[575,672,0],[588,660,0],[640,655,0],[740,668,0],[860,684,0],[958,698,0],[1010,735,0],[1080,767,0],[1180,794,0],[1290,803,0],[1360,796,0],[1410,768,0],[1438,757,0],[1450,768,0]]),
    s:lu([[576,674,60],[590,663,86],[642,659,98],[742,672,106],[862,689,110],[960,704,110],[1012,741,102],[1082,775,98],[1182,802,97],[1290,811,92],[1358,803,80],[1406,775,64],[1434,762,52],[1449,772,46]]),
    w:lu([[580,682,82],[596,680,108],[650,682,124],[750,703,132],[868,728,138],[966,756,142],[1022,792,142],[1092,828,142],[1190,862,142],[1290,874,138],[1346,856,124],[1396,812,96],[1430,782,72],[1450,778,54]]),
    b:lu([[584,690,80],[602,692,106],[655,700,121],[760,732,130],[880,765,137],[980,803,142],[1050,836,144],[1130,870,144],[1220,898,144],[1290,908,140],[1330,896,130],[1390,842,102],[1428,800,78],[1452,786,58]]),
    f:lu([[588,694,60],[606,697,84],[658,706,98],[764,738,106],[884,771,112],[984,809,116],[1054,842,118],[1132,876,118],[1220,903,118],[1290,912,114],[1326,900,104],[1384,846,80],[1424,804,60],[1448,790,46]])});
  return casco({...g,vincos:[[seq('s',0,6),1.5],[seq('b',0,13),1.8],[['c5','s5','w5'],1]],nivel:4,espelha:true,aba:3,fio:0,fora:p=>[0,p[1]-(p[0]>250?640:740),p[2]]});
}
export function alca(){
  /* barra chata: nasce embaixo do banco, sobe para trás e acaba em ponta larga */
  const L=[[822,756,122,142,9],[806,738,130,152,9],[772,702,142,166,9],[756,686,146,172,9],[735,678,146,174,8.5],[680,668,138,172,8],[620,658,122,164,7.5],[585,651,108,148,7],[572,648,102,134,5]],n=[...L.keys()],cv=f=>curva(n.map(i=>[i/8,f(L[i])]));
  const X=cv(p=>U(p[0],p[1],(p[2]+p[3])/2)[0]),Y=cv(p=>U(p[0],p[1],(p[2]+p[3])/2)[1]),A=cv(p=>p[2]),B=cv(p=>p[3]),E=cv(p=>p[4]),pw=(x,e)=>Math.sign(x)*Math.abs(x)**e;
  const corpo=grade((q,g)=>{const d=uni([X(Math.min(1,q+.01))-X(Math.max(0,q-.01)),Y(Math.min(1,q+.01))-Y(Math.max(0,q-.01)),0]),c=pw(Math.cos(g*TAU),.45),s=pw(Math.sin(g*TAU),.6),k=q>.985?.2:1;return [X(q)+d[1]*-s*E(q)*k,Y(q)+d[0]*s*E(q)*k-6*(c>0?c:0)*0,mix(A(q),B(q),(1+c*(q>.985?.6:1))/2)]},70,40);
  /* pé de trás, curto, que apoia a alça na rabeta */
  corpo.junta(tubo(lu([[690,676,128],[720,700,120],[752,736,112],[764,745,106]]),7,{lados:14}));corpo.junta(placa(contorno(lu([[600,664,0],[640,672,0],[690,690,0],[668,694,0],[620,684,0],[596,674,0]]).map(p=>p.slice(0,2)),3),104,122,{ch:3}));
  return corpo;
}

/* ---------- Para-lama dianteiro com o furo em triângulo, e a extensão preta de trás ---------- */
export function pontosParalama(){
  const P={c0:[1221.3,621.4,0],c1:[1281.1,638.6,0],c2:[1353.3,629.3,0],c3:[1429.2,604.9,0],c4:[1471.9,583.5,0],c5:[1501,565.2,0],
    a0:[1187.6,636.7,52.5],a1:[1270.8,640.5,40.2],a2:[1345,626.9,37.8],a3:[1419.5,601.9,32],a4:[1465.3,579.9,26.5],a5:[1493.1,563.7,22.3],
    h0:[1164.4,632.6,71.8],h1:[1248.5,624.5,74.4],h2:[1327,614.7,68.8],h3:[1405.2,594.3,57.3],h4:[1451.6,576.5,47.4],h5:[1476.5,565,40.9],
    p0:[1262.3,618.5,80.7],p1:[1285.2,599.1,86.4],p2:[1344.7,602.1,76.4],p3:[1313.8,614.7,72.6],
    r1:[1174.7,623.4,86.8],r2:[1183.1,613.7,94],r3:[1200,576.4,94.7],
    d1:[1228.9,612.8,90.6],d2:[1271.5,589.9,94.6],
    i0:[1295,560.5,95.3],i1:[1309.9,573.2,87.2],i2:[1355.2,574.4,78],i3:[1415.4,572.1,62],i4:[1457.7,567.6,48.1],
    b1:[1197.9,558.4,101.3],b2:[1212.1,528.1,104.4],b3:[1244.6,475.4,112.4],b4:[1271.5,519.1,105.1]};
  return {P}}
export function paralama({P}=pontosParalama()){
  const m=casco({pontos:P,faces:[...[0,1,2,3,4].flatMap(i=>[['c'+i,'c'+(i+1),'a'+(i+1),'a'+i],['a'+i,'a'+(i+1),'h'+(i+1),'h'+i]]),['h0','h1','d1','r1'],['h1','p0','p1','d1'],['h1','h2','p3','p0'],['h2','h3','p2','p3'],['p1','p2','i2','i1'],['p2','h3','i3','i2'],['h3','h4','i4','i3'],['h4','h5','i4'],['d1','p1','i1','d2'],['r1','d1','r2'],['r2','d1','d2','r3'],['r3','d2','b2','b1'],['d2','i1','i0'],['d2','i0','b4','b2'],['b2','b4','b3']],
    vincos:[[['r1','d1','d2'],2],[['d2','i0'],1.3],[seq('h',0,1),.7],[seq('h',1,4),.8]],cantos:{b3:9,h0:2,r1:2,i0:3,c0:1,a5:1,h5:1,p0:1,p1:3,p2:3,r3:2,b1:2},nivel:4,espelha:true,meio:.6,aba:2.5,fio:0,fora:p=>[0,p[1]-540,p[2]*.8],uv:uvPara});
  return m;
}
const rasa=()=>casco({pontos:{a:u(2400,1049,59),b:u(2436,1084,68),c:u(2524,1076,62),d:u(2482,1057,56)},faces:[['a','b','c','d']],nivel:2,aba:0,fio:0,cantos:{a:9,b:9,c:9,d:9},fora});
export function extensao(){
  const C=[1311,306],L=[[2372,1066],[2278,1060],[2264,1073],[2165,1145],[2099,1244],[2056,1370],[2052,1456]],P=linhas({c:L.map(([a,b])=>u(a,b,0)),h:L.map(([a,b],i)=>{const p=u(a,b,52);return [mix(p[0],C[0],.008),mix(p[1],C[1],.008),[54,56,58,60,58,54,48][i]]}),e:[[2374,1088,76],[2300,1095,78],[2275,1120,78],[2208,1180,74],[2140,1275,70],[2096,1385,64],[2084,1460,58]].map(p=>u(...p))});
  const m=casco({...P,vincos:[[seq('h',0,6),2]],cantos:{h0:2,e0:3,h6:2,e6:2},nivel:3,espelha:true,aba:3,fio:0,fora:p=>[p[0]-C[0],p[1]-C[1],p[2]*3]});
  for(const s of [1,-1])m.junta(placa(contorno([[2240,1118],[2262,1108],[2300,1130],[2312,1172],[2250,1178],[2210,1168],[2225,1140]].map(([a,b])=>u(a,b,82).slice(0,2)),5),s>0?74:-84,s>0?84:-74,{ch:3}));
  return m;
}

/* ---------- Farol de LED em dois andares, laterais pintadas, capa preta e queixo ---------- */
export function lateralFarol(){
  const P=Object.fromEntries(Object.entries({T0:[2088,603,133],T1:[2140,618,136],T2:[2199,635,130],T3:[2251,660,121],T4:[2278,673,113],F1:[2291,704,110],F2:[2323,765,95],F3:[2346,812,78],F4:[2373,873,46],C1:[2282,707,121],C2:[2311,769,110],C3:[2338,828,91],C4:[2358,880,56],B0:[2098,628,134],B1:[2121,675,128],B2:[2131,693,122],B3:[2204,736,112],B4:[2240,768,112],B5:[2254,808,108],B6:[2304,848,84],B7:[2352,887,45],M1:[2152,680,136],M2:[2212,692,129],M3:[2262,722,125]}).map(([k,p])=>[k,u(...p)]));
  return casco({pontos:P,faces:[['T0','T1','M1','B1'],['T0','B1','B0'],['T1','T2','M2','M1'],['T2','T3','M3','M2'],['T3','T4','C1','M3'],['T4','F1','C1'],['F1','F2','C2','C1'],['C1','C2','M3'],['M3','C2','B5','B4'],['M2','M3','B4','B3'],['M1','M2','B3','B2'],['M1','B2','B1'],['C2','C3','B6','B5'],['C2','F2','F3','C3'],['C3','F3','F4','C4'],['C3','C4','B7','B6'],['C4','F4','B7']],
    vincos:[[['T4','C1','C2','C3','C4','B7'],2.2],[['M1','M2','M3'],.4]],cantos:{T0:3,B0:3,F4:4,B7:4,B5:2.5,T4:3,B2:1},nivel:4,aba:7,fora,uv:uvLado});
}
/* Vidro: fileiras de cima para baixo; e é a borda do lado, c o meio */
const VID={c:[[2352,712,0],[2373,752,0],[2386,786,0],[2390,826,0],[2387,864,0]],b:[[2347,709,40],[2369,751,38],[2384,787,33],[2387,828,30],[2385,865,26]],e:[[2300,690,106],[2334,746,92],[2362,786,68],[2359,832,60],[2379,868,46]]};
const vid=Object.fromEntries(Object.entries(VID).map(([k,l])=>[k,l.map(p=>u(...p))]));
const naVid=(()=>{const f=vid.c.map((_,i)=>[0,1,2].map(k=>curva([[-1,vid.e[i][k]*(k===2?-1:1)],[-.45,vid.b[i][k]*(k===2?-1:1)],[0,vid.c[i][k]],[.45,vid.b[i][k]],[1,vid.e[i][k]]])));return (s,q)=>{const i=Math.min(3,Math.floor(s*4)),t=s*4-i;return [0,1,2].map(k=>mix(f[i][k](q),f[i+1][k](q),t))}})();
export function farol(add){
  add('farol_lente','vidro',grade((s,q)=>naVid(s,mix(-1,1,q)),40,60),60);
  /* fundo preto, e em cada andar as conchas prateadas dos LEDs */
  add('farol_bandeja','preto_fosco',grade((s,q)=>{const p=naVid(s,mix(-1,1,q)),d=Math.max(Math.abs(q*2-1),Math.abs(2*s-1));return [p[0]-(d>.97?4:46),p[1],p[2]*.985]},30,40),40);
  const concha=(s0,s1,q0,q1,f,frisos)=>grade((a,b)=>{const p=naVid(mix(s0,s1,a),mix(q0,q1,b)),x=2*a-1,y=2*b-1,beira=Math.max(Math.abs(x),Math.abs(y));return [p[0]-8-f*(1-beira**2.4)-(frisos?2.2*Math.abs(((b*frisos)%1)-.5)*2*(1-beira**6):0),p[1],p[2]]},22,frisos?frisos*6:24);
  const cz=[];for(const [a,b] of [[.04,.44],[.5,.92]])for(const k of [1,-1])cz.push(concha(.08,.44,k*a,k*b,22,7));for(const k of [1,-1])cz.push(concha(.56,.94,k*.05,k*.86,24,9));
  add('farol_refletor','prata',J(...cz),24);
  const led=new Malha();for(const [s,q] of [[.16,.24],[.16,-.24],[.16,.71],[.16,-.71],[.63,.45],[.63,-.45]]){const p=naVid(s,q);led.junta(caixa([p[0]-24,p[1],p[2]],[8,7,20],1.5))}add('farol_led','leitoso',led,30);
  /* travessa entre os dois andares e a moldura fina por dentro do vidro */
  add('farol_moldura','preto',J(grade((a,q)=>{const p=naVid(mix(.455,.545,a),mix(-1,1,q));return [p[0]-4-4*Math.abs(2*a-1),p[1],p[2]*.99]},6,50),grade((a,q)=>{const p=naVid(mix(.07,.54,a),mix(-.03,.03,q));return [p[0]-7-3*Math.abs(2*q-1),p[1],p[2]]},14,6)),30);
}
export function bolha(){
  const P=Object.fromEntries(Object.entries({s0:[2211,541,60],s1:[2197,554,91],z0:[2226,531,0],z1:[2262,567,0],z2:[2294,603,0],D0:[2319,656,0],k0:[2222,534,44],k1:[2257,569,38],k2:[2290,606,28],D1:[2318,656,19],p0:[2200,590,88],p1:[2256,612,61],p2:[2298,638,36],m1:[2228,574,74],
    q0:[2200,597,92],q1:[2255,619,65],q2:[2297,646,39],E0:[2353,709,0],E1:[2352,708,29],E2:[2325,693,72],E3:[2282,674,112],w0:[2138,612,134],w1:[2199,634,128],w2:[2252,660,119],d0:[2318,664,0],d1:[2317,664,21]}).map(([k,p])=>[k,u(...p)]));
  const a=casco({pontos:P,faces:[['z0','z1','k1','k0'],['z1','z2','k2','k1'],['z2','D0','D1','k2'],['k0','k1','m1','s0'],['s0','m1','s1'],['s1','m1','p1','p0'],['k1','k2','p2','p1'],['k1','p1','m1'],['k2','D1','p2'],
    ['p0','p1','q1','q0'],['p1','p2','q2','q1'],['p2','D1','d1','q2'],['D1','D0','d0','d1'],['d0','E0','E1','d1'],['d1','E1','q2'],['q2','E1','E2','q1'],['q1','E2','E3'],['q1','E3','w2','q0'],['q0','w2','w1'],['q0','w1','w0']],
    vincos:[[['p0','p1','p2','D1','D0'],3],[['q0','q1','q2','d1','d0'],2.2],[['k0','k1','k2','D1'],1.7],[['s0','s1'],1]],cantos:{s0:1,s1:2,p0:3,D1:3,d1:2,E1:3,E3:4,w0:9,q0:3,E0:0},nivel:4,espelha:true,meio:.6,aba:6,fora:()=>[1,1,0]});
  /* moldura preta entre a lateral pintada e o vidro, e o queixo */
  const o=[[2282,676,110],[2292,705,108],[2324,766,93],[2347,813,76],[2374,874,44]].map(p=>u(...p));
  for(const s of [1,-1]){const z=p=>[p[0],p[1],p[2]*s];a.junta(casco({...linhas({w:o.map(p=>z([p[0]-14,p[1],p[2]+3])),o:o.map(z),i:vid.e.map(p=>z([p[0]+1,p[1],p[2]+.5]))}),vincos:[[seq('o',0,4),2.4]],cantos:{i2:9,i3:9,i0:9,i4:9,o0:9,o4:9},nivel:3,aba:5,fora}))}
  const l=(t)=>t.map(p=>u(...p));
  a.junta(casco({...linhas({a:[...l([[2388,866,0],[2386,867,24]]),u(2376,874,45),u(2354,888,46),u(2306,849,82),u(2258,812,104)],b:l([[2378,884,0],[2377,884,26],[2372,888,46],[2350,899,47],[2302,862,82],[2254,828,102]]),c:l([[2346,911,0],[2345,911,26],[2342,911,38],[2322,909,42],[2284,880,72],[2240,836,94]])}),vincos:[[seq('b',0,5),2]],cantos:{a2:2,b2:2,c5:9},nivel:3,espelha:true,aba:4,fora:p=>[1,-1,p[2]*.01]}));
  return a;
}
/* Parte preta de trás do farol, vista por baixo das laterais */
export function aranha(){
  const xy=l=>l.map(([a,b,c])=>{const p=u(a,b,95);return c?[p[0],p[1],1]:[p[0],p[1]]});
  return J(placa(xy([[2128,640],[2240,660],[2300,740],[2345,850],[2340,905],[2300,900],[2252,862],[2205,785],[2140,702]]),-88,88,{passo:9,ch:12}).move(p=>[p[0],p[1],p[2]*mix(1,.42,Math.max(0,Math.min(1,(p[0]-1095)/115)))]),placa(xy([[2300,890,1],[2322,898,1],[2322,914,1],[2300,914,1]]),-20,20,{ch:2}));
}
export const PISCA=u(2230,630,126);
export function piscas(add){
  const F=PISCA,T=U(520,860,66);
  for(const [n,c,d,e] of [['diant',[F[0]+6,F[1]+5,178],1,1.06],['tras',[T[0]-2,T[1]+4,128],-1,1]])for(const s of [1,-1]){const p=pisca(c,s,d,e),cx=c[0]-d*4;
    add(`pisca_${n}${s}`,'preto',J(p.cor,n==='diant'?J(cil([F[0],F[1],s*112],[F[0],F[1],s*140],25,36,23),cil([F[0],F[1],s*138],[cx,c[1],s*(c[2]+3)],21,32,17)):cil([T[0],T[1],s*50],[cx,c[1],s*(c[2]+3)],19,28,14)),44);
    add(`pisca_fundo_${n}${s}`,'refletor_pisca',p.fundo,12);add(`pisca_lente_${n}${s}`,'vidro',p.len,60);add(`pisca_lamp_${n}${s}`,'bulbo',p.lamp)}
}
/* Quadro: tubo da frente, a caixa de chapa que desce do tanque com as duas etiquetas, e os cabos do guidão. É o mesmo da Start (quadroStart, em plasticos-start160.mjs) */
export function quadro2025(add){
  const q=[tubo([[950,840,0],[870,810,0],[700,760,0],[560,700,0],[470,640,0]],20,{lados:20}),tubo([[985,752,0],[971,722,0],[925,612,0],[891,535,0],[852,447,0],[838,410,0],[818,380,0]],17,{lados:24}),cil([942,890,0],[992,764,0],27,32),torno([992,764,0],uni([50,-126,0]),[[27,0],[31,1],[31,9],[27,10]],32)];
  for(const s of [1,-1])q.push(tubo([[470,650,30*s],[466,560,70*s],[462,460,84*s],[470,330,84*s],[500,262,70*s]],15,{lados:18}),tubo([[470,650,40*s],[330,672,92*s],[190,690,100*s],[60,716,94*s],[-60,770,80*s]],12,{lados:16}),tubo([[462,470,84*s],[330,580,92*s],[205,676,98*s]],9,{lados:14}));
  const Y=[885,845,800,745,695,650,605,560,515,470,425],t=y=>Math.min(852+(y-447)*.43,955+(890-y)*.4),tr=[850,800,762,790,835,868,880,873,856,838,818],db=[900,872,850,878,895,904,897,884,870,852,834],zd=[34,42,45,47,47,45,40,35,30,26,24],P=f=>Y.map((y,i)=>f(y,i));
  const chapa=casco({...linhas({c:P((y,i)=>[tr[i]+7,y,0]),r:P((y,i)=>[tr[i]+2,y,zd[i]*.6]),e:P((y,i)=>[tr[i],y,zd[i]*.78]),d:P((y,i)=>[db[i],y,zd[i]]),f:P((y,i)=>[t(y)+9,y,zd[i]-1]),g:P((y,i)=>[t(y)+15,y,zd[i]*.5]),h:P(y=>[t(y)+17,y,0])}),vincos:[[seq('e',0,10),2.4],[seq('d',0,10),1.6],[seq('f',0,10),2]],nivel:3,espelha:true,aba:0,fio:0,fora:p=>[p[0]-895,0,p[2]]});
  q.push(chapa);add('quadro','preto_brilho',J(...q),40);
  /* etiquetas do lado direito: a de dados, preta com borda branca, e a de barras, sem marca nem número */
  const folha=(c,[a,b],[d,e],h)=>grade((s,k)=>{const S=mix(a,b,s),K=mix(d,e,k),p=[0,1].map(i=>mix(mix(c[0][i],c[1][i],K),mix(c[3][i],c[2][i],K),S));return [...p,naChapa(chapa,p)+h]},10,3);
  const e1=[[935.9,694.3],[955.5,685.9],[926.3,619],[906.6,626.7]],e2=[[904.7,624.2],[926,614.2],[906.3,558.6],[882.4,567.9]];
  add('etiqueta_clara','placa',J(folha(e1,[0,1],[0,1],.5),folha(e2,[0,1],[0,1],.5)),30);
  const m=new Malha().junta(folha(e1,[.03,.97],[.1,.9],.8));let k=.08;for(const w of [3,1,2,1,1,3,2,1,3,1,1,2,3,1,2,1,2,1])if(k<.9){m.junta(folha(e2,[k,k+w*.009],[.14,.56],.8));k+=w*.009+.022}
  for(const x of [.68,.82])m.junta(folha(e2,[.12,.8],[x,x+.05],.8));add('etiqueta_escura','preto',m,30);
  const l=new Malha();for(let i=0;i<6;i++)l.junta(folha(e1,[i%2?.14:.08,i%3?.9:.82],[.2+i*.115,.235+i*.115],1.1));add('etiqueta_linhas','placa',l,30);
  /* cordão de solda e cabos do guidão; o da embreagem dá a volta na frente do quadro */
  const so=[700,680,660,640,620].map(y=>[t(y)-1,y]);add('solda','preto',J(...[1,-1].map(s=>tubo(so.map(([x,y],i)=>[x,y,s*(naChapa(chapa,[x,y])+(i%2?.6:0))]),2.6,{lados:8}))),50);
  add('cabos','borracha',J(tubo([[884,1088,228],[930,1108,190],[972,1078,135],[985,1028,96],[978,975,74],[955,880,46],[930,820,30]],4,{lados:8}),tubo([[882,1082,220],[926,1098,182],[962,1066,128],[974,1018,90],[966,960,66],[945,870,40],[922,810,22]],4,{lados:8}),
    tubo([[900,1072,-222],[940,1086,-172],[980,1050,-118],[1010,990,-70],[1030,900,-40],[1026,800,-22],[1010,720,-6],[986,652,12],[984.5,590.7,26],[977.5,535.5,42],[956.6,489.4,54],[923.7,461.2,60],[880.5,451.3,60],[830,466,54],[770,466,56],[700,467,57.5]],4,{lados:8}),
    tubo([[880,1040,214],[912,1032,165],[932,995,108],[945,940,60],[940,880,36]],5,{lados:8}),tubo([[880,1040,-214],[912,1032,-165],[932,995,-108],[945,940,-60],[940,880,-36]],5,{lados:8})),70);
}
/* Etiqueta de aviso colada na capa do meio, do lado esquerdo, com as linhas do texto só insinuadas */
function etiquetaAviso(add,capa){
  const alto=(x,z)=>{let y=-1e9;for(const t of capa.t){const [a,b,c]=t.map(i=>capa.v[i]),d=(b[2]-c[2])*(a[0]-c[0])+(c[0]-b[0])*(a[2]-c[2]);if(!d)continue;const i=((b[2]-c[2])*(x-c[0])+(c[0]-b[0])*(z-c[2]))/d,j=((c[2]-a[2])*(x-c[0])+(a[0]-c[0])*(z-c[2]))/d;if(i>=-.001&&j>=-.001&&i+j<=1.001)y=Math.max(y,a[1]*i+b[1]*j+c[1]*(1-i-j))}return y};
  const folha=(a,b,c,d,h)=>grade((s,q)=>{const x=570+mix(a,b,s)*28,z=-1-mix(c,d,q)*44;return [x,alto(x,z)+h,z]},6,10);
  add('aviso_fundo','placa',folha(0,1,0,1,.5),30);
  add('aviso_letras','preto',J(folha(.74,.96,.03,.97,.8),...[.62,.5,.38,.26,.14].map((x,i)=>folha(x-.035,x+.035,.07,i===4?.6:.93,.8))),30);
}
/* Bocal preso na capa do meio: aro de metal com cinco parafusos e a tampa cinza com o trinco */
export function bocal(add){
  const c=U(1770,597,0),d=uni([.13,.99,0]),x=[d[1],-d[0],0],B=[c[0]+8,c[1]-14,0],no=m=>m.move(p=>{const q=soma(soma(B,d,p[2]),x,p[0]);return [q[0],q[1],p[1]]});
  add('bocal_aro','aco_escovado',torno(B,d,[[42,0],[42,10],[43,11],[53,11],[54.5,10],[55,-4]],72),30);
  add('bocal_tampa','tampa_bocal',J(torno(B,d,[[41.6,4],[41,9.6],[39,10.6],[0,11]],64),no(placa(contorno([[-20,-26,1],[-8,-30],[14,-18,1],[28,-12],[28,12],[14,18,1],[-8,30],[-20,26,1],[-11,15,1],[-11,-15,1]],3),10,13.6,{passo:6,ch:1.6}))),30);
  add('bocal_chave','aco_escovado',no(placa([[-50,-12,1],[-38,-12,1],[-38,12,1],[-50,12,1]],10,12.4,{ch:1.2})),30);
  const pf=new Malha();for(let i=0;i<5;i++){const g=(i+.5)/5*TAU+Math.PI,q=soma(soma(B,x,48*Math.cos(g)),d,11);pf.junta(allen([q[0],q[1],48*Math.sin(g)],d,4))}add('bocal_parafusos','aco_escuro',pf);
}
/* ---------- Escapamento preto: silencioso, protetor comprido em três planos e o cano com o catalisador ---------- */
export function escape(add){
  const ei=[[622,1166,186],[690,1194,185],[800,1238,183],[940,1300,179],[1080,1362,173],[1190,1414,167],[1290,1462,160]].map(p=>U(...p)),n=ei.length-1,ce=[0,1,2].map(k=>curva(ei.map((p,i)=>[i/n,p[k]]))),rr=curva([[0,51],[.045,56],[.09,59],[.2,61],[.5,61],[.68,55],[.84,41],[1,20]]);
  const dir=s=>uni([0,1].map(k=>ce[k](Math.min(1,s+.02))-ce[k](Math.max(0,s-.02))).concat(0)),EE=(s,g,f=0,ex=0)=>{const d=dir(s),r=rr(s)+f;return [ce[0](s)+d[0]*ex-d[1]*r*Math.sin(g),ce[1](s)+d[1]*ex+d[0]*r*Math.sin(g),ce[2](s)+r*.88*Math.cos(g)]};
  add('escape','preto_fosco',J(grade((s,t)=>EE(s,t*TAU),70,64),grade((s,t)=>EE(.085,t*TAU,1.2*Math.sin(s*Math.PI),(s-.5)*5),6,64)),50);
  add('ponteira','preto_fosco',J(grade((s,t)=>EE(0,t*TAU,-26*s,-9*Math.sin(s*Math.PI/2)),8,64),grade((s,t)=>EE(0,t*TAU,mix(-26,-35,s),-9+9*s),4,64),grade((s,t)=>EE(0,t*TAU,-35,mix(0,26,s)),2,64)),36);
  add('boca_escape','furo',grade((s,t)=>EE(0,t*TAU,mix(-35,-50.9,s),20),1,64));
  /* o protetor acompanha o tubo por fora: cada ponto da foto lateral vira posição no tubo e ângulo */
  const no=(a,b)=>{const p=U(a,b,226);let m=[1e9];for(let i=0;i<=800;i++){const s=i/800,d=Math.hypot(ce[0](s)-p[0],ce[1](s)-p[1]);if(d<m[0])m=[d,s]}const s=m[1],d=dir(s),h=(p[0]-ce[0](s))*-d[1]+(p[1]-ce[1](s))*d[0];return [s,Math.asin(Math.max(-.98,Math.min(.98,h/(rr(s)+8)))),Math.max(0,h-rr(s)-4)]};
  const L=(l,k=1)=>curva(l.map(p=>no(...p)).sort((a,b)=>a[0]-b[0]).map(q=>[q[0],q[k]])),TOPO=[[712,1096],[800,1134],[900,1180],[1000,1230],[1120,1288],[1180,1345],[1240,1400],[1306,1446]],cima=L(TOPO),salta=L(TOPO,2),baixo=L([[712,1097],[752,1120],[800,1172],[842,1226],[900,1262],[1000,1310],[1120,1382],[1220,1438],[1304,1454]]),vin=L([[712,1097],[780,1135],[850,1190],[940,1240],[1040,1300],[1140,1358],[1240,1418],[1305,1450]]);
  const s0=no(712,1097)[0],s1=no(1305,1450)[0],alto=S=>{const w=no(1010,1300)[0];return S>w?9.5:7},PX=(S,q,f)=>{const a=cima(S),b=baixo(S),c=vin(S),A=Math.max(a,c+.004),Bx=Math.min(b,c-.004);return EE(S,q>0?mix(c,A+.45*Math.min(1,(S-s0)*9)*Math.min(1,(s1-S)*8),q):mix(c,Bx,-q),f+salta(S)*((q+1)/2)**1.5+3.4*Math.exp(-Math.abs(q)*4)+(q>.5?-3*(q-.5):0))};
  const chapa3=(a,b,f)=>{const F=x=>typeof x==='function'?x:()=>x,A=F(a),B=F(b);b=B(.5);a=A(.5);const m=grade((s,t)=>PX(mix(A(t),B(t),s),mix(-1,1,t),f),Math.round(120*(b-a)/(s1-s0))+2,36);for(const e of [-1,1])m.junta(grade((s,t)=>PX(mix(A((e+1)/2),B((e+1)/2),s),e,mix(0,f,t)),60,2));m.junta(grade((s,t)=>PX(B(t),mix(-1,1,t),mix(f,2,s)),2,36));m.junta(grade((s,t)=>PX(A(t),mix(-1,1,t),mix(2,f,s)),2,36));return m},g0=no(1000,1310)[0],g1=no(908,1182)[0],m1=t=>mix(g0,g1,t**1.3);
  add('protetor_escape','textura_cg2',J(chapa3(s0,m1,6),chapa3(t=>m1(t)-.012,s1,8.5)),30);
  const pt=(a,b,f)=>{const [S,g]=no(a,b);return EE(S,g,f)},q=[[1150,1296],[1161,1316],[1168,1360],[1158,1346]].map(p=>no(...p)),fr=grade((s,t)=>{const w=[0,1].map(k=>mix(mix(q[0][k],q[1][k],t),mix(q[3][k],q[2][k],t),s));return EE(w[0],w[1],8.5+salta(w[0])*.8+3.4*Math.exp(-Math.abs((w[1]-vin(w[0]))/Math.max(.05,cima(w[0])-vin(w[0])))*4)+.8)},24,8);add('rasgo_protetor','furo',fr);
  { const o=pt(1250,1413,9),nn=uni([0,1,2].map(k=>pt(1250,1413,30)[k]-o[k])),p=soma(o,nn,2.4);add('furo_protetor','furo',torno(p,nn,[[13,0],[0,.1]],32));add('paraf_protetor','inox',allen(soma(p,nn,.3),nn,7)) }
  /* cano: do cilindro desce pelo catalisador e segue por baixo do motor */
  const cano=[[1290,1462,160],[1345,1482,152],[1420,1495,144],[1500,1498,135],[1600,1502,126],[1720,1503,117],[1772,1500,112],[1815,1478,108],[1846,1434,104],[1895,1364,98],[1926,1312,92],[1948,1255,82],[1941,1205,66],[1912,1174,48],[1872,1160,32]].map(p=>U(...p));cano.push([812,523,24],[800,524,20]);
  const seg=(a,b,r)=>tubo(cano.slice(a,b+1),r,{lados:28,passo:5}),luva=(p,d,r)=>torno(p,uni(d),[[r-4,-5],[r+1.4,-4],[r+1.4,4],[r-4,5]],32),D=(i)=>[0,1,2].map(k=>cano[i+1][k]-cano[i-1][k]);
  add('escape_curva','preto_fosco',J(tubo(cano,s=>s<.03?20:16.5,{lados:26,passo:9}),seg(4,5,s=>s<.04||s>.96?18:23),luva(cano[4],D(4),20),luva(cano[5],D(5),20),luva([0,1,2].map(k=>mix(cano[3][k],cano[4][k],.75)),D(4),17),
    seg(8,10,s=>s<.1?mix(18,27,s/.1):s>.8?mix(30,18,(s-.8)/.2):mix(27,31,s)),luva(cano[8],D(8),20)),40);
  add('flange_escape','preto',J(torno([808,523,24],uni([-28,3,-16]),[[27,-8],[30,-6],[30,2],[20,4]],32),parafuso([820,556,34],[.7,0,.7],7,8)));
}
/* ---------- Freio a disco de trás, com a pinça em cima da balança ---------- */
export function freioTras(add){
  const c=U(850,1376,96),z=88,Z=[0,0,1],ci=(x,y,r,n)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(i/n*TAU),y+r*Math.sin(i/n*TAU)]),X=0,Y=303,fu=[];for(let i=0;i<12;i++)for(const [r,o] of [[101,0],[92,.33],[84,.66]])fu.push(ci(X+r*Math.cos((i+o)/12*TAU),Y+r*Math.sin((i+o)/12*TAU),3.5,14));
  add('disco_tras','disco',chapa(ci(X,Y,110,140),[ci(X,Y,72,90),...fu],z-2,z+2),30);
  /* cubo do disco: três braços presos por parafusos */
  add('miolo_disco_tras','preto',J(chapa(Array.from({length:120},(_,i)=>{const g=i/120*TAU,r=66+9*Math.max(0,Math.cos(3*(g-.35)))**6*1.6;return [X+r*Math.cos(g),Y+r*Math.sin(g)]}),[ci(X,Y,48,60)],z-7,z-2.2),torno([X,Y,0],Z,[[20,30],[50,34],[52,60],[50,z-8],[44,z-6],[22,z-4]],60)),34);
  const pf=new Malha();for(let i=0;i<3;i++){const g=.91+i/3*TAU;pf.junta(allen([X+62*Math.cos(g),Y+62*Math.sin(g),z-1],Z,7))}add('paraf_disco_tras','inox',pf);
  add('pinca_tras','preto',J(placa([[34,372,1],[20,398],[44,420],[104,420],[118,398],[108,366],[70,372,1]],z-26,z+22,{passo:9,ch:6}),placa([[10,300],[20,280],[60,300],[90,350],[84,380],[40,380]],z+6,z+14,{passo:9,ch:2})),36);
  add('regulador_corrente','zinco',J(placa(contorno([[-34,322],[-44,300],[-36,284],[-20,280],[0,274],[22,282],[32,303],[22,326],[0,334],[-20,330]],3),108,112,{passo:9,ch:1}),parafuso([0,303,112],Z,13,12)),34);
}
export function restoTitan2025(solta,fan,{frente=farol,visor,setas=piscas,rabeira=traseira,alca:al=alca,ponta=pontaBanco}={}){const o=[],add=(id,mat,q,a)=>o.push(solta('r_'+id,mat,q,a));
  quadro2025(add);etiquetaAviso(add,capaCentral());
  add('miolo_direcao','preto_fosco',placa(contorno([[850,-100],[920,-114],[1004,-134],[1022,-70],[1022,70],[1004,134],[920,114],[850,100]],8),-30,0,{ch:4}).move(p=>[p[0],822-(p[0]-880)*.5+p[2],-p[1]]),30); // chicote e coluna, que tapam o vão entre o tanque e a mesa
  bocal(add);escape(add);if(!fan)freioTras(add);frente(add);painel160(add,{bolha:visor||bolha(),forma:'largo',centro:[1029,980]});setas(add);rabeira(add);add('banco','banco',banco(),60);
  {const [x,y]=SUPORTE.tampinha;for(const s of [1,-1])add('tampinha_suporte'+s,'fundido_liso',torno([x,y,158*s],[0,0,s],[[16,-6],[15.5,6],[13.5,8],[0,8.6]],40),30)}
  const cx=caixaAr(),b=tampaLateralB(),n=l=>l.map(([a,c])=>U(a,c,160)),rg=decal(cx,n([[1555.5,1041],[1563.5,1046],[1552,1084.5],[1542,1084]]).map(p=>[p[0],p[1],1]),.5),rb=J(...[[[1226,1056],[1262,1083],[1279,1108],[1290,1130],[1279,1133],[1262,1108]],[[1292,1135],[1318,1172],[1299,1183],[1282,1140]]].map(l=>decal(b,l.map(([a,c])=>[...U(a,c,130).slice(0,2),1]))));
  const lados=(id,mat,m,a)=>{add(id+'1',mat,m,a);add(id+'-1',mat,m.espelhada(),a)};
  lados('caixa','textura_cg2',cx,60);lados('rasgo_caixa','furo',rg);lados('rasgo_lateral','furo',rb);lados('alca','alca',al(),40);lados('ponta_banco','fosco',ponta(),30);lados('furo_paralama','furo',rasa(),30);
  { const p=U(1463,1158,155),z=naChapa(b,p);lados('paraf_lateral','inox',J(torno([p[0],p[1],z],[0,0,1],[[11,-3],[11,1],[9,2],[0,2]],28),parafuso([p[0],p[1],z+2],[0,0,1],5,3)),34);
    const q=u(2348,1084,99);lados('paraf_para','inox',J(torno([...q.slice(0,2),97],[0,0,1],[[13,-4],[13,2],[11,4],[0,4]],28),parafuso([...q.slice(0,2),100],[0,0,1],6,5)),34);
    const e=u(2252,1130,86);lados('paraf_ext','inox',parafuso([...e.slice(0,2),84],[0,0,1],8,5),34) }
  { const r=U(1590,1132,132);add('reservatorio','leitoso',J(caixa([r[0],r[1]-2,128],[46,28,30],5),caixa([r[0]+2,r[1]-21,128],[30,14,20],4),...[-15,-5,5,15].map(x=>caixa([r[0]+x,r[1]-2,143],[1.6,22,1.6],.5)),caixa([r[0],r[1]+5,143.4],[38,1.2,1],.3)),30);add('reservatorio_tampa','placa',J(cil([r[0],r[1]+11,128],[r[0],r[1]+17,128],14,28)),30);add('reservatorio_suporte','zinco',J(caixa([r[0]-36,r[1]+4,126],[26,20,4],1),parafuso([r[0]-36,r[1]+4,128],[0,0,1],6,5)),30) }
  return o}
export function plasticosTitan2025({poe,par}){
  par('capa_tanque','tanque',capaTanque(),66);poe('capa_central','fosco',capaCentral(),40);
  par('aba','pintura',abaExterna(),66);par('aba_interna','fosco',abaInterna(),60);par('aba_boca','fosco',bocaAba(),30);
  par('tampa_lateral','lateral',tampaLateralA(),28);par('tampa_lateral_b','textura_cg',tampaLateralB(),28);
  par('rabeta','rabeta',rabeta(),34);poe('rabeta_central','fosco',rabetaCentral(),34);
  poe('paralama_dianteiro','pintura2',paralama(),34);poe('paralama_extensao','fosco',extensao(),34);
  par('lateral_farol','bico',lateralFarol(),27);poe('bolha','fosco',bolha(),32);poe('aranha','fosco',aranha(),36);
}

/* Suporte de alumínio das pedaleiras: dois braços, duas janelas em triângulo e o parafuso de trás */
export const SUPORTE=(()=>{const m=(l,z=170)=>l.map(([a,b,q])=>{const p=U(a,b,z);return q?[p[0],p[1],1]:[p[0],p[1]]}),r=(l,z,n)=>[m(l),z,n];
  return {fora:m([[1040,1232],[1049,1223],[1062,1220],[1098,1227],[1122,1205],[1156,1202,1],[1288,1236],[1478,1185,1],[1486,1188,1],[1459,1278,1],[1472,1296],[1475,1318],[1469,1342],[1455,1364,1],[1471,1449,1],[1443,1449,1],[1402,1396],[1383,1381],[1362,1394],[1339,1403],[1320,1395],[1312,1374],[1314,1332],[1290,1312],[1201,1263],[1130,1278],[1116,1270],[1050,1252],[1041,1243]]),
    tampinha:m([[1341,1371]])[0],f1:m([[1336,1248,1],[1426,1219,1],[1429,1225],[1415,1268,1]]),f2:m([[1257,1268,1],[1270,1259],[1380,1288],[1379,1296],[1357,1307],[1326,1305]]),fu:m([[1437,1326]])[0],
    cr:[r([[1060,1238],[1150,1238],[1290,1246],[1400,1212],[1476,1192]],[176,180,180,177,168],60),r([[1150,1238],[1240,1258],[1330,1320],[1390,1340],[1430,1380]],[179,180,180,176,168],62),r([[1285,1247],[1330,1262],[1420,1283],[1452,1290]],[178,176,174,169],30)],ch:m([[1444,1196],[1428,1262],[1400,1320],[1392,1385]]),ga:m([[1086,1130],[1152,1236]])}})();
