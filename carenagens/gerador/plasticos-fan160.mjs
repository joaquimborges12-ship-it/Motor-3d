// Carenagens e tanque da CG 160 Fan de 2022 a 2024, mais o que fica junto delas (farol, painel, banco, alças, lanterna, piscas).
// Cada peça é uma gaiola de pontos em mm (casco.mjs), com o lado direito medido no cruzamento de três fotos oficiais (P, N e K em fotocg.mjs). O farol, o para-lama e o painel são os mesmos da Titan.
import {casco} from './casco.mjs';
import {allen,caixa,campo,cil,circulo,contorno,curva,grade,lim,Malha,mix,painel,placa,soma,suave,sub,torno,tubo,uni} from './geo.mjs';
import {linhas,seq,uvLado,naChapa,cunha,fura,paralama,banco,traseira,farol,molduraLente,naFrenteDoVidro,SOBE,painel160} from './plasticos-titan160.mjs';
import {uvPara} from './plasticos-titan160-2016.mjs';
const J=(...l)=>{const m=new Malha();l.forEach(x=>m.junta(x));return m},fora=p=>[0,0,p[2]>=0?1:-1];

/* ---------- Tanque ---------- */
/* alto: a linha do meio de cima, achada pelo contorno do tanque em duas fotos tiradas de um ponto mais alto (I e CG) */
export function tanqueFan(alto=false,aba22=true){
  const g=linhas({
    c:[[440,815,0],[488,858,0],[540,906,0],[600,940,0],[660,960,0],[722,964,0],[795,956,0],[850,938,0],[884,893,0],[920,855,0]],
    p:[[446,814,44],[490,852,64],[542,898,76],[600,933,80],[660,953,80],[724,956,75],[795,948,74],[846,934,70],[886,890,52],[926,853,48]],
    h:[[452,800,96],[492,844,118],[544,888,132],[600,914,133],[652,906,128],[706,911,114],[778,900,104],[848,885,101],[898,832,95],[940,806,88]],
    s:[[450,777,110],[498,822,136],[548,862,149],[594,891,156],[652,899,160],[720,890,174],[790,879,190],[850,860,196],[912,831,193],[950,800,122]],
    b:[[428,735,118],[486,752,136],[540,790,154],[590,825,162],[660,826,166],[725,812,166],[790,770,168],[845,745,168],[900,745,130],[935,750,100]],
    k:[[416,688,130],[468,682,132],[512,697,138],[556,716,139],[605,738,146],[658,753,150],[725,738,146],[785,726,148],[840,730,165],[905,722,110]],
    l:[[402,673,120],[461,662,146],[508,679,147],[556,698,141],[600,716,141],[650,734,137],[712,718,136],[770,706,126],[840,705,120],[905,705,90]],
    u:[[404,668,84],[461,656,96],[508,670,100],[556,689,104],[600,707,104],[650,725,104],[712,710,102],[770,700,98],[840,698,84],[900,698,70]]});
  if(alto){[0,6,8,9,12,11,8,3,2,0].forEach((d,i)=>{g.pontos['c'+i][1]+=d;g.pontos['p'+i][1]+=d*.45});}
  if(!aba22){const q=g.pontos;q.c9=[944,884,0];q.p9=[942,874,38];q.h9=[936,828,76]}
  if(!aba22)[[720,886,164],[790,874,166],[850,850,165],[905,815,148],[945,790,108]].forEach((p,i)=>g.pontos['s'+(i+5)]=p); /* na de 2016 a aba entra por cima do tanque, sem a prateleira larga */
  /* cova que entra no tanque no alto do rasgo preto, com a crista arredondada em volta */
  if(aba22){
    Object.assign(g.pontos,{r1:[636,890,163],r2:[646,858,171],r3:[676,836,173],o1:[674,876,132],o2:[702,850,140]});
    const tira=['s3s4b4b3','s4s5b5b4'].map(k=>k.match(/../g).sort().join());g.faces=g.faces.filter(f=>!tira.includes([...f].sort().join())).concat([['s3','s4','r1'],['s3','r1','r2','b3'],['b3','r2','r3','b4'],['s4','o1','r1'],['r1','o1','r2'],['r2','o1','o2','r3'],['s4','s5','o2','o1'],['s5','b5','o2'],['o2','b5','r3'],['r3','b5','b4']]);
  }
  const corpo=casco({...g,vincos:[...(aba22?[[['r1','r2','r3'],1.4]]:[]),[seq('k',0,8),2.4],[seq('l',0,9),2],[seq('p',3,7),2.4],...(aba22?[[seq('h',4,7),3.2],[['h7','h8'],1.2],[seq('s',4,7),1.6]]:[[seq('h',3,8),4],[seq('s',3,9),4]])],nivel:3,espelha:true,aba:4,fio:0,fora:p=>[p[0]-670,p[1]-800,p[2]]});
  return {corpo,tampa:bocal(alto?[784,962,0]:[790,954,0],uni([.14,1,0]))};
}
/* Bocal: aro de metal largo com seis parafusos, tampa cinza com o relevo da chave */
export function bocal(c,d){
  const e=[d[1],-d[0],0],P=(x,z,h)=>{const q=soma(soma(c,d,h),e,x);return [q[0],q[1],z]};
  return {aro:J(torno(c,d,[[33,-8],[33,2.2],[34,3],[44.5,3],[47,2],[48,.4],[48,-14]],64),...circulo(0,0,40.5,6,.52).map(([x,z])=>torno(P(x,z,2.8),d,[[3.6,0],[3.6,1],[2.6,1.5],[0,1.5]],14))),
    tampa:J(torno(c,d,[[0,3.4],[14,3.4],[27,3],[31,1.8],[32.6,.4]],56),placa([[-9,-27,1],[9,-27,1],[10,-9],[17,0],[10,9],[9,27,1],[-9,27,1],[-13,9],[-13,-9]],0,1.6,{ch:.6}).move(([x,z,h])=>P(x,z,3+h)))};
}

