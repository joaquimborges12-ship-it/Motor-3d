// Peças próprias da CG 160 Fan de 2016 a 2021: lateral do farol, bolha, aba do tanque e aba interna. Tanque, tampa lateral e rabeta têm a forma da Fan de 2022 (plasticos-fan160.mjs).
// Medidas em mm, do cruzamento de duas fotos da Honda (I e J em fotocg.mjs). A largura da aba e o lado de dentro dela são estimados.
import {casco as liso} from './casco.mjs';
import {naFoto} from './fotocg.mjs';
import {allen,curva,grade,lim,Malha,mix,placa,torno,uni} from './geo.mjs';
import {fura,linhas,naChapa,paralama,queixo,seq,uvLado} from './plasticos-titan160.mjs';
import {uvPara} from './plasticos-titan160-2016.mjs';
import {avisoTanque} from './plasticos-start160.mjs';
import {molduraTampa,rabetaCentralFan,rabetaFan,tampaFan,tanqueFan} from './plasticos-fan160.mjs';
const J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m},fora=p=>[0,0,p[2]>=0?1:-1];
/* O alisamento encolhe a gaiola; aqui ela é aumentada antes, para a chapa pronta passar em cima dos pontos medidos */
function casco(o,voltas=3,forca=.75){
  const alvo=o.pontos,n=Object.keys(alvo);let P=alvo;
  for(let v=0;v<voltas;v++){const b=liso({...o,pontos:P,nivel:2}).base;P=Object.fromEntries(n.map((k,i)=>[k,alvo[k].map((x,c)=>c===2&&o.espelha&&!x?0:P[k][c]+(x-b[i][c])*forca)]))}
  return liso({...o,pontos:P});
}

/* ---------- Lateral do farol: bico em cima, faixa chanfrada ao lado da lente, recorte atrás e o gancho pintado embaixo dele ---------- */
export const FURO=[1066,940,140];
export function lateralFarol16(){
  const P={A:[983,992,130],T1:[1038,981,129],T2:[1088,965,125],L1:[1124,941,118],L2:[1141,918,113],L3:[1160,892,106],L4:[1180,850,92],L5:[1190,817,85],D:[1197,781,76],
    k2:[990,963,129],k1:[1008,925,130],N5:[1025,898,126],n1:[1046,888,113],n2:[1076,870,100],N3:[1104,835,89],hk:[1056,832,92],h2:[1068,806,89],h1:[1125,789,88],k6:[1175,771,68],
    Q1:[1030,966,135],Q2:[1090,938,133],S1:[1040,926,134],S2:[1090,908,127],c1:[1058,900,125],c2:[1088,881,113],c3:[1125,834,102],c4:[1160,786,90],
    M0:[1108,946,124],M1:[1136,915,119],K:[1156,883,111],M3:[1171,835,97],M2:[1183,785,80]};
  const a=casco({pontos:P,faces:[['A','T1','Q1'],['T1','T2','Q2','Q1'],['T2','L1','M0','Q2'],['M0','L1','L2','M1'],['M1','L2','L3','K'],['K','L3','L4','M3'],['M3','L4','L5','M2'],['M2','L5','D','k6'],
      ['A','Q1','S1','k2'],['Q1','Q2','S2','S1'],['Q2','M0','M1','S2'],['S2','M1','K'],['k2','S1','k1'],['k1','S1','c1','N5'],['S1','S2','c2','c1'],['S2','K','c2'],['c2','K','M3','c3'],['c3','M3','M2','c4'],['c4','M2','k6'],
      ['N5','c1','n1'],['c1','c2','n2','n1'],['c2','c3','N3','n2'],['c3','c4','h1','N3'],['c4','k6','h1'],['N3','h1','h2','hk']],
    vincos:[[['A','Q1'],1.4],[['M0','M1','K','M3','M2'],3.4],[['c1','c2','c3','c4'],3],[['c2','K'],1.6],[['N3','h1'],3.4]],
    cantos:{A:9,L1:2,L3:2,D:9,k6:2,h1:2,h2:3,hk:9,N3:3,N5:2},nivel:4,aba:7,fora,uv:uvLado});
  /* o assento do pisca é um copo pintado que salta da chapa */
  return J(fura(a,FURO,24,9),torno([...FURO.slice(0,2),FURO[2]-14],uni([-.06,.02,1]),[[29,0],[29,15],[27.8,16.4],[25,16.4],[24,15],[24,-4]],48));
}

