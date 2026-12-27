// Plásticos da CG 160 Titan de 2022 a 2024 refeitos pelas dobras. Pontos em mm, achados juntando as fotos das peças soltas com as fotos da moto (três quartos, frente e lateral).
import {justa} from './plasticos-bros2013.mjs';
import {casco} from './casco.mjs';
import {pele} from './paralama-bros150.mjs';
import {cunha,fura,linhas,naChapa,pontosParalama,seq,queixo,uvLado} from './plasticos-titan160.mjs';
import {caixa,chapa,cil,contorno,grade,torno,curva,lim,Malha,mix,placa,soma,suave,tubo,uni} from './geo.mjs';
const v=(s,f)=>[s.split(' '),f];

/* ---------- Lateral do farol: a asa de cima dobra num vinco que vai da ponta de trás até a ponta da frente; do vinco desce a perna, com o degrau por dentro e o gancho por fora ---------- */
export const FURO22=[1062,957,132];
export function lateralFarol22(o={}){
  const P={A:[964,1027,116],a1:[1017,1019,106],a2:[1068,1008,95],C:[1105,1002,75],c2:[1124,992,66],c3:[1152,970,53],TF:[1181,945,38],TF2:[1178,941,37],
    q3:[1003,1012,130],q2:[1037,999,140],q1:[1067,987,141],R:[1096,971,132],t1:[1112,965,102],t2:[1140,955,68],l1:[1157,947,68],l2:[1136,951,95],K:[1112,953,117],
    e3:[976,998,122],e2:[992,969,126],e1:[1011,938,118],E:[1036,902,102],O:[1062,957,136],O1:[1080,921,134],
    d1:[1115,938,133],d2:[1133,907,125],d3:[1151,875,114],i1:[1130,922,113],i2:[1145,892,107],i3:[1159,866,100],S1:[1174,842,93],S2:[1193,827,78],s3:[1194,811,73],B1:[1195,794,67],
    m1:[1108,877,127],m2:[1143,838,109],m3:[1163,812,99],b1:[1176,788,78],B2:[1156,787,88],r2:[1125,800,87],r3:[1093,825,88],H:[1070,853,88],h1:[1101,843,96],N:[1140,829,96],
    n1:[1119,851,100],n2:[1092,868,104],n3:[1064,885,104]};
  const m=justa(P,`A a1 q3,a1 a2 q2 q3,a2 C q1 q2,C c2 R q1,c2 c3 t1 R,c3 t2 t1,c3 TF TF2 t2,R t1 l2 K,t1 t2 l1 l2,t2 TF2 l1,
    A q3 e3,q3 q2 e2 e3,q2 q1 O e1,q2 e1 e2,q1 R d1 O,O d1 O1,O O1 E e1,K R d1 i1,i1 d1 d2 i2,i2 d2 d3 i3,i3 d3 S1,
    O1 d1 d2 m1,m1 d2 d3 m2,O1 m1 n3 E,m1 n2 n3,m1 m2 n1 n2,m2 N n1,d3 S1 S2 m2,m2 S2 s3 m3,m2 m3 N,m3 s3 B1 b1,m3 b1 B2,N m3 B2 r2,h1 N r2 r3,H h1 r3`,
   {nivel:4,aba:7,fio:.9,fora:()=>[0,.15,1],dobra:[0,0,-1],uv:uvLado,
    vincos:[v('A q3 q2 q1',.8),v('q1 R t1 t2 TF2',2),v('R d1 d2 d3 S1',1.3),v('O1 m1 m2 m3',.6),v('N m3',.8)],
    cantos:{A:1.6,C:1.2,TF:3,TF2:3,K:3,S1:2.4,S2:2,B1:2.4,B2:1.4,H:2.4,N:3,E:.6,R:1.2},...o},['O','O1','m1','m2','m3','d1','d2','d3']);
  return fura(m,FURO22,25,9);
}

