// Plásticos da Bros 160 de 2025 e 2026, em gaiolas de poucos pontos. Tudo em mm (x para a frente a partir do eixo traseiro, y para cima, z para a direita),
// medido cruzando as fotos oficiais de lado, de 3/4 da frente e de 3/4 de trás. Só o para-lama usa px da foto lateral (1280 de largura).
import {casco} from './casco.mjs';
import {Malha,tubo,allen,caixa,curva,grade,torno,mix,suave} from './geo.mjs';
import {vidro} from './farol.mjs';
export const G25=(u,v,z=0)=>{const k=1-Math.abs(z)/3250;return [678+(u-701.5)*2.07*k,647+(480-v)*2.1*k,z]};
/* Adesivos em mm: u = x, v = 1100 - y */
export const uvMm=([x,y])=>[x,1100-y];
const L=s=>s.split(',').map(f=>f.trim().split(' ')),K=(s,f)=>[s.split(' '),f];
const pts=s=>Object.fromEntries(s.trim().split(/\s*;\s*/).filter(Boolean).map(x=>{const [n,...q]=x.split(/[\s,]+/);return [n,q.map(Number)]}));
const peca=(v,faces,vincos=[],cantos={},o={})=>casco({pontos:pts(v),faces:L(faces),vincos,cantos,nivel:4,aba:4,fora:()=>[.1,.1,1],uv:uvMm,...o});
const FR={espelha:true,fora:()=>[1,.2,.25]};

/* ---------- Tanque ---------- */
/* Cobertura pintada: o ombro reto sobe do banco até o alto e segue por cima da aba até a ponta da frente; embaixo, um rodapé dobrado */
export const cobertura25=()=>peca(`q1 630,961,57;q2 680,1003,67;q3 729,1031,70;q34 786,1025,88;q4 844,1013,118;q5 903,999,160;q6 1013,947,197;q7 1076,913,203;q8 1123,855,183;
  l0 1078,877,205;l1 984,916,222;l2 864,984,204;l3 786,973,180;l4 712,953,150;l5 750,905,162;l6 829,865,182;l7 873,757,172;
  n0 661,954,104;n1 749,887,140;n3 690,981,86;n4 772,1003,104;p1 672,860,131;r1 568,846,86;r2 613,915,86;s1 766,782,126;s2 558,734,114;s3 489,745,98;c1 509,767,108;c2 569,762,126;c3 768,820,148;c4 859,801,172`,
 `q1 q2 n3 n0,q2 q3 n4 n3,q3 q34 n4,q34 q4 l2 n4,q4 q5 l2,q5 q6 l1 l2,q6 q7 l0 l1,q7 q8 l0,n3 n4 l3,n4 l2 l3,n3 l3 l4 n0,n0 l4 l5 n1,q1 n0 r2,r2 n0 p1 r1,n0 n1 p1,p1 n1 c3 c2,r1 p1 c2 c1,n1 l5 l6 c3,c3 l6 c4,l6 l7 c4,c1 c2 s2 s3,c2 c3 s1 s2,c3 c4 l7 s1`,
 [K('q2 n3 n4 l2',1.1),K('n0 n1',1.8),K('n0 l4',.8),K('c1 c2 c3 c4',2.4),K('n3 n0',.6)],{q3:2,q5:1.6,q8:2.5,l4:2.2,l5:1,l7:2,s3:2.5,c1:1.5,n1:1.5,q1:1.5,s2:1.2,s1:1.2},{aba:7});
