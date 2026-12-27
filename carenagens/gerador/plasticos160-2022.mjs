// Plásticos da Bros 160 de 2022 a 2024, em gaiolas de poucos pontos. u, v em px da foto lateral de estúdio (2000 de largura), z em mm.
import {casco} from './casco.mjs';
import {Malha} from './geo.mjs';
import {G as G0} from './resto.mjs';
import {paralamaInteiro} from './frente-plastico160.mjs';
import {vidro,espelho,capa,aro} from './farol.mjs';
import {campo,painel,allen,curva,grade,mix,suave} from './geo.mjs';
/* A foto lateral saiu um pouco inclinada: na foto de 3/4 tudo o que fica acima de uns 850 mm está até 22 mm mais baixo */
export const G=(u,v,z=0)=>{const p=G0(u,v,z);p[1]-=22*suave(820,985,p[1]);return p};
const L=s=>s.split(',').map(f=>f.trim().split(' ')),K=(s,f)=>[s.split(' '),f];
const lista=s=>Object.fromEntries(s.trim().split(/\s*;\s*/).filter(Boolean).map(x=>{const [n,...q]=x.split(/[\s,]+/);return [n,G(...q.map(Number))]}));
export const uvG=([x,y,z])=>{const k=1.319*(1-Math.abs(z)/3250);return [950+(x-678)/k,400-(y-1090)/k]};
const peca=(v,faces,vincos,cantos,o={})=>casco({pontos:lista(v),faces:L(faces),vincos,cantos,nivel:4,aba:4,fora:()=>[.1,.1,1],uv:uvG,...o});

export const bico22=()=>peca(`A0 1232,356.5,119;A1 1255,362,111;A2 1280,373,102;A3 1301,384.5,95;A4 1324.5,398,88;A5 1339.5,412.5,79;At 1346.5,428,71;
  R1 1249,372,125;R2 1261,386,124;R3 1263,404,126;R4 1249,421,138;R5 1267,442,128;C 1279.5,461.5,112;W4 1328.5,419,84;W3 1312,412,94;X 1296.5,407,99;M1 1262,383,117;M2 1281,396,109;N2 1286,416,115;
  F1 1307,422.5,99.5;F2 1318,436,97.5;F3 1331,453,94.5;P1 1288,437.5,134;P2 1318,456,118.5;P3 1343.5,471.5,91;F5 1351.5,480.5,88.5;V2 1306,470,102;V3 1332,478,93.5;V5 1331,491.5,101;V4 1358,494.5,85;
  S0 1262,465,131;S1 1262,482,128;S2 1283,492,126;S3 1303,494.5,118;S4 1325,500,98;S5 1333.5,508,92;S6 1337,517.5,89;S7 1328,524,93;S8 1346,533.5,85;F6 1363,515,81;Z 1366.5,546.5,73`,
 'A0 A1 R1,A1 M1 R2 R1,A1 A2 M2 M1,A2 A3 X M2,A3 A4 W3 X,A4 A5 W4 W3,A5 At W4,M1 R3 R2,R3 M1 M2 N2,M2 X F1 N2,R3 N2 P1 R4,N2 F1 F2 P1,P1 F2 F3 P2,P2 F3 P3,R4 P1 C R5,P1 P2 V2 C,P2 P3 V3 V2,P3 F5 V3,C S0 S1,C S1 S2 V2,V2 S2 S3,V2 S3 V5 V3,V3 V5 V4 F5,S3 S4 V5,V5 S4 S5 V4,V4 S5 S6 F6,F6 S6 S8 Z,S6 S7 S8',
 [K('R4 P1 P2 P3',2.4),K('C V2 V3 F5',2.4),K('S2 S3 V5 V4',1.6),K('X M2 M1',.7),K('S0 S1 S2',1.2)],{A0:2.5,At:3,X:2.5,R4:2.2,C:2.5,S0:3,S1:3,S7:3,S6:2,Z:3,F6:.4,S5:1,S4:.8});

