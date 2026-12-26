// Plásticos da Biz 125 de 2018 a 2024 (laterais 64410 e 64420-K1H, painéis da frente 64361-KSS-J30, capa do farol 53203-K1H), em gaiolas de poucos pontos.
// Tudo em mm, como em plasticos-biz25.mjs: x para a frente a partir do eixo traseiro, y para cima, z para a direita. Medido cruzando as quatro fotos oficiais (câmeras A, B, C e D de fotobiz.mjs).
// A traseira (lanterna, piscas, alça, tampa e para-lama) é a mesma peça de 2025 e vem de lá.
import {Malha,sub,uni,chapa,tubo,torno,caixa,mix,placa,contorno,soma,curva,grade,norma,suave} from './geo.mjs';
import {banco as assento} from './base.mjs';
import {peca,cola,lenteTras} from './plasticos-biz25.mjs';
const K=(s,f)=>[s.split(' '),f],FR={espelha:true,fora:()=>[1,.2,.25]};
const pts=s=>s.trim().split(/\s*;\s*/).filter(Boolean).map(x=>x.split(/[\s,]+/).slice(1).map(Number));

/* ---------- Lateral pintada: dois vincos ao longo e o recorte da frente em volta da parte de dentro ---------- */
export const lateral=()=>peca(`t0 -235,790,63;t1 -160,772,104;t2 -100,757,119;t3 19,738,137;t4 119,713,149;t5 214,689,154;t6 298,667,153;t7 376,640,148;t8 422,608,136;t9 466,578,128;t10 509,546,123;t11 546,508,121;t12 576,468,119;t13 599,426,114;t14 619,389,100;
  s2 -61,730,148;s3 71,695,176;s4 174,669,190;s5 254,637,192;s6 322,605,186;s7 367,584,178;s8 409,551,170;s9 495,497,150;
  g2 -62,716,143;g3 70,672,166;g4 173,642,180;g5 254,616,183;g6 322,589,179;g7 364,566,173;
  r0 -187,743,75;r1 -85,674,124;r2 -13,624,139;r3 72,581,158;r4 147,539,169;r5 218,499,174;r6 270,467,164;
  d4 181,552,186;d5 271,547,198;d6 348,527,191;d7 419,501,178;d8 484,477,158;d9 544,455,138;d10 599,425,116;
  b1 303,466,160;b2 335,462,160;b3 406,451,157;b4 456,436,145;b5 507,420,130;b6 563,404,114`,
 't0 t1 r0,t1 s2 r0,t1 t2 s2,s2 g2 r1 r0,t2 t3 s3 s2,s2 s3 g3 g2,g2 g3 r2 r1,t3 t4 s4 s3,s3 s4 g4 g3,g3 g4 r3 r2,t4 t5 s5 s4,s4 s5 g5 g4,g4 d4 r4 r3,g4 g5 d5 d4,r4 d4 r5,t5 t6 s6 s5,s5 s6 g6 g5,g5 g6 d6 d5,d4 d5 r6 r5,d5 b1 r6,d5 d6 b2 b1,t6 t7 s7 s6,s6 s7 g7 g6,g6 g7 d7 d6,d6 d7 b3 b2,t7 t8 s8 s7,s7 s8 g7,g7 s8 d8 d7,d7 d8 b4 b3,t8 t9 s8,t9 t10 s9 s8,s8 s9 d8,t10 t11 s9,t11 t12 d9 s9,s9 d9 d8,d8 d9 b5 b4,t12 t13 d10 d9,d9 d10 b6 b5,t13 t14 d10,d10 t14 b6',
 [K('d4 d5 d6 d7 d8 d9 d10',3),K('s2 s3 s4 s5 s6 s7 s8',3),K('g2 g3 g4 g5 g6 g7 s8',3)],{t0:3,r0:1.5,t14:3,r6:2.5},{aba:6});

/* ---------- Frente: a beirada do pisca é a mesma linha no bico, no painel e na lente ---------- */
const CIMA='q0 903,899,163;q1 940,891,149;q2 976,877,131;q3 1011,858,120;q4 1045,838,110;q5 1079,817,100;q6 1112,794,86;q7 1142,768,73;q8 1165,741,57',CANTO='k0 864,904,172';
const BAIXO='l0 888,867,188;l1 926,860,191;l2 962,848,181;l3 998,834,167;l4 1034,819,152;l5 1072,803,143;l6 1097,777,131;l7 1134,758,102';
export const bico=()=>peca(`c0 955,912,0;c1 988,918,0;c2 1019,909,0;c3 1074,862,0;c4 1137,807,0;c5 1179,760,0;c6 1198,729,0;c7 1206,695,0;s 1168,694,34;r1 945,913,45;r2 922,909,112;
  g1 1000,904,58;g2 1040,874,62;g3 1085,838,54;g4 1130,797,44;g5 1168,756,34;g6 1186,722,26;${CIMA}`,
 'c0 c1 g1 r1,r2 q0 q1,r1 r2 q1,r1 q1 q2 g1,g1 q2 q3 g2,c1 c2 g1,c2 c3 g2 g1,g2 q3 q4 g3,c3 c4 g4 g3,c3 g3 g2,g3 q4 q5,g3 q5 q6 g4,c4 c5 g5 g4,g4 q6 q7 g5,c5 c6 g6 g5,g5 q7 q8 g6,c6 c7 s g6,g6 s q8',
 [K('g1 g2 g3 g4 g5',.9)],{q8:2.5,s:3,q0:2,r2:1},{...FR,aba:6});
