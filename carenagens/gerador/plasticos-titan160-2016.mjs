// Carenagens e tanque da CG 160 Titan de 2016 a 2021. O farol, o painel, o para-lama e a tampa lateral de baixo são os mesmos da 2022 (plasticos-titan160.mjs).
// Medidas em mm. A(u,v,z) é um ponto marcado na foto lateral de 2016, a uma distância z do meio; C, na foto de três quartos de 2019 (fotocg.mjs). Os pontos escritos direto em mm saíram do cruzamento de duas ou três fotos.
import {casco as liso} from './casco.mjs';
import {naFoto} from './fotocg.mjs';
import {allen,caixa,chapa,cil,contorno,curva,grade,lim,Malha,mix,parafuso,placa,soma,suave,torno,tubo,uni} from './geo.mjs';
import {aranha,cunha,faixaLente,farol,fura,linhas,naChapa,painel160,paralama,pisca,queixo,seq,uvLado} from './plasticos-titan160.mjs';
const TAU=Math.PI*2;
const J=(...l)=>{const m=new Malha();l.forEach(x=>m.junta(x));return m},A=(u,v,z)=>naFoto('A',u,v,z),C=(u,v,z)=>naFoto('C',u,v,z),fora=p=>[0,0,p[2]>=0?1:-1];
const linha=(k,l)=>l.map(p=>naFoto(k,...p));
/* O alisamento encolhe a gaiola; aqui ela é aumentada antes, para a chapa pronta passar em cima dos pontos medidos */
function casco(o,voltas=3,forca=.75){
  const alvo=o.pontos,n=Object.keys(alvo);let P=alvo;
  for(let v=0;v<voltas;v++){const b=liso({...o,pontos:P,nivel:2}).base;P=Object.fromEntries(n.map((k,i)=>[k,alvo[k].map((x,c)=>c===2&&o.espelha&&!x?0:P[k][c]+(x-b[i][c])*forca)]))}
  return liso({...o,pontos:P});
}
const SOBE=11,sobe=m=>{m.v=m.v.map(p=>[p[0],p[1]+SOBE,p[2]]);return m};

/* ---------- Tanque: topo chato em volta do bocal, ombro largo na frente e lados quase retos até o banco ---------- */
/* O adesivo do tanque é desenhado como se a chapa fosse aberta: u = x da moto, v = 500 no meio e cresce para o lado direito */
export const uvTanque=([x,y,z])=>[x,500+200*Math.atan2(z,y-720)];
export function tanque(){
  const g=linhas({
    c:linha('A',[[480,274,0],[500,250,0],[525,234,0],[553,221,0],[586,209.5,0],[620,211.5,0],[650,218,0],[666,231,0],[680,250,0],[692,264,0]]),
    p:linha('A',[[481,274.8,44],[501,251,60],[526,235,70],[553.5,222,75],[586,210.5,77],[620,212.5,76],[650,219,71],[666,232,65],[680,251,59],[691,265,52]]),
    s:linha('A',[[483,282,72],[505,260,82],[530,247,92],[557,239,103],[588,235,112],[621,240,108],[652,250,100],[668,260,95],[682,270,90],[694,277,80]]),
    h:linha('A',[[485,292,96],[508,276,108],[534,262,128],[560,252,152],[588,250,168],[620,263,168],[650,280,158],[672,287,130],[688,291,108],[700,290,90]]),
    b:linha('A',[[472,320,128],[493,316,146],[521,304,158],[556,292,168],[588,290,174],[620,300,172],[650,312,162],[672,314,142],[690,310,114],[702,305,94]]),
    k:linha('A',[[450,348,140],[479,354,160],[508,342,165],[548,323,166],[573,315,165],[612,324,165],[650,335,166],[672,337,150],[690,328,116],[702,318,92]]),
    l:linha('A',[[449,359,143],[477,364,161],[508,352,161],[548,334,158],[576,327,156],[613,336,158],[650,344,158],[672,346,142],[690,336,112],[702,326,88]]),
    u:linha('A',[[452,354,112],[479,358,122],[507,346,124],[547,328,124],[576,321,124],[613,330,124],[650,338,120],[672,340,112],[689,332,90],[701,323,74]])});
  const corpo=casco({...g,vincos:[[seq('k',0,7),1.2],[seq('l',0,9),1.8],[seq('p',3,8),1.1],[seq('h',4,8),.8],[['c8','p8','s8'],.6]],nivel:4,espelha:true,aba:4,fio:0,fora:p=>[p[0]-670,p[1]-800,p[2]],uv:uvTanque});
  return {corpo};
}
/* Bocal: aro de metal com cinco parafusos num rebaixo do tanque, tampa cinza com o desenho do trinco e a portinha da chave */
const BC=[779,966,0],BD=uni([.18,.984,0]),BX=[BD[1],-BD[0],0],noBocal=m=>m.move(p=>{const q=soma(soma(BC,BD,p[2]),BX,p[0]);return [q[0],q[1],p[1]]});
export function bocal(add){
  add('bocal_rebaixo','furo',torno(BC,BD,[[59,-14],[59,.2],[55,.4]],72));
  add('bocal_tampa','tampa_bocal',J(torno(BC,BD,[[43.5,1],[43,3.4],[40.5,4.4],[0,5]],64),noBocal(placa(contorno([[-20,-30,1],[-8,-34],[14,-20,1],[30,-13],[30,13],[14,20,1],[-8,34],[-20,30,1],[-11,17,1],[-11,-17,1]],3),4,7.6,{passo:6,ch:1.6}))),30);
  add('bocal_chave','aco_escovado',noBocal(J(placa([[-19,-14,1],[-12,-14,1],[-12,14,1],[-19,14,1]],4,8.4,{ch:1}),placa([[-52,-13,1],[-41,-13,1],[-41,13,1],[-52,13,1]],3,5.6,{ch:1.2}))),30);
  const pf=new Malha();for(let i=0;i<5;i++){const g=(i+.5)/5*TAU+Math.PI,q=soma(soma(BC,BX,49*Math.cos(g)),BD,3);pf.junta(allen([q[0],q[1],49*Math.sin(g)],BD,4.2))}add('bocal_parafusos','aco_escuro',pf);
}
export const aroBocal=()=>torno(BC,BD,[[43.5,-2],[43.5,2.6],[44.5,3.4],[54,3.4],[56,2.2],[56.4,-12]],72);

