// Plásticos da Biz 125 de 2025 e 2026 (bico 64310-K1H, painéis 64361 e 64371, laterais 64410 e 64420), em gaiolas de poucos pontos.
// Tudo em mm: x para a frente a partir do eixo traseiro, y para cima, z para a direita. Medido cruzando as quatro fotos oficiais de fotobiz.mjs; o que gira com o guidão está na posição reta.
import {casco as liso} from './casco.mjs';
import {Malha,tubo,curva,mix,suave,placa,contorno} from './geo.mjs';
import {banco} from './base.mjs';
export const uvMm=([x,y])=>[x,1100-y];
const L=s=>s.split(',').map(f=>f.trim().split(' ')),K=(s,f)=>[s.split(' '),f];
const pts=s=>Object.fromEntries(s.trim().split(/\s*;\s*/).filter(Boolean).map(x=>{const [n,...q]=x.split(/[\s,]+/);return [n,q.map(Number)]}));
/* O alisamento encolhe a gaiola; aqui ela é aumentada antes, para a chapa pronta passar em cima dos pontos medidos */
function casco(o,voltas=3,forca=.75){
  const alvo=o.pontos,n=Object.keys(alvo);let P=alvo;
  for(let v=0;v<voltas;v++){const b=liso({...o,pontos:P,nivel:2}).base;P=Object.fromEntries(n.map((k,i)=>[k,alvo[k].map((x,c)=>c===2&&o.espelha&&!x?0:P[k][c]+(x-b[i][c])*forca)]))}
  return liso({...o,pontos:P});
}
export const peca=(v,faces,vincos=[],cantos={},o={})=>casco({pontos:pts(v),faces:L(faces),vincos,cantos,nivel:4,aba:4,fora:()=>[.1,.1,1],uv:uvMm,...o});
const FR={espelha:true,fora:()=>[1,.2,.25]};

/* ---------- Lateral pintada: da ponta da rabeta até a emenda com o painel da frente, com o ombro redondo embaixo do banco ---------- */
export const lateral=()=>peca(`t0 -235,790,63;t1 -131,765,128;t2 -51,751,142;t3 18,744,146;t4 98,727,149;t5 172,710,151;t6 240,691,152;t7 311,668,150;t8 394,635,142;t9 447,603,114;t10 506,573,97;t11 568,543,87;t12 634,519,86;
  s1 -60,738,152;s2 16,722,160;s3 98,695,169;s4 172,668,175;s5 240,651,178;s6 311,634,179;s7 394,609,178;s8 447,584,176;s9 506,557,171;s10 568,530,160;s11 634,490,140;
  m3 98,630,166;m4 172,590,175;m5 263,555,179;m7 394,545,177;m9 506,515,166;m10 590,487,146;
  l0 -145,727,109;l1 -64,673,122;l2 14,620,136;l3 97,570,151;l4 180,522,166;l5 263,474,173;u1 330,478,174;u2 400,484,170;u3 470,480,160;u4 550,467,140;u5 601,453,122;u6 656,432,116;u7 706,399,122;g1 659,490,100;g2 682,462,110;g3 701,431,118`,
 `t0 t1 l0,t1 t2 s1 l0,t2 t3 s2 s1,s1 s2 l2 l1,s1 l1 l0,t3 t4 s3 s2,t4 t5 s4 s3,t5 t6 s5 s4,t6 t7 s6 s5,t7 t8 s7 s6,t8 t9 s8 s7,t9 t10 s9 s8,t10 t11 s10 s9,t11 t12 s11 s10,
  s2 s3 m3 l2,m3 l3 l2,s3 s4 m4 m3,m3 m4 l4 l3,s4 s5 m5 m4,m4 m5 l5 l4,s5 s6 m5,s6 s7 m7 m5,m5 m7 u2 u1,m5 u1 l5,s7 s8 m7,s8 s9 m9 m7,m7 m9 u3 u2,s9 s10 m10 m9,m9 m10 u4 u3,s10 s11 m10,t12 g1 s11,s11 g1 g2 m10,m10 g2 g3 u5,m10 u5 u4,g3 u7 u6 u5`,
 [],{t0:3,l0:1.5,l5:3,u7:3,t12:3,t8:1},{aba:6});

