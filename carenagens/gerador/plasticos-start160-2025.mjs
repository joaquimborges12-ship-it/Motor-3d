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
    A:[742,856,180],B:[800,845,205],C:[762,812,190],w:[880,826,208],p5:[940,810,206],
    c:[785,757,203],cd:[850,784,208],d:[915,801,208],e:[979,786,206]};
  const F=[['t0','t1','s1','s0'],['t1','t2','s2','s1'],['t2','t3','s3','s2'],['t3','k2','ma','s3'],['s0','s1','u1','u0'],['s1','s2','u2','u1'],['s2','s3','u3','u2'],['s3','ma','m1','u3'],
    ['u0','u1','v1','v0'],['u1','u2','v2','v1'],['u2','u3','v3','v2'],['u3','m1','m2','v3'],['v0','v1','b0','a'],['v1','v2','q1','b0'],['v2','v3','q2','q1'],['v3','m2','q3','q2'],['m2','mb','q3'],
    ['a','b0','d0'],['b0','q1','b','d0'],['q1','q2','e2','b'],['q2','q3','e3','e2'],['q3','mb','c2','e3'],
    ['t3','t4','p1','k2'],['t4','t5','p2','p1'],['k2','p1','r1'],['p1','p2','r2','r1'],['t5','t6','p3','p2'],['p2','p3','r3','r2'],['t6','t7','p4','p3'],['p3','p4','r4','r3'],['t7','t8','n','p4'],['p4','n','n2'],['p4','n2','r5','r4'],['n2','g0','r6','r5'],['g0','g1','r6'],['g1','g','r7','r6'],['g','f','r7'],
    ['k2','r1','m1','ma'],['r1','r2','A','m1'],['r2','r3','B','A'],['r3','r4','w','B'],['r4','r5','p5','w'],['r5','r6','e','p5'],['r6','r7','f','e'],['m1','A','C','m2'],['A','B','C'],['m2','C','c','mb'],['mb','c','c2'],['C','B','cd','c'],['B','w','d','cd'],['w','p5','e','d']];
  return casco({pontos:P,faces:F,vincos:[[['ma','m1','m2'],1.5],[['m2','mb'],2.4],[['p3','p4','n2','g0'],1.8],[['mb','c2'],2],[['r1','r2'],2.5],[['r2','r3','r4','r5','r6','r7','f'],5],[['a','b0','q1','q2','q3','mb'],5]],
    cantos:{t0:9,t8:9,n:9,f:9,a:9,b:3.2,q1:2.4,c2:3,c:9,d0:3,d:1.2},nivel:4,aba:7,fora:p=>[p[0]-670,p[1]-790,p[2]],uv:uvTanque});
}
const BOCAL_X=naFoto('U',1770,597,0)[0]+8;
/* Capa do meio, preta fosca: do banco até o guidão e descendo pela frente, atrás da bengala */
export function capaCentralStart(){
  const c=[[432,812,0],[460,852,0],[512,904,0],[561,940,0],[631,968,0],[694,983,0],[766,972,0],[834,954,0],[872,934,0]],a=c.map(([x,y],i)=>[x,y-[0,0,.5,.5,.5,.5,1,1.5,1][i],[27,28,30,31,35,42,47,46,34][i]]),b=EMENDA.map(([x,y,z],i)=>[x-(i<4?1.5:0),y-1.8,z-1]);
  const g=linhas({c,a,b}),P={...g.pontos,w1:[889,921,52],w2:[947,856,70],w3:[988,803,82],w4:[966,790,106],w5:[916,850,92]};
  const cc=casco({pontos:P,faces:[...g.faces,['a8','w1','b8'],['b8','w1','w2','w5'],['w5','w2','w3','w4']],vincos:[[seq('a',1,8),.9],[['b8','w1'],1]],cantos:{b0:9,w3:9,w4:9,w1:2},nivel:5,espelha:true,aba:8,fio:0,fora:p=>[p[0]-670,p[1]-780,p[2]*.5]});
  /* os dois vincos que saem dos lados do bocal e afinam para trás: o plástico cai de uma vez para fora e volta aos poucos */
  const X=BOCAL_X,a0=[X-26,46],b0=[X-112,21],l=Math.hypot(b0[0]-a0[0],b0[1]-a0[1]),e=[(b0[0]-a0[0])/l,(b0[1]-a0[1])/l];
  return cc.move(([x,y,z])=>{const q=[x-a0[0],Math.abs(z)-a0[1]],s=(q[0]*e[0]+q[1]*e[1])/l,d=-q[0]*e[1]+q[1]*e[0],k=d<0?-d:d;
    const lado=(q[0]*e[1]-q[1]*e[0])<0?1:0;return [x,y-(lado?4.6*rampa(k/6)*(1-rampa((k-6)/18)):0)*rampa(s/.18)*(1-rampa((s-.45)/.55)),z]});
}

