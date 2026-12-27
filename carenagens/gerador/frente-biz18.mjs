// Frente da Biz 125 de 2018 a 2024: bico, painel lateral (64361 e 64371), pisca e capa do farol, em mm na moto montada.
// As gaiolas saíram do ajuste das dobras marcadas em quatro fotos oficiais junto com o contorno das fotos das peças soltas.
import {casco} from './casco.mjs';
import {Malha,sub,norma,uni,mix,suave,lim,grade,torno,tubo} from './geo.mjs';
import {fina,abaReta,linha,PONTO,nomesDe} from './frente-biz25.mjs';
const L=s=>s.split(',').map(f=>f.trim().split(' ')),uv=([x,y])=>[x,1100-y];
const K=(s,f)=>[s.split(' '),f];

/* Bico: E e I as orelhas de trás, Aa-P a dobra de cima, b1-Be a dobra do ombro, P-c7 a quina do meio, W a aba que entra */
const BICO=`E 895.9,869.9,124.8;I 900.7,873.4,88.1;P 1004.2,890.5,0;Aa 944,868.9,120.8;b1 988.7,854.9,111.2;Be 1092.2,824,51.7;nt 1162.5,736.8,59.5;q 1184.6,699.5,47.2;c7 1197.4,699,0;N 982.7,901,0;J 931.3,878,69.6;
  N1 965.4,892.4,41;A0 953.6,874.7,117.8;A1 974.1,884.4,90.9;A2 1001.5,890.7,48.3;B1 1006.3,846.5,105.9;B2 1037.5,847.8,77.2;r1 1058.6,857.5,0;r2 1106.1,823.7,0;r3 1141.5,791.5,0;r4 1172.8,751.9,0;e2 1019.8,838.3,98.7;
  e3 1049.6,822.9,88.7;e4 1086.6,804.9,78.6;e5 1134,772.3,69.8;h1 1055.3,855,37.3;h2 1100.5,825.2,32.1;h3 1141.3,791.2,32;h4 1170.7,747.4,35.3;m4 1137.5,784.9,54.7;m5 1170.5,740.4,61.8;u1 1181.5,697.6,48.7;u2 1194.7,699.2,29.5;
  Wj 921.3,872,66.1;W1 955.4,886.4,38.9;W0 972.7,895,0`;
export const bico=()=>fina(BICO,`E I A0 Aa,I J A1 A0,J N1 A2 A1,N1 N P A2,J Wj W1 N1,N1 W1 W0 N,I Wj J,Aa A0 B1 b1,A0 A1 B2 B1,A1 A2 h1 B2,A2 P r1 h1,B2 h1 h2 Be,h1 r1 r2 h2,b1 B1 e2,B1 B2 e3 e2,B2 Be e4 e3,e4 Be m4 e5,Be h2 h3 m4,h2 r2 r3 h3,e5 m4 m5 nt,m4 h3 h4 m5,h3 r3 r4 h4,nt m5 u1 q,m5 h4 u2 u1,h4 r4 c7 u2`,
 [K('Aa A0 A1 A2 P',3),K('b1 B1 B2',2.4),K('B2 Be',1.6),K('I J N1 N',2),K('P r1 r2',1.2),K('r2 r3 r4 c7',0.8)],{E:3,I:3,Aa:1.5,b1:1,nt:1.5,q:3,c7:2,Wj:2},{espelha:true,aba:3,fora:()=>[1,.2,.25]});

/* Painel: s borda do pisca com o degrau, p dobra viva de trás, i borda do protetor até o canto ic, c dobra do arco da roda, e chanfro fino, b borda do arco */
const PAINEL=`s0 888.2,868.8,192.9;s1 941,854.7,187.1;s2 992.2,831.2,169.3;s3 1036.4,816.1,149.4;sA 1058,803.7,142.8;sB 1074.6,785.3,139.1;s5 1104.8,775.4,128;s6 1143,751.3,103.5;t0 1172.6,736.2,62.3;i0 893.2,847,195.9;p1 920.3,842,199.8;
  p2 957.4,813.1,197;p3 987.5,791.2,198.9;p4 999.3,772,195.5;p5 963.7,734.6,193.4;p6 902.5,686.4,184.3;p7 855.5,638.4,184.5;p8 832.9,579.6,181.6;p9 836.9,535.4,194.8;p10 835.2,489,199.9;p11 832.8,428.2,197.4;p12 831,364.9,190.2;
  p13 834.1,306.6,182.1;p14 838.8,262.8,176.6;pk 848.3,237.1,169.1;pe 864.4,214.4,153.8;tb 883.6,187,124.8;i1 935.1,805.2,191.9;i2 961.3,775.3,188.3;i3 972.2,754.6,182.2;i4 964.6,739,189.4;i5 877.5,671.4,166.9;i6 795.1,566.7,117.1;
  ic 776.4,542.7,89;j1 771.1,529.4,71;j2 788,530.4,121.1;j3 798,482.6,152.1;j4 801.6,410.3,155.4;j5 813.1,335.5,155.3;j6 825.6,273.9,152.5;j7 835.3,230,147.9;je 855.8,206.8,138.9;v7 789.4,550.6,122.1;v8 796.8,542.1,127;
  v9 807.8,519.5,148.5;c0 1189,704.5,49.4;c1 1190.6,704,62.1;c2 1166.3,704.6,83.7;c3 1104.8,696.1,109.5;c4 1034.1,667.2,132.1;c5 982.2,634.5,160.7;c6 949.1,602.6,183.8;c7 920.1,582.6,187.5;b0 1184.1,697.9,47.3;b1 1148.4,692.6,98.7;
  b2 1111.8,679.3,120.9;b3 1080.7,664.9,128.1;b4 1063.1,649.6,141.4;b5 1041.5,627.7,153.8;b6 1005.5,583.8,158;b7 969.6,521.9,148.3;b8 942.8,461,137.5;b9 923.6,412.3,133.5;b10 909.2,370.8,130.2;b11 899,334.1,126.7;b12 891.8,292.6,125.2;
  b13 887.4,254.2,124.5;e4 1046.2,655.3,140.3;e5 1010.7,616.9,151.5;e6 984.4,572.5,151.4;e7 961.1,530.9,150.4;e8 939.1,483.2,145.7;e9 919.9,432.6,140.3;e10 905.4,392.1,136.5;e11 891.8,340.9,132.4;e12 882.6,292,129.4;e13 878.4,233.5,128.8;
  n1 1024.7,738,161;n2 963.6,677.1,184;n3 918.6,641.7,198.2;n4 884.9,615.2,200.3;b14 886.3,217.3,124.3;e14 871.7,199.6,128.2;c8 899.8,543.4,177.6;c9 887.7,487.5,164.5;c10 878.5,423.2,154.7;c11 872.9,365.4,151.1;c12 867.5,308.8,149.6;
  c13 862,265.8,148.6;c14 862.3,233.7,149.5;n5 866.7,578.7,193;n6 857.6,520.1,180.8;n7 856.3,456.4,176.1;n8 852.9,393.3,173;n9 849.7,335.6,169.6;n10 848.9,287.6,166.6;n11 850,256.4,165.9`;
