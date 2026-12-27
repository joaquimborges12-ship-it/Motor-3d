// Lateral da Pop 100 de 2007 a 2012 (61405 e 61406-GFP-B20), em mm na moto montada: uma peça só de cada lado, do visor até embaixo do banco.
// Os pontos saíram do cruzamento de duas fotos da peça solta com a foto de rua da moto de 2007, com a câmera de cada foto achada junto.
import {casco} from './casco.mjs';
const seq=(k,a,b)=>Array.from({length:b-a+1},(_,i)=>k+(a+i));
const pts=s=>Object.fromEntries(s.trim().split(/\s*;\s*/).map(t=>{const [n,q]=t.trim().split(/\s+/);return [n,q.split(',').map(Number)]}));
/* F beira do visor e do farol, k e t o bico até o degrau, u o painel logo abaixo do degrau, o ombro mole acima da seta;
   c quina viva que desce atrás do adesivo até a ponta de trás; m fundo e r friso do canal de dentro; q beira de cima, onde os dois lados se encontram; a orelha junto do banco;
   d beira de baixo, w dobra do recorte em degrau e do friso da ponta, z dobra em diagonal, x, y, g e b miolo do painel, h parede do parafuso. */
const PONTOS=pts(`
   F0 1011,914,107; F1 1055,885,116; F2 1082,862,106; F3 1110,836,93; F4 1140,803,75; F5 1140,791,69; F6 1098,773,89; k1 964,881,113; t0 941,866,106;
   t1 978,851,107; t2 1022,825,103; t3 1055,804,99; c0 921,844,111; c1 933,819,123; c2 943,793,130; c3 936,771,129; c4 904,744,124; c5 859,714,117;
   c6 798,675,109; c7 745,645,102; c8 701,629,100; c9 654,620,98; c10 621,625,93; c11 581,635,84; h 877,773,62; m1 924,794,90; m2 903,770,62;
   m3 827,709,94; m4 759,669,106; m5 717,650,96; m6 688,642,86; m7 643,648,68; m8 601,663,54; r2 853,767,63; r3 823,738,46; r4 778,700,43; r5 731,669,51;
   q1 908,822,68; q2 868,792,36; q3 845,783,0.6; q4 826,755,0.6; q5 784,722,0.6; q6 736,687,0.6; q7 694,665,0.6; q8 668,664,0.6; q9 636,668,0.6;
   a1 636,673,14; a2 629,677,20; a3 608,674,46; q10 592,661,70; q11 560,638,91; q12 535,633,94; q13 498,629,98; e1 482,621,104; T 465,605,108;
   d1 467,600,112; d2 512,591,109; d3 566,576,114; d4 579,569,113; d5 591,553,110; d6 595,543,110; d7 596,526,106; d8 625,516,93; d9 670,505,89;
   d10 708,502,88; d11 746,514,89; d12 785,534,91; d13 835,562,90; d14 895,597,89; d15 966,640,88; d16 1045,695,87; d17 1093,734,90; d18 1100,755,93;
   w0 497,623,86; w1 593,591,87; w2 608,577,86; w3 632,542,88; w4 629,528,88; z1 747,588,94; z2 798,584,92; z3 831,584,90; o1 984,772,121;
   o2 1029,757,110; u0 939,860,100; u1 975,844,98; u2 1019,818,94; u3 1052,797,91; u4 1098,768,83; x1 982,747,114; y1 912,698,106; y2 812,613,95;
   g1 682,538,90; g2 793,555,88; b1 656,593,93; b2 610,601,91; b3 546,614,88; wa 536,611,86`);
