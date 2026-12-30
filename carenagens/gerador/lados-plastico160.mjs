// Plásticos dos lados da Bros 160 2015 a 2021: aba do tanque, aba inferior, tampa lateral e rabeta.
// Pontos em px da foto lateral oficial (u, v) e largura z em mm; as quinas vêm das fotos da peça solta.
import {Malha,circulo,campo,curva,lim,painel,mix,suave,grade} from './geo.mjs';
import {casco} from './casco.mjs';
const L=s=>s.split(',').map(f=>f.trim().split(' '));
const peca=(p3,v,o)=>casco({pontos:Object.fromEntries(Object.entries(v).map(([k,q])=>[k,p3(...q)])),nivel:3,fora:()=>[0,.1,1],uv:o.uv,...o});

export function aba160(p3,uv){
  const v={R:[511.5,215.3,113],
    a1:[528,204,108],m1:[530,208.7,133],q1:[533,215.4,150],l1:[530,223.2,142],
    a2:[549,198.8,110],m2:[552,206,169],q2:[556,216.6,191],l2:[546,230,168],n:[562.5,237.3,180],
    a3:[575,197.2,109],m3:[578,206.5,190],q3:[581,218.8,214],l3:[572,235,196],
    a4:[602,197.4,112],m4:[604,208,204],q4:[607,224.3,232],l4:[594,244.6,214],
    a5:[626,207,168],m5:[631,216.5,225],q5:[635,234.6,247],l5:[616,256,225],
    a6:[653,222.2,191],m6:[658,230.5,235],q6:[662,246,244],l6:[636,268.4,222],
    a7:[680,240.5,203],m7:[684,247,223],q7:[688,257.5,229],l7:[675,271.4,221],
    a8:[703,257.6,209],q8:[707,266.5,217],l8:[711.5,274.3,213]};
  const f=['R a1 m1','R m1 q1','R q1 l1','l2 l3 n'];for(let i=1;i<7;i++)f.push(`a${i} a${i+1} m${i+1} m${i}`,`m${i} m${i+1} q${i+1} q${i}`,`q${i} q${i+1} l${i+1} l${i}`);
  f.push('a7 a8 m7','m7 a8 q8 q7','q7 q8 l8 l7');
  return peca(p3,v,{uv,nivel:4,aba:3,faces:L(f.join(',')),vincos:[[['q5','q6','q7','q8'],1.5],[['q4','q5'],.9],[['q3','q4'],.35]],cantos:{R:1.5,n:2.5,l3:1.4,l6:2.5,l8:1.5,a4:2}});
}