export const painel=()=>abaReta(fina(PAINEL,`i0 i1 p1 s0,i1 i2 p2 p1,i2 i3 p3 p2,i3 i4 p4 p3,i4 p5 p4,i4 i5 p6 p5,i5 i6 p7 p6,p7 i6 v7 p8,i6 ic v8 v7,ic j1 j2 v8,p8 v7 v8 p9,p9 v8 v9 p10,v8 j2 v9,p10 v9 j3 p11,v9 j2 j3,p11 j3 j4 p12,p12 j4 j5 p13,p13 j5 j6 p14,p14 j6 j7 pk,pk j7 je pe,pe je tb,s0 s1 p1,p1 s1 s2 p2,p2 s2 s3 p3,p3 s3 sA p4,p4 sA sB n1,t0 c0 c1 s6,s6 c1 c2 s5,s5 c2 c3 sB,sB c3 c4 n1,c0 b0 b1 c1,c1 b1 b2 c2,c2 b2 b3 c3,c3 b3 e4 c4,b3 b4 e4,p14 n11 pk,n11 c14 pe pk,c14 e14 tb pe,e14 b14 tb,e4 b4 b5 e5,c4 e4 e5 c5,e5 b5 b6 e6,c5 e5 e6 c6,e6 b6 b7 e7,c6 e6 e7 c7,e7 b7 b8 e8,c7 e7 e8 c8,e8 b8 b9 e9,c8 e8 e9 c9,e9 b9 b10 e10,c9 e9 e10 c10,e10 b10 b11 e11,c10 e10 e11 c11,e11 b11 b12 e12,c11 e11 e12 c12,e12 b12 b13 e13,c12 e12 e13 c13,e13 b13 b14 e14,c13 e13 e14 c14,n1 c4 c5 n2,p4 n1 n2 p5,n2 c5 c6 n3,p5 n2 n3 p6,n3 c6 c7 n4,p6 n3 n4 p7,n4 c7 c8 n5,p7 n4 n5 p8,n5 c8 c9 n6,p8 n5 n6 p9,n6 c9 c10 n7,p9 n6 n7 p10,n7 c10 c11 n8,p10 n7 n8 p11,n8 c11 c12 n9,p11 n8 n9 p12,n9 c12 c13 n10,p12 n9 n10 p13,n10 c13 c14 n11,p13 n10 n11 p14`,
 [K('s0 p1 p2 p3 p4 p5 p6 p7 p8 p9 p10 p11 p12 p13 p14 pk pe tb',3),K('c0 c1 c2 c3 c4 c5',2.4),K('c5 c6',1.4),K('c6 c7',0.7),K('c7 c8',0.3),K('b3 e4 e5 e6 e7 e8 e9 e10 e11 e12 e13 e14 tb',2)],{s0:3,i0:3,sA:2.5,sB:2.5,t0:3,c0:3,b0:3,ic:4,tb:4,pk:1.2,p4:1.2},{aba:2,fora:()=>[.4,.1,1]}),p=>p[0]>860&&p[1]>725,uni([.45,.5,.75]),4);

/* ---------- Pisca comprido da frente (33400 e 33450): a borda de cima passa por fora do bico e a de baixo encosta no painel, com o degrau ----------
   u corre da ponta de trás (0) até a ponta da frente (1); v vai do bico (0) ao painel (1); c afunda na peça. */
const DENTRO=uni([-.45,-.5,-.75]);
let BEIRAS;
function beiras(){if(BEIRAS)return BEIRAS;
  const q=PONTO(painel(),nomesDe(PAINEL),'s0 s1 s2 s3 sA sB s5 s6 t0');
  return BEIRAS={A:linha([[868,902,176],[903,899,163],[940,891,149],[976,877,133],[1011,858,120],[1045,838,109],[1079,817,98],[1112,794,85],[1142,768,72],[1168,741,59]]),B:linha(q)}}