const FACES=`
   F0 F1 t1 t0 k1,F1 F2 t2 t1,F2 F3 t3 t2,F3 F4 F5 F6 t3,t0 t1 u1 u0,t1 t2 u2 u1,t2 t3 u3 u2,t3 F6 u4 u3,k1 t0 u0,u0 u1 c1 c0,u1 u2 o1 c2 c1,u2 u3 o2 o1,
   u3 u4 d18 o2,o2 d18 d17 d16,c3 c2 o1 x1,o1 o2 d16 x1,c4 c3 x1 y1,x1 d16 d15 y1,c5 c4 y1,c5 y1 y2 c6,y1 d15 d14 y2,c7 c6 y2 z1,y2 d14 z3 z2,d14 d13 z3,y2 z2 z1,
   z1 z2 g2 g1,z2 z3 g2,z3 d13 d12 g2,g2 d12 d11 d10,g1 g2 d10 d9,c8 c7 z1,c8 z1 g1 b1,c9 c8 b1,c10 c9 b1 b2,c11 c10 b2 b3,g1 d9 d8 w4,g1 w4 w3 b1,b1 w3 w2 b2,
   b2 w2 w1 b3,b3 w1 wa,w4 d8 d7,w3 w4 d7 d6,w2 w3 d6 d5,w1 w2 d5 d4,w1 d4 d3 d2 wa,w0 wa d2 d1,c11 b3 q11 q10,b3 wa q12 q11,wa w0 q13 q12,w0 e1 q13,w0 d1 T e1,
   c0 c1 m1 q1,c1 c2 m1,c2 c3 m1,c3 c4 m2 m1,q1 m1 h q2,m1 m2 h,h m2 m3 r2,h r2 q3 q2,c4 c5 m3 m2,c5 c6 m4 m3,c6 c7 m5 m4,c7 c8 m6 m5,c8 c9 m7 m6,c9 c10 m7,
   c10 c11 m8 m7,r2 m3 r3,r3 m3 m4 r4,r4 m4 m5 r5,r2 r3 q4 q3,r3 r4 q5 q4,r4 r5 q6 q5,r5 m5 m6 q7 q6,m6 m7 q8 q7,m7 m8 q9 q8,q9 m8 a2 a1,m8 q10 a3 a2,m8 c11 q10`.trim().split(/\s*,\s*/).map(f=>f.split(' '));
const uv=([x,y])=>[x,1100-y];
export function lateral07(){
  const cantos={};for(const k of ['F0','k1','t0','F6','u4','d18','c0','T','d1','d7','w4','q10','c11','a3','q9','a1','a2'])cantos[k]=9;
  Object.assign(cantos,{F5:3,F4:2,c2:1.2,c3:1.4,q3:1.4,q13:2,e1:2,d6:2,d17:1,u0:9});
  /* beira da frente corrida, com a faixa que vira para dentro e encosta no visor e no farol */
  const p=structuredClone(PONTOS),faces=[...FACES];[100.5,99,93,86,79,75,84].forEach((z,i)=>p['F'+i][2]=z);[113,112,109,102].forEach((z,i)=>p['t'+i][2]=z);[106,104,100.5,95,85].forEach((z,i)=>p['u'+i][2]=z);
  const D=[['F0',6,5,94],['F1',6,5,93],['F2',5,5,88],['F3',5,5,81],['F4',4,4,74],['F5',7,0,73],['F6',-4,2,72],['u4',-8,2,70],['d18',-8,2,69],['d17',-6,2,64]];
  D.forEach(([k,a,b,z],i)=>{const [x,y]=p[k];p['b_'+i]=[x-a,y-b,z];cantos['b_'+i]=i===0||i===9?9:0;if(i)faces.push([D[i-1][0],k,'b_'+i,'b_'+(i-1)])});
  return casco({pontos:p,faces,nivel:4,aba:4,fio:.8,fora:()=>[.05,.15,1],uv,cantos,vincos:[[seq('F',0,6),3],[['u4','d18','d17'],3],[['F0','k1','t0'],4],[['t0','t1','t2','t3','F6'],4],[seq('u',0,4),3],
    [seq('c',0,3),2.4],[seq('c',3,9),3.6],[['c9','c10','c11'],1.4],[['m1','m2','h'],2.2],[seq('m',2,8),1],[seq('r',2,5),1.6],[['c2','o1','o2'],.7],[['w0','wa','w1','w2','w3','w4'],2.4],[seq('z',1,3),.9]]});
}