/* Distância da chapa do tanque até a linha do meio (y = 720), por x e ângulo */
let RT;function raioTanque(){
  if(!RT){const c=tanque().corpo,nx=140,na=90,T=Array.from({length:nx},()=>Array(na).fill(0)),X=x=>(x-470)/560*(nx-1),B=a=>a/(Math.PI*.75)*(na-1);
    for(const t of c.t){const q=t.map(i=>c.v[i]);if(q.some(p=>p[2]<-1))continue;for(let i=0;i<=8;i++)for(let j=0;j<=8-i;j++){const k=8-i-j,p=[0,1,2].map(e=>(q[0][e]*i+q[1][e]*j+q[2][e]*k)/8),x=Math.round(X(p[0])),a=Math.round(B(Math.atan2(p[2],p[1]-720)));if(x>=0&&x<nx&&a>=0&&a<na)T[x][a]=Math.max(T[x][a],Math.hypot(p[2],p[1]-720))}}
    RT=(x,a)=>{const u=X(x),v=B(a),i=Math.floor(u),j=Math.floor(v);if(i<0||j<0||i>=nx-1||j>=na-1)return 0;const q=[T[i][j],T[i+1][j],T[i][j+1],T[i+1][j+1]];if(q.some(e=>!e))return 0;return mix(mix(q[0],q[1],u-i),mix(q[2],q[3],u-i),v-j)}}
  return RT;
}
/* ---------- Aba do tanque: lâmina comprida em cima e, ligado a ela pela ponta da frente, o painel do 160 com a perna ---------- */
const K0=[848,703,205],K1=[908,720,209],KB=[919,553,173],F1=[985,671,214],Q0=[901,727,211],Q1=[1063,680,208];
export function abaExterna(){
  const m3=(a,b,t,d=0)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)+d];
  const P={qa:m3(Q0,Q1,.45,1),q1:Q1,p:[1100,679,183],
    k0:K0,k1:K1,ka:m3(K1,Q1,.4,-2),kb:m3(K1,Q1,.75,-2),
    f1:F1,f0:m3(K0,F1,.5,3),l1:m3(K0,KB,.5),r1:m3(F1,KB,.5),c1:m3(m3(K0,KB,.5),m3(F1,KB,.5),.5,1),e:KB,F2:[998,656,184],r2:m3([998,656,184],[932,542,151],.5),e2:[932,542,151]};
  /* Lâmina: s é a emenda de baixo, k o vinco reto da face, n a dobra para cima e t a borda junto do tanque. Atrás ela deita na chapa do tanque; na frente se afasta dele */
  /* A face é quase um plano: a distância do meio sai da conta, e o ponto é procurado no raio da foto */
  const face=(u,v,d=0)=>{let z=200,q;for(let i=0;i<8;i++){q=C(u,v,z);const x=q[0]-902,y=q[1]-736;z=211-.0462*x-.0793*y-.0012*Math.min(0,x)**2-d}return q};
  const L={t0:C(1674,987,97),t1:C(1712,990,112),t2:C(1760,1000,122),t3:C(1850,1022,118),t4:C(1910,1054,142),t5:C(1970,1081,168),t6:C(2040,1108,192),
    n0:C(1674,1003,134),n1:C(1716,1006,146),n2:C(1765,1010,156),n3:face(1855,1038,12),n4:face(1915,1068,7),n5:face(1973,1095,3),n6:face(2036,1124,1),
    s1:C(1680,1025,167),s2:C(1705,1055,176),s3:C(1755,1105,175),s4:C(1815,1155,173),s5:C(1872,1204,180),q0:Q0,
    h1:C(1712,1022,168),h2:C(1758,1022,176),h3:face(1800,1072),h4:face(1848,1118),h5:face(1895,1160),h6:face(1925,1203),
    qa:P.qa,q1:P.q1,p:P.p,g1:face(2070,1180),g2:face(2115,1245),e1:[1033,764,199],e2:[1056,726,193]};
  const lamina=casco({pontos:L,faces:[['t0','t1','n1','n0'],['t1','t2','n2','n1'],['t2','t3','n3','n2'],['t3','t4','n4','n3'],['t4','t5','n5','n4'],['t5','t6','n6','n5'],
    ['n0','n1','h1','s1'],['n1','n2','h2','h1'],['n2','n3','h3','h2'],['n3','n4','h4','h3'],['n4','n5','h5','h4'],['n5','n6','h6','h5'],['s1','h1','h2','s2'],['s2','h2','h3','s3'],['s3','h3','h4','s4'],['s4','h4','h5','s5'],['s5','h5','h6','q0'],
    ['n6','g1','qa','h6'],['h6','qa','q0'],['g1','g2','q1','qa'],['g2','p','q1'],['t6','e1','g1','n6'],['e1','e2','g2','g1'],['e2','p','g2']],
    vincos:[[['h2','h3','h4','h5','h6'],1.6],[['n6','g1','g2','p'],1.4],[['n3','n4','n5','n6'],.4]],cantos:{p:9,t0:.6,q0:2,t6:1},nivel:4,aba:6,fora,uv:uvLado});
  const painel=casco({pontos:Object.fromEntries(Object.entries({...P,q1:[1063,682.5,209]}).filter(([k])=>/^[kflrceFp]|^q1/.test(k))),faces:[['k0','k1','ka','f0'],['ka','kb','f1','f0'],['kb','q1','p','f1'],['f1','p','F2'],['k0','f0','c1','l1'],['f0','f1','r1','c1'],['l1','c1','e'],['c1','r1','e'],['f1','F2','r2','r1'],['r1','r2','e2','e']],
    vincos:[[['k0','f0','f1','p'],2.2],[['f1','r1','e'],3],[['f1','F2'],2]],cantos:{k0:9,k1:9,p:9,e:9,e2:9,F2:2.5,q1:9,f1:3},nivel:4,aba:6,fora,uv:uvLado});
  /* encosta a parte de trás na chapa do tanque: ali a lâmina fica 2 mm acima dela, e em nenhum lugar entra nela */
  const R=raioTanque(),ate=lamina.base.length;
  lamina.v=lamina.v.map((p,i)=>{const a=Math.atan2(p[2],p[1]-720),q=Math.hypot(p[2],p[1]-720),t=R(p[0],a),e=Math.min(1,Math.max(0,(p[0]-690)/90)),w=1-e*e*(3-2*e),n=t?Math.max(mix(q,t+2,w),t+1.5)-(i>=ate?6:0):q;return [p[0],720+n*Math.cos(a),n*Math.sin(a)]});
  return lamina.junta(painel);
}
/* Parte preta: a moldura grossa por fora do painel do 160 e o que aparece no vão entre ele e a lâmina */
export function abaInterna(){
  const P={I0:[801,717,172],I1:[846,745,177],I2:[868,752,180],I3:[906,738,194],I4:[962,720,196],I5:[1034,698,192],
    n0:[806,712,186],n1:[838,718,196],n2:[868,724,200],o0:[816,706,193],a0:[860,696,197],a1:[884,702,199],a2:[912,704,200],a3:[962,684,201],a4:[1032,668,194],
    j1:[823,662,177],o1:[838,658,189],b1:[890,630,180],j2:[846,618,176],o2:[860,614,184],j3:[885,565,161],o3:[892,570,172],b2:[922,560,162],j4:[926,532,160],o4:[930,543,163]};
  const a=casco({pontos:P,faces:[['I0','I1','n1','n0'],['I1','I2','n2','n1'],['I2','I3','a2','n2'],['I3','I4','a3','a2'],['I4','I5','a4','a3'],['n0','n1','a0','o0'],['n1','n2','a1','a0'],['n2','a2','a1'],['I0','n0','j1'],['n0','o0','o1','j1'],['o0','a0','b1','o1'],['j1','o1','o2','j2'],['o1','b1','o2'],['j2','o2','o3','j3'],['o2','b1','b2','o3'],['j3','o3','o4','j4'],['o3','b2','o4']],
    vincos:[[['n0','n1','n2'],1.5],[['o0','o1','o2','o3','o4'],1.5],[['n0','j1'],1]],cantos:{I0:3,j4:9,I5:9,a4:9,b2:9,I2:2},nivel:3,aba:7,fora});
  /* forro atrás da perna, que se vê pela frente */
  a.junta(casco({pontos:{a:[1080,676,176],b:[1000,650,176],c:[966,600,164],d:[930,540,150],a1:[1040,668,118],b1:[985,640,110],c1:[950,590,108],d1:[915,530,112]},faces:[['a','b','b1','a1'],['b','c','c1','b1'],['c','d','d1','c1']],cantos:{a:9,d:9,a1:9,d1:9},vincos:[[['b','b1'],1]],nivel:2,aba:3,fora:()=>[1,-1,0]}));
  /* e o que fecha o vão entre a lâmina e o tanque, na frente */
  const Uz=(u,v,z)=>{const p=C(u,v,z);return [p[0]-9,p[1]-7,z-3]};
  a.junta(casco({...linhas({a:[Uz(1850,1030,143),Uz(1900,1055,152),Uz(1950,1075,175),Uz(2000,1097,193),[1022,757,195],[1045,722,189],[1074,668,178]],b:[[800,866,130],[868,838,128],[925,812,124],[962,790,118],[1004,744,120],[1022,706,122],[1032,652,120]]}),vincos:[],cantos:{a0:9,b0:9,a6:9,b6:9},nivel:2,aba:2,fora:()=>[0,1,-1]}));
  return a;
}

