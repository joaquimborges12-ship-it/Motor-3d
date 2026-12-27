// Plásticos da Biz 125 de 2006 a 2010, em gaiolas de poucos pontos. Tudo em mm: x para a frente a partir do eixo traseiro, y para cima, z para a direita.
// Medido cruzando cinco fotos de rua e as peças soltas (bico e capa do farol), com a distância entre eixos de 1.261 mm. O que gira com o guidão está na posição reta.
import {casco} from './casco.mjs';
import {Malha,tubo,caixa,curva,grade,placa,torno,mix,suave,uni,contorno,dentro,distancia} from './geo.mjs';
import {banco,tronco} from './base.mjs';
import {espelho,capa,aro} from './farol.mjs';
import {testaEmV,refina,uvMm,D,alt,peca,K,L,pts,abre,alisa,dobra2,FR} from './plasticos-biz.mjs';
const junta=(...l)=>{const m=new Malha();l.forEach(x=>m.junta(x));return m},beira=l=>[0,1,2].map(c=>curva(l.map((p,i)=>[i/(l.length-1),p[c]]))),na=(b,s)=>b.map(f=>f(s));

/* ---------- Bico pintado, medido em duas fotos da peça solta e três da moto: vinco em V no alto da testa, lábio embaixo dela que vira e segue como quina pela frente das pernas, e a aba de dentro das pernas, cortada em chanfro ---------- */
const JAN='w0 969,830,136;wf1 1035,793,121;wf2 1095,750,110;w1 1141,707,100;wb 1104,718,132;w2 1057,733,157;wr 1011,783,150';
const ATRAS='o0 901,857,135;o1 938,804,162;o2 972,752,187;o3 994,696,198;o35 990,642,199;o4 990,597,196;o5 991,530,182;o55 990,486,170;o6 990,430,150';
const bicoLiso=()=>peca(`t0 990,896,0;t1 974,892,52;t2 938,877,103;${ATRAS};${JAN};vc 1064,834,0;vm 1037,856,35;ve 1005,877,69;
  c2 1118,781,0;c3 1169,726,0;c4 1193,694,0;d2 1104,781,54;d3 1158,726,52;d4 1191,695,42;p1 1185,694,75;p2 1174,686,97;p3 1158,678,121;
  l0 1186,666,0;l1 1172,670,40;l2 1158,671,67;l3 1134,667,91;l4 1118,661,110;l5 1094,648,133;i1 1056,625,144;i2 1022,567,141;i3 993,507,135;
  k0 1119,670,155;k1 1092,620,167;k2 1069,578,168;k3 1049,542,166;k4 1031,507,165;k5 1010,466,159;f1 1060,692,175;f2 1022,718,179;f3 982,784,160;g1 1040,628,189;g2 1028,582,187;g3 1017,530,176`,
 `t0 t1 vm vc,t1 t2 ve vm,t2 o0 w0 ve,vc vm d2 c2,vm ve wf1 d2,ve w0 wf1,c2 d2 d3 c3,d2 wf1 wf2 d3,d3 wf2 w1,c3 d3 d4 c4,d3 w1 p1 d4,p1 w1 p2,w1 wb p3 p2,wb w2 f2 f1,wb f1 k0 p3,w2 wr f3 f2,wr w0 o0 o1 f3,f3 o1 o2 f2,f2 o2 o3 f1,f1 o3 o35 g1,k0 f1 g1 k1,g1 o35 o4 g2,k1 g1 g2 k2,g2 o4 o5 g3,k2 g2 g3 k3,g3 o5 o55 k4,k3 g3 k4,k4 o55 o6 k5,
  c4 d4 l1 l0,d4 p1 l2 l1,p1 p2 l3 l2,p2 p3 l4 l3,p3 k0 l5 l4,k0 k1 i1 l5,k1 k2 k3 i2 i1,k3 k4 i3 i2,k4 k5 o6 i3`,
 [K('vc vm ve',3.1),K('p2 p3 k0 k1 k2 k3 k4 k5',1.2),K('k0 f1 f2',.5)],{w0:1.8,w1:1.3,w2:.9,o0:1.4,o6:1.6,i3:2,t0:0},{...FR,aba:7,nivel:5});
export const bico=()=>testaEmV(bicoLiso(),[[0,1064],[14,1060],[35,1037],[69,1001],[100,968]],[[0,990],[52,974],[103,936]],3.2,104,0);

/* Lente do pisca, fundo de gomos deitados e borracha em volta */
const JO=['w0','wf1','wf2','w1','wb','w2','wr'],NP=[.5,.36,.79];
export function pisca(){const f=pts(JAN),b=['w0','wf1','wf2','w1'].map(k=>f[k]),a=['w0','wr','w2','wb','w1'].map(k=>f[k]),B=beira(b),A=beira(a);
  return grade((s,t)=>{const p=na(B,t),q=na(A,t),h=-1+6*Math.sin(Math.PI*s)*Math.sin(Math.PI*t)**.7;return [0,1,2].map(c=>mix(p[c],q[c],s)+h*NP[c])},16,40)}
export function fundoPisca(){const f=pts(JAN),B=beira(['w0','wf1','wf2','w1'].map(k=>f[k])),A=beira(['w0','wr','w2','wb','w1'].map(k=>f[k]));
  return grade((s,t)=>{const p=na(B,t),q=na(A,t),g=Math.min(1,Math.min(s,1-s,t*1.2,(1-t)*1.2)*7)**.6,h=-2-g*(15+2.6*Math.abs((t*13)%1*2-1));return [0,1,2].map(c=>mix(p[c],q[c],s)+h*NP[c])},22,130)}