const FUNDO=[.45,.5,.75],lente=(k,bojo,aba)=>{const P=Object.fromEntries((CANTO+';'+CIMA+';'+BAIXO).split(';').map(x=>{const [n,...q]=x.trim().split(/[\s,]+/).map((v,i)=>i?+v:v);return [n,q.map((v,i)=>v-(/^[kl]0$/.test(n)?Math.min(k,3):k)*FUNDO[i])]})),md=(a,b,h)=>P[a].map((v,i)=>(v+P[b][i])/2+h*FUNDO[i]).map(v=>+v.toFixed(2)).join();
  const m=[['m1','q0','l1',1],['m2','q1','l1',1],['m3','q2','l2',1],['m4','q3','l3',1],['m5','q4','l4',1],['m6','q5','l5',.9],['m7','q6','l6',.6],['m8','q7','l7',.35]].map(([n,a,b,h])=>`${n} ${md(a,b,bojo*h)}`).join(';');
  return peca(Object.entries(P).map(([n,q])=>`${n} ${q.join()}`).join(';')+';'+m,'k0 q0 m1 l0,l0 m1 l1,q0 q1 m2 m1,m1 m2 l1,q1 q2 m3 m2,m2 m3 l2 l1,q2 q3 m4 m3,m3 m4 l3 l2,q3 q4 m5 m4,m4 m5 l4 l3,q4 q5 m6 m5,m5 m6 l5 l4,q5 q6 m7 m6,m6 m7 l6 l5,q6 q7 m8 m7,m7 m8 l7 l6,q7 q8 m8,m8 q8 l7',[K('m1 m2 m3 m4 m5 m6',.5)],{k0:2.5,l0:2.5,q8:3,l5:2,l6:2},{aba,fora:()=>[.45,.5,.75]})};
/* A beirada que encosta no protetor de pernas (de k0 a l1, e i0 a i4 no painel) vira para a frente, por dentro dele: se virasse para trás, sairia pela face que o piloto vê */
const paraFrente=(m,linha,d)=>m.move(p=>{let g=1e9,q;for(let i=0;i<linha.length-1;i++){const a=linha[i],ab=sub(linha[i+1],a),t=Math.max(0,Math.min(1,sub(p,a).reduce((s,v,k)=>s+v*ab[k],0)/ab.reduce((s,v)=>s+v*v,0))),c=soma(a,ab,t),e=norma(sub(p,c));if(e<g){g=e;q=c}}return g<16&&p[0]-q[0]<-.4?soma(q,d,1):p});
const CANTINHO=[[864,904,172],[888,867,188]];
export const pisca=()=>paraFrente(lente(1.4,7,6),CANTINHO,[5,-1,-2]);
/* Por dentro: ondulado em volta da lâmpada e espelho liso na ponta de baixo, como na foto de perto */
export const fundoPisca=()=>paraFrente(lente(15,2,2),CANTINHO,[9,-2,-5]).move(([x,y,z])=>{const r=Math.hypot(x-958,(y-852)*1.25),g=x<922?Math.sin((x*.82-y*.57)/1.9)*1.3:r<46?-9*(1-(r/46)**2)+Math.sin(r/1.7)*.7:x<1020&&y>842?Math.sin((x*.5+y*.87)/2)*.8:0;return [x+g*.45,y+g*.5,z+g*.75]});
/* Nada do pisca atravessa o protetor de pernas: o que passar volta para a frente dele */
export const atrasDo=(m,prot,folga)=>m.move(([x,y,z])=>{if(x>925)return [x,y,z];const f=acha(prot,y,z);return [f>x-folga&&f<x+30?f+folga:x,y,z]});
export const bulboPisca=()=>torno([956,850,138],uni([.6,.25,.75]),[[0,-8],[6,-6],[7.5,0],[7,4],[4.5,8],[0,9]],28);
/* Friso preto em volta da lente */
export const frisoPisca=()=>{const l=[...pts(CANTO+';'+CIMA),...pts(BAIXO).reverse()],m=new Malha();l[0]=[869,903,169];l[l.length-1]=[893,867,186];l.slice(1).forEach((p,i)=>m.junta(tubo([l[i],p].map(q=>q.map((v,k)=>v-1.6*FUNDO[k])),2.1,{lados:10})));return m};

const BORDA='i0 887,868,193;i1 911,838,200;i2 942,810,194;i3 965,780,187;i4 977,752,178;i5 957,717,156;i6 933,689,140;i7 908,663,128;i8 883,637,119;i9 858,611,110;i10 832,585,99;i11 810,557,85;i12 785,532,76';
export const painel=()=>paraFrente(peca(`${BAIXO};q8 1165,741,57;v0 944,825,197;v1 982,793,199;vc 1004,767,200;w1 974,745,203;w2 936,706,206;w3 905,673,199;w4 873,640,190;w5 840,607,180;w6 810,573,157;w7 784,539,124;${BORDA};
  a0 1168,694,34;a1 1142,691,62;a2 1112,679,112;a3 1073,648,146;a4 1040,613,156;a5 1010,577,154;a6 982,540,148;a7 961,498,143;a8 942,456,136;a9 923,413,130;a10 905,369,124;a11 893,324,119;a12 889,278,119;a13 885,231,119;a14 881,186,117;
  f0 1147,702,56;f1 1105,685,140;f2 1066,664,164;f3 1030,641,176;f4 996,618,184;f5 962,595,190;f6 930,571,193;m1 1098,732,139;m2 1032,742,178;
  d0 868,622,190;d1 852,565,203;d2 843,514,204;d3 840,462,203;d4 838,410,199;d5 839,358,194;d6 840,306,187;d7 850,253,170;d8 868,204,136;
  j0 785,532,92;j1 798,491,125;j2 805,446,139;j3 812,401,141;j4 819,355,143;j5 826,310,144;j6 833,265,145;j7 849,222,138;
  n1 905,514,188;n2 893,460,180;n3 885,410,172;n4 876,358,165;n5 870,306,160;n6 872,253,151;n7 878,206,129`,
 `i0 l0 v0 i1,l0 l1 v0,l1 l2 v1 v0,l2 l3 vc v1,l3 l4 m2 vc,l4 l5 m1 m2,l5 l6 m1,l6 l7 m1,m1 l7 f0 f1,l7 q8 a0 f0,f0 a0 a1,f0 a1 a2 f1,i1 v0 v1 i2,i2 v1 vc i3,i3 vc w1 i4,i4 w1 i5,i5 w1 w2 i6,i6 w2 w3 i7,i7 w3 w4 i8,i8 w4 w5 i9,i9 w5 w6 i10,i10 w6 i11,i11 w6 w7 i12,i12 w7 j0,
  m1 f1 f2 m2,m2 f2 f3,vc m2 f3 f4,vc f4 w1,w1 f4 f5 w2,w2 f5 f6 w3,w3 w4 d0,w3 d0 d1 f6,f6 d1 d2 n1,n1 d2 d3 n2,n2 d3 d4 n3,n3 d4 d5 n4,n4 d5 d6 n5,n5 d6 d7 n6,n6 d7 d8 n7,n7 d8 a14,
  f1 a2 a3 f2,f2 a3 a4 f3,f3 a4 a5 f4,f4 a5 a6 f5,f5 a6 a7 f6,f6 a7 a8 n1,n1 a8 a9 n2,n2 a9 a10 n3,n3 a10 a11 n4,n4 a11 a12 n5,n5 a12 a13 n6,n6 a13 a14 n7,
  w4 w5 d1 d0,w5 w6 d2 d1,w6 w7 j0 j1,w6 j1 d2,j1 j2 d3 d2,j2 j3 d4 d3,j3 j4 d5 d4,j4 j5 d6 d5,j5 j6 d7 d6,j6 j7 d8 d7,j7 a14 d8`,
 [K('vc w1 w2 w3 w4 w5 w6 w7',2.6),K('v0 v1 vc',1.8),K('d0 d1 d2 d3 d4 d5 d6 d7 d8',1.8),K('f1 f2 f3 f4 f5',1.4)],{l0:2.5,i0:2.5,q8:2.5,a0:3,a14:3,l5:2,l6:2,j0:1.5,i12:2.5,i4:.8},{aba:7,fora:()=>[.4,.1,1]}),pts(BORDA).slice(0,4),[5,-1,-3]);

