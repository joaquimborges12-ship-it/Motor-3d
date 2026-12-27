// Plásticos da CG 160 Titan de 2016 a 2021 refeitos pelas dobras. Pontos em mm, achados juntando as fotos das peças soltas com três fotos da moto (fotocg.mjs).
import {justa} from './plasticos-bros2013.mjs';
import {uvLado} from './plasticos-titan160.mjs';
import {abaInterna} from './plasticos-titan160-2016.mjs';
import {suave} from './geo.mjs';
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
