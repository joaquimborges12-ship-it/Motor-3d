// Freio traseiro da ESDD com CBS: pinça de um êmbolo, cilindro mestre e a válvula PCV, que leva parte da força do pedal para a frente.
// Lugar da PCV, das mangueiras e do tubo: desenhos 22-10, 22-16 e 22-18 do suplemento. Caminho do tubo por dentro da moto: aproximado.
import {tubo,cil,torno,placa,contorno,chapa,circulo,parafuso,allen,caixa,soma,sub,uni,mix} from '../../carenagens/gerador/geo.mjs';
import {G} from '../../carenagens/gerador/resto.mjs';
import {TAU,LD,Zd,Ze,J,anel,CT,olhal,sangrador,tampaSangrador,oring,pistaGasta} from './comum.mjs';
export const PINO_HASTE=[0,0,0];
export const CYT=G(457,949,86);
export function freioTraseiro(){
  const out=[],add=(id,mat,m,a)=>out.push(['r_'+id,mat,m,a]),em=(l,z)=>l.map(p=>G(p[0],p[1],p[2]??z)),pl=(l,z)=>l.map(p=>{const q=G(p[0],p[1],z);return p[2]?[q[0],q[1],1]:[q[0],q[1]]});
  const P=(r,g)=>[r*Math.cos(g),310+r*Math.sin(g)],set=(r0,r1,g0,g1)=>{const l=[];for(let k=0;k<=8;k++)l.push(P(r1,mix(g0,g1,k/8)));for(let k=0;k<=8;k++)l.push(P(r0,mix(g1,g0,k/8)));return l};
  const cy=CYT,ei=[Math.cos(.78),Math.sin(.78),0],bt=G(478,938,80),pin=P(109,1.08),oB=G(500,953,90),og=G(446,914,78),dg=uni([-.3,1,0]);
  const c=contorno(pl([[441,915],[452,909],[453,900],[462,896],[473,903],[471,914],[483,925],[498,934],[501,946],[497,958],[488,962],[478,959],[472,964],[455,967],[442,959],[438,945],[441,932]],80),3);
  add('pinca_tras','fundido',J(chapa(c,[circulo(cy[0],cy[1],17.4,44),circulo(...pin,3.4,16)],69.5,84),torno([cy[0],cy[1],0],Zd,[[17.4,72],[17.4,90],[0,90],[0,94],[17.5,94],[18.5,95],[20,94.4],[21.5,92],[21.5,80]],44),
    placa(contorno(set(74,124,.72,1.48),3),41,50,{ch:2}),placa(contorno(set(113,125,.8,1.4),3),41,80,{ch:2}),torno(soma([oB[0],oB[1],0],Zd,0),Zd,[[4.6,70],[8.5,70],[9,72],[9,84],[8,85],[4.6,85]],24),cil(soma(bt,ei,-8),soma(bt,ei,6),8.5,24),cil(G(447,930,78),G(462,920,78),7,20)),34);
  add('embolo_pinca_tras','inox',torno([cy[0],cy[1],0],Zd,[[12.6,68.6],[12.6,84],[0,84],[0,88.6],[15,88.6],[16,87.6],[16,69],[15.4,68.2],[13,68.2],[12.6,68.6]],48),30);
  add('vedador_embolo_tras','borracha',torno([cy[0],cy[1],0],Zd,[[16.05,79],[18.4,79],[18.4,81.6],[16.05,81.6],[16.05,79]],48));
  add('guarda_po_embolo_tras','borracha',torno([cy[0],cy[1],0],Zd,[[16.05,72],[18.2,72],[18.2,74.4],[17,74.4],[16.8,73.4],[16.05,73.4],[16.05,72]],48));
  add('mola_pastilha_tras','inox',placa(contorno(set(110.6,111.6,.86,1.34),2),45,72,{ch:.2}),30);
  add('pino_pastilha_tras','inox',torno([...pin,0],Zd,[[0,42],[2.4,42],[3.1,44],[3.1,79],[4,80],[4,85],[2,85],[2,83],[0,83]],18));
  add('tampao_pino_tras','zinco',torno([...pin,0],Zd,[[0,85.2],[5,85.2],[5.6,86],[5.6,88],[4.8,88.8],[2.6,88.8],[2.6,87],[0,87]],20));
  add('pinos_pinca_tras','borracha',J(torno(soma(bt,ei,11),ei,[[7,-5],[7,0],[10,1.5],[10,8],[8,9.5],[10,11],[10,17],[7,19],[0,19]],24),torno(G(430,957,80),Zd,[[8,-10],[8,2],[6.5,4],[0,4]],24)));
  add('sangrador_tras','zinco',sangrador(og,dg));add('tampa_sangrador_tras','borracha',tampaSangrador(og,dg));
  const pg=set(74,106,.74,1.46),orelha=[...set(74,106,.74,1.46).slice(0,3),P(114,1.0),P(116,1.08),P(114,1.16),...set(74,106,.74,1.46).slice(6)],gomo=s=>set(77,104,s?.78:1.115,s?1.085:1.42);
  for(const [n,a,b,e] of [['1',68.2,65.4,62.3],['2',51.8,54.6,57.7]]){const m=(f,ch)=>J([0,1].map(s=>placa(contorno(gomo(s),3),Math.min(b,f),Math.max(b,f),{ch})));
    add('pastilha_tras_chapa'+n,'aco_escuro',chapa(contorno(orelha,3),[circulo(...pin,3.7,16)],Math.min(a,b),Math.max(a,b)),30);add('pastilha_tras_massa'+n,'pastilha',m(e,.6),34);add('pastilha_tras_massa'+n+'__gasta','pastilha',m(b+Math.sign(e-b)*.9,.2),34)}
  /* disco gasto: pista funda com degrau na beirada */
  {const fu=[];for(let i=0;i<14;i++)for(const [r,o] of [[103,0],[94,.36],[84,.7]])fu.push(circulo(...P(r,(i+o)/14*TAU),3.8,14));
    add('disco_tras__gasta','disco',J(chapa(circulo(0,310,110,140),[circulo(0,310,107,130)],58,62),chapa(circulo(0,310,75,110),[circulo(0,310,70,100)],58,62),pistaGasta(CT,75,107,fu,60)),14)}
  /* ---------- Cilindro mestre, em pé ---------- */
  const top=G(757,902,108),fim=G(757,972,108),dn=[0,-1,0],Y=y=>[top[0],top[1]-y,108],H=top[1]-fim[1];
  add('mestre_tras','preto',J(torno(top,dn,[[0,-4],[8,-4],[11,-1],[11,H-14],[13,H-13],[13,H+1],[11,H+3],[8.8,H+3],[8.8,4],[0,4]],32),torno(soma(top,[0,1,0],2),[0,1,0],[[8,-4],[8,6],[4,6]],22),cil(G(757,945,108),G(740,943,108),7,20),torno(G(742,943,108),uni([-1,.1,0]),[[6,0],[6,8],[7,9],[7,12],[0,12]],18),
    placa(contorno(pl([[762,905],[776,908],[778,922],[766,930],[766,950],[778,952],[776,964],[762,964]],104),3),100,108,{ch:1.4})),34);
  {const l=[];for(let i=0;i<=108;i++){const k=i/108,g=k*6*TAU;l.push([top[0]+mix(5,7.2,k)*Math.cos(g),top[1]-mix(6,34,k),108+mix(5,7.2,k)*Math.sin(g)])}add('mola_mestre_tras','mola_aco',tubo(l,.8,{lados:6,passo:60}),60)}
  add('copo_mestre_tras','borracha',torno(Y(0),dn,[[0,38],[7,38],[8.4,37],[8.7,34],[7.4,34.4],[6.4,36],[0,36]],32));
  add('embolo_mestre_tras','aco_escovado',J(torno(Y(0),dn,[[0,38.4],[8.6,38.4],[8.6,41],[5,42],[5,58],[8.6,59],[8.6,61],[7,61.4],[7,64.6],[8.6,65],[8.6,70],[5,72],[4,70],[0,69]],32)),30);
  add('copo2_mestre_tras','borracha',torno(Y(0),dn,[[7.1,64.6],[8.2,64.6],[8.75,61.6],[7.1,62.4],[7.1,64.6]],32));
  add('trava_mestre_tras','aco_escuro',torno(Y(0),dn,[[5.6,H-2],[9.1,H-2],[9.1,H-1],[5.6,H-1],[5.6,H-2]],28));
  add('fole_mestre_tras','borracha',torno(Y(H+3),dn,[[9.6,-2],[9.8,1],[7.6,3],[9,5],[7,7],[8.4,9],[4.6,12]],28));
  add('haste_mestre_tras','zinco',J(cil(Y(H-24),Y(H+30),3.9,16),torno(Y(H-24),dn,[[0,-3],[2.6,-2],[3.9,0]],16),torno(Y(H+17),dn,[[7,0],[7,5],[4,5.5]],6),caixa(Y(H+27),[15,8,15],1.5),...LD.map(s=>caixa([top[0],top[1]-H-36,108+6*s],[14,18,3],1))),34);
  PINO_HASTE.splice(0,3,top[0],top[1]-H-39,108);
  add('pino_haste_tras','zinco',cil([top[0],top[1]-H-39,97],[top[0],top[1]-H-39,119],3.4,14));
  /* ---------- PCV e o caminho do fluido ---------- */
  const a=[338,514,90],b=[418,496,90],dv=uni(sub(b,a)),V=(k,z=0)=>soma([a[0],a[1],90+z],dv,k),sobe=uni([-dv[1],dv[0],0]);
  add('pcv','fundido_liso',J(torno(a,dv,[[0,-4],[8,-4],[10.6,-1],[10.6,30],[12,32],[12,62],[10.6,64],[10.6,80],[8,83],[0,83]],32),cil(V(14),soma(V(14),sobe,19),6.6,20),cil(V(66),soma(V(66),sobe,17),6.6,20),cil(V(40),soma(V(40),sobe,-17),6.6,20),...[24,56].map(k=>torno(soma(V(k),sobe,-11),Zd,[[3.2,-9],[6.4,-9],[6.4,9],[3.2,9]],20))),34);
  add('suporte_pcv','preto',placa(contorno([[...V(14)].slice(0,2),[...soma(V(66),sobe,2)].slice(0,2),[...soma(V(70),sobe,-20)].slice(0,2),[...soma(V(12),sobe,-20)].slice(0,2)],4),76.5,79.4,{ch:.6}));
  add('paraf_pcv','zinco',J([24,56].map(k=>parafuso(soma(V(k,9.6),sobe,-11),Zd,4.4,5))),34);
  const pT=soma(V(66),sobe,22.5),pM=soma(top,[0,1,0],14),pC=soma(V(40),sobe,-22.5),pB=soma(oB,Zd,1);const cT=uni([.75,.2,.35]),dC=uni([-.5,-.85,.1]),dB=uni([.95,-.2,.15]),dM=uni([.7,.5,.4]);
  const tT=[soma(pT,cT,34),[486,532,104],[494,500,110],[476,486,113],soma(pM,dM,34)],tC=[soma(pC,dC,34),[326,434,99],...em([[640,941,103],[596,952,103],[560,957,99]]),soma(pB,dB,36)];
  add('flexivel_mestre_pcv','borracha',tubo(tT,5,{lados:12}),70);add('flexivel_mestre_pcv_ponta','zinco',J(olhal(pT,sobe,cT,22),olhal(pM,[0,1,0],dM,22)),34);
  add('flexivel_tras','borracha',tubo(tC,5,{lados:12}),70);add('flexivel_tras_ponta','zinco',J(olhal(pC,sobe,dC,22),olhal(pB,Zd,dB,24)),34);
  {const p=G(611,949,103),q=G(611,967,103);add('presilha_tras','zinco',J(torno(p,uni([1,.25,0]),[[5.2,-6],[7,-6],[7,6],[5.2,6]],20),placa(contorno([[q[0]-6.5,q[1]-7],[q[0]+6.5,q[1]-7],[p[0]+6,p[1]-3],[p[0]-6,p[1]-3]],3),97.4,99.6,{ch:.5}),parafuso([q[0],q[1],99],Zd,4.6,5)))}
  const oco=(o,d)=>J(torno(soma(o,d,-12),d,[[0,0],[4.4,0],[4.8,1],[4.8,18]],20),parafuso(soma(o,d,7),d,6,7)),arr=(o,d)=>J([-6,6].map(k=>anel(soma(o,d,k),d,5.2,8,-.8,.8,.2,28))),men=sobe.map(x=>-x),oc=[[pT,sobe],[pM,[0,1,0]],[pC,men],[pB,Zd]];
  for(const [n,l] of [['tras',oc.slice(0,3)],['pinca_tras',oc.slice(3)]]){add('paraf_oco_'+n,'zinco',J(l.map(p=>oco(...p))),34);add('arruela_oco_'+n,'polido',J(l.map(p=>arr(...p))))}
  const tb=[soma(V(14),sobe,18),soma(V(14),sobe,30),[372,585,80],[430,650,66],[520,712,56],[640,762,50],[770,800,46],[850,828,44],[904,850,44]];
  add('tubo_cbs','aco_escuro',J(tubo(tb,2.6,{lados:10}),torno(soma(V(14),sobe,17),sobe,[[5.6,0],[5.6,9],[3,10]],6),torno([897,848,44],uni([.9,.34,0]),[[6,-8],[6,6],[4,8]],6)),60);
  return {pecas:out,camMP:[pM,...[...tT].reverse(),pT],camPC:[pC,...tC,pB],camTubo:tb};
}