/* Lanterna: degraus grandes deitados, como na foto de perto; a borda clara e o vermelho vivo vêm da pintura */
export const lanterna=()=>{const m=lenteTras().move(([x,y,z])=>{const d=(y+Math.abs(z)*.12)/17,f=d-Math.floor(d);return [x+6+5*(f<.8?f/.8:(1-f)/.2),y,z*.985]});m.uv=m.v.map(([,y,z])=>[(z+80)/160,(y-706)/98]);return m};

/* ---------- Capa do farol e farol (giram com o guidão) ---------- */
export const FAROL18='l0 996,1036,0;l1 980,1043,48;tip 948,1049,102;n1 976,1012,78;n2 987,989,84;s 985,962,72;bc 985,944,69;y1 1007,936,34;y0 1018,934,0';
const TOPO='S0 890,1104,0;S1 881,1102,50;S2 856,1089,90;S3 841,1077,130;S4 828,1056,212';
export const capaFarol=()=>{const LADO='a0 846,1050,209;a1 867,1043,203;a2 891,1020,200;a3 909,988,194;a4 897,966,188;g0 846,952,178';
  const m=peca(`${TOPO};${LADO};T1 930,1089,0;T1b 924,1085,48;T2 962,1068,0;T2b 954,1066,46;m1 903,1074,82;m2 932,1063,80;o1 889,1054,117;o2 932,1031,113;o3 965,1005,101;o4 985,984,93;x1 926,992,154;x2 948,978,120;y1b 931,966,144;g1 858,933,108;g2 864,908,72;g3 898,908,42;${FAROL18.split(';').filter(x=>!/^y/.test(x.trim())).join(';')}`,
  'S0 S1 T1b T1,T1 T1b T2b T2,T2 T2b l1 l0,S1 S2 m1 T1b,T1b m1 m2 T2b,T2b m2 tip l1,S2 S3 o1 m1,m1 o1 m2,m2 o1 o2 tip,o2 o3 n1 tip,o3 o4 n2 n1,S3 S4 a0 o1,o1 a0 a1 o2,o2 a1 a2 x1,o2 x1 x2 o3,o3 x2 o4,x2 bc s o4,o4 s n2,a2 a3 x1,a3 y1b x2 x1,a3 a4 y1b,a4 g0 g1 y1b,y1b g1 x2,x2 g1 g2,x2 g2 g3 bc',
  [K('o1 o2 o3 o4',2),K('a3 y1b x2',2.6),K('a2 x1 x2 bc',3.4),K('l0 l1 tip',.6)],{tip:2.5,n1:1.5,n2:1.2,bc:2.5,l0:1,S4:3,a4:1,g2:2,g3:2},{...FR,aba:6});
  /* do lado esquerdo não tem manete: a ponta é fechada por um bloco com a face lisa */
  return m.junta(peca(`S4 828,1056,-212;a0 846,1050,-209;a1 867,1043,-203;a2 891,1020,-200;a3 909,988,-194;a4 897,966,-188;g0 846,952,-178;b0 838,1052,-231;b1 868,1030,-229;b2 872,968,-226;b3 840,952,-222`,
  'S4 a0 b1 b0,a0 a1 a2 b1,a2 a3 b2 b1,a3 a4 b2,a4 g0 b3 b2',[K('b1 b2',2),K('a3 b2',1),K('a0 a1 a2 a3 a4',2)],{S4:3,b0:2.5,g0:3,b3:3},{aba:5,fora:()=>[1,0,-.4]}))};
export const lenteFarol=(k=0)=>peca(FAROL18+';q0 1010,1005,0;q1 1002,1004,46;r0 1023,966,0;r1 1012,963,46',
 'l0 l1 q1 q0,l1 tip n1 q1,q1 n1 n2,q0 q1 r1 r0,q1 n2 s r1,r0 r1 y1 y0,r1 s bc y1',[],{tip:2.5,n1:1.5,n2:1.5,bc:2.5,l0:1},{...FR,aba:7}).move(p=>[p[0]-1-k,p[1],p[2]]);