export const lampadaPisca=()=>torno([1062,745,122],uni(NP),[[7,-8],[8,0],[9,8],[7,14],[0,17]],22);
export const bordaPisca=()=>{const f=pts(JAN);return tubo(alisa(JO.map(k=>f[k]),[2.2,0,0,2.2,0,1.6,0]),1.7,{lados:8,passo:5})};

/* ---------- Protetor de pernas preto. pa = 2006 a 2008, com a janela aberta; pb = 2009 e 2010, com o rasgo fino ---------- */
const ATRAS_P=ATRAS.replace(/ (\d+),(\d+),(\d+)/g,(_,x,y,z)=>` ${x-4},${y},${z-(y>640?8:3)}`);
/* Medido em quatro fotos da peça solta e duas da moto: coluna do meio, painel liso em cima, bolso do joelho com beirada em arco, quina comprida que desce até a ponta e a boca de trás com as orelhas */
const inteiro=()=>peca(`c0 836,822,0;c1 852,775,0;c2 887,722,0;c3 880,655,0;c4 830,605,0;c5 778,558,0;c6 706,502,0;c7 650,488,0;c8 600,488,0;q0 843,824,30;q1 860,774,31;q2 896,718,33;
  r0 888,829,53;r1 922,770,54;r2 948,712,56;r3 884,640,50;r4 822,588,59;r5 768,540,62;r6 700,484,64;r7 645,474,66;r8 606,472,58;p0 894,842,95;p1 939,775,106;p2 976,712,112;d3 936,672,64;
  ${ATRAS_P};a1 952,656,103;a2 986,660,146;f0 991,641,184;b1 978,638,116;b2 1006,637,155;f1 977,592,180;f2 958,541,171;f3 938,491,160;f4 920,445,149;f5 899,396,137;f6 877,348,130;f7 853,301,125;f8 838,250,124;t 843,187,112;
  s3 925,634,72;s4 862,564,75;s5 800,498,76;s6 735,440,86;w3 964,606,97;w35 934,541,95;w4 895,480,94;w5 838,402,93;w6 770,350,105;n3 1000,592,117;m3 1010,588,157;n35 984,538,117;m35 985,535,146;v4 950,468,120;v5 906,380,109;v6 868,300,108;v7 822,238,120;
  e0 628,463,84;e1 668,424,113;e12 675,362,127;e2 698,341,134;e3 716,305,143;e4 738,262,147;e5 788,231,137;y1 772,285,123;g3 962,342,124;g4 914,286,124;g5 874,238,121`,
 `c0 q0 q1 c1,q0 r0 r1 q1,r0 p0 p1 r1,p0 o0 o1 p1,c1 q1 q2 c2,q1 r1 r2 q2,r1 p1 p2 r2,p1 o1 o2 p2,c2 q2 r3 c3,q2 r2 d3 r3,r2 p2 a1 d3,p2 o2 o3 a2 a1,a2 o3 o35 f0,r3 d3 s3,d3 a1 b1 w3 s3,a1 a2 b2 b1,a2 f0 b2,b1 b2 m3 n3,w3 b1 n3,b2 f0 f1 m3,
  c3 r3 r4 c4,r3 s3 s4 r4,s3 w3 w35 s4,c4 r4 r5 c5,c5 r5 r6 c6,c6 r6 r7 c7,c7 r7 r8 c8,r4 s4 s5 r5,r5 s5 s6 r6,r6 s6 e1 r7,r7 e1 e0 r8,s4 w35 w4,s4 w4 w5 s5,s5 w5 w6 s6,s6 w6 e12 e1,w6 e2 e12,
  w3 n3 n35 w35,n3 m3 m35 n35,m3 f1 f2 m35,m35 f2 f3,n35 m35 f3 v4,w35 n35 v4 w4,w4 v4 v5 w5,w5 v5 v6 w6,w6 v6 v7 y1,w6 y1 e3 e2,y1 e4 e3,y1 v7 e5 e4,v7 t e5,v4 f3 f4 f5 v5,v5 f5 f6 v6,v6 f6 f7,v6 f7 f8 v7,v7 f8 t,
  f0 o35 o4 f1,f1 o4 o5 f2,f2 o5 o55 f3,f3 o55 o6 f4,f4 o6 g3 f5,f5 g3 f6,f6 g3 g4 f7,f7 g4 g5 f8,f8 g5 t`,
 [K('f0 f1 f2 f3 f4 f5 f6 f7 f8 t',2.4),K('d3 a1 a2 f0',2.2),K('b1 n3 n35 v4 v5 v6',1.5),K('w3 w35 w4',.8),K('r0 r1 r2',1.4),K('q0 q1 q2',.5)],{o0:1.2,t:3,e1:1,e12:1.4,e4:1.2},{espelha:true,aba:5,fora:()=>[-.8,.4,.3]});