/* ---------- Aba: triângulo preto com a borda em bisel de largura constante e a boca de ar com duas aletas ---------- */
const PE=(u,v,z)=>naFoto('E',u,v,z);
const NE=(x,y,z)=>naFoto('E',1330+.42*x,640+.42*(y-652),z);
const BOCA=[[575,1187,204],[490,1248,201],[410,1322,196],[358,1385,190],[348,1455,182],[360,1525,172],[382,1562,167]].map(p=>NE(...p));
const MIOLO=[[530,1168,212],[440,1240,210],[362,1316,207],[321,1385,202],[312,1455,194],[325,1525,182],[350,1567,172]].map(p=>NE(...p));
export function abaStart(){
  const P={A1:[785,759,205],A2:[915,798,210],A3:[981,784,204],A4:[1047,762,192],B1:[806,753,221],B2:[923,782,221],B3:[1000,767,212],C7:[1024,757,203],C1:PE(1401,928,198),C2:PE(1437,1000,178),
    ...Object.fromEntries(MIOLO.map((p,i)=>['m'+i,p])),...Object.fromEntries(BOCA.map((p,i)=>['e'+i,p]))};
  return casco({pontos:P,faces:[['A1','A2','B2','B1'],['A2','A3','B3','B2'],['A3','A4','C7','B3'],['A1','B1','C1'],['B1','B2','m2','C1'],['B2','B3','m0','m1'],['B2','m1','m2'],['C1','m2','m3','C2'],['C2','m3','m4'],['C2','m4','m5','m6'],['B3','C7','e0','m0'],...[0,1,2,3,4,5].map(i=>['m'+i,'e'+i,'e'+(i+1),'m'+(i+1)])],
    vincos:[[['B1','B2','B3','C7'],5],[['B1','C1'],2.4],[['B3',...seq('m',0,6)],5]],cantos:{A1:9,A4:9,C7:9,e6:9,m6:9,C2:2,B1:9,B2:1.6,A2:1.6,B3:5},nivel:4,aba:8,fora,uv:uvLado});
}
const em=(l,q)=>[0,1,2].map(k=>curva(l.map((p,i)=>[i/(l.length-1),p[k]]))(q)),rampa=t=>{t=lim(t);return t*t*(3-2*t)};
export function abaInternaStart(){
  /* boca de ar: canal que acompanha a borda da aba, com duas conchas; do lado de fora a beirada é grossa */
  const o=[[1046,762,190],[1024,757,200],...BOCA.map((p,i)=>[0,1,2].map(c=>mix(p[c],MIOLO[i][c],.45)-(c===2?9:0)))],k=[[668,1160,190],[672,1195,183],[600,1270,172],[500,1365,165],[432,1424,163],[410,1455,162],[402,1505,163],[399,1562,166]].map(p=>NE(...p));
  const canal=(s,t)=>{const p=em(o,s),r=em(k,s),d=13*rampa(t/.1)*(1-lim((t-.1)/.8))*rampa(s/.12)*rampa((1-s)/.2);return [0,1,2].map(i=>mix(p[i],r[i],t)-(i===2?d*.8:i?0:d*.6))};
  const m=J(grade(canal,60,30)),l1=k.map(([x,y,z])=>[x+3,y-4,z-7]);
  m.junta(grade((s,t)=>{const p=em(k,s),r=em(l1,s);return [0,1,2].map(i=>mix(p[i],r[i],t))},40,3));
  for(const s of [.44,.7]){const c=(a,b)=>{const t=mix(.02,.84,b),q=canal(s+(a-.35)*.05,t),h=(a<.35?rampa(a/.35):1-rampa((a-.35)/.65))*11*(1-b*.6)*Math.sin(Math.PI*mix(.12,1,b));return [q[0]+h*.75,q[1]-h*.1,q[2]+h]};m.junta(grade(c,14,14))}
  /* parede de dentro da boca, até perto do quadro */
  const n=k.map(([x,y,z],i)=>[x-66,y+[6,4,2,0,0,0,0,0][i],z-54]);
  m.junta(grade((s,t)=>{const p=em(l1,s),r=em(n,s);return [0,1,2].map(i=>mix(p[i],r[i],t))},40,8));
  /* painel entre a capa pintada e a capa do meio, com o rebaixo em gota */
  const F=FRENTE,l=[[859,909,75],F.n,F.n2,F.g0,F.g1,F.g,F.f].map(p=>[p[0]-3,p[1]-1.5,p[2]-3]),j=[[862,908,72],[884,884,82],[906,860,90],[928,836,97],[948,812,102],[960,792,104],[980,772,120]];
  m.junta(grade((s,t)=>{const p=em(l,s),r=em(j,s),d=11*rampa((s-.14)/.1)*rampa((.6-s)/.22)*rampa((t-.16)/.16)*rampa((.86-t)/.16);return [mix(p[0],r[0],t)-d*.75+6*Math.sin(Math.PI*t),mix(p[1],r[1],t)-d*.3+3*Math.sin(Math.PI*t),mix(p[2],r[2],t)-d*.5]},70,30));
  /* fecha o vão entre a aba, a capa e a tampa lateral */
  const z0=[[775,765,168],[830,776,172],[890,786,172],[960,780,172]],z1=[[800,700,150],[826,672,150],[852,650,148],[900,630,146]];
  m.junta(grade((s,t)=>{const p=em(z0,s),r=em(z1,s);return [0,1,2].map(i=>mix(p[i],r[i],t))},16,10));
  return m;
}