/* Nas pontas de cima a capa é rasa: a caixa preta para antes de sair por trás dela */
const rasa=m=>m.move(([x,y,z])=>[Math.abs(z)>66&&y>1000?Math.max(x,938-.9*Math.max(0,100-Math.abs(z))):x,y,z]);
export const moldura=()=>{const o=pts(FAROL18),l=[...o,...o.slice(1,-1).reverse().map(([x,y,z])=>[x,y,-z])],m=new Malha(),n=l.length,f=(p,k,dx)=>{const cy=992;return [p[0]+dx,cy+(p[1]-cy)*k,p[2]*k]};
  l.forEach((p,i)=>{const q=l[(i+1)%n];m.junta(tubo([f(p,.965,0),f(q,.965,0)],2.8,{lados:10}));m.junta(torno(f(p,.965,0),[1,0,0],[[0,-2.8],[2,-2],[2.8,0],[2,2],[0,2.8]],12));m.junta(grade((u,v)=>{const a=f(p,mix(.995,.93,v),-2.5-42*v),b=f(q,mix(.995,.93,v),-2.5-42*v);return a.map((x,k)=>mix(x,b[k],u))},2,3))});return rasa(m)};
export const costasFarol=()=>rasa(lenteFarol(56).move(([x,y,z])=>[x,y,z*.98]));

/* ---------- Capa de trás do guidão: o vidro em leque, o queixo com os dois ressaltos e a coluna lisa ---------- */
const V0=[757,1038],VB=[.885,.466],noVidro=([a,b,c=0])=>[V0[0]+VB[0]*b-VB[1]*c,V0[1]+VB[1]*b+VB[0]*c,a],em=(n,a,b,c=0)=>`${n} ${noVidro([a,b,c]).map(v=>+v.toFixed(1)).join()}`;
export const capaTras=()=>peca(`S0 885,1104,0;S1 876,1102,50;S2 851,1089,90;S3 838,1076,130;S4 827,1055,210;
  ${em('c0',0,126)};${em('c1',36,122)};${em('c2',66,108)};${em('c3',100,76)};${em('b0',0,2)};${em('b1',34,-3)};${em('b2',58,-5)};
  e0 742,1010,0;e1 741,1008,34;e2 741,1004,54;h0 743,982,0;h1 745,980,22;f0 767,949,0;f1 772,948,42;j0 789,902,0;j1 794,902,44;v0 822,840,0;v1 824,840,36;v2 867,866,83;s2 862,903,85;
  n1 806,1034,124;n2 792,985,98;n3 822,935,90;w1 813,1046,154;w2 777,1003,158;w3 784,955,152;x1 794,1033,207;x2 778,1003,206;x3 796,949,205;x4 836,945,204;g0 850,930,150;g1 868,906,96`,
 'S0 S1 c1 c0,S1 S2 c2 c1,S2 S3 c3 c2,S3 w1 n1 c3,S3 S4 x1 w1,c0 c1 b1 b0,c1 c2 b2 b1,c2 c3 b2,c3 n1 n2 b2,b0 b1 e1 e0,b1 b2 e2 e1,b2 n2 e2,e0 e1 h1 h0,e1 e2 h1,h0 h1 f1 f0,e2 n2 f1 h1,f0 f1 j1 j0,n2 n3 j1 f1,n3 s2 j1,j0 j1 v1 v0,j1 s2 v2 v1,n3 g1 s2,n1 w1 w2 n2,n2 w2 w3 n3,w1 x1 x2 w2,w2 x2 x3 w3,n3 w3 g0 g1,w3 x3 x4 g0',
 [K('c0 c1 c2 c3',1),K('b0 b1 b2',1.4),K('b2 e2 h1',1.6),K('f1 j1',.8),K('c3 n1',.6)],{S4:2,x1:.6,x3:1.2,v1:2,v2:2,x4:2},{espelha:true,aba:6,fora:()=>[-1,.3,.2]});
/* V em relevo: nasce num bico embaixo do mostrador, sobe entre ele e as janelas dos piscas e some na curva de cima */
export function relevoV(m){const N2=[-VB[1],VB[0]],P=m.v.map(([x,y,z])=>{const dx=x-V0[0],dy=y-V0[1];return [Math.abs(z),dx*VB[0]+dy*VB[1],dx*N2[0]+dy*N2[1]]}).filter(p=>p[2]>-34),
    face=(a,b)=>{let t=-1e9;for(const p of P)if((p[0]-a)**2+(p[1]-b)**2<100)t=Math.max(t,p[2]);let s=0,w=0;for(const p of P){const d=(p[0]-a)**2+(p[1]-b)**2;if(d>260||p[2]<t-9)continue;const k=1/(d+4)**2;s+=k*p[2];w+=k}return w?s/w:0},
    F=contorno([[88,93],[78,69],[69.5,55],[50,2],[51,-3],[53,-15],[44,-34],[25,-51],[19,-51],[32,-29],[35.5,-18],[33.5,-9],[65.5,79],[66,90],[60,97]],3),r=new Malha();
  /* do mostrador para baixo a capa cai: ali o relevo assenta na própria capa, medido pela altura */
  for(const s of [1,-1])r.junta(placa(F,-3,4,{ch:2.2,passo:4}).move(([a,b,c])=>{const k=suave(100,66,b),h=c>0?c*k-(1-k)*2.5:c,w=suave(-2,-12,b),A=w<1?noVidro([a*s,b,face(a,b)+h]):0,B=w>0?cola(m,1038+1.12*b,a*s)([0,0,h]):0;return w<=0?A:w>=1?B:A.map((v,q)=>mix(v,B[q],w))}));return r}
