// Plásticos da CG 160 Titan de 2016 a 2021 refeitos pelas dobras. Pontos em mm, achados juntando as fotos das peças soltas com três fotos da moto (fotocg.mjs).
import {justa} from './plasticos-bros2013.mjs';
import {casco} from './casco.mjs';
import {cunha,fura,linhas,molduraLente,naChapa,queixo,seq,uvLado} from './plasticos-titan160.mjs';
import {abaInterna,tanque,uvTanque} from './plasticos-titan160-2016.mjs';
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
  const m=justa(`e0 241,694,160;e1 296,686,163;e2 350,677,167;e3 405,667,173;n 460,659,184;s1 512,682,181;s2 567,706,171;e5 626,734,161;e6 710,729,157;e7 794,708,147;
    a0 241,679,165;a1 305,658,172;a2 368,638,178;a3 431,617,184;J 494,597,191;j1 549,619,188;j2 606,637,184;j3 665,655,178;j4 738,672,168;f1 818,666,152;
    b0 502,580,187;b1 557,605,184;b2 614,622,180;b3 674,639,172;b4 746,653,159;f2 820,645,142;v1 483,551,190;v2 476,508,188;o1 491,538,186;o2 482,498,184;P1 468,467,186;P2 474,460,180;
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

/* ---------- Rabeta: lâmina com o vinco de cima corrido, a aba de dentro debaixo do banco e, na frente, dois braços com o recorte em V no meio ---------- */
export function rabeta16(o={}){
  const m=justa(`k0 -266,867,83;k1 -213,847,99;k2 -163,827,111;k3 -118,808,121;k4 -79,793,135;k5 -44,787,155;k6 60,753,175;k7 170,716,186;
  i0 -256,860,79;i1 -213,844,91;i2 -163,824,98;i3 -118,805,108;i4 -58,788,113;i5 -30,783,129;i6 60,755,145;i7 174,716,158;
  t4 -32,777,84;t5 -8,771,97;t6 70,746,119;t7 214,697,135;
  j0 -257,860,85;j1 -200,834,97;j2 -144,808,109;j3 -91,782,121;j4 -40,757,131;X 8,734,141;
  n0 23,736,157;n1 75,724,163;n2 126,711,169;n3 178,698,179;
  b0 -248,844,82;b1 -185,806,94;b2 -123,770,108;b3 -65,733,115;b4 -15,688,102;b5 14,668,121;b6 50,655,151;b7 80,658,174;W 110,665,190;m 65,701,171`,
 `i0 i1 k1 k0,i1 i2 k2 k1,i2 i3 k3 k2,i3 i4 k4 k3,i4 i5 k5 k4,i5 i6 k6 k5,i6 i7 k7 k6,t4 t5 i5 i4,t5 t6 i6 i5,t6 t7 i7 i6,
  k0 k1 j1 j0,k1 k2 j2 j1,k2 k3 j3 j2,k3 k4 j4 j3,k4 k5 X j4,k5 n0 X,k5 k6 n1 n0,k6 k7 n3 n2,k6 n2 n1,
  j0 j1 b1 b0,j1 j2 b2 b1,j2 j3 b3 b2,j3 j4 b4 b3,j4 X b5 b4,X n0 m b5,m W b7,m b7 b6 b5`,
 {nivel:4,aba:7,fio:.9,fora:()=>[0,.35,1],dobra:[0,-.2,-1],uv:uvLado,
  vincos:[v('k0 k1 k2 k3 k4 k5 k6 k7',2.8),v('j0 j1 j2 j3 j4 X',2),v('X n0',2),v('X b5',.8),v('i4 i5 i6 i7',1.6)],
  cantos:{k0:3,i0:9,b0:2,j0:1,n0:5,W:7,k7:2.4,i7:9,n3:2.4,t4:9,t7:9,i4:3,b4:.5},...o},['j1','j2','j3','m']);
  /* presilha de dentro, perto da ponta de trás */
  return m.junta(casco({pontos:{a:[-190,835,92],b:[-124,807,106],c:[-150,818,69],d:[-181,830,66],e:[-150,806,69],f:[-181,817,66]},faces:[['a','b','c','d'],['d','c','e','f']],vincos:[[['d','c'],3]],cantos:{a:9,b:9,c:9,d:9,e:9,f:9},nivel:2,aba:2,fio:.4,fora:()=>[0,1,0],uv:uvLado}));
}
/* Peça do meio, em cima da lanterna: tampo com as duas bordas chanfradas, faixa da frente que desce para baixo do banco e as duas orelhas de parafuso */
export function rabetaCentral16(){
  const g=linhas({c:[[-341,899,0],[-300,895,0],[-228,889,0],[-200,879,0],[-196,869,0]],a:[[-337,898.6,26],[-298,894.5,31],[-222,888.5,36],[-190,878,42],[-185,868,42]],b:[[-324,897,46],[-292,892.5,52],[-209,886,62],[-176,873,74],[-170,863,74]],d:[[-321,892,50],[-290,877.5,64],[-216,863,77],[-162,854,84],[-157,846,83]]});
  const m=casco({...g,vincos:[[seq('b',0,3),2.4],[['c2','a2','b2'],2.2],[['c3','a3','b3','d3'],2.6]],cantos:{d0:2,b0:1.6,d4:9},nivel:3,espelha:true,meio:.4,aba:6,fora:()=>[0,1,0]});
  const orelha=[];for(let i=0;i<=20;i++){const t=-Math.PI/2+Math.PI*i/20;orelha.push([-150+10.5*Math.cos(t),10.5*Math.sin(t)])}orelha.push([-186,10.5],[-186,-10.5]);
  for(const s of [1,-1])m.junta(placa(orelha,0,3,{ch:.6}).move(([x,y,z])=>[x,856+z-(x+150)*.12,s*(66+y)]));
  return m;
}
export const furosCentral16=()=>{const m=()=>placa(Array.from({length:28},(_,i)=>[7.2*Math.cos(i*Math.PI/14),7.2*Math.sin(i*Math.PI/14)]),0,.5,{ch:0}),p=s=>m().move(([x,y,z])=>[x-150,859.2+z-x*.12,s*(66+y)]);return p(1).junta(p(-1))};
/* rebaixo raso perto da ponta */
export const rebaixoCentral16=()=>placa([[-36,-7],[33,-7],[36,-4],[36,4],[33,7],[-36,7]],0,.5,{passo:4,ch:.2}).move(([z,x,h])=>[-311+x,896.4-x*.1-Math.abs(z)*.03+h,z]);
/* a carcaça da lanterna acompanha a rabeta, que atrás é mais estreita */
export const carcaca16=m=>m.move(([x,y,z])=>[x,y,z*mix(1,mix(.8,.64,suave(-190,-20,x)),Math.max(suave(838,872,y),suave(-300,-212,x)))]);
export const janela16=m=>m.move(([x,y,z])=>[x,y,z-Math.sign(z)*28*(1-suave(40,130,x))]);

/* chapa preta debaixo do banco, que fecha a vista entre ele e a rabeta */
export const fundoBanco16=()=>placa([[-150,848],[-20,803],[90,762],[190,730],[190,706],[90,722],[-20,768],[-150,815]],-62,62,{ch:8});

/* ---------- Tanque: a quina do ombro (R) sobe do banco até a ponta de trás da aba; ali ela se abre em duas, a de cima (P) e a de baixo (Q), com o fundo que a aba cobre no meio. Embaixo, a dobra da borda (B e E) ---------- */
/* o adesivo foi desenhado sobre a chapa antiga vista de lado: cada ponto do lado pega o lugar que tinha nela, para as linhas continuarem retas na foto */
const uvTanque16=m=>{const a=tanque().corpo;a.t=a.t.filter(([i])=>a.v[i][2]>30);return m.v.map(p=>{const z=Math.abs(p[2]),q=uvTanque(p),k=suave(.36,.54,Math.atan2(z,p[1]-720));if(!k)return q;const y=lim(p[1],690,960),h=naChapa(a,[lim(p[0],455,880),y]);return Number.isFinite(h)?[q[0],mix(q[1],uvTanque([p[0],y,Math.sign(p[2])*h])[1],k)]:q})};
export function tanque16(o={}){
  const P=`c0 424,760,0;c1 471,843,0;c2 511,892,0;c3 562,925,0;c4 619,951,0;c5 687,975,0;c6 756,971,0;c7 818,958,0;c8 851,932,0;c9 880,893,0;ca 904,864,0;
  p0 426,759,44;p1 470,842,46;p2 511,891,62;p3 561,924,74;p4 617,950,80;p5 682,973,82;p6 750,969,82;p7 811,957,78;p8 843,931,75;p9 872,892,68;pa 897,862,56;
  h1 473,831,92;h2 516,876,94;h3 565,908,97;h4 617,932,106;h5 676,948,112;h6 738,944,108;h7 800,928,104;h8 836,905,103;h9 866,874,94;ha 890,850,80;
  r0 411,688,146;r1 446,742,138;r2 482,806,122;r3 522,858,113;r4 560,893,115;r5 594,910,128;r6 630,914,150;X 662,906,176;
  P1 706,909,172;P2 750,904,158;P3 790,894,143;P4 832,878,126;P5 878,848,102;
  u1 704,900,182;u2 750,895,185;u3 798,882,186;u4 848,860,177;u5 888,836,130;
  w1 712,880,171;w2 756,864,170;w3 799,845,168;w4 844,824,160;w5 888,806,124;
  q1 696,860,177;q2 738,824,177;q3 786,797,178;q4 834,777,166;q5 884,770,126;
  l1 690,832,164;l2 738,801,165;l3 787,777,167;l4 834,760,154;l5 886,752,116;
  s1 452,722,149;s2 492,760,149;s3 538,800,146;s4 584,832,149;s5 632,848,157;s6 668,848,167;
  b1 447,687,157;b2 493,694,159;b3 552,723,160;b4 598,747,161;b5 640,762,162;b6 682,759,163;b7 718,751,163;b8 752,741,162;b9 787,731,156;ba 841,719,132;bb 890,722,98;
  e0 402,674,142;e1 463,664,158;e2 502,674,160;e3 552,697,161;e4 602,720,162;e5 653,738,163;e6 690,734,163;e7 725,726,163;e8 758,718,161;e9 795,708,154;ea 846,697,129;eb 892,701,94;
  i0 408,672,104;i1 463,661,118;i2 502,671,120;i3 552,694,121;i4 602,717,122;i5 653,735,123;i6 690,731,123;i7 725,723,123;i8 758,715,121;i9 795,705,114;ia 844,695,94;ib 886,700,66;
  f0 903,846,0;f1 903,844,38;f2 899,832,56;f3 892,828,74;f4 895,803,76;f5 896,768,92;f6 896,749,86;f7 896,722,72;f8 897,820,104`;
  const pontos=Object.fromEntries(P.split(';').map(s=>{const [n,q]=s.trim().split(' ');return [n,q.split(',').map(Number)]})),D='0123456789ab',faces=[],
    tira=(a,b)=>{for(let i=1;i<a.length;i++)faces.push([...new Set([a[i-1],a[i],b[i],b[i-1]])])},l=(k,a,z)=>[...D].slice(a,z+1).map(d=>k+d),
    S=['r1','r2','r3','r4','r5','r6','X','P1','P2','P3','P4','P5'];
  tira(l('c',0,10),l('p',0,10));tira(l('p',1,10),l('h',1,10));faces.push(['p0','p1','h1','r1'],['p0','r1','r0'],['h1','r2','r1']);
  tira(['h1','h2','h3','h4','h5','h6','h7','h8','h9','ha'],['r2','r3','r4','r5','r6','P1','P2','P3','P4','P5'].map((n,i)=>n));
  faces.push(['r6','X','P1']);
  tira(['X','P1','P2','P3','P4','P5'],['X','u1','u2','u3','u4','u5']);tira(['X','u1','u2','u3','u4','u5'],['X','w1','w2','w3','w4','w5']);tira(['X','w1','w2','w3','w4','w5'],['X','q1','q2','q3','q4','q5']);
  tira(['r0','r1','r2','r3','r4','r5','r6'],['r0','s1','s2','s3','s4','s5','s6']);faces.push(['r6','X','q1','s6'],['s6','q1','l1']);
  tira(l('q',1,5),l('l',1,5));
  tira(['r0','s1','s2','s3','s4','s5','s6','l1','l2','l3','l4','l5'],['r0','b1','b2','b3','b4','b5','b6','b7','b8','b9','ba','bb']);
  const B=['r0',...l('b',1,11)];tira(B,l('e',0,11));tira(l('e',0,11),l('i',0,11));
  tira(['ca','pa','ha','P5','u5','w5','q5','l5','bb'],['f0','f1','f2','f3','f8','f4','f5','f6','f7']);
  const m=casco({pontos,faces:faces.filter(f=>f.length>2),vincos:[[S.slice(0,7),2.2],[S.slice(6),1.9],[['X','u1','u2','u3','u4','u5'],1.1],[['X','q1','q2','q3','q4','q5'],2.4],[l('l',1,5),1.6],[B,2.2],[l('e',0,11),2.6],[l('p',4,9),1.1],[['r0','r1'],1.6],[['c8','p8','h8'],.8]],cantos:{r0:2.4,X:1.4,P5:2,f7:9,e0:2,eb:9,ib:9,i0:9},
    nivel:4,espelha:true,aba:3,fio:0,fora:p=>[p[0]-670,p[1]-800,p[2]],uv:uvTanque,...o});m.uv=uvTanque16(m);return m;
}