/* Para-brisa: face do meio chata entre dois vincos retos, abas dos lados e V embaixo; depois sobrancelha e friso em volta da lente, queixo em V com o parafuso e a faixa preta facetada de baixo */
export function moldura22(){
  const m=new Malha(),e={espelha:true,fora:()=>[1,.2,0]};
  m.junta(peca(`T0 1269,334,0;T1 1264,331.5,76;T2 1250.5,326.5,97;K1 1300,372.5,75;K2 1326,407,71;K3 1345,431.5,63;D1 1308,376.5,0;D2 1335,413,0;D3 1357.5,443,0;
    S1 1256,344,103;S2 1258,361,107;S3 1280,372.5,100;S4 1300,385,91;S5 1322,400,80;S6 1337,417,70;S7 1343,430,64;E0 1354,449,0;E3 1341,436.5,61`,
   'T0 T1 K1 D1,T1 T2 S1,T1 S1 S2,T1 S2 S3 K1,D1 K1 K2 D2,D2 K2 K3 D3,K1 S3 S4,K1 S4 S5 K2,K2 S5 S6 K3,K3 S6 S7,D3 K3 E3 E0,K3 S7 E3',
   [K('T1 K1 K2 K3',2.6),K('D3 K3 S7',2.4)],{T2:2.2,T0:.3,T1:.8,S2:1.5,S7:1.5,E0:1.5,D3:1.5},{...e,meio:.2}));
  m.junta(peca(`a0 1353,444,0;a1 1344,435,40;a2 1327,422.5,72;a3 1296,406.5,98;a4 1306,423,98.5;a5 1317,437,96.5;a6 1330,454,93.5;a7 1342,472,89.5;a8 1353,486,86;a9 1361.5,515,80.5;a10 1366,549,72;
    c0 1350,452,0;c1 1343,446.5,39;c2 1332,439.5,72;c3 1317.5,430,97;c5 1323,440,95.5;c6 1335,456.5,92;c7 1345,471.5,88.5;c8 1355,486,84.5;c9 1364.5,515,79;c10 1368.5,549,69`,
   'a0 a1 c1 c0,a1 a2 c2 c1,a2 a3 c3 c2,a3 a4 c3,a4 a5 c5 c3,a5 a6 c6 c5,a6 a7 c7 c6,a7 a8 c8 c7,a8 a9 c9 c8,a9 a10 c10 c9',[],{a3:2.5,c3:2.5,a0:1.5,c0:1.5},{...e,nivel:3}));
  m.junta(peca(`d0 1374,557,0;d1 1371.5,552,36;d2 1366.5,546.5,72;f0 1379,563,0;f1 1375,557,37;f2 1369.5,549.5,74;h0 1377,572,0;h4 1376.5,571.5,15;h1 1372,564,42;h2 1366,556,74;g0 1352,574,0;g1 1348,566,42;g2 1346,558,72`,'d0 d1 f1 f0,d1 d2 f2 f1,f0 f1 h4 h0,f1 h1 h4,f1 f2 h2 h1,h0 h4 h1 g1 g0,h1 h2 g2 g1'.replace('h0 h4 h1 g1 g0','h0 h4 g1 g0,h4 h1 g1'),[K('f0 f1 f2',2),K('h0 h4 h1 h2',1.6)],{d2:1.5,f2:1.5,h2:1.5},{...e,nivel:3,meio:1.4,fora:()=>[1,-.3,0]}));
  {const c=G(1378.6,566.5,0);m.junta(allen([c[0]-1,c[1],0],[.9,-.42,0],5.5))}
  const l=peca(`k0 1254,473,123;k1 1290,492,116;k2 1318,505,103;k3 1338,527,95;k4 1352,538,85;k5 1367,549,73;h0 1261,487,127;h1 1284,508,121;h2 1311,524,110;h3 1335,540,97;h4 1352,549,86;h5 1368,554,75;
    n0 1262,496,116;n1 1276,520,109;n2 1310,536,98;n3 1335,549,86;n4 1352,556,75;n5 1367,558,71;q1 1324,498,93;q2 1335,512,86;q3 1336,524,86`,
   'k0 k1 h1 h0,k1 k2 h2 h1,k2 k3 h3 h2,k3 k4 h4 h3,k4 k5 h5 h4,h0 h1 n1 n0,h1 h2 n2 n1,h2 h3 n3 n2,h3 h4 n4 n3,h4 h5 n5 n4,k1 q1 q2 k2,k2 q2 q3 k3',[K('k0 k1 k2 k3 k4 k5',2),K('h0 h1 h2 h3 h4 h5',2.6)],{k0:2,k5:2,n5:1,n0:1.5,h0:2});
  return m.junta(l).junta(l,true);
}
const filas22=()=>{const f=s=>s.split(';').map(q=>G(...q.split(',').map(Number)));return vidro({
  c:f('1350,451,0;1361,467,0;1370,481,0;1378,499,0;1383,519,0;1382,539,0;1374,557,0'),
  a:f('1343.5,445.5,38;1357,463,37;1367,479,36;1375,497,34;1380,517,33;1379.5,536,32;1371.8,552.5,33'),
  b:f('1332,439,72;1345,457,70;1356,474,67;1365,491,65;1371,511,63;1372.5,530,60;1369.5,549,56'),
  e:f('1318,430,96.5;1326,445,94;1340,464,90.5;1351,480,87;1359,497,83.5;1365,520,78.5;1367.5,547,71')})};
