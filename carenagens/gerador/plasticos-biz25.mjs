// Plásticos da Biz 125 de 2025 e 2026 (bico 64310-K1H, painéis 64361 e 64371, laterais 64410 e 64420), em gaiolas de poucos pontos.
// Tudo em mm: x para a frente a partir do eixo traseiro, y para cima, z para a direita. Medido cruzando as quatro fotos oficiais de fotobiz.mjs; o que gira com o guidão está na posição reta.
import {paralamaLiso,paralamaTraseiro} from './paralamas-biz.mjs';
import {casco as liso} from './casco.mjs';
import {Malha,sub,cruz,uni,chapa,tubo,torno,cil,caixa,curva,grade,mix,suave,placa,contorno,parafuso} from './geo.mjs';
import {banco,calha,tronco} from './base.mjs';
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
  s1 -60,738,152;s2 16,722,160;s3 98,683,170;s4 172,656,176;s5 240,632,181;s6 311,607,184;s7 394,580,184;s8 447,562,181;s9 506,542,173;s10 568,521,162;s11 634,490,140;
  m3 98,630,166;m4 190,632,175;m5 285,580,177;m7 394,540,173;m9 506,510,162;m10 590,487,146;
  l0 -187,743,75;l0b -118,703,104;l1 -64,673,122;l2 14,620,136;l3 97,570,151;l4 180,522,166;l5 263,474,173;u1 330,478,171;u2 400,484,164;u3 470,480,157;u4 550,467,140;u5 601,453,122;u6 656,432,116;u7 706,399,122;g1 659,490,100;g2 682,462,110;g3 701,431,118`,
 `t0 t1 l0,t1 t2 s1,t1 s1 l0b l0,t2 t3 s2 s1,s1 s2 l2 l1,s1 l1 l0b,t3 t4 s3 s2,t4 t5 s4 s3,t5 t6 s5 s4,t6 t7 s6 s5,t7 t8 s7 s6,t8 t9 s8 s7,t9 t10 s9 s8,t10 t11 s10 s9,t11 t12 s11 s10,
  s2 s3 m3 l2,m3 l3 l2,s3 s4 m4,s3 m4 m3,m3 m4 l4 l3,s4 s5 m5 m4,m4 m5 l5 l4,s5 s6 m5,s6 s7 m7 m5,m5 m7 u2,m5 u2 u1,m5 u1 l5,s7 s8 m7,s8 s9 m9 m7,m7 m9 u3 u2,s9 s10 m10 m9,m9 m10 u4 u3,s10 s11 m10,t12 g1 s11,s11 g1 g2 m10,m10 g2 g3 u5,m10 u5 u4,g3 u7 u6 u5`,
 [K('s2 s3 s4 s5 s6 s7 s8 s9',1.6),K('s3 m4 m5 u2',1.8)],{t0:3,l0:1.5,l5:3,u7:3,t12:3,t8:1},{aba:6});

/* ---------- Bico pintado: o capô entre os piscas, com as orelhas que sobem até a ponta de cima e os dois rasgos rebaixados ---------- */
const CIMA='a0 917,899,160;a1 957,883,124;a2 999,858,101;a3 1040,830,88;a4 1086,803,79;a5 1132,777,69;a6 1171,747,57;a7 1200,711,40';
export const bico=()=>peca(`c0 959,914,0;c1 990,915,0;c2 1019,912,0;c3 1067,872,0;c3b 1092,851,0;c4 1128,819,0;c5 1173,775,0;c6 1203,735,0;c7 1215,714,0;e0 872,905,172;e1 912,911,150;e1b 942,916,110;e2 954,911,75;e3 956,912,40;
  F 988,912,50;G 1010,906,60;S0 994,900,99;p1 1075,863,35;g1 1069,856,41;h1 1062,857,54;p2 1089,853,23;g2 1084,847,29;h2 1080,848,41;E 1135,811,20;H 1167,776,36;I 1196,737,32;${CIMA}`,
 `c0 c1 F e3,e3 F e2,c1 c2 G F,e2 F G S0,e0 e1 a0,e1 e1b a1 a0,e1b e2 S0 a1,a1 S0 h1 a2,c2 c3 p1 G,G p1 S0,S0 p1 g1,S0 g1 h1,p1 p2 g2 g1,g1 g2 h2 h1,c3 c3b p2 p1,c3b c4 E p2,p2 E g2,g2 E h2,a2 h1 a3,h1 h2 a4 a3,h2 E a5 a4,c4 c5 H E,E H a5,c5 c6 I H,H I a6 a5,c6 c7 a7 I,I a7 a6`,
 [K('S0 p1 p2 E',2.4),K('S0 g1 g2 E',2),K('S0 h1 h2 E',1),K('e2 F c1',.6)],{e0:2,a7:2,S0:1,E:1},{...FR,aba:6});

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
  b0 1200,710,41;b1 1190,700,56;b2 1172,682,110;b3 1145,666,140;b4 1115,645,158;b5 1082,621,168;b6 1028,561,175;b7 999,513,172;b8 969,459,164;b9 944,411,153;b10 919,350,140;b11 902,288,131;b12 894,234,133;b13 895,193,145;
  g1 659,490,100;g2 682,462,110;g3 701,431,118;f1 706,397,122;f2 744,335,130;f3 795,254,140;f4 836,216,147;k1 760,470,132;k2 772,400,146;k3 795,320,152`,
 `i0 i1 s1 s0,i1 i2 m2 s1,i2 i3 m2,s1 m2 m1 s2,s2 m1 b3 s3,s3 b3 b2 s4,s4 b2 b1 s5,s5 b1 b0,m2 i3 i4 m3,i4 i5 p1 m3,m2 m3 m1,m1 m3 n1 b4,m1 b4 b3,m3 p1 p2 n1,n1 p2 p3 n2,n1 n2 b5 b4,n2 b6 b5,n2 p3 p4 n3,n2 n3 b7 b6,n3 p4 p5 n4,n3 n4 b8 b7,n4 p5 p6 n5,n4 n5 b9 b8,n5 b10 b9,n5 p6 p7 n6,n5 n6 b11 b10,n6 p7 p8 n7,n6 n7 b12 b11,n7 p8 b13 b12,
  i5 i6 p2 p1,i6 i7 p3 p2,i7 i8 p4 p3,i8 i9 p5 p4,i9 i10 k1 p5,i10 i11 g1 k1,i11 i12 g1,g1 g2 k1,g2 g3 k2 k1,g3 f1 k2,k1 k2 p6 p5,k2 k3 p7 p6,k2 f1 f2 k3,k3 f2 f3,k3 f3 f4 p7,p7 f4 p8,p8 f4 b13`,
 [K('p1 p2 p3 p4 p5 p6 p7',.8)],{i0:2.5,s0:2.5,s1:2.5,s3:1.5,s5:3,b0:3,b13:3,i12:3,f1:2},{aba:7,fora:()=>[.4,.1,1]});