const redonda=(P,r)=>P.flatMap((p,i)=>{const n=P.length,a=P[(i+n-1)%n],b=P[(i+1)%n],u=q=>{const d=Math.hypot(q[0]-p[0],q[1]-p[1]);return [p[0]+(q[0]-p[0])/d*r[i],p[1]+(q[1]-p[1])/d*r[i]]},A=u(a),B=u(b);return Array.from({length:9},(_,j)=>{const t=j/8,k=1-t;return [k*k*A[0]+2*k*t*p[0]+t*t*B[0],k*k*A[1]+2*k*t*p[1]+t*t*B[1]]})});
const JANELA=redonda([[850,512],[888,394],[758,418]],[26,28,30]),RASGO=contorno([[886,510],[838,471],[781,439],[748,427],[778,416],[808,421],[838,444],[866,472]],4);
const fura=l=>p=>{if(Math.abs(p[2])<66)return 99;const q=[p[0],p[1]],d=distancia(q,l)[0];return dentro(q,l)?-d:d};
/* pa: dobra marcada que vem do meio até a frente da janela, com o rebaixo do lado dela. pb: degrau comprido entre a coluna do meio e o lado */
const degrau=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const lado=(l,x,y)=>{let m=1e9,s=0,u=0;for(let i=0;i<l.length-1;i++){const [a,b]=l[i],dx=l[i+1][0]-a,dy=l[i+1][1]-b,c=dx*dx+dy*dy,k=Math.max(0,Math.min(1,((x-a)*dx+(y-b)*dy)/c)),e=Math.hypot(x-a-k*dx,y-b-k*dy);if(e<m){m=e;s=dx*(y-b)-dy*(x-a);u=(i+k)/(l.length-1)}}return [s<0?-m:m,u]};
const DOBRA=[[818,568],[840,530],[863,496],[883,458],[897,420],[903,386],[892,356]],DEGRAU=[[716,508],[763,546],[806,576],[856,599],[909,620],[955,638]];
const comDobras=(m,pa)=>(pa?refina(m,p=>Math.abs(p[2])>60&&(d=>d<20&&(d<5||!dentro([p[0],p[1]],JANELA)))(distancia([p[0],p[1]],JANELA)[0]),2):m).move(p=>{const z=Math.abs(p[2]);
  if(p[1]<706&&p[1]>540&&z<60){const k=706-p[1],l=3.2*degrau(0,7,k<47?47-Math.hypot(z,47-k):47-z)*degrau(540,620,p[1]);p=[p[0]-l*.75,p[1]+l*.65,p[2]]}
  if(z<30||p[0]<690||p[0]>985||p[1]>690||p[1]<320)return p;const [d,u]=lado(pa?DOBRA:DEGRAU,p[0],p[1]),f=degrau(0,.18,u)*degrau(0,.12,1-u);
  const r=pa?distancia([p[0],p[1]],JANELA)[0]:0,h=pa?-9*degrau(-2,9,-d)*(1-degrau(20,95,-d))*f-5*(dentro([p[0],p[1]],JANELA)?1:1-degrau(9,18,r)):8*degrau(-3,6,-d)*(1-degrau(12,60,-d))*f*degrau(30,50,z);return [p[0]-h*.3,p[1]+h*.3,p[2]+Math.sign(p[2])*h*.9]});
const abreDois=(m0,l,v)=>{const m=abre(m0,p=>p[2]<0?99:fura(l)(p),[.1,0,-1],v);return abre(m,p=>p[2]>0?99:fura(l)(p),[.1,0,1],v)};
export const protetor=ano=>ano==='pa'?abreDois(comDobras(inteiro(),true),JANELA,11):abreDois(comDobras(inteiro(),false),RASGO,9);
/* Chave: disco liso de aço, com o miolo em cima e a trava do banco embaixo */
const CH=[911,806,84],CN=uni([-.82,-.47,.33]),noDisco=(u,h=0)=>{const w=[-CN[1],CN[0],0],l=Math.hypot(...w);return CH.map((c,i)=>c-w[i]/l*u+CN[i]*h)};
export const chaveBiz=()=>junta(torno(CH,CN,[[29,-10],[29,2],[27.6,3.4],[25,3.4],[24.4,2.6],[0,2.6]],56),torno(noDisco(9),CN,[[9,2],[9,6],[8,7],[5.6,7],[5,4],[0,4]],30),torno(noDisco(-13),CN,[[6.6,2],[6.6,5],[5.6,6],[0,6]],24));
export const furoChave=()=>junta(torno(noDisco(9),CN,[[5.2,4.2],[0,4.4]],24),torno(CH,CN,[[31.5,-6],[31.5,1],[29,1],[29,-6]],56));
export function parafProtetor(){const m=new Malha();for(const s of [1,-1])for(const [x,y,z,d] of [[907,842,133,[-.8,-.3,.45]],[979,724,160,[-.8,-.4,.45]],[934,676,64,[-.75,-.1,.65]],[1003,588,157,[-.95,0,.2]],[779,264,128,[-.1,0,1]]])m.junta(torno([x,y,z*s],uni([d[0],d[1],d[2]*s]),[[9.5,-6],[9.5,1.4],[7.6,2.4],[5.4,2.4],[4.8,.5],[0,.5]],26));return m}
export const gancho=()=>junta(caixa([876,735,0],[14,30,26],3),tubo([[870,734,0],[854,727,0],[846,714,0],[850,701,0],[860,698,0]],4.5,{lados:14,passo:3}));