const naFolha=(u,v,c0=0,folga=1.4,bojo=5)=>{const c=c0*mix(.35,1,suave(0,.13,u));const {A,B}=beiras(),a=A(u),b=B(u),d=sub(b,a),n=norma(d)||1,f=Math.min(.45,folga/n),t=mix(f,1-f,v),k=bojo*Math.sin(Math.PI*v)*Math.min(1,n/45)-c;return [0,1,2].map(i=>a[i]+d[i]*t-DENTRO[i]*k)};
const folhaPisca=(u0,u1,v0,v1,c,nu,nv)=>grade((s,t)=>{const u=mix(u0,u1,s),v=mix(v0,v1,t);return naFolha(u,v,typeof c==='function'?c(u,v):c)},nu,nv);
/* o vidro dobra por cima da borda e desce até encostar no bico; N é a linha onde ele encosta */
const encosto=linha([[868,874,134],[899,867.5,125.5],[938.5,868,121.5],[968,864.5,114.5],[1001,848.5,107],[1036,829.5,93.5],[1073,811.2,81.8],[1107.6,790,74],[1138,765,67.4],[1166,739.5,57.2]]);
const naDobra=(u,t,c=0)=>{const a=naFolha(u,0),n=encosto(u),k=Math.sin(Math.PI*t)*Math.min(5,norma(sub(a,n))*.16);return [0,1,2].map(i=>mix(a[i],n[i],t)+[.35,.8,-.2][i]*(k-c))};
const dobra=(u0,u1,t0,t1,c,nu,nt)=>grade((s,t)=>{const u=mix(u0,u1,s),q=mix(t0,t1,t);return naDobra(u,q,typeof c==='function'?c(u,q):c)},nu,nt);
const tampaTras=(u,c)=>grade((s,t)=>{const p=naFolha(u,s,c),n=naDobra(u,1,c);return [0,1,2].map(i=>mix(p[i],n[i],t))},10,6);
export const pisca=()=>folhaPisca(.008,.985,0,1,.4,80,10).junta(dobra(.008,.985,0,1,0,80,6)).junta(tampaTras(.008,.4));
/* filete preto fino em volta do vidro e a carcaça por trás */
export const frisoPisca=()=>{const m=new Malha(),fio=f=>m.junta(tubo([...Array(41).keys()].map(i=>f(mix(.006,.988,i/40))),.9,{lados:6,passo:6}));
  fio(u=>naDobra(u,1.01));m.junta(grade((s,t)=>naFolha(mix(.006,.99,s),1+t*.03,mix(17,-.3,t),1.2),80,3));
  return m.junta(folhaPisca(.02,.985,.02,1,u=>mix(23,7,suave(.5,.97,u)),50,4)).junta(dobra(.03,.985,0,1,u=>mix(14,5,suave(.4,.97,u)),50,4))};
/* refletor cromado: aletas na ponta de trás, facetas quadradas no bojo da lâmpada, e chapa lisa com degrau reto até a ponta da frente */
const FAC={u0:.17,u1:.6,v0:.13,v1:.985,nu:17,nv:8},sorte=(i,j)=>{const x=Math.sin(i*127.1+j*311.7)*43758.5453;return x-Math.floor(x)},bojoF=(u,v)=>3+(8+6*Math.max(0,1-((u-.31)/.2)**2-((v-.55)/.6)**2))*suave(0,.22,1-v);
const temFaceta=(i,j)=>(i+.5)/FAC.nu<1.02-.34*Math.abs((j+.5)/FAC.nv-.62)*2; // o fim das facetas faz ponta
const faceta=(i,j,c=0,q=[.03,.97,.03,.97])=>{const F=FAC,a=(sorte(i,j)-.5)*3.4,b=(sorte(j+9,i+3)-.5)*3.4;return folhaPisca(mix(F.u0,F.u1,(i+q[0])/F.nu),mix(F.u0,F.u1,(i+q[1])/F.nu),mix(F.v0,F.v1,(j+q[2])/F.nv),mix(F.v0,F.v1,(j+q[3])/F.nv),(u,v)=>{const x=((u-F.u0)/(F.u1-F.u0)*F.nu)-i,y=((v-F.v0)/(F.v1-F.v0)*F.nv)-j;return bojoF(u,v)+a*(x-.5)+b*(y-.5)+1.6*((x-.5)**2+(y-.5)**2)-c},4,4)};
const LARANJA=new Set(['3,4','4,2','4,3','4,4','4,5','5,3','5,4','5,5','6,3','6,5','10,4','11,5']);
export function refletorPisca(){
  const m=folhaPisca(.015,.17,.03,.985,(u,v)=>9+5*Math.abs((v*3)%1-.5)*2*(1-u*2)*suave(0,.15,1-v)-5*suave(.85,1,v),14,36).junta(folhaPisca(.17,.171,.03,.97,(u,v)=>u>.1705?16:10,1,20));
  for(let i=0;i<FAC.nu;i++)for(let j=0;j<FAC.nv;j++)if(temFaceta(i,j))m.junta(faceta(i,j));
  m.junta(folhaPisca(.17,.975,.03,.985,(u,v)=>mix(17,5,suave(.45,.97,u))*mix(.3,1,suave(0,.2,1-v))+1,60,14));
  /* chapa lisa de baixo, de borda reta, um degrau acima do fundo */
  const lim=u=>mix(1.02,.3,suave(.42,.72,u)),alto=u=>mix(12,3.5,suave(.42,.95,u));
  m.junta(grade((s,t)=>{const u=mix(.43,.97,s),v=mix(Math.min(.96,lim(u)),.97,t);return naFolha(u,v,alto(u))},40,8)).junta(grade((s,t)=>{const u=mix(.43,.97,s);return naFolha(u,Math.min(.96,lim(u)),alto(u)+5*t)},40,2));
  /* fundo riscado da dobra de cima, encostado no bico */
  return m.junta(dobra(.02,.97,0,1,(u,t)=>4+(u>.15&&u<.66?1.3*Math.abs((u*120)%1-.5)*2:0),240,5)).junta(tampaTras(.03,4))}