const LEQUE=[[-64,80],[-64.5,88],[-55,98],[-32,107],[0,110.5],[32,107],[55,98],[64.5,88],[64,80],[32,-6],[19,-6],[9,7],[-9,7],[-19,-6],[-32,-6]];
export const vidroPainel=()=>{const m=chapa(LEQUE,[],0,1);m.uv=m.v.map(p=>[(p[0]+66)/132,(p[1]+8)/120]);return m.move(([a,b,c])=>noVidro([a,b,c+2.2]))};
export const aroPainel=()=>{const m=new Malha();LEQUE.forEach((p,i)=>m.junta(tubo([p,LEQUE[(i+1)%LEQUE.length]].map(q=>noVidro([...q,2.4])),1.5,{lados:8})));return m};
export const botoesPainel=()=>{const m=new Malha();for(const a of [-25.5,25.5])m.junta(torno(noVidro([a,15.5,3]),[-VB[1],VB[0],0],[[6.4,-1],[6.4,.6],[4.4,.8],[4.4,7],[3.4,8],[0,8]],24));return m};
const JANELA=[[93,65.5],[77,66],[69,54],[49,2],[52,0],[71,18.5],[91,60]];
export const janelasPainel=()=>{const m=new Malha();for(const s of [1,-1])m.junta(placa(contorno(JANELA.map(([a,b])=>[a*s,b]),1),0,3.4,{ch:1}).move(q=>noVidro(q)));return m};
export const aroJanelas=()=>{const m=new Malha();for(const s of [1,-1])JANELA.forEach((p,i)=>m.junta(tubo([p,JANELA[(i+1)%JANELA.length]].map(([a,b])=>noVidro([a*s,b,2.6])),1.2,{lados:8})));return m};
export const seloPainel=m=>placa(contorno([[-9,-8],[9,-8],[10,-7],[10,7],[9,8],[-9,8],[-10,7],[-10,-7]],1),-1,1.6,{ch:.8}).move(cola(m,1018,0));
/* Setas dos piscas do painel, dentro das duas janelas */
export const setaPainel=s=>placa(contorno([[81,46],[73,53],[73,49],[66,49],[66,43],[73,43],[73,39]].map(([a,b])=>[a*s,b]),.4),3.2,3.9).move(q=>noVidro(q));
/* Ponta esquerda fechada, em volta da manopla: a Biz só tem manete de freio, do lado direito */
export const pontaEsquerda=()=>peca(`s0 827,1055,-208;s1 794,1033,-205;s2 778,1003,-204;s3 796,949,-203;s4 837,945,-202;e0 838,1052,-230;e1 802,1031,-226;e2 787,1003,-226;e3 803,952,-221;e4 840,952,-221;c 838,1003,-229;b1 868,1030,-228;b2 872,968,-225`,
 's0 s1 e1 e0,s1 s2 e2 e1,s2 s3 e3 e2,s3 s4 e4 e3,e0 e1 e2 c,c e2 e3 e4,c e4 b2 b1,e0 c b1',[K('e0 e1 e2 e3 e4 b2 b1 e0',2)],{s0:3,s4:3,e0:2,e4:2},{aba:3,fora:()=>[-.3,0,-1]});
/* Lado do freio: reservatório em cima, cilindro dentro da boca da capa e a mangueira que desce */
export const reservatorio=()=>{const m=caixa([0,-6,0],[48,30,62],5).junta(caixa([0,11,0],[52,6,66],2.5));for(const z of [24,-24])m.junta(torno([16,14,z],[0,1,0],[[0,0],[3.6,0],[3.6,1.6],[0,1.6]],16));for(const [x,w] of [[6,44],[0,38],[-6,42],[-12,30]])m.junta(caixa([x,14.2,0],[1.4,.5,w],.2));
  const a=.3,c=Math.cos(a),n=Math.sin(a);return m.move(([x,y,z])=>[862+x*c+y*n,1057-x*n+y*c,152+z])};
export const freioDentro=()=>caixa([858,1000,178],[54,60,18],8).junta(caixa([894,1000,190],[30,34,26],6)).junta(torno([876,1000,196],[1,.1,0],[[0,-22],[11,-22],[11,20],[0,20]],24)).junta(tubo([[852,980,200],[845,950,195],[850,928,178],[868,908,140],[888,892,92]],5,{lados:12})).junta(tubo([[866,976,198],[858,948,193],[862,926,174],[880,908,136],[896,896,92]],4,{lados:12})).junta(tubo([[845,950,195],[849,930,180]],7,{lados:12}));
export const parafFreio=()=>torno([900,1012,196],[0,1,0],[[0,0],[7,0],[7,5],[4,7],[0,7]],6).junta(torno([898,980,197],[0,1,0],[[0,-6],[7,-6],[7,2],[0,2]],6));
/* Espelho: bota reta na capa, haste que sobe e abre para fora, cabeça em gota */
export function espelho(){const ce=[834,1199,305],co=contorno([[-68,-22],[-60,-38],[-40,-44],[10,-47],[44,-40],[60,-18],[64,10],[52,36],[26,46],[-6,44],[-36,26],[-58,0]],9),n=co.length,E=(q,h)=>[ce[0]+h-q[0]*.3,ce[1]+q[1],ce[2]+q[0]];
  const casca=grade((u,v)=>{const q=co[Math.round(v*n)%n],k=u<.14?0:(u-.14)/.86,h=u<.14?u/.14*7:7+26*Math.sin(k*Math.PI/2)**.85,e=1-Math.cos(k*Math.PI/2);return E([q[0]*(1-e)-14*e,q[1]*(1-e)-12*e],h)},16,n).junta(grade((u,v)=>{const q=co[Math.round(v*n)%n],k=mix(1,.95,u);return E([q[0]*k,q[1]*k],u>.6?1.6:0)},3,n));
  return {haste:tubo([[862,1052,187],[862,1084,187],[863,1104,190],[866,1126,208],[868,1158,240],[864,1172,252]],4.8,{lados:14,passo:4}).junta(torno([862,1036,187],[0,1,0],[[0,0],[13,0],[13.4,30],[12.4,44],[10.6,47],[0,47]],32)),casca,vidro:grade((u,v)=>{const q=co[Math.round(v*n)%n];return E([q[0]*u*.955,q[1]*u*.955],1.4)},1,n)}}

