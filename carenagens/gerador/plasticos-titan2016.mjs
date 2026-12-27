// Plásticos da CG 160 Titan de 2016 a 2021 refeitos pelas dobras. Pontos em mm, achados juntando as fotos das peças soltas com três fotos da moto (fotocg.mjs).
import {justa} from './plasticos-bros2013.mjs';
import {casco} from './casco.mjs';
import {cunha,fura,molduraLente,naChapa,queixo,uvLado} from './plasticos-titan160.mjs';
import {abaInterna} from './plasticos-titan160-2016.mjs';
import {cil,lim,mix,placa,suave} from './geo.mjs';
const v=(s,f)=>[s.split(' '),f];
/* ---------- Aba do tanque: peça única. Lâmina com a face saltada, a parte de baixo recolhida até o tanque e a garra do 160, que nasce da ponta da frente ---------- */
export const aba16=(o={})=>justa(`T 1096,676,184;e1 1062,727,191;e2 1029,772,200;U 995,811,209;e3 931,846,208;e4 865,878,211;e5 799,901,212;e6 735,913,205;R 660,908,190;
  h4 1056,718,204;h5 1021,762,214;Uh 987,797,222;h3 924,833,225;h2 858,863,228;h1 796,885,228;K1 744,886,220;
  m1 799,833,232;m2 855,787,233;K2 910,742,222;m3 959,720,214;m4 1008,698,206;V 1055,676,198;
  l1 684,869,193;l2 724,836,193;l3 769,806,193;l4 814,773,193;W 859,738,191;l5 881,731,195;N 901,723,200;n2 953,706,196;n1 1005,689,195;
  j1 1020,670,199;J 984,666,203;g1 939,679,204;g2 894,691,205;G 849,703,204;r1 871,640,197;E2 895,574,188;E1 928,546,177;Ea 920,555,181;
  q1 964,628,197;q2 942,592,189;t1 1063,668,190;t2 1030,662,193;J2 994,655,195;p1 973,622,189;p2 950,584,183`,
`T e1 h4,e1 e2 h5 h4,e2 U Uh h5,U e3 h3 Uh,e3 e4 h2 h3,e4 e5 h1 h2,e5 e6 K1 h1,e6 R K1,
  h1 K1 m1,h1 m1 m2 h2,h2 m2 K2 h3,h3 K2 m3 Uh,Uh m3 m4 h5,h5 m4 V h4,h4 V T,
  R l1 K1,l1 l2 K1,l2 l3 m1 K1,l3 l4 m2 m1,l4 W K2 m2,W l5 K2,l5 N K2,N n2 m3 K2,n2 n1 m4 m3,n1 V m4,
  N G g2 n2,n2 g2 g1 n1,n1 g1 J j1,n1 j1 V,
  J g1 q1,g1 g2 q2 q1,g2 G r1 q2,r1 E2 Ea q2,
  T t1 V,t1 t2 j1 V,t2 J2 J j1,J2 p1 q1 J,p1 p2 q2 q1,p2 E1 Ea q2,E1 E2 Ea`,
 {nivel:4,aba:10,fio:.9,fora:()=>[.05,.1,1],dobra:[0,0,-1],uv:uvLado,
  vincos:[v('K1 m1 m2 K2 m3 m4 V',1.9),v('V n1 n2 N',3),v('J g1 g2 G',2.8),v('V j1 J q1 q2 Ea',2.2),v('K1 h1 h2 h3 Uh h5 h4 T',.9)],
  cantos:{T:2.4,U:1.2,R:1,G:2.4,N:2.4,E1:2.2,E2:2,Ea:1.6,J2:2,V:2,J:1.6,K2:1,K1:.6,W:1.2},...o},['l5','h1','h2','h3','h4','h5','n1','n2']);
/* Moldura preta de trás da garra: a mesma de antes, recolhida onde a aba nova passa por cima dela */
export const abaInterna16=()=>abaInterna().move(([x,y,z])=>[x,y,z-20*suave(868,905,x)*suave(640,690,y)]);