/* Cobertura preta do meio: rampa lisa atrás, quina reta na crista, topo em volta do bocal e queda na frente */
export const centro25=()=>peca(`a0 628,968,0;a1 628,966,34;a2 629,957,58;b0 678,1008,0;b1 678,1007,36;b2 680,999,67;c0 727,1041,0;c1 727,1040,40;c2 729,1027,70;d0 770,1040,0;d1 772,1038,46;d2 778,1022,86;e0 820,1036,0;e1 818,1032,42;e2 822,1012,76;f0 868,1025,0;f1 862,1020,28;f2 855,1000,50;g0 890,996,0;g1 884,990,24;g2 872,975,42`,
 'a0 a1 b1 b0,a1 a2 b2 b1,b0 b1 c1 c0,b1 b2 c2 c1,c0 c1 d1 d0,c1 c2 d2 d1,d0 d1 e1 e0,d1 d2 e2 e1,e0 e1 f1 f0,e1 e2 f2 f1,f0 f1 g1 g0,f1 f2 g2 g1',
 [K('c0 c1 c2',2.6),K('a1 b1 c1',.9)],{c2:2.5,a2:1.5,d2:.8},{espelha:true,aba:8,fora:()=>[0,1,.1]});
/* Parede preta por dentro, entre o centro, a cobertura e a aba: fecha tudo o que apareceria de cima e de frente */
const entre=(l,s)=>{const x=s*(l.length-1),i=Math.min(l.length-2,Math.floor(x));return l[i].map((v,c)=>mix(v,l[i+1][c],x-i))};
const pano=(A,B,nu=40,nv=8,barriga=0)=>grade((s,t)=>entre(A,s).map((v,c)=>mix(v,entre(B,s)[c],t)+(c===0?barriga*Math.sin(Math.PI*t):0)),nu,nv);
export function parede25(){
  const fora=[[770,1018,82],[810,1012,98],[846,1008,112],[903,993,154],[960,966,174],[1013,941,190],[1074,907,199],[1108,866,200],[1098,818,184],[1040,807,182],[1012,794,180],[984,700,157],[972,651,147],[958,594,132]],
    dentro=[[770,1005,62],[800,985,58],[830,960,56],[850,930,58],[866,900,62],[880,870,70],[895,840,78],[905,815,84],[905,790,88],[905,770,90],[905,745,92],[905,700,92],[905,650,92],[905,600,94]];
  const m=pano(fora,dentro,56,12,-14).junta(pano(fora.map(p=>[p[0]-1,p[1]-2,p[2]]),dentro.map(p=>[p[0]-3,p[1]-3,p[2]]),56,12,-14));
  for(const [x,y,z] of [[985,905,133],[1000,850,140],[930,690,112]])m.junta(torno([x,y,z],[.86,.1,-.5],[[8,-9],[8,2],[6.5,3.4],[4,3.4],[4,.5],[0,.5]],20));
  return m.junta(m.espelhada());
}

/* ---------- Aba: faixa inclinada do nome, placa de lado quase plana, vinco vivo que a separa da placa da frente (que entra uns 5 cm até o vão) e a placa triangular de baixo ---------- */
export const aba25=()=>peca(`g0 727,951,152;g1 792,968,186;g2 865,978,206;g3 911,956,219;g4 1009,906,232;g5 1097,867,193;ga 1114,857,180;g6 1132,832,187;h1 818,926,203;h2 905,899,225;h3 996,866,231;h4 1072,848,215;
  b1 760,900,167;b2 836,864,184;b3 874,762,176;b4 893,703,166;m1 912,850,207;m2 920,775,188;m3 928,700,176;vt 981,838,231;v1 976,785,215;v2 969,712,192;vb 961,634,165;
  a4 1100,824,192;a0 1019,805,189;a1 1008,780,185;a2 988,700,164;a3 961,590,139;t1 882,676,150;t3 890,641,138`,
 `g0 g1 h1,g1 g2 h2 h1,g2 g3 h2,g3 g4 h3 h2,g4 g5 h4 h3,g5 ga g6 h4,g0 h1 b2 b1,h1 h2 m1 b2,h2 h3 vt m1,b2 m1 m2 b3,m1 vt v1 m2,b3 m2 m3 b4,m2 v1 v2 m3,b4 m3 vb,m3 v2 vb,
  h3 h4 a4 a0,h4 g6 a4,vt h3 a0 a1,vt a1 v1,v1 a1 a2 v2,v2 a2 a3 vb,b4 vb t1,t1 vb a3 t3`,
 [K('g0 h1 h2 h3',3.2),K('h3 vt v1 v2 vb',3.2),K('h3 h4',1.6),K('b4 vb',3.4),K('t1 vb',3.2),K('vb a3',2.8)],{g0:2.5,g2:1.6,g6:2.5,b2:1.8,b4:2.4,vb:2.6,a3:2.6,t1:2.4,t3:2,a4:.8},{aba:6});