/* ---------- Para-lama da frente pintado (gira com o guidão) ---------- */
export const paralamaD=()=>paralamaLiso({raioDobra:.045,raioQuina:2,nd:14,
  meio:'1044,642,0;1074,654,0;1113,666,0;1140,671.5,0~;1177,676,0;1218,673,0;1264,662,0;1301,650,0;1338,633,0;1376,611,0;1410,587,0;1430,571,0;1438,563.5,0',
  vinco:'1066,640,62;1090,650,52;1120,661,46;1140,666,43~;1200,669,39;1248,661,38;1290,649,36;1330,634,33;1375,609,27;1410,584,20;1436,565,9',
  aresta:'1068,613,100;1094,631,88;1120,643,75;1143,648,63!;1175,645.5,63;1212,640,62.5;1250,634,62;1287,626,61;1322,614,59;1358,599,55;1388,583,49;1410,572,41;1424,567,31;1432,564.8,20',
  beira:'1101,544,109;1136,557,98;1165,570,91;1190,580.5,80!;1219,588,77;1250,588.5,74;1286,585,71;1322,582,68;1358,577,63;1388,572,55;1408,568.5,47;1421,566,37;1430,564.2,24',
  tras:'1036,636,0;1040,602,75;1029,588,83;1012,560,68'});

/* ---------- Capa do farol pintada (gira com o guidão) ---------- */
const FAROL='l0 993,1037,0;l1 966,1040,48;tip 927,1047,92;n1 985,1002,76;n2 990,984,80;n3 986,972,81;x1 995,943,71;x2 1000,931,60;y1 1013,929,32;y0 1021,928,0';
export const capaFarol=()=>peca(`a0 869,1100,0;a1 866,1096,60;a2 858,1081,115;a3 846,1063,165;a4 829,1057,212;b0 896,1106,0;b1 893,1101,60;b2 888,1080,112;b3 875,1052,170;u0 834,1037,214;u1 875,1037,211;u2 907,1017,204;u3 920,988,198;u4 911,960,198;u5 896,948,200;u6 852,945,206;
  c0 934,1091,0;c1 930,1085,57;d0 965,1067,0;d1 957,1062,50;h1 915,1030,165;h2 950,990,150;k1 935,950,162;k2 970,944,112;g0 850,932,170;g1 870,906,105;g2 915,908,72;g3 968,918,45;${FAROL.split(';').filter(x=>!/^y/.test(x)).join(';')}`,
 `a0 a1 b1 b0,a1 a2 b2 b1,a2 a3 b3 b2,a3 a4 u0 u1,a3 u1 b3,b0 b1 c1 c0,c0 c1 d1 d0,d0 d1 l1 l0,b1 b2 tip c1,c1 tip l1 d1,b2 b3 h1 tip,b3 u1 u2 h1,tip h1 h2 n1,h1 u2 u3 h2,n1 h2 n3 n2,h2 u3 u4 k1,n3 h2 k2 x1,h2 k1 k2,k2 x2 x1,u4 u5 k1,u5 u6 g0 g1,k1 u5 g1,k1 g1 g2 k2,k2 g2 g3 x2`,
 [K('u5 k1 k2 x2',1.6),K('b1 tip',.4)],{tip:2.5,n1:1.5,n3:1.5,x2:2,l0:1,a4:3,u0:2,u6:2,g3:2},{...FR,aba:6});