/* ---------- Bolha: capa em escudo, com o vinco no meio e uma faceta em cada ponta; na frente a beirada salta em V por cima da língua, que desce até o vidro ---------- */
const sobe=11;
export function capaBolha(o={}){
  const P={P:[1073,1072,0],pa:[1074.5,1064.5,23],pb:[1074.5,1056,45],pc:[1072,1048.5,66],S:[1067,1041,86],S2:[1049,1027,94.5],L:[1046,1019.5,91],
    m0:[1124,1029,0],ma:[1120,1025.5,23],mb:[1108,1029,44],mc:[1099,1029.5,64],
    V:[1167.5,977,0],n1:[1149,987,20.5],N1:[1128.5,996,43],k1:[1113,1003,61],L1:[1097,1010,78],
    V2:[1167,970,0],w1:[1150.5,977,21.5],M:[1135,984.5,47],M1:[1093,1001.5,73],
    Vg:[1160,967,0],wg:[1145,973,21],Mg:[1130.5,980.5,46.5],t2:[1181,953,0],ta:[1172,955.5,18.5],q1:[1154,962.5,40.5],T:[1194.5,931.5,0],t1:[1186,935,17.5],Q:[1175.5,938,34]};
  return justa(P,`P pa ma m0,pa pb mb ma,pb pc mc mb,pc S L1 mc,m0 ma n1 V,ma mb N1 n1,mb mc k1 N1,mc L1 k1,S S2 L L1,
    V n1 w1 V2,n1 N1 M w1,N1 k1 M1 M,k1 L1 L M1,V2 w1 wg Vg,w1 M Mg wg,Vg wg ta t2,wg Mg q1 ta,t2 ta t1 T,ta q1 Q t1`,
   {nivel:4,espelha:true,meio:1.5,aba:6,fio:.8,fora:q=>[.3,1,0],
    vincos:[v('L1 k1 N1 n1 V',2.6),v('L M1 M w1 V2',2.6),v('Mg wg Vg',2.6),v('S L1',2.4),v('N1 mb',.8)],
    cantos:{P:1.4,S:2,S2:1.6,L:1.8,L1:1.6,M:2,Mg:9,Q:2,T:1.2,V:1.4,V2:1.4},...o},['ma','mb','mc','m0','ta','t2']);
}
/* o vidro das fotos do conjunto solto é mais estreito, principalmente embaixo, do que o desenhado para a Titan 2022 */
const estreita=p=>[p[0],p[1],p[2]*mix(.81,.945,lim((p[1]-785)/160))];
export const noFarol16=m=>m.move(p=>estreita([p[0],p[1]-6*lim((p[1]-785)/160),p[2]]));
export function bolha16(){
  const a=capaBolha();
  /* aba de dentro, atrás da capa: desce até o painel */
  a.junta(casco({pontos:{a0:[1068,1066,0],a1:[1066,1050,50],a2:[1060,1037,80],a3:[1042,1019,88],b0:[1040,1044,0],b1:[1036,1032,48],b2:[1028,1020,76],b3:[1012,1004,88]},faces:[['a0','a1','b1','b0'],['a1','a2','b2','b1'],['a2','a3','b3','b2']],vincos:[],cantos:{a3:9,b3:9},nivel:3,espelha:true,aba:3,fora:()=>[-1,.3,0]}));
  /* queixo: mais estreito e mais recolhido que o desenhado para a Titan 2022, com os braços por dentro da carenagem pintada */
  return a.junta(queixo().move(p=>[p[0]-6,p[1]+19,p[2]*.72]));
}
/* ---------- Lateral do farol: uma peça com um vinco comprido, que vai da ponta de trás à quina de baixo passando pelo furo do pisca, a asa de cima, um degrau abaixo, e o gancho ---------- */
export const FURO16=[1062,956,124];
export function lateralFarol16(o={}){
  const P={wL:[1043,1015.5,90],wM1:[1089.5,996.5,72],wM:[1131,978,46],wq:[1151,959.5,40],wQ:[1172,935,34],we:[1149,943.5,66],E:[1123,948.5,97.5],
    g1:[1105,977.5,98],g2:[1083,992.5,103],g3:[1060,1004,107.5],G4:[1035,1011.5,112],h1:[1108,964,100],h2:[1089,981,104.5],h3:[1063,995.5,108.5],D:[1023,1006,117],
    s1:[1108.5,961.5,103],s2:[1089,978.5,108],s3:[1062,993,112.5],Ds:[1022,1004,120.5],d1:[991,1011,121.5],R1:[961,1012,127],R2:[959,1005,128],
    c1:[1012,984.5,127],ca:[1040,968,126.5],O:[1062,956,125],cb:[1080,945,123],c2:[1098.5,930.5,119],cm:[1115,917,115],c3:[1130.5,903.5,110],c4:[1155,873.5,102],c5:[1169.5,838.5,95.5],cd:[1175,818,92.5],C9:[1178,800,90],
    ia:[1143,926,103],ib:[1167,896,97],ic:[1186,855,87.5],id:[1193,824,79],B:[1195,792,70],B3:[1181,786.5,76],
    b1:[1144,798,82],b2:[1109,810,93],T2:[1078,822.5,107],f1:[1145,806,92],f2:[1111,816.5,98.5],a1:[1100,832,104],N:[1123.5,844.5,99],x:[1149,842,98.5],
    u0:[1115,867,98],u1:[1101,878,98],u2:[1069,898.5,99],u3:[1036,915,103],u4:[1008,938,114],u5:[986,968.5,121.5]};
  /* larguras acertadas pela foto de frente do conjunto solto */
  for(const k in P)P[k][2]+=3*suave(925,965,P[k][1])*suave(1100,1070,P[k][0])-3*suave(890,840,P[k][1]);
  const m=justa(P,`wL wM1 g2 g3,wL g3 G4,wM1 wM g1 g2,wM wq g1,wq wQ we,wq we E g1,g1 E h1,g1 h1 h2 g2,g2 h2 h3 g3,g3 h3 D G4,
    h1 s1 s2 h2,h2 s2 s3 h3,h3 s3 Ds D,E s1 h1,
    R1 d1 c1 R2,d1 Ds ca c1,Ds s3 O ca,s3 s2 cb O,s2 s1 c2 cb,s1 E cm c2,E ia c3 cm,ia ib c4 c3,ib ic c5 c4,ic id cd c5,id B C9 cd,
    R2 c1 u5,c1 ca u4 u5,ca O u3 u4,O cb u2 u3,cb c2 u1 u2,c2 cm u0 u1,cm c3 N u0,c3 c4 x N,c4 c5 cd x,cd C9 f1 x,N x f1 a1,a1 f1 f2,a1 f2 T2,
    C9 B B3,f1 C9 B3 b1,f2 f1 b1 b2,T2 f2 b2`,
   {nivel:4,aba:7,fio:.9,fora:q=>[0,.15,1],dobra:[0,0,-1],uv:uvLado,
    vincos:[v('R2 c1 ca O cb c2 cm c3 c4 c5 cd C9',2.4),v('E g1 g2 g3 G4',1.7),v('E h1 h2 h3 D',3),v('E s1 s2 s3 Ds',2.4),v('C9 f1 f2 T2',2.2)],
    cantos:{wL:9,wM:2,wQ:9,E:1.6,G4:2,D:2,Ds:2,R1:2,R2:2,B:2,B3:1.6,C9:1.4,T2:2,N:1,wM1:.5},...o},['O','ca','cb','x']);
  return fura(m,FURO16,24.5,9);
}
/* moldura preta em volta do vidro: o cordão fino e a faixa que aparece entre o vidro e a carenagem pintada */
export function molduraFarol16(){
  const e=[[1107,945,104],[1134,908,103],[1168,873,99],[1186,836,94],[1194,801,87],[1207,774,76]],b=[[1152,943,68],[1185,908,71],[1206,871,69],[1215,834,66],[1215,794,60],[1212,770,48]],
    fila=(t,d)=>e.map((p,i)=>p.map((x,c)=>mix(x,b[i][c],t)+d[c])),pontos={},L=[fila(0,[-12,0,-2]),fila(0,[.5,0,1.4]),fila(.17,[1.2,0,1])];
  L.forEach((l,k)=>l.forEach((p,i)=>pontos['abc'[k]+i]=p));
  const faixa=casco({pontos,faces:[0,1,2,3,4].flatMap(i=>['ab','bc'].map(([p,q])=>[p+i,p+(i+1),q+(i+1),q+i])),vincos:[v('b0 b1 b2 b3 b4 b5',1.5)],cantos:{a0:9,b0:9,c0:9,a5:9,b5:9,c5:9},nivel:3,aba:0,fio:0,fora:()=>[0,0,1]});
  return noFarol16(molduraLente().junta(faixa).junta(faixa.espelhada()).move(p=>[p[0],p[1]+sobe,p[2]]));
}
/* o copo preto do pisca, que enche o furo da lateral, e o painel preto que fecha a janela entre a lateral e a bengala */
export const copoPisca16=()=>cil([FURO16[0],FURO16[1],96],[FURO16[0]+1,FURO16[1],140],24.8,48,22.5);
export const piscaNoFuro16=m=>m.move(p=>[p[0]-8,p[1]-6,p[2]]);
export const painelFarol16=()=>placa([[1129,850],[1122,872],[1092,894],[1040,920],[1006,950],[984,958],[1000,905],[1040,866],[1086,836]],-2,2,{passo:12,ch:1}).move(p=>[p[0],p[1],p[2]+93-(p[0]-1040)*.1]);

