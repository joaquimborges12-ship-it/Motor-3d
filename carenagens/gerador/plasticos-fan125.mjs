// Plásticos e tanque da CG 125 Fan de 2008 (mesma forma da Titan 125 de 2000 a 2004).
// Medidas em mm, do cruzamento de seis fotos (foto125.mjs) e das fotos das peças soltas. As larguras de dentro e o fundo das peças são estimados.
import {tubo,cil,torno,placa,caixa,grade,contorno,parafuso,allen,Malha,mix,lim,suave,curva,soma,sub,uni} from './geo.mjs';
import {casco} from './casco.mjs';
import {linhas,seq,uvLado,naChapa} from './plasticos-titan160.mjs';
import {EIXO_D} from './resto-cg125.mjs';
export const J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m};
const lado=()=>[0,0,1];

/* ---------- Tanque de 13,5 litros: ombro redondo, vinco macio que desce do banco até a frente, fundo só na parte de trás ---------- */
export function tanque125(){
  const L={
    c:[[462,768,0],[500,812,0],[545,845,0],[600,863,0],[660,872,0],[720,877,0],[780,879,0],[835,876,0],[872,862,0],[898,842,0],[910,832,0],[916,826,0]],
    p:[[462,768,20],[500,811,20],[545,843,24],[600,861,30],[660,869,38],[720,875,45],[780,877,48],[837,872,48],[876,857,46],[905,835,44],[920,822,42],[928,814,44]],
    h:[[462,767,34],[500,807,34],[545,839,40],[600,852,54],[660,852,74],[720,851,88],[780,849,97],[838,840,100],[882,822,94],[915,803,80],[938,790,68],[950,793,62]],
    v:[[463,752,56],[501,793,48],[547,825,52],[600,826,74],[660,811,100],[720,799,121],[780,787,136],[840,774,142],[886,760,137],[923,746,121],[953,736,98],[989,730,71]],
    u:[[464,734,80],[502,770,72],[549,793,74],[600,794,85],[660,779,109],[720,767,131],[780,754,143],[840,742,148],[887,729,143],[926,718,126],[959,714,102],[997,716,73]],
    m:[[464,712,97],[503,740,91],[551,752,93],[600,746,100],[657,735,127],[720,729,142],[780,719,148],[840,707,149],[888,696,142],[928,690,125],[962,688,101],[996,701,75]],
    b:[[465,692,108],[503,700,108],[550,698,110],[600,694,117],[656,691,133],[720,690,142],[780,683,145],[840,672,143],[885,662,135],[922,663,117],[955,672,98],[986,686,78]],
    k:[[465,678,114],[503,672,116],[548,660,118],[600,656,120],[656,663,125],[720,664,126],[780,659,121],[840,648,113],[878,639,101],[910,638,88],[944,652,82],[974,670,78]],
    l:[[465,672,112],[503,661,114],[546,648,117],[600,644,113],[655,653,107],[720,655,101],[780,651,94],[840,639,86],[876,628,76],[908,624,68],[936,634,68],[964,656,75]]};
  const g=linhas(L),corpo=casco({...g,vincos:[[seq('v',2,5),.4],[seq('v',5,11),.9],[seq('k',0,11),1]],nivel:4,espelha:true,aba:5,fio:0,fora:p=>[p[0]-740,p[1]-760,p[2]]});
  /* bico de enchimento: colarinho alto em volta da tampa e uma nervura larga que desce até a frente */
  const O=[773,0];corpo.v=corpo.v.map(p=>{if(p[1]<800)return p;const dx=p[0]-O[0],z=Math.abs(p[2]),r=Math.hypot(dx,z),t=lim(dx/96),lg=mix(48,30,t),fr=dx>0&&dx<104?Math.max(0,z-lg)+Math.max(0,dx-88):1e3,d=Math.min(Math.max(0,r-54),fr);return [p[0],p[1]+3.6*(1-suave(0,9,d)),p[2]]});
  /* costura de baixo: lábio estreito que contorna a borda e sobe pela boca da frente */
  const nomes=Object.keys(g.pontos),bd=[...seq('l',0,11),...['k','b','m','u','v','h','p','c'].map(k=>k+'11')].map(k=>corpo.base[nomes.indexOf(k)]),n=bd.length-1;
  const cv=[0,1,2].map(c=>curva([...bd.map((p,i)=>[i/n,p[c]]),[1+1/n,bd[n-1][c]*(c===2?-1:1)]])),em=t=>cv.map(f=>f(t));
  const PF=[[-4,-1],[-1,.6],[1,2.6],[4.6,2.6],[5.2,1.6],[5.2,-1.2],[4,-2.6],[-3,-2.6]];
  const tira=grade((s,t)=>{const p=em(t),a=em(Math.max(0,t-.004)),b=em(Math.min(1,t+.004)),d=uni([b[0]-a[0],b[1]-a[1],0]),nr=[d[1],-d[0]],k=s*(PF.length-1),i=Math.min(PF.length-2,Math.floor(k+1e-9)),f=k-i,A=mix(PF[i][0],PF[i+1][0],f),l=mix(PF[i][1],PF[i+1][1],f)*lim(p[2]/30);return [p[0]+nr[0]*A,p[1]+nr[1]*A,Math.max(0,p[2]+l)]},14,170);
  corpo.junta(tira);corpo.junta(tira.espelhada());
  /* tampa cromada redonda, com a chapinha da chave */
  const o=[773,880,0],y=[0,1,0];
  return {corpo,aro:torno(o,y,[[49,-3],[49,3],[47,5],[42,5],[42,1]],56),tampa:torno(o,y,[[42,3],[43,5],[43,10],[41,13],[33,15.5],[19,16.5],[18,15],[0,15]],56),chave:placa([[762,-9,1],[784,-9,1],[784,9,1],[762,9,1]],0,3,{ch:1}).move(([a,b,c])=>[a,894.5+c,b])};
}