/* ---------- Aba do tanque: uma peça só, com a chapa quase plana, a borda de trás virada para dentro e a ponta de baixo ---------- */
/* Cantos medidos na foto de três quartos de estúdio, com a largura cruzada nas outras: friso de cima (K), dobra macia do meio (M), vinco firme do bico até a ponta da frente (L) */
export function abaFan(){
  const P={t:[713,883,188],T0:[746,888,196],T1:[792,885,201],T2:[840,871,204],T3:[887,851,205],T4:[932,830,205],T5:[976,810,203],T6:[1012,796,200],T7:[1021,786,197],K0:[760,881,203],K1:[799,880,207],K2:[844,866,210],K3:[890,846,212],K4:[936,826,212],K5:[979,806,209],K6:[1013,789,204],
    f1:[1036,748,206],f2:[1058,709,202],f3:[1079,679,194],h:[1101,667,186],M0:[770,863,208],M1:[819,838,217],M2:[867,814,223],M3:[911,794,224],M4:[957,774,222],M5:[999,758,215],L0:[900,721,219],L1:[940,710,219],L2:[982,695,214],L3:[1022,680,207],L4:[1050,669,198],
    E0:[719,871,191],E1:[748,851,203],E2:[807,805,214],E3:[852,764,219],n:[829,698,190],b0:[858,682,186],b1:[910,666,186],b2:[973,655,184],b3:[1022,651,181],b4:[1056,652,180]};
  return casco({pontos:P,faces:[['t','T0','K0'],...[0,1,2,3,4,5].map(j=>['T'+j,'T'+(j+1),'K'+(j+1),'K'+j]),['T6','T7','K6'],['t','K0','M0','E0'],...[0,1,2,3,4].map(j=>['K'+j,'K'+(j+1),'M'+(j+1),'M'+j]),['K5','K6','f1','M5'],['K6','T7','f1'],
    ['E0','M0','E1'],['M0','M1','E2','E1'],['M1','M2','E3','E2'],['M2','M3','L0','E3'],['M3','M4','L1','L0'],['M4','M5','L2','L1'],['M5','L3','L2'],['M5','f1','f2','L3'],['L3','f2','f3','L4'],['n','L0','L1','b0'],['b0','L1','L2','b1'],['b1','L2','L3','b2'],['b2','L3','L4','b3'],['L4','f3','h','b4'],['L4','b4','b3']],
    vincos:[[['t','K0','K1','K2','K3','K4','K5','K6','T7'],3.4],[['M1','M2','M3','M4','M5'],.7],[['n','L0'],3],[['L0','L1','L2','L3','L4','f3'],3],[['L4','h'],2]],cantos:{t:1.5,n:9,h:9,L0:4,E3:2,T7:6,f3:3},nivel:4,aba:6,fora,uv:uvLado});
}
/* Parte preta: o fundo do vão entre o tanque e a aba, a asa por baixo dela e o respiro da frente */
export function abaInternaFan(){
  const G=[[676,882,172],[700,858,177],[728,832,180],[763,801,181],[798,769,180],[825,745,177],[847,727,173]],E=[[712,868,182],[744,861,190],[767,841,193],[789,821,195],[819,793,197],[847,766,197],[878,732,195]],P={},F=[];
  G.forEach((p,i)=>{P['g'+i]=p;P['e'+i]=E[i];P['d'+i]=[mix(p[0],E[i][0],.5),mix(p[1],E[i][1],.5),i?p[2]-1:p[2]+4]});
  for(let i=0;i<6;i++)F.push(['g'+i,'g'+(i+1),'d'+(i+1),'d'+i],['d'+i,'d'+(i+1),'e'+(i+1),'e'+i]);
  Object.assign(P,{a1:[795,722,160],a0:[758,709,152],x1:[812,699,176],x2:[836,692,180],y1:[856,680,168],y2:[892,667,159],y3:[938,658,150],y4:[990,653,148],w1:[823,648,132],w2:[870,632,140],w3:[919,618,146],w4:[948,636,150],w5:[985,644,140]});
  F.push(['g6','d6','x1','a1'],['d6','e6','x2','x1'],['a1','x1','a0'],['a0','x1','w1'],['x1','x2','y1','w1'],['y1','y2','w2','w1'],['y2','y3','w3','w2'],['y3','y4','w4','w3'],['y4','w5','w4']);
  const a=casco({pontos:P,faces:F,vincos:[[['a1','x1','w1'],.6],[['d6','x1'],1]],cantos:{a0:9,g0:9,w1:3,w3:4,w5:9,x1:1},nivel:3,aba:7,fora});
  /* painel da frente: acompanha a borda da aba, passa um pouco dela para a frente e tem um rebaixo liso com três nervuras curtas; depois a parede que fecha a aba até o tanque */
  const o=[[1021,787,197],[1035,743,201],[1053,710,196],[1069,685,187],[1084,668,172]],k=[[1034,784,183],[1049,741,187],[1066,708,183],[1081,683,175],[1090,667,166]],n=[[1024,779,152],[1037,742,155],[1053,709,154],[1068,685,154],[1082,666,157]],f=[[850,756,130],[858,728,130],[868,700,130],[885,675,132],[930,655,144]],at=(l,q)=>[0,1,2].map(k=>curva(l.map((p,j)=>[j,p[k]]))(q)),ra=(v,a,b)=>{const t=lim((v-a)/(b-a));return t*t*(3-2*t)};
  a.junta(grade((s,t)=>{const p=at(o,4*s),r=at(k,4*s);return [0,1,2].map(i=>mix(p[i],r[i],t))},40,4));
  a.junta(grade((s,t)=>{const p=at(k,4*s),r=at(n,4*s),d=ra(s,.08,.13)*ra(s,.9,.85)*ra(t,.1,.17)*ra(t,.86,.79),b=Math.max(...[.3,.46,.62].map(c=>1-ra(Math.abs(s-c),.008,.02)))*ra(t,.55,.35);return [mix(p[0],r[0],t)-9*d*(1-.25*b),mix(p[1],r[1],t)-3*d,mix(p[2],r[2],t)]},120,40));
  a.junta(grade((s,t)=>{const p=at(n,4*s),r=at(f,4*s);return [0,1,2].map(i=>mix(p[i],r[i],t))},16,8));
  /* forro que sobe do painel até a beira do tanque, por baixo da aba */
  a.junta(grade((s,t)=>[0,1,2].map(i=>mix(mix([1022,789,196][i],[990,782,140][i],s),mix([898,833,192][i],[925,800,104][i],s),t)),10,14));
  /* fecha a fresta entre a asa preta e a ponta da tampa lateral */
  a.junta(grade((s,t)=>[mix(mix(728,800,s),mix(790,850,s),t),mix(706,640,t),130],6,6));
  return a;
}

