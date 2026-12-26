// Plásticos e tanque da CG 125 Fan de 2009 (tanque de 15,1 litros, tampas pretas com três nervuras, rabeta em duas metades com uma tampa no meio).
// Medidas em mm, do cruzamento das fotos (foto125-2009.mjs) e das fotos das peças soltas. As larguras de dentro e o fundo das peças são estimados.
import {torno,placa,grade,contorno,allen,Malha,mix,lim,suave,curva,uni} from './geo.mjs';
import {casco} from './casco.mjs';
import {linhas,seq,uvLado,naChapa} from './plasticos-titan160.mjs';
import {recorte} from './plasticos-fan125.mjs';
export const EIXO_D09=[1307,299,0];
const J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m},lado=()=>[0,0,1];

/* ---------- Tanque: domo largo, vinco que nasce atrás e desce até o ombro da frente, bicos que abraçam a coluna ---------- */
export function tanque09(){
  const L={
    c:[[489,815,0],[520,842,0],[555,867,0],[605,892,0],[655,908,0],[710,913,0],[770,912,0],[825,905,0],[870,893,0],[907,856,0],[948,809,0],[985,767,0]],
    p:[[490,814,30],[520,840,32],[555,865,36],[605,890,38],[655,905,40],[710,911,44],[770,909,46],[825,902,48],[870,889,48],[908,853,46],[950,806,36],[987,764,20]],
    h:[[495,810,60],[522,833,60],[557,857,68],[605,882,74],[655,896,84],[710,900,94],[770,897,100],[825,888,106],[870,873,106],[908,840,98],[953,798,78],[990,757,37]],
    v:[[501,793,78],[528,820,82],[560,842,96],[605,857,118],[655,857,136],[710,846,155],[768,827,170],[825,802,181],[872,794,184],[916,786,179],[957,773,138],[992,744,49]],
    u:[[499,775,92],[526,796,97],[558,813,108],[603,826,123],[654,828,139],[710,817,156],[770,798,170],[828,776,180],[876,768,181],[922,761,172],[961,751,136],[993,730,54]],
    m:[[486,748,100],[520,762,108],[552,772,117],[600,782,130],[652,782,144],[708,775,156],[770,756,166],[830,738,170],[880,732,167],[926,726,156],[963,723,124],[993,716,58]],
    k:[[470,718,105],[505,725,114],[545,732,122],[597,738,131],[650,736,141],[706,726,147],[768,706,151],[830,690,148],[880,688,144],[925,690,132],[960,694,107],[991,703,61]],
    b:[[454,688,110],[490,690,119],[538,697,121],[592,704,124],[645,702,126],[702,680,127],[763,659,124],[822,643,117],[872,649,113],[915,658,104],[950,667,88],[986,692,63]],
    l:[[452,686,98],[490,690,104],[538,698,100],[592,707,98],[645,706,98],[702,686,98],[763,666,96],[822,651,92],[872,656,88],[915,665,80],[944,674,68],[974,696,54]]};
  const g=linhas(L),corpo=casco({...g,vincos:[[seq('v',1,8),1.3],[seq('b',0,11),1.4]],nivel:4,espelha:true,aba:5,fio:0,fora:p=>[p[0]-740,p[1]-760,p[2]]});
  /* bico de enchimento: colarinho em volta da tampa e degrau raso que desce para a frente */
  const O=[784,0];corpo.v=corpo.v.map(p=>{if(p[1]<830)return p;const dx=p[0]-O[0],z=Math.abs(p[2]),r=Math.hypot(dx,z),d=Math.min(Math.max(0,r-55),dx>0&&dx<95?Math.max(0,z-mix(50,36,dx/95)):1e3);return [p[0],p[1]+4*(1-suave(0,8,d)),p[2]]});
  /* costura de baixo: lábio estreito que contorna a borda e sobe pela boca da frente */
  const nomes=Object.keys(g.pontos),bd=[...seq('l',0,11),...['b','k','m','u','v','h','p','c'].map(k=>k+'11')].map(k=>corpo.base[nomes.indexOf(k)]),n=bd.length-1;
  const cv=[0,1,2].map(c=>curva([...bd.map((p,i)=>[i/n,p[c]]),[1+1/n,bd[n-1][c]*(c===2?-1:1)]])),em=t=>cv.map(f=>f(t));
  const PF=[[-4,-1],[-1,.6],[1,2.6],[4.6,2.6],[5.2,1.6],[5.2,-1.2],[4,-2.6],[-3,-2.6]];
  const tira=grade((s,t)=>{const p=em(t),a=em(Math.max(0,t-.004)),b=em(Math.min(1,t+.004)),d=uni([b[0]-a[0],b[1]-a[1],0]),nr=[d[1],-d[0]],k=s*(PF.length-1),i=Math.min(PF.length-2,Math.floor(k+1e-9)),f=k-i,A=mix(PF[i][0],PF[i+1][0],f),l=mix(PF[i][1],PF[i+1][1],f)*lim(p[2]/30);return [p[0]+nr[0]*A,p[1]+nr[1]*A,Math.max(0,p[2]+l)]},14,170);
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
  const FA=[['v0','v1','d1','d0'],['v1','v2','h1','d1'],['v2','v3','g1','h1'],['v3','v4','g2','g1'],['v4','v5','f3','g2'],['g2','f3','f4'],['g2','f4','f5','g1'],['d1','h1','h2','d2'],['h1','g1','h2'],['g1','f5','f6','h2'],['d2','h2','f6','d3'],['d3','f6','f7'],['e0','e1','f2','v5'],['v5','f2','f3'],['e1','e2','f1','f2'],['e2','tip','f1']];
  const face=casco({pontos:so(FA),faces:FA,vincos:[],cantos:{tip:4,d0:2,v0:2,f7:3,e0:3},nivel:4,aba:3,fio:.5,fora:lado,uv:uvLado});
  const FB=[['t0','t1','w1','w0'],['t1','t2','w2','w1'],['t2','w3','w2'],['t2','t3','w4','w3'],['t3','t4','w5','w4'],['w0','w1','v1','v0'],['w1','w2','v2','v1'],['w2','w3','v3','v2'],['w3','w4','v4','v3'],['w4','w5','v5','v4'],['w5','t4','e0','v5'],['t0','w0','v0']];
  const painel=casco({pontos:so(FB),faces:FB,vincos:[[seq('w',0,5),3]],cantos:{v0:2,t0:2,e0:3},nivel:4,aba:2,fio:0,fora:lado,uv:uvLado});
  const FC=[['D0','D1','s1','s0'],['D1','D2','s2','s1'],['D2','s4','s3','s2'],['D2','D3','s5','s4'],['D3','F7','s6','s5'],...[0,1,2,3,4,5].map(i=>['s'+i,'s'+(i+1),'o'+(i+1),'o'+i])];
  const baixo=casco({pontos:so(FC),faces:FC,vincos:[[seq('s',0,6),3]],cantos:{D0:2,F7:3,o0:2,o3:.8,o6:2,...(esq?{o2:.8}:{})},nivel:4,aba:7,fio:.4,fora:lado,uv:uvLado});
  const FD=[['tip','i0','f1'],...[1,2,3,4,5,6].map(i=>['f'+i,'i'+(i-1),'i'+i,'f'+(i+1)]).map(([a,b,c,d])=>[a,b,c,d])].filter(f=>f[3]!=='f8');
  const frente=casco({pontos:so(FD),faces:FD,vincos:[],cantos:{tip:4,f7:3,i6:3},nivel:4,aba:16,fio:.6,fora:lado,uv:uvLado});
  /* nervuras: lâmina que nasce rente atrás, sobe para a frente e acaba em degrau virado para baixo */
  const N=[[[358,648],[392,634],[425,628],[397,646],[432,643]],[[397,661],[436,648],[463,641],[432,658],[470,653]],[[442,671],[481,662],[507,659],[476,670],[512,667]]].map(([t,b1,b2,c1,c2])=>{
    const q=(a,b,c,k)=>k<.5?mix(a,b,k*2):mix(b,c,k*2-1),B=k=>[0,1].map(i=>q(t[i],b1[i],b2[i],k)),C=k=>[0,1].map(i=>q(t[i],c1[i],c2[i],k)),z=p=>naChapa(painel,p);
    return grade((s,u)=>{const k=Math.min(1,s/.93),h=11*k**.8*(s>.93?1-(s-.93)/.07:1),b=B(k),c=C(k),ad=s>.93?4*(s-.93)/.07:0,cima=[c[0]+5*k,c[1]+13*k];
      const p=u<=.4?[0,1].map(i=>mix(b[i],mix(b[i],c[i],.75),u/.4)):[0,1].map(i=>mix(mix(b[i],c[i],.75),cima[i],(u-.4)/.6));return [p[0]+ad,p[1],z(p)+.3+h*(u<=.4?u/.4:1-((u-.4)/.6)**1.4)]},30,20)});
  return {face,resto:J(painel,baixo,frente,...N)};
}
/* aba de baixo com o furo do parafuso: na direita embaixo da ponta da frente, na esquerda atrás */
export function abaTampa09(esq){
  const q=esq?[[268,566],[254,570],[240,562],[238,542],[250,532],[280,526],[290,548]]:[[350,446],[386,406],[400,396],[492,393],[503,402],[508,428],[450,436],[390,444]],f=esq?[253,551]:[489,406],z=esq?98:97;
  return {chapa:placa(contorno(q,3),z-2,z+2,{ch:1}),furo:torno([...f,z+1],[0,0,1],[[8,0],[8,2],[7,2.4],[6,1]],28),miolo:torno([...f,z+1],[0,0,1],[[6,1.2],[0,1.21]],20),paraf:allen([f[0],f[1],z+2],[0,0,1],5)};
}