/* ---------- Protetor de pernas: coluna do meio, fundo rebaixado dos dois lados e o assoalho ---------- */
export const protetor=()=>peca(`h0 822,838,0;h1 825,839,37;h2 868,868,83;h3 886,887,116;h4 866,905,171;c1 854,774,0;c2 867,740,0;c3 867,709,0;c4 855,677,0;c5 834,646,0;c6 793,598,0;c7 747,548,0;c8 700,528,0;c9 653,527,0;
  s2 858,776,42;s3 869,741,40;e1 877,850,132;e2 885,826,125;e3 892,796,107;e4 894,765,88;e5 888,734,72;e6 876,705,57;e7 861,677,43;p1 963,753,157;p2 943,732,139;p3 922,712,114;p4 900,692,88;p5 877,673,60;p6 850,650,34;
  o1 811,610,50;o2 762,555,46;w2 700,515,50;y1 653,512,55;y2 691,483,84;u3 736,499,79;${BORDA}`,
 `h0 h1 s2 c1,h1 h2 e2 s2,h2 h3 e1,h2 e1 e2,h3 h4 i0 e1,c1 s2 s3 c2,s2 e2 e3,s2 e3 e4 s3,s3 e4 e5,s3 e5 e6,c2 s3 e6 c3,c3 e6 e7 c4,c4 e7 p6 c5,e1 i0 i1 e2,e2 i1 i2 e3,e3 i2 i3 e4,i3 i4 p1 e4,e4 p1 p2 e5,e5 p2 p3 e6,e6 p3 p4 e7,e7 p4 p5 p6,p1 i4 i5 p2,p2 i5 i6 p3,p3 i6 i7 p4,p4 i7 i8 p5,p5 i8 i9 p6,
  c5 p6 o1 c6,p6 i9 i10 o1,o1 i10 i11 o2,c6 o1 o2 c7,o2 i11 i12,o2 i12 u3 w2,c7 o2 w2 c8,w2 u3 y2 y1,c8 w2 y1 c9`,
 [K('e2 e3 e4 e5 e6 e7',1.4),K('p1 p2 p3 p4 p5',1.6),K('h2 e2',.5)],{h4:2.5,i12:1,y2:3,c9:0,i4:.6,h2:1},{espelha:true,aba:5,fora:()=>[-1,.4,.3]});
const acha=(m,y,z)=>{let a=0,b=0;for(const p of m.v){const d=(p[1]-y)**2+(p[2]-z)**2;if(d>900)continue;const w=1/(d*d+9);a+=w*p[0];b+=w}return a/b};
/* Miolo da chave e o gancho comprido guardado no rasgo da coluna */
export const chave=()=>torno([863,841,92],uni([-1,.28,.1]),[[0,2],[7,2],[8,5],[15,5],[19,3],[20,-4],[20,-10]],40).junta(caixa([871,838,91],[8,4,20],1.4));
const rasgo=(m,k,h0,h1)=>placa(contorno([[-7,-42],[7,-42],[9,-39],[9,39],[7,42],[-7,42],[-9,39],[-9,-39]].map(([a,b])=>[a*k,b*(k+1)/2]),2),h0,h1,{ch:.8,passo:5}).move(([a,b,c])=>{const y=768+b,z=15+a;return [acha(m,y,z)-c,y,z]});
export const furoGancho=m=>rasgo(m,1.18,-1,2.2);
/* Gancho aberto, preso no alto do rasgo: braço para trás e a volta para baixo, como na foto de perto */
export const gancho=m=>{const y0=798,x0=acha(m,y0,15);return placa(contorno([[-8,7],[12,6],[30,5],[43,2],[47,-3],[44,-9],[41,-20],[33,-30],[21,-34],[8,-32],[7,-27],[17,-27],[25,-22],[28,-15],[25,-9],[16,-6],[-8,-7]],2),-7,7,{ch:1.6}).move(([s,b,c])=>[x0-s,y0+b,15+c])};

/* ---------- Parte de dentro: o túnel embaixo do banco e as laterais da cor do banco que descem até o motor ---------- */
export const interna=()=>peca(`a0 617,648,0;a1 604,632,62;a2 566,618,112;a3 500,606,136;a4 430,612,138;a5 372,636,138;b0 588,565,0;b1 582,562,64;b2 550,566,110;b3 482,568,126;c0 606,540,0;c1 602,530,60;c2 575,518,110;
  y0 655,527,0;y1 655,512,55;y2 693,483,84;u2 638,483,106;u1 588,497,120;u0 523,533,124`,
 'a0 a1 b1 b0,a1 a2 b2 b1,a2 a3 b3 b2,a3 a4 b3,a4 a5 b3,b0 b1 c1 c0,b1 b2 c2 c1,b2 b3 u0 c2,c0 c1 y1 y0,c1 c2 u1 u2,c1 u2 y2 y1,c2 u0 u1',[K('c0 c1 c2',.4)],{a0:0,a5:3,y2:3,u0:2},{espelha:true,aba:5,fora:()=>[0,1,.5]});
export const lateralDentro=()=>peca(`u0 526,532,127;u1 588,496,121;u2 639,481,108;u3 693,480,87;u4 736,502,82;u5 781,538,80;t1 796,490,126;t2 803,446,139;t3 810,401,141;t4 817,355,143;t5 824,310,144;t6 831,265,144;t7 847,228,136;t8 876,203,113;
  k2 783,474,121;k3 788,382,129;k4 803,300,133;k5 824,262,141;m1 745,456,113;m2 752,372,119;m3 777,290,122;s1 556,470,112;r0 612,391,100;r1 652,373,103;r2 692,348,98;r3 729,308,99;r4 776,226,108;r5 805,211,117`,
 's1 u0 u1,s1 u1 u2 r0,u2 r1 r0,u2 u3 m1 r1,r1 m1 m2 r2,u3 u4 m1,u4 u5 k2 m1,u5 t1 k2,t1 t2 k2,k2 k3 m2 m1,t2 t3 k3 k2,t3 t4 k3,t4 t5 k4 k3,k3 k4 m3 m2,r2 m2 m3 r3,t5 t6 k5 k4,k4 k5 m3,r3 m3 r4,m3 k5 r5 r4,k5 t6 t7 r5,t7 t8 r5',
 [K('k2 k3 k4 k5',2),K('u3 u4 u5',.6)],{u0:3,t8:3,r0:3,r4:1,s1:3,u5:1.5},{aba:5,fora:()=>[-.3,.1,1]});