/* ---------- Tampa lateral: uma peça, da rabeta até a aba, por baixo do tanque ---------- */
/* Dois degraus na chapa: o chanfro de cima (g), que vai da ponta de trás até a quina N, e o rebaixo em ponta (m em cima, w embaixo) */
export function tampaLateralA(){
  const P={t0:[238,704,146],t1:[350,688,146],t2:[458,669,146],t3:[550,708,150],t4:[646,750,146],t5:[722,735,152],t6:[798,716,160],
    a0:[236,696,158],a1:[350,680,161],a2:[458,661,164],a3:[550,700,168],a4:[646,741,166],a5:[722,726,170],a6:[799,707,176],
    g0:A(367,361.5,163),g1:A(425,377,178),N:A(495,399,194),K:[517,610,191],k1:[570,632,190],k2:[640,656,191],k3:[746,676,190],k4:[825,657,182],
    b0:A(506,406,176),b1:[566,612,164],b2:[640,636,156],b3:[728,650,150],b4:[828,634,154],
    r0:A(368.5,369,164),m1:A(405,385,177),m2:A(440,407,188),m3:A(475,428.5,197),w1:A(405.5,388.5,170),w2:A(437,413.5,169),w3:A(469.5,436.5,173),w4:A(480,463,178),
    e1:A(412,413,164),e2:A(458,461,170),pe:A(483.5,466,189),n2:A(489.5,432,194),
    x1:A(495,433,176),x2:A(487,467,174)};
  const F=[];for(let i=0;i<6;i++)F.push(['t'+i,'t'+(i+1),'a'+(i+1),'a'+i]);
  F.push(['a0','a1','g1','g0'],['a1','a2','N','g1'],['a2','K','N'],['a2','a3','k1','K'],['a3','a4','k2','k1'],['a4','a5','k3','k2'],['a5','a6','k4','k3'],['K','k1','b1','b0'],['k1','k2','b2','b1'],['k2','k3','b3','b2'],['k3','k4','b4','b3'],['N','K','b0'],
    ['g0','g1','m1','r0'],['g1','m2','m1'],['g1','N','m3','m2'],['N','n2','m3'],['n2','pe','m3'],
    ['r0','m1','w1'],['m1','m2','w2','w1'],['m2','m3','w3','w2'],['m3','pe','w4','w3'],['r0','w1','e1'],['w1','w2','e2','e1'],['w2','w3','w4','e2'],['w4','pe','e2'],
    ['N','b0','x1','n2'],['n2','x1','x2','pe']);
  return casco({pontos:P,faces:F,vincos:[[seq('a',0,6),2.2],[['K','k1','k2','k3','k4'],2.4],[['g0','g1','N'],3],[['N','n2','pe'],3.2],[['N','K'],3],[['a2','K'],2.6],[['r0','m1','m2','m3','pe'],5],[['r0','w1','w2','w3','w4','pe'],5]],
    cantos:{t0:9,t6:9,a0:3,a6:3,k4:3,b4:9,b0:9,N:4,pe:9,a2:3,g0:9,r0:9,K:3,m1:9,m3:3,w1:9,w3:3,n2:2,x1:9,x2:9,e2:3,w4:9},nivel:4,aba:6,fora,uv:uvLado});
}
/* Peça preta: o fundo da tampa, até o suporte de alumínio, e a caixa facetada que fecha o vão até o cilindro. x: atrás da chapa */
export function tampaB(){
  const P={u0:A(369,366,151),i1:A(379,377,156),i2:A(420,417,160),i3:A(460,459,166),i4:A(487,464,176),p0:A(498,403,179),
    l1:A(356,400,136),l2:A(384,444,134),l3:A(424,484,142),l4:A(466,506,162),l5:A(495,505,178),
    c1:A(386,400,152),c2:A(413,434,158),c3:A(441,470,166),p1:A(500,407,180),p2:A(518,440,179),p3:A(512,472,178),
    q0:A(505,410,130),q1:A(523,440,122),q2:A(517,473,120),q3:A(500,506,120)};
  const m=casco({pontos:P,faces:[['u0','i1','c1'],['u0','c1','l1'],['i1','i2','c2','c1'],['i2','i3','c3','c2'],['l1','c1','c2','l2'],['l2','c2','c3','l3'],['c3','i3','l4','l3'],['i3','i4','l5','l4'],['p0','p1','p2','i4'],['i4','p2','p3','l5'],['p1','p2','q1','q0'],['p2','p3','q2','q1'],['p3','l5','q3','q2']],
    vincos:[[['u0','c1','c2','c3','l3'],1.6],[['p1','p2','p3','l5'],9],[['q0','q1','q2','q3'],9]],cantos:{u0:9,l1:3,l2:2,l3:3,l4:9,l5:9,p0:9,p1:9,p2:9,p3:4,q1:9,q0:9,q3:9},nivel:3,aba:6,fora});
  /* três marcas em asa ao lado do vinco */
  const x=(u,v,h)=>[...A(u,v,155).slice(0,2),h];
  for(const [u,v] of [[396,404],[414,428],[428,452]])m.junta(cunha(m,[x(u-10,v-4,0),x(u+6,v+3,3),x(u+5,v+7,3),x(u-1,v+4,0)],2));
  /* caixa: a face da frente é um painel inclinado, com a quina viva onde vira para o cilindro */
  const B={a:A(500,401,168),b:A(507,394.5,163),c:A(550,389,178),d:A(554,421,190),e:A(518,438,148),f:A(556,387.5,174),g:A(560,421,185),h:A(573,384,140),i:A(572,414,134),j:A(541,433,140)},o=Object.keys(B);
  for(const k of ['a','b','c','f','h','i','j','e'])B[k+'0']=[B[k][0],B[k][1]+(k==='j'||k==='i'?6:0),64];
  const F=[['a','b','c','d'],['a','d','e'],['c','f','g','d'],['f','h','i','g'],['g','i','j'],['d','g','j'],['d','j','e']];for(const [p,q] of [['a','b'],['b','c'],['c','f'],['f','h'],['h','i'],['i','j'],['j','e'],['e','a']])F.push([p,q,q+'0',p+'0']);
  const cx=casco({pontos:B,faces:F,vincos:[...['ab','bc','cd','de','ea','cf','dg','ad','fh','hi','ij','je','fg','gi','gj'].map(p=>[[...p],3]),...[...'abcfhije'].map(p=>[[p,p+'0'],3])],cantos:Object.fromEntries([...'abcdefghij'].map(k=>[k,3])),nivel:4,aba:0,fio:0,fora:p=>[p[0]-575,p[1]-570,p[2]-105]}),y=(u,v,h)=>[...A(u,v,160).slice(0,2),h];
  for(const v of [0,11])cx.junta(cunha(cx,[y(560,391+v,0),y(571,393.5+v,9),y(571,397+v,9),y(561.5,397.5+v,0)],1));
  /* vinco que sai do furo e afina até a quina */
  cx.junta(cunha(cx,[y(513,401,0),y(541,413,0),y(516,423,0),y(512,411,3.5)],1));
  return m.junta(cx);
}
/* Furo comprido da caixa, com o parafuso no fundo */
export function furoCaixa(){const cx=tampaB(),l=[[511,402.5],[515,400.5],[518.5,409],[522,423],[519,425],[513.5,414]].map(([u,v])=>[...A(u,v,170).slice(0,2),1]);return placa(l,0,.6,{passo:3,ch:0}).move(p=>[p[0],p[1],naChapa(cx,p)+1.8+p[2]])}