export const lenteFarol=(k=0)=>peca(FAROL+';p0 1013,1013,0;p1 1000,1010,45;q0 1028,972,0;q1 1015,972,50;r0 1029,945,0;r1 1015,942,48',
 'l0 l1 p1 p0,l1 tip n1 p1,p0 p1 q1 q0,p1 n1 n2 q1,q1 n2 n3,q1 n3 x1 r1,q0 q1 r1 r0,r0 r1 y1 y0,r1 x1 x2 y1',[],{tip:2.5,n1:1.5,n3:1.5,x2:2,l0:1},{...FR,aba:7}).move(p=>[p[0]-1-k,p[1],p[2]]);

/* ---------- Capa de trás do guidão: moldura do painel em seis lados, face lisa no meio com a etiqueta, flancos fundos e as duas pontas em volta das manoplas ----------
   Medida na foto de três quartos de trás (câmera r): vidro deitado a 29 graus, etiqueta quase em pé, coluna caindo para a frente */
export const capaTras=()=>peca(`S0 889,1103,0;S1 884,1098,56;S2 865,1078.5,106;S3 850,1065,160;S4 827,1055,204;c0 856,1088,0;c1 853,1085,54;c2 846,1077,88;cT 830,1064,108;cU 808,1048,90;cV 789,1033,66;
  p0 849,1073,0;p1 849,1073,62;p2 839,1067.5,80;p3 812,1052.5,80;p4 802,1047,66;p5 802,1047,0;k0 763,1022,0;k1 763,1022,36;f0 750,991,0;f1 750,991,34;t0 769,939,0;t1 769,939,34;v0 826,852,0;v1 836,853,44;v2 878,860,71;s2 866,897,64;
  n1 813,1038,122;n2 798,985,94;n3 826,935,88;w1 814,1046,152;w2 777,1003,158;w3 784,955,152;e1 794,1033,207;e2 778,1003,206;e3 796,949,205;e4 836,945,204;g0 850,930,150;g1 872,906,96`,
 'S0 S1 c1 c0,S1 S2 c2 c1,S2 n1 cT c2,S2 S3 w1 n1,S3 S4 e1 w1,c0 c1 p1 p0,c1 c2 p2 p1,c2 cT cU p3 p2,cU cV p4 p3,cV k1 p4,p4 k1 k0 p5,cV f1 k1,k0 k1 f1 f0,cT n1 n2 cU,cU n2 cV,cV n2 f1,f1 n2 t1,n2 n3 t1,f0 f1 t1 t0,t0 t1 v1 v0,t1 s2 v2 v1,t1 n3 s2,n3 g1 s2,n1 w1 w2 n2,n2 w2 w3 n3,w1 e1 e2 w2,w2 e2 e3 w3,n3 w3 g0 g1,w3 e3 e4 g0',
 [K('c0 c1 c2 cT',1),K('cT cU cV f1',1.3),K('f1 t1',.7),K('k0 k1',.8)],{S4:2,p1:1.5,p2:1.5,p3:1.5,p4:1.5,cT:1,e1:.6,e3:1.2,v2:2,e4:2},{espelha:true,aba:6,fora:()=>[-1,.3,.2]});
/* Plano do vidro: a é a largura (positivo para a direita de quem pilota), b sobe pelo vidro, c sai dele */
const VB=[.875,.484],noVidro=([a,b,c=0])=>[825.5+VB[0]*b-VB[1]*c,1060+VB[1]*b+VB[0]*c,a];
const OCT=[[-62,27],[62,27],[80,15],[80,-18],[72,-25],[60,-27],[-60,-27],[-72,-25],[-80,-18],[-80,15]];
export const vidroPainel=()=>{const m=chapa(OCT.map(([a,b])=>[a*1.02,b*1.04]),[],0,1);m.uv=m.v.map(p=>[(p[0]+82)/164,(p[1]+28.5)/57]);return m.move(([a,b,c])=>noVidro([a,b,c-4]))};
export function aroPainel(){const m=new Malha();OCT.forEach((p,i)=>{const q=OCT[(i+1)%OCT.length];m.junta(tubo([noVidro([p[0]*.985,p[1]*.97,-1.6]),noVidro([q[0]*.985,q[1]*.97,-1.6])],1.1,{lados:8}))});return m}
/* Dois toques do lado esquerdo do vidro, com a borda clara */
export const botoesPainel=()=>{const m=new Malha();for(const l of [[[-7,.6],[7,.6],[7,6],[3.5,11],[-4.5,11],[-7,8]],[[-7,-.6],[-7,-8],[-4.5,-11],[3.5,-11],[7,-6],[7,-.6]]])m.junta(placa(contorno(l,2),0,3,{ch:1,passo:6}));return m.move(([a,b,c])=>noVidro([a-68,b-6,c-3.4]))};
/* Acha a capa por trás, num ponto (y,z), e devolve como colar uma peça nela: a para a direita, b para cima, c para fora */
export function cola(m,y,z,giro=0){let b=null;for(const t of m.t){const [A,B,C]=t.map(i=>m.v[i]),d=(B[1]-A[1])*(C[2]-A[2])-(B[2]-A[2])*(C[1]-A[1]);if(Math.abs(d)<1e-6)continue;
    const u=((y-A[1])*(C[2]-A[2])-(z-A[2])*(C[1]-A[1]))/d,v=((B[1]-A[1])*(z-A[2])-(B[2]-A[2])*(y-A[1]))/d;if(u<-.001||v<-.001||u+v>1.001)continue;const x=A[0]+u*(B[0]-A[0])+v*(C[0]-A[0]);if(!b||x<b.x)b={x,n:uni(cruz(sub(B,A),sub(C,A)))}}
  let n=b.n;if(n[0]>0)n=n.map(x=>-x);let U=uni(sub([0,0,1],n.map(x=>x*n[2])));const V=cruz(n,U),k=Math.cos(giro),s=Math.sin(giro);return ([a,q,c])=>{const A=a*k-q*s,B=a*s+q*k;return [b.x+U[0]*A+V[0]*B+n[0]*c,y+U[1]*A+V[1]*B+n[1]*c,z+U[2]*A+V[2]*B+n[2]*c]}}