/* ---------- Tampa lateral: peça única, do amortecedor até embaixo do tanque ---------- */
/* de2016: braço de face chata com a quina viva junto do tanque e três lâminas compridas no rebaixo; a moldura do vão vai à parte, porque muda em 2018 */
export function tampaFan(de2016=false){
  const P={r0:[243,685,144],ra:[330,656,158],rb:[420,626,170],r2:[513,596,177],u1:[330,672,140],u2:[400,661,141],t1:[469,656,143],
    A1:[559,689,143],A2:[628,716,141],A3:[652,723,140],A4:[713,704,140],A5:[762,697,141],M1:[560,652,170],M2:[625,688,163],M3:[655,700,158],M4:[706,690,152],M5:[792,676,146],
    c:[527,591,172],B2:[586,624,176],B3:[639,651,164],B4:[700,671,152],B5:[822,652,144],
    q0:[250,648,144],k0:[299,605,154],k1:[347,564,162],k2:[370,511,160],k3:[386,459,155],br:[398,437,159],m0:[440,424,163],fb:[481,411,162],f1:[508,527,166],g1:[420,560,171],g2:[500,556,174],g3:[430,500,169],g4:[485,500,169],
    i0:[295,599,143],i1:[342,559,148.5],i2:[365,507,146.5],q1:[266,600,143],q2:[300,546,143],S0:[251,640,112],S1:[254,575,107],S2:[258,520,106],S3:[348,474,124],S4:[396,428,136]};
  if(de2016){for(const [k,z] of Object.entries({u2:150,t1:159,A1:164,A2:158,A3:154,A4:149,A5:144}))P[k][2]=z;['t1','A1','A2','A3','A4','A5'].forEach((k,i)=>P['w'+i]=[P[k][0],P[k][1]+1,P[k][2]-26]);P.t1[2]=157}
  const F=[...(de2016?[0,1,2,3,4].map(i=>[['t1','A1','A2','A3','A4','A5'][i],'w'+i,'w'+(i+1),['t1','A1','A2','A3','A4','A5'][i+1]]):[]),['r0','u1','ra'],['u1','u2','rb','ra'],['u2','t1','r2','rb'],['t1','A1','M1','r2'],['A1','A2','M2','M1'],['A2','A3','M3','M2'],['A3','A4','M4','M3'],['A4','A5','M5','M4'],
    ['r2','M1','B2','c'],['M1','M2','B3','B2'],['M2','M3','B4','B3'],['M3','M4','B4'],['M4','M5','B5','B4'],
    ['r0','ra','k0','q0'],['ra','rb','g1','k0'],['k0','g1','k1'],['rb','r2','g2','g1'],['r2','c','f1','g2'],['k1','g1','g3','k2'],['g1','g2','g4','g3'],['g2','f1','g4'],['k2','g3','k3'],['k3','g3','m0','br'],['g3','g4','fb','m0'],['g4','f1','fb'],
    ['q0','k0','i0'],['k0','k1','i1','i0'],['k1','k2','i2','i1'],['k2','k3','i2'],['r0','q0','S0'],['q0','q1','S1','S0'],['q1','q2','S2','S1'],['q2','k3','S3','S2'],['k3','br','S4','S3']];
  const a=casco({pontos:P,faces:F,vincos:[...(de2016?[[['u2','t1','A1','A2','A3','A4','A5'],5]]:[]),[['r0','ra','rb'],4],[['rb','r2'],2.4],[['r2','M1'],1.6],[['c','B2','B3','B4','B5'],4],[['c','f1','fb'],4],[['q0','k0','k1','k2','k3','br'],4],[['q0','i0','i1','i2','k3'],4],[['q0','q1','q2','k3'],3]],cantos:{...(de2016?{w0:9,w5:9}:{}),r0:9,A5:9,B5:3,fb:3,br:3,S0:9,S2:4,S4:9,q0:2,k3:2,k1:.6,c:1},nivel:4,aba:6,fora,uv:uvLado});
  /* fundo do rebaixo de trás: chapa lisa com os dois frisos em relevo, ponta para fora e base na quina */
  a.junta(rebaixoTampa(P));
  if(de2016)return a;
  a.junta(molduraTampa());
  return a;
}

/* friso em relevo: nasce em ponta em A, cresce reto e acaba em B na quina da tampa; de um lado a rampa larga (l1), do outro a parede estreita (l2) */
export function friso(chapa,A,B,{alto=6,l1=9,l2=4,corte=0}={}){
  const m=new Malha(),d=Math.hypot(B[0]-A[0],B[1]-A[1]),e=[(B[0]-A[0])/d,(B[1]-A[1])/d],n=e[0]>0?[-e[1],e[0]]:[e[1],-e[0]],N=14;
  const p=(s,f,h)=>{const g=corte*f*s,x=A[0]+e[0]*(d*s+g)+n[0]*f*s,y=A[1]+e[1]*(d*s+g)+n[1]*f*s;return [x,y,naChapa(chapa,[x,y])+h]};
  const faixa=(a,b)=>{for(let i=0;i<N;i++){const q=[a(i/N),b(i/N),b((i+1)/N),a((i+1)/N)].map(k=>m.ponto(k,uvLado(k)));m.t.push([q[0],q[1],q[2]],[q[0],q[2],q[3]])}};
  const crista=s=>p(s,0,alto*Math.min(1,s*1.15)+.1),cima=s=>p(s,l1,-.8*(1-s)-.2),baixo=s=>p(s,-l2,-.2);
  faixa(baixo,crista);faixa(crista,cima);const q=[baixo(1),crista(1),cima(1)].map(k=>m.ponto(k));m.t.push([q[0],q[2],q[1]],[q[0],q[1],q[2]]);
  return m;
}
function rebaixoTampa(P){
  const z=campo(['q0','i0','i1','i2','k3','q1','q2'].map(k=>P[k]),.01),v=k=>[P[k][0],P[k][1],1],l=k=>[P[k][0],P[k][1]];
  const m=painel({borda:[v('q0'),l('i0'),l('i1'),l('i2'),v('k3'),l('q2'),l('q1')],P:(x,y)=>[x,y,z(x,y)],h:4,dobra:.5,mm:1,aba:4,uv:(x,y)=>uvLado([x,y])}),f=new Malha();
  for(const [a,b] of [[[276,606],[345,567]],[[304,556],[367,512]]])f.junta(friso(m,a,b,{alto:8,l1:11}));
  return m.junta(f);
}