/* Quanto a aba de cima abre a mais por causa da barriga, medida na foto de cima do tanque: o que encosta nela acompanha e some para baixo */
const barriga=(u,v)=>curva([[590,30],[611,33],[636,28],[662,20],[690,8],[711,0]])(lim(u,590,711))*(1-suave(262,345,v));
export function abaInferior160(p3){
  const v={C0:[636,268.7,195],C1:[611,283,163],C2:[603,303,152],C3:[593,332,147],C4:[584,357,140],C5:[576.5,380,128],
    K0:[711.5,275,212],K1:[676,290,204],K2:[648,310,190],K3:[624,334,173],K4:[601,357,152],
    L0:[708.5,284.5,204],L1:[678,299,192],L2:[652,321,175],L3:[634,337,160],L4:[608,362,137],
    A0:[600,281.4,162],A1:[560,285.4,141],A2:[518,291,122],H0:[588,308,154],H1:[560,307.5,141],H2:[526,311.5,127],H4:[590,327,145],H5:[583,352,131],
    D3:[488,318,124],D2:[530,319,112],D1:[557,316.5,112],Dm:[574,326,114],D4:[580.5,343,117],D5:[578,363,120]};
  for(const n of ['C0','C1','C2','C3','K0','K1','K2','K3','L0','L1','L2','L3'])v[n][2]+=barriga(...v[n]);
  const m=peca(p3,v,{aba:3,nivel:4,faces:L('C0 K0 K1 C1,C1 K1 K2 C2,C2 K2 K3 C3,C3 K3 K4 C4,C4 K4 C5,K0 L0 L1 K1,K1 L1 L2 K2,K2 L2 L3 K3,K3 L3 L4 K4,K4 L4 C5,A2 A1 H1 H2,A1 A0 H0 H1,A2 H2 D3,A0 C2 H0,A0 C1 C2,C2 C3 H4 H0,C3 C4 H5 H4,C4 C5 H5,H2 H1 D1 D2,D3 H2 D2,H1 H0 Dm D1,H0 H4 D4 Dm,H4 H5 D5 D4,H5 C5 D5'),
    vincos:[[['C1','C2','C3','C4','C5'],2.6],[['K0','K1','K2','K3','K4','C5'],1.7],[['D3','H2','H1','H0'],1.6],[['H0','H4','H5','C5'],.8]],cantos:{C0:2,C1:3,K0:2,L0:1.5,L4:2,C5:3,A0:3,A2:3,D3:3}});
  /* ponta de trás: degrau e a orelha com os dois parafusos, que entra por baixo da tampa lateral */
  m.junta(painel({borda:[[516,292.5,1],[499,297.5,1],[498,301.5,1],[478,307,1],[474,307.5],[461,311,1],[460.5,318.5,1],[474,320],[500,318],[514,312]],P:(u,w)=>p3(u,w,118),h:3,dobra:1,aba:4,furos:[circulo(485.5,312.3,3),circulo(466.5,314.9,1.7)]}));
  /* tela com as saídas de ar do radiador, por dentro da aba pintada */
  const z=(u,w)=>165+.057*(u-626)+.732*(w-207)-30*(1-suave(606,626,u)),fr=(a,b)=>[[a,b,1],[a+13,b+7.5,1],[a+16,b+12,1],[a+3,b+4.5,1]];
  m.junta(painel({borda:[[637,268.8,1],[711,274.6,1],[704,262],[690,251],[668,234.5],[645,220],[624,210],[616,209,1],[616,222],[617,236],[621,250],[628,261]],P:(u,w)=>p3(u,w,z(u,w)),h:4,dobra:1,aba:4,
    furos:[fr(624,218.5),fr(626,228.5),fr(629,238.5),[[642,229,1],[656,237,1],[659,241.5,1],[645,233.5,1]],[[644.5,239,1],[658,246.8,1],[661,251.5,1],[647.5,243.5,1]],[[647.5,249,1],[660,256,1],[663,260.5,1],[650.5,253.5,1]]]}));
  /* parede preta atrás da tela, até o quadro: de frente não se vê o outro lado da moto entre a aba e a bengala */
  const fora=[[617,211,117],[617,216,127],[617,222,136],[618,236,151],[622,249,166],[630,260,181],[638,268,193],[642,274,193]];
  m.junta(grade((s,t)=>{const i=s*7,k=Math.min(6,Math.floor(i)),f=i-k,q=[0,1,2].map(e=>fora[k][e]*(1-f)+fora[k+1][e]*f);const f0=z(q[0],q[1])-4;return p3(q[0]+4-6*t+34*s*Math.min(1,t*5)*(1-t**3),q[1]+(1-s)*52*t,f0+(62-f0)*t-1.5)},90,40));
  /* e da tela até a face de dentro da aba, para não sobrar fresta na frente */
  const face=[[617,211,143],[616,215,174],[615,222,200],[616,236,222],[620,249,215],[630,260,219],[638,267.5,216],[641,270,216]];
  m.junta(grade((s,t)=>{const i=s*7,k=Math.min(6,Math.floor(i)),f=i-k,l=L=>[0,1,2].map(e=>L[k][e]*(1-f)+L[k+1][e]*f),a=l(fora),b=l(face),c=z(a[0],a[1])+.8;return p3(mix(a[0]+3,b[0]-1.5,t),mix(a[1],b[1],t),mix(c,b[2],t))},28,4));
  return m;
}

