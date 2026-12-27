// Peças próprias da CG 160 Start de 2022 a 2024: tanque sem abas, tampa lateral, caixa do filtro e as rodas raiadas com freio a tambor.
// Medidas em mm, do cruzamento de três fotos da Honda (X, Y e Z em fotocg.mjs). O lado esquerdo do cubo da frente e as larguras de dentro são estimados.
import {tubo,cil,torno,placa,caixa,grade,contorno,chapa,circulo,parafuso,allen,Malha,mix,lim,curva,soma,sub,uni} from './geo.mjs';
import {casco} from './casco.mjs';
import {linhas,seq,uvLado,cunha,naChapa} from './plasticos-titan160.mjs';
import {aranhaFan,bocal,bolhaFan,fundoFarol,lateralFarolFan,vedaFarol} from './plasticos-fan160.mjs';
import {EIXO_T,EIXO_D} from './resto-cg.mjs';
import {naFoto} from './fotocg.mjs';
const Zd=[0,0,1],TAU=2*Math.PI,J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m},fora=p=>[p[0]*0,0,p[2]];

/* ---------- Tanque de 14,6 litros: vinco alto que desce do banco até o canto da frente, lado fundo no meio e vinco de baixo ---------- */
/* etiqueta branca de aviso atrás do bocal, do lado esquerdo, sem texto de marca */
export function avisoTanque(corpo){
  const deitado=new Malha();deitado.v=corpo.v.map(([x,y,z])=>[x,z,y]);deitado.t=corpo.t;const eti=(a,b,c,d,h)=>grade((s,t)=>{const x=mix(a,b,s),z=mix(c,d,t);return [x,naChapa(deitado,[x,z])+h,z]},4,8);
  return {papel:eti(700,722,-66,-22,.5),linhas:J(...[704,709,714].map((x,i)=>eti(x,x+1.8,-62,i===2?-40:-26,.9)))};
}
export function tanqueStart(){
  const L={
    c:[[448,836,0],[502,879,0],[548,914,0],[592,943,0],[634,957,0],[680,965,0],[730,966,0],[785,960,0],[838,945,0],[876,924,0],[900,902,0],[914,882,0],[925,868,0]],
    p:[[450,830,37],[502,870,43],[545,905,48],[588,929,54],[628,948,62],[672,956,68],[724,956,75],[785,948,75],[838,932,70],[878,910,64],[906,890,60],[930,876,58],[952,868,58]],
    h:[[449,820,67],[497,858,78],[537,891,86],[577,914,91],[615,934,102],[655,939,106],[710,932,110],[772,916,112],[830,894,108],[872,874,102],[903,861,96],[924,857,91],[939,858,86]],
    e:[[447,804,86],[492,842,100],[530,872,110],[567,893,117],[605,913,132],[642,918,136],[698,908,140],[758,890,142],[818,866,138],[870,842,128],[910,822,114],[932,813,100],[944,812,89]],
    s:[[445,790,108],[488,826,122],[525,853,134],[560,870,142],[598,883,150],[632,894,153],[690,879,158],[745,857,161],[806,833,158],[862,812,146],[912,792,126],[944,779,104],[964,774,88]],
    m:[[418,730,122],[452,745,138],[492,752,149],[535,786,152],[595,817,158],[624,822,162],[677,812,168],[742,797,173],[806,780,171],[856,771,157],[905,771,128],[942,773,103],[966,771,86]],
    k:[[412,690,122],[436,684,134],[474,679,152],[518,712,150],[590,748,151],[612,753,152],[664,746,161],[746,734,168],[812,726,164],[848,732,150],[898,754,126],[938,770,102],[966,768,86]],
    l:[[408,676,116],[440,663,133],[480,664,128],[520,684,116],[590,727,120],[634,717,131],[660,711,131],[726,699,127],[797,689,126],[847,685,119],[894,707,108],[932,731,103],[962,758,88]],
    u:[[409,674,86],[440,661,112],[480,662,108],[520,682,98],[590,725,96],[626,734,96],[650,720,96],[726,697,92],[797,687,90],[846,684,84],[892,705,76],[928,730,70],[955,757,60]]};
  /* rebaixo embaixo do vinco: a chapa entra antes de voltar para a borda */
  L.n=L.k.map(([x,y,z],i)=>{const [a,b,c]=L.l[i],r=[2,4,6,7,8,9,10,11,11,9,6,2,0][i];return [mix(x,a,.45),mix(y,b,.45)+r*.35,mix(z,c,.5)-r]});
  for(let i=5;i<11;i++)L.m[i][2]-=[3,5,5,4,3,1][i-5];
  const {u,l,...R}=L;R.l=l;const g=linhas(R),corpo=casco({...g,vincos:[[seq('k',0,10),2.8],[seq('s',4,8),1.4],[['s4','m4'],1],[seq('s',8,12),1.8],[seq('p',5,9),1.2]],cantos:{l9:1.2},nivel:3,espelha:true,aba:5,fio:0,fora:p=>[p[0]-690,p[1]-800,p[2]]});
  /* lábio da costura: uma tira só, que corre embaixo, dobra no canto e sobe pela boca da frente */
  const nomes=Object.keys(g.pontos),beira=[...seq('l',0,12),...['k','m','s','e','h','p','c'].map(k=>k+'12')].map(k=>corpo.base[nomes.indexOf(k)]),n=beira.length-1;
  const cv=[0,1,2].map(c=>curva([...beira.map((p,i)=>[i/n,p[c]]),[1+1/n,beira[n-1][c]*(c===2?-1:1)]])),em=t=>cv.map(f=>f(t));
  const PF=[[-4,-1.5],[-1,.4],[1.5,3.4],[6,3.4],[6.5,2],[6.5,-1.5],[5,-3],[-3,-3]];
  const tira=grade((s,t)=>{const p=em(t),a=em(Math.max(0,t-.004)),b=em(Math.min(1,t+.004)),d=uni([b[0]-a[0],b[1]-a[1],0]),nr=[d[1],-d[0]],k=s*(PF.length-1),i=Math.min(PF.length-2,Math.floor(k+1e-9)),f=k-i,v=lim(t/.05)*mix(.12,1,lim((p[0]-596)/36)),A=mix(PF[i][0],PF[i+1][0],f)*mix(.2,1,v),l=mix(PF[i][1],PF[i+1][1],f)*lim(p[2]/40)*v;return [p[0]+nr[0]*A,p[1]+nr[1]*A,Math.max(0,p[2]+l)]},14,150);tira.t=tira.t.map(([a,b,c])=>[a,c,b]);
  corpo.junta(tira);corpo.junta(tira.espelhada());
  return {corpo,aviso:avisoTanque(corpo),tampa:bocal([790,957,0],uni([.16,1,0]))};
}

