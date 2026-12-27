// Plásticos da CG 160 Titan de 2016 a 2021 refeitos pelas dobras. Pontos em mm, achados juntando as fotos das peças soltas com três fotos da moto (fotocg.mjs).
import {justa} from './plasticos-bros2013.mjs';
import {casco} from './casco.mjs';
import {fura,molduraLente,queixo,uvLado} from './plasticos-titan160.mjs';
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