export function etiquetaFreio(m){const c=contorno([[-29,-14],[29,-14],[31,-12],[31,12],[29,14],[-29,14],[-31,12],[-31,-12]],1),e=chapa(c,[],0,.6);e.uv=e.v.map(p=>[(p[0]+31)/62,(p[1]+14)/28]);return e.move(cola(m,1007,0)).move(([x,y,z])=>[x-.7,y,z])}
/* Plaquinha lisa entre o vidro e a etiqueta */
export const seloPainel=m=>placa(contorno([[-10,-8],[10,-8],[11,-7],[11,7],[10,8],[-10,8],[-11,7],[-11,-7]],1),-1,2,{ch:.8}).move(cola(m,1035,0));
/* Rebaixo com moldura de quinas e o botão dentro */
const moldura=(m,l,y,z,g=0)=>{const T=cola(m,y,z,g),r=new Malha();for(const [k,h0,h1] of [[1.28,-3,1.1]])r.junta(placa(contorno(l.map(p=>[p[0]*k,p[1]*k]),2),h0,h1,{ch:1.4,passo:6}).move(T));return r},tecla=(m,l,y,z,h=3.4,g=0)=>placa(contorno(l,2),0,h,{ch:1.4,passo:6}).move(cola(m,y,z,g));
const FAROL_T=[[-8,-12],[8,-12],[10,-9],[10,10],[7,12],[-8,12],[-10,9],[-10,-10]],BUZINA=[[-13,-7],[-2,-11],[9,-9],[13,-3],[13,7],[8,11],[-6,9],[-13,4]],SETA=[[-14,-7],[14,-7],[14,7],[-14,7]],PARTIDA=[[-13,-8],[13,-8],[14,-6],[14,8],[-13,8]];
export function moldurasGuidao(m){return moldura(m,FAROL_T,1031,-176,-.2).junta(moldura(m,BUZINA,1005,-178)).junta(moldura(m,SETA,972,-176)).junta(moldura(m,PARTIDA,985,172))}
export function teclasGuidao(m){return tecla(m,FAROL_T,1031,-176,3,-.2).junta(tecla(m,BUZINA,1005,-178,3.6)).junta(tecla(m,SETA,972,-176,2)).junta(tecla(m,[[-5,-4],[5,-4],[5,4],[-5,4]],972,-174,9)).junta(tecla(m,PARTIDA,985,172,4))}
/* Quatro furos ovais dos parafusos da capa, os respiros de cima e os dois parafusos de baixo da coluna */
export function furosCapa(m){const r=new Malha(),o=(a,b,q=1)=>Array.from({length:18},(_,i)=>{const t=i/18*2*Math.PI;return [a*Math.cos(t),b*Math.sin(t)*(Math.sin(t)<0?q:1)]});
  for(const s of [1,-1]){r.junta(placa(o(17,5.5,.5),-.6,.5,{ch:.4}).move(cola(m,1046,s*133,s*.32)));r.junta(placa(o(5.5,10),-.6,.5,{ch:.4}).move(cola(m,953,s*140,-s*.4)));r.junta(placa(o(7,9),-.6,.5,{ch:.4}).move(cola(m,868,s*24)));r.junta(placa(o(7,7),-.6,.5,{ch:.4}).move(cola(m,889,s*55)))}return r}
export function parafusosCapa(m,l=[[867,24],[889,55]]){const r=new Malha();for(const s of [1,-1])for(const [y,z] of l){const T=cola(m,y,s*z),o=T([0,0,0]),d=sub(T([0,0,1]),o);r.junta(torno(o,d,[[4.6,.3],[4.6,1.4],[3.6,2.2],[1.8,2.2],[1.6,1],[0,1]],20))}return r}

/* Moldura preta em volta do vidro, com as quinas dos lados, e a caixa que fecha o vão até o fundo */
export function molduraFarol(F=FAROL){const o=F.split(';').map(x=>x.trim().split(/[\s,]+/).slice(1).map(Number)),l=[...o,...o.slice(1,-1).reverse().map(([x,y,z])=>[x,y,-z])],m=new Malha(),n=l.length;
  const c=[0,1,2].map(k=>l.reduce((s,p)=>s+p[k],0)/n),f=(p,k,dx)=>[p[0]+dx,c[1]+(p[1]-c[1])*k,p[2]*k];
  l.forEach((p,i)=>{const q=l[(i+1)%n];m.junta(tubo([f(p,.985,-1),f(q,.985,-1)],3.4,{lados:10}));m.junta(torno(f(p,.985,-1),[1,0,0],[[0,-3.4],[2.4,-2.4],[3.4,0],[2.4,2.4],[0,3.4]],12));m.junta(grade((u,v)=>{const a=f(p,mix(1.03,.96,v),-1-44*v),b=f(q,mix(1.03,.96,v),-1-44*v);return a.map((x,k)=>mix(x,b[k],u))},2,3))});return m}