/* ---------- Tampa lateral: face que sobe em ponta sob o tanque, linha em diagonal, painel de trás com dois rasgos ---------- */
export function tampaStart(){
  const T={t0:[236,691,130],t1:[310,683,138],t2:[386,668,144],t3:[446,660,145],t4:[485,671,145],t5:[530,693,144],t6:[590,724,145],i1:[322,664,145],i2:[385,647,154],i3:[440,631,161],i4:[488,616,168],
    G0:[483,414,167],G1:[491,469,174],G2:[496,496,176],G3:[505,537,176],G4:[514,572,176],G5:[525,598,173],G6:[547,618,168],G7:[584,652,160],G8:[649,716,143],R6:[590,731,145],R7:[640,733,147],O8:[664,721,143],tm:[634,722,144],
    k0:[249,648,140],n0:[296,612,149],k1:[342,580,156],k2:[406,540,167],k3:[462,500,173],K0:[249,646,135],N0:[295,609,144],K1:[341,576,151],J2:[358,540,156],J3:[374,501,159],J4:[398,443,162],q:[478,545,174],j2:[360,541,161],j3:[376,502,164],j4:[400,444,167],r2:[415,505,169],r3:[428,470,171],r4:[458,462,173],e2:[440,430,168],f1:[462,421,168],
    m0:[251,611,135],m1:[267,583,138],mm:[290,555,142],m2:[314,528,145],m3:[345,490,152],m4:[392,445,161]};
  const F=[['t0','t1','i1'],['t1','t2','i2','i1'],['t2','t3','i3','i2'],['t3','t4','i4','i3'],['t4','G6','G5','i4'],['t4','t5','G7','G6'],['t5','t6','tm','G7'],['tm','G8','G7'],['t5','R6','t6'],['t6','R6','R7','tm'],['tm','R7','O8','G8'],
    ['t0','i1','n0','k0'],['i1','i2','k1','n0'],['i2','i3','k2','k1'],['i3','i4','q','k2'],['i4','G5','G4','q'],['q','G4','G3','k3'],['k2','q','k3'],['k3','G3','G2'],['k1','k2','r2','j2'],['k2','k3','r2'],['r2','k3','r4','r3'],['k3','G2','G1','r4'],['j2','r2','r3','j3'],['j3','r3','e2','j4'],['r3','r4','f1','e2'],['r4','G1','G0','f1'],
    ['k0','n0','N0','K0'],['n0','k1','K1','N0'],['k1','j2','J2','K1'],['j2','j3','J3','J2'],['j3','j4','J4','J3'],['K0','N0','m1','m0'],['N0','K1','mm','m1'],['K1','J2','m2','mm'],['J2','J3','m3','m2'],['J3','J4','m4','m3']];
  const face=casco({pontos:T,faces:F,vincos:[[['t0','i1','i2','i3','i4','G5'],1.1],[seq('G',0,8).concat('tm','t6','t5'),3],[['k0','n0','k1','j2','j3','j4'],2.4],[['K0','N0','K1','J2','J3','J4'],2.4]],cantos:{t0:9,G8:2,O8:9,R7:1.6,tm:2,j4:9,J4:9,k1:1,G0:9,k0:3,m0:3,m4:4},nivel:4,aba:5,fora,uv:uvLado});
  const base=new Malha().junta(face);
  /* parede da frente: a beirada estreita acompanha a curva, contorna a ponta e entra até o quadro */
  const G=[...[0,1,2,3,4,5,6,7,8].map(i=>T['G'+i])],O=[[496,415,118],[508,473,118],[513,501,118],[518,539,118],[524,570,118],[536,591,119],[557,608,124],[592,643,126],[652,700,127]];
  const quina=casco({...linhas({a:G,b:G.map((p,i)=>[mix(p[0],O[i][0],.4),mix(p[1],O[i][1],.4),mix(p[2],O[i][2],.22)]),c:O,d:O.map(p=>[p[0]-14,p[1]-9,p[2]-16])}),
    ...(q=>({pontos:{...q.pontos,ta:T.G8,tc:T.O8,td:[641,709,121]},faces:[...q.faces,['a8','ta','tc','b8'],['b8','tc','c8'],['c8','tc','td','d8']]}))(linhas({a:G.map((p,i)=>i===8?[p[0]-.5,p[1]-.5,p[2]]:p),b:G.map((p,i)=>[mix(p[0],O[i][0],.4),mix(p[1],O[i][1],.4),mix(p[2],O[i][2],.22)]),c:O,d:O.map(p=>[p[0]-14,p[1]-9,p[2]-16])})),
    vincos:[[seq('b',0,8),1],[seq('c',0,8).concat('tc'),2.2]],cantos:{a0:9,ta:9,tc:9,d0:9,td:9},nivel:3,aba:3,fora:()=>[1,-.2,.4],uv:uvLado});
  face.junta(quina);
  /* linha da emenda, em sulco preto fino, e os dois rasgos em cunha */
  const pt=l=>{const X=curva(l.map((p,i)=>[i,p[0]])),Y=curva(l.map((p,i)=>[i,p[1]]));return s=>[X(s*(l.length-1)),Y(s*(l.length-1))]};
  const fio=(l,w,afina=0)=>{const f=pt(l);return grade((s,t)=>{const p=f(s),q=f(Math.min(1,s+.01)),o=f(Math.max(0,s-.01)),d=[q[0]-o[0],q[1]-o[1]],h=Math.hypot(...d),k=(t-.5)*w*(afina?1-afina*s:1),r=[p[0]-d[1]/h*k,p[1]+d[0]/h*k];return [...r,naChapa(base,r)+.35]},60,1)};
  const chapinha=l=>{const m=new Malha();l.forEach(p=>m.ponto([p[0],p[1],naChapa(base,p)+.45]));for(let i=1;i<l.length-1;i++)m.t.push([0,i,i+1]);const [a,b,c]=l;if((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])<0)m.t=m.t.map(([x,y,z])=>[x,z,y]);return m};
  const r1=[[278,583],[342,560],[347,548]],r2=[[323,528],[363,514],[366,504]];
  const sulco=J(fio([[249,648],[296,612],[342,580],[406,540],[462,501]],2.2,.75),chapinha(r1),chapinha(r2));
  /* os dois frisos em cunha, salientes, no painel de trás */
  const lado=([a,b,c],h,d=0)=>[a,b,naChapa(base,[a,b])+h+d];
  for(const [p,q,r] of [r1,r2]){face.junta(tubo([lado(p,.2),lado([mix(p[0],q[0],.5),mix(p[1],q[1],.5)],1.6),lado(q,2.6)],s=>mix(.9,2.2,s),{lados:8,passo:4}));face.junta(tubo([lado(p,.2),lado([mix(p[0],r[0],.5),mix(p[1],r[1],.5)],1.4),lado(r,2.2)],s=>mix(.9,2.4,s),{lados:8,passo:4}))}
  /* aba preta de trás, separada da face por uma dobra funda */
  const M=['m0','m1','mm','m2','m3','m4'].map(k=>T[k]);
  const tras=casco({...linhas({a:M.map(p=>[p[0],p[1],p[2]-1]),b:M.map(p=>[p[0]-3,p[1]-3,p[2]-7]),c:[[240,622,126],[246,574,128],[266,540,131],[298,504,136],[334,474,142],[388,443,153]],d:[[229,618,115],[217,583,114],[229,555,118],[262,515,124],[322,468,134],[384,441,148]],e:[[232,618,95],[222,583,94],[234,552,98],[268,511,104],[326,464,114],[386,438,128]]}),vincos:[[seq('b',0,5),2],[seq('d',0,5),1.6]],cantos:{a0:9,a5:9,d0:3,d5:3,e0:9,e5:9},nivel:3,aba:4,fora,uv:uvLado});
  return {face,sulco,tras};
}

