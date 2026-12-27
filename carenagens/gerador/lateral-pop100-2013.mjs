// Lateral da Pop 100 de 2013 a 2015 (61405 e 61406), em mm na moto montada: uma peça só, da ponta do farol até embaixo do banco.
// Os pontos saíram do cruzamento de cinco fotos da peça solta com a foto de estúdio da moto, com a câmera de cada foto achada junto.
import {Malha,placa,torno} from './geo.mjs';
import {casco} from './casco.mjs';
import {furoPescoco} from './plasticos-pop100-2007.mjs';
const J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m};
const seq=(k,a,b)=>Array.from({length:b-a+1},(_,i)=>k+(a+i));
const pts=s=>Object.fromEntries(s.trim().split(/\s*;\s*/).map(t=>{const [n,q]=t.trim().split(/\s+/);return [n,q.split(',').map(Number)]}));
/* F beira do farol, g primeira dobra, y degrau vivo e m dobra larga ao lado dele; q borda de cima do pescoço, i, p e w rebaixo do parafuso;
   aU e aL a faixa em diagonal do pescoço até a quina de baixo, rL e rR a faceta que abre para baixo, b dobra mole e l beira de baixo;
   e beira de cima debaixo do banco, k quina comprida da asa, u chanfro e d beira de baixo da asa. */
const PONTOS=pts(`
   F0 1033,910,104; F1 1057,893,105; F2 1082,866,98; F3 1103,836,88; F4 1120,809,79; F5 1135,780,71; F6 1146,747,72; t1 1040,887,135; g0 1034,864,137;
   g1 1069,834,134; g2 1100,806,126; g3 1116,772,88; t2 989,840,114; y0 944,819,93; y1 978,818,123; y2 1015,805,125; y3 1054,783,114; y4 1094,756,89;
   y5 1135,732,77; X 1152,704,71; m0 916,783,119; m1 985,780,160; m2 1028,759,152; m3 1071,736,134; m4 1108,714,104; q1 894,783,96; q2 862,764,86;
   q3 816,718,87; q4 781,678,98; aU0 756,650,101; aU1 752,593,113; aU2 742,519,110; aU3 733,475,99; aL0 797,649,135; aL1 774,584,128; aL2 758,524,120;
   aL3 743,467,108; p1 848,685,133; p2 906,718,141; p3 947,737,142; w1 946,746,138; i1 797,691,80; i2 871,721,104; i3 939,744,132; i4 899,777,123;
   rL1 836,635,137; rL2 872,618,130; rL3 911,600,119; rR1 870,634,142; rR2 914,624,136; rR3 948,624,138; b1 996,646,142; b2 1061,680,130; bl1 842,533,105;
   bl0 764,445,102; l0 776,426,92; l1 833,492,101; l2 886,550,104; l3 929,593,105; l4 972,620,114; l5 1039,652,103; l6 1095,677,83; Bb 771,421,56;
   e1 722,629,92; e2 689,618,97; e3 652,622,95; e4 616,627,91; e5 560,597,108; e6 519,577,118; e7 487,567,129; e8 461,568,138; e9 356,595,136;
   e10 258,621,137; e11 175,641,138; k0 178,630,138; k1 261,606,150; k2 349,581,156; k3 432,557,158; k4 502,536,157; k5 569,513,142; k6 622,494,120;
   k7 666,477,104; d0 210,586,129; d1 294,544,123; d2 397,494,112; d3 460,462,105; d4 517,433,92; d5 543,435,77; d6 607,452,68; d7 654,464,68;
   d8 685,472,70; d9 704,472,69; u0 219,589,130; u1 305,548,121; u2 403,500,110; u3 465,469,108; u4 524,449,107; u5 538,453,96; u6 599,471,90;
   u8 693,485,99; cA 669,589,99; cB 655,524,109`);
const FACES=`
   F0 F1 t1,t1 F1 F2 g0,g0 F2 F3 g1,g1 F3 F4 g2,g2 F4 F5 g3,g3 F5 F6,g3 F6 y5 y4,y0 t2 y1,t2 g0 g1 y1,y1 g1 y2,y2 g1 g2 y3,y3 g2 g3 y4,y0 y1 m1 m0,q1 y0 m0,
   i4 q1 m0,i4 m0 w1 i3,i3 w1 p3,q2 i4 i3 i2,q3 q2 i2,q4 q3 i2 i1,aU0 q4 i1,i2 i3 p3 p2,i2 p2 p1,i1 i2 p1 aL0,aU0 i1 aL0,m0 m1 w1,w1 m1 m2 p3,p3 m2 m3 p2,
   p2 m3 m4 b2,p2 b2 b1,p1 p2 b1 rR3,p1 rR3 rR2 rR1,aL0 p1 rR1,aL0 rR1 rL1,rL1 rR1 rR2 rL2,rL2 rR2 rR3 rL3,aL0 rL1 aL1,aL1 rL1 rL2 aL2,aL2 rL2 rL3 bl1,
   aL2 bl1 bl0 aL3,bl0 bl1 l1 l0,bl1 rL3 l2 l1,rL3 l3 l2,rL3 rR3 l4 l3,rR3 b1 l5 l4,b1 b2 l6 l5,b2 m4 X l6,y1 y2 m2 m1,y2 y3 m3 m2,y3 y4 m4 m3,y4 y5 X m4,
   aU0 aL0 aL1 aU1,aU1 aL1 aL2 aU2,aU2 aL2 aL3 aU3,aU0 aU1 e2 e1,aU1 e3 e2,aU1 aU2 cA e3,e3 cA e4,aU2 cB cA,aU2 aU3 u8 cB,cB u8 k7 k6,cA cB e5 e4,cB k6 k5 e5,
   e5 k5 e6,e6 k5 k4 e7,e7 k4 e8,e8 k4 k3,e8 k3 k2 e9,e9 k2 k1 e10,e10 k1 k0 e11,k0 k1 u1 u0,k1 k2 u2 u1,k2 k3 u3 u2,k3 k4 u4 u3,k4 k5 u5 u4,k5 k6 u6 u5,k6 k7 u6,
   u0 u1 d1 d0,u1 u2 d2 d1,u2 u3 d3 d2,u3 u4 d4 d3,u4 u5 d5 d4,u5 u6 d6 d5,u6 k7 d7 d6,k7 u8 d8 d7,u8 aU3 d9 d8,aU3 aL3 bl0 d9,d9 bl0 l0 Bb,e11 k0 u0 d0`.trim().split(/\s*,\s*/).map(f=>f.split(' '));