export const lente22=()=>filas22().lente();
const LAMP=()=>G(1352,489,0);
export const refletor22=()=>{const l=LAMP();return espelho(filas22().na,{y:l[1],raio:[62,76],uv:p=>[(p[2]+104)/208,(p[1]-862)/172]}).junta(aro(l[0]-9,l[1],12.5))};
export const capa22=()=>{const l=LAMP();return capa(l[0],l[1],12.5)};

/* As abas estão em mm, medidas cruzando a foto de 3/4 com a lateral (a face do BROS fica quase em pé e abre para fora na frente). */
const emMm=s=>Object.fromEntries(s.trim().split(/\s*;\s*/).filter(Boolean).map(x=>{const [n,...q]=x.split(/[\s,]+/);return [n,q.map(Number)]}));
const pecaMm=(v,faces,vincos,cantos,o={})=>casco({pontos:emMm(v),faces:L(faces),vincos,cantos,nivel:4,aba:4,fora:()=>[.1,.1,1],uv:uvG,...o});
/* Do mm para o px em que os adesivos da aba foram desenhados */
const uvAba=([x,y])=>{const a=(x-900)/100,b=(y-800)/100;return [1142.43+84.862*a+.038*b-1.58*a*a+2.049*a*b-1.065*b*b,624.089-1.491*a-84.36*b-.858*a*a-2.226*a*b-1.848*b*b]};
export const aba22=()=>pecaMm(`A0 675,962,111;T1 724,979,140;T2 797,988,176;T3 859,996,172;T4 916,979,192;T5 1009,938,220;T6 1076,902,238;T7 1101,877,233;N1 1063,891,233;
  a1 745,962,162;a2 805,973,203;a3 862,972,216;a4 924,955,226;a5 1012,915,239;b1 765,938,182;b2 840,915,222;b3 911,894,242;b4 983,865,255;b5 1061,836,262;b6 1131,810,257;Z 1153,807,242;
  g1 1034,901,242;g2 1067,866,252;g3 1124,822,252;d1 753,925,152;d2 803,900,168;d3 860,890,200;d4 930,864,222;d5 1044,824,252;d6 1125,797,250;
  o1 1120,786,243;o2 1057,767,206;o3 1017,743,172;o4 976,669,150;o5 952,559,140;e1 1085,788,237;e2 1012,752,216;e3 983,672,190;e4 964,600,170;
  y0 876,836,188;y1a 921,816,206;y1 919,803,214;y2 872,809,191;y4 881,725,180;y5 889,654,167;y6 919,623,158;y7 861,636,146;y8 866,618,143;y9 901,588,134;i1 962,812,216;i2 945,747,202;i3 932,672,182`,
 `A0 T1 a1,T1 T2 a2 a1,T2 T3 a3 a2,T3 T4 a4 a3,T4 T5 a5 a4,T5 T6 N1 a5,T6 T7 N1,A0 a1 b1,a1 a2 b2 b1,a2 a3 b3 b2,a3 a4 b4 b3,a4 a5 b5 b4,a5 g1 b5,g1 g2 b6 b5,g2 g3 b6,g3 Z b6,A0 b1 d1,b1 b2 d2 d1,b2 b3 d3 d2,b3 b4 d4 d3,b4 b5 d5 d4,b5 b6 d6 d5,b6 Z d6,
  Z o1 d6,d6 o1 o2 e1,e1 o2 o3 e2,e2 o3 o4 e3,e3 o4 e4,e4 o4 o5,d5 d6 e1,d4 d5 e1 i1,y0 d4 i1 y1a,y1a i1 y1,y1 i1 i2,y2 y1 i2 y4,i1 e1 e2 i2,y4 i2 i3 y5,i2 e2 e3 i3,y5 i3 y6,i3 e3 e4 y6,y7 y6 y9 y8,y6 e4 o5 y9`,
 [K('a1 a2 a3 a4 a5',2.2),K('A0 b1 b2 b3 b4 b5 b6 Z',3),K('d1 d2 d3 d4 d5 d6',2),K('d6 e1 e2 e3 e4 o5',2.6)],{A0:2,T7:2,a5:2.2,Z:2.5,o5:2.5,d2:2,d4:1.6,y0:2,y1:2,y1a:.8,y2:2.5,y5:2.5,y6:1.5,y7:2.5,T1:.4,o2:.5,y8:1,y9:.4},{uv:uvAba});

