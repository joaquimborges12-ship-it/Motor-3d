// Tampa lateral 83520 da Titan e da Fan 160 2025-26: uma peça só, montada em duas malhas (o bloco de cima com o adesivo e a chapa de baixo).
// Pontos marcados na lateral da edição especial (foto U) e conferidos com a peça solta; a altura z vem da montagem de três quartos.
import {Malha,mix} from './geo.mjs';
import {casco} from './casco.mjs';
import {seq,uvLado} from './plasticos-titan160.mjs';
import {naFoto} from './fotocg.mjs';
const U=(u,v,z)=>naFoto('U',u,v,z),noU=o=>Object.fromEntries(Object.entries(o).map(([k,p])=>[k,U(...p)])),fora=p=>[0,0,p[2]>=0?1:-1];

/* Bloco de cima: patamar estreito junto do banco e do tanque, face do adesivo e o chanfro que desce até a fenda */
export function tampaLateralA(){
  const P=noU({t0:[1157,914,117],g0:[1163,921,124],h0:[1176,962,126],b0:[1173,980,116],t1:[1230,926,126],g1:[1229,938,138],h1:[1202,1004,138],b1:[1205,1021,126],t2:[1307,938,132],g2:[1310,958,148],h2:[1284,1052,151.5],b2:[1284,1067.5,139],
    t3:[1400,962,136],g3:[1395,981,153],h3:[1371,1098,160.5],b3:[1370,1115,148],t4:[1500,985,139],g4:[1480,1004,154],h4:[1440,1086,159],b4:[1440,1102.5,147],t5:[1549,1004,139],g5:[1523,1020,151],h5:[1500,1074,155.5],b5:[1508,1090,145],e1:[1546,1031,140]});
  const F=[];for(const [a,b] of ['tg','gh','hb'])for(let i=0;i<5;i++)F.push([a+i,a+(i+1),b+(i+1),b+i]);F.push(['t5','e1','g5'],['g5','e1','b5','h5']);
  return casco({pontos:P,faces:F,vincos:[[seq('g',0,5),3],[seq('h',0,5),5],[['g0','h0'],3],[['g5','h5'],3.5]],cantos:{t0:9,b0:9,b3:2.5,b5:9,e1:3,t5:9,h3:2.5,h1:1.5,g1:1,g0:3,h5:3,g5:2},nivel:4,aba:7,fora,uv:uvLado});
}

/* Chapa de baixo: face da frente, degrau em diagonal até o painel de trás e o rasgo comprido com a travessa no meio */
export function tampaLateralB(){
  const P=noU({
    // fenda embaixo do bloco de cima
    i0:[1176,955,100],i1:[1212,1015,102],i2:[1291,1061,114],i3:[1370,1106,122],i4:[1504,1080,118],
    a1:[1205,1027,124],a2:[1287,1074,137],a3:[1371,1123,146],a4:[1507,1096,142],
    // face da frente
    n1:[1262,1092,133],n2:[1322,1152,142],m:[1400,1160,152],f1:[1315,1203,136],f2:[1400,1197,146],f3:[1480,1183,148],
    // degrau: beira de cima (s) e pé (p)
    s1:[1247,1106,130.5],s2:[1289,1181,135],s3:[1307,1204,132],p0:[1200,1036,111],p1:[1237,1110,114],p2:[1277,1184,117],p3:[1294,1212,112],
    // rasgo: boca (c, d) e fundo (k)
    c0:[1222,1050,126.5],c1:[1254,1071,132],c2:[1274,1093,136],c3:[1318,1172,140],d1:[1258,1111,131.5],d2:[1299,1184,136.5],
    k1:[1253,1078,125],k2:[1271,1097,125.5],k3:[1314,1173,128],
    // painel de trás
    r0:[1172,964,104],r1:[1136,1038,101],r2:[1208,1149,105],r3:[1246,1172,111],o1:[1124,1045,92],o2:[1168,1114,90],o3:[1238,1213,96]});
  const F=[['i1','i2','a2','a1'],['i2','i3','a3','a2'],['i3','i4','a4','a3'],['i0','i1','a1','r0'],
    ['a1','a2','c1','c0'],['a2','n1','c2','c1'],['a2','a3','n1'],['n1','a3','m','n2'],['a3','a4','m'],['a4','f3','m'],['m','f3','f2'],['n1','n2','c3','c2'],['n2','m','f2','f1'],['n2','f1','c3'],['f1','s3','d2','c3'],
    ['a1','c0','s1'],['c0','d1','s1'],['s1','d1','d2','s2'],['s2','d2','s3'],
    ['c0','c1','k1'],['c1','c2','k2','k1'],['c2','c3','k3','k2'],['c3','d2','k3'],['c0','k1','d1'],['k1','k2','d1'],['k2','k3','d2','d1'],
    ['a1','s1','p1','p0'],['s1','s2','p2','p1'],['s2','s3','p3','p2'],['r0','a1','p0'],
    ['r0','p0','p1','r1'],['r1','p1','r2'],['p1','p2','r3','r2'],['r0','r1','o1'],['r1','r2','o2','o1'],['r2','r3','o3','o2'],['r3','p2','p3','o3']];
  const m=casco({pontos:P,faces:F,vincos:[[seq('a',1,4),5],[['a1','s1','s2','s3'],5],[seq('p',0,3),5],[['r0','r1','r2','r3','p2'],4],[['c0','c1','c2','c3','d2','d1','c0'],5],[['k1','k2','k3'],5],[['m','f2'],1]],
    cantos:{i0:9,i4:9,a1:3,a4:9,a3:2.5,f3:3,f1:4,s3:3,p3:9,o3:9,o1:3,r1:3,r2:2,c0:9,c3:9,d2:9,c1:3,c2:3,k3:9,k1:3,r0:9},nivel:4,aba:7,fora,uv:uvLado});
  /* travessa que divide o rasgo: nasce rente atrás e encosta na parede da frente */
  const A=U(1270,1134,133.5),B=U(1298,1129,137.5),l=5.5,q=(s,f,b)=>[mix(A[0],B[0],s)+f*.4*l,mix(A[1],B[1],s)-f*l*(.35+.65*s),mix(A[2],B[2],s)-b],t=new Malha(),face=(...v)=>{const n=v.map(p=>t.ponto(p,uvLado(p)));t.t.push([n[0],n[1],n[2]],[n[0],n[2],n[3]])};
  face(q(0,0,0),q(0,1,0),q(1,1,0),q(1,0,0));face(q(0,1,0),q(0,1,12),q(1,1,14),q(1,1,0));face(q(0,0,12),q(0,0,0),q(1,0,0),q(1,0,14));face(q(0,0,12),q(0,1,12),q(0,1,0),q(0,0,0));
  return m.junta(t);
}