export const bulboPisca=()=>{const m=new Malha();for(const k of LARANJA){const [i,j]=k.split(',').map(Number),r=mix(.55,.92,sorte(i+2,j+5)),x=(1-r)*sorte(j,i),y=(1-r)*sorte(i,j+7);m.junta(faceta(i,j,.5,[x,x+r,y,y+r]))}return m};

/* ---------- Para-lama da frente pintado (61000, gira com o guidão): u a dobra do lado, que faz um bico em cima e some na frente; u0-b0 a dobra em pé da aba; K e N a volta da coluna ----------
   Ajustado em três fotos da peça solta (de 96 a 97% iguais) e nas fotos oficiais. */
const PARALAMA=`m0 1061.4,665.7,0;m1 1062.3,681.2,0;m2 1112.3,688.5,0;m3 1170.6,684.2,0;m4 1234.7,670.4,0;m5 1298.5,648.9,0;m6 1356.3,625,0;m7 1403.9,596.7,0;t0 1441.2,559,0;a0 1024.7,660.3,31.8;a1 1073.4,675.1,34.1;
  a2 1115.3,681,29.5;a3 1175,681.7,20.5;a4 1239.3,668.3,13.3;a5 1301.2,647.5,10.7;a6 1355.9,624.7,11.2;a7 1399.8,595.5,15.8;t1 1432.8,559.4,22.1;u0 1033.1,634,82.2;u1 1069.1,654.6,75.1;u2 1127.5,673,50.4;u3 1188.6,670.1,40.7;
  u4 1249.9,658,35.9;u5 1307.5,643.5,26.4;u6 1355.5,619.3,25.9;u7 1389.7,592.1,32.1;t2 1413.6,563.5,40.3;b0 1100,523.4,111.8;b1 1144.6,553.8,102.3;b2 1180,582.9,86.6;b3 1218.4,593.2,81.4;b4 1265.2,592.1,80;b5 1311.6,589.2,75.3;
  b6 1348,582.7,67.9;b7 1372.2,577.4,59;t3 1391.2,571.6,51.4;N 996.7,621.5,13;K 988.1,562.2,31.8;k1 983.6,581.9,3.3;f1 1036.6,532.3,73.8;g0 1004.1,624.4,67.1;g1 1016,596.1,71.8;s0 1059.9,594.8,101.2;s1 1108,606.3,81.6;
  s2 1153.8,621,75.3;s3 1205.2,639.6,65.7;s4 1259.7,641.9,55.8;s5 1311.5,625.8,48.9;s6 1353.5,605.4,45.2;s7 1380,585,46.6`;
export const paralamaD=()=>fina(PARALAMA,`m0 m1 a1 a0,a0 a1 u1 u0,u0 u1 s1 s0,s0 s1 b1 b0,m1 m2 a2 a1,a1 a2 u2 u1,u1 u2 s2 s1,s1 s2 b2 b1,m2 m3 a3 a2,a2 a3 u3 u2,u2 u3 s3 s2,s2 s3 b3 b2,m3 m4 a4 a3,a3 a4 u4 u3,u3 u4 s4 s3,s3 s4 b4 b3,m4 m5 a5 a4,a4 a5 u5 u4,u4 u5 s5 s4,s4 s5 b5 b4,m5 m6 a6 a5,a5 a6 u6 u5,u5 u6 s6 s5,s5 s6 b6 b5,m6 m7 a7 a6,a6 a7 u7 u6,u6 u7 s7 s6,s6 s7 b7 b6,m7 t0 t1 a7,a7 t1 t2 u7,u7 t2 t3 s7,s7 t3 b7,a0 u0 g0 N,u0 s0 g1 g0,s0 b0 f1 g1,g0 g1 k1 N,g1 f1 K k1`,
 [K('u0 u1 u2 u3',2.6),K('u3 u4',1.6),K('u4 u5',0.8),K('u5 u6',0.3),K('u0 s0 b0',2.2)],{u0:1.2,b0:2.5,f1:0.6,K:3,N:1.5,u2:0.6},{espelha:true,aba:4,fora:()=>[0,1,.6]});

/* ---------- Capa do farol (53203): L0-l1-l2-U-g1-N-Pt a volta do farol, m a dobra que corre da ponta de fora até a garra embaixo do vidro, Tc-e-Eb o rasgo da manete ----------
   Ajustada em três fotos da peça solta e nas fotos oficiais. Do lado esquerdo a ponta é fechada; a gola passa por baixo do farol. */