/* Fundo espelhado com gomos: cada pedaço reflete para um lado, como o refletor de verdade */
export const refletorFarol=(lente=lenteFarol)=>{const m=lente(13).move(([x,y,z])=>[x-7+7*Math.abs(Math.sin(z/11))-(y<965?5*Math.abs(Math.sin(y/3)):3*Math.sin(y/14)),y,z*.995]);
  return m.junta(torno([962,1006,0],[1,.05,0],[[20,0],[20,40],[17,42],[14,40],[13,28],[0,26]],40)).junta(torno([970,1006,0],[1,.05,0],[[0,0],[7,2],[7,30],[4,35],[0,36]],24))};
export const fundoPisca=()=>pisca(15,-5).move(([x,y,z])=>{const g=Math.sin(x/2.6)*Math.sin((y+z*.6)/2.6)*2.2;return x>1096?[x-3,y-2,z-3]:[x-g*.4,y-g*.5,z-g*.7]});
/* Ponta escura do pisca, com o favo */
export function favoPisca(){const m=new Malha(),P=pts(CIMA+';'+BAIXO),l=(a,b,t)=>[0,1,2].map(c=>mix(P[a][c],P[b][c],t)),A=[l('a3','a4',.9),P.a5,P.a6],B=[P.s3,P.s4,P.s5],no=(L,t)=>{const i=t<.5?0:1,f=t*2-i;return [0,1,2].map(c=>mix(L[i][c],L[i+1][c],f))};
  for(let i=0;i<9;i++)for(let j=0;j<4;j++){const t=.04+i*.095+(j%2)*.047,a=no(A,t),b=no(B,t),f=(j+.7)/4.4,w=1-t;if(w<.2)continue;const c=[0,1,2].map(k=>mix(a[k],b[k],f)-9*[.45,.5,.75][k]);m.junta(torno(c,[.45,.5,.75],[[1.1+2.2*w,0],[1.1+2.2*w,4],[.3+1.6*w,4],[.3+1.6*w,1],[0,1]],6))}
  return m}

/* ---------- Protetor de pernas: coluna do meio, fundos dos dois lados e o assoalho que chega na emenda ---------- */
const BORDA='i0 865,902,176;i1 905,843,192;i2 935,808,199;i3 955,783,199;i4 955,761,195;i5 942,734,184;i6 916,691,166;i7 884,654,142;i8 848,617,118;i9 808,573,92;i10 770,532,74;i11 723,512,76;i12 636,519,88';
export const protetor=(borda)=>peca(`h0 940,892,0;h1 940,891,62;c0 842,826,0;c1 846,770,0;c2 836,700,0;c3 800,640,0;c4 742,585,0;c5 690,552,0;c6 642,542,0;d0 846,826,62;d1 850,770,66;d2 842,700,71;d3 806,638,74;d4 752,580,70;d5 700,540,66;d6 644,534,68;
  e0 908,868,112;e1 918,800,120;e2 908,725,128;e3 868,662,112;${borda?borda.map((p,i)=>`i${i} `+p.map(x=>x.toFixed(1)).join()).join(';'):BORDA}`,
 `h0 h1 d0 c0,h1 e0 d0,h1 i0 e0,c0 d0 d1 c1,c1 d1 d2 c2,c2 d2 d3 c3,c3 d3 d4 c4,c4 d4 d5 c5,c5 d5 d6 c6,d0 e0 e1 d1,d1 e1 e2 d2,d2 e2 e3 d3,e0 i0 i1 e1,e1 i1 i2,e1 i2 i3,e1 i3 i4 e2,e2 i4 i5,e2 i5 i6 e3,e3 i6 i7,e3 i7 i8 d3,d3 i8 i9 d4,d4 i9 i10 d5,d5 i10 i11 d6,d6 i11 i12`,
 [K('d0 d1 d2 d3',1.6),K('c0 c1 c2 c3 c4',0)],{i0:2.5,i12:3,d6:1,i4:.6},{espelha:true,aba:5,fora:()=>[-1,.4,.3]});
/* Porta-objetos aberto, só do lado esquerdo, com a borda grossa */
export const portaObjetos=()=>peca(`a0 846,772,-60;a1 806,768,-66;a2 790,772,-88;a3 806,782,-124;a4 862,792,-160;a5 926,800,-184;b0 838,690,-62;b1 812,690,-66;b2 800,692,-88;b3 814,698,-120;b4 862,706,-146;b5 916,708,-160`,
 'a0 a1 b1 b0,a1 a2 b2 b1,a2 a3 b3 b2,a3 a4 b4 b3,a4 a5 b5 b4',[K('a1 a2',.4)],{a0:3,a5:3,b0:3,b5:3},{aba:6,fora:()=>[-1,0,-.4]}).junta(peca('b0 838,691,-62;b1 812,691,-66;b2 800,693,-88;b3 814,699,-120;b4 862,707,-146;b5 916,709,-160;b6 916,709,-62','b0 b1 b2 b6,b2 b3 b4 b6,b4 b5 b6',[],{b0:3,b5:3,b6:9},{aba:3,fora:()=>[0,-1,0]}));