/* ---------- Lateral pintada, medida em duas fotos da peça solta e três da moto: faixa de cima larga e arredondada, a linha funda que separa a parte de baixo, e a frente que afina num lábio com quina ---------- */
export const lateral=()=>peca(`u0 -265,772,22;u1 -210,780,42;u2 -144,772,74;u3 -63,752,100;u4 34,728,114;u5 103,711,123;u6 200,681,131;u65 291,653,134;u7 381,621,126;u8 436,594,110;u85 490,565,88;u9 540,538,62;u10 585,505,40;ft 624,474,26;
  a1 -243,758,46;a2 -125,731,104;a3 -49,702,127;a4 28,678,142;a5 100,653,150;a6 200,626,153;a65 295,603,151;a7 390,575,140;a8 453,549,126;a9 502,511,108;
  m4 27,669,135;m5 98,643,143;m6 197,616,146;m65 291,593,144;m7 385,565,133;m8 450,539,120;r1 478,551,103;r2 511,519,86;r3 549,491,68;e 574,479,58;
  d2 -69,703,124;d3 -109,679,114;d4 16,630,131;d5 108,592,134;d6 210,560,132;d65 302,544,130;d7 392,528,124;d8 458,515,115;
  l1 -164,684,72;l2 -117,651,86;l3 -20,598,110;l4 48,561,121;l5 111,532,126;l6 183,501,126;l65 300,504,126;l7 395,500,121;l8 455,494,115;q1 507,486,102`,
 `u0 u1 a2 a1,u1 u2 a2,u2 u3 a3 a2,u3 u4 a4 a3,u4 u5 a5 a4,u5 u6 a6 a5,u6 u65 a65 a6,u65 u7 a7 a65,u7 u8 a8 a7,u8 u85 r1,u85 u9 r2 r1,u9 u10 r3 r2,u10 ft e r3,u8 r1 a9 a8,r1 r2 a9,r2 r3 q1 a9,r3 e q1,
  a2 a3 d2,a1 a2 d2,a3 a4 m4 d2,d2 m4 d4,d2 d4 l3 d3,l1 d3 l2,d3 l3 l2,a4 a5 m5 m4,a5 a6 m6 m5,a6 a65 m65 m6,a65 a7 m7 m65,a7 a8 m8 m7,a8 a9 m8,m8 a9 d8,m4 m5 d5 d4,m5 m6 d6 d5,m6 m65 d65 d6,m65 m7 d7 d65,m7 m8 d8 d7,
  d4 l4 l3,d4 d5 l5 l4,d5 d6 l6 l5,d6 d65 l65 l6,d65 d7 l7 l65,d7 d8 l8 l7,d8 a9 q1 l8`,
 [K('a3 a4 a5 a6 a65 a7 a8',2.2),K('m4 m5 m6 m65 m7',1.5),K('a1 a2 a3',.7),K('u8 r1 r2 r3 e',1.3)],{u0:2.5,a1:2.5,ft:2,l1:2.5,d2:2,l6:1.2},{aba:6});
/* Ponta da rabeta, da mesma cor, entre as duas laterais atrás do banco */
export const rabeta=()=>peca('c0 -277,774,0;u0 -265,773,22;u1 -210,781,42;u2 -144,773,74;k0 -205,790,0;k1 -130,790,0;k2 -120,786,46','c0 u0 u1 k0,k0 u1 u2 k2 k1',[],{u0:1.5,u2:2},{espelha:true,aba:5,fora:()=>[0,1,.1]});
/* Continuação da lateral por dentro: a parede pintada que dá a volta embaixo da ponta do banco e encontra a do outro lado no meio */
export const porta=()=>{const A=beira([[624,634,-.3],[573,633,28],[521,630,59],[473,627,82],[427,634,100],[381,644,110],[289,667,119],[195,695,115],[97,724,102]]),B=beira([[548,536,54],[541,539,57],[528,544,64],[490,562,84],[436,591,106],[381,618,121],[291,650,129],[200,678,126],[100,709,118]]);
  return grade((s,t)=>{const p=na(A,t),r=na(B,t);return [0,1,2].map(c=>mix(p[c],r[c],s)-(c===2?5*Math.sin(Math.PI*s):0))},14,80)};
/* ---------- Tampa preta embaixo da lateral ---------- */
export const tampaInferior=()=>peca(`l6 183,503,122;l7 328,505,122;l8 457,493,113;t 575,478,72;m0 217,472,118;m1 232,441,110;m2 293,401,104;m3 335,377,101;m4 428,367,100;m5 520,380,101;m6 640,370,115;n1 286,453,123;n2 423,436,119;n3 546,440,113;h0 678,361,125;s6 668,424,111;s5 628,463,82`,
 'l6 l7 n1 m0,m0 n1 m2 m1,l7 l8 n2 n1,n1 n2 m4 m3,n1 m3 m2,l8 t n3 n2,n2 n3 m5 m4,n3 s6 m6 m5,t s5 s6 n3,s6 h0 m6',[],{l6:2,h0:2.5,t:2.5,s6:1},{aba:6});

/* ---------- Capa do farol pintada (gira) ---------- */
const LF='lt1 1001,1020,27;lt2 986,1024,53;lt3 965,1027,81;lt4 945,1029,101;cn 936,1028,111;ls1 956,1010,106;ls2 971,985,98;ls3 983,960,89;lb1 990,942,79;lb2 1000,925,46;lb0 1003,918,0;lt0 1009,1015,0';
/* Medida em quatro fotos da peça solta: braços quase retos até as manoplas, boca do farol em trapézio com V raso em cima e a gola curta das duas perninhas */
const capaInteira=()=>peca(`t0 892,1066,0;t1 890,1064,60;t2 879,1049,122;e0 849,1028,211;a0 952,1068,0;a1 946,1064,50;a2 924,1050,106;${LF};u1 938,1035,152;e1 908,1033,210;v1 974,1003,144;e2 945,993,206;e3 933,962,204;w1 995,938,89;w2 986,948,108;w3 973,954,136;w4 953,957,170;
  e4 884,955,200;p4 868,952,172;p3 868,945,136;p2 876,922,92;k0 988,908,0;k1 984,910,40;s0 935,897,0;s1 927,894,37;s2 873,878,63`,
 `t0 t1 a1 a0,t1 t2 a2 a1,a0 a1 lt1 lt0,a1 lt2 lt1,a1 a2 lt3 lt2,a2 cn lt4 lt3,t2 e0 e1 u1 a2,a2 u1 cn,cn u1 v1 ls1,u1 e1 e2 v1,ls1 v1 w3 w2 ls2,ls2 w2 w1 ls3,v1 e2 e3 w4 w3,e3 e4 p4 w4,w4 p4 p3 w3,w3 p3 p2 w2,ls3 w1 lb1,lb1 k1 lb2,lb1 w1 w2 k1,w2 p2 s1 k1,lb2 k1 k0 lb0,k0 k1 s1 s0,p2 s2 s1`,
 [K('w1 w2 w3 w4',1.4),K('w4 e3',1)],{cn:1.8,lb1:1.4,e0:1.6,e1:.8,e3:1,e4:1.2,s2:2},{...FR,aba:3});
