// Peças próprias da CG 160 Start de 2025 e 2026: capas do tanque em cinza-prata, vermelho ou azul, aba triangular preta, tampa lateral com o braço comprido embaixo do tanque.
// Medidas em mm, do cruzamento de três fotos da Honda (D, E e H em fotocg.mjs). A largura da capa do meio e o lado de dentro da aba são estimados.
import {casco as liso} from './casco.mjs';
import {naFoto} from './fotocg.mjs';
import {curva,grade,lim,Malha,mix,placa,soma,tubo,uni} from './geo.mjs';
import {linhas,naChapa,seq,uvLado} from './plasticos-titan160.mjs';
import {uvTanque} from './plasticos-titan160-2025.mjs';
const J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m},fora=p=>[0,0,p[2]>=0?1:-1];
/* O alisamento encolhe a gaiola; aqui ela é aumentada antes, para a chapa pronta passar em cima dos pontos medidos */
function casco(o,voltas=3,forca=.75){
  const alvo=o.pontos,n=Object.keys(alvo);let P=alvo;
  for(let v=0;v<voltas;v++){const b=liso({...o,pontos:P,nivel:2}).base;P=Object.fromEntries(n.map((k,i)=>[k,alvo[k].map((x,c)=>c===2&&o.espelha&&!x?0:P[k][c]+(x-b[i][c])*forca)]))}
  return liso({...o,pontos:P});
}

/* ---------- Capa pintada do lado do tanque ---------- */
const EMENDA=[[438,806,46],[464,843,48],[516,896,50],[565,932,51],[635,960,56],[696,974,65],[765,959,73],[832,939,76],[859,911,74]];
const FRENTE={n:[880,886,118],n2:[912,864,144],g0:[946,845,160],g1:[980,826,172],g:[1005,809,180],f:[1047,766,191]};
export function capaTanqueStart(){
  const P={...Object.fromEntries(EMENDA.map((p,i)=>['t'+i,p])),...FRENTE,
    s0:[430,786,86],s1:[464,824,92],s2:[530,874,108],s3:[592,903,121],k2:[622,918,112],ma:[638,892,118],
    u0:[412,752,112],u1:[440,776,115],u2:[507,814,127],u3:[606,846,136],m1:[667,865,133],
    v0:[396,724,122],v1:[426,745,124],v2:[504,762,134],v3:[604,790,144],m2:[712,811,146],
    a:[375,706,124],b0:[400,711,132],q1:[518,697,144],q2:[632,739,148],q3:[693,754,154],mb:[738,772,150],
    d0:[403,696,126],b:[525,682,139],e2:[634,710,143],e3:[693,728,150],c2:[748,748,157],
    r1:[669,913,131],r2:[745,903,172],r3:[790,893,200],r4:[855,875,207],r5:[904,854,204],r6:[959,828,199],r7:[1009,798,196],
    p1:[652,942,95],p2:[728,944,120],p3:[806,924,146],p4:[856,900,150],
    A:[732,858,186],B:[800,845,205],C:[757,813,197],w:[880,826,208],p5:[940,810,206],
    c:[785,757,203],cd:[850,784,208],d:[915,801,208],e:[979,786,206]};
  const F=[['t0','t1','s1','s0'],['t1','t2','s2','s1'],['t2','t3','s3','s2'],['t3','k2','ma','s3'],['s0','s1','u1','u0'],['s1','s2','u2','u1'],['s2','s3','u3','u2'],['s3','ma','m1','u3'],
    ['u0','u1','v1','v0'],['u1','u2','v2','v1'],['u2','u3','v3','v2'],['u3','m1','m2','v3'],['v0','v1','b0','a'],['v1','v2','q1','b0'],['v2','v3','q2','q1'],['v3','m2','q3','q2'],['m2','mb','q3'],
    ['a','b0','d0'],['b0','q1','b','d0'],['q1','q2','e2','b'],['q2','q3','e3','e2'],['q3','mb','c2','e3'],
    ['t3','t4','p1','k2'],['t4','t5','p2','p1'],['k2','p1','r1'],['p1','p2','r2','r1'],['t5','t6','p3','p2'],['p2','p3','r3','r2'],['t6','t7','p4','p3'],['p3','p4','r4','r3'],['t7','t8','n','p4'],['p4','n','r5','r4'],['n','n2','r5'],['n2','g0','r6','r5'],['g0','g1','r6'],['g1','g','r7','r6'],['g','f','r7'],
    ['k2','r1','m1','ma'],['r1','r2','A','m1'],['r2','r3','B','A'],['r3','r4','w','B'],['r4','r5','p5','w'],['r5','r6','e','p5'],['r6','r7','f','e'],['m1','A','C','m2'],['A','B','C'],['m2','C','c','mb'],['mb','c','c2'],['C','B','cd','c'],['B','w','d','cd'],['w','p5','e','d']];
  return casco({pontos:P,faces:F,vincos:[[['k2','ma','m1','m2','mb'],3.2],[['mb','c2'],2],[['k2','r1','r2','r3','r4','r5','r6','r7','f'],3.4],[['a','b0','q1','q2','q3','mb'],3]],
    cantos:{t0:9,t8:9,n:9,f:9,a:9,b:3.2,q1:2.4,c2:3,c:9,k2:1.5,d0:3,d:1.2},nivel:4,aba:7,fora:p=>[p[0]-670,p[1]-790,p[2]],uv:uvTanque});
}
/* Capa do meio, preta fosca: do banco até o guidão e descendo pela frente, atrás da bengala */
export function capaCentralStart(){
  const c=[[432,812,0],[460,852,0],[512,904,0],[561,940,0],[631,968,0],[694,983,0],[766,972,0],[834,954,0],[872,934,0]],a=c.map(([x,y],i)=>[x,y-[0,0,.5,.5,.5,.5,1,1.5,1][i],[27,28,30,31,35,42,47,46,34][i]]),b=EMENDA.map(([x,y,z],i)=>[x-(i<4?1.5:0),y-1.8,z-1]);
  const g=linhas({c,a,b}),P={...g.pontos,w1:[889,921,52],w2:[947,856,70],w3:[988,803,82],w4:[966,790,106],w5:[916,850,92]};
  const cc=casco({pontos:P,faces:[...g.faces,['a8','w1','b8'],['b8','w1','w2','w5'],['w5','w2','w3','w4']],vincos:[[seq('a',1,8),.9],[['b8','w1'],1]],cantos:{b0:9,w3:9,w4:9,w1:2},nivel:4,espelha:true,aba:8,fio:0,fora:p=>[p[0]-670,p[1]-780,p[2]*.5]});
  /* os dois rebaixos rasos ao lado do bocal, que afinam para trás */
  return cc;
}

