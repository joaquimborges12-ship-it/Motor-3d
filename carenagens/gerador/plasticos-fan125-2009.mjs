// Plásticos e tanque da CG 125 Fan de 2009 (tanque de 15,1 litros, tampas pretas com três nervuras, rabeta em duas metades com uma tampa no meio).
// Medidas em mm, do cruzamento das fotos (foto125-2009.mjs) e das fotos das peças soltas. As larguras de dentro e o fundo das peças são estimados.
import {torno,placa,grade,contorno,allen,Malha,mix,lim,suave,curva,uni,painel,campo,dentro,distancia} from './geo.mjs';
import {casco} from './casco.mjs';
import {linhas,seq,uvLado} from './plasticos-titan160.mjs';
import {recorte} from './plasticos-fan125.mjs';
export const EIXO_D09=[1307,299,0];
const J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m},lado=()=>[0,0,1];

/* ---------- Tanque: domo largo, vinco que nasce atrás e desce até o ombro da frente, bicos que abraçam a coluna ---------- */
export function tanque09(){
  const L={
    c:[[489,815,0],[520,842,0],[555,867,0],[605,892,0],[655,908,0],[710,913,0],[770,912,0],[825,905,0],[870,893,0],[907,856,0],[948,809,0],[985,767,0]],
    p:[[490,814,30],[520,840,32],[555,865,36],[605,890,38],[655,905,40],[710,911,44],[770,909,46],[825,902,48],[870,889,48],[908,853,46],[950,806,36],[986,768,20]],
    h:[[497,809,54],[522,833,60],[557,857,68],[605,883,76],[655,897,87],[710,901,98],[770,898,105],[825,889,111],[870,874,110],[908,841,101],[953,799,80],[989,764,37]],
    v:[[501,793,72],[526,818,84],[558,840,100],[605,857,122],[655,857,141],[710,846,159],[768,827,174],[825,802,185],[872,794,187],[916,786,181],[957,776,140],[991,756,49]],
    u:[[499,775,86],[526,796,92],[558,814,99],[604,831,107],[656,834,121],[713,821,147],[773,801,165],[831,777,178],[878,767,181],[922,760,175],[961,754,135],[992,747,54]],
    m:[[486,748,95],[520,762,101],[552,775,106],[600,787,113],[652,787,125],[710,777,144],[772,757,159],[830,738,168],[880,732,167],[925,727,152],[962,731,122],[993,737,58]],
    k:[[470,718,102],[505,725,109],[545,733,114],[597,741,121],[650,738,130],[706,726,139],[768,705,147],[828,688,148],[878,687,143],[922,693,130],[958,708,106],[993,727,61]],
    b:[[454,688,109],[490,691,117],[538,698,120],[592,705,124],[645,703,126],[702,683,128],[763,661,126],[815,646,121],[868,653,114],[917,671,104],[956,691,88],[991,717,62]],
    l:[[453,684,104],[490,686,111],[538,693,113],[592,700,116],[645,698,118],[702,678,120],[763,656,118],[815,641,113],[869,648,106],[919,666,97],[959,686,81],[986,711,57]]};
  const g=linhas(L),corpo=casco({...g,vincos:[[seq('v',2,4),2.1],[['v1','v2'],1],[['v4','v5'],1.4],[['v5','v6'],.8],[['v6','v7'],.5],[['v7','v8'],.3],[seq('b',0,11),2]],cantos:{b11:2},nivel:4,espelha:true,aba:5,fio:0,fora:p=>[p[0]-740,p[1]-760,p[2]]});
  /* bico de enchimento: colarinho em volta da tampa e degrau raso que desce para a frente */
  const O=[784,0];corpo.v=corpo.v.map(p=>{if(p[1]<830)return p;const dx=p[0]-O[0],z=Math.abs(p[2]),r=Math.hypot(dx,z),d=Math.min(Math.max(0,r-55),dx>0&&dx<95?Math.max(0,z-mix(50,36,dx/95)):1e3);return [p[0],p[1]+4.4*(1-suave(0,15,d)),p[2]]});
  /* costura de baixo: lábio estreito que contorna a borda e sobe pela boca da frente */
  const nomes=Object.keys(g.pontos),bd=[...seq('l',0,11),...['b','k','m','u','v','h','p','c'].map(k=>k+'11')].map(k=>corpo.base[nomes.indexOf(k)]),n=bd.length-1;
  const cv=[0,1,2].map(c=>curva([...bd.map((p,i)=>[i/n,p[c]]),[1+1/n,bd[n-1][c]*(c===2?-1:1)]])),em=t=>cv.map(f=>f(t));
  const PF=[[-6,-3],[-2,-1.6],[0,.2],[1.4,4],[2.4,5],[5.4,5],[6.6,3.8],[6.6,-1.4],[5.2,-2.8],[-3,-3]];
  const tira=grade((w,t)=>{const s=1-w,p=em(t),a=em(Math.max(0,t-.004)),b=em(Math.min(1,t+.004)),d=uni([b[0]-a[0],b[1]-a[1],0]),nr=[d[1],-d[0]],k=s*(PF.length-1),i=Math.min(PF.length-2,Math.floor(k+1e-9)),f=k-i,A=mix(PF[i][0],PF[i+1][0],f),l=mix(PF[i][1],PF[i+1][1],f)*lim(p[2]/30);return [p[0]+nr[0]*A,p[1]+nr[1]*A,Math.max(0,p[2]+l)]},18,170);
  corpo.junta(tira);corpo.junta(tira.espelhada());
  const o=[784,914,0],y=[0,1,0];
  return {corpo,aro:torno(o,y,[[50,-4],[50,2],[48,4],[43,4],[43,1]],56),tampa:torno(o,y,[[43,2],[44,4],[44,9],[42,12],[34,14.5],[20,15.5],[18.5,14],[0,14]],56),chave:placa([[773,-9,1],[795,-9,1],[795,9,1],[773,9,1]],0,3,{ch:1}).move(([a,b,c])=>[a,927.5+c,b])};
}