/* Moldura que contorna o vão do motor: faixa brilhante inclinada, um filete, o segundo degrau e a parede que some atrás da caixa de ar */
export function molduraTampa(chata=false){
  const C=[[482,414,160],[495,470,163],[508,527,165],[514,560,168],[527,590,171],[553,606,174],[586,624,175],[639,651,163],[668,663,156],[700,671,151],[760,663,147],[822,652,143]],L=chata?[12,22,27,28,28,28,28,28,28,25,18,11]:[15,16,17,17,18,18,18,19,20,18,13,8];
  const ac=[0];for(let i=1;i<C.length;i++)ac.push(ac[i-1]+Math.hypot(C[i][0]-C[i-1][0],C[i][1]-C[i-1][1]));
  const T=ac.at(-1),eixo=[0,1,2].map(k=>curva(C.map((p,i)=>[ac[i],p[k]]))),la=curva(L.map((l,i)=>[ac[i],l])),perfil=chata?[[-.12,-3],[0,-.8],[.04,-1.2],[.36,-6.4],[.4,-7,4.5],[.78,-13.4,4.5],[.82,-14],[1,-17],[1.06,-19],[1.08,-70]]:[[-.2,-2.5],[.05,-1.2],[.5,-9],[.54,-9.6],[.58,-8],[.63,-8.4],[.66,-16],[.95,-18],[1,-20],[1.02,-70]];
  /* em 2016 a moldura tem dois rasgos rasos: um ao longo do braço e um embaixo, ao lado do parafuso */
  const rasgo=q=>{const t=q/T;return Math.max(suave(.05,.065,t)*(1-suave(.34,.355,t)),suave(.47,.485,t)*(1-suave(.74,.76,t)))};
  const linha=(q,[f,h0,fd=0])=>{const h=h0-fd*rasgo(q),e=1,a=[0,1].map(k=>eixo[k](Math.max(0,q-e))),b=[0,1].map(k=>eixo[k](Math.min(T,q+e))),d=Math.hypot(b[0]-a[0],b[1]-a[1]),l=la(q),k=l/18;return [eixo[0](q)+(b[1]-a[1])/d*f*l,eixo[1](q)-(b[0]-a[0])/d*f*l,eixo[2](q)+(h<-60?-60:h*(chata?1:Math.max(.5,k)))]},m=new Malha();
  for(let i=0;i<perfil.length-1;i++)m.junta(grade((u,v)=>linha(u*T,[0,1,2].map(k=>mix(perfil[i][k]||0,perfil[i+1][k]||0,v))),chata?220:90,i===1?3:1));
  return m;
}

/* Painel preto facetado entre a tampa lateral e o cilindro, com o furo de quatro cantos */
export function caixaArFan(){
  const a=[[540,586,171],[604,621,160],[617,625,149],[625,623,139],[656,637,131],[676,640,106]],b=[[523,512,175],[614,556,168],[630,557,155],[635,556,138],[649,560,127],[668,562,104]],x=casco({...linhas({t:a.map(p=>[p[0]-3,p[1]+20,p[2]-20]),a,b,c:b.map(p=>[p[0]+3,p[1]-15,p[2]-14]),d:b.map((p,i)=>[p[0]+6,p[1]-[24,38,38,36,26,18][i],p[2]-[52,48,40,34,30,40][i]]),e:b.map((p,i)=>[p[0]+4,p[1]-[24,38,38,36,26,18][i]+8,40])}),vincos:[[seq('a',0,5),5],[seq('b',0,5),5],[seq('c',0,5),5],[seq('d',0,5),3],...[1,2,3,4].flatMap(i=>[[['a'+i,'b'+i],6],[['b'+i,'c'+i],4]])],cantos:{a0:1.5,b0:2},nivel:3,aba:10,fora});
  const l=[[556,584],[591,574],[590,558],[571,545]].map(p=>[...p,naChapa(x,p)]),j=new Malha();l.forEach(p=>j.ponto([p[0],p[1],p[2]+.5]));j.t.push([0,3,2],[0,2,1]);
  /* parede clara do furo, do lado que recebe luz */
  const w=new Malha();[[577,578],[591,574],[590,558],[578,550]].forEach(p=>w.ponto([p[0],p[1],naChapa(x,p)+.9]));w.t.push([0,3,2],[0,2,1]);return {corpo:x,furo:j,parede:w};
}

/* ---------- Rabeta ---------- */
/* Cantos medidos na lateral de estúdio de 2022 e na traseira de 2016: o vinco de cima corre da ponta até o suporte da alça (R) e ali se abre em seta, com uma rampa estreita que desce até v2 */
export function rabetaFan(){
  const P={t:[-311,883,56],S1:[-230,868,90],S2:[-150,846,116],S3:[-78,822,142],S4:[-12,800,157],S5:[51,775,160],S6:[107,750,157],S7:[200,711,149],k1:[-235,849,82],k2:[-165,826,113],k3:[-82,799,147],k4:[-42,787,170],R:[-13,774,187],Rb:[23,765,177],k6:[100,738,167],k7:[186,701,156],
    v1:[5,757,186],vb:[39,721,164.5],v2:[66,672,161],w:[112,702,157],m:[120,679,156.5],e:[174,684,153],l0:[-288,861,62],l1:[-211,801,94],l2:[-160,772,114],l3:[-89,727,128],l4:[-30,698,137],l5:[29,665,147],l6:[56,662,152],lm:[115,667,150],l7:[175,672,147]};
  return casco({pontos:P,faces:[['t','S1','k1','l0'],['S1','S2','k2','k1'],['S2','S3','k3','k2'],['S3','S4','k4','k3'],['S4','R','k4'],['S4','S5','Rb','R'],['S5','S6','k6','Rb'],['S6','S7','k7','k6'],['l0','k1','l1'],['k1','k2','l2','l1'],['k2','k3','l3','l2'],['k3','k4','l4','l3'],['k4','R','v1','l4'],['l4','v1','v2','l5'],['v2','l6','l5'],['R','Rb','vb','v1'],['v1','vb','v2'],['Rb','k6','w','vb'],['vb','w','m','v2'],['k6','k7','e','w'],['w','e','m'],['v2','m','lm','l6'],['m','e','l7','lm']],
    vincos:[[['t','k1','k2','k3','k4','R','Rb','k6','k7'],5],[['R','v1','v2'],5],[['Rb','vb','v2'],5],[['v2','m','e','k7'],3.4]],cantos:{t:9,S7:9,l7:4,e:3,k7:4,v2:3,R:2},nivel:4,aba:6,fora,uv:uvLado});
}
export function rabetaCentralFan(){
  const g=linhas({c:[[-196,874,0],[-240,882,0],[-290,889,0],[-334,889,0]],a:[[-196,873,44],[-240,881,38],[-290,888,30],[-332,888,16]],b:[[-196,871,72],[-240,878,62],[-290,885,48],[-328,887,28]],e:[[-198,862,98],[-240,868,86],[-288,877,62],[-318,882,44]]});
  return casco({...g,vincos:[[seq('b',0,3),2]],cantos:{e3:3},nivel:3,espelha:true,meio:.4,aba:5,fora:()=>[0,1,0]});
}

