// Plásticos da Biz 125 de 2011 a 2017, em gaiolas de poucos pontos. Tudo em mm: x para a frente a partir do eixo traseiro, y para cima, z para a direita.
// Medido cruzando as três fotos oficiais de estúdio (lado, 3/4 da frente e 3/4 de trás). O que gira com o guidão está na posição reta.
import {casco} from './casco.mjs';
import {Malha,tubo,allen,caixa,curva,grade,placa,torno,mix,suave} from './geo.mjs';
import {banco,calha,tronco} from './base.mjs';
/* Adesivos em mm: u = x, v = 1100 - y */
export const uvMm=([x,y])=>[x,1100-y];
export const D=(u,v,z=0)=>[u,-v,z],alt=l=>curva(l.map(([x,y])=>[x,-y]));
const L=s=>s.split(',').map(f=>f.trim().split(' ')),K=(s,f)=>[s.split(' '),f];
const pts=s=>Object.fromEntries(s.trim().split(/\s*;\s*/).filter(Boolean).map(x=>{const [n,...q]=x.split(/[\s,]+/);return [n,q.map(Number)]}));
export const peca=(v,faces,vincos=[],cantos={},o={})=>casco({pontos:pts(v),faces:L(faces),vincos,cantos,nivel:4,aba:4,fora:()=>[.1,.1,1],uv:uvMm,...o});
const FR={espelha:true,fora:()=>[1,.2,.25]};

/* ---------- Lateral pintada: ombro redondo embaixo do banco, linha viva que desce até a ponta da frente ---------- */
export const lateral=()=>peca(`t0 -221,738,66;t1 -120,732,102;t2 -22,727,134;t3 100,717,137;t4 210,686,148;t5 330,646,157;t6 429,615,157;
  s1 -115,712,120;s2 -8,698,157;s3 105,675,178;s4 222,640,197;s5 345,600,207;s6 440,532,181;s7 510,445,146;
  m1 -118,680,116;m2 -15,650,158;m3 100,610,178;m4 215,565,192;m5 330,508,190;m6 425,450,173;
  b0 -181,683,68;b1 -120,645,98;b2 -26,602,121;b3 93,549,141;b4 195,501,152;b5 299,423,144;b6 386,409,160;b7 480,389,141;b8 574,369,114;
  f1 465,588,150;f2 495,554,141;f3 524,505,130;f4 550,452,121`,
 't0 t1 s1,t0 s1 m1 b0,m1 b1 b0,t1 t2 s2 s1,t2 t3 s3 s2,t3 t4 s4 s3,t4 t5 s5 s4,t5 t6 s6 s5,s1 s2 m2 m1,s2 s3 m3 m2,s3 s4 m4 m3,s4 s5 m5 m4,s5 s6 m6 m5,m1 m2 b2 b1,m2 m3 b3 b2,m3 m4 b4 b3,m4 m5 b5 b4,m5 m6 b6 b5,m6 s7 b7 b6,s6 s7 m6,t6 f1 s6,f1 f2 s6,f2 f3 s7 s6,f3 f4 s7,s7 f4 b8 b7',
 [K('s4 s5 s6 s7 b8',1.2)],{t0:3,b0:2.5,b5:2.5,b8:3,t6:2},{aba:6});