/* ---------- Tampas laterais: face brilhante entre o vale de cima e a diagonal; o resto é fosco, com três nervuras no painel fundo de cima ---------- */
const TD={t0:[271,651,111],t1:[336,657,115],t2:[414,667,116],t3:[479,679,116],t4:[545,689,114],
  w0:[281,648,116],w1:[328,638,121],w2:[392,623,127],w3:[431,620,129],w4:[471,632,128],w5:[535,661,124],
  v0:[272,646,121],v1:[328,626,131],v2:[392,608,139],v3:[432,610,141],v4:[481,627,139],v5:[545,655,135],
  e0:[549,687,120],e1:[609,703,117],e2:[655,696,120],tip:[701,676,132],
  f1:[657,663,132],f2:[609,637,135],f3:[555,604,139],f4:[513,577,144],f5:[501,553,146],f6:[502,497,138],f7:[504,438,117],
  d0:[274,641,121],d1:[313,592,131],d2:[391,522,139],d3:[460,470,131],h1:[372,578,141],h2:[450,524,144],g1:[438,572,145],g2:[498,612,142],
  i0:[655,652,118],i1:[608,621,112],i2:[558,584,108],i3:[528,562,106],i4:[522,535,104],i5:[524,480,98],i6:[526,437,92],
  s0:[266,612,113],s1:[287,562,117],s2:[326,498,117],s3:[360,449,111],s4:[390,447,112],s5:[450,440,112],s6:[504,431,109],
  o0:[259,618,104],o1:[279,557,106],o2:[316,496,106],o3:[353,441,101],o4:[390,437,102],o5:[450,430,102],o6:[506,423,100]};
/* na esquerda a peça é mais larga atrás e acaba em linha quase reta embaixo */
const TE={t0:[258,650,111],w0:[268,647,116],v0:[258,645,121],d0:[258,636,121],d1:[284,566,126],d2:[352,511,132],d3:[440,470,130],h1:[362,574,140],h2:[442,524,144],
  s0:[251,605,110],s1:[256,560,110],s2:[264,528,108],s3:[326,469,108],s4:[390,455,110],s5:[450,443,111],s6:[505,431,109],o0:[243,612,102],o1:[247,556,100],o2:[253,523,100],o3:[322,461,99],o4:[390,446,101],o5:[450,434,102],o6:[507,423,100]};
