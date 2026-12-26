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
  const O=[784,0];corpo.v=corpo.v.map(p=>{if(p[1]<830)return p;const dx=p[0]-O[0],z=Math.abs(p[2]),r=Math.hypot(dx,z),d=Math.min(Math.max(0,r-55),dx>0&&dx<95?Math.max(0,z-mix(50,36,dx/95)):1e3);return [p[0],p[1]+4*(1-suave(0,8,d)),p[2]]});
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
  a:[[-328,908,52],[-286,902,60],[-244,891,68],[-187,871,81],[-115,841,92],[-65,812,91],[18,772,107],[62,750,109],[112,727,102],[155,712,101],[207,688,96],[300,635,80]],
  f:[[-319,896,63],[-280,881,87],[-234,859,109],[-167,830,132],[-107,801,144],[-56,777,156],[9,751,160],[65,717,145],[110,703,128],[153,696,114],[202,675,105],[303,630,89]],
  g:[[-306,877,64],[-254,851,93],[-228,827,114],[-161,806,136],[-106,779,153],[-53,754,161],[13,734,163],[67,706,148],[112,692,133],[155,688,121],[205,665,107],[302,627,95]],
  m:[[-216,816,91],[-208,815,102],[-204,787,116],[-142,777,130],[-97,742,150],[-45,725,155],[20,709,158],[70,682,142],[114,681,131],[152,677,121],[194,666,105],[300,620,96]],
  l:[[-206,783,83],[-182,755,92],[-163,737,104],[-115,738,118],[-79,707,136],[-30,693,138],[30,674,142],[76,654,127],[116,660,119],[147,651,124],[169,662,105],[294,615,92]]};
export function rabeta09(){
  /* aba de cima que entra embaixo do banco */
  const ab=RB09.a.map(([x,y,z],i)=>{const k=i<3||i>9?0:i===3||i===9?.5:1;return [x+3*k,y+(k?11*k:-3),z-(k?17*k:3)]});
  const corpo=casco({...linhas({t:ab,...RB09}),vincos:[[seq('f',0,10),2.4],[seq('a',0,11),2],[['a0','f0','g0','m0','l0'],.8]],cantos:{t0:3,t11:2,m0:1.2,l0:2,l9:4,l11:2,a11:2},nivel:4,aba:5,fio:.4,fora:p=>[0,p[1]-770,p[2]+40],uv:uvLado});
  /* beirada que vira para dentro e encosta na lente da lanterna */
  const bd=['a','f','g','m','l'].map(k=>RB09[k][0]),bi=[[-316,898,47],[-311,884,50],[-294,866,57],[-203,803,81],[-194,778,75]];
  corpo.junta(casco({...linhas({x:bd.map(([x,y,z])=>[x+1.2,y,z-.6]),y:bi}),cantos:{x0:3,x4:3,y0:3,y4:3},nivel:4,aba:3,fio:.3,fora:()=>[-1,.1,.6],uv:uvLado}));
  /* recortes da beirada de dentro, por onde passam os pés da alça */
  recorte(corpo,NR[0],NR[1],17.5);recorte(corpo,NR[2],NR[3],17);
  /* orelha de dentro, embaixo da tampa do meio, onde vai o parafuso */
  corpo.junta(placa(contorno([[-300,50],[-304,14],[-296,4],[-262,6],[-250,50]],4),-2,2,{passo:8,ch:.6}).move(([x,z,y])=>[x,891-(x+300)*.2+y,z]));
  return corpo;
}
export const NR=[[-13,791],[-30,833],[121,723],[112,755]];
export function centroRabeta09(){
  /* faixa larga em cima da lanterna: borda de trás quase reta, que dobra para baixo até a lente */
  const a=[[-317,884,RB09.a[0][2]],...RB09.a.slice(0,4)],c=[[-329,888],[-346,913],[-288,904],[-226,890],[-162,875]],q=(k,f,g)=>a.map((p,i)=>[mix(c[i][0],p[0],i<2?g:f),mix(c[i][1],p[1],f*f),p[2]*k]);
  const m=casco({...linhas({c:c.map(p=>[...p,0]),d:q(.45,.4,.22),i:q(.82,.8,.66),e:a.map(p=>[p[0]+1,p[1]+.3,p[2]-1.4])}),nivel:4,espelha:true,aba:4,fio:.4,vincos:[[['c1','d1','i1','e1'],2.2]],cantos:{e0:3,e1:2,e4:2},fora:p=>[p[0]<-335?-.6:0,p[0]<-320?.2:1,p[2]*.01],uv:p=>[p[0],1100-p[2]]});
  /* as duas orelhas da frente, que ficam embaixo do banco */
  for(const s of [1,-1])m.junta(placa(contorno([[-182,60],[-170,71],[-153,80],[-147,75],[-158,56]],3),-2,1,{passo:9,ch:.5}).move(([x,z,y])=>[x,872-(x+160)*.2+y,z*s]));
  return m;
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