/* ---------- Bico pintado: o capô entre os piscas, com as orelhas que sobem até a ponta de cima e os dois rasgos rebaixados ---------- */
const CIMA='a0 917,899,160;a1 957,883,124;a2 999,858,101;a3 1040,830,88;a4 1086,803,79;a5 1132,777,69;a6 1171,747,57;a7 1191,704,30';
export const bico=()=>peca(`c0 975,908,0;c1 1036,896,0;c2 1079,861,0;c3 1122,805,0;c4 1165,760,0;c5 1197,728,0;c6 1213,709,0;e0 872,905,172;e1 912,911,150;e2 938,912,112;e3 962,907,60;
  g1 1020,888,72;g2 1066,848,52;g3 1110,802,38;g4 1156,757,30;g5 1192,725,20;h1 1000,876,84;h2 1046,838,66;h3 1098,800,52;${CIMA}`,
 `e0 e1 a0,e1 e2 a1 a0,e2 e3 g1 h1,e2 h1 a1,c0 c1 g1 e3,c1 c2 g2 g1,c2 c3 g3 g2,c3 c4 g4 g3,c4 c5 g5 g4,c5 c6 a7 g5,g1 g2 h2 h1,g2 g3 h3 h2,a1 h1 h2 a2,a2 h2 a3,a3 h2 h3 a4,g3 g4 a5 h3,h3 a5 a4,g4 g5 a6 a5,g5 a7 a6`,
 [K('g1 g2 g3',2),K('e1 a1',0)],{e0:2,a7:2,c6:1},{...FR,aba:6});

/* ---------- Pisca comprido da frente ---------- */
const BAIXO='s0 919,899,164;s1 984,833,189;s2 1040,803,140;s3 1087,784,124;s4 1130,768,88;s5 1171,747,57';
const noFundo=(k,o)=>{for(const n in o)o[n]=[o[n][0]-k*.45,o[n][1]-k*.5,o[n][2]-k*.75];return o};
export function pisca(k=1.2,bojo=5){const o=noFundo(k,pts(CIMA+';'+BAIXO)),md=(a,b,h)=>[0,1,2].map(c=>(o[a][c]+o[b][c])/2+h*[.45,.5,.75][c]);delete o.s5;delete o.a7;
  const P={...o,d1:md('a1','s1',bojo),d2:md('a2','s1',bojo),d3:md('a3','s2',bojo),d4:md('a4','s3',bojo),d5:md('a5','s4',bojo*.6)};
  return liso({pontos:P,faces:L('a0 a1 d1 s0,s0 d1 s1,a1 a2 d2 d1,d1 d2 s1,a2 a3 d3 d2,d2 d3 s2 s1,a3 a4 d4 d3,d3 d4 s3 s2,a4 a5 d5 d4,d4 d5 s4 s3,a5 a6 d5,d5 a6 s4'),cantos:{a6:3,a0:2.5,s0:2.5,s1:2.5,s3:1.5},nivel:4,aba:5,fora:()=>[.45,.5,.75],uv:uvMm})}