export function tampa09(esq){
  const P={...TD,...(esq?TE:{})},fd=k=>[P[k][0],P[k][1],P[k][2]-2.6],so=F=>Object.fromEntries([...new Set(F.flat())].map(k=>[k,P[k]]));
  Object.assign(P,{D0:fd('d0'),D1:fd('d1'),D2:fd('d2'),D3:fd('d3'),F7:fd('f7')});
  /* face brilhante: chapa lisa de contorno medido, com a superfície ajustada nos pontos (sem ondas) */
  const xy=(k,c)=>c?[P[k][0],P[k][1],1]:[P[k][0],P[k][1]],nivel=(ks,liso)=>campo(ks.map(k=>P[k]),liso);
  const Zf=nivel(['v0','v1','v2','v3','v4','v5','e0','e1','e2','tip','f1','f2','f3','f4','f5','f6','f7','d0','d1','d2','d3','h1','h2','g1','g2'],.02);
  const face=painel({borda:[xy('d0',1),xy('d1'),xy('d2'),xy('d3'),xy('f7',1),xy('f6'),xy('f5'),xy('f4'),xy('f3'),xy('f2'),xy('f1'),xy('tip',1),xy('e2'),xy('e1'),xy('e0',1),...['v5','v4','v3','v2','v1'].map(k=>xy(k)),xy('v0',1)],P:(x,y)=>[x,y,Zf(x,y)],h:6,dobra:2,mm:1,aba:3,uv:(x,y)=>uvLado([x,y])});
  /* painel fundo de cima: chanfro que desce da face, fundo inclinado e três aletas em dente de serra, rentes atrás e fundas na frente */
  const V=contorno(['v0','v1','v2','v3','v4','v5','e0'].map(k=>xy(k)),3,false),W=contorno([['w0'],['w1'],['w2'],['w3'],['w4'],['w5'],['t4']].map(([k])=>xy(k)),1.4,false),Zp=campo(['t0','t1','t2','t3','t4','w0','w1','w2','w3','w4','w5'].map(k=>P[k]),.02);
  const AL=[[[345,650],[388,642],[428,627]],[[388,657],[430,651],[470,638]],[[436,664],[476,661],[512,652]]].map(l=>contorno(l,1.4,false)),noCh=(p)=>dentro(p,[...V,...[...W].reverse()]);
  const Zu=(x,y)=>{if(noCh([x,y])){const a=distancia([x,y],V,false)[0],b=distancia([x,y],W,false)[0],k=a/(a+b||1);return mix(Zf(x,y),fundo(x,y),k**.8)}return fundo(x,y)};
  const perto=(p,l)=>{let m=1e9,s=0,q=0;for(let i=0;i<l.length-1;i++){const [a,b]=[l[i],l[i+1]],ux=b[0]-a[0],uy=b[1]-a[1],L=ux*ux+uy*uy,t=lim(((p[0]-a[0])*ux+(p[1]-a[1])*uy)/L),dx=p[0]-a[0]-t*ux,dy=p[1]-a[1]-t*uy,d=Math.hypot(dx,dy);if(d<m){m=d;s=(i+t)/(l.length-1);q=ux*dy-uy*dx}}return [m*Math.sign(q||1),s]};
  const fundo=(x,y)=>{let z=Zp(x,y);for(const l of AL){const [d,s]=perto([x,y],l);if(d<0&&s>0)z-=15*s**.75*suave(0,2+11*s,-d)*(1-suave(3+11*s,20+6*s,-d))}return z};
  const painelC=painel({borda:[xy('t0',1),xy('t1'),xy('t2'),xy('t3'),xy('t4',1),xy('e0',1),...['v5','v4','v3','v2','v1'].map(k=>xy(k)),xy('v0',1)],P:(x,y)=>[x,y,Zu(x,y)-.4],h:2.6,dobra:.6,mm:1,aba:3,uv:(x,y)=>uvLado([x,y]),linhas:[...AL.map(l=>[l,1.5]),[W,1.5]]});
  const FC=[['D0','D1','s1','s0'],['D1','D2','s2','s1'],['D2','s4','s3','s2'],['D2','D3','s5','s4'],['D3','F7','s6','s5'],...[0,1,2,3,4,5].map(i=>['s'+i,'s'+(i+1),'o'+(i+1),'o'+i])];
  const baixo=casco({pontos:so(FC),faces:FC,vincos:[[seq('s',0,6),3]],cantos:{D0:2,F7:3,o0:2,o3:.8,o6:2,...(esq?{o2:.8}:{})},nivel:4,aba:7,fio:.4,fora:lado,uv:uvLado});
  const FD=[['tip','i0','f1'],...[1,2,3,4,5,6].map(i=>['f'+i,'i'+(i-1),'i'+i,'f'+(i+1)]).map(([a,b,c,d])=>[a,b,c,d])].filter(f=>f[3]!=='f8');
  const frente=casco({pontos:so(FD),faces:FD,vincos:[],cantos:{tip:4,f7:3,i6:3},nivel:4,aba:16,fio:.6,fora:lado,uv:uvLado});
  return {face,resto:J(painelC,baixo,frente)};
}
/* aba de baixo com o furo do parafuso: na direita embaixo da ponta da frente, na esquerda atrás */
export function abaTampa09(esq){
  const q=esq?[[268,566],[254,570],[240,562],[238,542],[250,532],[280,526],[290,548]]:[[350,446],[386,406],[400,396],[492,393],[503,402],[508,428],[450,436],[390,444]],f=esq?[253,551]:[489,406],z=esq?98:94;
  return {chapa:painel({borda:q,P:(x,y)=>[x,y,z-1+(esq?0:(y-440)*.12)],h:6,dobra:2,mm:1,aba:4,uv:(x,y)=>uvLado([x,y])}),furo:torno([...f,z+1],[0,0,1],[[8,0],[8,2],[7,2.4],[6,1]],28),miolo:torno([...f,z+1],[0,0,1],[[6,1.2],[0,1.21]],20),paraf:allen([f[0],f[1],z+2],[0,0,1],5)};
}