const CAPA=`T0 892.1,1115.5,0;t1 890.7,1104,52.6;t2 877,1086.8,97.6;Ta 859.6,1073.2,129.3;Tb 854.1,1069.5,157;tc1 853,1062.7,185;Tc 832.8,1059.5,217.4;C1 937.9,1076,0;q1 927.1,1075.5,48.8;q2 909.8,1073,87.7;q3 889.1,1073.4,116.4;
  L0 980.1,1040.6,0;l1 971.8,1046.3,37.9;l2 938.4,1057.1,80.6;U 923.6,1052.4,102.6;g1 962.9,1023.3,83.5;N1 976.1,1007.9,76.4;N2 981.1,990.8,84.7;N3 996.3,967.1,78.1;Pt 995.8,947.8,73.4;k1 881.8,1059.9,131.9;k2 922.4,1038.4,105.8;
  j1 880.5,1036.6,143.5;j2 926.9,1013.5,106.5;Md 872.4,1036.5,212.1;m1 879.2,1006.8,197;m2 900.9,997.4,181.3;m3 939.7,972.6,135.8;m4 973.8,952.6,93.5;m5 992.6,946.7,72.8;Td 897,1009.3,210;e1 901.6,990.5,201.1;e2 883.6,971.4,198.5;
  h1 893.3,971.4,176.3;Eb 842.2,957.2,206.1;b1 926.3,961.6,130.2;b2 964.5,953.8,91.3`;
const GOLA=`R0 965,920,0;R1 966,924,30;R2 976,934,54;R3 985.8,948.8,68.4;B0 918,894,0;B1 909,890,30;B2 897,885,54;La 882,882,74;W2 872,906,96;W1 850,930,150;W0 836,945,204;
  Eb 840.2,958.2,206.1;b1 926.7,962.6,133.4;b2 964,954.8,93.3`;
export const capaFarol=()=>fina(CAPA,`T0 t1 q1 C1,t1 t2 q2 q1,C1 q1 l1 L0,q1 q2 l2 l1,t2 Ta q3 q2,q2 q3 U l2,Ta Tb k1 q3,q3 k1 k2 U,U k2 N1 g1,Tb tc1 j1 k1,k1 j1 j2 k2,k2 j2 N2 N1,tc1 Tc Md m1,tc1 m1 m2 j1,j1 m2 m3 j2,j2 m3 m4 N2,N2 m4 m5 N3,N3 m5 Pt,Md Td e1 m1,m1 e1 e2 h1,m1 h1 m3 m2,h1 e2 Eb b1,h1 b1 m4 m3,m4 b1 b2 m5,m5 b2 Pt`,
 [K('Md m1',0.3),K('m1 m2 m3 m4 m5 Pt',3),K('Tb k1 k2 N1',0.5)],{Tc:3,Eb:3,Pt:3,U:3,N1:3,N2:3,L0:1.2,Tb:1},{espelha:true,aba:5,fora:()=>[1,.2,.25]});
export const golaFarol=()=>fina(GOLA,'R0 R1 B1 B0,R1 R2 B2 B1,R2 R3 La B2,R3 b2 W2 La,b2 b1 W1 W2,b1 Eb W0 W1',[],{La:3,Eb:3,W0:3},{espelha:true,aba:2,fora:()=>[.6,-1,.1]});
export const pontaCapa=()=>{const p=PONTO(capaFarol(),nomesDe(CAPA),'Tc Md Td e1 e2 Eb').map(([x,y,z])=>[x-.3,y,-z]);
  return fina(`Tc ${p[0]};Md ${p[1]};Td ${p[2]};e1 ${p[3]};e2 ${p[4]};Eb ${p[5]};q1 816,1032,-227;q2 806,995,-228;Fb 812,957,-216`,'Tc Md Td q1,q1 Td e1 q2,q2 e1 e2 Fb,e2 Eb Fb',[],{Tc:3,Eb:3,Fb:3,Md:1,Td:1,e1:1,e2:1},{aba:3,fora:()=>[.5,0,-1]})};

/* ---------- Lateral (83500 e 83600): t a aba embaixo do banco, u e n o degrau comprido que some em F, W-a a dobra em arco, w a dobra de baixo, K o canto do arco ----------
   Ajustada nas dobras marcadas em quatro fotos oficiais. */
const LATERAL=`E0 -245.2,776.2,62.8;e1 -167.7,756.4,90.8;e2 -89.9,744.1,109.3;e3 -52.4,735.8,116.2;e4 69,720.3,131.9;e5 181.7,691.1,143.7;e6 273.8,663.3,149;e7 337.4,644.5,152.4;f0 380.7,630.8,148.5;f1 448.1,595,136.1;f2 495.5,559.5,125;
  f3 529.7,528.6,120.3;f4 558.9,493,118.3;f5 585.7,453.3,115.3;A9 603.3,420.2,115.7;T 614.4,391.5,105.7;u1 -152.9,734.6,104.1;u2 -85.9,719.9,121.6;u3 -8.1,700.1,137.5;u4 64.9,678.5,149.1;u5 149.2,653.9,159.2;u6 228,632.3,168.6;
  u7 301.9,606.1,176.7;F 387.2,563,171.8;n2 -82.1,712.9,122.5;n3 -2.5,687.7,138;n4 69.8,665.1,147.8;n5 154.3,639.7,157.8;n6 235.1,616.7,169;n7 311.2,592.8,177.6;w1 -191.9,742.7,91.7;w2 -127.4,711.4,118.5;w3 -55,669.7,143.2;
  w4 35.3,620,161.3;w5 107.7,576,171.5;W 166,550.2,178.8;w6 213.3,516.9,185.5;w7 247.5,495.3,184.9;K 271.8,477.2,180.1;l1 -236.4,767.9,67.2;l2 -178.6,721.6,90.4;l3 -88.9,663.8,121.2;l4 -10.3,620.2,144.3;l5 52,587.8,149.9;
  l5b 100.7,548.8,138.8;lW 154.4,508.6,134.7;l6 214.6,475.9,143;l7 254.5,458.7,143.9;Kl 266.4,458.4,153.1;p3 -19.3,673.2,144;p4 47.9,644.3,155.6;p5 121.4,614.2,165.3;p6 195.7,585.6,178;p7 279.1,557.3,191.8;p8 358.3,534.8,187;
  a1 215.2,553.7,188.3;a2 262.8,544,196.8;a3 316.5,529.7,198.5;a4 388.9,504.1,187.5;a5 454.7,479.3,168.5;a6 502.4,460.6,152.4;a7 536.8,447.1,140.3;a8 565.5,435.8,129.8;c1 303.5,484.6,185.8;c2 352.2,479.1,183.8;c3 411.6,463.7,171.2;
  c4 476.9,447.7,148.4;c5 535.9,432.3,127.6;c6 576.9,417.3,113.5;b1 278.2,460.4,165.8;b2 309.3,474.1,171.3;b3 372.6,466.4,168;b4 452.5,441.2,148.7;b5 533.4,411.5,113.9;b6 599.7,392.3,96.5;g1 420.2,571.5,156.3;g2 457.6,543.6,148.3;
  g3 498.3,510.1,139.7;g4 539.5,473.9,131.6;g5 576.1,440.5,123.2;h1 406.6,529.3,173.9;h2 448.5,507,162.5;h3 498.5,482.1,147.2;h4 542.6,457.1,134.3;t3 -51.4,744.8,111.2;t4 69,729.8,127.3;t5 181.7,701.1,139.5;t6 273.8,674.3,145.4;
  t7 337.4,656.5,149.6;t8 379.5,643,147.1`;