/* ---------- Escudo frontal pintado: capô com o V rebaixado, asas em volta dos piscas, quina do arco e a perna que desce até embaixo ---------- */
const JANELA='w0 922,862,150;w1 969,863,132;w2 1020,840,124;w3 1071,809,114;w4 1122,771,108;w5 1169,718,98;u0 938,823,198;u1 993,802,168;u2 1044,779,148;u3 1096,756,126;u4 1136,732,110';
export const BORDA='i0 938,823,198;i1 966,789,200;i2 990,752,204;i3 1001,722,208;i4 991,691,210;i5 954,640,212;i6 899,571,214;i7 818,479,216;i8 771,447,214;i9 796,345,204;i10 829,265,190;i11 870,208,165;i12 914,158,128';
export const escudo=()=>peca(`c0 958,874,0;c05 1035,848,0;v3 1109,806,0;c2 1183,731,0;c3 1213,686,0;c4 1217,664,0;e0 954,878,70;v0 1014,862,114;v1 1046,846,82;v2 1079,826,46;x2 1175,730,58;x3 1206,686,52;b1 1213,665,40;
  ${JANELA};${BORDA.replace('i0 938,823,198;','')};m1 1050,722,176;
  a1 1167,689,106;a2 1119,685,158;a3 1074,666,184;a4 1028,628,203;a5 964,552,216;a6 905,474,220;a7 870,380,214;a8 880,290,190;a9 896,215,155;
  b2 1155,661,112;b3 1094,625,147;b4 1050,581,160;b5 1008,523,165;b6 980,473,162;b7 954,418,152;b8 929,337,142;b9 917,244,136`,
 `c0 e0 v1 c05,c05 v1 v2 v3,e0 w0 w1 v0,e0 v0 v1,v0 w1 w2,v0 w2 w3 v1,v1 w3 w4 v2,v2 w4 w5 x2,v2 x2 c2 v3,c2 x2 x3 c3,c3 x3 b1 c4,x2 w5 a1 x3,x3 a1 b2 b1,
  u0 u1 i1,i1 u1 u2 i2,i2 u2 m1 i3,u2 u3 a2 m1,u3 u4 a2,u4 w5 a1 a2,m1 a2 a3 i3,i3 a3 i4,i4 a3 a4 i5,i5 a4 a5 i6,i6 a5 a6 i7,i7 a6 a7 i8,i8 a7 a8 i9,i9 a8 a9 i10,i10 a9 i11,i11 a9 i12,
  a1 a2 b3 b2,a2 a3 b3,a3 a4 b4 b3,a4 a5 b5 b4,a5 a6 b6 b5,a6 a7 b7 b6,a7 a8 b8 b7,a8 a9 b9 b8,a9 i12 b9`,
 [K('v0 v1 v2 v3',1.6),K('x3 a1 a2 a3 a4 a5 a6',1.5),K('a6 a7 a8',.6),K('x2 x3',.4),K('c3 x3',.6)],{w5:3,u0:2.5,w0:2.5,i12:3,i8:1.5,e0:1},{...FR,aba:7});

/* Lente do pisca e o fundo dela */
const noFundo=(k,q)=>{const f=pts(JANELA),o={};for(const n in f)o[n]=[f[n][0]-k*.45,f[n][1]-k*.5,f[n][2]-k*.75];return o};
export function pisca(k=1.2,bojo=5){const o=noFundo(k),md=(a,b,h)=>[0,1,2].map(c=>(o[a][c]+o[b][c])/2+h*[.45,.5,.75][c]);
  const P={...o,d0:md('w0','u0',2),d1:md('w1','u1',bojo),d2:md('w2','u2',bojo),d3:md('w3','u3',bojo),d4:md('w4','u4',bojo*.7)};
  return casco({pontos:P,faces:L('w0 w1 d1 d0,w1 w2 d2 d1,w2 w3 d3 d2,w3 w4 d4 d3,w4 w5 d4,u0 u1 d1 d0,u1 u2 d2 d1,u2 u3 d3 d2,u3 u4 d4 d3,u4 w5 d4'),cantos:{w5:3,u0:2.5,w0:2.5},nivel:4,aba:5,fora:()=>[.45,.5,.75],uv:uvMm})}

/* ---------- Protetor de pernas preto: meio saliente e lados fundos que vão até a borda pintada ---------- */
export const protetor=()=>peca(`c0 868,806,0;c1 884,745,0;c2 897,685,0;c3 868,624,0;c4 807,550,0;c5 756,511,0;c6 722,500,0;
  d0 872,806,62;d1 886,745,68;d2 899,684,74;d3 868,620,80;d4 806,545,82;d5 752,500,80;d6 720,482,64;
  e0 905,850,112;e1 930,750,120;e2 938,682,128;e3 903,612,136;e4 834,532,140;e5 758,470,136;e6 701,426,111;
  ${BORDA};f0 738,425,168;f1 752,335,164;f2 782,252,156;f3 828,206,146;g1 710,328,124;g2 740,247,121;g3 792,205,128;g4 880,166,126`,
 `c0 d0 d1 c1,c1 d1 d2 c2,c2 d2 d3 c3,c3 d3 d4 c4,c4 d4 d5 c5,c5 d5 d6 c6,d0 e0 e1 d1,d1 e1 e2 d2,d2 e2 e3 d3,d3 e3 e4 d4,d4 e4 e5 d5,d5 e5 e6 d6,
  e0 i0 i1 i2 e1,e1 i2 i3 i4 e2,e2 i4 i5 e3,e3 i5 i6 e4,e4 i6 i7 e5,e5 i7 i8 f0,e5 f0 e6,e6 f0 f1 g1,f0 i8 i9 f1,g1 f1 f2 g2,f1 i9 i10 f2,g2 f2 f3 g3,f2 i10 i11 f3,g3 f3 g4,f3 i11 i12 g4`,
 [K('d1 d2 d3 d4 d5',.9),K('e5 f0',.6)],{i8:1.5,i12:3,i0:2.5,g1:1,e6:2},{espelha:true,aba:5,fora:()=>[-1,.4,.3]});

