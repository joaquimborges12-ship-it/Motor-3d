// Plásticos da CG 160 Titan de 2022 a 2024 refeitos pelas dobras. Pontos em mm, achados juntando as fotos das peças soltas com as fotos da moto (três quartos, frente e lateral).
import {justa} from './plasticos-bros2013.mjs';
import {casco} from './casco.mjs';
import {fura,queixo,uvLado} from './plasticos-titan160.mjs';
import {caixa,chapa,cil,contorno,torno,curva,lim,Malha,mix,placa,soma,suave,tubo,uni} from './geo.mjs';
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