/* ---------- Rabeta: dois braços na frente, com o recorte preto em ponta entre eles ---------- */
export function rabeta(){
  const P=Object.fromEntries(Object.entries({t0:[121,263,110],t1:[150,270,124],t2:[185,283,136],t3:[212,295,144],t4:[240,299,148],t5:[275,312,146],t6:[310,327,140],t7:[339,338,132],
    r2:[186,277,120],r3:[213,290,128],r4:[241,295,134],r5:[276,308,132],r6:[311,323,126],r7:[340,335,118],
    s0:[119,265,114],s1:[150,278,136],s2:[185,293,154],s3:[212,306,164],s4:[238,318,169],tip:[259,327,170],c4:[241,308,162],c5:[275,321,158],c6:[310,334,150],c7:[341,343,140],u5:[285,335,162],u6:[315,343,152],u7:[338,349,142],
    l1:[127,275,108],l2:[145,285,120],l3:[180,304,138],l4:[206,322,152],l5:[228,340,162],l6:[245,357,162],l7:[262,365,158],l8:[277,369,160],l9:[297,366,174],g1:[272,340,175],g2:[285,353,177]}).map(([k,p])=>[k,A(...p)]));
  return casco({pontos:P,faces:[['t0','t1','s1','s0'],['t1','t2','s2','s1'],['t2','t3','s3','s2'],['t3','t4','c4','s3'],['s3','c4','tip','s4'],['t4','t5','c5','c4'],['t5','t6','c6','c5'],['t6','t7','c7','c6'],['c4','c5','u5','tip'],['c5','c6','u6','u5'],['c6','c7','u7','u6'],['r2','r3','t3','t2'],['r3','r4','t4','t3'],['r4','r5','t5','t4'],['r5','r6','t6','t5'],['r6','r7','t7','t6'],
    ['s0','s1','l2','l1'],['s1','s2','l3','l2'],['s2','s3','l4','l3'],['s3','s4','l5','l4'],['s4','tip','g1','l5'],['g1','g2','l6','l5'],['g2','l8','l7','l6'],['g2','l9','l8']],
    vincos:[[['s0','s1','s2','s3','s4','tip'],1.3],[['t4','t5','t6','t7'],1.8],[['c4','c5','c6','c7'],.5]],cantos:{t0:9,s0:3,tip:9,t7:3,u7:3,l9:9,r2:9,r7:9,l1:2},nivel:4,aba:6,fora,uv:uvLado});
}
/* Fundo preto do recorte, com dois ressaltos compridos */
export function janelaRabeta(){
  const P=Object.fromEntries(Object.entries({a:[256,325,160],b:[285,332,152],c:[315,341,143],d:[342,349,132],e:[272,343,163],f:[300,349,148],g:[330,357,130],h:[298,369,164],i:[312,365,142],j:[328,362,122]}).map(([k,p])=>[k,A(...p)]));
  return casco({pontos:P,faces:[['a','b','f','e'],['b','c','g','f'],['c','d','j','g'],['e','f','i','h'],['f','g','j','i']],vincos:[[['a','f','g'],1.5],[['e','f'],1.2]],cantos:{a:9,d:9,j:9,h:9},nivel:3,aba:4,fora});
}
/* Peça preta em cima da lanterna: chega em ponta larga atrás e abraça os lados */
export function rabetaCentral(){
  const w=(u,v,z)=>A(u,v,z),g=linhas({c:[w(150,251,0),w(125,249.5,0),w(100,247,0),w(80,245,0)],a:[w(150,251.5,44),w(125,250,42),w(101,247.5,38),w(80.5,245.4,32)],b:[w(148,253.5,88),w(124,252,82),w(103,250,74),w(84,247.5,60)],d:[w(143,266,98),w(122,263,95),w(106,257,81),w(88,252.5,64)]});
  return casco({...g,vincos:[[seq('b',0,3),1.4],[['c3','a3','b3'],1.5]],cantos:{d0:9,d3:2},nivel:3,espelha:true,meio:.4,aba:5,fora:()=>[0,1,0]});
}