/* Miolo da chave, gancho de sacola e tampinha da tomada, colados na curva do protetor */
export function miudezas(prot,gancho){const m=new Malha(),toca=(y,z)=>{let a=0,b=0;for(const p of prot.v){const d=(p[1]-y)**2+(p[2]-z)**2;if(d>900)continue;const w=1/(d*d+9);a+=w*p[0];b+=w}return a/b};
  if(!gancho)m.junta(torno([893,812,104],[-1,.25,.1],[[0,2],[7,2],[8,5],[15,5],[19,3],[20,-4],[20,-10]],40));if(!gancho)m.junta(caixa([884,814,104],[8,18,4],1.4));
  const chapinha=(l,y0,z0)=>m.junta(placa(contorno(l,3),0,3,{ch:1,passo:6}).move(([a,b,c])=>[toca(y0+b,z0+a)-c-.6,y0+b,z0+a]));
  if(gancho)chapinha([[-9,-34],[9,-34],[11,-26],[11,30],[7,36],[-7,36],[-11,30],[-11,-26]],750,34);else chapinha([[-13,-24],[13,-24],[15,-20],[15,20],[13,24],[-13,24],[-15,20],[-15,-20]],746,140);return m}
/* Grelhas do assoalho: quatro rasgos inclinados de cada lado, presos na chapa */
export function grelhas(m){const r=new Malha(),toca=([y,z])=>{let b=null;for(const p of m.v){const d=(p[1]-y)**2+(p[2]-z)**2;if(!b||d<b[0])b=[d,p[0]]}return b[1]};
  for(const s of [1,-1])for(let i=0;i<4;i++)r.junta(placa([[-16,-3,1],[14,-3],[18,3,1],[-12,3]],-1.5,1.5,{ch:.8}).move(([a,b,c])=>{const t=i*13,y=640-t*1.05+b*.7-a*.25,z=s*(106-t*.35+a*.62);return [toca([y,z])-c-1.2,y+c*.6,z]}));return r}
/* Carenagem interna: do assoalho até embaixo do banco */
export const interna=()=>peca(`j0 645,541,0;j1 645,533,68;j2 636,520,85;k0 588,562,0;k1 586,556,72;k2 568,544,86;l0 566,622,0;l1 562,618,72;l2 540,590,88;m0 470,640,0;m1 460,640,84;m2 447,606,112;n0 392,655,0;n1 390,655,108;n2 394,638,140`,
 'j0 j1 k1 k0,j1 j2 k2 k1,k0 k1 l1 l0,k1 k2 l2 l1,l0 l1 m1 m0,l1 l2 m2 m1,m0 m1 n1 n0,m1 m2 n2 n1',[K('k1 l1 m1',1)],{j2:3,n2:3},{espelha:true,aba:5,fora:()=>[0,1,.4]});

/* ---------- Tampa preta embaixo da lateral, em volta do motor ---------- */
export const tampaInferior=()=>peca(`t0 262,480,167;t1 318,488,171;t2 408,486,163;t3 536,474,141;t5 612,458,126;t6 658,434,117;t7 714,390,111;V 421,409,173;c1 495,430,169;c2 555,428,164;c3 621,409,149;c4 690,370,120;
  i1 500,391,151;i2 547,397,151;i3 612,378,134;i4 676,342,110;w1 458,375,143;b1 332,368,160;b2 385,305,149;b3 449,247,137;p1 441,330,157;p2 455,250,139;q1 460,315,132;w2 463,252,128`,
 't0 t1 V b1,t1 t2 c1 V,t2 t3 c2 c1,t3 t5 c3 c2,t5 t6 c4 c3,t6 t7 c4,b1 V p1 b2,b2 p1 p2 b3,V c1 i1 w1,c1 c2 i2 i1,c2 c3 i3 i2,c3 c4 i4 i3,V w1 q1 p1,p1 q1 w2 p2',
 [K('t1 V p1 p2',3),K('V c1 c2 c3 c4',3),K('t2 c1',1.2)],{t0:3,t7:3,b3:3,w2:3,i4:2,t1:1},{aba:4});