/* Fio de luz em cima dos vincos vivos da aba preta: a quina de uns 2 mm que pega o brilho na moto de verdade */
export function fioAba25(){
  const linha=l=>{const p=l.map(q=>q),n=p.length,a=[p[0].map((x,c)=>2*x-p[1][c]),...p,p[n-1].map((x,c)=>2*x-p[n-2][c])],o=[];
    for(let i=1;i<n;i++)for(let k=0;k<(i===n-1?13:12);k++){const t=k/12,b=[(1-t)**3,3*t**3-6*t*t+4,-3*t**3+3*t*t+3*t+1,t**3];o.push([0,1,2].map(c=>b.reduce((s,w,j)=>s+w*a[i-1+j][c],0)/6))}return o};
  const m=new Malha();for(const [l,r] of [[[[996,866,231],[981,838,231],[976,785,215],[969,712,192],[961,634,165]],1.1],[[[893,703,166],[961,634,165]],1],[[[882,676,150],[961,634,165]],.8]])m.junta(tubo(linha(l),s=>r*Math.min(1,.25+5*s,.25+5*(1-s)),{lados:8,passo:99}));
  return m.junta(m.espelhada());
}

/* ---------- Tampas dos lados ---------- */
export const tampaDianteira25=()=>peca(`T0 402,741,132;T1 489,745,106;T2 558,735,116;T3 664,763,122;T4 766,783,128;T5 875,760,170;T6 895,706,161;B0 501,691,137;B1 567,668,141;B2 577,654,135;B3 669,681,133;B4 748,699,136;B5 787,696,146;B6 836,672,154;B7 880,645,155;v4 922,620,129;
  f0 505,711,146;f01 568,690,147;f1 655,704,146;f2 757,721,150;f3 800,713,156;f4 874,684,167`,
 'T0 T1 f0,T0 f0 B0,T1 T2 f01 f0,f0 f01 B1 B0,T2 T3 f1 f01,f01 f1 B3 B2 B1,T3 T4 f2 f1,f1 f2 B4 B3,T4 T5 f4 f3 f2,f2 f3 B5 B4,f3 f4 B6 B5,T5 T6 f4,f4 T6 B7 B6,T6 v4 B7',
 [K('f0 f01 f1 f2 f3 f4',2.2)],{T0:2,B1:2,B2:2,T5:1.5,v4:2,B0:2},{aba:8,uv:undefined});