/* ---------- Frente ---------- */
const FURO=[1070,962,150];
export function lateralFarol(){
  const P={rt:[958,1016,174],R1:[1012,1004,164],R2:[1052,996,152],R3:[1084,980,134],dip:[1022,1012,152],pk:[1045,1026,128],u2:[1094,1005,104],nk:[1129,994,66],nb:[1172,950,50],nm:[1138,957,82],sl:[1106,963,108],
    le1:[1142,924,120],le2:[1163,900,119],ln:[1180,877,116],le4:[1189,846,109],bt:[1195,794,94],tp:[1181,786,105],
    E1:[988,966,168],E2:[1013,932,160],E3:[1032,918,160],E4:[1072,895,155],ce:[1106,879,148],c2:[1118,865,141],co:[1121,848,136],hk:[1072,828,141],b1:[1110,812,132],b2:[1144,800,121],
    K1:[1030,972,168],K2:[1070,952,163],K3:[1108,930,152],K4:[1136,900,143],K5:[1157,858,133],K6:[1173,812,119]};
  const a=casco({pontos:P,faces:[['rt','dip','R1'],['dip','pk','R2','R1'],['pk','u2','R3','R2'],['u2','nm','sl','R3'],['u2','nk','nb','nm'],['rt','R1','K1','E1'],['R1','R2','K2','K1'],['R2','R3','K3','K2'],['R3','sl','le1','K3'],['le1','le2','K4','K3'],['le2','ln','K5','K4'],['ln','le4','K6','K5'],['le4','bt','tp','K6'],
    ['E1','K1','E3','E2'],['K1','K2','E4','E3'],['K2','K3','ce','E4'],['K3','K4','c2','ce'],['K4','K5','co','c2'],['co','K5','K6','b2'],['co','b2','b1','hk'],['K6','tp','b2']],
    vincos:[[['rt','R1','R2','R3','sl'],.8],[['K2','K3','K4','K5','K6','tp'],1],[['dip','R1'],.4]],cantos:{rt:9,nk:3,nb:9,sl:9,bt:9,tp:2,hk:9,co:1.5,pk:1.5,dip:1.2,E2:.5},nivel:4,aba:6,fora,uv:uvLado});
  return fura(a,FURO,24.5,9);
}
/* Bolha: capa baixa e larga de seis cantos, degrau em V na frente e o pescoço preto que desce entre as duas laterais até o vidro */
export function bolha(){
  const P={c0:[1068,1077,0],c1:[1100,1053,0],c2:[1131,1021,0],c3:[1160,987,0],d0:[1064,1069,32],d1:[1094,1046,31],d2:[1123,1017,30],d3:[1147,991,30],e0:[1058,1060,62],e1:[1083,1040,62],e2:[1106,1019,62],e3:[1122,1002,62],f0:[1050,1050,86],f1:[1060,1038,93],f2:[1068,1027,95],f3:[1074,1017,91],
    u0:[1155,983,0],u1:[1141,987,31],u2:[1119,997,58],u3:[1072,1011,86],g0:[1190,946,0],g1:[1186,947,24],g2:[1175,949,48],h2:[1104,985,70],h3:[1062,1000,96],v0:[1176,936,0],v1:[1172,937,24],v2:[1160,940,46]};
  const a=casco({pontos:P,faces:[...[0,1,2].flatMap(i=>[['c'+i,'c'+(i+1),'d'+(i+1),'d'+i],['d'+i,'d'+(i+1),'e'+(i+1),'e'+i],['e'+i,'e'+(i+1),'f'+(i+1),'f'+i]]),['c3','d3','u1','u0'],['d3','e3','u2','u1'],['e3','f3','u3','u2'],['u0','u1','g1','g0'],['u1','u2','g2','g1'],['u2','u3','h3','h2'],['g0','g1','v1','v0'],['g1','g2','v2','v1']],
    vincos:[[['c3','d3','e3','f3'],2.5],[['u0','u1','u2','u3'],2],[['e0','e1','e2','e3'],.8],[['g0','g1','g2'],2]],cantos:{c0:1,f0:1.5,f1:.6,f3:9,u3:9,h3:9,h2:9,u2:9,g2:9,v2:9},nivel:4,espelha:true,meio:.8,aba:5,fora:()=>[1,1,0]});
  /* aba de dentro, atrás da capa: desce até o painel */
  a.junta(casco({...linhas({a:[[1067,1074,0],[1057,1058,62],[1049,1048,85],[1010,1012,112]],b:[[1040,1040,0],[1034,1030,58],[1028,1022,78],[1000,1000,100]]}),vincos:[],cantos:{a3:9,b3:9},nivel:3,espelha:true,aba:3,fora:()=>[-1,.3,0]}));
  const q=queixo();faixaLente(q);return a.junta(sobe(q));
}