/* Caixa preta na frente da tampa: facetas retas, com um chanfro em volta da face */
export function caixaStart(){
  const A=[[[612,646,141],[646,614,141],[644,577,138],[601,554,135],[540,556,140],[552,607,143]],[[617,653,132],[658,615,132],[657,572,130],[616,545,128],[536,546,130],[548,611,132]],[[621,658,122],[671,617,121],[669,571,120],[634,540,118],[536,536,120],[546,614,122]],[[602,655,70],[655,617,70],[653,571,70],[617,540,70],[530,534,70],[528,612,70]]];
  const x=new Malha(),chapada=(...p)=>{const n=p.map(q=>x.ponto(q)),[a,b,c]=p,u=sub(b,a),v=sub(c,a),k=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],o=sub(a,[595,595,95]),vira=k[0]*o[0]+k[1]*o[1]+k[2]*o[2]<0;for(let i=1;i<n.length-1;i++)x.t.push(vira?[n[0],n[i+1],n[i]]:[n[0],n[i],n[i+1]])};
  chapada(...A[0]);for(let k=0;k<3;k++)for(let i=0;i<6;i++){const j=(i+1)%6;chapada(A[k][i],A[k][j],A[k+1][j],A[k+1][i])}
  const X=(u,v)=>naFoto('X',u,v,141).slice(0,2),b=new Malha().junta(x);x.junta(cunha(b,[[...X(1424,1322),3.2],[...X(1424,1333),3.2],[...X(1512,1340),0]],3));
  return {corpo:x,letras:letrasPGM(b)};
}