const uv=([x,y])=>[x,1100-y];
export function lateral13(){
  const p=structuredClone(PONTOS),cantos={},faces=[...FACES];
  /* beira da frente bem corrida, com a aba que vira para dentro até o visor e o farol */
  /* larguras acertadas com a foto de frente e de cima da moto de 2013: três faces grandes e lisas, que fecham até a ponta de baixo do farol */
  [['F',[106,104,98,91,83,75,67]],['t',[,122,112]],['g',[137,131,117,93]],['y',[100,131,130,120,99,67]],['m',[122,151,145,132,107]]].forEach(([k,l])=>l.forEach((z,i)=>{p[k+i][2]=z}));p.X[2]=63;p.y5[0]=1147;p.y5[1]=729;
  const DENTRO=[97,95,90,85,78,70.5,62.5];
  DENTRO.forEach((z,i)=>{const [x,y]=p['F'+i];p['b'+'_'+i]=[x-3,y-3,z];if(i)faces.push(['F'+(i-1),'F'+i,'b_'+i,'b_'+(i-1)])});
  /* aba de dentro, que entra por baixo do banco */
  const ABA=[[697,652,62],[684,656,60],[653,660,60],[616,664,60],[558,636,72],[515,612,82],[478,602,92],[448,596,100],[353,612,104],[262,632,112]];
  ABA.forEach((q,i)=>{p['a_'+i]=q;if(i)faces.push(['e'+i,'e'+(i+1),'a_'+i,'a_'+(i-1)])});
  for(const k of ['F0','b_0','b_6','y5','X','l0','Bb','e11','d0','k0','p3','i3','e4','y0','q1','i4','w1'])cantos[k]=9;
  Object.assign(cantos,{g0:9,m0:3,aU0:3,aL0:2.4,aU3:9,aL3:9,d9:3,k7:2,rL3:1.4,rR3:1,e8:1,d4:1.6});
  const lado=casco({pontos:p,faces,nivel:4,aba:4,fio:.8,fora:()=>[.1,.1,1],uv,cantos,vincos:[[seq('F',0,6),3],[['g0','g1','g2','g3','y5'],3.4],[seq('y',0,5),4],[seq('m',0,4),2.4],[['m4','X'],2],[['y5','X'],4],
    [['aU0','i1','i2','i3'],3],[['aL0','p1','p2','p3'],2.8],[['p3','w1','m0'],2.8],[['i3','i4'],3],[seq('aU',0,3),3],[seq('aL',0,3),3],
    [['aL0','rL1','rL2','rL3'],2.6],[['aL0','rR1','rR2','rR3'],1.4],[['rR3','b1','b2','m4'],1.2],[['rL3','bl1','bl0'],1.4],[['aL3','bl0','l0'],3.4],
    [seq('e',1,10),3],[seq('k',0,7),2.8],[['u0','u1','u2','u3','u4','u5','u6','k7','u8','aU3'],2]]});
  /* volta de cima do pescoço, até a emenda no meio da moto */
  const m=[['q1',857,802],['q2',827,780],['q3',800,751],['q4',762,704],['aU0',721,658],['e1',698,650],['a_1',672,664],['a_2',638,668]],q={},g=[];
  m.forEach(([k,x,y],i)=>{q['t'+i]=p[k];q['m'+i]=[x,y,49];q['n'+i]=[x,y+1,.6];if(i)g.push(['t'+(i-1),'t'+i,'m'+i,'m'+(i-1)],['m'+(i-1),'m'+i,'n'+i,'n'+(i-1)])});
  const volta=casco({pontos:q,faces:g,nivel:3,aba:3,fio:.8,fora:()=>[-.6,1,.2],uv:()=>[0,0],cantos:{t0:9,t7:9,n0:9,n7:9,m0:1,m7:1},vincos:[[seq('m',0,7),.8]]});
  /* orelha furada da beira de baixo */
  const o=placa([[898,588],[962,614],[960,584,4],[950,571,8],[918,563,8],[904,572,4]],96,99,{passo:8,ch:.8});
  return J(lado,volta,o);
}
/* Furos: o do parafuso do pescoço, na parede do rebaixo, e o da orelha de baixo */
export function furos13(m){
  const b=torno([931,582,99],[0,0,1],[[5,-.5],[5,.25],[0,.25]],24);return J(furoPescoco(m,868,737),b,b.espelhada());
}