/* ---------- Tampa lateral: triângulo de quinas firmes atrás e braço comprido até a aba. No triângulo, a ponta de baixo salta por um degrau em cunha ---------- */
export function tampaLateral16(o={}){
  const m=justa(`e0 241,694,160;e1 296,686,163;e2 350,677,167;e3 405,667,173;n 460,659,184;s1 512,682,181;s2 567,706,171;e5 626,734,161;e6 698,731,157;e7 767,717,151;
    a0 241,679,165;a1 305,658,172;a2 368,638,178;a3 431,617,184;J 494,597,191;j1 549,619,188;j2 606,637,184;j3 665,655,178;j4 726,673,170;f1 793,674,156;
    b0 502,580,187;b1 557,605,184;b2 614,622,180;b3 674,639,172;b4 734,654,161;f2 796,652,146;v1 483,551,190;v2 476,508,188;o1 491,538,186;o2 482,498,184;P1 468,467,186;P2 474,460,180;
    r0 325,606,174;w1 377,574,181.5;w2 414,558,186;q1 450,539,189.5;x1 376,570,185;x2 411,549,192.5;q2 442,528,197.5;y1 459,503,189;z1 455,497,193;
    p3 244,660,160;l2 305,600,171;l1 366,539,184;p2 426,479,194`,
   `e0 e1 a1 a0,e1 e2 a2 a1,e2 e3 a3 a2,e3 n J a3,n s1 j1 J,s1 s2 j2 j1,s2 e5 j3 j2,e5 j4 j3,e5 e6 j4,e6 e7 f1 j4,
    J j1 b1 b0,j1 j2 b2 b1,j2 j3 b3 b2,j3 j4 b4 b3,j4 f1 f2 b4,J b0 o1 v1,v1 o1 o2 v2,v2 o2 P2 P1,
    a0 r0 l2 p3,a0 a1 r0,a1 a2 w1 r0,a2 a3 w2 w1,a3 J q1 w2,J v1 q1,v1 v2 y1 q1,v2 P1 y1,
    r0 w1 x1,w1 w2 x2 x1,w2 q1 q2 x2,q1 y1 z1 q2,y1 P1 z1,r0 x1 l1 l2,x1 x2 p2 l1,x2 q2 z1 p2,z1 P1 p2`,
   {nivel:4,aba:7,fio:.8,fora:()=>[0,0,1],uv:uvLado,
    vincos:[v('a0 a1 a2 a3 J',2.6),v('J j1 j2 j3 j4 f1',3),v('J v1 v2 P1',3.2),v('r0 w1 w2 q1 y1 P1',2.8),v('r0 x1 x2 q2 z1 P1',2.8),v('e5 j4',1.6),v('n J',1.2),v('b0 o1',.6)],
    cantos:{e0:3,a0:3,p3:1.6,P1:4,P2:3,p2:2.2,J:2,e7:3,f1:3,f2:3,q1:1.2,q2:1.2,r0:4,n:.4,e5:.8},...o},['x1','x2','w1','w2']);
  /* aba lisa de cima, que entra debaixo do banco */
  return m.junta(casco({pontos:{a:[242,709,146],b:[320,694,151],c:[394,680,158],d:[404,660,170],e:[322,676,163],f:[242,690,156]},faces:[['a','b','e','f'],['b','c','d','e']],vincos:[],cantos:{a:3,c:1.6,d:9,f:9},nivel:3,aba:3,fio:.6,fora:()=>[0,0,1],uv:uvLado}));
}
/* ---------- Tampa preta de baixo (83541-KVS-J20): o painel curvo de trás, a chapa com o losango em relevo, o rebaixo onde a tampa lateral encosta e a caixa do lado do cilindro ---------- */
export function tampaBaixo16(o={}){
  const m=justa(`pr 244,651,147;pb 205,607,100;b1 240,553,106;b2 272,512,112;b3 306,466,118;b4 326,456,126;pc 351,459,146;r1 279,583,152;r2 310,527,155;r3 337,474,157;m1 257,567,138;m2 290,519,141;m3 321,465,143;
    s0 250,646,146;s1 285,588,147;s2 318,533,150;s3 347,482,153;s4 366,456,152;d1 259,637,150;da 292,583,154;db 323,532,158;d4 353,484,160;d3 387,473,166;d2 372,522,167;dm 314,580,159;
    e1 272,623,154;ea 299,580,158;eb 329,533,162.5;e4 357,488,164.5;e3 379,480,170;e2 366,522,171;em 317,574,163;
    c0 252,651,149;c01 312,589,158;c1 374,528,167;c2 425,478,173;c3 472,459,177;c4 492,566,182;g0 256,655,145;g01 316,593,153;g1 378,533,161;g2 427,484,167;g3 466,465,171;g4 486,566,177;
    t0 266,661,143;t1 300,634,147;t2 372,560,157;t3 438,498,165;t4 453,498,167;t5 463,531,170;t6 472,568,174;t7 478,590,176;t8 494,610,177;t9 548,630,176;t10 606,641,174;
    h1 497,570,180;hb 501,591,178;hm 551,606,178;h2 603,620,177;h4 535,518,174;B1 502,572,187;Bb 506,586,187;Bm 555,600,187;B2 604,613,186;B3 616,554,190;B4 540,520,177;
    k0 522,577,188;k1 588,563,189;l0 523,573,190.5;F1 655,627,146;F2 653,575,120;
    p0 528,515,176;p4 507,463,178;p1 485,414,176;q0 538,513,166;q4 514,463,166;q1 492,407,162;q5 446,426,167;q2 406,443,161;q3 377,452,154;
    Bi 604,612,66;Fi 655,626,64;Gi 653,574,64;Ci 616,555,64;Di 542,518,64`,
   `pr pb m1 r1,pb b1 m1,b1 b2 m2 m1,b2 b3 m3 m2,b3 b4 m3,b4 pc r3 m3,r1 m1 m2 r2,r2 m2 m3 r3,pr r1 s1 s0,r1 r2 s2 s1,r2 r3 s3 s2,r3 pc s4 s3,
    s0 d1 c0,s0 s1 da d1,s1 s2 db da,s2 s3 d4 db,s3 s4 d3 d4,s4 q3 q2 d3,pc q3 s4,d1 e1 ea da,da ea eb db,db eb e4 d4,d4 e4 e3 d3,d3 e3 e2 d2,d2 e2 em dm,dm em e1 d1,e1 em ea,em e2 eb ea,e2 e3 e4 eb,
    c0 c01 dm d1,c01 c1 d2 dm,c1 c2 d3 d2,c2 q2 d3,c2 c3 q5 q2,c3 p1 q5,c4 p4 p1 c3,c4 p0 p4,c4 h1 h4 p0,
    c0 c01 g01 g0,c01 c1 g1 g01,c1 c2 g2 g1,c2 c3 g3 g2,c3 c4 g4 g3,c4 h1 g4,g0 g01 t1 t0,g01 g1 t2 t1,g1 g2 t3 t2,g2 g3 t4 t3,g3 t5 t4,g3 g4 t6 t5,g4 h1 t7 t6,h1 hb t8 t7,hb hm t9 t8,hm h2 t10 t9,
    h1 B1 Bb hb,hb Bb Bm hm,hm Bm B2 h2,h1 h4 B4 B1,Bb Bm k1 k0,Bm B2 k1,B2 B3 k1,B1 Bb k0,B1 k0 l0,k0 k1 l0,l0 k1 B3 B4,B1 l0 B4,B2 F1 F2 B3,
    B2 F1 Fi Bi,F1 F2 Gi Fi,F2 B3 Ci Gi,B3 B4 Di Ci,p0 p4 q4 q0,p4 p1 q1 q4,p1 q5 q1,h4 B4 q0 p0`,
   {nivel:3,aba:5,fio:.8,fora:()=>[0,0,1],
    vincos:[v('pr r1 r2 r3 pc',2.6),v('s0 s1 s2 s3 s4',2.6),v('d1 da db d4 d3 d2 dm d1',2.8),v('e1 ea eb e4 e3 e2 em e1',2.8),v('c0 c01 c1 c2 c3 c4 h1',3),v('g0 g01 g1 g2 g3 g4',3),v('h1 hb hm h2',3),v('h1 h4',3),v('B1 Bb Bm B2 B3 B4 B1',2.6),v('k0 k1 l0',4),v('k0 l0',4),v('B1 k0',1),v('B2 F1 F2 B3',2.6),v('F1 Fi',2),v('F2 Gi',2),v('B3 Ci',2),v('B4 Di',2),v('p0 p4 p1',2.4),v('pb m1 m2 m3 b4',.3)],
    cantos:{pr:4,pb:3,pc:1.4,t0:3,t10:4,t4:1.5,q1:4,c3:4,g3:4,d2:3,d3:4,d4:4,d1:4,e1:4,e2:3,e3:4,e4:4,B2:3,B3:2,B4:3,B1:1.4,F1:3,F2:3,k0:4,k1:4,l0:4,Bi:9,Fi:9,Gi:9,Ci:9,Di:9,q0:3},...o},['m1','m2','m3','l0','k0','k1']);
  /* duas setas no losango e as aletas da caixa */
  for(const q of [[[327,531,0],[368,522,3],[367,515,3],[340,522,0]],[[295,592,0],[318,585,2.4],[319,580,2.4],[303,586,0]]])m.junta(cunha(m,q,1.5));
  for(const t of [0,1,2])m.junta(cunha(m,[[618-t*-1,612-15*t,0],[649,617-15*t,5],[649,612-15*t,5],[622,604-15*t,0]],1.2));
  return m;
}
/* furos da tampa de baixo: dois de parafuso, duas janelas de encaixe e o rasgo da caixa (este com o parafuso no fundo) */
export function furosBaixo16(m){
  const z=(x,y)=>naChapa(m,[x,y,0]),disco=(x,y,r)=>cil([x,y,z(x,y)-2],[x,y,z(x,y)+.5],r,28),a=disco(454,483,4.5);
  a.junta(disco(270,654,4.5));
  a.junta(placa([[517,569],[521,571.5],[526,569],[538,541],[536.5,537.5],[532,538]],-.6,.5,{passo:4,ch:0}).move(p=>[p[0],p[1],p[2]+z(p[0],p[1])]));a.junta(disco(581,628,4.5));
  for(const [x,y,g] of [[485,546,.2],[347,557,-.8]]){const c=Math.cos(g),s=Math.sin(g);a.junta(placa([[-6,-4],[6,-4],[6,4],[-6,4]].map(([p,q])=>[x+p*c-q*s,y+p*s+q*c]),-.6,.5,{passo:4,ch:0}).move(p=>[p[0],p[1],p[2]+z(x,y)]))}
  return a;
}