/* ---------- Rabeta: duas metades compridas de faces lisas, com um vinco reto da ponta até a frente, e a tampa do meio que vira para baixo na ponta ---------- */
/* Linha lisa pelos pontos medidos: polinômio de grau baixo ajustado por mínimos quadrados, com as pontas presas. Assim um erro de 1 mm na foto não vira onda na pintura */
function fita(pts,grau){
  const ac=[0];pts.slice(1).forEach((p,i)=>ac.push(ac[i]+Math.hypot(...p.map((x,e)=>x-pts[i][e]))));const T=ac.map(x=>x/ac.at(-1)),n=grau+1,pot=t=>Array.from({length:n},(_,i)=>(2*t-1)**i);
  const co=[0,1,2].map(e=>{const A=Array.from({length:n},()=>new Array(n+1).fill(0));T.forEach((t,k)=>{const b=pot(t),w=k===0||k===T.length-1?1e4:1;for(let i=0;i<n;i++){for(let j=0;j<n;j++)A[i][j]+=w*b[i]*b[j];A[i][n]+=w*b[i]*pts[k][e]}});
    for(let c=0;c<n;c++){let p=c;for(let r=c+1;r<n;r++)if(Math.abs(A[r][c])>Math.abs(A[p][c]))p=r;[A[c],A[p]]=[A[p],A[c]];for(let r=0;r<n;r++)if(r!==c){const f=A[r][c]/A[c][c];for(let j=c;j<=n;j++)A[r][j]-=f*A[c][j]}}
    return A.map((r,i)=>r[n]/r[i])});
  return t=>{const b=pot(t);return co.map(c=>c.reduce((q,x,i)=>q+x*b[i],0))}}