/* ---------- Carenagem interna: por cima do quadro, do banco até o protetor, com as duas pernas ---------- */
export const interna=()=>peca(`A0 618,626,0;A1 616,624,50;A2 575,610,108;A3 518,590,146;B0 598,572,0;B1 596,569,56;B2 562,548,112;B3 500,540,137;C0 604,524,0;C1 602,516,60;C2 590,484,102;C3 545,455,120;
  D0 660,507,0;D1 659,497,62;D2 655,460,98;D3 648,402,115;E0 726,500,0;E1 724,486,62;E2 720,462,88;E3 703,426,109;F1 574,362,112;F2 655,341,116;F3 708,328,121`,
 'A0 A1 B1 B0,A1 A2 B2 B1,A2 A3 B3 B2,B0 B1 C1 C0,B1 B2 C2 C1,B2 B3 C3 C2,C0 C1 D1 D0,C1 C2 D2 D1,C2 C3 D3 D2,D0 D1 E1 E0,D1 D2 E2 E1,D2 D3 E3 E2,C3 F1 F2 D3,D3 F2 F3 E3',
 [K('A1 B1 C1 D1 E1',.8),K('B0 C0',0)],{A3:2,F1:2.5,F3:2.5},{espelha:true,aba:5,fora:()=>[0,1,.4]});

/* ---------- Capa do farol pintada (gira com o guidão) ---------- */
const LF='l1 932,1039,104;l2 959,1000,84;l3 983,968,72;l4 996,948,76;l5 996,928,72;l6 1012,918,38;l7 1024,914,0;t3 1007,1020,0;s3 996,1026,45';
export const capaFarol=()=>peca(`t0 878,1085,0;t1 937,1068,0;t2 976,1046,0;s0 874,1084,48;s1 933,1064,50;s2 968,1043,46;${LF};q0 860,1066,116;q1 902,1056,108;r0 846,1046,186;r1 838,1031,232;
  o1 888,1003,228;o2 921,985,208;o3 922,966,198;o4 905,958,182;o5 853,952,166;k1 918,1012,176;k2 950,984,150;k3 990,950,100;
  g0 902,930,142;g1 958,922,110;g2 860,925,140;c5 978,900,56;c6 1006,906,28;c0 1010,906,0;c1 967,895,0;c2 928,876,0;n1 926,872,72;n2 895,862,92`,
 `t0 s0 s1 t1,t1 s1 s2 t2,t2 s2 s3 t3,s0 q0 q1 s1,s1 q1 l1 s2,s2 l1 s3,q0 r0 k1 q1,q1 k1 l1,l1 k1 k2 l2,r0 r1 o1 k1,o1 o2 k2 k1,l2 k2 k3 l3,l3 k3 l4,k2 o2 o3,k2 o3 g1 k3,o3 o4 g0 g1,o4 o5 g2 g0,k3 g1 c5 l5,l4 k3 l5,l5 c5 c6 l6,l6 c6 c0 l7,c6 c5 c1 c0,g1 g0 n1 c5,c5 n1 c2 c1,g0 g2 n2 n1`,
 [K('q1 l1',.8),K('k1 k2 k3 l5',.8),K('c5 c6 c0',.5)],{l1:2.5,l4:1.5,l5:1.5,r1:2.5,o1:1,n2:1.5,k3:.6},{...FR,aba:6});