/* Lados do tanque: abrem para fora na frente, com um vinco fino da ponta de trás da aba até a perna dela e um rodapé em baixo. A parte da frente é a parede preta atrás da aba. */
const PT22=`t0 634,935,66;t1 597,872,90;t2 562,815,104;t3 534,768,104;e0 660,945,104;e1 630,893,114;e2 594,838,122;l0 562,789,129;m0 546,768,121;
  n0 690,1004,50;n1 780,1006,84;n2 870,992,108;n3 950,960,118;n4 1020,915,116;n5 1062,870,104;n6 1085,850,55;h0 690,980,88;h1 772,968,146;h2 852,950,174;h3 925,893,192;h4 1000,860,200;h5 1055,830,190;h6 1080,815,85;
  k0 684,955,110;k1 750,920,140;k2 822,884,166;k3 896,846,187;k4 965,812,182;k5 1040,790,160;k6 1060,780,75;l1 660,803,146;l2 755,817,164;l3 846,830,180;l4 940,775,160;l5 1015,755,135;l6 1040,750,70;m1 650,778,138;m2 745,793,157;m3 822,806,172;m4 900,770,150`;
export const ladoTanque22=()=>pecaMm(PT22,
 `t0 n0 h0 e0,t0 e0 e1 t1,t1 e1 e2 t2,t2 e2 l0 t3,t3 l0 m0,n0 n1 h1 h0,n1 n2 h2 h1,n2 n3 h3 h2,n3 n4 h4 h3,e0 h0 k0,h0 h1 k1 k0,h1 h2 k2 k1,h2 h3 k3 k2,h3 h4 k4 k3,
  e0 k0 e1,e1 k0 k1 l1,e1 l1 e2,e2 l1 l0,k1 k2 l2 l1,k2 k3 l3 l2,k3 k4 l4 l3,l0 l1 m1 m0,l1 l2 m2 m1,l2 l3 m3 m2,l3 l4 m4 m3`,
 [K('e0 k0 k1 k2 k3 k4',3),K('l0 l1 l2 l3 l4',3.2),K('e0 e1 e2 l0',1.2),K('h0 h1 h2',1)],{t0:1,n0:1,l0:1.5,m0:1.5,l3:1.5},{uv:undefined});