/* PGM-FI gravado na caixa: traços de letra inclinada, assentados na chapa */
function letrasPGM(chapa){
  const L={P:[[0,0,0,1],[0,1,.8,1],[.8,1,.8,.45],[.8,.45,0,.45]],G:[[.85,1,0,1],[0,1,0,0],[0,0,.85,0],[.85,0,.85,.5],[.85,.5,.45,.5]],M:[[0,0,0,1],[0,1,.5,.3],[.5,.3,1,1],[1,1,1,0]],'-':[[.1,.5,.3,.5]],F:[[0,0,0,1],[0,1,.85,1],[0,.52,.7,.52]],I:[[0,0,0,1]]},m=new Malha();let u=0;
  const p=(a,b)=>{const q=naFoto('X',1448+a*10.6+b*3.4,1317+a*2.5-b*9.4,141);return [q[0],q[1],naChapa(chapa,q)+.35]};
  for(const c of 'PGM-FI'){for(const [a,b,d,e] of L[c]){const l=Math.hypot((d-a)*5.6,(e-b)*4.6),k=.62,nx=-(e-b)*4.6/l*k/5.6,ny=(d-a)*5.6/l*k/4.6,ex=(d-a)/l*.5,ey=(e-b)/l*.5;m.junta(grade((s,t)=>p(u+mix(a-ex,d+ex,s)+nx*(2*t-1),mix(b-ey,e+ey,s)+ny*(2*t-1)),6,2))}u+={M:1.5,I:.5,'-':.62}[c]||1.32}
  return m;
}