/* esq: do lado esquerdo não tem a janela, só o vinco em volta de onde ela seria */
export function tampaLateral160(p3,uv,esq=false){
  /* t: aba de cima, que sobe por dentro do flanco do banco e fecha a fresta */
  const v={t0:[246,255.5,92],t1:[268,263.6,96],t2:[305,279.6,99],t3:[340,295,101],t4:[366,307,102],t5:[389,312.4,103],t6:[421,309.6,104],a0:[239,258.7,99],a1:[268,269.3,104],a2:[305,282,108],a3:[340,297,111],a4:[366,309.7,112],a5:[389,314.7,112.5],a6:[421,311.5,113],a7:[470,302,117],a8:[518.5,291.6,121],
    c1:[263,278.5,111],c2:[300,303,121.5],c3:[336,329,131],c4:[366,348,136],c5:[389,374,141],
    b1:[256,284.5,104],b2:[283,312,113],b3:[318,341.5,122],b4:[348,370,132],b5:[366,387.3,140],
    v1:[389,336,126],v2:[400,358,132],v3:[411,381,136.5],r1:[401,327,129.5],r2:[411,351,136.5],r3:[419,376,140],
    g1:[400,397,141],g2:[420,402.5,139],g3:[435,403,138],
    w1:[418.8,329.5,131],w2:[434,325.4,130],w3:[451,323.4,129],w4:[445.4,338,132],w5:[440,354,135],w6:[433.2,378,138],w7:[427.5,368,139],w8:[422,349,136],
    f1:[488.5,317.5,126],f2:[467,336,129],f3:[453,362,134],f4:[446,384,137],f5:[440.5,399,138]};
  return peca(p3,v,{uv,nivel:4,aba:4,faces:L('t0 t1 a1 a0,t1 t2 a2 a1,t2 t3 a3 a2,t3 t4 a4 a3,t4 t5 a5 a4,t5 t6 a6 a5,a0 a1 c1,a0 c1 b1,a1 a2 c2 c1,c1 c2 b2 b1,a2 a3 c3 c2,c2 c3 b3 b2,a3 a4 c4 c3,c3 c4 b4 b3,a4 a5 v1 c4,c4 v1 v2 c5,c4 c5 b5 b4,c5 v2 v3,c5 v3 g1 b5,a5 a6 r1 v1,v1 r1 r2 v2,v2 r2 r3 v3,v3 r3 g2 g1,a6 w1 r1,r1 w1 w8 r2,r2 w8 w7 r3,r3 w7 w6 g2,w6 g3 g2,a6 a7 w2 w1,a7 a8 f1 w3,a7 w3 w2,w3 f1 f2 w4,w4 f2 f3 w5,w5 f3 f4 w6,w6 f4 f5 g3'+(esq?',w1 w2 w4 w8,w2 w3 w4,w8 w4 w5 w7,w7 w5 w6':'')),
    vincos:[...(esq?[[['w1','w2','w3'],1],[['w3','w4','w5','w6'],.6]]:[]),[['a0','a1','a2','a3','a4','a5','a6'],1],[['v1','v2','v3'],1.7],[['c1','c2','c3','c4'],.9],[['r1','r2','r3'],.7]],cantos:{a0:3,a8:3,f1:2.5,b5:2,...(esq?{}:{w1:1.2,w3:3,w6:3}),g3:1,f5:1}});
}