/* Os rasgos da entrada de ar da tampa: três recortes pretos deitados no fundo do rebaixo, marcados na foto E */
export function rasgosTampa25(){
  const base=new Malha().junta(tampaStart25()),m=new Malha();
  const deita=([u,v])=>{let z=145;for(let i=0;i<5;i++){const c=naChapa(base,PE(u,v,z));if(Number.isFinite(c)&&c)z=c+.5}return PE(u,v,z)};
  for(const q of [[[1302,938],[1305,946],[1354,960],[1354,960]],[[1318,933],[1330,937],[1366,955],[1366,955]],[[1279,947],[1302,938],[1305,946],[1294,950.5]]])
    m.junta(grade((s,t)=>deita([0,1].map(c=>mix(mix(q[0][c],q[3][c],s),mix(q[1][c],q[2][c],s),t))),14,4));
  return m;
}

/* ---------- Tampa lateral: painel com o adesivo, chanfro em volta e o braço com a entrada de ar ---------- */
const NDt=(x,y,z)=>naFoto('D',960+.46*x,790+.46*y,z);
export function tampaStart25(){
  const P={L1:[238,697,140],K1:[286,684,154],L2:[382,694,118],K2:[423,650,165],L3:[528,678,136],K3:[533,622,166],I1:[520,601,171],I2:NDt(440,414,167),I3:NDt(228,470,171),I4:NDt(114,331,161),L13:NDt(74,335,145),N:[420,590,172],L12:NDt(12,250,138),L11:NDt(213,524,153),L10:NDt(243,538,152),L9:NDt(466,482,149),L8:[549,614,157],
    L4:[647,710,146],L5:[783,747,164],Q:[838,706,170],L6:[850,646,162],L7:[698,642,130],T2:[805,668,163],S1:PE(1267,950,152),S2:PE(1340,918,157),S3:PE(1392,941,164),S4:PE(1335,985,152),s1:PE(1295,951,139),s2:PE(1349,929,146)};
  const m=casco({pontos:P,faces:[['L1','L2','K2','K1'],['L2','L3','K3','K2'],['L1','K1','L12'],['K1','K2','N','L12'],['K2','K3','I1','N'],['N','I1','I2','I3'],['L12','N','I3','I4'],['L12','I4','L13'],['I4','I3','L11','L13'],['K3','L8','I1'],['I1','L8','L9','I2'],['I2','L9','L10','I3'],['I3','L10','L11'],
    ['L3','L4','S1','K3'],['S1','S4','K3'],['K3','S4','L7','L8'],['L4','L5','S2','S1'],['L5','Q','S3','S2'],['Q','L6','T2','S3'],['S4','S3','T2'],['S4','T2','L6','L7'],['S1','S2','s2','s1'],['s1','s2','S3','S4'],['S1','s1','S4'],['S2','S3','s2']],
    vincos:[[['K1','K2','K3'],3],[['I1','I2','I3','I4'],3.8],[['I4','L12'],.8],[['K3','I1'],3],[['K3','S4','T2','L6'],3.2],[['S1','S2','S3'],9],[['S1','S4'],9],[['s1','s2'],9],[['S1','s1'],9],[['S2','s2'],9]],
    cantos:{L1:9,L3:3.2,L5:9,L6:9,Q:1,L8:3.6,L9:9,L10:3,L11:2,K3:3,I1:2,I2:2.4,I3:2.4,S1:4,S2:4,S3:4,S4:4,s1:2,s2:2},nivel:4,aba:7,fora,uv:uvLado});
  return m;
}

