// Plásticos, farol, para-brisa e banco da Pop 110i. Pontos marcados na foto lateral oficial com S(u,v,z); larguras cruzadas com as duas fotos de três quartos.
// Onde a perna do piloto tapa a lateral, os pontos estão direto em mm.
import {tubo,placa,caixa,grade,contorno,curva,painel,Malha,mix,soma,lim} from '../../carenagens/gerador/geo.mjs';
import {casco} from '../../carenagens/gerador/casco.mjs';
import {S} from './foto110.mjs';
import {LD} from './medidas.mjs';
const J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m};
/* Curvas de x, y e z ao longo de uma lista de pontos */
const trilho=l=>{const n=l.length-1,c=[0,1,2].map(e=>curva(l.map((p,i)=>[i/n,p[e]])));return s=>c.map(f=>f(s))};
/* Por onde passa um vinco ou uma borda da gaiola depois de alisada (a mesma regra do casco), para desenhar a linha do contorno em cima dela */
function risca(q,nomes,canto={},vezes=3){
  let l=nomes.map(n=>[q[n],canto[n]>=2]);
  for(let k=0;k<vezes;k++){const o=[];l.forEach(([p,c],i)=>{const a=l[i-1],b=l[i+1];o.push([a&&b&&!c?p.map((x,e)=>.75*x+.125*(a[0][e]+b[0][e])):p,c]);if(b)o.push([p.map((x,e)=>(x+b[0][e])/2),false])});l=o}
  return l.map(x=>x[0]);
}
/* Linhas dos dois lados da moto. O nome f_linha_ diz à tela para desenhar mais forte que o vidro. */
const riscos=(listas,r=1.3)=>J(...listas.flatMap(l=>LD.map(s=>tubo(l.map(p=>[p[0],p[1],p[2]*s]),r,{lados:5,passo:400}))));
export function plasticos110(add){
  /* ---------- Carenagem branca: uma peça só, da ponta do farol até a rabeta ----------
     Linhas da frente: T borda de cima, A B C os três vincos, D meio, G vinco de baixo, E borda de baixo. */
  const p={
    T0:S(1222,392,122),A0:S(1267,474,97),B0:S(1270,486,96),C0:S(1268,495,94),
    T1:S(1182,360,114),A1:S(1200,395,131),B1:S(1195,434,133),C1:S(1195,458,147),D1:S(1190,482,143),G1:S(1205,500,122),E1:S(1200,527,104),
    T2:S(1141,334,113),A2:S(1148,370,135),B2:S(1105,397,138),C2:S(1112,423,160),D2:S(1120,490,155),G2:S(1130,543,122),E2:S(1140,565,109),
    T3:S(1075,376,108),A3:S(1082,389,131),B3:S(1058,411,134),C3:S(1052,450,155),D3:S(1050,520,150),G3:S(1060,590,118),E3:S(1078,603,94),
    T4:S(1020,401,103),A4:S(1015,425,122),B4:S(1000,442,125),C4:S(988,500,143),D4:S(985,555,138),G4:S(1010,622,110),E4:S(1054,640,82),
    T5:[846,772,92],A5:[836,754,109],B5:[826,737,113],C5:[806,682,128],D5:[792,604,122],G5:[766,513,100],E5:S(1040,682,80),
    T6:[797,708,83],A6:[782,690,97],B6:[770,668,103],C6:[752,627,111],D6:[737,567,109],G6:[700,518,96],
    T7:[742,649,81],A7:[726,632,91],B7:[712,614,98],C7:[696,590,103],D7:[680,562,104],G7:[640,533,95],
    c4:[893,846,0],c5:[846,777,0],c6:[797,712,0],c7:[742,655,0],k0:[690,600,0],
    f0:[690,592,85],f1:[640,585,89],f2:[540,582,92],f3:[460,578,89],f4:[440,583,82],t2:[338,586,90],st:[208,624,104],
    g8:[580,549,97],g9:[520,564,95],U1:[440,574,91],
    V:S(947,708,88),b8:S(1018,733,78),h1:[700,474,108],h2:[640,497,115],h3:[580,521,113],h4:[520,547,105],
    k1:[700,456,107],k2:[620,479,114],k3:[540,510,118],U2:S(684,628,118),l1:[330,574,106],
    b0:S(505,606,108),b2:S(555,670,101),b3:S(640,712,94),W:S(733,718,104),bo:S(738,738,92),bm:[650,424,89]};
  const f=[];for(let i=0;i<7;i++)for(const [a,b] of ['TA','AB','BC','CD','DG'])if(i||a==='T'||a==='A'||a==='B')f.push([a+i,a+(i+1),b+(i+1),b+i]);
  f.push(['C0','C1','D1'],['C0','D1','G1'],['C0','G1','E1']);for(let i=1;i<4;i++)f.push(['G'+i,'G'+(i+1),'E'+(i+1),'E'+i]);
  f.push(['G4','G5','E5','E4'],['G5','V','b8','E5'],['G5','G6','h1','V'],['T4','T5','c5','c4'],['T5','T6','c6','c5'],['T6','T7','c7','c6'],['T7','f0','k0','c7'],
    ['T7','A7','B7','f0'],['B7','C7','D7','f0'],['f0','D7','G7','f1'],['f1','G7','g8','f2'],['f2','g8','g9','f3'],['f3','g9','U1','f4'],
    ['G6','G7','h2','h1'],['G7','g8','h3','h2'],['g8','g9','h4','h3'],['g9','U1','h4'],['V','h1','k1'],['h1','h2','k2','k1'],['h2','h3','k3','k2'],['h3','h4','U2','k3'],['h4','U1','l1','U2'],
    ['U1','f4','t2','l1'],['l1','t2','st','b0'],['U2','l1','b0','b2'],['U2','b2','b3','W'],['k3','U2','W'],['k3','W','bm','k2'],['k1','k2','bm','V'],['W','b3','bo'],['W','bo','bm']);
  const fila=(l,a,b)=>Array.from({length:b-a+1},(_,i)=>l+(i+a)),canto={};for(const k of ['T0','A0','B0','C0','T2','b8','V','st','bo','E4','b0','f4'])canto[k]=9;
  add('carenagem_central','branco',casco({pontos:p,faces:f,vincos:[[fila('T',2,7),3],[fila('A',0,5),3],[fila('B',0,5),3],[fila('C',0,5),3],[['C0',...fila('G',1,7),'g8','g9','U1'],2.4],
    [['V','h1','h2','h3','h4','U1'],3],[['V','k1','k2','k3','U2'],2.6],[['U2','W'],1.8],[['U2','l1','st'],1.6],[['T7','f0'],1.5],[['W','bm','V'],1.2]],cantos:canto,nivel:3,espelha:true,aba:3}),34);
  add('linha_carenagem','preto',riscos([['A0','T0','T1','T2','T3','T4','T5','T6','T7','f0','f1','f2','f3','f4','t2','st'],['A0','B0','C0','E1','E2','E3','E4','E5','b8','V','bm','bo','b3','b2','b0','st']].map(l=>risca(p,l,canto))),50);
  add('vinco_carenagem','preto',riscos([fila('A',0,5),fila('B',0,5),fila('C',0,5),['C0',...fila('G',1,7),'g8','g9','U1'],['V','h1','h2','h3','h4','U1'],['V','k1','k2','k3','U2'],['U2','W'],['U2','l1','st']].map(l=>risca(p,l,canto))),50);
  /* ---------- Farol: a lente grande, entre os dois lados da carenagem ---------- */
  {const lado=trilho([S(1222,392,119),S(1246,434,110),S(1267,474,95),S(1277,492,72),S(1283,497,34)]),meio=trilho([S(1247,392,0),S(1262,424,0),S(1277,456,0),S(1284,482,0),S(1283,499,0)]);
   add('farol_lente','vidro',grade((s,t)=>{const a=mix(-1,1,t),b=Math.abs(a),q=lado(s),m=meio(s),k=b**3;return [mix(m[0],q[0],k),mix(m[1],q[1],b*b),Math.sin(a*1.35)/Math.sin(1.35)*q[2]]},18,30),50);
   /* aro prateado que fecha a volta da lente */
   add('linha_farol','cromado',tubo([...Array.from({length:16},(_,i)=>lado(i/15)),...Array.from({length:16},(_,i)=>{const q=lado(1-i/15);return [q[0],q[1],-q[2]]})],1.6,{lados:5,passo:400}))}
  /* Queixo preto, debaixo do farol, fechando até a coluna */
  {const lado=trilho([S(1268,497,92),S(1200,529,102),S(1140,567,107),S(1078,605,92)]),meio=trilho([S(1281,502,0),S(1214,545,0),S(1150,588,0),S(1092,628,0)]);
   add('queixo','preto_fosco',grade((s,t)=>{const a=mix(-1,1,t),b=Math.abs(a),q=lado(s),m=meio(s);return [mix(m[0],q[0],b**3),mix(m[1],q[1],b**2),a*q[2]]},10,24),40)}
  /* ---------- Para-brisa preto ---------- */
  {const lado=trilho([S(1120,290,76),S(1132,312,100),S(1143,336,127),S(1184,363,125),S(1222,391,118)]),meio=trilho([S(1153,284,0),S(1180,312,0),S(1206,340,0),S(1230,368,0),S(1251,393,0)]),
     m=grade((s,t)=>{const a=mix(-1,1,t),b=Math.abs(a),q=lado(s),c=meio(s);return [mix(c[0],q[0],b**2.3),mix(c[1],q[1],b**2)+3*(1-s)*Math.sin(b*Math.PI),a*q[2]]},16,30);
   /* borda de cima, com espessura */
   const n=30;m.junta(tubo(Array.from({length:n+1},(_,i)=>m.v[i]),2,{lados:6,passo:40}));add('parabrisa','preto_brilho',m,40);
   add('linha_parabrisa','preto',J(riscos([Array.from({length:17},(_,i)=>lado(i/16))]),tubo(Array.from({length:n+1},(_,i)=>m.v[16*(n+1)+i]),1.3,{lados:5,passo:400}),tubo(Array.from({length:n+1},(_,i)=>m.v[i]),1.3,{lados:5,passo:400})),50)}
  /* ---------- Para-lama da frente ---------- */
  {const c=[S(1163,556,0),S(1200,534,0),S(1262,519,0),S(1300,525,0),S(1350,542,0),S(1400,562,0),S(1457,587,0)],
     k=[S(1168,560,66),S(1205,543,80),S(1258,533,78),S(1300,540,70),S(1350,556,56),S(1400,571,38),S(1444,583,14)],
     m=[S(1158,574,92),S(1207,590,106),S(1249,585,102),S(1290,568,86),S(1330,570,72),S(1385,579,50),S(1440,585,20)],
     e=[S(1148,587,100),S(1222,637,116),S(1241,637,111),S(1257,604,100),S(1296,589,86),S(1370,584,60),S(1436,587,24)],q={},g=[];
   c.forEach((_,i)=>{q['c'+i]=c[i];q['k'+i]=k[i];q['m'+i]=m[i];q['e'+i]=e[i];if(i)for(const [a,b] of ['ck','km','me'])g.push([a+(i-1),a+i,b+i,b+(i-1)])});
   add('paralama_diant','branco',casco({pontos:q,faces:g,vincos:[[fila('k',0,6),2.2]],cantos:{e1:2,e2:2,c6:2,e0:1.5,c0:9},nivel:3,espelha:true,aba:3}),36);
   add('linha_paralama','preto',riscos([['c0','k0','m0','e0','e1','e2','e3','e4','e5','e6','m6','k6','c6']].map(l=>risca(q,l,{e1:2,e2:2}))),50);
   add('vinco_paralama','preto',riscos([risca(q,fila('k',0,6))]),50)}
  /* Protetor de trás da roda da frente: calha que abraça o pneu */
  {const tras=trilho([S(1103,618,60),S(1086,665,62),S(1070,715,63),S(1065,765,62),S(1064,820,58),S(1070,872,46)]),frente=trilho([S(1172,622,60),S(1152,672,63),S(1122,730,64),S(1106,790,63),S(1096,838,58),S(1080,880,46)]);
   add('protetor_diant','branco',grade((s,t)=>{const a=mix(-1,1,t),b=Math.abs(a),k=b<.62?0:(b-.62)/.38,q=tras(s),r=frente(s);return [mix(q[0],r[0],k),mix(q[1],r[1],k),Math.sign(a)*q[2]*(b<.62?b/.62*.9:.9+.1*Math.sqrt(k))]},24,32),40);
   add('protetor_diant_frisos','branco',J(...[742,755,768,781,794].map(v=>grade((s,t)=>{const a=mix(-1,1,t),q=S(1066,v+4*s,0);return [q[0]-9*Math.sin(s*Math.PI),q[1],a*52]},4,2))),40)}
  /* ---------- Rabeta preta: borda de cima, vinco e borda de baixo ---------- */
  {const t=[S(39,451,48),S(110,452,70),S(180,468,92),S(260,491,100),S(360,522,104),S(440,551,104),S(472,566,103),S(527,640,99),S(640,712,88),S(735,738,82)],
     k=[S(40,455,48),S(110,472,76),S(180,492,97),S(260,514,105),S(360,547,110),S(430,576,111),S(490,622,109),S(548,690,97),S(640,734,85),S(715,742,78)],
     b=[S(41,460,48),S(136,538,70),S(200,549,90),S(270,580,98),S(350,609,103),S(425,641,104),S(472,656,101),S(580,741,88),S(640,767,76),S(702,747,72)],q={c0:S(43,448,0),c1:S(110,447,0)},g=[['c0','c1','t1','t0']];
   t.forEach((_,i)=>{q['t'+i]=t[i];q['k'+i]=k[i];q['b'+i]=b[i];if(i)for(const [u,v] of ['tk','kb'])g.push([u+(i-1),u+i,v+i,v+(i-1)])});
   add('traseira','preto_fosco',casco({pontos:q,faces:g,vincos:[[fila('k',1,8),2],[['t0','t1'],2]],cantos:{t0:9,b0:9,b1:3,b8:2,t9:9,b9:9},nivel:3,espelha:true,aba:3}),34);
   add('linha_rabeta','preto',riscos([['c0','t0',...fila('b',0,9)],fila('t',0,6)].map(l=>risca(q,l,{t0:9,b0:9,b1:3,b8:2}))),50);
   add('vinco_rabeta','preto',riscos([risca(q,fila('k',1,8))]),50)}
  /* Para-lama de trás com o suporte da placa */
  {const a=trilho([S(150,560,62),S(118,585,64),S(100,618,63),S(62,684,58),S(30,738,54),S(8,785,50)]),b=trilho([S(232,556,66),S(196,588,66),S(165,622,64),S(105,692,58),S(55,748,54),S(18,786,50)]);
   add('paralama_tras','preto_fosco',J(...LD.map(s=>grade((u,v)=>{const p=a(u),q=b(u);return [mix(p[0],q[0],v),mix(p[1],q[1],v),s*mix(p[2],q[2],v)]},16,3)),grade((u,v)=>{const p=a(u);return [p[0],p[1],mix(-1,1,v)*p[2]]},16,8),grade((u,v)=>{const p=a(1),q=b(1);return [mix(p[0],q[0],u),mix(p[1],q[1],u),mix(-1,1,v)*p[2]]},2,8)),34);
   add('linha_paralama_tras','preto',J(riscos([a,b].map(f=>Array.from({length:13},(_,i)=>f(i/12)))),...[a(1),b(1)].map(p=>tubo([[p[0],p[1],-p[2]],p],1.3,{lados:5}))),50);
   const cima=curva([[-150,632],[-60,640],[40,632],[140,610],[230,575]]);
   add('paralama_tras_dentro','preto_fosco',grade((s,t)=>{const x=mix(-150,230,s),a=mix(-1,1,t);return [x,cima(x)-26*Math.abs(a)**3,66*a]},16,14),40)}
  /* ---------- Banco ---------- */
  {const topo=curva([[-222,772],[-205,790],[-170,798],[-120,798],[-60,794],[0,789],[60,783],[140,772],[220,757],[300,743],[380,732],[440,727],[500,726],[560,722],[600,712],[628,694],[646,668]]),
     baixo=curva([[-222,752],[-150,741],[-60,722],[0,707],[100,679],[200,647],[300,612],[370,592],[440,590],[520,604],[600,619],[646,628]]),
     larg=curva([[-222,62],[-200,82],[-140,98],[-40,112],[80,124],[200,134],[320,132],[420,112],[520,92],[600,80],[632,66],[646,44]]);
   const pt=(x,t)=>{const a=mix(-1,1,t),b=Math.abs(a),T=topo(x),B=baixo(x),w=larg(x),z=b<.6?b/.6*.8:.8+.2*Math.sin((b-.6)/.4*Math.PI/2),y=b<.6?1-.1*(b/.6)**2:.9*(1-((b-.6)/.4)**1.7);return [x,mix(B,T,y),Math.sign(a)*w*(z-.05*Math.max(0,(b-.85)/.15))]};
   const m=grade((s,t)=>pt(mix(-222,646,s),t),64,36),fecha=x=>grade((s,t)=>{const q=pt(x,t);return [q[0],mix(q[1],baixo(x),s),q[2]*(1-.0*s)]},3,36);
   add('banco','couro',m.junta(fecha(-222)).junta(fecha(646)),44);
   /* friso da costura, que marca o contorno de baixo */
   add('linha_banco','couro',J(...LD.map(s=>tubo(Array.from({length:30},(_,i)=>{const q=pt(mix(-216,640,i/29),s>0?1:0);return q}),1.3,{lados:5,passo:400}))),50);
   add('banco_apoio','preto_fosco',J(...LD.map(s=>caixa([626,606,34*s],[26,34,26],4))),40)}
  /* Alça do garupa */
  add('alca','preto_brilho',J(...LD.map(s=>tubo([S(250,505,102),S(258,484,118),S(284,477,130),S(330,485,134),S(355,497,132),S(365,520,127),S(362,560,118),S(354,590,106)].map(q=>[q[0],q[1],q[2]*s]),8,{lados:12,passo:12}))));
}