/* Lente e refletor do farol */
export const lenteFarol=(k=0)=>peca(LF+';h0 1024,968,0;h1 1010,972,44;h2 996,948,70',
 't3 s3 h1 h0,s3 l1 l2 h1,l2 l3 h1,l3 l4 l5 h1,l5 l6 h1,h0 h1 l6 l7'.replace('l3 l4 l5 h1','l3 l4 h1,l4 l5 h1'),[],{l1:2.5,l5:1.5,l4:1.2},{...FR,aba:7}).move(p=>[p[0]-1.2-k,p[1],p[2]]);

/* ---------- Capa de trás do guidão, com o painel ---------- */
export const capaTras=()=>peca(`S0 876,1084,0;S1 872,1083,48;S2 858,1065,116;S3 844,1045,186;S4 836,1030,230;p0 866,1072,0;p1 860,1068,72;p2 838,1050,108;p3 806,1028,66;p4 794,1020,26;p5 793,1019,0;
  g2 815,1020,150;g3 792,1008,104;g4 776,1006,46;g5 773,1006,0;E1 800,1012,230;E2 797,975,224;E3 842,952,205;h2 790,965,150;h3 774,962,98;h4 765,962,46;h5 763,962,0;
  m1 850,900,122;m2 800,900,92;m4 790,902,46;m5 789,902,0;b2 890,852,88;b3 846,828,62;b4 843,821,28;b5 843,820,0`,
 'S0 S1 p1 p0,S1 S2 p2 p1,S2 S3 g2 p2,S3 S4 E1 g2,p2 g2 g3,p2 g3 p3,p3 g3 g4 p4,p4 g4 g5 p5,g2 E1 E2 h2,g2 h2 h3 g3,g3 h3 h4 g4,g4 h4 h5 g5,E2 E3 m1 h2,h3 h2 m1 m2,h3 m2 m4 h4,h4 m4 m5 h5,m1 b2 b3 m2,m2 b3 b4 m4,m4 b4 b5 m5',
 [K('g2 g3 g4 g5',.7)],{S4:2,p1:1,p2:1.5,p3:1},{espelha:true,aba:7,fora:()=>[-1,.3,.2]});
export const vidroPainel=(k=5)=>{const m=peca('p0 866,1072,0;p1 860,1068,72;p2 838,1050,108;p3 806,1028,66;p4 794,1020,26;p5 793,1019,0;q0 832,1048,0;q1 830,1046,60','p0 p1 q1 q0,p1 p2 q1,p2 p3 q1,p3 p4 q1,p4 p5 q0 q1',[],{p1:1,p2:1.5,p3:1},{espelha:true,aba:3,fora:()=>[-.5,1,0]}).move(p=>[p[0]+k*.5,p[1]-k*.86,p[2]]);
  m.uv=m.v.map(p=>[.5+p[2]/216,(p[0]-793)/73]);return m};

/* ---------- Para-lama dianteiro pintado (gira) ---------- */
export const paralamaD=()=>peca(`A0 1108,632,0;A1 1171,653,0;A2 1229,647,0;A3 1313,621,0;A4 1391,580,0;A5 1446,533,0;S0 1104,620,72;S1 1168,640,72;S2 1228,632,66;S3 1312,605,57;S4 1390,565,42;S5 1438,532,16;
  E0 1084,590,117;M1 1146,585,112;K0 1103,548,114;K1 1127,492,131;K2 1160,523,112;L2 1187,549,93;L3 1259,560,74;L4 1353,554,46`,
 'A0 S0 S1 A1,A1 S1 S2 A2,A2 S2 S3 A3,A3 S3 S4 A4,A4 S4 S5 A5,S0 E0 M1 S1,S1 M1 L2 S2,S2 L2 L3 S3,S3 L3 L4 S4,S4 L4 S5,E0 K0 K2 M1,K0 K1 K2,M1 K2 L2',
 [K('S1 S2 S3 S4',.5)],{A5:1.5,K1:2,E0:1.5},{...FR,aba:4,fora:()=>[.3,1,.3]});
/* Para-lama de dentro, preto, atrás da roda */
export const paralamaDentro=()=>calha((u,v,z)=>[1261-Math.cos(u)*v,274+Math.sin(u)*v,z],[-.42,1.05],()=>316,()=>92,()=>-34,40);