/* troca o lado de fora da superfície */
export const vira=m=>{m.t=m.t.map(([a,b,c])=>[a,c,b]);return m};
const P3=(a,b,k)=>a.map((x,i)=>mix(x,b[i],k));
/* superfície entre quatro linhas; `gordo` empurra o meio para fora, em mm */
const entre=(c,b,e,d,gordo)=>(s,t)=>{const A=c(s),B=b(s),E=e(t),D=d(t),p=c(0),q=c(1),r=b(0),u=b(1),g=gordo(s,t);return [0,1,2].map(i=>(1-t)*A[i]+t*B[i]+(1-s)*E[i]+s*D[i]-((1-s)*(1-t)*p[i]+s*(1-t)*q[i]+(1-s)*t*r[i]+s*t*u[i])+(i===2?g:0))};
/* medidas pela lateral oficial (x, y) e pela traseira reta (y, z): borda de cima, vinco, borda de baixo e boca da lanterna */
export const RB09={
  a:fita([[-331,905,50],[-290,898,59],[-244,888,69],[-187,870,82],[-115,848,97],[-60,824,106],[-19,801,110],[67,766,113],[113,740,106],[154,711,100],[207,684,95],[300,640,82]],5),
  f:fita([[-324,897,62],[-293,887,78],[-244,867,100],[-192,845,117],[-141,822,131],[-91,799,143],[-40,775,153],[23,748,158],[85,721,151],[132,700,136],[179,679,119],[240,654,102],[303,630,89]],5),
  l:fita([[-203,773,90],[-149,741,114],[-105,723,128],[-62,702,137],[-26,683,141],[7,667,141],[42,656,136],[98,649,123],[150,645,112],[210,637,103],[294,612,92]],6),
  o:fita([[-320,884,58],[-298,874,66],[-266,854,77],[-234,834,86],[-211,819,91],[-200,804,93],[-198,789,93],[-203,773,90]],5)};
export function rabeta09(){
  const {a,f,l,o}=RB09,reta=(p,q)=>t=>P3(p,q,t),sn=x=>Math.sin(Math.PI*x),n=90;
  /* a boca da lanterna começa um pouco embaixo da ponta do vinco */
  const boca=t=>t<.12?P3(f(0),o(0),t/.12):o((t-.12)/.88);
  const cima=entre(a,f,reta(a(0),f(0)),reta(a(1),f(1)),(s,t)=>1.2*sn(t)*sn(s)**.5),lado=entre(f,l,boca,reta(f(1),l(1)),(s,t)=>7*sn(t**1.25)*sn(s)**.7);
  const corpo=grade(cima,n,10).junta(grade(lado,n,26));
  /* ponta: a faixa pintada que vira para baixo atrás, dos dois lados da tampa do meio */
  const pe=[-321,878,50];corpo.junta(grade((s,t)=>{const c=P3(a(0),f(0),s),b=P3(pe,o(0),s);return P3(c,b,t)},4,8));
  /* beiradas que viram para dentro, para a peça ter espessura */
  const aba=(g,d,k=n)=>corpo.junta(grade((s,t)=>{const p=g(s),q=d(s);return [p[0]+q[0]*t,p[1]+q[1]*t,p[2]+q[2]*t]},k,2));
  aba(l,()=>[0,3,-9]);aba(o,s=>[3,1.5*(1-s),-9],40);
  aba(a,s=>{const k=suave(.18,.3,s); return [2*k,mix(-4,10,k),mix(-3,-18,k)]});
  corpo.uv=corpo.v.map(uvLado);
  /* recortes da beirada de dentro, por onde passam os pés da alça */
  recorte(corpo,NR[0],NR[1],15);recorte(corpo,NR[2],NR[3],12);
  /* orelha de dentro, embaixo da tampa do meio, onde vai o parafuso */
  corpo.junta(placa(contorno([[-300,50],[-304,14],[-296,4],[-262,6],[-250,50]],4),-2,2,{passo:8,ch:.6}).move(([x,z,y])=>[x,885-(x+300)*.2+y,z]));
  return corpo;
}
export const NR=[[-13,801],[-30,843],[-174,852],[-172,892]];
export function centroRabeta09(){
  /* em cima quase plana; atrás a borda é curva e a pintura dobra para baixo até a lente */
  const ate=.2,a=s=>RB09.a(s*ate),n=36,m=16,alto=s=>mix(8,5,s),recuo=v=>-13*(1-v*v);
  const topo=(s,v)=>{const p=a(s),k=1-s;return [p[0]+recuo(v)*k**2.5,p[1]+alto(s)*(1-Math.abs(v)**2.6),(p[2]-.7)*v]};
  const corpo=grade((s,t)=>topo(s,2*t-1),n,2*m);
  const pe=v=>[-322-7*(1-v*v),877+2*(1-v*v),49.3*v];
  corpo.junta(vira(grade((s,t)=>{const v=2*t-1,p=topo(0,v),q=pe(v),k=s<.22?s/.22:1,d=s<.22?0:(s-.22)/.78,g=k*Math.PI/2,c=[p[0]+2.4*(1-Math.sin(g))*0-1.2*Math.sin(g),p[1]-3.2*(1-Math.cos(g)),p[2]];return P3(c,q,d)},14,2*m)));
  corpo.junta(vira(grade((s,t)=>{const p=pe(2*t-1);return [p[0]+8*s,p[1]+1.5*s,p[2]]},1,2*m)));
  corpo.uv=corpo.v.map(p=>[p[0],1100-p[2]]);
  /* as duas orelhas da frente, que ficam embaixo do banco */
  for(const s of [1,-1])corpo.junta(placa(contorno([[-182,60],[-170,71],[-153,80],[-147,75],[-158,56]],3),-2,1,{passo:9,ch:.5}).move(([x,z,y])=>[x,870-(x+160)*.2+y,z*s]));
  return corpo;
}