/* Tampa do meio: encaixe em ponta atrás, chapa em relevo com quinas, rasgo fundo e parafuso num poço */
export function tampaMeio25(){
  const m=peca(`a0 254,776,165;a1 400,739,133;a2 499,691,138;a3 566,668,142;c0 573,653,137;c1 518,637,139;c2 529,576,140;c3 512,529,140;c4 489,528,137;d1 344,645,160;d2 416,588,152;a6 301,711,170;
    e1 330,743,163;e2 470,706,147;k0 317,732,167;kr 396,700,159;ke 463,671,151;k1 309,725,166;k2 371,657,160;kl 433,617,154;kE 494,578,148;fa 340,713,154;fb 403,689,151;fc 377,663,150;fd 438,625,148;p2 506,646,150`,
   'a0 a1 e1,a0 e1 k0 k1 a6,a1 a2 e2 e1,e1 e2 kr k0,e2 ke kr,k0 kr fb fa,kr ke fb,fa fb fd fc,fb ke kE fd,fc fd kl k2,fd kE kl,a2 a3 c0 p2 e2,e2 p2 ke,p2 c0 c1,ke p2 kE,p2 c1 c2 kE,a6 k1 k2 d1,k2 kl d2 d1,kl kE c4 d2,kE c2 c3 c4',
   [K('k0 kr ke',3),K('fa fb',2.6),K('fc fd',2.6),K('k2 kl kE',3),K('e1 e2',1.6)],{a0:2.5,a3:2,c0:2,c1:1.6,c3:1.5,c4:1.5,k0:3,k1:3,k2:3,fa:3,fc:3,a2:1},{aba:8,uv:undefined});
  const c=[493,547,150];return m.junta(torno(c,[0,0,1],[[14,-3],[13.4,1.6],[12,2.4],[10.6,1.6],[10,-1],[9.6,-9]],32)).junta(allen([c[0],c[1],c[2]-7],[0,0,1],6.4));
}
/* Tampa lateral traseira, pintada: topo dobrado, barriga no meio e quina viva na frente */
export const tampaTras25=()=>peca(`a0 -74,900,121;a1 39,863,143;a2 147,821,162;a3 209,818,164;a4 240,789,163;a6 301,711,171;a7 341,656,170;b1 325,650,165;b2 257,649,152;b3 122,765,150;b4 -26,857,130;u1 39,850,157;u2 122,820,174;u3 208,803,184;u4 224,756,190;u5 326,662,173;l1 32,833,151;l2 124,787,168;l3 232,692,178`,
 'a0 a1 u1,a0 u1 l1 b4,a1 a2 u2 u1,a2 a3 u3 u2,a3 a4 u4 u3,a4 a6 u5 u4,a6 a7 b1 u5,u1 u2 l2 l1,u2 u3 u4 l2,u4 u5 l3 l2,l1 l2 b3 b4,l2 l3 b2 b3,l3 u5 b1 b2',
 [K('a0 u1 u2 u3',1.5),K('u3 u4 u5',2.4)],{a0:2.5,a3:1.2,a7:2.2,b1:1.5,b2:1.2,b4:1.5,u3:1.5},{aba:7});

/* ---------- Frente ---------- */
/* Peça pintada em volta do farol: ponte em cima, dois braços que descem até o queixo, com o dente na cintura do farol */
export const bico25=()=>peca(`c0 1183,1064,0;w2 1179,1064,34;w1 1167,1070,54;w0 1093,1110,109;a0 1079,1107,152;a1 1089,1066,148;a2 1112,1033,121;a3 1096,1003,140;a4 1207,902,51;r0 1099,1086,146;
  e0 1201,1025,0;e1 1200,1026,22;e2 1188,1029,35;f1 1152,1058,84;f2 1138,1052,111;d1 1166,1003,92;d2 1184,977,77;d3 1202,960,60;d4 1196,948,71;g1 1140,997,113;g2 1175,944,88`,
 'c0 w2 e1 e0,w2 w1 e2 e1,w1 f1 e2,w0 w1 f1 f2 r0,a0 w0 r0,a0 r0 a1,r0 f2 a2 a1,f2 d1 g1 a2,a2 g1 a3,d1 d2 g2 g1,d2 d3 d4 g2,d4 a4 g2,g2 a4 a3 g1',
 [K('w1 e2',1.6),K('r0 f2',1.8),K('g1 g2 a4',2),K('a2 g1',1.2)],{a0:2,w1:1,f1:2.2,f2:2.6,d3:2.4,d4:2.2,a4:2.5,a3:3.2,a2:1.2,e1:1,e2:1.4,w0:1.6,a1:.8},{...FR,aba:6});
/* Para-brisa preto brilhante: face do meio chata, abas dos lados e as duas pontas para cima */
export const paraBrisa25=()=>peca(`c0 1113,1154,0;t1 1110,1157,50;h1 1099,1163,90;h 1057,1170,107;n0 1150,1108,0;n1 1148,1108,44;n2 1135,1112,78;b0 1181,1054,0;b1 1177,1052,36;b2 1157,1056,58;o1 1074,1139,108;o2 1086,1104,121`,
 'c0 t1 n1 n0,n0 n1 b1 b0,t1 h1 n2 n1,n1 n2 b2 b1,h1 h o1 n2,n2 o1 o2,n2 o2 b2',[K('h1 n2 b2',4)],{h:2.4,h1:1.6,b1:.8,b2:2.5,o2:2.8},{...FR,nivel:4,aba:3});