/* ---------- Banco ---------- */
export const bancoBiz=()=>banco({de:-136,ate:636,topo:alt([[-136,806],[-117,823],[-35,812],[84,801],[173,792],[232,774],[307,762],[403,756],[470,761],[515,754],[575,712],[615,676],[636,645]]),baixo:alt([[-136,798],[-33,774],[47,732],[128,711],[239,680],[385,626],[473,597],[524,592],[600,618],[636,630]]),larg:curva([[-136,58],[-110,84],[-33,118],[60,122],[150,130],[260,150],[380,156],[470,150],[540,128],[600,84],[636,50]]),P:D,k:.5,frente:.05});

/* ---------- Lanterna que abraça a rabeta, alça preta ---------- */
const LT='a0 -276,779,0;a1 -267,781,36;a2 -177,766,68;a3 -92,751,106;a4 -8,731,133;b1 -240,766,54;b2 -224,738,67;b3 -190,684,30;b4 -188,680,0;c0 -254,756,0;c1 -246,752,38';
export const lanterna=(k=0)=>peca(LT,'a0 a1 c1 c0,a1 b1 b2 c1,c0 c1 b3 b4,c1 b2 b3',[K('a1 b1 b2',.6)],{a1:1.5,b2:2.5,b3:1.5},{espelha:true,aba:6,fora:()=>[-1,.1,.2]}).move(p=>[p[0]+k,p[1],p[2]*(1-k*.004)]);
export const lanternaLado=()=>peca('a1 -267,781,36;a2 -177,767,68;a3 -92,752,107;a4 -8,730,134;b1 -240,766,54;b2 -223,739,67;e1 -172,736,86;e2 -98,733,111','a1 a2 e1 b1,b1 e1 b2,a2 a3 e2 e1,a3 a4 e2',[],{a1:2,a4:3,b2:2.5},{aba:5,fora:()=>[-.2,.3,1]});
export const tampaRabeta=()=>peca('r0 -278,781,0;r1 -268,783,34;r2 -177,772,64;r3 -92,756,102;r4 -8,735,128;s0 -140,790,0;s1 -136,786,50;s2 -60,770,96;s3 0,750,112','r0 r1 s1 s0,r1 r2 s1,r2 r3 s2 s1,r3 r4 s3 s2',[],{r1:1.5,r4:2},{espelha:true,aba:5,fora:()=>[0,1,.1]});
export function alca(){const m=new Malha(),l=[[-60,748,92],[-20,745,120],[16,722,156],[31,704,158],[20,696,158],[-6,712,163],[-50,757,163],[-109,778,118],[-150,790,60],[-160,793,0]];
  for(const s of [1,-1])m.junta(tubo(l.map(p=>[p[0],p[1],p[2]*s]),q=>mix(8,10,suave(.3,.6,q)),{lados:16,passo:6}));return m}

/* ---------- Para-lama traseiro com o suporte da placa ---------- */
export function paralamaT(){
  return peca(`a0 -165,665,0;a1 -165,665,60;b0 -205,615,0;b1 -202,615,88;c0 -262,520,0;c1 -258,520,84;d0 -316,440,0;d1 -312,440,74;e0 -340,341,0;e1 -338,341,58;f1 -322,345,60;g1 -254,470,86;h1 -168,560,92;i1 -146,639,90;j1 -90,640,96;k1 -51,560,94;l0 -60,640,0`,
   'a0 a1 b1 b0,b0 b1 c1 c0,c0 c1 d1 d0,d0 d1 e1 e0,e1 d1 f1,d1 c1 g1 f1,c1 b1 h1 g1,b1 a1 i1 h1,i1 j1 k1 h1',
   [K('a1 b1 c1 d1 e1',1.2)],{e1:1.5,k1:1.5},{espelha:true,aba:4,fora:()=>[-1,.2,.2]})}
export const placaMoto=()=>tronco([-214,622,0],[-316,482,0],98,98,1.2,1.2);

/* ---------- Capa preta do quadro, atrás do motor, embaixo da lateral ---------- */
export const capaQuadro=()=>peca(`b2 -26,606,117;b3 93,553,136;b4 195,505,147;b5 299,427,139;b6 386,413,150;b7 470,394,132;c3 110,520,118;c4 215,455,128;c5 334,370,146;c6 374,287,136;c7 422,245,126;d7 470,300,122`,
 'b2 b3 c3,b3 b4 c4 c3,b4 b5 c5 c4,b5 b6 c6 c5,b6 b7 d7 c6,c6 d7 c7',[],{c7:2,b2:2},{aba:4});