/* ---------- Bolha: domo de ombros largos com a quina no meio, a beirada que abre junto da asa pintada e o desenho em V rebaixado na testa ---------- */
/* câmera da foto do farol completo solto, para o desenho em V */
const CF={"f":1505.21907,"c":[304.3334,477.65742],"p":[1621.70374,1174.77321,19.57637],"R":[[-0.09386,-0.03185,-0.99508],[0.44594,-0.89496,-0.01342],[-0.89013,-0.445,0.0982]]},naF=([x,y,z])=>{const a=[x-CF.p[0],y-CF.p[1],z-CF.p[2]],q=CF.R.map(l=>l[0]*a[0]+l[1]*a[1]+l[2]*a[2]);return [CF.f*q[0]/q[2]+CF.c[0],CF.f*q[1]/q[2]+CF.c[1]]};
/* Rebaixo em V na testa: a chapa cai de uma vez na linha de cima e do lado de fora, e volta aos poucos. Antes, a malha é repartida ali */
function vincoBolha(m){
  const lab=curva([[0,364],[45,349],[82,331],[111,296]]),lado=curva([[285,112],[331,103],[398,88],[440,82]]),n=uni([.66,.75,0]),
    fd=p=>{if(p[0]<1080)return 0;const [u,v]=naF(p),h=Math.abs(u-517);if(h>116||v<285||v>440)return 0;const dl=v-lab(Math.min(h,111)),dx=lado(v)-h;if(dl<=0||dx<=0)return 0;const larg=mix(18,30,lim(h/100)),q=Math.min(dl/larg,dx/9);return -4.6*lim(q)*(1-suave(365,440,v))},
    perto=p=>{if(p[0]<1080||p[1]<930)return false;const [u,v]=naF(p);return Math.abs(u-517)<125&&v>280&&v<450};
  for(let k=0;k<2;k++){const meio=new Map(),T=[],M=(a,b)=>{const c=a<b?a+'_'+b:b+'_'+a;if(!meio.has(c)){meio.set(c,m.v.length);m.v.push(m.v[a].map((x,i)=>(x+m.v[b][i])/2));if(m.uv)m.uv.push([0,0])}return meio.get(c)};
    const marca=m.t.map(t=>t.some(i=>perto(m.v[i])));m.t.forEach((t,q)=>{if(marca[q])for(let i=0;i<3;i++)M(t[i],t[(i+1)%3])});
    m.t.forEach((t,q)=>{const [a,b,c]=t;if(marca[q]){const x=M(a,b),y=M(b,c),z=M(c,a);T.push([a,x,z],[x,b,y],[z,y,c],[x,y,z]);return}
      const pol=[];for(let i=0;i<3;i++){const A=t[i],B=t[(i+1)%3],c2=A<B?A+'_'+B:B+'_'+A;pol.push(A);if(meio.has(c2))pol.push(meio.get(c2))}for(let i=1;i<pol.length-1;i++)T.push([pol[0],pol[i],pol[i+1]])});m.t=T}
  m.v=m.v.map(p=>{const d=fd(p);return d?soma(p,n,d):p});return m;
}
export function capaBolha22(o={}){
  const P={P:[1076,1071,0],p1:[1062,1058,42],p2:[1048,1037,83],S:[1026,1018,112],
    f1:[1111,1052,0],g1:[1098,1040.5,43],k1:[1084,1025,76],a2:[1067,1009,96],
    f2:[1140,1022,0],g2:[1128,1014.5,32],k2:[1115,1007,58],C:[1104,1003,76],
    f3:[1167,985,0],g3:[1157,982,25],k3:[1146,979,46],c3:[1134,986,60],
    f4:[1184,957,0],g4:[1177,956,20],k4:[1168,955,38],c4:[1163,961.5,47.5],
    Pf:[1196,936,0],g5:[1189,937.5,18],Q:[1179.5,941,35.5]};
  return justa(P,`P p1 g1 f1,p1 p2 k1 g1,p2 S a2 k1,f1 g1 g2 f2,g1 k1 k2 g2,k1 a2 C k2,f2 g2 g3 f3,g2 k2 k3 g3,k2 C c3 k3,f3 g3 g4 f4,g3 k3 k4 g4,k3 c3 c4 k4,f4 g4 g5 Pf,g4 k4 Q g5,k4 c4 Q`,
   {nivel:4,espelha:true,meio:1.6,aba:5,fio:.8,fora:()=>[.6,1,0],vincos:[v('p2 k1',.4),v('k1 k2 k3 k4 Q',2.2)],cantos:{S:2,Q:2,Pf:1.6,P:.8,C:1},...o},['g1','g2','g3','g4']);
}
/* o vidro real é mais estreito que o desenhado antes, principalmente embaixo, e o canto de baixo sobe e recua */
export const noFarol22=m=>m.move(p=>{const w=p[2]*mix(.8,.925,lim((p[1]-790)/155)),q=lim((840-p[1])/50)*lim(Math.abs(w)/62,0,1.1)**2;return [p[0]-9*q-4*lim((p[1]-880)/60),p[1]+11*q-15*lim((p[1]-865)/80),w]});
const VID=[[1125,944,95],[1152,917,95],[1174,887,88],[1190,856,80],[1194,826,73],[1194,799,62]],DEN=[[1112,953,113],[1130,922,109],[1145,892,103],[1159,866,96],[1176,838,86],[1192,803,68]];
export function queixo22(){return queixo().move(p=>[p[0]-9,p[1]+14-2*lim((Math.abs(p[2])-25)/45),p[2]*mix(mix(.84,.8,lim((p[1]-760)/60)),.64,suave(1135,1085,p[0]))])}
export function bolha22(){
  const a=vincoBolha(capaBolha22());
  /* aba de dentro, atrás da capa: desce até o painel */
  a.junta(casco({pontos:{a0:[1071,1065,0],a1:[1057,1052,42],a2:[1043,1031,82],a3:[1023,1013,109],b0:[1040,1042,0],b1:[1033,1031,46],b2:[1022,1017,78],b3:[1003,1002,104]},faces:[['a0','a1','b1','b0'],['a1','a2','b2','b1'],['a2','a3','b3','b2']],vincos:[],cantos:{a3:9,b3:9},nivel:3,espelha:true,aba:3,fora:()=>[-1,.3,0]}));
  a.junta(queixo22());
  /* faixa preta entre a perna pintada e o vidro, com dois degraus em cunha */
  const pt={},n=VID.length;VID.forEach((p,i)=>{const d=DEN[i];pt['w'+i]=[d[0]-14,d[1]-3,d[2]-1];pt['d'+i]=[d[0]-1,d[1],d[2]-2];pt['m'+i]=[0,1,2].map(c=>mix(d[c],p[c],.55)+(c===2?1.5:0));pt['v'+i]=[p[0]-1,p[1],p[2]+1]});
  const fx=casco({pontos:pt,faces:[...Array(n-1).keys()].flatMap(i=>[['w','d'],['d','m'],['m','v']].map(([x,y])=>[x+i,x+(i+1),y+(i+1),y+i])),vincos:[v('d0 d1 d2 d3 d4 d5',2),v('m0 m1 m2 m3 m4 m5',1.4)],cantos:{w0:9,d0:9,m0:9,v0:9,w5:9,d5:9,m5:9,v5:9},nivel:3,aba:3,fio:0,fora:()=>[0,0,1]});
  for(const [i,t] of [[1.15,.62],[2.55,.62]]){const em=(k,q)=>{const a=Math.min(n-2,Math.floor(k)),f=k-a;return [0,1,2].map(c=>mix(mix(DEN[a][c],DEN[a+1][c],f),mix(VID[a][c],VID[a+1][c],f),q))},m=new Malha(),A=em(i,.05),B=em(i+.75,t+.1),C=em(i+.95,.08),up=p=>soma(p,uni([.5,.1,1]),4.2),dn=p=>soma(p,[0,0,1],.4);
    const ids=[A,B,C].map(p=>m.ponto(dn(p),[0,0])),e=m.ponto(up(B),[0,0]),g=m.ponto(up(C),[0,0]);m.t.push([ids[0],e,g],[ids[0],ids[1],e],[ids[1],ids[2],g],[ids[1],g,e],[ids[0],g,ids[2]]);const c=m.v.reduce((s,p)=>soma(s,p,.2),[0,0,-6]);
    m.t=m.t.map(([x,y,z])=>{const s=(a,b)=>a.map((q,k)=>q-b[k]),u=s(m.v[y],m.v[x]),w=s(m.v[z],m.v[x]),N=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],k=s(m.v[x],c);return N[0]*k[0]+N[1]*k[1]+N[2]*k[2]<0?[x,z,y]:[x,y,z]});fx.junta(m)}
  a.junta(fx).junta(fx.espelhada());
  return a;
}
/* o copo preto do pisca, que enche o furo, e o painel preto entre a perna e a bengala */
export const copoPisca22=()=>cil([FURO22[0],FURO22[1],98],[FURO22[0]+1,FURO22[1],150],24.8,48,22.5);
export const painelFarol22=()=>placa([[1160,828],[1140,846],[1092,884],[1048,908],[1022,918],[1016,898],[1046,862],[1084,826],[1128,794]],-2,2,{passo:12,ch:1}).move(p=>[p[0],p[1],p[2]+82]);