/* Moldura preta: aro facetado em volta da lente, lâmina de cada lado embaixo da peça pintada e queixo em V com o parafuso */
export function moldura25(){
  const e={...FR,nivel:3,uv:undefined};
  const m=peca(`e1 1194,1030,20;e2 1184,1032,36;f1 1149,1061,84;f2 1135,1055,110;d1 1163,1004,92;d2 1181,977,77;d3 1198,958,62;d4 1195,949,67;a4 1204,903,51;j0 1212,888,30;
    i1 1191,1024,20;i2 1181,1025,34;k1 1148,1046,75;k2 1140,1040,93;s1 1160,1005,81;s2 1178,979,66;s3 1195,959,51;s4 1193,948,57;s5 1206,908,43;s6 1213,897,26`,
   'e1 e2 i2 i1,e2 f1 k1 i2,f1 f2 k2 k1,f2 d1 s1 k2,d1 d2 s2 s1,d2 d3 s3 s2,d3 d4 s4 s3,d4 a4 s5 s4,a4 j0 s6 s5',[],{f1:2.4,k1:2.4,f2:2.6,k2:2.6,d3:2,s3:2,d4:2,s4:2,a4:1.4,s5:1.4,e2:1.4,i2:1.4},e);
  m.junta(peca(`a4 1207,901,50;j1 1219,891,28;j0 1223,887,0;q0 1220,880,0;q1 1216,884,28;x0 1207,862,0;x1 1203,876,27;x2 1196,888,53;a3 1096,1002,138;L0 1078,990,137;m1 1151,952,94;L1 1113,923,101;L2 1155,908,78;z0 1180,858,0;z1 1176,872,30`,
   'a4 j1 q1 x2,j1 j0 q0 q1,q0 q1 x1 x0,q1 x2 x1,x0 x1 z1 z0,L0 a3 m1 L2 L1,m1 a4 x2 L2',[K('j0 j1 a4 m1 a3',1.4),K('q0 q1 x2',2)],{a4:.5,j1:1.4,x1:1,L0:3,L1:2.5,L2:.8,a3:1.5},{...e,aba:5}));
  m.junta(peca('t0 1099,1032,134;L0 1078,990,137;a3 1097,1003,137;a2 1113,1032,119','t0 L0 a3 a2',[],{t0:3,L0:3,a3:3,a2:3},e));
  return m.junta(allen([1213.5,872,0],[.96,-.28,0],5.4));
}
/* Caixa preta de trás do farol, dos braços até o painel */
export function costas25(){
  const m=peca(`p0 1090,1098,146;p1 1088,1064,144;p2 1110,1024,117;t0 1098,1030,133;p3 1078,990,131;p4 1111,926,98;b00 1066,1118,98;b0 1040,1086,98;b1 1021,1051,95;b2 1043,1002,96;b3 1067,946,88;b4 1092,908,72`,
   'p0 p1 b0 b00,p1 t0 b1 b0,p1 p2 t0,t0 p3 b2 b1,p3 p4 b3 b2,p4 b4 b3',[K('p1 t0 p3 p4',2),K('b0 b1 b2 b3',.8)],{p0:2,b00:2,b1:1.5,p4:2,b4:2},{espelha:true,nivel:3,uv:undefined,fora:()=>[0,.1,1]});
  const V=curva([[905,1092],[946,1067],[1002,1043],[1051,1021],[1086,1040],[1112,1062]]),W=curva([[905,70],[946,86],[1002,94],[1051,93],[1086,96],[1112,96]]);
  return m.junta(grade((s,t)=>{const y=mix(905,1112,s),a=mix(-1,1,t);return [V(y)+4+14*(1-a*a),y,W(y)*a]},18,14));
}
/* Lente lisa em ampulheta */
const f3=s=>s.split(';').map(q=>q.split(',').map(Number));
const filas25=()=>vidro({
  c:f3('1200,1028,0;1210,1003,0;1219,977,0;1224,951,0;1226,926,0;1224,905,0;1218,890,0'),
  a:f3('1191,1031,33;1202,1003,31;1212,977,27;1219,953,20;1222,929,22;1221,905,19;1215,892,12'),
  b:f3('1169,1042,63;1184,1007,60;1200,980,50;1210,957,37;1212,936,42;1214,909,37;1211,895,24'),
  e:f3('1143,1039,92;1162,1006,81;1181,980,66;1198,959,51;1197,946,57;1208,911,46;1212,897,28')},{cantos:{e3:2.6,e4:1.5,e5:1}});
