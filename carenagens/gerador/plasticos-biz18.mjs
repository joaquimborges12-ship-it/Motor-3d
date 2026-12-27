// Plásticos da Biz 125 de 2018 a 2024 (laterais 64410 e 64420-K1H, painéis da frente 64361-KSS-J30, capa do farol 53203-K1H), em gaiolas de poucos pontos.
// Tudo em mm, como em plasticos-biz25.mjs: x para a frente a partir do eixo traseiro, y para cima, z para a direita. Medido cruzando as quatro fotos oficiais (câmeras A, B, C e D de fotobiz.mjs).
// A traseira (lanterna, piscas, alça, tampa e para-lama) é a mesma peça de 2025 e vem de lá.
import {Malha,sub,uni,chapa,tubo,torno,caixa,mix,placa,contorno,soma,curva,grade,norma,suave} from './geo.mjs';
import {banco as assento} from './base.mjs';
import {paralamaLiso} from './paralamas-biz.mjs';
import {peca,cola,lenteTras} from './plasticos-biz25.mjs';
const K=(s,f)=>[s.split(' '),f],FR={espelha:true,fora:()=>[1,.2,.25]};

/* ---------- Frente: a beirada do pisca é a mesma linha no bico, no painel e na lente ---------- */
const CIMA='q0 903,899,163;q1 940,891,149;q2 976,877,131;q3 1011,858,120;q4 1045,838,110;q5 1079,817,100;q6 1112,794,86;q7 1142,768,73;q8 1165,741,57',CANTO='k0 864,904,172';
const BAIXO='l0 888,867,188;l1 926,860,191;l2 962,848,181;l3 998,834,167;l4 1034,819,152;l5 1072,803,143;l6 1097,777,131;l7 1134,758,102';
const FUNDO=[.45,.5,.75],lente=(k,bojo,aba)=>{const P=Object.fromEntries((CANTO+';'+CIMA+';'+BAIXO).split(';').map(x=>{const [n,...q]=x.trim().split(/[\s,]+/).map((v,i)=>i?+v:v);return [n,q.map((v,i)=>v-(/^[kl]0$/.test(n)?Math.min(k,3):k)*FUNDO[i])]})),md=(a,b,h)=>P[a].map((v,i)=>(v+P[b][i])/2+h*FUNDO[i]).map(v=>+v.toFixed(2)).join();
  const m=[['m1','q0','l1',1],['m2','q1','l1',1],['m3','q2','l2',1],['m4','q3','l3',1],['m5','q4','l4',1],['m6','q5','l5',.9],['m7','q6','l6',.6],['m8','q7','l7',.35]].map(([n,a,b,h])=>`${n} ${md(a,b,bojo*h)}`).join(';');
  return peca(Object.entries(P).map(([n,q])=>`${n} ${q.join()}`).join(';')+';'+m,'k0 q0 m1 l0,l0 m1 l1,q0 q1 m2 m1,m1 m2 l1,q1 q2 m3 m2,m2 m3 l2 l1,q2 q3 m4 m3,m3 m4 l3 l2,q3 q4 m5 m4,m4 m5 l4 l3,q4 q5 m6 m5,m5 m6 l5 l4,q5 q6 m7 m6,m6 m7 l6 l5,q6 q7 m8 m7,m7 m8 l7 l6,q7 q8 m8,m8 q8 l7',[K('m1 m2 m3 m4 m5 m6',.5)],{k0:2.5,l0:2.5,q8:3,l5:2,l6:2},{aba,fora:()=>[.45,.5,.75]})};
/* A beirada que encosta no protetor de pernas (de k0 a l1, e i0 a i4 no painel) vira para a frente, por dentro dele: se virasse para trás, sairia pela face que o piloto vê */
/* Por dentro: ondulado em volta da lâmpada e espelho liso na ponta de baixo, como na foto de perto */
/* Nada do pisca atravessa o protetor de pernas: o que passar volta para a frente dele */