/* ---------- Aranha: a peça preta de trás do farol, que segura o painel. Desenhada no plano dela (mm, x para o lado, y para baixo) e deitada como a bengala ---------- */
export function aranha22(){
  const e=.39,m=new Malha(),h=(u,v)=>[(u-512)*e,-v*e],esp=l=>[...l.map(p=>h(...p)),...[...l].reverse().filter(p=>p[0]!==512).map(p=>h(1024-p[0],p[1]))],roda=(u,v,r,n=20)=>Array.from({length:n},(_,i)=>{const [x,y]=h(u,v),g=i/n*2*Math.PI;return [x+r*e*Math.cos(g),y+r*e*Math.sin(g)]}),fino=l=>contorno(l.map(p=>[...p.slice(0,2),1]),5);
  const borda=fino(esp([[512,150],[640,140],[728,150],[752,100],[800,15],[808,35],[800,130],[776,240],[750,250],[735,300],[726,480],[762,565],[722,660],[718,690],[690,735],[650,735],[636,700],[636,850],[612,880],[572,866],[556,842],[512,842]]));
  const furos=[[[645,398],[682,398],[682,485],[638,488]],[[558,360],[620,360],[605,440],[558,440]]].flatMap(l=>[fino(l.map(p=>h(...p))),fino(l.map(p=>h(1024-p[0],p[1])))]);
  furos.push(contorno(esp([[512,440],[560,452],[590,470],[606,500],[598,550],[560,590],[512,602]]),5),fino(esp([[512,785],[546,785],[552,832],[512,832]])),roda(512,648,10),roda(512,768,8));
  for(const s of [1,-1])furos.push(roda(512+s*103,268,14),roda(512+s*88,838,17));
  m.junta(chapa(borda,furos,-2,2));
  const bloco=(l,a,b,ch=2)=>{for(const s of [1,-1])m.junta(placa(l.map(([u,v])=>[...h(512+s*(u-512),v),1]),a,b,{passo:9,ch}))},anel=(u,v,r,ri,z)=>m.junta(torno([...h(u,v),0],[0,0,1],[[r*e+2,0],[r*e,z],[ri*e+1,z],[ri*e,z-1],[ri*e,0]],28));
  /* nervuras em pé, beirada de fora, pernas de baixo e os dentes do painel */
  bloco([[630,300],[640,300],[640,700],[630,700]],0,13,1);bloco([[726,300],[735,300],[726,560],[716,690],[708,690],[716,480]],0,11,1);bloco([[556,360],[562,360],[562,440],[556,440]],0,8,.8);
  bloco([[575,690],[634,690],[634,790],[575,790]],0,15,5);bloco([[560,160],[640,150],[700,160],[690,215],[640,250],[585,235]],0,12,5);bloco([[512,170],[552,170],[562,215],[545,262],[512,262]],0,7,3);bloco([[752,150],[800,40],[796,130],[772,232],[752,240]],0,8,2);
  for(const s of [1,-1]){anel(512+s*103,268,30,14,9);anel(512+s*88,838,34,17,9)}anel(512,648,32,10,10);anel(512,768,16,8,5);
  /* meia-cana do meio, por onde passa o chicote */
  const cana=new Malha(),N=14;for(let j=0;j<=6;j++)for(let i=0;i<=N;i++){const g=Math.PI*i/N,[x,y]=h(512+64*Math.cos(g),mix(268,440,j/6));cana.ponto([x,y,Math.sin(g)*21+1])}for(let j=0;j<6;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i;cana.t.push([a,a+N+1,a+1],[a+1,a+N+1,a+N+2],[a,a+1,a+N+1],[a+1,a+N+2,a+N+1])}m.junta(cana);
  /* do plano para a moto: desce inclinada para a frente; os braços recuam até a ponta das asas pintadas */
  return m.move(([x,y,z])=>{const s=-y,r=z+26*suave(70,8,s)-20*suave(250,330,s);return [1004+.42*s-.907*r,1034-.907*s-.42*r,x]});
}

/* ---------- Aba do tanque, a parte pintada: o vinco firme corre da cauda até a ponta da frente e separa a face de cima da face de fora;
   embaixo, a garra tem a face de cima deitada, a quina e a face triangular, e a beirada grossa virada para a frente ---------- */