export const lente25=()=>filas25().lente();
/* Dois módulos de LED: cada um é um espelho de lâminas em pé, com degraus deitados, dentro de um fundo preto */
export function refletor25(){
  const {na}=filas25(),m=new Malha();
  const modulo=(topo,pe,larg,cols,deg,fundo)=>grade((s,t)=>{const y0=mix(-1,1,t),W=curva(larg),z=y0*W(s),yt=curva(topo)(Math.abs(y0)),yb=curva(pe)(Math.abs(y0)),y=mix(yt,yb,s),
    q=(y0+1)/2*cols,f=q-Math.floor(Math.min(q,cols-1e-6))-.5,g=s*deg,h=g-Math.floor(Math.min(g,deg-1e-6)),b=Math.min(1,Math.min(s,1-s,(1-Math.abs(y0))*.6)*9);
    const p=na(Math.max(0,Math.min(1,(1028-y)/138)),Math.max(-1,Math.min(1,z/90)));return [p[0]-10-b*fundo*(.55+.45*Math.cos(y0*1.3))+(f*f*-12+h*6)*b,y,z]},deg*12,cols*10);
  m.junta(modulo([[0,1015],[.5,1021],[1,1033]],[[0,969],[.3,970],[.55,974],[.78,984],[1,1001]],[[0,90],[.45,86],[1,76]],4,2,26));
  m.junta(modulo([[0,960],[.5,961],[1,962]],[[0,910],[.5,905],[.75,908],[1,926]],[[0,50],[.35,50],[1,38]],3,2,22));
  return m;
}
/* fundo preto do farol, com a travessa entre os dois módulos */
export function pretoFarol25(){
  const {na}=filas25(),m=grade((s,t)=>{const p=na(s,mix(-1,1,t));return [p[0]-7-32*Math.min(1,Math.min(s,1-s,(1-Math.abs(2*t-1))*.6)*7),p[1],p[2]]},30,36);
  m.junta(peca('a0 1200,968,0;a1 1195,969,24;a2 1181,972,52;b0 1205,965.5,0;b1 1200,966,28;b2 1186,968,50;c0 1190,963,0;c1 1188,963,28;c2 1178,964,48','a0 a1 b1 b0,a1 a2 b2 b1,b0 b1 c1 c0,b1 b2 c2 c1',[K('b0 b1 b2',2)],{},{...FR,nivel:2,aba:2,uv:undefined}));
  /* serigrafia preta por dentro da beirada da lente, em toda a volta */
  const fx=(f)=>grade((s,t)=>{const [a,b]=f(s,t),q=na(a,b);return [q[0]-1.6,q[1],q[2]]},40,4);
  for(const k of [1,-1])m.junta(fx((s,t)=>[s,k*mix(.86,1,t)]));
  m.junta(fx((s,t)=>[mix(0,.05,t),mix(-1,1,s)])).junta(fx((s,t)=>[mix(.95,1,t),mix(-1,1,s)]));
  return m;
}
/* chapinhas dos LED, no alto de cada módulo */
export const led25=()=>{const m=new Malha();for(const s of [1,-1]){m.junta(caixa([1180,1014,34*s],[5,3,14],1)).junta(caixa([1196,953,18*s],[5,3,12],1))}return m};