/* ---------- Para-lama da frente: peça só, redondo, com a beirada mais funda na frente da bengala ---------- */
export function paralama09(){
  const E=EIXO_D09,pol=(a,r,z)=>[E[0]+r*Math.cos(a*Math.PI/180),E[1]+r*Math.sin(a*Math.PI/180),z];
  const T=[ /* ângulo do meio, raio do meio; ângulo, raio e z da quina; ângulo, raio e z da beirada */
    [62.5,318, 63,317,26, 64,314,42],[70,320, 70.5,316,40, 71.5,298,55],[80,321, 80,314,45, 80,277,60],[91,320, 91,311,47, 91,263,61],[102,319, 102,305,48, 102,260,61],[110,317, 110,302,48, 110,261,61],[114,316, 114,301,48, 112.5,238,61],[126,313, 126,299,47, 127,242,60],
    [140,312, 140,300,45, 139.5,256,58],[154,314, 154,305,42, 154.5,271,55],[166,320, 166,312,38, 167.5,287,51],[176,328, 176,321,33, 176.6,302,46],[182,334, 181.6,329,24, 181.6,319,36]];
  const L={c:T.map(t=>pol(t[0],t[1],0)),i:T.map(t=>pol(mix(t[0],t[2],.5),mix(t[1],t[3],.2),t[4]*.55)),v:T.map(t=>pol(t[2],t[3],t[4])),m:T.map(t=>pol(mix(t[2],t[5],.5),mix(t[3],t[6],.5),mix(t[4],t[7],.74))),e:T.map(t=>pol(t[5],t[6],t[7]))};
  const corpo=casco({...linhas(L),vincos:[[seq('v',1,10),.7]],cantos:{e0:.6,e5:2.5,e6:2.5,e12:.4},nivel:4,espelha:true,aba:3.4,fio:.5,fora:p=>[p[0]-E[0],p[1]-E[1],p[2]*.8],uv:uvLado});
  return J(corpo,...[1,-1].flatMap(s=>[placa(contorno([[1160,524],[1196,552],[1232,556],[1244,536],[1222,508],[1190,500]],5),s>0?56:-61,s>0?61:-56,{passo:9,ch:1}),torno([1221,536,59*s],[0,0,s],[[9,0],[9,3],[7,5],[0,5]],28)]));
}