export const furosDentro=()=>{const m=new Malha();for(const s of [1,-1])m.junta(torno([818,246,126*s],uni([-.25,0,s]),[[12,-1],[12,.8],[10.6,1],[9.8,-1],[0,-1]],30));return m};
export const parafDentro=()=>{const m=new Malha();for(const s of [1,-1])m.junta(torno([818,246,126*s],uni([-.25,0,s]),[[6,-1],[6,.2],[4.6,.6],[2.6,.6],[2.4,-.4],[0,-.4]],24));return m};
export const dobradica=()=>caixa([597,640,0],[34,16,86],3).junta(torno([610,634,-46],[0,0,1],[[0,0],[7,0],[7,92],[0,92]],20)).junta(caixa([608,618,0],[16,30,74],2)).junta(caixa([490,600,0],[150,16,210],5));
/* Forro preto por dentro da frente, em cima do para-lama */
export const forroFrente=()=>peca('a0 1164,692,28;a1 1140,690,58;a2 1108,677,106;a3 1069,646,140;a4 1036,611,150;a5 1005,574,148;c0 1164,698,0;c1 1140,712,0;c2 1108,724,0;c3 1069,730,0;c4 1036,728,0;c5 1005,720,0','c0 a0 a1 c1,c1 a1 a2 c2,c2 a2 a3 c3,c3 a3 a4 c4,c4 a4 a5 c5',[],{},{espelha:true,aba:2,fora:()=>[0,-1,0]});
export const miolo=()=>placa([[-120,716],[100,680],[300,628],[440,570],[500,540],[470,420],[430,300],[310,320],[285,420],[240,500],[150,566],[0,630],[-120,676]],-88,88,{ch:12,passo:18}).junta(placa([[500,520],[570,522],[600,470],[690,452],[704,430],[660,400],[560,400]],-54,54,{ch:14,passo:18})).junta(placa([[940,790],[1000,790],[1050,740],[1080,690],[1000,560],[940,480],[900,520],[950,660]],-90,90,{ch:18,passo:18}));

/* ---------- Banco: mais baixo que o de 2025 e com a ponta da frente redonda ---------- */
const tira=l=>curva(l.map(([x,y])=>[x,-y]));
export const banco=()=>assento({de:-140,ate:619,topo:tira([[-140,820],[-134,832],[-99,826],[-22,820],[56,818],[118,813],[165,800],[212,787],[275,775],[337,770],[400,771],[462,775],[494,771],[525,757],[557,729],[588,695],[608,671],[619,656]]),baixo:tira([[-140,808],[-81,785],[19,741],[104,722],[225,692],[346,657],[406,631],[467,611],[497,606],[533,612],[573,628],[600,643],[619,651]]),larg:curva([[-140,46],[-115,84],[-60,110],[19,123],[104,131],[225,139],[346,141],[406,139],[467,134],[497,130],[533,117],[573,93],[600,68],[619,40]]),P:(u,v,z=0)=>[u,-v,z],k:.5,frente:.05});

/* ---------- Tampa preta embaixo da lateral: a faceta em ponta e a placa em volta do motor ---------- */
export const tampaInferior=()=>peca(`rb 211,366,150;rc 201,377,139;q1 262,474,155;ft 297,461,174;V 333,435,179;ap 467,414,137;k1 337,466,156;k2 408,455,153;k3 458,440,141;k4 510,424,125;jn 508,414,120;
  e1 246,352,139;lo 330,379,140;pa 466,407,129;pc 331,373,132;pt 314,363,118;pcb 379,277,131;ptb 354,288,109;pfb 448,254,131;fr1 432,343,144;fr2 461,384,146;fr3 508,406,140;g0 466,262,116;g1 453,345,126;g2 481,376,125;g3 530,402,118`,
 'rc q1 ft,rc ft V rb,ft q1 k1,ft k1 V,V k1 k2 ap,ap k2 k3,ap k3 k4 jn,rb V lo e1,V ap lo,lo ap pa pc,ap jn pa,pc pa fr1 pcb,pa jn fr3 fr2,pa fr2 fr1,pcb fr1 pfb,pc pcb ptb pt,fr1 fr2 g2 g1,fr2 fr3 g3 g2,fr1 g1 g0 pfb',
 [K('ft V ap',4),K('V rb',4),K('rb e1 lo ap',4),K('pc pa jn',4),K('pcb fr1 fr2 fr3',4),K('pfb fr1 fr2 fr3',4),K('pc pcb',4)],{rc:2,rb:2,ap:2,q1:3,g3:3,pfb:2.5,ptb:3,pt:2},{aba:4,fora:()=>[0,.1,1]});

/* ---------- Capa cromada do escapamento, com a ponta comprida e o rasgo no meio ---------- */
export const ESCAPE18=[[-176,294,197,45],[-160,293,196,48],[-60,284,186,48],[38,268,177,48],[160,243,171,45],[240,226,168,40],[330,207,163,32],[420,197,157,23],[520,190,149,17],[575,188,146,14]];
export const capaEscape=()=>peca(`T0 -134,352,195;T1 -59,339,188;T2 38,319,182;T3 177,292,177;T4 270,268,167;T5 380,244,159;T6 473,229,152;U1 -62,332,210;U2 38,309,215;U3 177,281,210;U4 268,255,198;U5 380,229,181;U6 480,214,167;
  V1 -36,303,229;V2 40,272,234;V3 177,240,224;V4 268,221,209;V5 380,207,188;V6 506,197,170;W1 -30,291,234;W2 44,260,236;W3 177,226,224;W4 262,209,207;W5 352,204,189;W6 520,189,164`,
 'T0 T1 U1,T1 T2 U2 U1,T2 T3 U3 U2,T3 T4 U4 U3,T4 T5 U5 U4,T5 T6 U6 U5,T0 U1 V1,U1 U2 V2 V1,U2 U3 V3 V2,U3 U4 V4 V3,U4 U5 V5 V4,U5 U6 V6 V5,T0 V1 W1,V1 V2 W2 W1,V2 V3 W3 W2,V3 V4 W4 W3,V4 V5 W5 W4,V5 V6 W6 W5',
 [K('T0 U1 U2 U3 U4 U5 U6',1.6),K('T0 V1 V2 V3 V4 V5 V6',3)],{T0:3,T6:3,W6:3,U6:2},{aba:4,fora:()=>[0,.4,1]});