/* ---------- Quadro: sem aba no tanque, a caixa de chapa que desce até o tubo da frente fica à vista, com as duas etiquetas ---------- */
export function quadroStart(add){
  const q=[tubo([[950,840,0],[870,810,0],[700,760,0],[560,700,0],[470,640,0]],20,{lados:20}),tubo([[985,752,0],[971,722,0],[925,612,0],[891,535,0],[852,447,0],[838,410,0],[818,380,0]],17,{lados:24}),cil([942,890,0],[992,764,0],27,32),torno([992,764,0],uni([50,-126,0]),[[27,0],[31,1],[31,9],[27,10]],32)];
  for(const s of [1,-1])q.push(tubo([[470,650,30*s],[466,560,70*s],[462,460,84*s],[470,330,84*s],[500,262,70*s]],15,{lados:18}),tubo([[470,650,40*s],[330,672,92*s],[190,690,100*s],[60,716,94*s],[-60,770,80*s]],12,{lados:16}),tubo([[462,470,84*s],[330,580,92*s],[205,676,98*s]],9,{lados:14}));
  const Y=[885,845,800,745,695,650,605,560,515,470,425],t=y=>Math.min(852+(y-447)*.43,955+(890-y)*.4),tr=[850,800,762,790,835,868,880,873,856,838,818],db=[900,872,850,878,895,904,897,884,870,852,834],zd=[34,42,45,47,47,45,40,35,30,26,24],P=f=>Y.map((y,i)=>f(y,i));
  const chapa=casco({...linhas({c:P((y,i)=>[tr[i]+7,y,0]),r:P((y,i)=>[tr[i]+2,y,zd[i]*.6]),e:P((y,i)=>[tr[i],y,zd[i]*.78]),d:P((y,i)=>[db[i],y,zd[i]]),f:P((y,i)=>[t(y)+9,y,zd[i]-1]),g:P((y,i)=>[t(y)+15,y,zd[i]*.5]),h:P(y=>[t(y)+17,y,0])}),vincos:[[seq('e',0,10),2.4],[seq('d',0,10),1.6],[seq('f',0,10),2]],nivel:3,espelha:true,aba:0,fio:0,fora:p=>[p[0]-895,0,p[2]]});
  q.push(chapa);add('quadro','preto_brilho',J(q),40);
  /* etiquetas do lado direito: a de dados, preta com borda branca, e a de barras, sem marca nem número */
  const et=(c,z)=>c.map(([u,v],i)=>naFoto('X',u,v,z[i]).slice(0,2)),folha=(c,[a,b],[d,e],h)=>grade((s,k)=>{const S=mix(a,b,s),K=mix(d,e,k),p=[0,1].map(i=>mix(mix(c[0][i],c[1][i],K),mix(c[3][i],c[2][i],K),S));return [...p,naChapa(chapa,p)+h]},10,3);
  const e1=et([[2064,1157],[2093,1171],[2050,1281],[2021,1268]],[47,47,41,41]),e2=et([[2018,1272],[2050,1289],[2022,1380],[1987,1364]],[41,40,34,34]);
  add('etiqueta_clara','placa',J(folha(e1,[0,1],[0,1],.5),folha(e2,[0,1],[0,1],.5)),30);
  const m=new Malha().junta(folha(e1,[.03,.97],[.1,.9],.8));let k=.08;for(const w of [3,1,2,1,1,3,2,1,3,1,1,2,3,1,2,1,2,1])if(k<.9){m.junta(folha(e2,[k,k+w*.009],[.14,.56],.8));k+=w*.009+.022}
  for(const x of [.68,.82])m.junta(folha(e2,[.12,.8],[x,x+.05],.8));add('etiqueta_escura','preto',m,30);
  const l=new Malha();for(let i=0;i<6;i++)l.junta(folha(e1,[i%2?.14:.08,i%3?.9:.82],[.2+i*.115,.235+i*.115],1.1));add('etiqueta_linhas','placa',l,30);
  /* cordão de solda e cabos do guidão; o da embreagem dá a volta na frente do quadro */
  const so=[700,680,660,640,620].map(y=>[t(y)-1,y]);add('solda','preto',J(...[1,-1].map(s=>tubo(so.map(([x,y],i)=>[x,y,s*(naChapa(chapa,[x,y])+(i%2?.6:0))]),2.6,{lados:8}))),50);
  const Q=(u,v,z)=>naFoto('X',u,v,z);
  add('cabos','borracha',J(tubo([[884,1088,228],[930,1108,190],[972,1078,135],[985,1028,96],[978,975,74],[955,880,46],[930,820,30]],4,{lados:8}),tubo([[882,1082,220],[926,1098,182],[962,1066,128],[974,1018,90],[966,960,66],[945,870,40],[922,810,22]],4,{lados:8}),
    tubo([[900,1072,-222],[940,1086,-172],[980,1050,-118],[1010,990,-70],[1030,900,-40],[1026,800,-22],[1010,720,-6],Q(2160,1230,12),Q(2146,1330,26),Q(2122,1420,42),Q(2080,1495,54),Q(2025,1540,60),Q(1960,1554,60),Q(1890,1556,58),[830,466,54],[770,466,56],[700,467,57.5]],4,{lados:8}),
    tubo([[880,1040,214],[912,1032,165],[932,995,108],[945,940,60],[940,880,36]],5,{lados:8}),tubo([[880,1040,-214],[912,1032,-165],[932,995,-108],[945,940,-60],[940,880,-36]],5,{lados:8})),70);
  /* chicote e cabos que saem de baixo do tanque para a coluna */
  add('chicote','borracha',J(...[[[1850,1172],[1950,1156],[2030,1128],[2110,1072],[2200,1012]],[[1840,1180],[1940,1168],[2020,1142],[2105,1088],[2190,1030]]].map((c,i)=>tubo(c.map(([u,v])=>naFoto('X',u,v,54)),i?5:7,{lados:10,passo:6})),torno(naFoto('X',2110,1080,54),uni([.75,.55,0]),[[7,-7],[10,-7],[10,7],[7,7]],16)),60);
}