/* ---------- O que não se toca ---------- */
export function banco(){
  const g=linhas({c:linha('A',[[139,252,0],[150,245,0],[195,250,0],[245,257.5,0],[290,264.5,0],[318,281,0],[350,292,0],[385,295.5,0],[430,295,0],[460,285,0],[478,274,0]]),
    s:linha('A',[[139,252.5,60],[151,246,86],[195.5,251.5,97],[245,259.5,100],[291,267.5,104],[319,284,101],[351,295,100],[386,298.5,98],[430,298,86],[461,287.5,66],[479,277,48]]),
    w:linha('A',[[139.5,256,84],[152,255,110],[196,267,128],[246,280,136],[296,296,143],[330,308,144],[365,316,143],[400,322,140],[438,322,130],[468,312,114],[485,293,88]]),
    b:linha('A',[[141,259,86],[155,262,113],[200,277,132],[245,297,136],[295,319,142],[335,336,142],[370,345,140],[410,352,134],[446,350,126],[469,326,120],[487,296,98]]),
    f:linha('A',[[143,261,56],[158,265,66],[202,281,76],[247,300,86],[297,322,90],[336,339,90],[371,348,90],[408,355,86],[440,354,82],[462,326,80],[480,294,60]])});
  return casco({...g,vincos:[[seq('s',0,5),1.7],[seq('b',0,10),2],[['c10','s10'],.5]],nivel:4,espelha:true,aba:3,fio:0,fora:p=>[0,p[1]-700,p[2]]});
}
export function alca(){
  const g=linhas({o:linha('A',[[231,298,182],[216,290,194],[199,281,197],[170,270,191],[136,259.5,178],[103,251,163]]),i:linha('A',[[233,293,172],[217,279,172],[199,270,171],[170,262.5,163],[136,254.5,152],[103,249.5,143]]),n:linha('A',[[229,297,162],[213,286,164],[196,276,162],[168,267,154],[135,257.5,145],[104,250.5,140]]),u:linha('A',[[229,300,172],[212,295,182],[194,286,183],[166,274,177],[134,262.5,166],[104,252,152]])},true);
  const a=casco({...g,vincos:[[seq('o',0,5),1.6],[seq('i',0,5),1.6],[seq('n',0,5),1],[seq('u',0,5),1.4]],nivel:3,aba:0,fio:0,fora:p=>[0,p[1]-(p[2]>160?858:880),0]});
  /* pé largo que dobra para dentro e entra embaixo do banco, por cima da rabeta */
  const pe=[[172,204,284,231,297.5,5],[162,203,284,232,299,6],[148,200,285,233,300,6],[136,197,285,234,301,6],[120,194,287,236,304,6]].map(([z,u0,v0,u1,v1,e])=>[A(u0,v0,z),A(u1,v1,z),e]),nP=[0,1,2,3,4],cv=f=>curva(nP.map(i=>[i/4,f(pe[i])])),
    X0=cv(p=>p[0][0]),X1=cv(p=>p[1][0]),Y0=cv(p=>p[0][1]),Y1=cv(p=>p[1][1]),Z=cv(p=>p[0][2]),E=cv(p=>p[2]);
  a.junta(grade((q,g)=>{const c=Math.cos(g*TAU),n=Math.sin(g*TAU),k=(1+Math.sign(c)*Math.abs(c)**.8)/2;return [mix(X0(q),X1(q),k),mix(Y0(q),Y1(q),k)+E(q)*Math.sign(n)*Math.abs(n)**.8,Z(q)]},24,40));
  return a;
}
/* Lanterna em gota: contorno visto de trás [distância do meio em mm, posição de cima (0) para baixo (1)] e a linha dela na foto lateral */
const LANT=[[0,0],[38,0],[57,.17],[76,.42],[61,.7],[33,.94],[0,1]],MOLD=[[0,-.2],[50,-.2],[73,.02],[92,.42],[77,.8],[44,1.1],[0,1.16]];
const linhaL=(()=>{const l=[[-.22,82,248],[0,96,261],[.4,113,277.5],[1,133,302],[1.16,139,311]].map(([t,u,v])=>[t,...A(u,v,0)]);const X=curva(l.map(p=>[p[0],p[1]])),Y=curva(l.map(p=>[p[0],p[2]]));return (z,t)=>[X(t),Y(t),z]})();
export function traseira(add){
  const pt=(l,a)=>{const q=a*(l.length-1),i=Math.min(l.length-2,Math.floor(q)),f=q-i,g=k=>curva(l.map((p,j)=>[j,p[k]])),P=[g(0)(q),g(1)(q)],R=[mix(l[i][0],l[i+1][0],f),mix(l[i][1],l[i+1][1],f)],w=Math.max(0,1-Math.abs(q-3));return [mix(P[0],R[0],w),mix(P[1],R[1],w)]},contL=Array.from({length:73},(_,i)=>pt(LANT,i/72)),volta=[...contL,...contL.slice(1,-1).reverse().map(([z,t])=>[-z,t])];
  /* o fundo tem o desenho de colmeia dos refletores, que aparece através da lente */
  const favo=(z,y)=>{const q=.62,h=Math.cos(q*z)+Math.cos(q*(z/2+y*.866))+Math.cos(q*(z/2-y*.866));return 1.1*h};
  const L=(k,f,d=0,ns=20)=>grade((s,v)=>{const [z,t]=volta[Math.round(v*volta.length)%volta.length],Z=z*s*k,T=mix(.42,t,s*k),p=linhaL(Z,T);return [p[0]-f*24*(1-s**2.6)-(d?favo(p[2],T*105)*(1-s**8):0),p[1]-f*3*(1-s**2.6),p[2]]},ns,volta.length);
  add('lanterna_fundo','fundo_vermelho',L(.95,.3,1,60),40);add('lanterna_lente','lente_vermelha',L(1,1),60);
  /* moldura preta em volta da lanterna, com os dois lados que seguem por baixo da rabeta até a frente */
  const w=(u,v,z)=>A(u,v,z),e=LANT.map(([z,t])=>linhaL(z,t)),m=MOLD.map(([z,t])=>linhaL(z,t)),d=LANT.map(([z,t])=>{const p=linhaL(z*.97,mix(.42,t,.97));return [p[0]+14,p[1]-4,p[2]]});
  add('moldura_lanterna','fosco',casco({...linhas({d,e,m}),vincos:[[seq('e',0,6),2.5],[seq('m',0,6),1.4]],cantos:{e3:2,d3:2,m3:1.5},nivel:3,espelha:true,aba:8,fora:()=>[-1,-.4,0]}),34);
  for(const s of [1,-1]){const q=casco({...linhas({h:[w(94,252,62),w(107,256.5,80),w(121,264,97),w(145,284,109),w(180,303,125),w(206,321,139),w(228,339,149),w(241,353,151)],k:[m[1],m[2],m[3],m[4],m[5],w(162,316,74),w(196,330,104),w(222,341,130)],n:[m[1],m[2],m[3],m[4],m[5],w(152,314,50),w(188,329,62),w(216,342,90)].map((p,i)=>i<5?[p[0]+12,p[1]-3,p[2]-7]:p)}),vincos:[[seq('k',0,7),1.8]],cantos:{h0:9,h7:9,k7:9,n7:9,n0:9,k0:3},nivel:3,aba:4,fora});add('carcaca'+s,'fosco',s>0?q:q.espelhada(),34)}
  add('miolo_rabeta','preto_fosco',placa(linha('A',[[122,264,0],[146,256,0],[235,300,0],[320,330,0],[340,345,0],[300,352,0],[240,345,0],[190,326,0],[145,308,0],[134,290,0]]).map(p=>[p[0],p[1]]),-52,52,{ch:12}),40);
  /* braço da placa, bloco do refletor, chapa que desce e placa */
  const xy=l=>linha('A',l.map(([u,v])=>[u,v,0])).map((p,i)=>l[i][2]?[p[0],p[1],1]:[p[0],p[1]]);
  add('suporte_placa','preto',J(placa(contorno(xy([[70,323,1],[88,321.5],[137,311],[156,312],[190,327,1],[178,331],[140,333,1],[126,341],[114,350],[96,351],[84,342],[71,341,1]]),8),-50,50,{passo:9,ch:7}),
    casco({...linhas({a:linha('A',[[94,350,0],[82,376,0],[68,405,0],[51,443,0]]),b:linha('A',[[95,350,38],[83,376,36],[69,405,30],[52,443,12]]),d:linha('A',[[106,348,76],[94,370,74],[80,398,40],[58,438,20]]),e:linha('A',[[124,344,64],[110,362,60],[90,395,34],[61,437,14]])}),vincos:[[seq('b',0,3),1.4],[seq('d',0,3),1]],nivel:3,espelha:true,aba:8,fora:()=>[-1,0,0]}),
    placa(contorno(xy([[218,339],[228,341],[227,357],[215,356]]),4),88,120,{ch:3})),38);
  add('refletor_tras','lente_vermelha',caixa([A(69,332,0)[0]-1,A(69,332,0)[1],0],[5,26,92],1.6),30);
  const o=A(92,350,0),pl=(x,y,z)=>{const d=[-.43,-.9],k=[-.9,.43];return [o[0]+d[0]*y+k[0]*z,o[1]+d[1]*y+k[1]*z,x]};
  add('placa','placa',placa([[-99,8,1],[99,8,1],[99,176,1],[-99,176,1]],12,14,{passo:99,ch:.6}).move(p=>pl(...p)),30);
  add('placa_verso','preto',placa([[-99,8,1],[99,8,1],[99,176,1],[-99,176,1]],9,12,{passo:99,ch:.6}).move(p=>pl(...p)),30);
  for(const s of [1,-1]){for(const y of [2,46])add('paraf_placa'+s+y,'zinco',parafuso(pl(50*s,y,14),[-.9,.43,0],5,4));
    add('gancho'+s,'preto_brilho',tubo(linha('A',[[300,360,118*s],[301,371,146*s],[306,376,156*s],[311,370,158*s],[309,361,156*s]]),4,{lados:10,passo:4}))}
}
const PISCA_D=[1078,964,190];
export function piscas(add){
  const T=A(100,338.5,122);
  for(const [n,c,d,e] of [['diant',PISCA_D,1,1.06],['tras',T,-1,1]])for(const s of [1,-1]){const p=pisca(c,s,d,e),cx=c[0]-d*4;
    add(`pisca_${n}${s}`,'preto',J(p.cor,n==='diant'?J(cil([FURO[0],FURO[1],s*128],[FURO[0]+3,FURO[1],s*160],23.5,36,22),cil([FURO[0]+3,FURO[1],s*158],[cx,c[1],s*(c[2]+3)],21,32,17)):cil([cx,c[1],s*40],[cx,c[1],s*(c[2]+3)],17,28,15)),44);
    add(`pisca_fundo_${n}${s}`,'refletor_pisca',p.fundo,12);add(`pisca_lente_${n}${s}`,'vidro',p.len,60);add(`pisca_lamp_${n}${s}`,'bulbo',p.lamp)}
}
/* Para-lama aberto como o tanque: v = 500 no meio de cima e cresce para o lado direito */
export const uvPara=([x,y,z])=>[x,500+200*Math.atan2(z,y-470)];
/* Painel preto que fecha o recorte da lateral do farol, por dentro */
function painelFarol(add){for(const s of [1,-1])add('painel_farol'+s,'plastico',placa([[2064,1000],[2120,985],[2200,1050],[2205,1115],[2135,1140],[2112,1112],[2085,1055]].map(([u,v])=>naFoto('c',u,v,100).slice(0,2)),-2,2,{passo:12,ch:1}).move(p=>[p[0],p[1],s*(p[2]+100-(p[0]-1040)*.12)]),30)}
export function restoTitan2016(solta){const o=[],add=(id,mat,q,a)=>o.push(solta('r_'+id,mat,q,a));
  bocal(add);farol(add);painelFarol(add);painel160(add,{bolha:bolha()});piscas(add);traseira(add);add('banco','banco',banco(),60);for(const s of [1,-1]){add('furo_caixa'+s,'furo',s>0?furoCaixa():furoCaixa().espelhada());{const p=A(518.8,419.5,171);add('paraf_caixa'+s,'zinco',allen([p[0],p[1],s*(naChapa(tampaB(),p)+.2)],[0,0,s],4.2))}add('alca'+s,'alca',s>0?alca():alca().espelhada(),44);add('janela_rabeta'+s,'fosco',s>0?janelaRabeta():janelaRabeta().espelhada(),25)}return o}
export function plasticosTitan2016({poe,par}){
  const tq=tanque();poe('tanque','tanque',tq.corpo,60);poe('tampa_tanque','aco_escovado',aroBocal(),34);
  par('aba','pintura',abaExterna(),40);par('aba_interna','fosco',abaInterna(),34);
  par('tampa_lateral','lateral',tampaLateralA(),20);par('tampa_lateral_b','textura_cg2',tampaB(),20);par('paraf_lateral','inox',allen([459,443,177],[0,0,1],7));
  par('rabeta','rabeta',rabeta(),40);poe('rabeta_central','fosco',rabetaCentral(),40);const pl=paralama();pl.uv=pl.v.map(uvPara);poe('paralama_dianteiro','pintura2',pl,46);
  par('lateral_farol','bico',lateralFarol(),34);poe('bolha','fosco',bolha(),40);poe('aranha','fosco',aranha(),36);
}