/* Continuação preta para a frente, por dentro da aba, até perto do quadro */
export const frenteTanque22=()=>pecaMm(PT22,`n4 n5 h5 h4,n5 n6 h6 h5,h4 h5 k5 k4,h5 h6 k6 k5,k4 k5 l5 l4,k5 k6 l6 l5`,[],{n4:1,l4:1,n6:1,l6:1},{uv:undefined,nivel:3});

/* Quadro da aba inferior: só a linha reta de baixo e a da frente são vivas; em cima e atrás ele morre na face */
export function abaInferior22(){
  const m=pecaMm(`p0 541,764,115;p1 625,778,133;p2 705,791,153;p3 776,802,171;p4 816,808,180;p5 855,836,184;p6 917,812,208;p7 915,802,208;j1 851,815,197;j2 848,765,191;j3 850,705,175;j4 864,668,162;
    c1 872,806,172;c2 872,730,157;c3 887,660,148;r1 893,650,161;r2 922,624,161;r3 920,616,158;r4 890,627,151;r5 845,648,145;r6 814,674,147;r7 739,698,140;r8 676,704,124;r9 652,711,121;r10 595,738,118;
    M0 640,759,125;M1 818,768,177;M2 829,699,161;M3 738,728,143;N0 652,758.5,124;N1 810,762,169;N2 820,709,153;N3 740,736,136`,
   'p0 p1 M0,p0 M0 r10,p1 p2 M1 M0,p2 p3 M1,p3 j1 M1,p3 p4 j1,p4 p5 j1,M1 j1 j2,M1 j2 j3 M2,M2 j3 j4 r6,j4 r5 r6,M0 M1 N1 N0,M1 M2 N2 N1,M2 M3 N3 N2,M3 M0 N0 N3,N0 N1 N2 N3,M0 M3 r9 r10,M3 r8 r9,M3 M2 r7 r8,M2 r6 r7,p5 c1 j1,p5 p6 p7 c1,j1 c1 c2 j2,j2 c2 c3 j3,j3 c3 r1 j4,j4 r1 r2 r4,r2 r3 r4,j4 r4 r5',
   [K('M1 M2 M3 M0',9),K('N0 N3 N2 N1',9),K('p4 j1 j2 j3 j4 r1',5)],{p0:2.5,p7:1.5,p6:1,r2:1.5,r3:1.5,r9:1,M1:9,M2:9,M0:9,N0:9,N1:9,N2:9,p4:2,p5:2,j1:3},{aba:6});
  /* a parte de cima sobe por trás da aba até a beirada da frente dela, com dois rasgos na perna, tudo na mesma peça */
  const z=campo([[872,806,170],[874,740,157],[888,665,148],[917,812,194],[915,870,196],[960,900,212],[1008,914,233],[1063,889,230],[1090,862,238],[1145,812,238],[1105,833,239],[1040,893,234],[1000,850,214],[1050,820,222],[1100,795,232],[1010,780,208],[1000,740,184],[950,740,180],[900,740,168],[980,690,168],[935,690,168],[950,625,146],[925,650,150],[1075,845,226]]);
  return m.junta(painel({borda:[[1008,914,1],[1063,889],[1090,862],[1145,812,1],[1095,794],[1050,782],[1018,752],[990,700],[972,645],[955,612,1],[915,632,1],[892,655],[880,700],[874,760],[870,806,1],[880,816,1],[905,850],[950,888]],P:(x,y)=>[x,y,z(x,y)],mm:1,h:3,dobra:1.2,aba:4,
    furos:[[[938,782,1],[968,790,1],[962,742,1],[938,736,1]],[[940,722,1],[960,728,1],[956,690,1],[939,684,1]]]}));
}