/* Caixa facetada ao lado do cilindro: frente em trapézio que abre para o motor, chanfro em volta e o rebaixo em V que afunda até o rasgo em pé */
export function caixaStart25(){
  const D=(u,v,z)=>naFoto('D',960+u/3,790+v/3,z);
  const P={a:D(690,440,152),b:D(735,404,155),c:D(1000,404,155),d:D(1108,500,136),n:D(1080,610,131),e:D(985,650,132),f:D(720,662,140),g:D(645,650,144),
    A:D(708,446,161),B:D(745,420,163),C:D(955,414,164),D:D(1024,448,162),M:D(975,535,163),E:D(945,612,159),F:D(725,640,154),G:D(662,630,152),
    s1:D(727,486,160),s2:D(900,556,163),s3:D(905,592,161),s4:D(692,607,153),t1:D(746,492,149),t2:D(716,604,145)},o=[...'abcdnefg'],B={};for(const k of o)B[k+'0']=[P[k][0]-(/[cdne]/.test(k)?14:0),P[k][1],80];
  const F=[['a','b','B','A'],['b','c','C','B'],['c','d','D','C'],['d','n','M','D'],['n','e','E','M'],['e','f','F','E'],['f','g','G','F'],['g','a','A','G'],['A','B','s1'],['B','C','s2','s1'],['C','D','M','s2'],['M','E','s3','s2'],['E','F','s4','s3'],['F','G','s4'],['G','A','s1','s4'],['s1','s2','t1'],['s2','s3','t2','t1'],['s3','s4','t2'],['s1','t1','t2','s4']];
  o.forEach((k,n)=>{const q=o[(n+1)%8];F.push([k,q,q+'0',k+'0'])});
  const v=l=>l.split(' ').map(x=>[[...x],3.2]);
  const x=casco({pontos:{...P,...B},faces:F,vincos:[...v('ABCDMEFGA dD eE fF gG aA ab bc cd dn ne ef fg ga'),[['s4','s1','t1','t2','s4'],4],[['s1','s2'],3],[['s3','s4'],3],...o.filter(k=>k!=='n').map(k=>[[k,k+'0'],2])],cantos:Object.fromEntries([...o,...'ACDEFG'].map(k=>[k,2.2]).concat(['s1','s4','t1','t2'].map(k=>[k,9]))),nivel:4,aba:0,fio:0,fora:p=>[p[0]-600,p[1]-590,p[2]-105]});
  const l=['s1','t1','t2','s4'].map(k=>P[k]),rasgo=grade((a,b)=>[0,1,2].map(c=>mix(mix(l[0][c],l[1][c],.08+.84*a),mix(l[3][c],l[2][c],.08+.84*a),.05+.9*b)),6,14).move(p=>[p[0],p[1],naChapa(x,p)+1]);
  return {corpo:x,rasgo};
}
/* Fundo escuro que tapa o vão entre o tanque, o banco e a tampa lateral */
export const fundoTanque=()=>placa([[330,700],[420,770],[520,800],[700,800],[850,770],[850,690],[640,690],[520,660],[330,660]],-112,112,{passo:14,ch:10});