export const lateral=()=>fina(LATERAL,`E0 e1 u1,E0 u1 w1 l1,e1 e2 u2 u1,u1 u2 n2,u1 n2 w2 w1,e2 e3 u3 u2,u2 u3 n3 n2,n2 n3 p3 w2,p3 w3 w2,e3 e4 u4 u3,u3 u4 n4 n3,n3 n4 p4 p3,p3 p4 w4 w3,e4 e5 u5 u4,u4 u5 n5 n4,n4 n5 p5 p4,p4 p5 w5 w4,e5 e6 u6 u5,u5 u6 n6 n5,n5 n6 p6 p5,p5 p6 a1 W,p5 W w5,e6 e7 u7 u6,u6 u7 n7 n6,n6 n7 p7 p6,p6 p7 a2 a1,e7 f0 F u7,u7 F n7,n7 F p8 p7,p7 p8 a3 a2,f0 f1 g1 F,F g1 h1 p8,p8 h1 a4 a3,f1 f2 g2 g1,g1 g2 h2 h1,h1 h2 a5 a4,f2 f3 g3 g2,g2 g3 h3 h2,h2 h3 a6 a5,f3 f4 g4 g3,g3 g4 h4 h3,h3 h4 a7 a6,f4 f5 g5 g4,g4 g5 a8 h4,h4 a8 a7,f5 A9 a8 g5,W a1 w6,a1 a2 w7 w6,a2 a3 c1 K,a2 K w7,a3 a4 c2 c1,a4 a5 c3 c2,a5 a6 c4 c3,a6 a7 c5 c4,a7 a8 c6 c5,a8 A9 T c6,l1 w1 w2 l2,l2 w2 w3 l3,l3 w3 w4 l4,l4 w4 w5 l5,l5 w5 W l5b,l5b W w6 lW,lW w6 w7 l6,l6 w7 K l7,l7 K Kl,K c1 b1 Kl,c1 c2 b2 b1,c2 c3 b3 b2,c3 c4 b4 b3,c4 c5 b5 b4,c5 c6 b6 b5,c6 T b6,t3 t4 e4 e3,t4 t5 e5 e4,t5 t6 e6 e5,t6 t7 e7 e6,t7 t8 f0 e7`,
 [K('e3 e4 e5 e6 e7 f0',3),K('u1 u2',1),K('u2 u3 u4 u5 u6 u7',2.5),K('u7 F',1.5),K('n2 n3 n4 n5 n6 n7',2.5),K('n7 F',1.5),K('w1 w2 w3 w4 w5 W w6 w7 K',3),K('W a1 a2 a3 a4 a5 a6 a7 a8',2.6),K('a8 A9',2),K('K c1 c2 c3 c4',2),K('c4 c5 c6 T',1)],{E0:3,T:3,A9:1,K:1.5,Kl:2.5,f0:2.5,t3:3,t8:3,W:1.5},{aba:4,fora:()=>[0,.2,1]});

/* ---------- Farol: vidro limpo encostado na abertura da capa, refletor cromado em facetas, aro de vidro com nervuras e o fundo preto ---------- */
const soma3=(a,b,k=1)=>a.map((x,i)=>x+b[i]*k);
let ABERTURA;
const abertura=()=>ABERTURA||=(()=>{const p=n=>PONTO(capaFarol(),nomesDe(CAPA),n);return Object.fromEntries('L0 l1 l2 U g1 N1 N2 N3'.split(' ').map((n,i)=>[n,p('L0 l1 l2 U g1 N1 N2 N3')[i]]))})();
/* as beiras do vidro entram um pouco para dentro da abertura */
function pontosVidro(folga=6){const a=abertura(),o={};for(const n in a){const [x,y,z]=a[n],k=n[0]==='l'||n==='L0'||n==='U'?folga:0,q=n==='L0'?0:n[0]==='l'?0:folga;o[n]=[x-1.5,y-k,z&&z-q]}
  return Object.assign(o,{x2:[991,945,66],y1:[1008,936,34],y0:[1016,933,0],p0:[1006,1013,0],p1:[999,1014,40],p2:[968,1022,76],q0:[1021,976,0],q1:[1014,977,42],q2:[996,982,68],r0:[1023,952,0],r1:[1015,951,38],r2:[999,956,62]})}