/* ---------- Capa preta do escapamento: três faces com quina ao longo, o dente em cima e a luva da frente ---------- */
export const capaEscape=()=>peca(`T0 -36,354,206;T1 20,346,208;T2 70,337,206;T3 204,322,200;T4 232,300,197;T5 262,309,188;T6 354,304,182;T7 460,243,158;T8 577,214,146;U0 -30,349,212;U1 20,333,226;U2 73,324,232;U3 204,303,224;U4 238,297,220;U5 272,294,215;U6 354,285,205;U7 466,235,176;U8 580,212,162;
  V1 16,285,239;V2 73,264,246;V3 206,245,235;V4 240,241,231;V5 276,236,228;V6 354,226,216;V7 440,213,200;V8 568,195,177;W1 12,270,236;W2 78,248,242;W3 206,227,231;W4 240,223,227;W5 276,219,223;W6 354,211,211;W7 430,204,195`,
 'T0 T1 U1 U0,T1 T2 U2 U1,T2 T3 U3 U2,T3 T4 U4 U3,T4 T5 U5 U4,T5 T6 U6 U5,T6 T7 U7 U6,T7 T8 U8 U7,U0 U1 V1,U1 U2 V2 V1,U2 U3 V3 V2,U3 U4 V4 V3,U4 U5 V5 V4,U5 U6 V6 V5,U6 U7 V7 V6,U7 U8 V8 V7,V1 V2 W2 W1,V2 V3 W3 W2,V3 V4 W4 W3,V4 V5 W5 W4,V5 V6 W6 W5,V6 V7 W7 W6,U0 V1 W1',
 [K('U0 U1 U2 U3 U4 U5 U6 U7 U8',4),K('V1 V2 V3 V4 V5 V6 V7',4),K('U7 V7',3),K('T7 U7',2)],{T0:2,T8:3,U8:3,V8:3,T3:2,T4:1.5,T5:2,W7:2},{aba:5,fora:()=>[0,.4,1]});
export const PARAF_ESC=[[[69,297,241],uni([-.02,.22,1])],[[279,265,223],uni([.12,.2,1])]];

/* ---------- Banco inteiriço ---------- */
const tira=(l)=>curva(l.map(([x,y])=>[x,-y]));
export const bancoBiz=()=>banco({de:-150,ate:652,topo:tira([[-150,818],[-136,836],[-111,848],[-70,845],[13,835],[176,825],[217,813],[298,793],[378,781],[442,784],[473,787],[513,779],[553,749],[600,696],[652,650]]),baixo:tira([[-150,806],[-77,790],[25,748],[134,720],[215,700],[295,682],[374,651],[453,616],[493,604],[571,614],[652,640]]),larg:curva([[-150,46],[-120,86],[-60,112],[20,124],[120,130],[220,140],[320,152],[420,154],[500,138],[560,106],[610,74],[652,44]]),P:(u,v,z=0)=>[u,-v,z],k:.5,frente:.05});

/* ---------- Traseira: tampa em cima da lanterna, alça de alumínio, lanterna com os piscas e a carcaça preta ---------- */
export const tampaRabeta=()=>peca(`a0 -286,802,0;a1 -238,794,60;b0 -205,824,0;b1 -192,815,56;b2 -178,788,96;d -131,768,124;c0 -110,828,0;c1 -105,820,70;c2 -88,796,112;c3 -60,760,138`,
 'a0 a1 b1 b0,a1 b2 b1,b0 b1 c1 c0,b1 b2 c2 c1,b2 d c3 c2',[],{a1:2.5,c3:2},{espelha:true,aba:5,fora:()=>[-.2,1,.1]});
export function alca(){const m=new Malha(),l=[[-178,828,106],[-150,822,113],[-110,803,125],[-58,780,138],[0,762,151],[24,752,155],[38,747,155]],n=l.length-1,c=[0,1,2].map(k=>curva(l.map((p,i)=>[i/n,p[k]]))),h=curva([[0,5],[.08,8],[.4,12],[.65,14],[.85,10],[1,3]]),w=curva([[0,7],[.1,11],[.5,13],[.8,12],[1,4]]);
  for(const s of [1,-1])m.junta(grade((u,v)=>{const g=v*2*Math.PI,q=x=>Math.sign(x)*Math.abs(x)**.72;return [c[0](u)-h(u)*.35*q(Math.sin(g)),c[1](u)+h(u)*q(Math.sin(g)),s*(c[2](u)+w(u)*q(Math.cos(g)))]},60,40,{tampa:true})).junta(tubo([[-150,816,108*s],[-168,806,84*s],[-172,800,50*s],[-172,798,0]],8.5,{lados:18}));
  return m}