/* ---------- Bolha: face larga no meio com o rebaixo em V, degrau dos lados que afina até a ponta de baixo ---------- */
export function bolhaStart25(){
  const P={c0:[1070,1081,0],c1:[1123,1043,0],c2:[1169,993,0],c3:[1186,959,0],c4:[1187,941,0],T:[1068,1075,64],a1:[1119,1039,58],a2:[1163,992,46],N:[1180,957,34],
    s1:[1036,1050,82],s2:[1029,1028,97],W:[1005,1018,111],u1:[1089,1019,82],u2:[1128,1013,58],l1:[1077,1000,82],l2:[1118,991,54],b1:[1077,987,114],b2:[1123,961,108],b3:[1156,950,62]};
  const m=casco({pontos:P,faces:[['c0','T','a1','c1'],['c1','a1','a2','c2'],['c2','a2','N','c3'],['c3','N','b3','c4'],['T','s1','u1','a1'],['a1','u1','u2','a2'],['a2','u2','N'],['s1','s2','l1','u1'],['u1','l1','l2','u2'],['u2','l2','N'],['s2','W','b1','l1'],['l1','b1','b2','l2'],['l2','b2','b3','N']],
    vincos:[[['T','a1','a2','N'],2.2],[['s1','u1','u2','N'],5],[['s2','l1','l2','N'],5]],cantos:{T:3,s1:3,s2:2,u1:2.2,l1:2.2,W:9,b2:2,N:2},nivel:5,espelha:true,aba:6,fora:()=>[1,1,0]}),n=uni([.66,.75,0]);
  m.move(p=>{const z=Math.abs(p[2]),y=p[1],l=mix(37,51,lim((y-990)/49)),t=(1041+4*(1-(z/51)**2)-y)/3.5,f=rampa(t)*rampa((l-z)/4)*rampa((y-978)/45);return soma(p,n,-5*f)});
  /* aba de dentro, que encosta na lateral do farol */
  const e=[P.W,P.b1,P.b2],i=[[1002,1004,119],[1062,970,114],[1114,946,104]];for(const s of [1,-1])m.junta(grade((a,t)=>{const p=em(e,a),r=em(i,a);return [mix(p[0]-1,r[0],t),mix(p[1]+1,r[1],t),(mix(p[2]-1,r[2],t))*s]},24,6));
  return m;
}