/* ---------- Traseira ---------- */
/* Tampo da rabeta, com a borda chanfrada, e o braço pintado que aparece embaixo da alça */
export function rabeta25(){
  const m=peca(`r0 -322,1000,0;r1 -314,1000,81;r2 -293,990,92;t0 -307,1018,0;t1 -300,1016,69;c1 -200,1008,0;s1 -200,1003,72;e1 -205,981,97;c2 -125,994,0;s2 -128,988,82;e2 -140,966,102;c3 -60,972,0;s3 -88,972,90;e3 -72,950,104`,
   'r0 r1 t1 t0,r1 r2 e1 s1 t1,t0 t1 s1 c1,c1 s1 s2 c2,s1 e1 e2 s2,c2 s2 s3 c3,s2 e2 e3 s3',[K('t0 t1 s1 s2 s3',2),K('r0 r1 r2',1.4)],{t1:2,r1:2,r2:2,e3:1.5,s3:1.2},{espelha:true,uv:undefined,aba:5,fora:()=>[-.2,1,.1]});
  const b=peca('v0 -142,950,103;v1 -90,948,106;v2 -82,900,115;v3 -40,878,120;v4 -72,882,118;v5 -118,903,111;v6 -145,918,105','v0 v1 v2 v5 v6,v2 v3 v4 v5',[],{v0:2,v1:2,v3:2.5,v4:1.5,v6:2,v2:.8},{uv:undefined,aba:5});
  return m.junta(b).junta(b,true);
}

/* ---------- Para-lama dianteiro: duas cristas que sobem num degrau logo à frente do farol, vale no meio, ombro largo e ponta cortada em dois lados retos; atrás das bengalas desce a cauda ----------
   Peça única de plástico colorido: por baixo e por trás é da mesma cor (dentroPintado, em modelos.js). Beiradas medidas em quatro fotos ao mesmo tempo. */