/* ---------- Frente ---------- */
const FURO=[1061,946,136];
export function lateralFarolFan(){
  const P={A:[971,989,133],B:[1018,1000,118],v2:[1054,986,116],v3:[1087,969,112],v4:[1113,950,108],v5:[1136,926,104],v6:[1152,905,102],C:[1167,887,100],G:[1151,885,114],k1:[1008,975,139],k2:[1045,962,144],k3:[1084,940,142],k4:[1111,917,136],k5:[1131,900,126],
    r9:[977,975,131],r8:[984,956,126],r7:[997,933,124],r6:[1018,917,128],r5:[1051,902,134],r4:[1082,892,133],r3:[1107,873,126],r2:[1129,857,117],r1:[1134,835,110],g1:[1164,859,107],g2:[1175,830,97],g3:[1186,800,80],g4:[1195,781,69],g5:[1207,767,55],E:[1212,762,44],
    b1:[1202,757,46],b2:[1186,757,62],b3:[1161,768,81],b4:[1128,797,96],D:[1096,822,103],F:[1134,819,101],h1:[1159,804,96.5],h2:[1184,783,84]};
  const a=casco({pontos:P,faces:[['A','B','k1'],['B','v2','k2','k1'],['v2','v3','k3','k2'],['v3','v4','k4','k3'],['v4','v5','k5','k4'],['v5','v6','G','k5'],['v6','C','G'],['A','k1','r8','r9'],['k1','k2','r7','r8'],['k2','r6','r7'],['k2','k3','r5','r6'],['k3','k4','r4','r5'],['k4','k5','r3','r4'],['k5','G','r2','r3'],['G','g1','r1','r2'],
    ['g1','g2','F','r1'],['g2','g3','h1','F'],['g3','g4','h2','h1'],['g4','g5','h2'],['D','F','h1','b4'],['b4','h1','h2','b3'],['h2','g5','b2','b3'],['g5','E','b1','b2']],
    vincos:[[['k3','k4','k5','G'],1.5],[['F','h1','h2','g5','E'],4],[['A','k1','k2'],.6]],cantos:{A:9,C:9,G:3,D:9,E:9,F:3,r2:1,r9:3,b1:1},nivel:4,aba:6,fora,uv:uvLado});
  return fura(a,FURO,24.5,9);
}
/* Na Fan e na Start de 2022 o vidro sobe mais deitado: recua até 10 mm na borda de cima (s = -1 desfaz) */
const recua=(m,s=1)=>m.move(p=>{const t=lim((p[1]-845)/85);return [p[0]-s*10*t*t*(3-2*t),p[1],p[2]]});
export function bolhaFan(){
  const g=linhas({c:[[1065,1063,0],[1095,1045,0],[1124,1022,0],[1146,994,0],[1176,956,0],[1196,924,0]],a:[[1064,1061,38],[1091,1031,36],[1117,1006,34],[1136,982,30],[1157,956,26],[1191,926,20]],b:[[1067,1049,58],[1092,1029,55],[1114,1007,51],[1130,987,45],[1149,965,38],[1178,932,40]],
    d:[[1058,1028,94],[1082,1015,90],[1098,1004,86],[1114,985,81],[1131,966,76],[1147,945,78]],e:[[1026,1004,117],[1050,995,116],[1072,985,115],[1092,971,111],[1108,959,107],[1120,948,102]]});
  const m=casco({...g,vincos:[[seq('d',0,4),1.6]],cantos:{c0:1,c5:3,e0:9,e5:9,d0:2,b0:3},nivel:5,espelha:true,meio:1,aba:5,fora:()=>[1,1,0]});
  /* desenho da chapa, em fração da largura (w) e da altura (v: 0 na borda de cima, 1 na de baixo): escudo largo que afina embaixo, degrau dos lados e o rebaixo em V no meio */
  const alto=curva([[0,1063],[38,1061],[58,1049],[94,1028],[104,1008]]),pe=curva([[0,917],[20,920],[40,930],[78,945],[105,952]]),n=uni([.66,.75,0]),ra=lim;
  const E=curva([[0,.52],[.2,.55],[.34,.55],[.47,.5],[.6,.41],[.68,.33],[.74,.22],[.765,.1],[.775,0]]),B=curva([[0,4],[.25,5.5],[.5,10],[.68,8],[.8,5]]),D=curva([[.5,.64],[.7,.5],[.86,.38],[1,.3]]),S=curva([[.4,.34],[.5,.29],[.62,.275],[.75,.25],[.85,.23]]);
  return recua(naFrenteDoVidro(recua(m.move(p=>{const z=Math.abs(p[2]),w=z/106,v=lim((alto(Math.min(z,104))-p[1])/(alto(Math.min(z,104))-pe(Math.min(z,105))));
    const g=Math.hypot(1,(E(Math.min(.775,v+.004))-E(Math.max(0,Math.min(.767,v-.004))))/.008*106/125),e=ra((((v>.775?-(v-.775)*g*1.18:E(v))-w)*106/g+B(v)*.5)/B(v)),l=ra(((w<.5?.66:D(w))-v)/.075)*.5,c=.435-.1*w,f=ra((v-c)/.075)*ra((S(Math.max(.4,v))-w)*106/5.5)*ra((.8-v)/.06);
    return soma(p,n,Math.max(6*e,6*l)-f*mix(5,4,lim((v-.5)/.25)))}),-1),2,()=>.96),1);
}
/* Plástico preto de dentro: fecha o recorte de trás da lateral pintada e desce até o queixo, por baixo da lente */
export function fundoFarol(ressalto=0){
  const g=linhas({o:[[1002,940,112],[1050,908,119],[1084,890,117],[1108,868,109],[1128,838,98],[1136,810,85],[1142,780,76],[1174,764,60]],m:[[988,916,100],[1034,878,104],[1062,852,102],[1084,828,94],[1106,806,82],[1112,784,74],[1128,764,70],[1168,750,54]],n:[[976,892,76],[1016,852,80],[1040,820,80],[1060,792,76],[1080,768,70],[1098,752,64],[1116,742,56],[1160,744,48]]});
  if(ressalto)for(let i=0;i<7;i++){const f=ressalto*[.4,.8,1,1,1,.9,.5][i];g.pontos['m'+i][2]+=f;g.pontos['o'+i][2]-=f*.5} /* só na Start: a chapa entra embaixo da lateral e volta num vinco */
  Object.assign(g.pontos,{t0:[1213,760,0],t1:[1207,760,30],t2:[1192,760,48],f0:[1207,750,0],f1:[1200,749,24],f2:[1184,747,42],q0:[1112,741,0],q1:[1113,741,30]});
  g.faces.push(['t0','t1','f1','f0'],['t1','t2','f2','f1'],['t2','o7','m7','f2'],['f2','m7','n7'],['f0','f1','q1','q0'],['f1','f2','n7','q1'],['q1','n7','n6']);
  return casco({...g,vincos:[[['f0','f1','f2','n7','n6'],2],[['m6','m5','m4','m3'].concat(ressalto?['m2','m1']:[]),ressalto?3:1.4]],cantos:{n0:9,o0:9,n6:2,o7:3},nivel:3,espelha:true,aba:3,fora:()=>[0,-1,0]});
}
export const aranhaFan=()=>placa([[1004,997],[1040,946],[1046,906],[1070,866],[1072,822],[1086,787],[1100,790],[1104,860],[1096,930],[1084,976],[1046,999]],-76,76,{passo:10,ch:12});
/* Plástico preto que fecha o espaço entre a lateral pintada e o vidro: só aparece do bico para baixo, em triângulo */
export function vedaFarol(){
  const m=new Malha();for(const s of [1,-1]){const z=p=>[p[0],p[1],p[2]*s];m.junta(casco({...linhas({o:[[1104,950,100],[1140,900,102],[1156,862,101],[1167,830,90],[1178,800,74],[1190,780,62]].map(z),i:[[1106,947,98],[1132,912,97],[1160,876,90],[1182,840,79],[1190,804,71],[1200,780,62]].map(z)}),cantos:{o0:9,o5:9,i0:9,i5:9},nivel:3,aba:8,fora}))}return m;
}