export const aba22=(o={})=>justa(`T0 690,909,174;T0b 690,892,178;fa 720,902,204;f1 758,888,224;f2 821,870,236;f3 874,853,236;f4 922,834,229;f5 966,814,218;C1 1006,790,206;f6 1028,759,197;f7 1049,729,189;f8 1070,699,179;P1 1089,670,169;P 1096,672,160;
  u1 732,914,170;u2 774,915,165;u3 816,911,159;u4 856,899,152;N1 893,884,146;N2 899,862,143;v1 962,797,141;vb 1000,764,142;v2 1028,739,151;v3 1062,705,157;
  w1 718,887,193;w2 749,880,211;W1 790,863,229;w3 824,829,235;w4 848,797,232;W2 873,765,229;w5 895,752,224;w6 920,738,218;w7 954,717,208;S 992,693,194;
  g0 794,871,235;h2 837,843,239;h3 877,814,235;h4 908,790,229;h5 945,770,219;h6 975,747,210;h7 1010,718,200;
  sd 972,688,196;s2 948,693,199;s3 917,701,201;Q2 882,709,202;q0 866,706,206;Q1 842,699,209;r1 881,686,212;r2 916,676,213;r3 947,667,213;E 978,658,213;
  x1 1012,682,190;B1 1031,672,192;b1 1003,665,205;b4 1068,671,177;
  e1 951,644,202;e2 926,629,188;Fk 908,606,180;e3 903,589,168;e4 901,574,158;V 901,562,150;k1 853,664,197;k2 866,629,184;k3 881,596,168;
  V2 906,561,145;g7 913,580,155;g6 923,601,166;gb 937,613,173;ga 955,624,179;g5 983,641,185;g4 1018,655,182;g3 1043,664,178;g1 1076,666,171`,
 `T0 u1 fa,u1 u2 f1 fa,u2 u3 f2 f1,u3 u4 f3 f2,u4 N1 f4 f3,N1 N2 f5 f4,N2 v1 C1 f5,v1 vb f6 C1,vb v2 f7 f6,v2 v3 f8 f7,v3 P P1 f8,
  T0 fa w1 T0b,fa f1 w2 w1,f1 g0 W1 w2,f1 f2 h2 g0,g0 h2 w3 W1,f2 f3 h3 h2,h2 h3 w4 w3,f3 f4 h4 h3,h3 h4 W2 w4,f4 f5 h5 h4,h4 h5 w5 W2,f5 C1 h6 h5,h5 h6 w6 w5,C1 f6 h7 h6,h6 h7 w7 w6,f6 f7 S h7,h7 S w7,f7 f8 x1 S,f8 b4 B1 x1,f8 P1 b4,
  Q1 q0 Q2 r1,Q2 s3 r2 r1,s3 s2 r3 r2,s2 sd E r3,sd S b1 E,S x1 B1 b1,Q1 r1 k1,r1 r2 e2 k1,r2 r3 e1 e2,r3 E e1,k1 e2 Fk k2,k2 Fk e3 k3,k3 e3 e4 V,
  P1 P g1 b4,b4 g1 g3 B1,B1 g3 g4 b1,b1 g4 g5 E,E g5 ga e1,e1 ga gb e2,e2 gb g6 Fk,Fk g6 g7 e3,e3 g7 V2 e4,e4 V2 V`,
 {nivel:4,aba:9,fio:.9,fora:()=>[0,.15,1],dobra:[0,0,-1],uv:uvLado,
  vincos:[v('fa f1 f2',1.2),v('f2 f3 f4 f5 C1 f6 f7 f8 P1',2.6),v('Q1 r1 r2 r3 E',2.6),v('E b1 B1 b4 P1',2.4),v('E e1 e2 Fk e3 e4 V',2.4),v('S x1 B1',1.4)],
  cantos:{T0:1.4,T0b:1.4,C1:.6,P1:3,P:3,N1:1.4,N2:1.2,W2:1.2,S:1,sd:1.2,Q2:1.6,Q1:1.6,E:1.4,Fk:1,V:2.6,V2:2.6},...o},['h2','h3','h4','h5','h6','h7','g0']);

/* Aba, a parte preta: a chapa que sobe do tanque até a pintada, com a janela de duas palhetas, o degrau debaixo da asa e a moldura em volta da garra */
export function abaPreta22(){
  const m=justa(`I0 692,889,177;i1 736,845,169;i2 768,813,174;i3 790,790,177;i4 809,767,182;i5 832,748,181;Kn 854,735,168;p0 693,898,174;p1 718,889,186;p2 749,882,202;a0 800,863,218;a1 779,856,218;a2 795,830,220;a3 816,800,219;a4 838,781,218;W 874,769,222;
  c0 804,860,203;c1 785,854,202;c2 801,829,203;c3 821,802,202;c4 841,785,202;cW 874,774,204;d0 812,866,203;d1 838,836,203;d2 862,803,202;d3 886,782,204;
  p5 896,756,217;p6 921,742,211;p7 955,721,201;pS 989,697,187;l1 881,732,184;l2 906,725,184;l3 932,714,182;l4 959,702,182;Ls 986,689,185;y1 832,727,157;y2 813,720,160;Fl 799,709,168;
  Q1 847,697,204;q0 867,702,201;Q2 882,705,198;s3 917,697,196;s2 948,689,193;sd 971,684,189;j1 812,674,163;j2 826,642,153;j3 842,610,145;j4 864,584,139;Vb 886,558,134;k1 858,662,192;k2 871,627,178;k3 886,595,162;V 903,570,147`,
   `I0 p0 p1 i1,i1 p1 p2 i2,i2 p2 a0 a1,i2 a1 a2 i3,i3 a2 a3 i4,i4 a3 a4 i5,i5 a4 W Kn,a0 a1 c1 c0,a1 a2 c2 c1,a2 a3 c3 c2,a3 a4 c4 c3,a4 W cW c4,c0 c1 c2 d0,c2 d1 d0,c2 c3 d2 d1,c3 c4 cW d3,c3 d3 d2,
    Kn W p5 l1,l1 p5 p6 l2,l2 p6 p7 l3,l3 p7 pS l4,l4 pS Ls,Kn l1 Q2 y1,y1 Q2 q0 y2,y2 q0 Q1 Fl,l1 l2 s3 Q2,l2 l3 s2 s3,l3 l4 sd s2,l4 Ls sd,Fl Q1 k1 j1,j1 k1 k2 j2,j2 k2 k3 j3,j3 k3 V j4,j4 V Vb`,
   {nivel:3,aba:7,fio:.8,fora:()=>[0,.1,1],dobra:[0,0,-1],uv:uvLado,vincos:[v('a0 a1 a2 a3 a4 W',2.4),v('c0 c1 c2 c3 c4 cW',1.6),v('Kn l1 l2 l3 l4 Ls',1.8)],cantos:{I0:1.6,p0:1.6,Kn:1.4,Fl:1.2,Vb:2,V:2,W:1.6,a1:1}},['c0','c1','c2','c3','c4','cW','d0','d1','d2','d3']);
  /* palhetas da janela */
  const pal=(A,B)=>m.junta(casco({pontos:{A,B,a:[A[0]+9,A[1]-17,203],b:[B[0]+9,B[1]-17,203],e:[A[0]-1,A[1]-1,200],f:[B[0]-1,B[1]-1,200]},faces:[['A','B','b','a'],['A','B','f','e']],vincos:[[['A','B'],3]],cantos:{A:9,B:9,a:9,b:9,e:9,f:9},nivel:2,aba:0,fio:0,fora:()=>[0,1,1]}));
  pal([812,830,217],[848,819,218]);pal([835,802,216],[870,794,217]);
  /* parede de dentro, atrás da beirada da frente */
  const L=[[1072,667,168],[1043,665,174],[1018,657,178],[983,644,181],[954,628,175],[936,616,169],[922,603,162],[913,582,152],[904,563,142]],P={},F=[];
  L.forEach((p,i)=>{P['a'+i]=p;P['b'+i]=[p[0]+8,p[1]-9,p[2]-26];P['c'+i]=[p[0]+6,p[1]-9,p[2]-52];if(i)for(const [q,r] of ['ab','bc'])F.push([q+(i-1),q+i,r+i,r+(i-1)])});
  return m.junta(casco({pontos:P,faces:F,cantos:{a0:9,a8:9,c0:9,c8:9},nivel:2,aba:3,fio:.6,fora:()=>[.6,-.8,.2]}));
}