export const PARAF_ESC=[[[38,300,222],uni([-.02,.42,1])],[[417,220,178],uni([.1,.3,1])]];
export function rasgoEscape(capa){const m=new Malha(),z=(x,y)=>{let a=0,b=0;for(const p of capa.v){const d=(p[0]-x)**2+(p[1]-y)**2;if(d>700)continue;const w=1/(d*d+4);a+=w*p[2];b+=w}return a/b};
  const l=[[180,274],[212,266],[244,256],[276,246],[306,236]].map(([x,y])=>[x,y,z(x,y)+.2]);return m.junta(tubo(l,q=>mix(1.2,3.2,Math.sin(Math.PI*q)),{lados:10,passo:6}))}
export {soma,sub};

/* Selo Combi Brake, só no lado direito do para-lama (até 2022): acompanha a superfície pela malha */
export function seloCombi(m){const V=m.v.filter(p=>p[2]>20),h=(x,y)=>{let a=0,b=0;for(const p of V){const d=(p[0]-x)**2+(p[1]-y)**2;if(d<300){const w=1/(d+4)**2;a+=w*p[2];b+=w}}return a/b+.9};
  const r=grade((u,v)=>{const x=1052+25*u+9.5*v,y=620-61*u-1.5*v;return [x,y,h(x,y)]},24,6);r.uv=[];for(let i=0;i<r.v.length;i++){const p=r.v[i],u=(620-p[1]-(p[0]-1052)*.158)/57.05;r.uv.push([u,(p[0]-1052-25*u)/9.5])}return r}
/* Fundo do farol: tigela em gomos no meio e pedaços planos em volta, cada um virado para um lado, com a lâmpada na frente */
export const refletorFarol=()=>{const h=(i,j)=>{const v=Math.sin(i*127.1+j*311.7)*43758.5;return (v-Math.floor(v)-.5)*2},o=pts(FAROL18),l=[...o,...o.slice(1,-1).reverse().map(([x,y,z])=>[x,y,-z])],cy=994,
    borda=g=>{const c=Math.cos(g),s=Math.sin(g);for(let i=0;i<l.length;i++){const a=l[i],b=l[(i+1)%l.length],ay=a[1]-cy,by=b[1]-cy,dy=by-ay,dz=b[2]-a[2],k=dy*c-dz*s;if(!k)continue;const t=(s*a[2]-c*ay)/k,y=ay+dy*t,z=a[2]+dz*t;if(t>=-1e-6&&t<=1+1e-6&&y*s+z*c>0)return [mix(a[0],b[0],t),Math.hypot(y,z)]}return [980,60]},
    P=(g,q,dx)=>{const [x,R]=borda(g),r=R*.985*q;return [mix(980,x-13,q*q)+dx,cy+r*Math.sin(g),r*Math.cos(g)]},m=new Malha(),n=28,Q=[.2,.42,.6,.8,1];
  for(let i=0;i<n;i++)for(let j=0;j<4;j++){const a=-Math.PI/2+i/n*2*Math.PI,b=a+2*Math.PI/n,e=i<n/2?i:n-1-i,s=i<n/2?1:-1,u=j?h(e,j)*3.2:1.2,v=j?h(j+31,e)*2.6:0,w=j===3?.35:1;
    m.junta(grade((p,q)=>P(mix(a,b,p),mix(Q[j],Q[j+1],q),((p-.5)*2*u*s+(q-.5)*2*v)*w+(j===3?0:1.6*Math.sin(q*Math.PI))),3,3))}
  return m.junta(torno([962,1000,0],[1,.05,0],[[17,0],[17,24],[14,27],[0,28]],40))};

/* Para-lama da frente pintado (gira com o guidão): mais redondo que o de 2025, com a ponta de trás mais comprida e dobrada */
export const paralamaD=()=>peca(`c0 1040,664,0;c1 1125,678,0;c2 1187,677,0;c3 1261,667,0;c4 1335,642,0;c5 1400,609,0;c6 1441,566,0;re 1024,640,72;r0 1044,635,86;r1 1112,660,82;r2 1190,656,74;r3 1262,643,66;r4 1334,614,55;r5 1398,585,38;
  rm 1040,597,96;fm 1076,588,106;m1 1145,608,105;m2 1202,614,97;m3 1262,612,82;rb 1062,550,112;f1 1110,529,122;bt 1097,522,119;e1 1158,550,117;e2 1212,578,108;e3 1242,591,97;e4 1307,587,69;e5 1390,576,42`,
 'c0 c1 r1 r0,c0 r0 re,c1 c2 r2 r1,c2 c3 r3 r2,c3 c4 r4 r3,c4 c5 r5 r4,c5 c6 r5,r0 fm rm re,fm f1 rb rm,f1 bt rb,r0 r1 m1 fm,m1 e1 f1 fm,r1 r2 m2 m1,m1 m2 e2 e1,r2 r3 m3 m2,m2 m3 e3 e2,m3 e4 e3,r3 r4 e4 m3,r4 r5 e5 e4,r5 c6 e5',
 [K('r0 fm f1',2.6),K('r1 r2 r3 r4',.8)],{c6:2,bt:2,f1:1.5,rb:1,re:1.5},{...FR,aba:4,fora:()=>[.3,1,.3]});

/* Forro escuro no vão entre o banco e a lateral, visto de cima */
export const vaoBanco=()=>peca('a0 -100,744,113;a1 19,725,131;a2 119,700,143;a3 214,676,148;a4 298,654,147;a5 376,627,142;a6 422,597,130;b0 -100,742,70;b1 19,723,80;b2 119,698,88;b3 214,674,92;b4 298,652,92;b5 376,625,90;b6 422,595,84','a0 a1 b1 b0,a1 a2 b2 b1,a2 a3 b3 b2,a3 a4 b4 b3,a4 a5 b5 b4,a5 a6 b6 b5',[],{},{aba:2,fora:()=>[0,1,0]});