export const lenteFarol=()=>casco({pontos:pontosVidro(),faces:L('L0 l1 p1 p0,l1 l2 p2 p1,l2 U g1 p2,p0 p1 q1 q0,p1 p2 q2 q1,p2 g1 N1 q2,q0 q1 r1 r0,q1 q2 r2 r1,q2 N1 N2 r2,r0 r1 y1 y0,r1 r2 x2 y1,r2 N2 N3 x2'),
  vincos:[],cantos:{U:3,N1:3,N2:3,x2:2,y1:.6,L0:1},nivel:4,aba:5,espelha:true,fora:()=>[1,.1,.1],uv});
const lado=(()=>{let c;return ()=>c||=(()=>{const p=pontosVidro(),l=['x2','N3','N2','N1','g1','U'].map(n=>p[n]),y=l.map(q=>q[1]);return {l,y,z:t=>campoY(l,t,2),x:t=>campoY(l,t,0)}})()})();
const campoY=(l,y,k)=>{if(y<=l[0][1])return l[0][k];for(let i=1;i<l.length;i++)if(y<=l[i][1])return mix(l[i-1][k],l[i][k],(y-l[i-1][1])/(l[i][1]-l[i-1][1]));return l.at(-1)[k]};
/* ponto do refletor: t de -1 a 1 na largura, s de 0 a 1 na altura, fundo em mm */
function noRefletor(t,s,fundo=0){const e=lado(),a=Math.abs(t),topo=mix(1034,1044,a**1.6),pe=mix(937,943,a),y=mix(pe,topo,s),W=e.z(y)-5,z=t*W,xb=e.x(y),xm=mix(1012,984,s),beira=mix(xm,xb,a**2),d=Math.max(0,1-a**2.4)*Math.sin(Math.PI*mix(.12,.88,s));return [beira-10-46*d-fundo,y,z]}
export function refletorFarol(){const m=new Malha(),T=[-1,-.8,-.56,-.3,0,.3,.56,.8,1],S=[0,.27,.5,.74,1];
  for(let j=0;j<S.length-1;j++)for(let i=0;i<T.length-1;i++)m.junta(grade((u,v)=>{const P=(a,b)=>noRefletor(mix(T[i],T[i+1],a),mix(S[j],S[j+1],b)),q=[P(0,0),P(1,0),P(0,1),P(1,1)],b=6*Math.sin(Math.PI*u)*(.4+.6*Math.sin(Math.PI*v));return [0,1,2].map(k=>mix(mix(q[0][k],q[1][k],u),mix(q[2][k],q[3][k],u),v)-(k?0:b))},8,8));
  return m}
/* paredes do refletor até a beira do vidro, por dentro */
const voltaDe=m=>{const N=m.base.length,c=new Map();for(const t of m.t)if(t.every(i=>i<N))t.forEach((a,i)=>{const b=t[(i+1)%3],k=Math.min(a,b)+'_'+Math.max(a,b);c.set(k,c.has(k)?null:[a,b])});
  const v=new Map([...c.values()].filter(Boolean)),o=[],s=v.keys().next().value;let i=s;do{o.push(m.base[i]);i=v.get(i)}while(i!==s&&i!==undefined);return o};
const voltaVidro=(()=>{let c;return ()=>c||=voltaDe(lenteFarol())})();
const paraDentro=(p,h)=>{const c=[p[0],985,0],d=sub(c,p),n=norma(d);return soma3(p,d,h/n)};
const faixaVolta=(l,f,nv=3,k=1)=>{const m=new Malha();l.forEach((p,i)=>{const q=l[(i+1)%l.length],n=Math.max(2,Math.round(norma(sub(q,p))/k));m.junta(grade((u,v)=>f(p.map((x,j)=>mix(x,q[j],u)),v,i+u),n,nv))});return m};
export const paredeFarol=()=>faixaVolta(voltaVidro(),(p,v)=>{const q=paraDentro(p,3+3*v);return [q[0]-3-30*v,q[1],q[2]]},3,6);
/* aro de vidro com as nervuras finas, só dos lados */
export function aroFarol(){const l=voltaVidro(),m=new Malha();let c=0;l.forEach((a,i)=>{const b=l[(i+1)%l.length],L=norma(sub(b,a)),c0=c;c+=L;if((a[1]+b[1])/2<938||Math.abs(a[2]+b[2])/2<56)return;const n=Math.max(3,Math.round(L/.5));m.junta(grade((u,v)=>{const q=paraDentro(a.map((x,k)=>mix(x,b[k],u)),1+6*v);return [q[0]-1.5-5*v+.7*Math.sin((c0+u*L)*1.9),q[1],q[2]]},n,2))});return m}
/* vedação preta na volta e a caixa atrás */
export const molduraFarol=()=>tubo(voltaVidro().map(([x,y,z])=>[x-1.8,y,z]),1.5,{lados:10,passo:5,fecha:true}).junta(faixaVolta(voltaVidro(),(p,v)=>{const q=paraDentro(p,-8*v);return [q[0]-1.2-3*v*v,q[1],q[2]]},3,4)).junta(faixaVolta(voltaVidro(),(p,v)=>[p[0]-2-(p[1]<950?38:46)*v,mix(p[1],985,.12*v),p[2]*(1-.12*v)],3,6));
export const costasFarol=()=>grade((u,v)=>noRefletor(u*2-1,v,20),24,16);
export const lampadaFarol=()=>{const o=[944,993,0],d=[1,-.02,0];return torno(o,d,[[20,-2],[20,8],[18,11],[16,8],[14.5,0],[0,0]],36).junta(torno(o,d,[[0,2],[7,2],[7,24],[6,29],[3,32],[0,32.5]],28))};