/* Tambor: furo pequeno de cada lado, para a haste do espelho. Disco: recorte grande do lado direito, em volta do reservatório do freio */
const VAO=contorno([[122,1042],[150,1060],[196,1056],[199,1026],[168,1016],[128,1020]],5);
export function capaFarol(disco){const furo=s=>p=>p[1]<1010||p[2]*s<0?99:Math.hypot(p[0]-893,(p[2]-186*s)/1.25)-10.5;const m=abre(capaInteira(),furo(-1));
  return disco?abre(m,p=>{if(p[2]<90||p[1]<1012)return 99;const q=[p[2],p[1]],d=distancia(q,VAO)[0];return dentro(q,VAO)?-d:d}):abre(m,furo(1))}
export const lenteFarol=()=>peca(LF+';h0 1013,962,0;h1 1005,967,50;h2 984,985,86','lt0 lt1 lt2 h1 h0,lt2 lt3 lt4 h2 h1,lt4 cn ls1 h2,ls1 ls2 ls3 h2,ls3 lb1 h1 h2,lb1 lb2 lb0 h0 h1',[],{cn:1.8,lb1:1.4},{...FR,aba:3}).move(p=>[p[0]-1.2,p[1],p[2]]);
const naFarol=(()=>{const yT=curva([[-1,1031],[-.5,1024],[0,1014],[.5,1024],[1,1031]]),yB=curva([[-1,958],[-.8,934],[-.4,917],[0,912],[.4,917],[.8,934],[1,958]]),W=curva([[0,110],[.4,106],[.7,94],[1,82]]),
  xT=curva([[0,1003],[.5,983],[1,941]]),xM=curva([[0,1010],[.5,1000],[1,966]]),xB=curva([[0,1000],[.5,997],[1,984]]);
  return (s,q)=>{const a=Math.abs(q);return [mix(mix(xT(a),xM(a),Math.min(1,s*2)),xB(a),Math.max(0,s*2-1)),mix(yT(q),yB(q),s),q*W(s)]}})();
export const fundoFarol=()=>espelho(naFarol,{y:968,raio:[56,72],funda:50,cols:[-1,-.93,-.86,-.79,-.72,-.44,-.15,.15,.44,.72,.79,.86,.93,1],uv:p=>[(p[2]+110)/220,(p[1]-885)/170],pe:.97,rec:1.2}).junta(aro(1000,968,13));
export const capaLampada=()=>capa(1000,968,13);
export const bordaFarol=()=>{const f=pts(LF),l=['lb0','lb2','lb1','ls3','ls2','ls1','cn','lt4','lt3','lt2','lt1','lt0'].map(k=>f[k]),v=l.slice(1,-1).reverse().map(p=>[p[0],p[1],-p[2]]);return tubo(alisa([...l,...v],[...Array(6).fill(0),1.8,...Array(8).fill(0),0,1.8]),1.9,{lados:8,passo:5})};

/* ---------- Capa de trás do guidão: beirada alta em volta do mostrador, braços retos e o corpo do meio que desce e acaba quase quadrado (gira). Medida em três fotos da peça solta ---------- */
const trasInteira=()=>peca(`t0 891,1064,0;t1 889,1062,60;t2 879,1047,121;e0 849,1026,207;r0 884,1066,0;r1 877,1060,66;r2 850,1036,113;r3 818,1004,90;r4 790,977,48;r5 781,969,0;d0 838,1021,0;d1 836,1019,52;
  g2 831,1010,152;e5 828,1006,203;e6 822,980,202;e7 866,956,199;n2 811,985,118;m2 815,966,152;v0 818,962,90;p0 797,940,0;p5 801,943,46;c1 828,886,0;v1 831,888,36;x1 854,899,63;
  q1 838,943,132;q2 850,919,92;e65 866,952,172;s1 866,944,137;s15 875,920,92;s2 884,908,74;c15 845,858,0;v15 847,859,34;x15 862,862,57;s25 882,880,68;c2 857,835,0;v2 859,836,28;x3 867,841,47;s3 881,850,60`,
 `t0 t1 r1 r0,t1 t2 r2 r1,r0 r1 d1 d0,r1 r2 r3 d1,d0 d1 r3 r4 r5,t2 e0 e5 g2 r2,r2 g2 n2 r3,g2 e5 e6 m2,g2 m2 n2,r3 n2 v0,r4 r5 p0 p5,r3 r4 p5 v0,p0 p5 v1 c1,p5 v0 q2 x1 v1,v0 n2 q1 q2,n2 m2 q1,m2 e6 e7 e65 q1,q1 e65 s1,q1 s1 s15 q2,q2 s15 s2 x1,c1 v1 v15 c15,v1 x1 x15 v15,x1 s2 s25 x15,c15 v15 v2 c2,v15 x15 x3 v2,x15 s25 s3 x3`,
 [K('r2 r3 r4 r5',1.1)],{e0:1.6,e5:1,e6:1.2,e7:1.2,s3:1.2},{espelha:true,aba:7,fora:()=>[-1,.3,.2]});