/* ---------- Tampa lateral: face pintada, ponta preta fosca que entra embaixo do tanque ---------- */
const TP={t0:[257,630,113],t1:[306,640,116],t2:[363,652,114],t3:[416,661,111],t4:[456,667,109],t5:[500,659,110],t6:[540,646,110],t7:[569,637,107],
  a0:[262,617,115.5],a1:[314,621,121],a2:[368,622,121.5],a3:[418,623,120.5],a4:[461,621,120],a5:[496,615,122],
  v0:[267,608,119],v1:[320,592,130],v2:[372,579,133.5],v3:[420,568,134.5],v4:[463,560,132.5],v5:[491,557,128],
  n0:[281,572,117],n1:[328,554,124],n2:[376,541,127],n3:[424,533,127],n4:[467,529,125],n5:[502,528,118],
  l0:[308,508,104],l1:[342,503,104],l2:[381,501,105],l3:[424,500,105],l4:[467,502,104],l5:[504,507,102],l6:[528,518,100],l7:[543,533,97],
  b0:[295,533,111],b1:[336,522,115],b2:[379,515,117],b3:[424,511,117],b4:[467,512,115],b5:[504,515,109],
  j1:[541,623,118],j2:[516,604,122],j3:[507,584,121],j4:[513,567,117],j5:[528,550,108]};