/* Lanterna e piscas numa peça só de vidro: a proa em V no meio, a cintura e as duas asas dos piscas, que passam da lateral */
const LANT='a0 -288,800,0;a1 -266,797,36;a2 -238,791,64;b0 -248,748,0;b1 -226,746,42;b2 -192,740,76;c0 -213,713,0;c1 -210,713,34;c2 -203,714,64';
const ASA='p0 -193,735,80;p1 -150,723,157;p2 -160,690,136;p3 -171,665,93;p4 -201,712,67';
export const lenteTras=()=>peca(LANT,'a0 a1 b1 b0,a1 a2 b2 b1,b0 b1 c1 c0,b1 b2 c2 c1',[K('b0 b1',.8)],{a2:2.5,c2:2.5,b2:1.6},{espelha:true,aba:7,fora:()=>[-1,.1,.2]});
/* Fundo com degraus; o desenho (vermelho por dentro, faixa clara em V, cristais) vem da pintura */
export const lanterna=()=>{const m=lenteTras().move(([x,y,z])=>{return [x+10+1.6*Math.sin((y+Math.abs(z)*.16)/3.1),y,z*.985]});m.uv=m.v.map(([,y,z])=>[(z+80)/160,(y-706)/98]);return m};
export const piscaTras=()=>peca(ASA+';m -177,703,110','p0 p1 m,p1 p2 m,p2 p3 m,p3 p4 m,p4 p0 m',[],{p0:3,p1:2.5,p2:1,p3:2.5,p4:3},{aba:6,fora:()=>[-1,0,.5]});
/* Refletor do pisca com a mesma volta da lente, mais fundo, e a lâmpada laranja atrás das aletas */
export const refletorTras=()=>{const m=piscaTras().move(([x,y,z])=>{return [x+12+1.6*Math.sin(y/1.45),y,z-6]});m.uv=m.v.map(([,y,z])=>[(z-56)/106,(y-662)/70]);return m};
/* Caixa preta que segura os piscas: sai do contorno do vidro e corre por baixo da lateral pintada até sumir */
export const carcaca=()=>peca(`p0 -190,738,78;p1 -146,726,160;p2 -156,689,140;p3 -168,662,94;p4 -200,713,66;e0 -178,745,61;e1 -108,700,101;f -40,655,129;f2 -70,650,118;b1 -140,648,94;c0 -211,713,0;c1 -208,713,34;d0 -186,690,0;d1 -184,690,40;g0 -152,646,0;g1 -150,646,50;u1 -134,643,74;u2 -68,645,92;u3 -38,647,108`,
 'p0 p1 e1 e0,p1 f e1,p1 p2 f,p2 p3 b1 f2,p2 f2 f,c0 c1 d1 d0,c1 p4 d1,d0 d1 g1 g0,d1 p4 p3,d1 p3 b1 g1,b1 f2 u2 u1,f2 f u3 u2,g1 b1 u1',[K('p1 f',1.6),K('p0 p1 p2 p3 p4 c1 c0',2),K('p3 b1',1),K('b1 f2 f',1.4),K('d0 d1',1)],{f:3,p1:2.5,p3:2,e0:3,p0:2.5,g1:1},{espelha:true,aba:5,fora:()=>[-.6,-.1,1]});
export const contornoPisca=()=>{const m=new Malha(),l=pts(ASA),n=Object.values(l);for(let i=0;i<n.length;i++){const a=n[i],b=n[(i+1)%n.length];m.junta(tubo([[a[0]+2,a[1],a[2]],[b[0]+2,b[1],b[2]]],2.6,{lados:10}))}return m};
export const olhoGato=()=>caixa([0,0,0],[5,26,66],2).move(([x,y,z])=>[-174+x-y*.77,668+y*.85,z]);

/* ---------- Para-lama traseiro comprido, com a dobra no meio e o suporte da placa ---------- */
/* chapinha virada para trás: contorno em z,y; x segue a inclinação do suporte */
const chapinha=(pts,x0,esp,o)=>placa(pts,0,esp,o).move(p=>[x0-p[2]-.02*(p[1]-610),p[1],p[0]]);
export const paralamaT=()=>{const m=paralamaTraseiro({
    costas:'-44,666,0;-112,669,0;-166,664,0;-194,632,0;-218,583,0;-245,532,0;-279,474,0;-317,417,0;-344,383,0;-358,356,0',
    quina:'44,650,98;-20,643,90;-74,639,82;-116,620,76;-163,572,65;-190,538,59;-215,508,54;-262,448,44;-303,392,33;-332,366,27;-349,354,15',
    beira:'46,610,118;-10,604,114;-54,596,107;-90,587,98;-122,570,87;-155,535,74;-186,500,66;-223,456,56;-258,414,47;-290,381,38;-318,362,31;-343,353.5,17'});
  /* os dois suportes da placa, com a dobra que volta para o para-lama, e o ganchinho no fim do rebaixo */
  for(const s of [1,-1]){const q=l=>l.map(([z,y])=>[z*s,y]);
    m.junta(chapinha(q([[44,650],[88,650],[86,632],[72,618],[66,596],[52,594],[44,612]]),-188,3,{ch:.6,passo:1e4}));
    m.junta(placa([[-188,650],[-135,650],[-160,600],[-182,592],[-190,594],[-189,616]],s*45.5-1.5,s*45.5+1.5,{ch:.6,passo:1e4}))}
  m.junta(placa([[-246,506],[-258,500],[-272,479],[-266,474],[-256,488]],-5,5,{ch:2}));
  return m};
/* furos dos suportes */
export const suportePlaca=()=>{const m=new Malha();for(const s of [1,-1])m.junta(chapinha([...Array(16)].map((_,i)=>[s*60+4.5*Math.cos(i/16*(2*Math.PI)),636+4.5*Math.sin(i/16*(2*Math.PI))]),-190.4,1.2,{ch:.2}));return m};
export const placaMoto=()=>tronco([-198,654,0],[-269,499,0],99,99,1.2,1.2);
export const parafusosPlaca=()=>{const m=new Malha();for(const s of [1,-1])m.junta(chapinha([...Array(20)].map((_,i)=>[s*60+7*Math.cos(i/20*(2*Math.PI)),638+7*Math.sin(i/20*(2*Math.PI))]),-204,3.4,{ch:1.6}));return m};
export const paralamaDentro=()=>calha((u,v,z)=>[1261-Math.cos(u)*v,279+Math.sin(u)*v,z],[-.2,1.1],()=>312,()=>86,()=>-34,40);
export const parafusosFrente=()=>{const m=new Malha();for(const s of [1,-1])m.junta(torno([820,276,147*s],[0,0,s],[[0,3],[4,3],[4,1],[9,2],[11,0],[11,-6]],24));return m};