/* ---------- Bolha: cúpula com vinco no meio e nos dois cantos, em cima da faixa larga que termina em bico ---------- */
export function bolha16(){
  const g=linhas({c:[[1061,1071,0],[1088,1051,0],[1112,1024,0],[1131,1000,0],[1140,988,0],[1146,976,0]],
    a:[[1058,1064,40],[1083,1045,43],[1105,1021,47],[1121,1000,49],[1129,990,50],[1134,980,50]],
    b:[[1050,1050,74],[1073,1033,76],[1091,1013,78],[1103,998,79],[1109,991,80],[1113,983,80]],
    d:[[1039,1034,99],[1057,1024,101],[1071,1009,101],[1081,998,99],[1087,992,98],[1092,984,97]],
    e:[[1012,1012,103],[1026,1008,105],[1036,1003,105],[1043,998,104],[1046,995,104],[1047,989,104]],
    f:[[995,1003,98],[1000,1002,101],[1002,1000,102],[1003,998,102],[1004,997,102],[1004,993,102]]});
  const alto=casco({...g,vincos:[[seq('d',0,5),4],[seq('c',0,5),1.2],[['c4','a4','b4','d4'],1.6]],cantos:{c0:1.4,d0:4,f0:9,f5:9,d5:3},nivel:4,espelha:true,meio:1.2,aba:5,fora:()=>[1,1,0]});
  const h=linhas({i:[[984,1000,96],[1004,996,100],[1047,991,102],[1090,983,95],[1112,981,78],[1133,978,49],[1144,975,0]],o:[[981,1002,116],[1002,997,119],[1045,988,121],[1088,973,118],[1118,957,112],[1158,949,60],[1180,945,0]],
    u:[[983,994,128],[1004,989,128],[1046,979,128],[1090,964,124],[1121,946,118],[1163,938,62],[1187,934,0]],v:[[985,987,124],[1005,981,124],[1047,971,124],[1090,956,120],[1118,938,113],[1157,929,60],[1180,925,0]]});
  const baixo=casco({...h,vincos:[[seq('o',0,6),1.8],[seq('u',0,6),2.4]],cantos:{u4:2.4,o4:1.6,i0:9,o0:3,u0:3,v0:9,v6:1,u6:1},nivel:4,espelha:true,meio:1.6,aba:4,fora:()=>[.4,1,0]});
  return J(alto,baixo);
}

/* Queixo e a tira preta entre a lateral pintada e o vidro */
/* O vidro é o da Titan, mais aberto em cima: encosta na lateral pintada, só com um filete preto entre os dois */
export const vidro16=(m,id)=>m.move(p=>{const t=lim((p[1]-868)/80);return [p[0],p[1],p[2]*(1+.13*t*t*(3-2*t))*(id==='farol_bandeja'?mix(.9,1,lim((p[1]-800)/70)):1)]});
export function fundoFarol16(){
  const q=queixo();q.v=q.v.map(p=>[p[0],p[1]+11-34*lim((1112-p[0])/40),p[2]*mix(1,.76,lim((Math.abs(p[2])-40)/45))]); /* os braços ficam por dentro da lateral pintada */
  for(const s of [1,-1]){const z=p=>[p[0],p[1],p[2]*s];q.junta(casco({...linhas({o:[[1110,944,113],[1131,918,109],[1150,892,102],[1169,850,89],[1175,820,80],[1176,800,68]].map(z),i:[[1112,946,115],[1137,917,110],[1160,892,102],[1179,853,94],[1192,820,87],[1196,800,79]].map(z)}),cantos:{o0:9,o5:9,i0:9,i5:9},nivel:3,aba:8,fora}))}
  return q;
}