/* ---------- Rabeta: duas metades compridas, com a ponta que entra embaixo do banco, e a tampa pequena do meio ---------- */
export const RB09={
  a:[[-320,907,41],[-283,905,50],[-234,891,57],[-175,872,69],[-114,842,84],[-62,812,87],[7,776,99],[49,759,109],[107,737,114],[152,719,113],[196,697,105],[302,640,90]],
  f:[[-315,887,54],[-273,873,71],[-226,854,90],[-163,826,121],[-107,800,141],[-53,773,151],[-0,749,155],[52,723,149],[105,708,136],[150,697,122],[192,685,111],[304,636,94]],
  g:[[-273,858,71],[-242,843,88],[-216,824,109],[-158,799,134],[-105,774,150],[-50,749,159],[3,729,161],[54,709,154],[107,695,140],[152,688,127],[195,678,112],[303,632,96]],
  m:[[-226,823,84],[-208,807,99],[-194,780,114],[-144,758,133],[-95,739,147],[-43,717,156],[9,701,160],[58,688,150],[110,679,136],[155,673,124],[206,676,108],[302,628,95]],
  l:[[-209,785,79],[-189,745,91],[-166,722,105],[-114,724,118],[-75,707,130],[-29,682,144],[16,663,148],[65,661,138],[116,656,120],[162,650,116],[206,673,102],[301,623,92]]};