/* ---------- Painel da frente pintado: asa em volta do pisca, arco da roda, dobra em pé e a parte que desce até embaixo ---------- */
export const painel=()=>peca(`i0 865,902,176;i1 905,843,192;i2 935,808,199;i3 955,783,199;i4 955,761,195;i5 942,734,184;i6 916,691,166;i7 884,654,142;i8 848,617,118;i9 808,573,92;i10 770,532,74;i11 723,512,76;i12 636,519,88;
  ${BAIXO};m1 1050,722,177;m2 980,770,205;m3 974,723,208;p1 910,679,207;p2 887,635,212;p3 861,584,206;p4 847,534,196;p5 841,486,188;p6 839,384,174;p7 838,282,162;p8 855,227,152;
  n1 1010,660,201;n2 960,590,203;n3 920,520,195;n4 900,450,184;n5 885,380,171;n6 873,300,158;n7 872,240,150;
  b0 1191,704,30;b1 1201,697,55;b2 1172,682,110;b3 1145,666,140;b4 1115,645,158;b5 1082,621,168;b6 1028,561,175;b7 999,513,172;b8 969,459,164;b9 944,411,153;b10 919,350,140;b11 902,288,131;b12 894,234,133;b13 895,193,145;
  g1 659,490,100;g2 682,462,110;g3 701,431,118;f1 706,397,122;f2 744,335,130;f3 795,254,140;f4 836,216,147;k1 760,470,132;k2 772,400,146;k3 795,320,152`,
 `i0 i1 s1 s0,i1 i2 m2 s1,i2 i3 m2,s1 m2 m1 s2,s2 m1 b3 s3,s3 b3 b2 s4,s4 b2 b1 s5,s5 b1 b0,m2 i3 i4 m3,i4 i5 p1 m3,m2 m3 m1,m1 m3 n1 b4,m1 b4 b3,m3 p1 p2 n1,n1 p2 p3 n2,n1 n2 b5 b4,n2 b6 b5,n2 p3 p4 n3,n2 n3 b7 b6,n3 p4 p5 n4,n3 n4 b8 b7,n4 p5 p6 n5,n4 n5 b9 b8,n5 b10 b9,n5 p6 p7 n6,n5 n6 b11 b10,n6 p7 p8 n7,n6 n7 b12 b11,n7 p8 b13 b12,
  i5 i6 p2 p1,i6 i7 p3 p2,i7 i8 p4 p3,i8 i9 p5 p4,i9 i10 k1 p5,i10 i11 g1 k1,i11 i12 g1,g1 g2 k1,g2 g3 k2 k1,g3 f1 k2,k1 k2 p6 p5,k2 k3 p7 p6,k2 f1 f2 k3,k3 f2 f3,k3 f3 f4 p7,p7 f4 p8,p8 f4 b13`,
 [K('p1 p2 p3 p4 p5 p6 p7',.8)],{i0:2.5,s0:2.5,s1:2.5,s3:1.5,s5:3,b0:3,b13:3,i12:3,f1:2},{aba:7,fora:()=>[.4,.1,1]});

/* ---------- Para-lama da frente pintado (gira com o guidão) ---------- */
export const paralamaD=()=>peca(`c0 1078,657,0;c1 1149,672,0;c2 1187,676,0;c3 1261,666,0;c4 1331,631,0;c5 1394,597,0;c6 1434,565,0;r0 1056,627,85;r1 1135,652,80;r2 1190,655,74;r3 1262,642,66;r4 1332,608,52;r5 1394,580,32;
  b0 1066,565,104;b1 1104,542,116;w 1085,600,108;d1 1150,578,108;d2 1195,591,94;d3 1265,592,80;d4 1335,579,62;d5 1400,569,34`,
 'c0 c1 r1 r0,c1 c2 r2 r1,c2 c3 r3 r2,c3 c4 r4 r3,c4 c5 r5 r4,c5 c6 r5,r0 b0 w,b0 b1 w,r0 w r1,r1 w b1 d1,r1 d1 d2 r2,r2 d2 d3 r3,r3 d3 d4 r4,r4 d4 d5 r5,r5 d5 c6',
 [K('r0 r1 r2 r3 r4 r5',1.4)],{c6:2,b1:2,b0:1.5,r0:1.5},{...FR,aba:4,fora:()=>[.3,1,.3]});