export function paralama25(){
  const v=pts(`c0 1094,908,0;r0 1084,928,72;m0 1101,897,86;e0 1136,819,100;c1 1134,917,0;r1 1132,914,66;m1 1140,884,82;e1 1178,825,84;c2 1190,864,0;r2 1200,889,64;m2 1210,862,74;e2 1228,830,75;c3 1250,858,0;r3 1251,897,46;m3 1272,843,56;e3 1284,827,63;
      c4 1325,845,0;r4 1330,867,44;m4 1335,824,54;e4 1345,816,85;c5 1380,837,0;r5 1380,848,43;m5 1384,819.5,55;e5 1379,807,98;c6 1430,827,0;r6 1435,826,43;m6 1446,808,54;e6 1464,784,82;c7 1515,789,0;r7 1510,789,43;m7 1520,775,49;e7 1552,755,48;
      c8 1575,756,0;r8 1562,762,30;m8 1557,757,40;e8 1576,749.5,24;c9 1599,743.5,0;
      g0 1092,907,34;g1 1134,912,40;g2 1194,865,40;g3 1251,860,29;g4 1325,847,34;g5 1380,838,36;g6 1430,827,32;g7 1514,789,26`),f=[],K2=(s,w)=>[s.split(' '),w];
  for(let i=0;i<8;i++)for(const [a,b] of ['cg','gr','rm','me'])if(i<7||a!='c'&&a!='g')f.push([a+i,a+(i+1),b+(i+1),b+i]);
  f.push(['c7','c8','g7'],['g7','c8','r8','r7'],['c8','c9','r8'],['r8','c9','e8','m8']);
  /* cauda: meio, quina do painel do centro, beirada. A lateral desce da aba, contorna a sanfona por dentro e vira a beirada da cauda */
  Object.assign(v,pts(`t00 1076,894,0;t01 1074,891,36;t10 1044,872,0;t11 1046,866,42;t12 1132,807,82;t20 1036,808,0;t21 1039,806,44;t22 1086,786,54;t30 1027,748,0;t31 1028,747,30;t32 1038,747,64;t40 1010,703,0;t41 1011,702,18;t42 1008,705,58;t50 986,655,0;t51 986,655,26;t52 981,660,52;t60 957,597,0;t61 957,597,36;t62 964,618,42`));
  f.push(['t00','t01','r0','g0','c0'],['t01','t11','m0','r0'],['t11','t12','e0','m0'],['t00','t10','t11','t01']);
  for(let i=1;i<6;i++)for(let j=0;j<2;j++)f.push(['t'+(i+1)+j,'t'+i+j,'t'+i+(j+1),'t'+(i+1)+(j+1)]);
  const m=casco({pontos:v,faces:f,espelha:true,nivel:4,aba:5,fio:.7,uv:uvMm,fora:()=>[.35,1,0],vincos:[K2('r0 r1 r2',2.8),K2('r2 r3 r4 r5',4),K2('r5 r6',2.6),K2('r6 r7',1.4),K2('m3 m4 m5 m6',3),K2('m6 m7',.8),K2('m0 m1 m2',.9),K2('g2 g3 g4 g5',2),K2('r0 m0 e0',2.4),K2('t31 t41 t51 t61',1.6)],cantos:{r0:1.5,e0:2,r3:3.5,e5:2,e7:3,c9:1,t61:.5,t62:.3}});
  /* sela rebaixada entre as abas, com os quatro assentos dos parafusos */
  for(const [x,y] of [[1088,899.5],[1058,881.5]])for(const s of [1,-1])m.junta(torno([x,y,23*s],[-.5,.866,0],[[13,-6],[12.6,3],[11.6,4.4],[6,4.4],[5.4,3.8],[5.2,-7]],32));
  return m;
}
/* ---------- Banco: garupa mais alta com a quina em diagonal, encaixe do piloto e a frente que sobe no tanque ---------- */
export function banco25(){
  const R=[ /* topo x,y; beira de cima x,y; lado y; beira de baixo x,y; meia largura */
    [-116,975,-113,968,962,-100,955,74],[-60,971,-62,960,953,-60,948,100],[20,965,8,951,940,20,931,109],[110,961,88,942,915,108,888,118],[166,961,130,933,890,160,848,118],[212,934,182,896,852,205,819,114],[295,893,278,867,822,295,764,108],
    [380,871,372,848,800,380,743,99],[469,864,469,844,800,488,752,90],[527,884,535,863,830,546,816,83],[584,943,592,917,896,590,876,73],[641,961,643,951,946,637,941,58]],v={},f=[];
  R.forEach(([x,y,ex,ey,s,bx,by,w],i)=>{v['c'+i]=[x,y,0];v['m'+i]=[mix(x,ex,.4),y-3,w*.48];v['e'+i]=[ex,ey,w*.86];v['s'+i]=[mix(ex,bx,.55),s,w];v['b'+i]=[bx,by,w*.97]});
  for(let i=0;i<R.length-1;i++)for(const [a,b] of ['cm','me','es','sb'])f.push([a+i,a+(i+1),b+(i+1),b+i]);
  return casco({pontos:v,faces:f,espelha:true,nivel:4,aba:12,fio:1.2,fora:()=>[0,1,.1],vincos:[[['c4','m4'],.8],[R.map((_,i)=>'e'+i),.7]],cantos:{}});
}
/* Parede preta por baixo do banco, entre ele, as alças e as tampas */
export function paredeBanco25(){
  const a=[[-150,950,76],[-60,938,88],[20,922,98],[77,898,103],[145,860,106],[202,830,105],[234,812,106],[302,786,103],[371,768,96],[417,763,92],[470,762,88],[525,806,80],[565,852,72]],b=[[-150,900,92],[-60,862,104],[20,828,112],[77,790,118],[145,750,122],[202,700,124],[234,668,124],[302,650,120],[371,650,112],[417,660,108],[470,690,104],[525,700,92],[565,735,84]];
  const m=pano(a,b,40,6,0);return m.junta(m.espelhada());
}
