// Plásticos pintados só da Bros 150 de 2013 e 2014. Pontos em mm, achados juntando sete fotos da peça solta com duas da moto.
import {casco} from './casco.mjs';
const le=s=>Object.fromEntries(s.trim().split(/\s*;\s*/).map(t=>{const [n,q]=t.trim().split(/\s+/);return [n,q.split(',').map(Number)]}));
const lados=s=>s.trim().split(/\s*,\s*/).map(f=>f.split(' '));
const v=(s,f)=>[s.split(' '),f];
/* O computador alisa a gaiola e a superfície encolhe: os pontos são empurrados até a peça lisa passar por cima das medidas */
export function justa(p,f,o,livres=[],voltas=4){
  const alvo=le(p),faces=lados(f),pontos=structuredClone(alvo),nomes=Object.keys(alvo);
  for(let i=0;i<voltas;i++){const b=casco({pontos,faces,...o,nivel:3}).base;nomes.forEach((n,k)=>{if(!livres.includes(n))for(let c=0;c<3;c++)pontos[n][c]+=(alvo[n][c]-b[k][c])*.8})}
  return casco({pontos,faces,...o});
}
/* Aba do tanque: asa de cima abaulada, plano do meio, vale fundo que sai da ponta da frente, painel de baixo e braço de trás rebaixado */
export const aba13=(o={})=>justa(`T 683,933,122;u1 724,950,133;u2 776,961,142;C 846,962,150;u3 922,914,172;u4 997,860,174;D 1058,808,166;N 1082,769,161;F 1045,786,182;
  a 733,922,146;A0 791,900,183;A1 857,878,195;A2 920,850,198;A3 983,819,194;d0 730,943,143;d1 787,940,167;d2 860,933,183;d3 931,892,194;d4 1000,850,190;
  l1 735,911,132;l2 791,886,155;l3 851,852,159;I 910,806,155;v1 954,802,168;v2 999,795,177;y1 1009,785,183;y2 967,781,184;P 928,771,181;y3 901,741,165;y4 875,708,148;q 851,676,127;
  e3 879,752,138;e4 856,716,125;w1 840,792,139;S2 769,778,120;S1 748,778,114;w2 705,759,108;R 662,735,100;x1 724,713,99;x2 784,697,104;Q 839,673,108;xr 676,735,107;xa 727,721,111;xb 787,706,116;n1 780,738,122;n2 736,744,115;
  x3 852,635,99;B 864,597,88;xc 863,638,117;b 871,607,101;z1 917,646,104;z2 969,692,123;G 1022,735,146;k1 1015,766,170;k2 966,742,165;k3 921,707,146;k4 888,664,125`,
 `T u1 d0,T d0 a,u1 u2 d1 d0,d0 d1 A0 a,u2 C d2 d1,d1 d2 A1 A0,C u3 d3 d2,d2 d3 A2 A1,u3 u4 d4 d3,d3 d4 A3 A2,u4 D F d4,d4 F A3,D N F,
  T a l1,a A0 l2 l1,A0 A1 l3 l2,A1 A2 I l3,A2 A3 v1 I,A3 F v2 v1,F v2 y1,v2 v1 y2 y1,v1 I P y2,
  I P y3 e3,y3 y4 e4 e3,y4 q e4,I e3 w1,w1 e3 e4 n1,w1 n1 S2,S2 n1 n2 S1,S1 n2 w2,w2 n2 xa xr,w2 xr R,n2 n1 xb xa,n1 e4 q xb,R xr xa x1,xa xb x2 x1,xb q Q x2,q Q x3 xc,xc x3 B b,
  F y1 k1,N F k1 G,y1 y2 k2 k1,y2 P k2,P y3 k3 k2,y3 y4 k4 k3,y4 q xc k4,k1 k2 z2 G,k2 k3 z1 z2,k3 k4 z1,k4 xc b z1,b B z1`,
 {nivel:4,aba:7,fio:.9,fora:()=>[.1,.15,1],vincos:[v('A0 A1 A2 A3 F',2.4),v('a A0',.8),v('F v2 v1 I',2),v('F y1 y2 P y3 y4 q',2.6),v('I e3 e4 q',.8),v('xr xa xb q xc b',1.4)],
  cantos:{T:1.4,F:2.4,N:1.2,D:.8,C:.6,I:1.2,R:1.2,B:1.6,b:1,Q:.4,q:1.6,P:1,S1:.8,S2:.8},...o},['e3','e4','n1','n2','k1','k2','k3','k4','d0']);
/* Frente do farol: cúpula inteira, sem vinco no meio, beira de baixo em curva e pernas finas com a dobra ao comprido */
export const bico13=(o={})=>justa(`M 1056,1118,0;t1 1028,1121,53;T 994,1126,107;m1 1091,1099,0;a1 1075,1099,50;a2 1040,1098,99;m2 1122,1075,0;c1 1108,1076,49;c2 1075,1071,95;m3 1151,1046,0;d1 1136,1046,45;d2 1107,1046,83;B 1175,1015,0;b1 1156,1017,41;b2 1130,1024,76;O 1103,1030,105;
  e0 1010,1096,120;e1 1029,1064,134;e2 1050,1030,137;E 1068,997,133;s2 1062,1056,120;s3 1086,1012,121;V 1055,979,123;W 1000,997,108;k1 1136,977,93;k2 1162,931,72;Ka 1174,877,55;Kb 1150,874,58;g1 1086,973,121;g2 1135,930,88;w1 1055,946,97;w2 1108,914,76`,
 `M t1 a1 m1,t1 T a2 a1,m1 a1 c1 m2,a1 a2 c2 c1,m2 c1 d1 m3,c1 c2 d2 d1,m3 d1 b1 B,d1 d2 b2 b1,T e0 a2,e0 e1 s2 a2,a2 s2 c2,c2 s2 O d2,d2 O b2,e1 e2 s3 s2,s2 s3 O,e2 E V s3,O k1 g1 s3,s3 V g1,V W w1 g1,k1 k2 g2 g1,g1 g2 w2 w1,k2 Ka Kb g2,g2 Kb w2`,
 {espelha:true,nivel:4,aba:5,fio:.8,fora:()=>[1,.4,.2],vincos:[v('T a2 s2',.7),v('W g1',.6),v('g1 g2 Kb',.9)],cantos:{T:1.4,W:1.8,Ka:1.6,Kb:1.4,E:1,V:1,O:.5},...o},['g1','g2','s2','s3']);