/* ---------- Aba: triângulo preto com a borda em bisel e a boca de ar com duas aletas ---------- */
export function abaStart(){
  const P={A1:[785,759,205],A2:[915,798,210],A3:[981,784,204],A4:[1047,762,192],B1:[806,753,221],B2:[923,782,221],B3:[1000,767,212],C7:[1019,756,205],M2:[968,744,212],M:[893,700,209],Cx:[968,718,202],C6:[924,680,195],C5:[911,656,189],C4:[922,619,171],C3:[880,629,158],C2:[856,648,176],C1:[823,700,197]};
  return casco({pontos:P,faces:[['A1','A2','B2','B1'],['A2','A3','B3','B2'],['A3','A4','C7','B3'],['A1','B1','C1'],['B1','B2','M','C1'],['B2','B3','M2','M'],['B3','C7','M2'],['M2','C7','Cx','M'],['M','Cx','C6'],['C1','M','C5','C2'],['M','C6','C5'],['C2','C5','C4','C3']],
    vincos:[[['B1','B2','B3','C7'],4],[['B1','C1'],2.4]],cantos:{A1:9,A4:9,C7:3,C4:9,C3:3,C2:1,B1:9,B2:1.4,A2:1.4},nivel:4,aba:8,fora,uv:uvLado});
}
const em=(l,q)=>[0,1,2].map(k=>curva(l.map((p,i)=>[i/(l.length-1),p[k]]))(q)),rampa=t=>{t=lim(t);return t*t*(3-2*t)};
export function abaInternaStart(){
  /* boca de ar: canal que acompanha a borda da aba, com duas conchas */
  const o=[[1046,762,190],[1019,756,203],[994,737,204],[968,718,200],[942,697,197],[924,680,193],[911,656,187],[916,634,178],[922,619,170]],k=[[1047,762,190],[1038,741,176],[1017,717,169],[995,696,165],[972,676,164],[950,660,163],[933,648,161],[925,633,162],[922,618,169]];
  const canal=(s,t)=>{const p=em(o,s),r=em(k,s),d=9*Math.sin(Math.PI*lim(t))*rampa(s/.12)*rampa((1-s)/.2);return [0,1,2].map(i=>mix(p[i],r[i],t)-(i===2?d*.7:i?0:d*.6))};
  const m=J(grade(canal,60,16));
  for(const s of [.36,.63]){const c=(a,b)=>{const t=mix(.02,.84,b),q=canal(s+(a-.35)*.05,t),h=(a<.35?rampa(a/.35):1-rampa((a-.35)/.65))*8*(1-b*.6)*Math.sin(Math.PI*mix(.12,1,b));return [q[0]+h*.75,q[1]-h*.1,q[2]+h]};m.junta(grade(c,14,14))}
  /* parede de dentro da boca, até perto do quadro */
  const n=k.map(([x,y,z],i)=>[x-66,y+[6,4,2,0,0,0,0,0,0][i],z-54]);
  m.junta(grade((s,t)=>{const p=em(k,s),r=em(n,s);return [0,1,2].map(i=>mix(p[i],r[i],t))},40,8));
  /* painel entre a capa pintada e a capa do meio, com o rebaixo em gota */
  const F=FRENTE,l=[[859,909,75],F.n,F.n2,F.g0,F.g1,F.g,F.f].map(p=>[p[0]-3,p[1]-1.5,p[2]-3]),j=[[862,908,72],[884,884,82],[906,860,90],[928,836,97],[948,812,102],[960,792,104],[980,772,120]];
  m.junta(grade((s,t)=>{const p=em(l,s),r=em(j,s),d=11*rampa((s-.14)/.1)*rampa((.6-s)/.22)*rampa((t-.16)/.16)*rampa((.86-t)/.16);return [mix(p[0],r[0],t)-d*.75+6*Math.sin(Math.PI*t),mix(p[1],r[1],t)-d*.3+3*Math.sin(Math.PI*t),mix(p[2],r[2],t)-d*.5]},70,30));
  /* fecha o vão entre a aba, a capa e a tampa lateral */
  const z0=[[775,765,168],[830,776,172],[890,786,172],[960,780,172]],z1=[[800,700,150],[826,672,150],[852,650,148],[900,630,146]];
  m.junta(grade((s,t)=>{const p=em(z0,s),r=em(z1,s);return [0,1,2].map(i=>mix(p[i],r[i],t))},16,10));
  return m;
}