/* Lanterna: degraus grandes deitados, como na foto de perto; a borda clara e o vermelho vivo vêm da pintura */
export const lanterna=()=>{const m=lenteTras().move(([x,y,z])=>{const d=(y+Math.abs(z)*.12)/17,f=d-Math.floor(d);return [x+6+5*(f<.8?f/.8:(1-f)/.2),y,z*.985]});m.uv=m.v.map(([,y,z])=>[(z+80)/160,(y-706)/98]);return m};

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
export const protetor=(borda)=>peca(`h0 822,838,0;h1 825,839,37;h2 868,868,83;h3 886,887,116;h4 866,905,171;c1 854,774,0;c2 867,740,0;c3 867,709,0;c4 855,677,0;c5 834,646,0;c6 793,598,0;c7 747,548,0;c8 700,528,0;c9 653,527,0;
  s2 858,776,42;s3 869,741,40;e1 877,850,132;e2 885,826,125;e3 892,796,107;e4 894,765,88;e5 888,734,72;e6 876,705,57;e7 861,677,43;p1 963,753,157;p2 943,732,139;p3 922,712,114;p4 900,692,88;p5 877,673,60;p6 850,650,34;
  o1 811,610,50;o2 762,555,46;w2 700,515,50;y1 653,512,55;y2 691,483,84;u3 736,499,79;${borda.map((p,i)=>`i${i} ${p.map(v=>v.toFixed(1)).join()}`).join(';')}`,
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
export const lateralDentro=(borda)=>peca(`u0 526,532,127;u1 588,496,121;u2 639,481,108;u3 693,480,87;u4 736,502,82;u5 781,538,80;${borda.map((p,i)=>`t${i+1} ${p.map(v=>v.toFixed(1)).join()}`).join(';')};
  k2 783,474,121;k3 788,382,129;k4 803,300,133;k5 824,262,141;m1 745,456,113;m2 752,372,119;m3 777,290,122;s1 556,470,112;r0 612,391,100;r1 652,373,103;r2 692,348,98;r3 729,308,99;r4 776,226,108;r5 805,211,117`,
 's1 u0 u1,s1 u1 u2 r0,u2 r1 r0,u2 u3 m1 r1,r1 m1 m2 r2,u3 u4 m1,u4 u5 k2 m1,u5 t1 k2,t1 t2 k2,k2 k3 m2 m1,t2 t3 k3 k2,t3 t4 k3,t4 t5 k4 k3,k3 k4 m3 m2,r2 m2 m3 r3,t5 t6 k5 k4,k4 k5 m3,r3 m3 r4,m3 k5 r5 r4,k5 t6 t7 r5,t7 t8 r5',
 [K('k2 k3 k4 k5',2),K('u3 u4 u5',.6)],{u0:3,t8:3,r0:3,r4:1,s1:3,u5:1.5},{aba:5,fora:()=>[-.3,.1,1]});
export const furosDentro=()=>{const m=new Malha();for(const s of [1,-1])m.junta(torno([818,246,126*s],uni([-.25,0,s]),[[12,-1],[12,.8],[10.6,1],[9.8,-1],[0,-1]],30));return m};
export const parafDentro=()=>{const m=new Malha();for(const s of [1,-1])m.junta(torno([818,246,126*s],uni([-.25,0,s]),[[6,-1],[6,.2],[4.6,.6],[2.6,.6],[2.4,-.4],[0,-.4]],24));return m};
export const dobradica=()=>caixa([597,640,0],[34,16,86],3).junta(torno([610,634,-46],[0,0,1],[[0,0],[7,0],[7,92],[0,92]],20)).junta(caixa([608,618,0],[16,30,74],2)).junta(caixa([490,600,0],[150,16,210],5));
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
return grade((u,v)=>{const x=1067+35*u+10.5*v,y=619-61.5*u-.5*v;return [x,y,h(x,y)]},24,6)}

/* Forro escuro no vão entre o banco e a lateral, visto de cima */
export const vaoBanco=()=>peca('a0 -60,728,101;a1 19,716,112;a2 119,696,126;a3 214,671,137;a4 298,646,142;a5 370,622,138;a6 415,592,126;b0 -60,728,70;b1 19,716,80;b2 119,694,88;b3 214,670,92;b4 298,645,92;b5 370,621,90;b6 415,591,84','a0 a1 b1 b0,a1 a2 b2 b1,a2 a3 b3 b2,a3 a4 b4 b3,a4 a5 b5 b4,a5 a6 b6 b5',[],{},{aba:2,fora:()=>[0,1,0]});
