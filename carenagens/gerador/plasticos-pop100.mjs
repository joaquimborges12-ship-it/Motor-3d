// Carenagens da Pop 100, 2013 a 2015, em mm. Cada lado é uma peça só, da ponta do farol até embaixo do banco (61405 e 61406).
// As linhas saíram do cruzamento de cinco fotos (foto-pop100.mjs): estúdio, rua, loja e duas da peça solta. O erro ficou em torno de 5 mm.
import {tubo,torno,placa,caixa,grade,contorno,curva,mix,lim,soma,uni,suave,parafuso} from './geo.mjs';
import {casco} from './casco.mjs';
import {vidro,espelho} from './farol.mjs';
import {J,pts,faces,trilho,uvLado} from './plasticos-pop110.mjs';
const TAU=2*Math.PI,seq=(k,a,b)=>Array.from({length:b-a+1},(_,i)=>k+(a+i));

/* F beira do farol, g vinco de cima, T e m beira de cima e vinco do meio, q beira da faixa do pescoço, p e n faixa até o meio da moto,
   a e b degrau do parafuso, r campo da frente, c chanfro e l beira de baixo; v e w as duas quinas da frente do motor;
   s dobra perto do banco, k vinco comprido de trás, e beira de cima, u chanfro e d beira de baixo de trás. */