/* ---------- Frente toda preta, em plástico acetinado: as laterais do farol, a parte de baixo delas e a grade de três aletas entre a lateral e a lente ---------- */
export function frenteStart({poe,par,add,bolha=bolhaFan()}){
  const v=vedaFarol(),gr=new Malha(),A=[[1140,900,102],[1156,862,101],[1167,830,90],[1178,800,74]],B=[[1136,911,97],[1160,876,90],[1182,840,79],[1190,804,71]];
  for(const [i,k] of [[0,.55],[1,.2],[1,.85],[2,.5]])for(const s of [1,-1]){const a=[0,1,2].map(c=>mix(A[i][c],A[i+1][c],k)),b=[0,1,2].map(c=>mix(B[i][c],B[i+1][c],k));gr.junta(tubo([[a[0]-1,a[1]-3,(a[2]+1)*s],[mix(a[0],b[0],.5)+2,mix(a[1],b[1],.5),(mix(a[2],b[2],.5)+3.5)*s],[b[0]+1,b[1]+3,(b[2]+1)*s]],2.4,{lados:8,passo:3}))}
  poe('bolha','fosco',J(bolha,v,gr),17);poe('aranha','fosco',aranhaFan(),36);par('lateral_farol','plastico',lateralFarolFan(),27);add('farol_baixo','plastico',fundoFarol(9),30);
}