export function tampa125(){
  const F=[];for(const [a,b] of ['ta','av','vn','nb','bl'])for(let i=0;i<5;i++)F.push([a+i,a+(i+1),b+(i+1),b+i]);
  F.push(['t5','t6','j1','a5'],['t6','t7','j1'],['a5','j1','j2'],['a5','j2','j3','v5'],['v5','j3','j4','n5'],['n5','j4','j5'],['n5','j5','l6','b5'],['b5','l6','l5'],['j5','l7','l6']);
  const face=casco({pontos:TP,faces:F,vincos:[[seq('v',0,4),5],[seq('b',0,5),1.6]],cantos:{t0:1,t7:9,l7:9,l0:1},nivel:4,aba:9,fora:lado,uv:uvLado});
  /* ponta: quina que corre da ponta até embaixo, com a beirada chanfrada */
  const S={s0:[566,638,105],s1:[541,629,112],s2:[517,609,116],s3:[507.5,585,116],s4:[513,566,112],s5:[527.5,549,104],s6:[542,532,93],e1:[602,649,103],e2:[634,656,98],tip:[650,655,93],
    r1:[631,641,103],r2:[600,605,111],r3:[572,569,109],r4:[554,546,100],q1:[641,638,86],q2:[607,596,88],q3:[578,558,86],q4:[558,533,82],k:[562,606,120]};
  const ponta=casco({pontos:S,faces:[['s0','e1','k','s1'],['s1','k','s2'],['s2','k','s3'],['s3','k','r3','s4'],['s4','r3','r4','s5'],['s5','r4','s6'],['e1','e2','r1','k'],['k','r1','r2'],['k','r2','r3'],['e2','tip','r1'],['r1','tip','q1'],['r1','q1','q2','r2'],['r2','q2','q3','r3'],['r3','q3','q4','r4'],['r4','q4','s6']],
    vincos:[[['tip','r1','r2','r3','r4','s6'],1.5]],cantos:{s0:9,tip:1.5,s6:9,q4:9},nivel:4,aba:5,fora:lado,uv:uvLado});
  return {face,ponta};
}
/* Chapa preta de baixo. Direita: peça do próprio chassi, com um furo; esquerda: faz parte da tampa e leva a trava do capacete */
export function baixoTampa(dir){
  const P=dir?{a:[320,508,86],b:[504,510,86],c:[445,391,66],d:[366,391,66]}:{a:[320,506,97],b:[512,512,97],c:[478,446,99],d:[344,446,99]};
  const [a,b,c,d]=[P.a,P.b,P.c,P.d],m=(p,q,t)=>p.map((v,i)=>mix(v,q[i],t)),g=(s,t,h=0)=>{const q=m(m(a,b,s),m(d,c,s),t);return [q[0],q[1],q[2]+h]},x={};
  const R=[];for(const t of [0,.06,.5,.94,1])R.push([0,.07,.35,.65,.93,1].map(s=>g(s,t,(t===0||t===1||s===0||s===1)?-1.5:1.5)));
  const chapa=casco({...linhas(Object.fromEntries('abcde'.split('').map((k,i)=>[k,R[i]]))),cantos:{a0:9,a5:9,e0:.7,e5:.7},nivel:3,aba:14,fora:lado,uv:uvLado});
  const f=dir?[385,407]:[361,474],z=naChapa(chapa,f);
  return {chapa,furo:dir?torno([...f,z],[0,0,1],[[11,-1],[11,2],[8.5,2.4],[8,.6]],32):null,miolo:dir?torno([...f,z],[0,0,1],[[8,.7],[0,.71]],24):null,trava:dir?null:J(torno([...f,z],[0,0,1],[[19,-1],[19,2],[16.5,3],[15,1.5],[15,4],[13,6],[0,6]],40)),fenda:dir?null:caixa([f[0],f[1],z+6.2],[2.6,11,.6],.1)};
}

/* ---------- Rabeta: duas metades que se juntam no meio atrás do banco e abraçam a lanterna ---------- */
export const RB={u0:[-339,880,0],u1:[-271,882,0],u2:[-217,872,0],u3:[-169,859,0],
  a0:[-333,871,54],a1:[-263,869,69],a2:[-211,856,80],a3:[-164,837,84],a4:[-130,805,96],a5:[-61,758,108],a6:[-1,732,111],a7:[69,705,116],a8:[135,687,114],a9:[175,676,107],
  f0:[-298,823,71],f1:[-241,823,86],f2:[-193,810,99],f3:[-152,792,104],f4:[-114,771,107],f5:[-53,735,114],f6:[7,707,119],f7:[71,684,120],f8:[137,673,113],f9:[183,663,101],
  g0:[-265,790,75],g1:[-217,785,86],g2:[-178,765,94],g3:[-141,744,100],g4:[-104,726,104],g5:[-46,702,105],g6:[14,677,105],g7:[73,662,107],g8:[135,656,105],g9:[185,656,101],
  l0:[-238,756,70],l1:[-200,739,80],l2:[-168,720,89],l3:[-132,697,89],l4:[-93,674,84],l5:[-38,650,82],l6:[16,625,82],l7:[71,616,81],l8:[130,621,80],l9:[179,643,87]};
/* rasgo de ponta redonda, visto de lado, de c até d */
export const recorte=(m,c,d,r)=>{const e=[d[0]-c[0],d[1]-c[1]],l2=e[0]**2+e[1]**2,perto=p=>{const t=lim(((p[0]-c[0])*e[0]+(p[1]-c[1])*e[1])/l2,0,1);return [c[0]+t*e[0],c[1]+t*e[1]]},dist=p=>{const q=perto(p);return Math.hypot(p[0]-q[0],p[1]-q[1])},ok=p=>p[2]>62&&dist(p)<r;
  m.t=m.t.filter(t=>!t.every(i=>ok(m.v[i])));
  for(const i of new Set(m.t.flat())){const p=m.v[i];if(ok(p)){const q=perto(p),k=r/(dist(p)||1);m.v[i]=[q[0]+(p[0]-q[0])*k,q[1]+(p[1]-q[1])*k,p[2]]}}};