/* ---------- Aba do tanque ---------- */
/* ponto da foto I no recorte ampliado 5 vezes que começa em 470,250 */
const F=(u,v,z)=>naFoto('I',470+u/5,250+v/5,z);
/* o mesmo, encostado no tanque: anda no raio da foto até bater na chapa */
const T=(m,u,v)=>{for(let z=215;z>90;z-=.5){const p=F(u,v,z);if(naChapa(m,p)>=z)return [p[0],p[1],z+.6]}return F(u,v,160)};
export function pontosAba(tq){
  const t=(u,v)=>T(tq,u,v);return {
    s0:F(62,54,162),s1:F(180,48,152),s2:F(350,62,147),s3:F(480,92,148),s4:F(600,145,152),s5:F(720,270,163),s6:F(845,425,176),s7:F(925,535,186),s8:F(985,635,190),
    k0:F(120,92,182),k1:F(192,136,190),k2:F(330,200,196),k3:F(450,258,200),k4:F(560,310,203),k5:F(660,348,204),k6:F(757,387,204),k7:F(850,510,204),k8:F(930,615,202),k9:F(1000,728,197),
    m1:F(200,175,192),m2:F(300,290,201),m3:F(400,400,207),m4:F(510,470,210),m5:F(640,520,210),m6:F(760,560,208),m7:F(880,640,204),
    c0:F(108,112,180),c1:F(205,205,190),c2:F(255,300,198),c3:F(320,392,204),c4:F(405,495,209),n:F(478,568,211),
    e0:t(64,100),e1:t(112,180),e2:t(165,250),e3:t(245,345),e4:t(335,432),e5:t(430,520),
    l1:F(590,610,215),l2:F(740,652,213),l3:F(880,695,207),z0:F(312,640,190),
    b0:F(450,780,176),b1:F(615,835,172),b2:F(800,770,184),g1:F(505,590,213)};
}
export function aba16(tq){
  const P=pontosAba(tq),F_=[['s0','s1','k0'],['s1','s2','k1','k0'],['s2','s3','k2','k1'],['s3','s4','k3','k2'],['s4','s5','k4','k3'],['s5','k5','k4'],['s5','s6','k6','k5'],['s6','s7','k7','k6'],['s7','s8','k8','k7'],['s8','k9','k8'],
    ['s0','k0','c0','e0'],['k0','k1','m1','c0'],['k1','k2','m2','m1'],['k2','k3','m3','m2'],['k3','k4','m4','m3'],['k4','k5','m5','m4'],['k5','k6','m6','m5'],['k6','k7','m7','m6'],['k7','k8','m7'],['k8','k9','l3','m7'],
    ['c0','m1','c1'],['m1','m2','c2','c1'],['m2','c3','c2'],['m2','m3','c4','c3'],['m3','m4','n','c4'],['m4','m5','l1','n'],['m5','m6','l2','l1'],['m6','m7','l3','l2'],
    ['e0','c0','c1','e1'],['e1','c1','c2','e2'],['e2','c2','c3','e3'],['e3','c3','c4','e4'],['e4','c4','n','e5'],
    ['n','l1','g1'],['n','g1','z0'],['g1','l1','b1','b0'],['z0','g1','b0'],['l1','l2','b2','b1'],['l2','l3','b2'],['l3','k9','b2']];
  return casco({pontos:P,faces:F_,vincos:[[['k1','k2','k3','k4','k5'],2.6],[['k5','k6','k7','k8','k9'],3.4],[['c0','c1','c2','c3','c4','n'],1.6],[['n','l1','l2','l3','k9'],2.6],[['n','g1'],1]],cantos:{s0:9,e0:9,e5:9,z0:9,k9:9,b0:3,b1:4,s8:2,n:1},nivel:4,aba:6,fora,uv:uvLado},2);
}
/* Parte preta de dentro: painel da frente, que vai da aba até o quadro, e o fundo embaixo dela até a tampa lateral */
export function abaInterna16(){
  const o=[F(840,425,172),F(925,535,182),F(985,635,186),F(1000,725,193),F(800,772,181),F(615,833,169)],n=[[905,775,120],[928,742,122],[942,706,122],[938,676,124],[905,656,126],[872,652,127]];
  const at=(l,q)=>[0,1,2].map(k=>curva(l.map((p,j)=>[j,p[k]]))(q)),f=[[870,745,120],[880,722,120],[885,700,121],[880,690,122],[866,680,124],[850,672,126]];
  const a=grade((s,t)=>{const p=at(o,5*s),r=at(n,5*s);return [0,1,2].map(i=>mix(p[i],r[i],t))},50,8);a.junta(grade((s,t)=>{const p=at(n,5*s),r=at(f,5*s);return [0,1,2].map(i=>mix(p[i],r[i],t))},24,6));
  const pano=(p,q,n=16)=>a.junta(grade((s,t)=>{const k=p.length-1,A=at(p,k*s),B=at(q,k*s);return [0,1,2].map(i=>mix(A[i],B[i],t))},n,8));
  pano([F(615,833,169),F(450,778,173),F(314,642,187)],[[890,650,126],[838,640,128],[790,640,128]]);
  /* fecha o espaço entre a ponta da tampa lateral, o fundo do tanque e a aba */
  pano([F(318,650,178),F(404,614,186),F(482,580,194)],[[752,690,132],[800,716,132],[860,716,132]]);pano([F(314,642,186),[815,672,160]],[[740,700,130],[800,640,130]]);
  return a;
}
/* Suporte preto que aparece no recorte da lateral, atrás do farol */
export const aranha16=()=>placa([[1004,985],[1030,940],[1026,905],[1050,836],[1066,800],[1084,784],[1108,790],[1112,850],[1100,930],[1084,968],[1046,990]],-88,88,{passo:10,ch:10});