const RT=[899,1062],RD=[-.789,-.615],RN=[-.615,.789],naRampa=p=>[p[2],(p[0]-RT[0])*RD[0]+(p[1]-RT[1])*RD[1]],fundo=-7,daRampa=(z,t,h=0)=>[RT[0]+RD[0]*t+RN[0]*h,RT[1]+RD[1]*t+RN[1]*h,z];
/* Janela em amêndoa, 176 x 82 mm */
const JP=contorno(dobra2([[0,24],[26,24.8],[50,29],[75,42],[88,54],[86,64],[70,77],[47,96],[25,105],[0,107]]),4),FORA=contorno(dobra2([[0,14],[28,15],[56,20],[84,34],[100,50],[98,66],[78,86],[52,106],[28,117],[0,119]]),4);
const noAnel=(l,g)=>{const c=[0,64],dx=Math.cos(g),dy=Math.sin(g);let m=null;for(let i=0;i<l.length;i++){const a=l[i],b=l[(i+1)%l.length],ex=b[0]-a[0],ey=b[1]-a[1],D0=dx*ey-dy*ex;if(Math.abs(D0)<1e-9)continue;const ax=a[0]-c[0],ay=a[1]-c[1],s=(ax*ey-ay*ex)/D0,u=(ax*dy-ay*dx)/D0;if(s>0&&u>=-1e-6&&u<=1+1e-6&&(!m||s>m))m=s}return [c[0]+m*dx,c[1]+m*dy]};
export function capaTras(){const m=trasInteira(),perto=(z,t)=>{let d=1e9,h=0;for(const v of m.v){const q=naRampa(v),e=(q[0]-z)**2+(q[1]-t)**2;if(e<d){d=e;h=(v[0]-RT[0])*RN[0]+(v[1]-RT[1])*RN[1]}}return h};
  const n=160,alto=Array.from({length:n},(_,i)=>perto(...noAnel(FORA,i/n*2*Math.PI))),lisa=i=>{let s=0;for(let k=-4;k<=4;k++)s+=alto[(i+k+n)%n];return s/9};
  const o=abre(m,p=>{const q=naRampa(p),h=(p[0]-RT[0])*RN[0]+(p[1]-RT[1])*RN[1];if(h<-30||q[1]>150)return 99;const d=distancia(q,FORA)[0];return dentro(q,FORA)?-d:d},[-RN[0],-RN[1],0],1.5);
  o.junta(grade((s,t)=>{const i=Math.round(t*n)%n,g=i/n*2*Math.PI,a=noAnel(FORA,g),b=noAnel(JP,g),k=1-(1-s)**1.7;return daRampa(mix(a[0],b[0],s),mix(a[1],b[1],s),mix(lisa(i)-.5,fundo,k))},12,n));
  /* fecho das pontas dos braços, em volta da manopla */
  const P=[[849,1025],[880,1032],[908,1031],[932,1018],[942,994],[940,976],[931,961],[908,956],[884,955],[866,957],[842,966],[824,980],[821,993],[828,1007]];
  for(const e of [-1,1])o.junta(grade((s,t)=>{const q=P[Math.round(t*P.length)%P.length];return [mix(883,q[0]-(q[0]-883)*.06,s),mix(994,q[1]-(q[1]-994)*.06,s),e*196]},4,P.length));return o}
export const mostrador=()=>{const n=JP.length,m=grade((s,t)=>{const p=JP[Math.round(t*n)%n];return daRampa(p[0]*s,mix(64,p[1],s),fundo+.3)},14,n);m.uv=m.v.map(p=>{const q=naRampa(p);return [(q[0]+92)/184,1-(q[1]-20)/92]});return m};
export const bordaMostrador=()=>tubo([...JP,JP[0]].map(p=>daRampa(p[0]*.985,mix(64,p[1],.985),fundo+1)),1,{lados:6,passo:4});
/* Plaquinha lisa embaixo do mostrador e os dois parafusos em cima */
export const selo=()=>placa([[-8,-8,1],[8,-8,1],[8,8,1],[-8,8,1]],0,2.4,{ch:.6}).move(p=>{const u=uni([-.9,.2,0]);return [789.5+p[1]*.35+u[0]*(p[2]+1),956+p[1]*.94+u[1]*(p[2]+1),p[0]]});
export const parafPainel=()=>junta(...[1,-1].map(s=>torno([879,1058.5,62*s],uni([-.45,.88,.12*s]),[[8,-8],[8,0],[6.6,1.4],[5,1.4],[4.4,-1],[0,-1]],26)),torno([838,846,0],uni([-1,.2,0]),[[9,-8],[9,.5],[7.4,1.4],[6,1.4],[5.6,-2],[0,-2]],26));