/* Parede preta entre o tanque e a aba: fecha o vão visto de cima e de frente */
export function paredeAba22(){
  const T=[[700,965,108],[790,965,150],[860,945,150],[930,895,160],[1000,862,140],[1000,830,130],[985,790,140],[960,720,100],[930,640,80]],A=[[705,962,116],[800,972,178],[862,980,172],[922,960,196],[1012,918,222],[1050,858,244],[1040,800,220],[1000,745,186],[965,650,142]];
  const e=(L,s)=>{const x=s*(L.length-1),i=Math.min(L.length-2,Math.floor(x));return L[i].map((v,c)=>mix(v,L[i+1][c],x-i))};
  const f=d=>grade((s,t)=>{const a=e(T,s),b=e(A,s);return a.map((v,c)=>mix(v,b[c],t)-(c===2?0:d))},28,5),m=f(0).junta(f(2));return m.junta(m.espelhada());
}

/* Tampa lateral: o vinco vivo corre do fim do banco até a ponta de baixo, e outro separa a face do braço da frente */
export const tampaLateral22=()=>peca(`t0 464,597,128;ts 549,622,133;t1 557,604,127;t2 629,636,128;t3 693,665,118;t4 726,671,113;t5 817,651.5,108;t6 853,652.5,120;t7 962,699,130;a1 548,634,148;a2 610,651,152;a3 660,678,150;a4 712,698,141;h1 722,687,145;h2 800,671,138;h3 856,661,130;
  b1 700,712,155;b2 750,762,160;b3 792,804,162;q1 722,719,130;q2 768,752,124;q3 797,802,141;n1 748,712,151;n2 788,757,158;f0 945,691,136;f1 870,715,144;f2 817,734,152;f3 803,758,156;f4 808,795,160;f5 817,819,160;
  e1 900,718,124;e2 850,734,132;e3 829,747,140;e4 825.5,790,148;e5 826.5,840,152;d0 486,630,138;d1 555,686,144;d2 620,735,148;d3 675,785,150;d4 700,804,151;d5 757,826,152;d6 816,846.5,153;m1 540,650,150;m2 600,695,158;m3 680,752,162;m4 742,794,164`,
 `t0 ts a1,t0 a1 m1 d0,a1 a2 m2 m1,a2 a3 m3 m2,a3 b1 m3,b1 b2 m4 m3,b2 b3 m4,d0 m1 d1,m1 m2 d2 d1,m2 m3 d3 d2,m3 m4 d4 d3,m4 d5 d4,m4 b3 d6 d5,ts t1 t2 a2 a1,t2 a3 a2,t2 t3 a4 a3,t3 t4 h1 a4,t4 t5 h2 h1,t5 t6 h3 h2,h3 t6 t7 f0,a3 a4 q1 b1,a4 h1 n1 q1,h1 h2 n1,h2 h3 f0 f1,h2 f1 f2 n1,n1 f2 f3 n2,q1 n1 n2 q2,b1 q1 q2 b2,b2 q2 q3 b3,q2 n2 q3,n2 f3 f4,n2 f4 q3,q3 f4 f5 b3,b3 f5 e5 d6,f0 t7 e1 f1,f1 e1 e2 f2,f2 e2 e3 f3,f3 e3 e4 f4,f4 e4 e5 f5`,
 [K('a1 a2 a3 a4 h1',5),K('a3 b1 b2 b3',5),K('h1 h2 h3',5),K('h1 n1 n2 f4',6),K('f0 f1 f2 f3 f4 f5 e5',4),K('q1 q2 q3',2.5),K('m3 m4 b3 f5',4)],{t0:2.5,ts:3,t1:3,t7:2.5,t6:1.5,t4:1,d0:1,d3:1,e5:1,d6:1.2,a4:3,h1:5,b3:3});