/* ---------- Tampa lateral: painel com o adesivo, chanfro em volta e o braço com a entrada de ar ---------- */
export function tampaStart25(){
  const P={L1:[238,697,140],K1:[286,684,154],L2:[382,694,118],K2:[423,650,165],L3:[528,678,136],K3:[533,622,166],I1:[520,601,171],I2:[512,552,166],I3:[421,520,172],N:[420,590,172],L12:[261,634,150],L11:[401,514,170],L10:[421,502,166],L9:[533,542,158],L8:[549,614,157],
    L4:[647,710,146],L5:[783,747,164],Q:[838,706,170],L6:[850,646,162],L7:[698,642,130],T2:[805,668,163],S1:[636,680,152],S2:[720,706,157],S3:[787,687,164],S4:[714,653,152],s1:[645,676,132],s2:[727,698,134]};
  const m=casco({pontos:P,faces:[['L1','L2','K2','K1'],['L2','L3','K3','K2'],['L1','K1','L12'],['K1','K2','N','L12'],['K2','K3','I1','N'],['N','I1','I2','I3'],['L12','N','I3','L11'],['K3','L8','I1'],['I1','L8','L9','I2'],['I2','L9','L10','I3'],['I3','L10','L11'],
    ['L3','L4','S1','K3'],['S1','S4','K3'],['K3','S4','L7','L8'],['L4','L5','S2','S1'],['L5','Q','S3','S2'],['Q','L6','T2','S3'],['S4','S3','T2'],['S4','T2','L6','L7'],['S1','S2','s2','s1'],['s1','s2','S3','S4'],['S1','s1','S4'],['S2','S3','s2']],
    vincos:[[['K1','K2','K3'],3],[['I1','I2','I3','L11'],3.6],[['K3','I1'],3],[['K3','S4','T2','L6'],3.2],[['S1','S2','S3'],9],[['S1','S4'],9],[['s1','s2'],9],[['S1','s1'],9],[['S2','s2'],9]],
    cantos:{L1:9,L3:3.2,L5:9,L6:9,Q:1,L8:3.6,L9:9,L10:3,L11:2,K3:3,I1:2,I2:2.4,I3:2.4,S1:4,S2:4,S3:4,S4:4,s1:2,s2:2},nivel:4,aba:7,fora,uv:uvLado});
  const base=new Malha().junta(m),E=(u,v)=>naFoto('E',930+u/2,580+v/2,152).slice(0,2);
  for(const [a,b] of [[[736,704],[846,754]],[[786,698],[880,744]]]){const p=E(...a),q=E(...b);m.junta(tubo([[...p,146],[mix(p[0],q[0],.5),mix(p[1],q[1],.5),mix(148,naChapa(base,q),.5)],[...q,naChapa(base,q)-1]],s=>mix(6.5,2,s),{lados:4,passo:4}))}
  return m;
}