/* ---------- Para-lama dianteiro (gira): capa por cima e as abas que descem até a canela ---------- */
/* Pontos ajustados pelo contorno das fotos da peça solta. A = meio, S = topo, R = vinco que nasce na orelha e corre até a ponta, K e L = beirada de baixo */
export const paralamaD=()=>peca(`A0 1070,630,0;A1 1130,652,0;A2 1180,662,0;A3 1235,660,0;A4 1291,642,0;A5 1364,602,0;A6 1410,569,0;A7 1451,535,0;S0 1040,633,63;S1 1108,648,60;S2 1168,659,46;S3 1230,657,32;S4 1290,639,27;S5 1363,599,24;S6 1407,566,19;N1 1443,536,22;
  R0 1043,603,107;R1 1098,612,104;R2 1156,630,74;R3 1224,638,48;R4 1289,624,49;R5 1358,588,43;R6 1399,561,37;N2 1424,541,38;K0 1055,545,116;K1 1090,480,121;K2 1131,495,118;K3 1121,546,116;L1 1165,548,98;L2 1204,572,73;L3 1284,570,67;L4 1346,562,58;L5 1388,552,51`,
 'A0 S0 S1 A1,A1 S1 S2 A2,A2 S2 S3 A3,A3 S3 S4 A4,A4 S4 S5 A5,A5 S5 S6 A6,A6 S6 N1 A7,S0 R0 R1 S1,S1 R1 R2 S2,S2 R2 R3 S3,S3 R3 R4 S4,S4 R4 R5 S5,S5 R5 R6 S6,S6 R6 N2 N1,R0 K0 K3 R1,K0 K1 K2 K3,R1 K3 L1 R2,K3 K2 L1,R2 L1 L2 R3,R3 L2 L3 R4,R4 L3 L4 R5,R5 L4 L5 R6,R6 L5 N2',
 [K('R0 R1 R2',1.7),K('R2 R3',.8),K('R3 R4 R5',.25)],{K1:3,R0:1.4,K2:.8},{...FR,aba:6,fora:()=>[.3,1,.3]}).move(p=>{const z=Math.abs(p[2]);if(z<50||p[1]>612)return p;const g=(x,y,a,b)=>Math.exp(-(((p[0]-x)/a)**2)-((p[1]-y)/b)**2),d=2.5*g(1092,545,60,40)+3*g(1160,570,60,24);return [p[0],p[1],p[2]-Math.sign(p[2])*d]});

/* ---------- Banco ---------- */
export const bancoBiz=()=>banco({de:-164,ate:633,topo:alt([[-164,798],[-149,813],[-123,821],[-39,817],[63,803],[136,787],[196,766],[247,751],[299,746],[351,748],[426,751],[485,750],[523,740],[552,725],[597,683],[633,642]]),baixo:alt([[-164,790],[-67,751],[79,710],[228,672],[382,626],[475,600],[538,592],[576,604],[633,636]]),larg:curva([[-164,58],[-130,86],[-60,104],[40,112],[136,124],[256,128],[396,122],[500,102],[573,80],[610,60],[633,42]]),P:D,k:.32,frente:.05});

/* ---------- Lanterna: vermelha atrás, no meio, e a lente clara do pisca de cada lado ---------- */
const LT='c0 -278,772,0;c1 -270,749,0;c2 -222,704,0;c3 -157,649,0;u0 -266,772,22;a1 -244,758,46;p2 -205,718,62;l1 -163,685,72;l2 -119,651,84';
/* um fio menor que o vão da lateral, para não atravessar a pintura */
export const lanterna=()=>peca(LT,'c0 u0 a1 c1,c1 a1 p2 c2,c2 p2 l1 l2 c3',[],{l2:2,u0:1.5},{espelha:true,aba:5,fora:()=>[-1,-.2,.2]}).move(p=>[p[0]+1.5,p[1]-(p[1]>740?(p[1]-740)*.1:0),p[2]*.965]);
export const fundoLanterna=()=>{const X=curva([[655,-168],[704,-222],[749,-268],[768,-274]]),W=curva([[655,70],[685,63],[718,52],[745,38],[760,26]]);return grade((s,t)=>{const y=mix(756,662,s),q=mix(-1,1,t),w=W(y),fr=[0,.36,-.36].some(c=>Math.abs(q-c)<.03)?3:0;return [X(y)+14+16*q*q+.55*Math.abs((s*13)%1*2-1)+.45*Math.abs((t*18)%1*2-1)-fr,y+4,q*w]},104,144)};
const CL='a1 -244,758,46;m1 -160,735,86;d2 -69,703,124;d3 -109,679,114;l1 -163,685,72;p2 -205,718,62';
export const piscaT=()=>peca(CL+';h -150,714,92','a1 m1 h p2,m1 d2 d3 h,p2 h d3 l1',[],{a1:2.5,d2:2.2,l1:2,d3:1.4},{aba:5,fora:()=>[-.3,.2,1]});
export const fundoPiscaT=()=>{const f=pts(CL),A=beira([f.a1,f.m1,f.d2]),B=beira([f.a1,f.p2,f.l1,f.d3,f.d2]);return grade((s,t)=>{const p=na(A,t),q=na(B,t),g=Math.min(1,Math.min(s,1-s,t,1-t)*7)**.6,h=-2-g*(10+2.2*Math.abs((s*9)%1*2-1));return [mix(p[0],q[0],s)-h*.3,mix(p[1],q[1],s)+h*.2,mix(p[2],q[2],s)+h]},90,40)};
export const lampadaT=()=>torno([-150,712,84],[-.3,0,1],[[6,-6],[7,0],[8,6],[6,11],[0,13]],20);
export const bordaPiscaT=()=>{const f=pts(CL);return tubo(alisa(['a1','m1','d2','d3','l1','p2'].map(k=>f[k]),[2.5,0,2.2,1.4,2,0]),1.4,{lados:8,passo:5})};