/* ---------- O que não se toca ---------- */
export function alcaFan(){return J(tubo([[-30,776,112],[-33,788,134],[-38,808,164],[-46,828,182],[-60,840,188],[-84,846,185],[-118,854,168],[-150,860,147],[-172,861,130],[-186,850,114],[-190,836,98],[-184,822,84]],9.5,{lados:18,passo:5}),tubo([[-100,848,176],[-100,834,190]],3.2,{lados:10}),torno([-100,834,190],uni([-4,-16,6]),[[0,-1],[6,-1],[6,3],[0,4]],16))}
export function lanternaFan(add){
  /* forma medida em duas fotos de trás (estúdio da Fan 2016 e Start de 2023): seis lados com os cantos redondos, mais larga na altura do meio para baixo, e bojuda */
  const ALT=[873,781],U=[0,.05,.2,.4,.55,.64,.73,.86,.95,1],xc=curva(U.map((u,i)=>[u,[-325,-324,-317,-303,-290,-281,-271,-257,-248,-243][i]])),w=curva(U.map((u,i)=>[u,[29,37,48.5,58.5,65,67,62,41,24,11][i]]));
  const P=(s,v,k,x0)=>{const a=mix(-1,1,v),z=a*w(s)*k;return [xc(s)+z*z*.0092-8*Math.sin(Math.PI*Math.min(1,Math.max(0,s)))*(1-a*a)+x0,mix(ALT[0],ALT[1],s),z]};
  /* refletor em favos, como na foto de perto: cada favo é uma cuia rasa com a quina marcada */
  const favo=(y,z)=>{const r=6.4,q=z/(r*1.5),l=y/(r*1.732)-q/2;let m=1e9;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const a=Math.round(q)+i,b=Math.round(l)+j;m=Math.min(m,Math.hypot(z-a*r*1.5,y-(b+a/2)*r*1.732))}return m/r};
  add('lanterna_fundo','fundo_vermelho',grade((s,v)=>{const p=P(s,v,.95,13);const b=Math.max(Math.abs(mix(-1,1,v))/.66,(s-.5)/.34,(.5-s)/.42);return [p[0]-(b<1?3.4*favo(p[1],p[2])**2:1.6*Math.abs(Math.sin(b*17))),p[1],p[2]]},110,110),16);add('lanterna_lente','lente_lanterna',J(grade((s,v)=>P(s,v,1,0),28,32),...[0,1].map(v=>grade((s,k)=>{const p=P(s,v,1,0);return [p[0]+k*16,p[1],p[2]*(1-.04*k)]},28,1))),50);
  /* aro preto em volta da lente toda, um pouco saliente */
  {const n=24,V=[];for(let i=0;i<=n;i++)V.push(P(i/n,1,1,0));for(let i=1;i<16;i++)V.push(P(1,1-i/16,1,0));for(let i=0;i<=n;i++)V.push(P(1-i/n,0,1,0));for(let i=1;i<16;i++)V.push(P(0,i/16,1,0));
    const N=V.length,PF=[[-.6,5],[-.2,-1.6],[2.2,-3],[7.5,-1.5],[9,3],[9,20]],q=V.map((_,i)=>{let y=0,z=0;for(let k=-3;k<4;k++){y+=V[(i+k+N)%N][1];z+=V[(i+k+N)%N][2]}return [y/7,z/7]}),nr=q.map((_,i)=>{const a=q[(i+N-1)%N],b=q[(i+1)%N],e=[-(b[1]-a[1]),b[0]-a[0]],h=Math.hypot(...e)||1;return [e[0]/h,e[1]/h]});
    const aro=grade((s,t)=>{const i=Math.round(s*N)%N,k=Math.round(t*5),c=PF[k],o=V[i],sg=nr[i][0]*(o[1]-822)+nr[i][1]*o[2]<0?-1:1;return [o[0]+c[1],o[1]+nr[i][0]*sg*c[0],o[2]+nr[i][1]*sg*c[0]]},N,5);aro.t=aro.t.map(([a,b,c])=>[a,c,b]);add('aro_lanterna','preto_fosco',aro,40)}
  /* moldura preta e o corpo que segura a lanterna */
  add('corpo_lanterna','preto_fosco',casco({...linhas({a:[[-296,876,50],[-236,816,75],[-234,772,28]],b:[[-262,868,72],[-196,808,84],[-206,760,52]],c:[[-228,862,84],[-156,782,108],[-150,748,70]],d:[[-190,858,96],[-100,740,110],[-90,734,76]]}),vincos:[[['a0','a1','a2'],2],[['a1','b1','c1','d1'],1.2]],cantos:{a0:9,a1:2,a2:3},nivel:3,espelha:false,aba:8,fora}).junta(casco({...linhas({a:[[-296,876,-50],[-236,816,-75],[-234,772,-28]],b:[[-262,868,-72],[-196,808,-84],[-206,760,-52]],c:[[-228,862,-84],[-156,782,-108],[-150,748,-70]],d:[[-190,858,-96],[-100,740,-110],[-90,734,-76]]}),vincos:[[['a0','a1','a2'],2],[['a1','b1','c1','d1'],1.2]],cantos:{a0:9,a1:2,a2:3},nivel:3,aba:8,fora})),30);
  /* braço, caixa com o refletor e a tábua do para-lama que segura a placa */
  add('braco_placa','preto',J(placa([[-236,764],[-150,770],[-70,750],[-70,728],[-160,731],[-186,716],[-196,688],[-262,690],[-246,724]],-46,46,{passo:9,ch:8}),caixa([-262,739,0],[78,37,86],4)),34);add('refletor_tras','lente_vermelha',caixa([-303,739,0],[5,33,80],1.5),30);add('refletor_fundo','fundo_vermelho',caixa([-300.5,739,0],[1,30,76],.3),30);
  add('suporte_placa','preto',casco({...linhas({a:[[-250,716,0],[-270,680,0],[-318,592,0],[-371,480,0]],b:[[-247,716,40],[-267,680,44],[-314,592,38],[-368,482,16]],c:[[-240,714,66],[-258,678,74],[-306,590,58],[-364,482,24]],d:[[-206,694,66],[-228,660,72],[-280,574,54],[-352,478,22]]}),vincos:[[seq('c',0,3),2.4],[seq('b',0,3),1]],cantos:{c0:3,c3:2,d0:9,d3:9},nivel:3,espelha:true,aba:4,fora:()=>[-1,0,0]}),34);
}
/* Pisca: concha preta com a lente transparente estriada na frente, refletor claro com gomos e a lâmpada âmbar no fundo. c: centro da base; d: 1 na frente, -1 atrás; L: comprimento */
export function piscaFan(c,s,d,L,esc=1){
  const w=curva([[0,19],[.12,25],[.32,28],[.58,24.5],[.82,14.5],[.95,6.5],[1,1.5]]),P=(q,g,k=1)=>{const r=w(q)*esc*k;return [c[0]+d*(r*1.12*Math.cos(g)-q*5),c[1]+r*.96*Math.sin(g)+q*2,s*(c[2]+q*L)]},A=.47*Math.PI;
  const cor=J(grade((a,b)=>P(a,mix(A+.02,2*Math.PI-A-.02,b)),26,26),grade((a,b)=>P(0,b*2*Math.PI,1-a),1,28)),aro=grade((a,b)=>P(b,A+.05*a,1.012),2,26).junta(grade((a,b)=>P(b,-A-.05*a,1.012),2,26));
  const lente=grade((a,b)=>P(a,mix(-A,A,b),1+.012*Math.abs(Math.sin(a*46))),120,18),fundo=grade((a,b)=>{const q=mix(.03,.96,a),t=mix(-1,1,b),p=P(q,t*A,.95),v=Math.sqrt(Math.max(0,1-t*t));return [c[0]-d*(q*5+w(q)*esc*(.52*v-.12)+2.2*Math.abs(Math.sin(q*18))),p[1],p[2]]},60,14);
  const l=[c[0]-d*7,c[1]+1,s*(c[2]+L*.36)];return {cor:cor.junta(aro),len:lente,fundo,lamp:torno(l,[d,0,0],[[5,-4],[6.5,1],[7.6,7],[6.4,12],[3.6,15.4],[0,16.6]],20)};
}
const PT=[-168,759,148];
function piscasFan(add,F=FURO){const PD=[F[0]+18,F[1]+4,184];
  for(const [n,c,d,L,e] of [['diant',PD,1,78,1.02],['tras',PT,-1,80,1]])for(const s of [1,-1]){const p=piscaFan(c,s,d,L,e),cx=c[0]-d*4;
    add(`pisca_${n}${s}`,'preto',J(p.cor,n==='diant'?J(torno([F[0],F[1],s*136],[.05,0,s],[[27,-10],[27,6],[25,8.5],[22,9]],40),cil([F[0],F[1],s*122],[F[0]+3,F[1],s*154],23.5,36,22),cil([F[0]+3,F[1],s*152],[cx,c[1],s*(c[2]+3)],21,32,19)):cil([cx,c[1],s*90],[cx,c[1],s*(c[2]+3)],14,28,17),cil([cx,c[1],s*96],[cx,c[1],s*118],21,28,19)),44);
    add(`pisca_fundo_${n}${s}`,'refletor_pisca',p.fundo,30);add(`pisca_lente_${n}${s}`,'cristal',p.len,30);add(`pisca_lamp_${n}${s}`,'bulbo',p.lamp)}
}
/* O farol é o da Titan, 9 mm mais baixo e mais estreito embaixo, como na foto da Fan */
const noFarol=m=>m.move(p=>[p[0],p[1]-9,p[2]*mix(.8,.96,lim((p[1]-785)/150))]);
/* painel comum das CG com a bolha destas motos: a moldura é mais estreita embaixo, e a beirada do rebaixo do botão que cai fora dela volta para a altura do ponto vizinho */
export const painelCom=(add,o)=>painel160((id,mat,m,a)=>{
  if(id==='rebaixo_botao'){const N=uni([-.74,.67,0]),h=p=>p[0]*N[0]+p[1]*N[1],plano=p=>[p[0]-h(p)*N[0],p[1]-h(p)*N[1],p[2]],bons=m.v.filter(p=>Math.abs(p[1])<3000).map(p=>[plano(p),h(p)]);
    m.v=m.v.map(p=>{if(Math.abs(p[1])<3000)return p;const q=plano(p),v=bons.reduce((s,b)=>{const d=Math.hypot(q[0]-b[0][0],q[1]-b[0][1],q[2]-b[0][2]);return d<s[0]?[d,b[1]]:s},[1e9,0])[1]-2;return [q[0]+v*N[0],q[1]+v*N[1],q[2]]})}
  add(id,mat,m,a)},o);