/* ---------- Encosto das peças de dentro no painel: ponto da borda na altura pedida ---------- */
const naAltura=(nomes,y)=>{const l=PONTO(painel(),nomesDe(PAINEL),nomes);for(let i=1;i<l.length;i++){const [a,b]=[l[i-1],l[i]];if((a[1]-y)*(b[1]-y)<=0)return a.map((v,k)=>mix(v,b[k],(a[1]-y)/((a[1]-b[1])||1)))}return y>l[0][1]?l[0]:l.at(-1)};
/* borda do protetor de pernas, de cima até o canto do painel */
export const bordaPainel=()=>[868,838,810,780,752,717,689,663,637,611,585,557,532].map((y,i)=>{const p=naAltura('i0 i1 i2 i3 i4 i5 i6 ic',y);return i?p:[p[0]-2,p[1]-6,p[2]-5]});
/* borda da frente da lateral de dentro, do canto do painel até o pé */
export const bordaDentro=()=>[490,446,401,355,310,265,228,203].map(y=>{const p=naAltura('ic j1 j2 j3 j4 j5 j6 j7 je tb',y);return [p[0]+2,p[1],p[2]-2]});
/* Forro preto por dentro da frente: acompanha a borda do arco da roda, 5 mm para dentro, e fecha no meio */
export const forroFrente=()=>{const l=PONTO(painel(),nomesDe(PAINEL),'b0 b1 b2 b3 b4 b5 b6 b7 b8').map(([x,y,z],i)=>[x-4,y+6,z-(i?7:3)]),m=new Malha(),teto=[704,712,722,730,732,726,716,704,690],n=l.length;
  for(const s of [1,-1])m.junta(grade((u,v)=>{const t=u*(n-1),i=Math.min(n-2,Math.floor(t)),f=t-i,a=l[i].map((q,k)=>mix(q,l[i+1][k],f)),h=mix(teto[i],teto[i+1],f),w=1-v;return [a[0],mix(a[1],Math.max(h,a[1]+2),1-w**2.4),a[2]*w*s]},40,14));return m};

/* ---------- Alça (50350): lâmina larga e chata com um cotovelo na beirada de fora (o3), medida na frente e na traseira em três quartos; o braço entra por baixo até a tampa da rabeta ---------- */
export function alca(){const m=fina(`i0 -190,820,90;i1 -150,811,99;i2 -112,799,111;i3 -78,787,122;i4 -45,774,131;i5 -14,761,142;i6 24,744,154;o0 -206,813,95;o1 -166,796,112;o2 -131,780,132;o3 -98,768,157;o4 -52,756,163;o5 -13,747,165;o6 13,741,162;k0 -188,812.5,91;k1 -148,803.5,100;k2 -110,791.5,112;k3 -76,779.5,123;k4 -43,766.5,132;k5 -12,753.5,143;k6 26,736.5,155;q0 -204,805.5,93;q1 -164,788.5,110;q2 -129,772.5,130;q3 -96,760.5,155;q4 -50,748.5,161;q5 -11,739.5,163;q6 15,733.5,160`,`i0 i1 o1 o0,o0 o1 q1 q0,q0 q1 k1 k0,k0 k1 i1 i0,i1 i2 o2 o1,o1 o2 q2 q1,q1 q2 k2 k1,k1 k2 i2 i1,i2 i3 o3 o2,o2 o3 q3 q2,q2 q3 k3 k2,k2 k3 i3 i2,i3 i4 o4 o3,o3 o4 q4 q3,q3 q4 k4 k3,k3 k4 i4 i3,i4 i5 o5 o4,o4 o5 q5 q4,q4 q5 k5 k4,k4 k5 i5 i4,i5 i6 o6 o5,o5 o6 q6 q5,q5 q6 k6 k5,k5 k6 i6 i5,i0 o0 q0 k0,i6 o6 q6 k6`,
  [K('o0 o1 o2 o3 o4 o5 o6',2.2),K('i0 i1 i2 i3 i4 i5 i6',1.4),K('q0 q1 q2 q3 q4 q5 q6',1.6),K('k0 k1 k2 k3 k4 k5 k6',1.6),K('i0 o0 q0 k0 i0',1.2),K('i6 o6 q6 k6 i6',1.6)],{o3:.8},{espelha:true,aba:0,fora:()=>[0,1,0]});
  for(const s of [1,-1])m.junta(grade((u,v)=>{const a=v*2*Math.PI,k=lim(u*2.4,0,1),e=k*(2-k),p=[mix(-104,-150,e),mix(776,795,e),mix(132,0,u)],l=mix(30,11,e),h=mix(4,7,k);return [p[0]+l*Math.cos(a),p[1]+h*Math.sin(a),s*p[2]]},36,28));
  return m}

/* ---------- Tampa da rabeta de 2018: a mesma de 2025 em cima, com a saia que desce até a beirada da lateral ---------- */
export const saiaRabeta=()=>fina('a0 -238,792,57;a1 -181,792,69;a2 -92,794,80;a3 -40,790,82;b0 -238,776,63;b1 -190,761,80;b2 -130,753,109;b3 -58,745,122','a0 a1 b1 b0,a1 a2 b2 b1,a2 a3 b3 b2',[],{a0:3,b0:3,a3:3,b3:3},{espelha:true,aba:2,fora:()=>[0,.5,1]});