export function rabeta09(){
  /* aba de cima que entra embaixo do banco */
  const ab=RB09.a.map(([x,y,z],i)=>{const k=i<3||i>9?0:i===3||i===9?.5:1;return [x+3*k,y+(k?11*k:-3),z-(k?17*k:3)]});
  const corpo=casco({...linhas({t:ab,...RB09}),vincos:[[seq('f',0,10),2.4],[seq('a',0,11),2],[['a0','f0','g0','m0','l0'],.8]],cantos:{t0:3,t11:2,l0:2,l9:4,l11:2,a11:2},nivel:4,aba:5,fio:.4,fora:p=>[0,p[1]-770,p[2]+40],uv:uvLado});
  /* beirada que vira para dentro e encosta na lente da lanterna */
  const bd=['a','f','g','m','l'].map(k=>RB09[k][0]),bi=[[-322,900,40],[-309,883,49],[-277,857,60],[-233,823,74],[-206,785,73]];
  corpo.junta(casco({...linhas({x:bd.map(([x,y,z])=>[x+1.2,y,z-.6]),y:bi}),cantos:{x0:3,x4:3,y0:3,y4:3},nivel:4,aba:3,fio:.3,fora:()=>[-1,.1,.6],uv:uvLado}));
  /* recortes da beirada de dentro, por onde passam os pés da alça */
  recorte(corpo,NR[0],NR[1],12.5);recorte(corpo,NR[2],NR[3],12.5);
  /* orelha de dentro, embaixo da tampa do meio, onde vai o parafuso */
  corpo.junta(placa(contorno([[-306,46],[-308,26],[-296,14],[-280,20],[-274,46]],4),0,3,{passo:8,ch:.6}).move(([x,z,y])=>[x,889-(x+300)*.22+y,z]));
  return corpo;
}
export const NR=[[-16,796],[-26,828],[118,736],[109,766]];
export function centroRabeta09(){
  const n=5,a=[[-326,888,41],...RB09.a.slice(0,4)],c=[[-328,885],[-348,912],[-285,904],[-222,889],[-160,874]];
  return casco({...linhas({c:c.map(p=>[...p,0]),d:a.map((p,i)=>[p[0]*.5+c[i][0]*.5,mix(c[i][1],p[1],.3),p[2]*.55]),e:a.map(p=>[p[0]+1,p[1]+.3,p[2]-1.6])}),nivel:4,espelha:true,aba:4,fio:.4,vincos:[[['c1','d1','e1'],2.5]],cantos:{e0:3,e4:2},fora:p=>[p[0]<-340?-.6:0,p[0]<-320?.2:1,p[2]*.01],uv:p=>[p[0],1100-p[2]]});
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