/* ---------- Alças ---------- */
export const alca=()=>junta(...[1,-1].flatMap(s=>[tubo([[62,706,118],[60,708,146],[50,722,160],[28,746,163],[-10,765,158],[-56,775,144],[-84,774,126],[-97,760,108],[-100,752,92]].map(p=>[p[0],p[1],p[2]*s]),8,{lados:16,passo:6}),cil2([62,706,104*s],[62,706,124*s],14),cil2([-100,750,86*s],[-98,754,108*s],14)]));
const cil2=(a,b,r)=>torno(a,uni([b[0]-a[0],b[1]-a[1],b[2]-a[2]]),[[0,0],[r,0],[r,Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])],[r-2,Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])+2],[0,Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])+2]],26);

/* ---------- Para-lama traseiro com a placa e o refletor ---------- */
export const paralamaT=()=>peca(`a0 -150,640,0;a1 -150,638,56;b0 -178,604,0;b1 -174,604,80;c0 -226,523,0;c1 -219,523,74;d0 -281,430,0;d1 -274,430,59;e0 -349,350,0;e1 -345,351,26;e2 -334,362,38;f1 -316,368,42;p1 -150,596,90;p2 -198,520,84;g1 -224,430,68;h1 -157,500,90;i1 -84,574,96;j1 8,572,86;k1 -20,612,84;m0 -40,640,0;m1 -40,634,60`,
 'a0 a1 b1 b0,b0 b1 c1 c0,c0 c1 d1 d0,d0 d1 e2 e1 e0,e2 d1 f1,d1 c1 p2 g1 f1,c1 b1 p1 p2,p2 p1 h1 g1,p1 i1 h1,b1 a1 p1,p1 a1 k1 i1,i1 k1 j1,a0 m0 m1 a1,a1 m1 k1',
 [K('a1 b1 c1 d1 e2',2.2)],{e1:2.2,e2:2.2,j1:1.5},{espelha:true,aba:6,fora:()=>[-1,.2,.2]});
export const suporteLanterna=()=>junta(caixa([-150,644,0],[40,30,96],5));
export const refletorT=()=>junta(placa([[-38,-13,1],[38,-13,1],[36,13,1],[-36,13,1]],0,6,{ch:1.4}).move(p=>[-170-p[2]+p[1]*.3,644+p[1],p[0]]));
export const placaMoto=()=>tronco([-200,582,0],[-288,430,0],92,92,1.2,1.2);
/* Fechos escuros: miolo embaixo do banco e entre o protetor e o capô */
export const fundoRabeta=()=>grade((s,t)=>{const q=mix(-1,1,t),x=mix(-150,470,s),yt=curva([[-150,768],[-63,748],[103,708],[230,666],[382,618],[470,574]])(x),w=curva([[-150,68],[-63,95],[103,108],[382,100],[470,90]])(x);return [x,yt+14*(1-q*q),q*w]},30,20);
export const fechoFrente=()=>{const a=beira([[844,822,0],[872,836,62],[887,848,100],[898,850,134]]),b=beira([[985,886,0],[969,880,52],[936,867,102],[898,850,134]]);return grade((s,t)=>{const q=mix(-1,1,t),p=na(a,Math.abs(q)),r=na(b,Math.abs(q));return [0,1,2].map(c=>mix(p[c],r[c],s)*(c===2&&q<0?-1:1)-(c===1?4:0))},6,60)};
export const coluna=()=>torno([915,770,0],[.05,1,0],[[36,0],[36,40],[42,96],[38,130],[0,130]],40);

/* Manete do freio e chave da seta: saem da ponta da capa, junto das manoplas */
export const manete=()=>junta(tubo([[872,978,186],[888,980,214],[902,980,250],[900,976,300],[888,972,350],[880,970,378],[878,969,392]],q=>q>.97?7:mix(8,5.4,Math.min(1,q*1.5)),{lados:14,passo:5}),torno([878,969,390],[-.1,0,1],[[5,0],[8,3],[8,8],[5,11],[0,12]],16));
export const chaveSeta=()=>junta(...[1,-1].map(s=>caixa([834,964,184*s],[22,9,26],3)));
/* Miolo escuro que fecha a vista por dentro: embaixo do banco, em cima do motor e atrás do bico */
export const miolo=()=>junta(placa([[-120,716],[100,680],[300,628],[440,570],[500,540],[470,420],[430,300],[310,320],[285,420],[240,500],[150,566],[0,630],[-120,676]],-88,88,{ch:12,passo:18}),placa([[520,500],[590,470],[700,470],[716,430],[660,400],[560,400]],-58,58,{ch:14,passo:18}),placa([[940,790],[1000,790],[1050,740],[1080,690],[1000,560],[940,480],[910,520],[970,660]],-56,56,{ch:18,passo:18}));
/* Atrás da janela e do rasgo do protetor: a parte escura e os tubos do quadro que descem até o motor */
export const fundoJanela=()=>junta(placa([[700,450],[785,520],[870,540],[910,480],[890,380],[770,380],[700,410]],-50,50,{ch:12,passo:18}));
export const tubosQuadro=()=>junta(...[1,-1].flatMap(k=>[tubo([[905,640,34*k],[880,560,56*k],[850,480,68*k],[805,410,72*k],[745,360,70*k]],11,{lados:16,passo:8}),torno([842,456,66*k],[0,0,k],[[0,14],[7,14],[8,12],[12,11],[12,0]],24)]));
