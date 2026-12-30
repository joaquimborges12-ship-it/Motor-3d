// Freio traseiro da ESDD com CBS: pinça de um êmbolo, cilindro mestre e a válvula PCV, que leva parte da força do pedal para a frente.
// Lugar da PCV, das mangueiras e do tubo: desenhos 22-10, 22-16 e 22-18 do suplemento. Caminho do tubo por dentro da moto: aproximado.
import {tubo,cil,torno,placa,contorno,chapa,circulo,parafuso,allen,caixa,soma,sub,uni,mix} from '../../carenagens/gerador/geo.mjs';
import {G} from '../../carenagens/gerador/resto.mjs';
import {pastilha} from './pastilha.mjs';
import {TAU,LD,Zd,Ze,J,anel,CT,olhal,sangrador,tampaSangrador,oring,pistaGasta} from './comum.mjs';
export const PINO_HASTE=[0,0,0],ZM=112.5;
const mix3=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t));
/* do bico do reservatório ao do cilindro mestre */
export const CAM_RES=(c=>[[c[0]+13,c[1]-32,104],[302,470,104],[328,463,104],[356,456,104],[379,444,105],[392,425,108.5],[398,406,112],[406,395,ZM]])(G(636,850,104));
/* Pinça e suporte: contornos tirados de duas fotos retas da peça solta, uma de cada lado, giradas para o lugar dela na moto */
const gira=(x,y,g,k)=>[(x*Math.cos(g)-y*Math.sin(g))/k,310+(x*Math.sin(g)+y*Math.cos(g))/k];
export const S2=(px,py)=>gira(px-790,340-py,.693,3.7),S6=(px,py)=>gira(1175-px,1100-py,.222,4.1);
const s2=l=>l.map(p=>[...S2(p[0],p[1]),...(p[2]?[1]:[])]),s6=l=>l.map(p=>[...S6(p[0],p[1]),...(p[2]?[1]:[])]);
export const CYT=[...S2(1097,228),86],PINOT=S2(1087,60),L1=S2(975,178),L2=S2(1180,372),EB=[Math.cos(.693),Math.sin(.693),0];
export function freioTraseiro({cbs=true}={}){
  const out=[],add=(id,mat,m,a)=>out.push(['r_'+id,mat,m,a]),em=(l,z)=>l.map(p=>G(p[0],p[1],p[2]??z)),pl=(l,z)=>l.map(p=>{const q=G(p[0],p[1],z);return p[2]?[q[0],q[1],1]:[q[0],q[1]]});
  const cy=CYT,pin=PINOT,P=(r,g)=>[r*Math.cos(g),310+r*Math.sin(g)];
  const oB=soma([...S2(1212,264),81],EB,6.4),og=[...S2(1155,92),82],dg=uni([...S2(1160,42),0].map((x,i)=>x-[...S2(1155,92),0][i]));
  /* corpo da pinça, do lado de fora do disco */
  const corpo=contorno(s2([[1056,58],[1066,38],[1087,30],[1108,38],[1118,58],[1121,92],[1190,96],[1200,104],[1196,132],[1172,160],[1178,196],[1200,222],[1206,240],[1206,292],[1192,310],[1160,318],[1150,338],[1204,352],[1212,372],[1200,392],[1172,394],[1112,350],[1096,300],[1050,282],[1030,250],[1024,214],[994,212],[966,214],[942,196],[938,170],[952,148],[976,142],[1010,152],[1030,166],[1034,136],[1046,108],[1042,82]]),2.5);
  const m=J(chapa(corpo,[circulo(cy[0],cy[1],16.3,44),circulo(...pin,3.4,16),circulo(...L1,5.2,20)],73,85),torno([cy[0],cy[1],0],Zd,[[16.3,73],[16.3,91],[0,91],[0,95.4],[17,95.4],[18.4,94.6],[19.2,93],[19.6,84]],52));
  /* reforços: ressalto do sangrador, da mangueira e a nervura entre os dois */
  m.junta(torno(og,dg,[[8.4,-16],[8.4,-2],[7.4,0],[4.4,0],[4.4,-6],[0,-6]],28)).junta(torno(soma(oB,EB,-6.4),EB,[[10.4,-18],[10.4,-1],[9.4,.4],[4.6,.4]],32));
  m.junta(placa(contorno(s2([[1122,118],[1192,102],[1196,128],[1168,160],[1130,168]]),3),84,91,{ch:2})).junta(placa(contorno(s2([[1160,196],[1200,226],[1204,290],[1160,308],[1140,268]]),3),84,92,{ch:2.4}));
  m.junta(torno([...pin,0],Zd,[[3.4,72.8],[8,72.8],[8.4,73.4],[8.4,87],[7.6,88],[3.4,88]],28)).junta(torno([...L1,0],Zd,[[5.2,77],[9.4,77],[9.8,78],[9.8,92],[9.2,92.8],[5.2,92.8]],32));
  /* braço do guia da frente: cilindro inteiriço que afina na ponta */
  m.junta(torno([...L2,0],Zd,[[0,72.8],[8.8,72.8],[8.8,86],[7.4,100],[6.6,102],[0,102]],30));
  /* ponte por cima do disco e o lado da roda, aberto no meio */
  m.junta(placa(contorno(s6([[770,846],[775,768],[794,752],[862,676],[944,672],[966,682],[960,696],[884,708],[816,780],[806,836]]),3),40,80,{ch:2}));
  const boca=[];for(let k=0;k<=14;k++){const g=mix(-.75,3.55,k/14);boca.push([948+74*Math.cos(g),850-74*Math.sin(g)])}
  m.junta(chapa(contorno(s6([[765,852],[775,768],[794,752],[862,676],[944,672],[992,660],[1006,642],[1026,636],[1048,646],[1056,668],[1048,700],[1052,730],[1072,804],[1034,842],...boca,[926,946],[900,968],[882,956]]),2.5).map(p=>{const r=Math.hypot(p[0],p[1]-310),k=Math.max(1,72.5/r);return [p[0]*k,310+(p[1]-310)*k]}),[circulo(...pin,3.4,16)],37.5,47.2));
  m.junta(placa(contorno(s6([[790,844],[798,776],[868,698],[944,692],[1010,700],[1040,780],[1026,792],[990,762],[948,750],[900,764],[866,800],[856,850],[866,900],[850,898]]),3),33.8,39,{ch:2.2}));
  add('pinca_tras','fundido',m,34);
  /* suporte: fundido inteiriço, com o olhal do eixo, os dois guias e o pé que corre na balança */
  const sup=contorno(s2([[738,292],[762,272],[800,262],[850,228],[900,170],[936,146],[974,140],[1004,152],[1014,180],[1000,216],[984,244],[992,276],[1016,300],[1066,322],[1118,346],[1160,356],[1196,350],[1216,372],[1206,402],[1176,430],[1168,470],[1160,496,1],[1112,584,1],[1010,530],[860,440],[826,404],[790,412],[750,396],[722,360],[720,322]]),4);
  const su=J(chapa(sup,[circulo(0,310,17.4,40),circulo(...L1,3.6,18)],66,69.6),torno([0,310,0],Zd,[[17.4,62.6],[21.5,62.6],[22.5,63.6],[22.5,70.6],[21.6,71.5],[17.4,71.5]],44));
  /* nervuras em volta, como na foto, e os dois frisos do pé */
  const nerv=(l,w=8)=>{const c=contorno(l,9,false),lado=k=>c.map((p,i)=>{const a=c[Math.max(0,i-1)],b=c[Math.min(c.length-1,i+1)],n=Math.hypot(b[0]-a[0],b[1]-a[1]);return [p[0]-(b[1]-a[1])/n*k,p[1]+(b[0]-a[0])/n*k]});su.junta(placa(s2([...lado(w),...lado(-w).reverse()]),69,71.5,{ch:1.1,passo:1e4}))};
  nerv([[846,254],[892,212],[944,196]]);nerv([[850,296],[886,262],[936,232]]);nerv([[866,322],[960,316],[1040,350],[1100,376]]);nerv([[936,346],[1010,398],[1140,470]],9);nerv([[846,392],[990,478],[1104,546]],10);nerv([[968,232],[974,262],[1000,300]]);
  su.junta(torno([...L1,0],Zd,[[3.6,65],[9,65],[9.4,66],[9.4,71],[8.8,71.6],[3.6,71.6]],30)).junta(torno([...L2,0],Zd,[[0,63.4],[10,63.4],[10.6,64],[10.6,70],[10,71],[0,71]],30));
  su.junta(torno([...L1,0],Zd,[[3.6,66],[4.6,66],[4.6,88],[3.6,89],[0,89]],18));
  add('suporte_pinca_tras','fundido',su,32);
  add('embolo_pinca_tras','inox',torno([cy[0],cy[1],0],Zd,[[12.6,73],[12.6,85],[0,85],[0,89.6],[15,89.6],[16,88.6],[16,73.2],[15.4,72.4],[13,72.4],[12.6,73]],48),30);
  add('vedador_embolo_tras','borracha',torno([cy[0],cy[1],0],Zd,[[16.05,81],[18.4,81],[18.4,83.6],[16.05,83.6],[16.05,81]],48));
  add('guarda_po_embolo_tras','borracha',torno([cy[0],cy[1],0],Zd,[[16.05,75],[18.2,75],[18.2,77.4],[17,77.4],[16.8,76.4],[16.05,76.4],[16.05,75]],48));
  /* mola: chapinha debaixo da ponte, apoiada nos ressaltos das pastilhas */
  add('mola_pastilha_tras','inox',J(placa(contorno(s6([[850,722],[872,716],[944,706],[944,711],[874,720],[854,728]]),2),50,70,{ch:.2}),...[53,67].map(z=>placa(contorno(s6([[866,718],[872,716],[880,762],[874,764]]),2),z-2.5,z+2.5,{ch:.2}))),30);
  add('pino_pastilha_tras','inox',torno([...pin,0],Zd,[[0,37.6],[2.4,37.6],[3.1,40],[3.1,82],[3.9,83],[3.9,87],[2,87],[2,85],[0,85]],20));
  add('tampao_pino_tras','zinco',torno([...pin,0],Zd,[[0,87.2],[5,87.2],[5.6,88],[5.6,90],[4.8,90.8],[2.6,90.8],[2.6,89],[0,89]],20));
  add('pinos_pinca_tras','borracha',J(torno([...L1,0],Zd,[[4.7,71.8],[8,71.8],[8,73],[6.8,74],[8,75],[8,76.4],[4.7,76.8]],28),torno([...L1,0],Zd,[[5,92.6],[8.6,92.6],[9,94],[8.4,99],[6.4,101],[0,101.4]],28),torno([...L2,0],Zd,[[6,71.2],[9.2,71.2],[9.2,72.7],[6,72.7]],26)));
  add('sangrador_tras','zinco',sangrador(og,dg));add('tampa_sangrador_tras','borracha',tampaSangrador(og,dg));
  /* pastilhas: a de fora e a de dentro são espelhadas */
  {const g=-.4224,c=Math.cos(g),q=Math.sin(g);for(const [n,id,f] of [['1','tras_b',([x,y,z])=>[pin[0]-x*c-y*q,pin[1]-x*q+y*c,72.4-z]],['2','tras_a',([x,y,z])=>[pin[0]+x*c-y*q,pin[1]+x*q+y*c,47.6+z]]]){const p=pastilha(id);
    add('pastilha_tras_chapa'+n,'preto',p.chapa.move(f),30);add('pastilha_tras_massa'+n,'pastilha',p.lona.move(f),30);add('pastilha_tras_massa'+n+'__gasta','pastilha',p.gasta.move(f),30)}}
  /* disco gasto: pista funda com degrau na beirada */
  {const fu=[];for(let i=0;i<14;i++)for(const [r,o] of [[103,0],[94,.36],[84,.7]])fu.push(circulo(...P(r,(i+o)/14*TAU),3.8,14));
    add('disco_tras__gasta','disco',J(chapa(circulo(0,310,110,140),[circulo(0,310,107,130)],58,62),chapa(circulo(0,310,75,110),[circulo(0,310,70,100)],58,62),pistaGasta(CT,75,107,fu,60)),38)}
  /* ---------- Cilindro mestre, em pé ---------- */
  /* fora do quadro (face em 99) e da balança (97,4). Altura e tamanho conferidos na foto de estúdio de 2016 e na da moto real */
  const top=[431.5,431,ZM],fim=[431.5,355,ZM],dn=[0,-1,0],Y=y=>[top[0],top[1]-y,ZM],H=top[1]-fim[1];
  add('mestre_tras','preto',J(torno(top,dn,[[0,-4],[8,-4],[11,-1],[11,H-14],[13,H-13],[13,H+1],[11,H+3],[8.8,H+3],[8.8,4],[0,4]],32),torno(soma(top,[0,1,0],2),[0,1,0],[[8,-4],[8,6],[4,6]],22),cil([431.5,391,ZM],[410,394,ZM],7,20),torno([412.5,393.6,ZM],uni([-1,.1,0]),[[6,0],[6,8],[7,9],[7,12],[0,12]],18),
    placa(contorno([[436,428],[448,428],[459,424],[460,410],[446,402],[442,396],[446,386],[459,380],[458,366],[447,364],[436,364]],3),99.2,107,{ch:1.4})),34);
  {const l=[];for(let i=0;i<=108;i++){const k=i/108,g=k*6*TAU;l.push([top[0]+mix(5,7.2,k)*Math.cos(g),top[1]-mix(6,34,k),ZM+mix(5,7.2,k)*Math.sin(g)])}add('mola_mestre_tras','mola_aco',tubo(l,.8,{lados:6,passo:60}),60)}
  add('copo_mestre_tras','borracha',torno(Y(0),dn,[[0,38],[7,38],[8.4,37],[8.7,34],[7.4,34.4],[6.4,36],[0,36]],32));
  add('embolo_mestre_tras','aco_escovado',J(torno(Y(0),dn,[[0,38.4],[8.6,38.4],[8.6,41],[5,42],[5,58],[8.6,59],[8.6,61],[7,61.4],[7,64.6],[8.6,65],[8.6,70],[5,72],[4,70],[0,69]],32)),30);
  add('copo2_mestre_tras','borracha',torno(Y(0),dn,[[7.1,64.6],[8.2,64.6],[8.75,61.6],[7.1,62.4],[7.1,64.6]],32));
  add('trava_mestre_tras','aco_escuro',torno(Y(0),dn,[[5.6,H-2],[9.1,H-2],[9.1,H-1],[5.6,H-1],[5.6,H-2]],28));
  add('fole_mestre_tras','borracha',torno(Y(H+3),dn,[[9.6,-2],[9.8,1],[7.6,3],[9,5],[7,7],[8.4,9],[4.6,12]],28));
  add('haste_mestre_tras','zinco',J(cil(Y(H-14),Y(H+30),3.9,16),torno(Y(H-14),dn,[[0,-3],[2.6,-2],[3.9,0]],16),torno(Y(H+17),dn,[[7,0],[7,5],[4,5.5]],6),caixa(Y(H+27),[15,8,15],1.5),...LD.map(s=>caixa([top[0],top[1]-H-36,ZM+6*s],[14,18,3],1))),34);
  PINO_HASTE.splice(0,3,top[0],top[1]-H-39,ZM);
  add('pino_haste_tras','zinco',cil([top[0],top[1]-H-39,ZM-10],[top[0],top[1]-H-39,ZM+11],3.4,14));
  add('paraf_mestre_tras','zinco',J([[452.5,417.5],[452.5,373]].map(p=>J(parafuso([...p,107],Zd,5.4,6),cil([...p,98.2],[...p,108],2.9,14)))));
  /* mangueira do reservatório: desce por fora da balança até o bico do cilindro */
  add('mangueira_reservatorio','borracha',tubo(CAM_RES,6.2,{lados:14}),70);
  add('abracadeira_mangueira','zinco',J(torno(mix3(CAM_RES[0],CAM_RES[1],.5),uni(sub(CAM_RES[1],CAM_RES[0])),[[6.6,-3],[7.8,-3],[7.8,3],[6.6,3]],20),torno(mix3(CAM_RES.at(-1),CAM_RES.at(-2),.45),uni(sub(CAM_RES.at(-1),CAM_RES.at(-2))),[[6.6,-3],[7.8,-3],[7.8,3],[6.6,3]],20)))
  const oco=(o,d)=>J(torno(soma(o,d,-12),d,[[0,0],[4.4,0],[4.8,1],[4.8,18]],20),parafuso(soma(o,d,7),d,6,7)),arr=(o,d)=>J([-6,6].map(k=>anel(soma(o,d,k),d,5.2,8,-.8,.8,.2,28)));
  const presilha=(p,q)=>add('presilha_tras','zinco',J(torno(p,uni([1,.25,0]),[[5.2,-6],[7,-6],[7,6],[5.2,6]],20),placa(contorno([[q[0]-6.5,q[1]-7],[q[0]+6.5,q[1]-7],[p[0]+6,p[1]-3],[p[0]-6,p[1]-3]],3),97.4,99.6,{ch:.5}),parafuso([q[0],q[1],99],Zd,4.6,5)));
  if(!cbs){
    /* sem CBS (2015 a 2017): uma mangueira só, do cilindro mestre direto para a pinça, por cima da balança. Caminho aproximado */
    const pM=soma(top,[0,1,0],14),dM=uni([-.86,-.02,-.5]),dB=uni([.6,-.72,.34]),c=[soma(pM,dM,30),[395,443,91],[380,434,85],[362,421,84],[340,410,88],[312,402,97],[280,395,103],...em([[611,949,103],[596,952,103],[560,957,99]]),soma(oB,dB,36)];
    add('flexivel_tras','borracha',tubo(c,5,{lados:12}),70);add('flexivel_tras_ponta','zinco',J(olhal(pM,[0,1,0],dM,22),olhal(oB,EB,dB,24)),34);presilha(G(611,949,103),G(611,967,103));
    for(const [n,o,d] of [['tras',pM,[0,1,0]],['pinca_tras',oB,EB]]){add('paraf_oco_'+n,'zinco',oco(o,d),34);add('arruela_oco_'+n,'polido',arr(o,d))}
    return {pecas:out,camMP:[pM,...c,oB]}}
  /* ---------- PCV e o caminho do fluido ---------- */
  const a=[338,514,90],b=[418,496,90],dv=uni(sub(b,a)),V=(k,z=0)=>soma([a[0],a[1],90+z],dv,k),sobe=uni([-dv[1],dv[0],0]);
  add('pcv','fundido_liso',J(torno(a,dv,[[0,-4],[8,-4],[10.6,-1],[10.6,30],[12,32],[12,62],[10.6,64],[10.6,80],[8,83],[0,83]],32),cil(V(14),soma(V(14),sobe,19),6.6,20),cil(V(66),soma(V(66),sobe,17),6.6,20),cil(V(40),soma(V(40),sobe,-17),6.6,20),...[24,56].map(k=>torno(soma(V(k),sobe,-11),Zd,[[3.2,-9],[6.4,-9],[6.4,9],[3.2,9]],20))),34);
  add('suporte_pcv','preto',placa(contorno([[...V(14)].slice(0,2),[...soma(V(66),sobe,2)].slice(0,2),[...soma(V(70),sobe,-20)].slice(0,2),[...soma(V(12),sobe,-20)].slice(0,2)],4),76.5,79.4,{ch:.6}));
  add('paraf_pcv','zinco',J([24,56].map(k=>parafuso(soma(V(k,9.6),sobe,-11),Zd,4.4,5))),34);
  const pT=soma(V(66),sobe,22.5),pM=soma(top,[0,1,0],14),pC=soma(V(40),sobe,-22.5),pB=oB;const cT=uni([.75,.2,.35]),dC=uni([-.5,-.85,-.25]),dB=uni([.6,-.72,.34]),dM=uni([.7,.5,.4]);
  const tT=[soma(pT,cT,34),[486,532,104],[494,500,110],[476,486,113],soma(pM,dM,34)],tC=[soma(pC,dC,34),[334,424,84],[312,404,93],...em([[640,941,103],[596,952,103],[560,957,99]]),soma(pB,dB,36)];
  add('flexivel_mestre_pcv','borracha',tubo(tT,5,{lados:12}),70);add('flexivel_mestre_pcv_ponta','zinco',J(olhal(pT,sobe,cT,22),olhal(pM,[0,1,0],dM,22)),34);
  add('flexivel_tras','borracha',tubo(tC,5,{lados:12}),70);add('flexivel_tras_ponta','zinco',J(olhal(pC,sobe,dC,22),olhal(pB,EB,dB,24)),34);
  presilha(G(611,949,103),G(611,967,103));
  const men=sobe.map(x=>-x),oc=[[pT,sobe],[pM,[0,1,0]],[pC,men],[pB,EB]];
  for(const [n,l] of [['tras',oc.slice(0,3)],['pinca_tras',oc.slice(3)]]){add('paraf_oco_'+n,'zinco',J(l.map(p=>oco(...p))),34);add('arruela_oco_'+n,'polido',J(l.map(p=>arr(...p))))}
  const tb=[soma(V(14),sobe,18),soma(V(14),sobe,30),[372,585,80],[430,650,66],[520,712,56],[640,762,50],[770,800,46],[850,828,44],[904,850,44]];
  add('tubo_cbs','aco_escuro',J(tubo(tb,2.6,{lados:10}),torno(soma(V(14),sobe,17),sobe,[[5.6,0],[5.6,9],[3,10]],6),torno([897,848,44],uni([.9,.34,0]),[[6,-8],[6,6],[4,8]],6)),60);
  return {pecas:out,camMP:[pM,...[...tT].reverse(),pT],camPC:[pC,...tC,pB],camTubo:tb};
}