/* a bolha da Fan é mais estreita que a da Titan: a moldura do painel segue a beirada dela até 103 mm do meio */
export const painelFan=(add,forma='quinas')=>painelCom(add,{bolha:bolhaFan(),forma,zs:[0,22,44,62,78,92,103]});
export function restoFan160(solta,{banco:alarga=.42,vidro=(q,id)=>recua(noFarol(q,id)),furo=FURO,sobeBanco=0,painel=painelFan}={}){const o=[],add=(id,mat,q,a)=>o.push(solta('r_'+id,mat,q,a)),baixo=(id,mat,q,a)=>add(id,id==='farol_refletor'?'visor_refletor_fan':mat,vidro(q,id),a);
  farol(baixo);baixo('farol_moldura','preto_fosco',(m=>m.move(p=>[p[0],p[1]+SOBE,p[2]]))(molduraLente()),50);painel(add);piscasFan(add,furo);
  traseira((id,mat,q,a)=>{if(!/^lanterna|^gancho|^miolo_rabeta|^suporte_placa|^luz_placa/.test(id))add(id,mat,q,a)});lanternaFan(add);const cx=caixaArFan();add('caixa_ar','textura_cg2',cx.corpo,24);add('janela_ar','furo',cx.furo);add('janela_ar_parede','preto',cx.parede);
  /* peças escuras que aparecem por trás e por baixo da caixa: corpo do filtro, mangueira e chicote */
  /* cachimbo encaixado na vela, com o cabo subindo para dentro do quadro */
  add('cachimbo_vela','borracha',J(torno([705.5,543.5,40.5],uni([10.6,39.8,43]),[[8.2,-1],[9.6,0],[9.6,4],[8.4,5.5]],24),tubo([[705.5,543.5,40.5],[709.5,559,57],[713,574,72],[717,594,81],[722,620,83]],q=>q<.75?8.4:mix(8.4,5.4,lim((q-.75)/.2)),{lados:18,passo:4}),tubo([[722,618,83],[727,640,79],[736,664,62],[742,684,40]],3.6,{lados:12,passo:5})),60);
  add('fundo_ar','preto_fosco',J(caixa([530,560,6],[130,150,112],14),caixa([500,470,10],[70,70,84],10),tubo([[520,500,50],[560,470,66],[600,468,62],[626,490,48]],13,{lados:18}),tubo([[486,560,66],[500,500,74],[520,440,78],[540,410,74]],5,{lados:12})),30);
  add('miolo_rabeta','preto_fosco',placa([[-236,868],[-190,864],[-60,800],[90,722],[170,704],[60,672],[-30,690],[-120,736],[-190,768],[-214,786]],-54,54,{ch:16}),40);
  /* fundo preto entre o banco e as rabetas */
  {const T=[[-236,858,84],[-150,838,110],[-78,814,134],[-10,790,148],[51,764,150],[107,741,146],[184,712,140]];add('base_banco','preto_fosco',grade((s,v)=>{const i=Math.min(5,Math.floor(s*6)),f=s*6-i;return [mix(T[i][0],T[i+1][0],f),mix(T[i][1],T[i+1][1],f),mix(-1,1,v)*mix(T[i][2],T[i+1][2],f)]},12,4))}
  add('banco','banco',banco().move(p=>{const k=lim((-20-p[0])/120);const b=lim((p[0]-405)/40)*lim((p[1]-745)/45);return [p[0]-8*k,p[1]+7*k+sobeBanco*lim((p[1]-700)/60)*lim((400-p[0])/90)*lim((p[0]+300)/60),p[2]*(1+alarga*b)]}),60);/* ganchos de amarrar carga: arame dobrado, logo atrás do amortecedor */
  for(const s of [1,-1])add('gancho'+s,'preto_brilho',tubo([[24,684,128],[18,656,135],[9,646,137],[0,651,136],[-4,664,133],[-12,652,136],[-21,645,137],[-30,654,135],[-34,684,128]].map(p=>[p[0]+124,p[1],p[2]*s]),2.4,{lados:10,passo:3}));
  for(const s of [1,-1])add('alca'+s,'preto_brilho',s>0?alcaFan():alcaFan().espelhada(),44);return o}

export function plasticosFan160({poe,par}){
  const tq=tanqueFan(true);poe('tanque','tanque',tq.corpo,60);poe('aro_tanque','metal',tq.tampa.aro,34);poe('tampa_tanque','grafite',tq.tampa.tampa,34);
  par('aba','pintura',abaFan(),20);par('aba_interna','fosco',abaInternaFan(),34);
  par('tampa_lateral','lateral',tampaFan(),16);par('paraf_lateral','inox',allen([454,438,163],[0,0,1],7));
  par('rabeta','rabeta',rabetaFan(),14);poe('rabeta_central','fosco',rabetaCentralFan(),44);
  const pl=paralama();pl.uv=pl.v.map(uvPara);poe('paralama_dianteiro','pintura2',pl,46);
  par('lateral_farol','bico',lateralFarolFan(),18);poe('bolha','lateral',J(bolhaFan(),vedaFarol()),17);poe('aranha','fosco',J(aranhaFan(),fundoFarol()),36);
}