/* Braço pintado da rabeta, estreito, por baixo da alça até a emenda com a tampa lateral */
export const bracoRabeta22=()=>pecaMm(`a0 -190,958,112;a1 -134,936,121;a2 -50,898,126;a3 20,863,128;a4 64,842,128;m0 -190,944,116;m1 -134,922,125;m2 -50,884,131;m3 21,849,134;m4 77,821,135;b0 -190,930,111;b1 -134,908,121;b2 -50,870,128;b3 22,834,133;b4 92,799,137`,
 'a0 a1 m1 m0,a1 a2 m2 m1,a2 a3 m3 m2,a3 a4 m4 m3,m0 m1 b1 b0,m1 m2 b2 b1,m2 m3 b3 b2,m3 m4 b4 b3',[K('m0 m1 m2 m3 m4',1.6)],{a0:2,a4:2,b0:2,b4:2},{uv:undefined,nivel:3});

/* Miolo preto entre a alça, o banco e a tampa lateral: tapa o vão por onde se via o outro lado */
export function paredeBanco22(){
  const c=k=>curva([[-150,...k[0]],[-50,...k[1]],[70,...k[2]],[180,...k[3]],[270,...k[4]],[350,...k[5]],[450,...k[6]],[520,...k[7]]].map(q=>[q[0],q[1]]));
  const a=c([[962],[925],[888],[840],[803],[776],[764],[785]]),z=c([[92],[96],[98],[104],[102],[94],[84],[76]]);
  const d=c([[870],[805],[735],[682],[640],[615],[625],[700]]); // desce abaixo da tampa: é o forro preto que aparece entre ela e o silencioso
  const lado=(f,k)=>grade((s,t)=>{const x=mix(-150,520,s);return [x,mix(f(x),a(x),t),k*z(x)]},40,4);return lado(d,1).junta(lado(d,-1));
}

/* Para-lama, em mm: fileiras da frente (meio, canal, crista, lateral, borda) e saia de trás (meio, dobra, borda), ajustadas pelo contorno das fotos da peça solta */
const Fr=[[[1168.7,848,0],[1157.7,850.5,38],[1135.6,883,66.7],[1143.6,841.3,71.3],[1157.8,789.3,71.3]],
  [[1195,853.8,0],[1186.7,856,36],[1180.3,872.4,60.2],[1179.7,848.7,83.7],[1187.5,796.3,83.7]],
  [[1245.2,859.4,0],[1239.4,861.3,33],[1235.6,868.4,55.2],[1230.2,849.1,89.7],[1236.6,807.1,89.7]],
  [[1311.1,857.2,0],[1305.7,858.3,28],[1301.8,863.3,48],[1292.8,840.5,89.6],[1292.2,816.9,92.6]],
  [[1370.5,846.8,0],[1366,847.2,24],[1362,848.5,43],[1349.8,828.8,97.4],[1347.7,812.7,107.4]],
  [[1434.5,822,0],[1432,821.7,21],[1428,820.3,40],[1415,805.5,92.4],[1412.4,792.6,103.4]],
  [[1500.5,787,0],[1498.5,786.7,18],[1495,785,36],[1481.1,777.8,82.3],[1478,766.8,94.3]],
  [[1560,753.8,0],[1559,753.6,15],[1556.5,752.8,30],[1544,748.4,66],[1536.3,743.7,87]],
  [[1603,725.8,0],[1602.6,726,15],[1600,726.8,30],[1586,731,54]]];
const Tr=[[[1103.9,832.3,0],[1101.6,828.9,51.3],[1140,783,50]],
  [[1076.7,818.2,0],[1075.6,813.7,54.3],[1096,764,50]],
  [[1029.7,769.5,0],[1029.7,766.1,59.3],[1043.3,728.9,63.8]],
  [[999.9,721.2,0],[1001,717.8,34.4],[1022.5,694.4,54.3]],
  [[976.4,665.3,0],[977.5,663,34.4],[1000.9,654.4,53.3]],
  [[946,594.6,0],[948.2,593.5,31.4],[965.9,588.1,47.3]]];
export const paralama22=()=>paralamaInteiro(Fr,Tr);