/* ---------- Tampa preta de baixo (83541-KVS-J20, a mesma peça da Titan 2016 a 2018): o painel curvo de trás, a chapa com o losango em relevo, o rebaixo onde a tampa lateral encosta e a caixa do lado do cilindro ---------- */
export function tampaBaixo22(o={}){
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
export function furosBaixo22(m){
  const z=(x,y)=>naChapa(m,[x,y,0]),disco=(x,y,r)=>cil([x,y,z(x,y)-2],[x,y,z(x,y)+.5],r,28),a=disco(454,483,4.5);
  a.junta(disco(270,654,4.5));
  a.junta(placa([[517,569],[521,571.5],[526,569],[538,541],[536.5,537.5],[532,538]],-.6,.5,{passo:4,ch:0}).move(p=>[p[0],p[1],p[2]+z(p[0],p[1])]));a.junta(disco(581,628,4.5));
  for(const [x,y,g] of [[485,546,.2],[347,557,-.8]]){const c=Math.cos(g),s=Math.sin(g);a.junta(placa([[-6,-4],[6,-4],[6,4],[-6,4]].map(([p,q])=>[x+p*c-q*s,y+p*s+q*c]),-.6,.5,{passo:4,ch:0}).move(p=>[p[0],p[1],p[2]+z(x,y)]))}
  return a;
}

/* ---------- Tampa lateral (a do TITAN): lingueta que entra debaixo do banco com o degrau na frente, o vinco comprido que sobe da ponta de trás até a quina,
   a cunha em relevo embaixo do letreiro, o braço que corre debaixo do tanque e a beirada larga virada para dentro ---------- */
export const tampaLateral22=(o={})=>justa(`A 233,717,124;t1 291,712,128;t2 349,705,128;T1 406,696,135;T2 406,680,142;tb1 349,690,140;tb2 291,697,136;Ab 233,702,132;TV 469,672,145;t5 523,690,146;t6 570,712,148;t7 613,731,150;U 659,747,150;t9 727,737,152;G1 796,721,155;
  A1 233,681,141;m3 302,656,149;m2 369,636,159;m1 435,620,169;K 503,607,186;ca 549,626,178;cb 605,645,172;cc 660,662,166;cd 712,675,163;ce 762,680,161;GC 812,675,160;
  KL 515,594,166;b6 556,609,163;b5 603,627,159;b4 656,643,155;b3 709,659,153;b2 756,665,154;G2 818,657,157;
  l4 284,614,152;l3 332,567,158;l2 372,530,167;l1 398,506,171;D1 420,484,177;V 470,464,181;S0 325,599,156;Bu 443,541,179;Bt 440,532,188;Be 461,480,183;
  ga 495,572,187;gb 485,535,186;gc 477,499,184;fa 506,560,170;fb 496,523,171;fc 486,488,174`,
 `A t1 tb2 Ab,t1 t2 tb1 tb2,t2 T1 T2 tb1,Ab tb2 m3 A1,tb2 tb1 m2 m3,tb1 T2 m1 m2,T2 TV K m1,TV t5 ca K,t5 t6 cb ca,t6 t7 cc cb,t7 U cd cc,U t9 ce cd,t9 G1 GC ce,
  K ca b6 KL,ca cb b5 b6,cb cc b4 b5,cc cd b3 b4,cd ce b2 b3,ce GC G2 b2,A1 m3 l4,m3 m2 S0 l4,m2 m1 Bu S0,m1 K ga Bu,ga gb Bu,gb gc Be Bu,gc V Be,S0 Bu Bt,Bu Be Bt,S0 Bt l2 l3,S0 l3 l4,Bt D1 l1 l2,Bt Be V D1,
  K KL fa ga,ga fa fb gb,gb fb fc gc,gc fc V`,
 {nivel:4,aba:6,fio:.9,fora:()=>[0,0,1],dobra:[0,0,-1],uv:uvLado,
  vincos:[v('A1 m3 m2 m1 K',2.6),v('K ca cb cc cd ce GC',2.6),v('K ga gb gc V',2.8),v('S0 Bu Be',3),v('S0 Bt Be',3),v('Ab tb2 tb1 T2',1.6),v('TV K',.5),v('Bu Bt',2)],
  cantos:{A:3,T1:3,T2:2.4,TV:.6,U:.8,G1:3,G2:3,GC:1,A1:1.6,D1:1.6,V:3,K:1.6,KL:.4,Bt:2,Bu:2,S0:3,Be:3},...o},['tb1','tb2','S0','ga','gb','gc']);

/* ---------- Rabeta: a camada de trás, que afina até a lanterna, e o painel da frente por cima dela, com a dobra em diagonal e o degrau; entre o braço que segue o banco e o painel fica o recorte fundo ---------- */
export const rabeta22=(o={})=>justa(`W -7,775,222;a1 43,761,204;a2 90,744,184;a3 137,724,164;H 180,706,136;H2 170,697,127;n2 125,713,145;n1 78,729,167;N 29,744,193;w1 11,760,206
  ;p1 47,723,177;p2 68,698,157;P 92,668,135;q1 83,666,133;q2 70,664,127;q3 45,665,123;q4 16,675,118;Q -16,697,125;d3 -38,724,144;d2 -61,755,161
  ;d1 -87,787,177;Z -108,815,181;r1 -47,790,211;r2 -79,803,195;e1 -87,789,169;e2 -62,761,144;e3 -40,732,123;J0 -19,705,103;Jc -82,722,118;j2 -122,760,130
  ;j3 -160,790,122;j4 -194,818,118;j5 -214,836,116;E -225,855,130;s1 -135,826,164;s2 -163,837,152;s3 -196,849,144;tH 190,713,116;t6 163,729,124;t5 103,755,124
  ;t4 30,785,120;t3 -62,812,114;t2 -163,846,104;t1 -218,864,100`,
 `H a3 t6 tH,a3 a2 t5 t6,a2 a1 t4 t5,a1 W r1 t4,r1 r2 t3 t4,r2 Z s1 t3,s1 s2 t2 t3,s2 s3 t1 t2,s3 E t1,
  W a1 N w1,a1 a2 n1 N,a2 a3 n2 n1,a3 H H2 n2,Z r2 d1,r2 r1 d2 d1,r1 W d3 d2,W w1 Q d3,w1 N q4 Q,N p1 q3 q4,p1 p2 q2 q3,p2 P q1 q2,
  Z d1 e1,d1 d2 e2 e1,d2 d3 e3 e2,d3 Q J0 e3,Z e1 s1,s1 e1 e2 j2,e2 e3 Jc j2,e3 J0 Jc,s1 j2 j3 s2,s2 j3 j4 s3,s3 j4 j5 E`,
 {nivel:4,aba:8,fio:.9,fora:()=>[0,.1,1],dobra:[0,-.4,-.92],uv:uvLado,
  vincos:[v('H a3 a2 a1 W r1 r2 Z',1.8),v('Z s1 s2 s3 E',1.8),v('W w1 N',1.8),v('Z d1 d2 d3 Q',2.6),v('Z e1 e2 e3 J0',2.6)],
  cantos:{H:2,H2:2,tH:2,N:1,P:2,Q:1.6,Z:0,W:1,E:3,J0:3,Jc:1},...o},['e1','e2','e3','J0','s1']);
/* plástico preto do recorte, com as duas réguas em relevo */
export function janelaRabeta22(){
  const m=casco({pontos:{N:[24,746,177],m1:[79,728,156],m2:[126,713,137],m3:[170,697,119],b1:[150,680,117],b2:[122,667,118],b3:[92,661,119],c1:[60,694,142],i:[104,696,135]},
    faces:[['N','m1','i','c1'],['m1','m2','i'],['m2','m3','b1','i'],['i','b1','b2'],['i','b2','b3','c1']],cantos:{N:9,m3:3,b1:2,b2:2,b3:3},nivel:3,aba:5,fio:.6,fora:()=>[0,0,1]});
  return m.junta(cunha(m,[[50,729,0],[146,693,8],[140,681,8],[56,717,0]],3)).junta(cunha(m,[[62,706,0],[118,680,7],[108,670,7],[68,696,0]],3));
}
/* Rabeta central: afina para trás em facetas, com a frente recortada em curva e as duas orelhas do parafuso debaixo do banco */
export function rabetaCentral22(){
  const m=justa(`c0 -200,888,0;a0 -191,888,44;b0 -178,883,82;e0 -176,869,93;c1 -236,899,0;a1 -226,898,40;b1 -210,892,70;e1 -208,874,87;c2 -286,899,0;a2 -284,898,31;b2 -282,894,58;e2 -279,882,75;c3 -336,897,0;a3 -332,897,25;b3 -324,896,41;e3 -317,885,46`,
    `c0 a0 a1 c1,a0 b0 b1 a1,b0 e0 e1 b1,c1 a1 a2 c2,a1 b1 b2 a2,b1 e1 e2 b2,c2 a2 a3 c3,a2 b2 b3 a3,b2 e2 e3 b3`,
    {nivel:4,espelha:true,aba:6,fio:.9,fora:()=>[0,1,0],dobra:[0,-1,0],vincos:[v('c1 a1 b1',1.8),v('b0 b1 b2 b3',2.6)],cantos:{e0:3,e3:2,b3:1.6,b0:1.6}});
  const lado=[[-184,57],[-140,57],[-131,61],[-127,70],[-131,79],[-140,83],[-184,85]].map(p=>[...p,1]),ore=()=>chapa(contorno(lado,4),[Array.from({length:20},(_,i)=>[-140+7*Math.cos(i*Math.PI/10),70+7*Math.sin(i*Math.PI/10)])],-1.5,1.5);
  for(const s of [1,-1])m.junta(ore().move(([x,z,y])=>[x,868+y+(x+184)*-.12,s*z]));return m;
}
/* Para-lama da frente: a peça das CG 160 de 2016 a 2024 com a borda da gola arredondada, as nervuras de trás cheias e a mesma cor por dentro */
export function paralama22({P,r}=pontosParalama()){
  /* os ombros da parte de trás são uma nervura cheia: o alto fica largo e vira de uma vez para o lado */
  r.a=r.a.map((p,i)=>{const d=uni([p[0]-1315,p[1]-306]),k=i<7?1:.3;return [p[0]+d[0]*2.2*k,p[1]+d[1]*2.2*k,p[2]*(1+.3*k)]});P.c0[0]+=4;
  const Fa=[['a0','a1','h1','v'],['v','h1','h0','o'],['c0','c1','a1','a0']];for(let i=1;i<6;i++)Fa.push(['c'+i,'c'+(i+1),'a'+(i+1),'a'+i],['a'+i,'a'+(i+1),'h'+(i+1),'h'+i]);
  Fa.push(['h0','h1','j'],['h0','j','q0'],['q0','j','m'],['q0','m','q2','q1'],['h1','h2','j'],['j','k2','m'],['m','k2','q3','q2'],['h2','h3','k3','j'],['j','k3','k2'],['h3','h4','k4','k3'],['h4','h5','k5','k4'],['h5','h6','k5'],['q1','q2','b3','b0'],['q2','q3','b3'],['b0','b3','b2','b1']);
  const VF=[[seq('h',0,3),.65],[['h3','h4'],.3],[['h0','j','k2'],2.6],[['q1','q2','q3'],2]],KF={b1:9,b2:3,h0:3,o:3,q0:3,q1:2,q3:1},f=casco({pontos:P,faces:Fa,vincos:VF,cantos:KF,nivel:4,espelha:true,aba:3,fio:0,fora:p=>[0,1,0]});
  const C=[1315,306],tr=casco({...linhas({c:r.c,a:r.a,h:r.h,e:r.e}),vincos:[[seq('a',0,6),.8],[seq('h',0,6),.4]],cantos:{e3:2,e0:3},nivel:4,espelha:true,aba:2.5,fio:0,fora:p=>[p[0]-C[0],p[1]-C[1],p[2]*2]});
  /* parede de dentro da gola e das orelhas, que desce até a parte de trás */
  const g=linhas({c:[P.c0,P.a0,P.v,P.o,P.h0,P.q0].map(p=>[p[0]+.5,p[1]-1.5,p[2]]),b:[[1300,626,0],[1287,624,34],[1222,617,58],[1177,602,64],[1186,585,72],[1204,574,70]]});
  const gola=casco({...g,cantos:{c3:2,c4:9,b4:3,c5:9,b5:9},nivel:3,espelha:true,aba:2,fio:0,fora:p=>[-1,0,-p[2]*.01]});
  /* ressalto de trás com o furo redondo do segundo parafuso: abre a chapa e cobre a abertura com o ressalto, que desce até a beirada */
  const H=[1134,537],perto=(m,x,y)=>{let w=0,z=0;for(const p of m.v){if(p[2]<20)continue;const q=1/((p[0]-x)**2+(p[1]-y)**2+4)**2;w+=q;z+=q*p[2]}return z/w},chapaT={v:tr.v.map(p=>[...p])};
  const abre=tr.t.filter(t=>!t.every(k=>Math.abs(tr.v[k][2])>20&&Math.hypot(tr.v[k][0]-H[0],tr.v[k][1]-H[1])<13));tr.t=abre;
  const borda=(g,d)=>{const c=Math.cos(g),n=Math.sin(g);return n>0?16+d:Math.min((16+d)/Math.max(Math.abs(c),1e-6),(29+d*.3)/Math.max(-n,1e-6))},voltas=[[3,-2.5],[1.2,1.6],[0,2.8],['c',2.8,8.6],['c',2,7.4],['c',-9,7.2]],apoio=new Malha();
  for(const s of [1,-1])apoio.junta(grade((a,b)=>{const [d,h,rc]=voltas[Math.round(a*(voltas.length-1))],g=b*2*Math.PI*s,R=d==='c'?rc:borda(g,d),x=H[0]+R*Math.cos(g),y=H[1]+R*Math.sin(g);return [x,y,s*(perto(chapaT,x,y)+h)]},voltas.length-1,72));
  const m=new Malha().junta(f).junta(tr).junta(gola).junta(apoio);
  /* borda da gola: um rolete cheio que segue a beirada em U de uma orelha à outra */
  const s=casco({pontos:P,faces:Fa,vincos:VF,cantos:KF,nivel:4,aba:0,fio:0,fora:p=>[0,1,0],espelha:true}),n=new Map(),k=(a,b)=>a<b?a+'_'+b:b+'_'+a;
  for(const q of s.t)for(let i=0;i<3;i++){const e=k(q[i],q[(i+1)%3]);n.set(e,(n.get(e)||0)+1)}
  const viz=new Map();for(const [e,c] of n)if(c===1){const [a,b]=e.split('_').map(Number);(viz.get(a)||viz.set(a,[]).get(a)).push(b);(viz.get(b)||viz.set(b,[]).get(b)).push(a)}
  const d=(i,p)=>Math.hypot(...s.v[i].map((x,j)=>x-p[j])),perto2=p=>[...viz.keys()].reduce((a,b)=>d(b,p)<d(a,p)?b:a),ini=perto2(P.o),fim=perto2(P.o.map((x,j)=>j===2?-x:x));
  let linha=null;for(const w of viz.get(ini)){const l=[ini,w];while(l.at(-1)!==fim&&l.length<900){const z=viz.get(l.at(-1)).find(i=>i!==l.at(-2));if(z===undefined)break;l.push(z)}if(l.at(-1)===fim&&(!linha||l.length<linha.length))linha=l}
  const rolo=tubo(linha.map(i=>[s.v[i][0]+1.4,s.v[i][1]-2.2,s.v[i][2]]),2.7,{lados:12,passo:4});
  return new Malha().junta(m).junta(pele(m,2)).junta(rolo);
}
/* Capa da corrente do lado esquerdo: chapa facetada com a ponta comprida para trás e a perna que prende perto do eixo da roda */
export function capaCorrente22(){
  const B=[[470,440,3],[362,441],[215,446],[65,448],[-56,450],[-182,451,2],[-170,438,2],[-93,430],[-47,422,4],[-9,395,4],[-14,362,4],[-22,344,5],[-14,334,5],[6,334,5],[20,354,4],[29,378,4],[47,410,4],[56,402,4],[166,396,8],[238,352,8],[299,352],[372,366],[470,384,3]],L=contorno(B,5),z=-84,m=new Malha();
  m.junta(chapa(L,[],z,z+3)).junta(tubo([...L,L[0]].map(p=>[p[0],p[1],z+.6]),2.1,{lados:8,passo:9}));
  /* aba de cima, que passa por cima da corrente, e o miolo mais alto que faz o chanfro da borda */
  m.junta(placa([[470,436],[215,442],[65,444],[-56,446],[-150,447],[-150,450],[-56,450],[65,448],[215,446],[470,440]],z+1,-48,{passo:14,ch:1}));
  m.junta(placa(contorno([[462,428],[362,430],[215,434],[65,437],[-50,439],[-140,443],[-92,437],[-40,428],[2,398],[-3,362],[10,362],[34,410],[62,416],[172,410],[244,366],[299,364],[372,377],[462,394]],4),z-3,z+1,{passo:16,ch:2.4}));
  return m.junta(torno([-4,346,z-1],[0,0,-1],[[8.5,0],[8.5,1.5],[6.4,2],[6.4,5.5],[5.4,6.4],[0,6.4]],24));
}

/* ---------- Traseira: largura achada juntando a lateral, os dois três quartos e a frente ---------- */
/* Peça preta de cada lado, contínua: nasce debaixo da lateral pintada, passa pela alça e termina no bico em cima da lanterna */
export function carcaca22(){
  const m=casco({pontos:{k0:[-314,884,45],k1:[-279,881,75],k2:[-238,866,141],s2:[-196,833,146],s3:[-160,800,146],s4:[-125,768,144],s5:[-96,742,143],s6:[-46,713,132],B4:[-24,692,110],
    L0:[-304,874,34],L1:[-286,863,62],L2:[-254,835,80],L3:[-229,808,74],L4:[-224,789,52],B1:[-203,765,86],B2:[-152,740,108],B3:[-88,702,112],
    g0:[-303,881,4],g1:[-268,877,26],g2:[-196,866,56]},
    faces:[['k0','k1','L1','L0'],['k1','k2','L2','L1'],['k2','s2','L3','L2'],['s2','s3','B1','L3'],['L3','B1','L4'],['s3','s4','B2','B1'],['s4','s5','B3','B2'],['s5','s6','B4','B3'],['g0','g1','k1','k0'],['g1','g2','k2','k1']],
    vincos:[[['k0','k1','k2'],2.4],[['L0','L1','L2','L3','L4'],2]],cantos:{k0:4,g0:9,L0:2,k2:2,s6:2,B4:3,g2:9,L4:2},nivel:4,aba:15,fio:.8,fora:()=>[-.3,.3,1],dobra:[.8,-.1,-.59]});
  return m;
}
const BORDA=reta3([[-304,874,34],[-286,863,62],[-254,835,80],[-229,808,74],[-226,790,44]]),MEIO=curva3([[-317,879,0],[-300,863,0],[-272,833,0],[-246,805,0],[-233,786,0]]);
function reta3(l){return s=>{const q=Math.min(s,.9999)*(l.length-1),i=Math.floor(q),t=q-i;return l[i].map((v,e)=>mix(v,l[i+1][e],t))}}
function curva3(l){const f=[0,1,2].map(e=>curva(l.map((p,i)=>[i/(l.length-1),p[e]])));return s=>f.map(g=>g(s))}
const pele22=(s,a,d)=>{const e=BORDA(s),c=MEIO(s),k=Math.abs(a),q=k**2.2;return [mix(c[0],e[0],q)+d,mix(c[1],e[1],q),a*e[2]*(1-d*.004)]};
/* Lente em bojo, com as linhas finas em pé, e o refletor vermelho inteiro por trás dela */
export const lente22=()=>grade((s,v)=>{const a=mix(-1,1,v);return pele22(s,a,-.5+.5*Math.cos(a*Math.PI*22))},28,264);
export const fundoLente22=()=>grade((s,v)=>pele22(s,mix(-1,1,v),2.4),20,40);
/* costas pretas da lanterna, para o vermelho não aparecer pela frente */
export function costasLente22(){
  const m=grade((s,v)=>pele22(s,mix(1,-1,v),4.5),16,32);
  /* calço preto entre a lanterna e a rabeta central: cobre a beirada vermelha e fecha a fresta */
  return m.junta(placa([[2.6,-1.6],[22,-1.6],[22,1.6],[2.6,1.6]],0,1,{passo:.13,ch:.01}).move(([d,a,h])=>{const p=pele22(0,a,d);return [p[0],mix(p[1]+.4,mix(890,881,a*a/2.56),h),p[2]]}));
}
/* caixinha na ponta do suporte, com o refletor vermelho virado para trás */
export const caixaRefletor22=()=>placa([[-290,712,1],[-290,747,1],[-332,745,1],[-332,713,1]],-40,40,{ch:2,passo:12});
export const refletor22=()=>placa([[-331,717,1],[-331,741,1],[-334.5,741,1],[-334.5,717,1]],-36,36,{ch:.8,passo:12});
/* parede preta debaixo do banco, que fecha o vão entre a alça e o banco */
export const paredeBanco22=()=>placa([[-190,846],[-60,828],[-30,800],[-60,790],[-190,812]],58,61,{ch:.5,passo:14});
/* Alça do garupa: barra facetada, reta da ponta de trás até o cotovelo e do cotovelo até a ponta da frente, cortada em quina */
export function alca22(){
  const S=[[[-298,888,76],[-292,896,62],[-292,884,60],[-300,877,72]],[[-276,890,118],[-268,898,97],[-268,886,95],[-277,878,113]],[[-186,876,167],[-180,888,142],[-180,873,138],[-188,861,160]],[[-93,854,213],[-84,867,184],[-86,851,179],[-97,839,205]],[[-52,830,188],[-46,842,163],[-49,827,159],[-56,815,181]],[[-16,807,164],[-13,816,146],[-17,804,143],[-21,797,158]]];
  const g=linhas({o:S.map(p=>p[0]),i:S.map(p=>p[1]),n:S.map(p=>p[2]),u:S.map(p=>p[3])},true),q=S.length-1;
  g.faces.push(['o'+q,'i'+q,'n'+q,'u'+q],['o0','u0','n0','i0']);
  return casco({...g,vincos:[...'oinu'].map(k=>[seq(k,0,q),2.6]).concat([['o','i','n','u','o'].map(k=>k+q),['o','i','n','u','o'].map(k=>k+'0'),[...'oi'].map(k=>k+'3')].map(l=>[l,2.6])),cantos:Object.fromEntries([...'oinu'].flatMap(k=>[[k+'0',2],[k+q,2],[k+'3',1.6]])),nivel:3,aba:0,fio:0,fora:(p)=>[0,0,0]});
}
/* pé preto da alça, na frente, que entra debaixo do banco */
export const peAlca22=()=>placa([[-46,824],[-16,808],[6,792],[-2,780],[-40,798]],98,146,{ch:4});
/* fundo preto entre a lanterna e o braço da placa */
export const fundoRabeta22=()=>placa([[-226,794],[-150,772],[-50,742],[-50,728],[-150,756],[-222,782]],-86,86,{ch:10,passo:12}).move(p=>[p[0],p[1],p[2]*mix(.62,1,lim((p[0]+226)/110))]);