/* ---------- Roda raiada: aro cromado, 36 raios cruzados e cubo largo de alumínio ---------- */
export function rodaRaiada(add,nome,c,l,{rf,zf,valvula=-1.52}){
  const R=240,pf=[[R+3,-l+2],[R+4,-l],[R+3,-l-1.6],[R,-l-1.4],[R-4,-l+1],[R-8,-l+2.5],[R-11,-l+6],[R-12,-l+12],[R-16,-l+17],[R-18,-6],[R-18,6],[R-16,l-17],[R-12,l-12],[R-11,l-6],[R-8,l-2.5],[R-4,l-1],[R,l+1.4],[R+3,l+1.6],[R+4,l],[R+3,l-2],[R-3,l-5],[R-7,l-12],[R-11,l-19],[R-13,0],[R-11,-l+19],[R-7,-l+12],[R-3,-l+5],[R+3,-l+2]];
  add('aro_'+nome,'polido',torno(c,Zd,pf,144),40);
  const raios=[new Malha(),new Malha()],nip=new Malha();
  for(let i=0;i<36;i++){const g=(i+.5)/36*TAU,la=i%2,cr=i%4<2?1:-1,ga=g+cr*.62,h=[c[0]+rf*Math.cos(ga),c[1]+rf*Math.sin(ga),zf[la]+(la?1:-1)*(cr>0?3.4:-3.4)],r=[c[0]+(R-17)*Math.cos(g),c[1]+(R-17)*Math.sin(g),(la?1:-1)*3],d=uni(sub(r,h)),m=raios[cr>0?0:1];
    m.junta(cil(h,r,1.75,8)).junta(torno(h,[0,0,(la?1:-1)*cr],[[0,3],[3.2,1.8],[3.8,-.4]],8));nip.junta(cil(soma(r,d,-14),soma(r,d,0),2.9,8)).junta(torno(soma(r,d,-3),d,[[2.9,0],[5,2],[5,5]],10))}
  add('raios_fora_'+nome,'inox',raios[0],70);add('raios_dentro_'+nome,'inox',raios[1],70);add('niples_'+nome,'zinco',nip,40);
  const a=[Math.cos(valvula),Math.sin(valvula)],v=(r0,r1,q,w)=>cil([c[0]+a[0]*r0,c[1]+a[1]*r0,0],[c[0]+a[0]*r1,c[1]+a[1]*r1,0],q,12,w);add('valvula_'+nome,'borracha',J(v(R-18,R-46,4.2,3.4),v(R-44,R-55,4.6)));
}
export function freiosTambor(add){
  const furos=(c,r,z,s)=>J(...Array.from({length:18},(_,i)=>{const g=(i+.5)/18*TAU;return torno([c[0]+r*Math.cos(g),c[1]+r*Math.sin(g),z],[0,0,s],[[3.6,.35],[0,.36]],12)}));
  /* frente: a face do lado direito é um disco liso; o prato das lonas fica do lado esquerdo */
  const D=EIXO_D,rF=85;rodaRaiada(add,'diant',D,24,{rf:rF,zf:[-30,37]});
  add('cubo_diant','aluminio_cubo',J(torno(D,Zd,[[17,62],[22,62],[25,58],[27,48],[36,45],[60,43],[78,41.5],[92,40],[95.5,38],[96.5,35],[95,32],[90,30],[86,24],[84,8],[84,-12],[87,-21],[95,-25],[96.5,-28],[96,-33],[92,-35],[80,-35]],96)),34);
  add('furos_cubo_diant','furo',furos(D,rF,40.6,1));
  add('espelho_diant','aluminio_cubo',J(torno(D,[0,0,-1],[[14,70],[24,70],[27,62],[36,57],[56,53],[74,47],[82,40],[83,34]],72),torno([D[0]+36,D[1]-44,-50],[0,0,-1],[[14,0],[14,18],[10,20],[0,20]],24)),34);
  { const a=[D[0]+36,D[1]-44],b=[D[0]+92,D[1]-58];add('braco_freio_diant','zinco',J(placa(contorno([[a[0]-9,a[1]-8],[a[0]-9,a[1]+8],[a[0]+6,a[1]+10],[b[0]+6,b[1]+6],[b[0]+8,b[1]-4],[b[0],b[1]-8],[a[0]+4,a[1]-10]],3),-78,-73,{ch:1}),parafuso([a[0],a[1],-78],[0,0,-1],7,6),cil([b[0],b[1],-84],[b[0],b[1],-66],6,14),
      tubo([[b[0]+2,b[1],-74],[b[0]-30,b[1]-12,-75],[1330,218,-76]],2.6,{lados:8}),cil([1372,234,-75],[1346,223,-76],6,12)));
    const cab=[[985,1010,-82],[1000,960,-88],[1040,850,-92],[1068,700,-90],[1078,560,-84],[1086,440,-78],[1097,360,-74],[1124,298,-74],[1168,252,-75],[1230,226,-76],[1330,218,-76]];add('cabo_freio','borracha',tubo(cab,5,{lados:12,passo:8}),60);
    add('guia_cabo','preto',J(cil([1296,206,-76],[1344,226,-76],7.5,14),placa([[1318,210,1],[1332,214],[1330,256],[1316,252,1]],-72,-66,{ch:1})),34) }
  /* traseira: tambor com dois flanges e o prato das lonas do lado direito */
  const T=EIXO_T,rT=86;rodaRaiada(add,'tras',T,27,{rf:rT,zf:[-30,31],valvula:3.5});
  add('cubo_tras','aluminio_cubo',torno(T,Zd,[[20,-54],[52,-52],[60,-46],[74,-41],[88,-37],[95,-34],[96,-30],[94,-26],[86,-23],[83,-12],[82,8],[85,20],[93,25],[96,29],[95.5,33],[91,35.5],[82,36.5]],96),34);
  add('furos_cubo_tras','furo',J(furos(T,rT+3.5,35.8,1),furos(T,rT+3.5,-36.2,-1)));
  { const ne=new Malha();for(let i=0;i<6;i++){const g=(i+.3)/6*TAU;ne.junta(cil([26*Math.cos(g),303+26*Math.sin(g),61],[66*Math.cos(g),303+66*Math.sin(g),49],3.2,8))}
    add('espelho_freio','aluminio_cubo',J(torno(T,Zd,[[16,66],[27,66],[31,60],[46,55],[64,50],[74,45],[80.5,40],[81,34]],72),ne,torno([-68,294,44],Zd,[[13,0],[13,28],[10,30],[0,30]],24)),34);
    const a=[-68,294],b=[-23,198],d=uni([b[0]-a[0],b[1]-a[1],0]),n=[-d[1],d[0]],q=(k,w)=>[a[0]+d[0]*k+n[0]*w,a[1]+d[1]*k+n[1]*w];add('braco_freio','zinco',J(cil([a[0],a[1],72],[a[0],a[1],90],11,24),parafuso([a[0],a[1],90],Zd,6.5,6),chapa(contorno([q(-12,-9),q(-12,9),q(10,11),q(100,7),q(112,5),q(112,-5),q(100,-7),q(10,-11)],3),[30,48,66,84].map(k=>circulo(...q(k,0),3.4,14)),80,84),
      tubo([[b[0]-46,b[1]-14,88],[b[0],b[1],88],[60,222,92],[250,262,96],[430,282,100]],3.2,{lados:10}),cil([b[0],b[1],76],[b[0],b[1],97],7,16),cil([b[0]-28,b[1]-8,88],[b[0]-10,b[1]-3,88],6,6)),34) }
}