/* Caixa preta ao lado do cilindro: frente lisa que afina para o motor, chanfro atrás com o rasgo em pé */
export function caixaStart25(){
  const D=(u,v,z)=>naFoto('D',930+u/2,520+v/2,z);
  const f={a:D(572,812,158),b:D(700,806,158),c:D(752,838,150),d:D(748,905,146),e:D(716,952,146),g:D(560,975,154),h:D(520,958,152),i:D(538,858,154),m:D(640,880,164)},o=[...'abcdeghi'],P={...f};
  const B={a:D(560,806,140),b:D(712,800,138),c:D(780,838,128),d:D(778,915,124),e:D(735,968,126),g:D(552,988,136),h:D(492,968,138),i:D(512,842,138)};
  for(const k of o){P[k+'1']=B[k];P[k+'0']=[B[k][0],B[k][1],70]}
  const F=[['a','b','m','i'],['b','c','d','m'],['m','d','e'],['m','e','g'],['i','m','g','h']];o.forEach((k,n)=>{const q=o[(n+1)%8];F.push([k,q,q+'1',k+'1'],[k+'1',q+'1',q+'0',k+'0'])});
  const x=casco({pontos:P,faces:F,vincos:[[[...o,'a'],2.4],[[...o.map(k=>k+'1'),'a1'],3]],cantos:{h:2,i:1.5,h1:3,i1:2,g1:1.5},nivel:4,aba:0,fio:0,fora:p=>[p[0]-590,p[1]-590,p[2]-105]});
  const l=[[532,868],[556,872],[550,930],[524,944]].map(([u,v])=>D(u,v,152)),rasgo=placa(l.map(p=>[p[0],p[1],1]),0,.6,{passo:3,ch:0}).move(p=>[p[0],p[1],naChapa(x,p)+.7+p[2]]);
  return {corpo:x,rasgo};
}
/* Fundo escuro que tapa o vão entre o tanque, o banco e a tampa lateral */
export const fundoTanque=()=>placa([[330,700],[420,770],[520,800],[700,800],[850,770],[850,690],[640,690],[520,660],[330,660]],-112,112,{passo:14,ch:10});

/* ---------- Bolha: face larga no meio com o rebaixo em V, degrau dos lados que afina até a ponta de baixo ---------- */
export function bolhaStart25(){
  const P={c0:[1070,1081,0],c1:[1123,1043,0],c2:[1169,993,0],c3:[1186,959,0],c4:[1187,941,0],T:[1068,1075,64],a1:[1119,1039,58],a2:[1163,992,46],N:[1180,957,34],
    s1:[1036,1050,82],s2:[1029,1028,97],W:[1005,1018,111],u1:[1089,1019,82],u2:[1128,1013,58],l1:[1077,1000,82],l2:[1118,991,54],b1:[1077,987,114],b2:[1123,961,108],b3:[1156,950,62]};
  const m=casco({pontos:P,faces:[['c0','T','a1','c1'],['c1','a1','a2','c2'],['c2','a2','N','c3'],['c3','N','b3','c4'],['T','s1','u1','a1'],['a1','u1','u2','a2'],['a2','u2','N'],['s1','s2','l1','u1'],['u1','l1','l2','u2'],['u2','l2','N'],['s2','W','b1','l1'],['l1','b1','b2','l2'],['l2','b2','b3','N']],
    vincos:[[['T','a1','a2','N'],2.2],[['s1','u1','u2','N'],4],[['s2','l1','l2','N'],4]],cantos:{T:3,s1:3,s2:2,W:9,b2:2,N:2},nivel:5,espelha:true,aba:6,fora:()=>[1,1,0]}),n=uni([.66,.75,0]);
  m.move(p=>{const z=Math.abs(p[2]),y=p[1],l=mix(37,51,lim((y-990)/49)),t=(1041+4*(1-(z/51)**2)-y)/3.5,f=rampa(t)*rampa((l-z)/4)*rampa((y-978)/45);return soma(p,n,-5*f)});
  /* aba de dentro, que encosta na lateral do farol */
  const e=[P.W,P.b1,P.b2],i=[[1002,1004,119],[1062,970,114],[1114,946,104]];for(const s of [1,-1])m.junta(grade((a,t)=>{const p=em(e,a),r=em(i,a);return [mix(p[0]-1,r[0],t),mix(p[1]+1,r[1],t),(mix(p[2]-1,r[2],t))*s]},24,6));
  return m;
}