/* Rabeta: tampo em bico com a borda caída, braços pintados embaixo das alças e os quatro coxins */
const topo=curva([[66,192.2],[72,190.2],[84,189.6],[110,191.3],[140,195.5],[160,199.3],[176,203]]);
/* `braco`: outro braço pintado no lugar do de 2015 (a 2022 tem um mais estreito) */
export function rabeta160(p3,braco,quinas){
  const est=[[84,.5,36,89,.6,69,88,199.5,77],[110,-.3,40,110,1.2,80,112,204,88],[140,-.5,44,140,1.2,90,142,209,97]];
  const v={c0:[66,192.2,0],s0:[79,192,60],d0:[67.5,197.5,0],e0:[81,198.3,66],c4:[157,198.6,0],p4:[163,199.4,50],s4:[174,203.5,97],e4:[172,213,102]};
  est.forEach(([u,dp,zp,us,ds,zs,ue,ve,ze],i)=>{const k=i+1;v['c'+k]=[u,topo(u)+.6,0];v['p'+k]=[u,topo(u)+dp-.4,zp];v['s'+k]=[us,topo(us)+ds,zs];v['e'+k]=[ue,ve,ze]});
  const f=['c0 c1 p1 s0','s0 p1 s1','d0 c0 s0 e0','e0 s0 s1 e1'];for(let i=1;i<4;i++)f.push(`c${i} c${i+1} p${i+1} p${i}`,`p${i} p${i+1} s${i+1} s${i}`,`s${i} s${i+1} e${i+1} e${i}`);
  const m=peca(p3,v,{aba:4,espelha:true,fora:()=>[-.2,1,0],faces:L(f.join(',')),vincos:[[['c0','s0'],2.2],[['s0','s1','s2','s3','s4'],1.8],[['p1','p2','p3','p4'],1.4]],cantos:quinas?{c0:3,s0:3.4,e0:3.2,d0:3,s4:2,e4:2}:{c0:1,s0:1.6,e0:1.5,d0:1,s4:2,e4:2}});
  /* relevo em M no meio da tampa */
  const M=l=>{const h=[...l,...l.slice().reverse().filter(q=>q[1]>0).map(([u,z])=>[u,-z])];m.junta(painel({borda:h.map(([u,z])=>[u,z/2.262,1]),P:(u,w)=>{const p=p3(u,topo(u)+.05,w*2.262);return [p[0],p[1]+1.6,p[2]]},fora:[0,1,0],h:1.8,dobra:1.1,aba:3}))};
  if(!quinas){M([[157,0],[157,30],[149,30],[143,21],[130.5,0]]);M([[121.5,0],[137,19],[139,29],[121,33],[116,25],[101.5,4]])}
  if(braco)return m.junta(braco).junta(braco,true);
  const b={t1:[140,208,95],t2:[168,213.5,101],t3:[200,225,108],t4:[233,243,115],t5:[241,256,118],t6:[259.5,284.6,121],n1:[146,220,99],n2:[172,230,107],n3:[204,243,114],n4:[230,260,121],b1:[152,232.6,95],b2:[171,243,101],b3:[196,256.8,108],b4:[220,271,115],b5:[241,283.6,120]};
  const br=peca(p3,b,{aba:4,faces:L('t1 t2 n2 n1,n1 n2 b2 b1,t2 t3 n3 n2,n2 n3 b3 b2,t3 t4 n4 n3,n3 n4 b4 b3,t4 t5 n4,n4 t5 t6 b5,n4 b5 b4'),vincos:[[['n1','n2','n3','n4'],1.6]],cantos:{t6:3,b5:2,b1:2,t1:2}});
  return m.junta(br).junta(br,true);
}
/* M grande em plástico fosco no meio do tampo, entre os coxins (2022) */
export function mRabeta160(p3){
  const faz=l=>{const h=[...l,...l.slice().reverse().filter(q=>q[1]>0).map(([u,z])=>[u,-z])];return painel({borda:h.map(([u,z])=>[u,z/2.262,1]),P:(u,w)=>{const p=p3(u,topo(u)+.05,w*2.262);return [p[0],p[1]+2.2,p[2]]},fora:[0,1,0],h:2.2,dobra:1.1,aba:4})};
  return faz([[161,0],[161,33],[153,33],[149,24],[145,22],[126,5],[126,0]]).junta(faz([[112,0],[112,7],[137,21],[140,31],[118,34],[115,25],[111,22],[95,5],[95,0]]));
}
export function coxim160(p3){
  /* base fina com o recorte de fora e dois blocos altos em cima, o da frente e o de trás, com o degrau entre eles */
  const k=2.262,faz=(l,y,h,dobra)=>painel({borda:l.map(([u,z])=>[u,z/k,1]),P:(u,w)=>{const p=p3(u,topo(u)+.9*suave(38,80,w*k),w*k);return [p[0],p[1]+y,p[2]]},fora:[0,1,0],h,dobra,aba:6});
  return faz([[93,36],[93,52],[97,64],[119,72],[123,67],[126,58],[131,61],[135,83],[158,95],[162,90],[161,43],[131,41],[122,39]],5.5,3,1.6)
    .junta(faz([[95,38.5],[95,51],[98.5,61],[118.5,68.5],[121.5,64],[122.5,55],[121,41.5]],9.5,3,2.4)).junta(faz([[132.5,43.5],[132,59],[136.5,80],[157,91.5],[160,87],[159,45.5]],10.5,3,2.4));
}