export function lateral(){
  const p=pts(`
   F0 1022,906,106; F1 1058,880,93; F2 1092,850,83; F3 1111,818,78; F4 1125,789,74; F5 1136,760,70; F6 1139,738,67; X 1135,715,62;
   g0 1013,865,122; g1 1058,839,126; g2 1093,814,121; g3 1117,784,112; g4 1129,752,93; T 973,831,124; y2 1023,795,129; y3 1055,776,120; y4 1084,755,107; y5 1110,736,90;
   m0 926,799,127; m1 970,787,143; m2 1002,768,145; m3 1032,752,135; m4 1064,738,119; m5 1098,726,97;
   q1 756,684,86; q2 795,711,88; q3 825,738,92; q4 857,762,101; q5 892,782,113;
   p1 857,802,50; p2 827,780,48; p3 800,751,48; p4 775,719,48; p5 749,689,48; p6 721,658,49; p7 691,646,45; p8 641,648,42;
   n1 857,803,.6; n2 828,782,.6; n3 798,748,.6; n4 774,717,.6; n5 748,687,.6; n6 721,655,.6; n7 693,644,.6; n8 641,644,.6;
   a1 838,693,104; a2 881,715,106; a3 926,739,109; a4 942,784,125; b0 829,676,122; b1 865,700,122; b2 901,723,123; b3 938,742,133; b4 960,780,139;
   r0 838,640,143; r1 884,620,135; r2 912,606,122; f0 885,664,141; f1 932,688,142; f2 985,722,143; h 1027,706,132;
   c1 812,512,112; c2 868,574,116; c3 942,637,119; c4 1012,676,114; c5 1080,706,91;
   l0 785,433,103; l1 827,483,101; l2 870,534,102; l3 912,584,104; l4 958,622,105; l5 1017,656,94; l6 1077,688,78;
   v1 752,649,102; v2 747,562,108; v0 739,476,106; w1 799,649,135; w2 775,562,125; w3 750,474,115; B 772,428,72; N 727,464,66; N1 649,475,46; N2 598,456,60; N3 557,440,80;
   s2 696,624,86; s1 615,620,97; s0 537,572,126; j1 690,560,99; j2 622,562,111; k7 674,483,107; k6 632,499,124; k5 588,515,137; k4 532,533,150;
   K0 205,609,146; K1 277,592,154; K2 388,568,155; K3 470,549,153; P 172,623,131; e1 222,612,138; e2 300,597,141; e3 390,581,139; e4 455,568,126; i0 512,582,108; i1 580,630,84;
   Q 203,579,122; u0 222,586,136; u1 262,567,132; u2 365,520,121; u3 465,475,110; u4 523,452,109; u5 600,474,101; d1 255,554,115; d2 359,505,103; d3 461,456,91; d4 519,431,92`);
  const f=faces(`F0 F1 g1 g0,F1 F2 g2 g1,F2 F3 g3 g2,F3 F4 g3,F4 F5 g4 g3,F5 F6 g4,F6 X g4,g0 g1 y2 T,T y2 m2 m1,T m1 m0,g1 g2 y3 y2,y2 y3 m3 m2,g2 g3 y4 y3,y3 y4 m4 m3,g3 g4 y5 y4,y4 y5 m5 m4,g4 X y5,y5 X m5,
   p1 p2 q5 m0,p2 p3 q4 q5,p3 p4 q3 q4,p4 p5 q2 q3,p5 p6 q1 q2,p6 p7 v1 q1,p7 s2 v1,p7 p8 s2,p8 i1 s1 s2,n1 n2 p2 p1,n2 n3 p3 p2,n3 n4 p4 p3,n4 n5 p5 p4,n5 n6 p6 p5,n6 n7 p7 p6,n7 n8 p8 p7,
   q1 q2 a1,q2 q3 a2 a1,q3 q4 a2,q4 q5 a3 a2,q5 m0 a4 a3,q1 a1 b0,a1 a2 b1 b0,a2 a3 b2 b1,a3 b3 b2,a3 a4 b4 b3,m0 m1 b4 a4,v1 q1 b0 w1,
   w1 b0 r0,b0 b1 f0 r0,b1 b2 f1 f0,b2 b3 f1,b3 b4 f2 f1,b4 m1 m2 f2,m2 m3 h f2,m3 m4 h,m4 m5 c5 h,m5 X c5,f1 f2 h c4,h c5 c4,f0 f1 c4 c3,r0 f0 c3 r1,r1 c3 r2,w1 r0 r1 w2,w2 r1 r2 c2,w2 c2 c1,w2 c1 w3,r2 c3 c2,
   w3 c1 l1 l0,c1 c2 l2 l1,c2 l3 l2,c2 c3 l4 l3,c3 c4 l5 l4,c4 c5 l6 l5,c5 X l6,v1 w1 w2 v2,v2 w2 w3 v0,v0 w3 l0 B,v0 B N,v0 N k7,
   v1 s2 j1 v2,s2 s1 j2 j1,s1 s0 k5 j2,s0 k4 k5,j2 k5 k6,j1 j2 k6 k7,v2 j1 k7 v0,i0 i1 s1 s0,e4 i0 s0,e4 s0 k4 K3,e3 e4 K3 K2,e2 e3 K2 K1,e1 e2 K1 K0,P e1 K0,
   P K0 u0 Q,K0 K1 u1 u0,K1 K2 u2 u1,K2 K3 u3 u2,K3 k4 u4 u3,k4 k5 u5 u4,k5 k6 k7 u5,Q u0 u1 d1,d1 u1 u2 d2,d2 u2 u3 d3,d3 u3 u4 d4,d4 u4 N3,N3 u4 u5 N2,N2 u5 N1,u5 k7 N N1`);
  const cantos={};for(const k of ['F0','X','l0','B','P','Q','n1','p1'])cantos[k]=9;for(const k of ['n8','p8','i1','i0'])cantos[k]=2;Object.assign(cantos,{m0:1,a3:2,b3:1.5,w3:1.4,v0:1.4,d4:.6,N:.6});
  const lado=casco({pontos:p,faces:f,nivel:4,aba:4,fio:.8,fora:()=>[.05,.15,1],uv:uvLado,cantos,vincos:[[['g0','g1','g2','g3','g4'],3.5],[['T','y2','y3','y4','y5'],1.5],[['m0','m1','m2','m3','m4','m5','X'],3.4],[['m0','q5','q4','q3','q2','q1','v1','v2','v0'],3.5],[['p1','p2','p3','p4','p5','p6','p7'],.8],
    [['b4','b3','b2','b1','b0','w1','w2','w3'],3.5],[['q1','a1','a2','a3','a4','m0'],3.2],[['r0','r1','r2'],2],[['w3','c1','c2','c3','c4','c5'],2],
    [['s2','s1','s0'],2.6],[['k7','k6','k5'],2.8],[['k5','k4'],2.4],[['k4','K3','K2','K1','K0','P'],3.3],[['Q','u0'],1.6],[['u0','u1','u2','u3','u4','u5','k7'],2.6]]});
  return lado;
}
/* ---------- Visor preto em cima do farol: reto em cima, largo no ombro e afinando para baixo (61300) ---------- */
export function visor(){
  const p=pts(`c0 998,989,0; c1 1043,962,0; c2 1088,922,0; c3 1124,880,0; c4 1151,839,0; m0 995,985,34; m1 1039,956,46; m2 1082,914,49; m3 1118,872,45; m4 1147,838,36;
    r0 989,972,64; r1 1002,950,90; r2 1031,908,101; r3 1066,878,93; r4 1106,840,80; s0 990,966,70`);
  const f=faces('c0 c1 m1 m0,c1 c2 m2 m1,c2 c3 m3 m2,c3 c4 m4 m3,m0 m1 r1 r0,m1 m2 r2 r1,m2 m3 r3 r2,m3 m4 r4 r3');
  return casco({pontos:p,faces:f,espelha:true,nivel:4,aba:3,fio:.8,fora:()=>[1,.6,0],cantos:{r0:.6,r1:.8,r2:1,r4:2.4},vincos:[],uv:([x,y,z])=>[z,1100-y]});
}
/* Tampa preta do painel, atrás do visor, com o velocímetro quadrado do lado esquerdo e a chave no direito */
export function painel(poe){
  const p=pts(`a0 1002,972,0; a1 1000,965,58; a2 1004,934,92; b0 985,918,0; b1 984,917,60; b2 996,900,105; c0 935,868,0; c1 936,866,66; c2 958,846,116; d0 868,822,0; d1 872,820,44; d2 912,806,108`);
  const f=[];for(const [i,l] of ['a','b','c'].entries())for(const j of [0,1])f.push([l+j,l+(j+1),'bcd'[i]+(j+1),'bcd'[i]+j]);
  poe('painel','preto',casco({pontos:p,faces:f,espelha:true,nivel:3,aba:3,fora:()=>[-.6,1,0],cantos:{a2:1,d2:9},vincos:[[['b0','b1','b2'],1]]}),36);
  const o=[958,892,-28],u=uni([-50,-50,0]),n=uni([-.707,.707,0]),P=(a,b,h)=>[o[0]+u[0]*b+n[0]*h,o[1]+u[1]*b+n[1]*h,o[2]+a];
  poe('velocimetro_aro','preto_brilho',placa(contorno([[-48,-30],[48,-30],[40,36],[-40,36]],12),2,9,{ch:2,passo:20}).move(q=>P(q[0],q[1],q[2])),34);
  poe('velocimetro_vidro','preto_brilho',placa(contorno([[-42,-25],[42,-25],[35,31],[-35,31]],9),9,10,{ch:.4,passo:20}).move(q=>P(q[0],q[1],q[2])),34);
  /* mostrador: arco, riscos, hodômetro e ponteiro */
  const G=Math.PI/180,arco=(r,a,b,g)=>tubo(Array.from({length:25},(_,i)=>{const t=mix(a,b,i/24)*G;return P(-r*Math.cos(t),15-r*Math.sin(t),10.3)}),g,{lados:6,passo:3}),risco=(t,a,b,g)=>tubo([a,b].map(r=>P(-r*Math.cos(t*G),15-r*Math.sin(t*G),10.3)),g,{lados:6});
  poe('velocimetro_escala','leitoso',J(arco(28,-22,202,1.3),arco(16,0,180,.5),...Array.from({length:11},(_,i)=>risco(i*18,28,i%2?31:34,i%2?.4:.7)),...[[-9,5],[-9,11],[9,11],[9,5]].map((p,i,l)=>{const q=l[(i+1)%4];return tubo([P(p[0],p[1],10.3),P(q[0],q[1],10.3)],.35,{lados:6})})),40);
  poe('velocimetro_ponteiro','vermelho',J(tubo([P(-30,16,11),P(7,15,11)],.9,{lados:8})),40);
  const c=[948,884,66];poe('chave','preto_brilho',J(torno(c,n,[[19,-2],[19,8],[16,11],[0,11]],30)),34);poe('chave_miolo','zinco',torno(soma(c,n,11),n,[[9,0],[8,1.5],[0,1.5]],24),34);
}
/* ---------- Queixo preto embaixo do farol, por dentro da beira da lateral ---------- */
export function queixo(){
  const p=pts(`a0 1164,712,0; a1 1156,710,40; a2 1132,714,63; b0 1184,706,0; b1 1168,703,46; b2 1137,707,69; c0 1150,676,0; c1 1130,672,52; c2 1084,680,79; d0 1080,640,0; d1 1066,640,54; d2 1018,642,92; e0 1005,590,0; e1 994,592,50; e2 948,598,96; g0 960,540,0; g1 950,545,46; g2 905,556,96`);
  const f=[],l=['a','b','c','d','e','g'];for(let i=0;i<5;i++)for(let j=0;j<2;j++)f.push([l[i]+j,l[i]+(j+1),l[i+1]+(j+1),l[i+1]+j]);
  return casco({pontos:p,faces:f,espelha:true,nivel:3,aba:3,fora:()=>[1,-1,0],cantos:{},vincos:[[['b0','b1','b2'],1.6],[['b1','c1','d1','e1'],1]]});
}
export function farol(poe){
  const c=[[1152,836],[1167,810],[1178,782],[1184,752],[1182,730],[1168,712]],e=[[1090,838,82],[1104,812,77],[1118,784,73],[1129,754,69],[1132,732,66],[1130,712,60]],fila=(q,fx)=>c.map((p,i)=>[mix(p[0],e[i][0],fx),mix(p[1],e[i][1],fx),e[i][2]*q]),y=768,x=1150;
  const V=vidro({c:c.map(p=>[...p,0]),a:fila(.36,.08),b:fila(.7,.36),e});
  poe('farol_lente','vidro',V.lente(),60);poe('farol_refletor','visor_farol',espelho(V.na,{y,raio:[56,74],funda:46,cols:[-1,-.8,-.6,-.42,-.25,-.08,.08,.25,.42,.6,.8,1],uv:p=>[(p[2]+110)/220,(p[1]-680)/190]}),42);
  poe('farol_lampada','friso_vidro',torno([x-20,y,0],[1,0,0],[[7,-6],[7.5,2],[8,12],[7.4,18],[5,23],[0,25]],32),40);poe('farol_soquete','prata',torno([x-20,y,0],[1,0,0],[[15,-6],[14,-1],[10,1],[4,1],[3,14],[0,15]],36),40);
  /* borracha preta em volta da lente */
  const l=[...e,[1158,707,30],[1168,706,0]],volta=[...l,...l.slice(0,-1).reverse().map(p=>[p[0],p[1],-p[2]])];
  poe('farol_guarnicao','preto',J(tubo(volta.map(p=>[p[0]-4,p[1]-(p[1]<725?2:0),p[2]+Math.sign(p[2])*1.5]),4,{lados:10,passo:5})),36);
}
/* ---------- Para-lama da frente: ponta, abas por fora das bengalas e a saia de trás com quatro frisos, tudo numa peça ---------- */
export function paralama(){
  const p=pts(`c0 1040,658,0; c1 1088,677,0; c2 1130,687,0; c3 1171,685,0; c4 1212,677,0; c5 1254,665,0; c6 1315,637,0; c7 1371,610,0;
    k0 1036,652,70; k1 1082,656,78; k2 1125,658,74; k3 1168,657,66; k4 1212,650,59; k5 1256,644,52; k6 1312,628,46; k7 1362,609,29;
    m0 1024,636,112; m1 1046,640,117; m2 1088,634,110; m3 1130,630,88; m4 1170,630,74; e0 986,611,102; e1 1025,583,106; e2 1066,554,108; e3 1106,556,111; e4 1117,586,96; e5 1150,602,76; e6 1198,607,64; e7 1251,610,53; e8 1310,608,45; e9 1362,604,31; x 1076,594,114`);
  const f=faces('c0 c1 k1 k0,c1 c2 k2 k1,c2 c3 k3 k2,c3 c4 k4 k3,c4 c5 k5 k4,c5 c6 k6 k5,c6 c7 k7 k6,k0 k1 m1 m0,k1 k2 m2 m1,k2 k3 m3 m2,k3 k4 m4 m3,m0 m1 x e1,m0 e1 e0,e1 x e2,x e3 e2,m1 m2 e4 x,x e4 e3,m2 m3 e5 e4,m3 m4 e6 e5,k4 k5 e7 e6 m4,k5 k6 e8 e7,k6 k7 e9 e8,k7 c7 e9');
  const cima=casco({pontos:p,faces:f,espelha:true,nivel:4,aba:4,fio:.8,fora:()=>[.3,1,0],uv:([x,y,z])=>[x,500+200*Math.atan2(z,y-470)],cantos:{e0:1.6,e2:1.8,e3:1.6,c7:1},vincos:[[['m0','m1'],1.4],[['m1','x','e2'],2.2],[['m1','m2','m3','m4'],1],[['k3','k4','k5','k6','k7'],1.3]]});
  const tras=trilho([[1010,640,0],[958,572,0],[921,508,0],[897,428,0],[891,350,0],[899,285,0],[918,259,0]]),fr=trilho([[1046,612,56],[1008,545,58],[985,507,58],[970,460,57],[950,364,54],[937,314,46],[920,261,14]]);
  const lar=curva([[0,56],[.4,58],[.75,54],[.88,44],[.96,26],[1,8]]),P=(s,t,d=0)=>{const a=mix(-1,1,t),g=a*Math.PI/2,k=(1-Math.cos(g))**1.7,q=tras(s),r=fr(s),w=lar(s);return [mix(q[0],r[0],k)-d,mix(q[1],r[1],k),Math.sign(g)*w*Math.abs(Math.sin(g))**.82]};
  const m=J(cima,grade((s,t)=>P(s,1-t),60,50),grade((s,t)=>{const o=P(s,t),e=1-Math.abs(2*t-1)**10;return [o[0]+2.5*e,o[1],o[2]*(1-.03*e)]},60,50));
  for(let i=0;i<4;i++){const s0=.55+i*.05;m.junta(grade((u,v)=>P(mix(s0,s0+.036,u),mix(.75,.25,v),1+7*Math.sin(Math.PI*u**.7)*Math.min(1,Math.sin(Math.PI*v)*4)),8,24))}
  return m;
}
/* ---------- Setas quadradas da frente: pé preto na lateral e lente âmbar na ponta ---------- */
export function setas(poe){
  const o=[1024,704,132],d=uni([.18,0,1]),x=uni([1,0,-.18]),P=(a,b,h)=>soma(soma([o[0],o[1]+b,o[2]],x,a),d,h),LL=m=>J(m,m.espelhada());
  /* contorno de cantos redondos, esticado para cada fatia: [meia largura, meia altura, distância da lateral] */
  const N=48,sg=(x,k)=>Math.sign(x)*Math.abs(x)**k,seco=l=>grade((s,t)=>{const u=s*(l.length-1),i=Math.min(l.length-2,Math.floor(u)),[w,h,z]=[0,1,2].map(e=>mix(l[i][e],l[i+1][e],u-i)),g=t*TAU;return P(w*sg(Math.cos(g),.42),h*sg(Math.sin(g),.42),z)},(l.length-1)*4,N);
  poe('r_pisca_f','preto',LL(seco([[24,30,-8,10],[20,25,2,9],[17,22,9,8],[20,25,14,8],[23,27,18,8],[23,27,30,8],[21,25,30,8]])),34);
  poe('r_pisca_f_lente','lente_ambar',LL(seco([[22,26,29,8],[22.5,26.5,46,9],[21.5,25.5,58,10],[18,22,65,11],[10,13,68,9],[0,0,69,0]])),34);
  poe('r_pisca_f_fundo','ambar',LL(seco([[20,24,30,7],[0,0,31,0]])),34);
}
/* ---------- Lanterna: vermelha no meio e âmbar dos lados, em gota, logo embaixo do banco ---------- */
export function lanterna(poe){
  const g=(d,r)=>{const q=pts(`c0 -253,766,0; c1 -256,738,0; c2 -233,690,0; c3 -190,650,0; k0 -238,765,56; k1 -243,736,66; k2 -220,690,72; k3 -178,651,62;`);
    const e=pts(`e0 -210,762,95; e1 -166,735,113; e2 -128,707,117; e3 -103,662,107; b0 -222,740,86; b1 -196,704,99; b2 -150,662,92`);const mv=o=>Object.fromEntries(Object.entries(o).map(([k,p])=>[k,[p[0]+d,p[1]+(k[1]==='3'?r:0),Math.max(0,p[2]-(p[2]?r*.8:0))]]));return [mv(q),mv({k0:q.k0,k1:q.k1,k2:q.k2,k3:q.k3,...e})]};
  const F1=faces('c0 c1 k1 k0,c1 c2 k2 k1,c2 c3 k3 k2'),F2=faces('k0 k1 b0 e0,k1 k2 b1 b0,k2 k3 b2 b1,e0 b0 e1,b0 b1 e2 e1,b1 b2 e3 e2,k3 e3 b2');
  const [a,b]=g(0,0),[a2,b2]=g(8,5),me=(p,x)=>casco({pontos:p,faces:F1,espelha:true,nivel:4,aba:x,fio:0,fora:()=>[-1,-.3,0],cantos:{k0:9,k3:9},vincos:[]}),la=(p,x)=>{const m=casco({pontos:p,faces:F2,nivel:4,aba:x,fio:0,fora:()=>[-.6,-.2,1],cantos:{k0:9,k3:9,e0:2,e3:2},vincos:[]});return J(m,m.espelhada())};
  poe('r_lanterna_fundo','fundo_vermelho',me(a2,0),34);poe('r_lanterna_fundo_lado','ambar',la(b2,0),34);poe('r_lanterna_lente','lente_vermelha',me(a,3),34);poe('r_lanterna_lente_lado','lente_ambar',la(b,3),34);
  const L=[[1,-.6],[-1,-.6]];poe('r_lanterna_risco','preto_fosco',J(...[1,-1].map(s=>tubo(['k0','k1','k2','k3'].map(k=>[a[k][0]-1,a[k][1],a[k][2]*s]),1.3,{lados:6,passo:4}))),34);
}
/* ---------- Para-lama de trás: numa peça só, o corpo preto embaixo do banco e a aba larga da placa ---------- */
export function paralamaTras(poe){
  const p=pts(`t0 112,640,134; t1 60,662,133; t2 0,682,131; t3 -60,697,127; t4 -104,712,121; t5 -136,722,118; h0 105,622,130; h1 60,634,130; h2 5,646,129; h3 -40,656,124; h4 -88,664,113;
    b0 100,600,116; b1 62,609,120; b2 15,618,120; b3 -28,623,117; b4 -58,625,113; b5 -80,614,109; f1 -117,579,102; f2 -165,536,88; f3 -213,492,72; f4 -252,462,60; f5 -288,440,50; f6 -322,424,40;
    v0 -112,652,104; v1 -120,628,90; v2 -170,572,78; v3 -222,512,66; v4 -280,452,53; v5 -324,422,42;
    c0 -160,652,0; c1 -170,630,0; c2 -208,586,0; c3 -260,522,0; c4 -304,459,0; c5 -332,419,0; s0 -152,652,60; s1 -160,630,66; s2 -200,582,64; s3 -252,518,55; s4 -300,456,44; s5 -331,419,32`);
  const f=faces(`t0 t1 h1 h0,t1 t2 h2 h1,t2 t3 h3 h2,t3 t4 h4 h3,t4 t5 v0 h4,h0 h1 b1 b0,h1 h2 b2 b1,h2 h3 b3 b2,h3 h4 b4 b3,h4 v0 v1 b5 b4,v1 v2 f1 b5,v2 f2 f1,v2 v3 f3 f2,v3 v4 f5 f4 f3,v4 v5 f6 f5,
    v0 s0 s1 v1,v1 s1 s2 v2,v2 s2 s3 v3,v3 s3 s4 v4,v4 s4 s5 v5,s0 c0 c1 s1,s1 c1 c2 s2,s2 c2 c3 s3,s3 c3 c4 s4,s4 c4 c5 s5`);
  poe('paralama_traseiro','preto',casco({pontos:p,faces:f,espelha:true,nivel:3,aba:4,fio:.6,fora:()=>[-.3,.2,1],cantos:{t0:2,b0:2,t5:3,v5:1,f6:1,s0:1},vincos:[[['h0','h1','h2','h3','h4'],.8],[['h4','v0'],.8],[['v1','v2','v3','v4','v5'],2]]}),34);
  /* placa sem número e o apoio dela */
  const a=[-176,622,0],b=[-272,500,0],L=Math.hypot(b[0]-a[0],b[1]-a[1]),e=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[e[1],-e[0]].map(k=>k*(e[1]>0?1:1)),s=n[0]<0?1:-1,P=(k,z,h)=>[a[0]+e[0]*k+n[0]*h*s,a[1]+e[1]*k+n[1]*h*s,z];
  poe('r_placa','placa_moto',placa([[2,-93,1],[2,93,1],[158,93,1],[158,-93,1]],0,1.6,{passo:30,ch:.4}).move(q=>P(q[0],q[1],14+q[2])),30);
  poe('r_placa_faixa','preto_fosco',placa([[5,-90,1],[5,90,1],[27,90,1],[27,-90,1]],0,.4,{passo:40,ch:.1}).move(q=>P(q[0],q[1],15.8+q[2])),30);
  poe('r_placa_parafusos','zinco',J(...[-62,62].map(z=>torno(P(16,z,15.6),[n[0]*s,n[1]*s,0],[[6,0],[6,2],[4,4],[0,4]],18))),34);
  poe('r_placa_base','preto',placa([[6,-70,1],[6,70,1],[90,60,1],[90,-60,1]],-2,13,{passo:20,ch:3}).move(q=>P(q[0],q[1],q[2])),34);
}
/* ---------- Banco comprido, com o bico entre as laterais ---------- */
export function banco(){
  const x=[658,612,560,505,430,340,240,140,30,-70,-160,-215,-250],top=curva([[-256,762],[-245,786],[-212,808],[-160,821],[-106,824],[9,816],[119,807],[180,801],[260,794],[320,784],[436,765],[529,755],[569,730],[620,703],[660,672]].map(q=>q)),
    lar=curva([[-256,54],[-245,74],[-212,98],[-160,117],[-70,132],[30,142],[140,148],[340,149],[430,143],[505,128],[560,106],[612,76],[658,40]]),baixo=curva([[-256,758],[-215,763],[-160,735],[-100,709],[0,681],[130,638],[240,607],[350,580],[454,550],[520,569],[570,612],[610,645],[660,664]]);
  const p={},f=[];x.forEach((X,i)=>{const T=top(X),B=baixo(X),w=lar(X),H=T-B,k=Math.min(1,H/90);p['a'+i]=[X,T,0];p['b'+i]=[X,T-3*k,w*.5];p['c'+i]=[X,T-14*k,w*.8];p['d'+i]=[X,mix(B,T,.55),w*.99];p['e'+i]=[X,B+8*k,w];p['g'+i]=[X,B-4,w*.93];
    if(i)for(const [m,n] of ['ab','bc','cd','de','eg'])f.push([m+(i-1),m+i,n+i,n+(i-1)])});
  p.z1=[-254,757,0];p.z2=[663,664,0];
  return casco({pontos:p,faces:[...f,['a12','b12','z1'],['b12','c12','z1'],['c12','d12','z1'],['d12','e12','z1'],['e12','g12','z1'],['a0','z2','b0'],['b0','z2','c0'],['c0','z2','d0'],['d0','z2','e0'],['e0','z2','g0']],espelha:true,nivel:3,aba:3,fio:0,fora:q=>[0,1,q[2]*.02],uv:uvLado,cantos:{g12:1},vincos:[[Array.from({length:7},(_,i)=>'c'+(i+1)),.9],[Array.from({length:12},(_,i)=>'e'+i),1.2]]});
}