/* ---------- Capa do farol pintada (gira com o guidão) ---------- */
const FAROL='l0 993,1037,0;l1 966,1040,48;tip 927,1047,92;n1 985,1002,76;n2 990,984,80;n3 986,972,81;x1 995,943,71;x2 1000,931,60;y1 1013,929,32;y0 1021,928,0';
export const capaFarol=()=>peca(`a0 869,1100,0;a1 866,1096,60;a2 858,1081,115;a3 846,1063,165;a4 829,1057,212;b0 896,1106,0;b1 893,1101,60;b2 888,1080,112;b3 875,1052,170;u0 834,1037,214;u1 875,1037,211;u2 907,1017,204;u3 920,988,198;u4 911,960,198;u5 896,948,200;u6 852,945,206;
  c0 934,1091,0;c1 930,1085,57;d0 965,1067,0;d1 957,1062,50;h1 915,1030,165;h2 950,990,150;k1 935,950,162;k2 970,944,112;g0 850,932,170;g1 870,906,105;g2 915,908,72;g3 968,918,45;${FAROL.split(';').filter(x=>!/^y/.test(x)).join(';')}`,
 `a0 a1 b1 b0,a1 a2 b2 b1,a2 a3 b3 b2,a3 a4 u0 u1,a3 u1 b3,b0 b1 c1 c0,c0 c1 d1 d0,d0 d1 l1 l0,b1 b2 tip c1,c1 tip l1 d1,b2 b3 h1 tip,b3 u1 u2 h1,tip h1 h2 n1,h1 u2 u3 h2,n1 h2 n3 n2,h2 u3 u4 k1,n3 h2 k2 x1,h2 k1 k2,k2 x2 x1,u4 u5 k1,u5 u6 g0 g1,k1 u5 g1,k1 g1 g2 k2,k2 g2 g3 x2`,
 [K('u5 k1 k2 x2',1.6),K('b1 tip',.4)],{tip:2.5,n1:1.5,n3:1.5,x2:2,l0:1,a4:3,u0:2,u6:2,g3:2},{...FR,aba:6});
export const lenteFarol=(k=0)=>peca(FAROL+';p0 1013,1013,0;p1 1000,1010,45;q0 1028,972,0;q1 1015,972,50;r0 1029,945,0;r1 1015,942,48',
 'l0 l1 p1 p0,l1 tip n1 p1,p0 p1 q1 q0,p1 n1 n2 q1,q1 n2 n3,q1 n3 x1 r1,q0 q1 r1 r0,r0 r1 y1 y0,r1 x1 x2 y1',[],{tip:2.5,n1:1.5,n3:1.5,x2:2,l0:1},{...FR,aba:7}).move(p=>[p[0]-1-k,p[1],p[2]]);

/* ---------- Capa de trás do guidão, com o painel e a coluna que desce até o escudo ---------- */
const VISOR='p0 852,1086,0;p1 850,1085,66;p2 836,1070,92;p3 815,1052,92;p4 806,1042,72;p5 804,1041,0';
export const capaTras=()=>peca(`S0 866,1097,0;S1 863,1093,60;S2 855,1078,115;S3 843,1060,165;S4 827,1054,210;${VISOR};q0 782,1000,0;q1 783,1002,60;q2 792,1018,108;q3 795,985,112;e1 808,1030,212;e2 800,990,205;e3 836,945,204;g0 850,930,150;g1 872,906,96;
  r0 776,972,0;r1 780,968,66;r2 812,960,88;v0 835,830,0;v1 838,830,62;v2 882,836,80`,
 'S0 S1 p1 p0,S1 S2 p2 p1,S2 S3 p3 p2,S3 q2 p3,S3 S4 e1 q2,p3 q2 q1 p4,p4 q1 q0 p5,q2 e1 e2 q3,q1 q2 q3 r1,q0 q1 r1 r0,e2 e3 g0 q3,q3 g0 r2,r1 q3 r2,r0 r1 v1 v0,r1 r2 v2 v1,r2 g0 g1 v2',
 [K('r1 v1',1.5),K('q1 r1',.8)],{S4:2,p1:1.5,p2:1.5,p3:1.5,p4:1.5,e1:1,e2:1,v1:2,v2:2,e3:2},{espelha:true,aba:6,fora:()=>[-1,.3,.2]});
export const vidroPainel=(k=-3)=>{const m=peca(VISOR+';z0 829,1064,0;z1 828,1063,66','p0 p1 z1 z0,p1 p2 z1,p2 p3 z1,p3 p4 z1,p4 p5 z0 z1',[],{p1:1.5,p2:1.5,p3:1.5,p4:1.5},{espelha:true,aba:3,fora:()=>[-.7,.8,0]}).move(p=>[p[0]-k*.68,p[1]+k*.73,p[2]]);
  m.uv=m.v.map(p=>[.5+p[2]/186,(p[1]-1041)/46]);return m};