export function rabeta125(){
  const F=[];for(let i=0;i<3;i++)F.push(['u'+i,'u'+(i+1),'a'+(i+1),'a'+i]);for(const [a,b] of ['af','fg','gl'])for(let i=0;i<9;i++)F.push([a+i,a+(i+1),b+(i+1),b+i]);
  const corpo=casco({pontos:RB,faces:F,vincos:[[seq('f',3,9),1.3]],cantos:{u0:2,l0:9,u3:9},nivel:4,aba:5,fio:.4,fora:p=>[0,p[1]-770+0,p[2]+40],uv:uvLado});
  /* os dois recortes da beirada de dentro, por onde sai e volta a alça */
  recorte(corpo,[-138,834],[-171,808],9.5);recorte(corpo,[-42,762],[-69,740],9.5);
  /* haste da frente, que entra embaixo do banco e prende no quadro */
  const haste=casco({...linhas({a:[[94,696,117],[156,691,111],[198,699,85],[235,714,51],[248,716,35]],b:[[89,694,112],[147,688,95],[193,699,61],[229,708,26],[241,709,16]],c:[[89,681,111],[147,674,94],[193,683,60],[229,695,25],[241,697,16]]}),nivel:3,aba:2,fio:0,fora:p=>[-.3,.2,-1],uv:uvLado});
  const topo=casco({...linhas({a:[[94,681,116],[156,670,108],[198,678,81],[235,693,45],[248,696,29]],b:[[94,696,117],[156,691,111],[198,699,85],[235,714,51],[248,716,35]]}),nivel:3,aba:0,fio:0,fora:p=>[.3,.2,1],uv:uvLado});
  /* orelha de dentro, com o parafuso que junta as duas metades */
  const orelha=placa(contorno([[-176,22],[-150,16],[-138,28],[-140,50],[-156,58],[-176,56]],4),0,3,{passo:8,ch:.6}).move(([x,z,y])=>[x,838+(x+155)*-.3+y,z]);
  return J(corpo,haste,topo,orelha);
}

/* ---------- Para-lama da frente: peça só, topo plano com quina do meio para a frente e costas redondas ---------- */
const pol=(a,r,z)=>[EIXO_D[0]+r*Math.cos(a*Math.PI/180),EIXO_D[1]+r*Math.sin(a*Math.PI/180),z];
export function paralama125(){
  const T=[ /* ângulo em volta do eixo: raio do meio; raio e z da quina; raio e z da beirada */
    [63,323, 64.6,318,38, 67.5,311,53],[72,326, 72,316,45, 72,304,57],[80,329, 80,314,46.5, 80,281,58],[90,330, 90,312,47, 90,267,58.5],[100,330, 100,311,47, 100,263,58.5],[109,329, 109,311,47, 109,263,58],
    [118,328, 118,313,46, 117,240,57],[128,328, 128,316,44, 127,236,56],[139,328, 139,318,42, 138,244,55],[151,326, 151,318,40, 151,265,53],[164,323, 164,317,38, 164,275,50],[171.5,322, 171.5,316,35, 171.5,285,46],[177.5,324, 177,319,30, 175.5,297,38]];
  const L={c:T.map(t=>pol(t[0],t[1],0)),i:T.map(t=>pol(mix(t[0],t[2],.5),mix(t[1],t[3],.22),t[4]*.55)),v:T.map(t=>pol(t[2],t[3],t[4])),m:T.map(t=>pol(mix(t[2],t[5],.5),mix(t[3],t[6],.5),mix(t[4],t[7],.72))),e:T.map(t=>pol(t[5],t[6],t[7]))};
  const corpo=casco({...linhas(L),vincos:[[seq('v',0,5),2.2],[seq('v',5,8),1],[seq('v',8,12),.4]],cantos:{e0:.5,e12:.4},nivel:4,espelha:true,aba:3.4,fio:.5,fora:p=>[p[0]-EIXO_D[0],p[1]-EIXO_D[1],p[2]*.8],uv:uvLado});
  /* ressalto pequeno, rente à beirada, onde entra o parafuso de cada bengala */
  return J(corpo,...[1,-1].flatMap(s=>[placa(contorno([[1194,550],[1234,554],[1230,517],[1220,508],[1205,510]],5),s>0?51:-55,s>0?55:-51,{passo:9,ch:1}),torno([1214,526,54*s],[0,0,s],[[15,0],[13,12],[10,18],[4,18],[4,10],[0,10]],28)]));
}