/* ---------- O que mudou em 2019: até 2018 a roda tem cinco pares de raios retos e a peça ao lado do cilindro é menor ---------- */
export function roda16(add,nome,c,l,giro){
  const e=239,g=Math.PI/180,pf=[[e-3,-l+3],[e+1,-l+1.5],[e+1,-l-.6],[e-2,-l-1.2],[e-8,-l+1],[e-13,-l+5],[e-16,-l+10],[e-19,-l+15],[e-21,-9],[e-22,0],[e-21,9],[e-19,l-15],[e-16,l-10],[e-13,l-5],[e-8,l-1],[e-2,l+1.2],[e+1,l+.6],[e+1,l-1.5],[e-3,l-3]],m=torno(c,[0,0,1],pf,144);
  for(let i=0;i<5;i++){const a=(giro+72*i)*g,p=([r,t,q])=>[c[0]+r*Math.cos(a)-t*Math.sin(a),c[1]+r*Math.sin(a)+t*Math.cos(a),...(q?[1]:[])];
    for(const s of [1,-1])m.junta(placa([[222,34,1],[213,26],[200,23.5],[140,21],[80,19],[40,22,1],[40,4,1],[74,7.5],[140,9.5],[198,12],[212,9],[222,2,1]].map(([r,t,q])=>p([r,s*t,q])),-13,13,{passo:7,ch:5}));
    m.junta(placa([[36,-22,1],[66,-19],[76,-12],[78,0],[76,12],[66,19],[36,22,1]].map(p),-15,15,{passo:8,ch:4}))}
  add('roda_'+nome+'_a1618','roda',m,38);
}
/* Peça preta facetada entre a tampa lateral e o cilindro, de 2016 a 2018: face de cima clara, face lisa embaixo e a parede funda do lado do cilindro */
export function caixa16(){
  return casco({pontos:{p1:[566,571,160],p2:[570,557,161],p3:[624,546,155],p4:[667,586,149],p5:[674,615,146],p6:[667,624,146],p7:[610,604,155],o1:[556,574,150],o2:[562,549,150],o3:[626,538,144],o4:[676,584,137],o5:[686,617,134],o6:[676,630,134],o7:[606,613,144],
      w1:[552,574,112],w2:[568,541,112],w3:[628,528,100],w4:[684,580,96],w5:[694,626,92],w6:[680,640,92],w7:[600,620,100]},
    faces:[['p1','p2','p3','p4'],['p1','p4','p7'],['p7','p4','p5','p6'],...[1,2,3,4,5,6,7].flatMap(i=>{const j=i%7+1;return [['p'+i,'p'+j,'o'+j,'o'+i],['o'+i,'o'+j,'w'+j,'w'+i]]})],
    vincos:[[['p1','p2','p3','p4','p5','p6','p7','p1'],5],[['o1','o2','o3','o4','o5','o6','o7','o1'],5],[['p7','p4'],5],...[1,2,3,4,5,6,7].map(i=>[['p'+i,'o'+i,'w'+i],3])],nivel:3,aba:6,fora:p=>[p[0]-625,p[1]-585,p[2]-100]});
}

export function plasticosFan16({poe,par}){
  const tq=tanqueFan(true);poe('tanque','tanque',tq.corpo,80);poe('aro_tanque','metal',tq.tampa.aro,34);poe('tampa_tanque','grafite',tq.tampa.tampa,34);
  const av=avisoTanque(tq.corpo);poe('r_aviso_tanque','placa',av.papel,30);poe('r_aviso_linhas','preto',av.linhas,30);
  par('aba','pintura',aba16(tq.corpo),46);par('aba_interna','fosco',abaInterna16(),34);
  par('tampa_lateral','lateral',tampaFan(true),30);par('tampa_moldura_a1617','fosco',molduraTampa(true),24);par('tampa_moldura_a1821','lateral',molduraTampa(),30);par('paraf_lateral','inox',allen([454,438,163],[0,0,1],7));
  par('rabeta','rabeta',rabetaFan(),44);poe('rabeta_central','fosco',rabetaCentralFan(),44);
  /* nas três fotos de 2016 a crista do para-lama é mais alta que na Titan, e mais ainda na quina de trás */
  const pl=paralama();pl.move(p=>{const r=x=>{x=lim(x);return x*x*(3-2*x)};return [p[0],p[1]+r((p[0]-1135)/30)*Math.max(r((p[1]-575)/40),r((78-Math.abs(p[2]))/34)*r((p[0]-1300)/80))*mix(14,8,r((p[0]-1170)/110)),p[2]]});pl.uv=pl.v.map(uvPara);poe('paralama_dianteiro','pintura2',pl,46);
  par('lateral_farol','bico',lateralFarol16(),38);
  poe('bolha','fosco',J(bolha16(),fundoFarol16()),22);poe('aranha','fosco',aranha16(),36);
}
