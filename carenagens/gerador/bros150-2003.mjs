// Honda Bros 125 de 2003 a 2005 e Bros 150 de 2003 a 2008. Gera ../bros150-2003.js
// Contornos medidos em cima da foto lateral de estúdio da 2003 (1000 x 667 px).
import {allen,curva,campo,painel,grade,tubo,torno,caixa,Malha,mix,suave} from './geo.mjs';
import {nova,grava,tanque,banco,calha,tronco} from './base.mjs';
import {aba03,bico03,lente03,oficina,paralama03,refletor03,tampaFrente03,tampaTras03,tras03,volta} from './plasticos150.mjs';
import {rolante} from './resto.mjs';
const E=2.262,X=u=>(u-215)*E,Y=(u,v)=>(621+.02*(u-215)-v)*E,p3=(u,v,z)=>[X(u),Y(u,v),z];
const G=(u,v,z=0)=>{const k=2.4*(1-Math.abs(z)/3250);return [678+(u-502)*k,568+(382-v)*k,z]};
const {pecas,poe,par,solta}=nova();
const lado=(borda,z,o={})=>painel({borda,P:(u,v)=>G(u,v,z(u,v)),h:3.6,dobra:1.5,mm:2.4,aba:9,...o});
/* ---------- Tanque e abas ---------- */
const topo=curva([[448,319],[456,298],[467,271],[476,243],[490,235],[510,223],[530,214.5],[550,211],[570,214],[585,222],[600,235],[625,249],[645,262]]);
const tq=tanque({de:448,ate:645,topo,baixo:curva([[448,320],[480,328],[530,333],[580,332],[620,315],[645,290]]),larg:curva([[448,100],[465,112],[490,124],[530,136],[570,138],[610,122],[645,90]]),
  perfil:[[0,0],[.02,.34],[.05,.53],[.12,.74],[.27,.9],[.42,.97],[.6,1],[.8,1],[.92,.97],[1,.9]],P:G});poe('tanque','tanque',tq,46);
{const c=G(551,210);poe('tampa_tanque','metal',new Malha().junta(torno([c[0],c[1]+1,0],[-.03,1,0],[[0,9],[14,9],[15,8],[30,8],[33,6],[34,2],[40,2],[42,.5],[42,-8]],56)))}
/* ---------- Plásticos ---------- */
const uv=volta(G,560,290),P=oficina(G,uv);
/* a aba nunca entra no tanque: cada ponto fica pelo menos 14 mm para fora dele */
const foraDoTanque=(u,v,z)=>G(u,v,u<645?Math.max(z,tq.z(u,v)+14):z);
par('aba','pintura',aba03(oficina(foraDoTanque,uv)).junta(allen(foraDoTanque(531,234,100),[0,0,1],7)).junta(allen(G(589,350,158.5),[0,0,1],7)),42);
poe('bico','bico',bico03(P),42);
poe('farol_lente','vidro',lente03(P),60);
poe('farol_refletor','cromo',refletor03(G),4);
{const p=G(682,222,0);poe('farol_lampada','lampada',torno([p[0]-6,p[1],0],[1,0,0],[[9,-4],[9,10],[11,14],[11,24],[8,30],[0,32]],28))}
{const [t,pf]=tras03(P,G);poe('tras_farol','fosco',t);poe('paraf_tras_farol','zinco',pf)}
poe('paralama_dianteiro','pintura2',paralama03(G),42);
/* ---------- Banco ---------- */
poe('banco','banco',banco({de:178,ate:478,topo:curva([[178,236],[182,229.5],[190,226.5],[210,228],[250,234],[290,240],[303,243.5],[320,254],[345,263],[370,267.5],[400,268],[425,266],[445,258],[460,248.5],[471,241.5],[478,242]]),
  baixo:curva([[178,239],[186,247],[200,256],[220,264],[240,275],[256,284],[280,292],[320,306],[350,319],[380,331],[400,328.5],[425,321.5],[447,314],[460,290],[470,266],[478,247]]),larg:curva([[178,56],[190,76],[215,92],[300,112],[380,104],[420,88],[450,76],[478,58]]),P:G}),60);
/* ---------- Laterais ---------- */
par('tampa_lateral','lateral',tampaTras03(P),42);
par('tampa_dianteira','escudo',tampaFrente03(P).junta(allen(G(436,374,131.5),[0,0,1],6.5)));
/* ---------- Rabeta: uma peça só, até a ponta ---------- */
const rt=curva([[93,229],[97,225.8],[120,227.6],[150,231],[178,234.5],[187,236]]),rb=curva([[93,231],[100,234],[115,239.6],[140,249],[160,259],[182,270],[187,271]]),rw=curva([[93,34],[97,46],[105,56],[120,66],[150,78],[187,90]]);
const tampo=(s,t)=>{const u=mix(93,187,s),a=mix(-1,1,t),b=Math.abs(a),k=.62,q=b<k?0:(b-k)/(1-k),p=G(u,rt(u)),h=(rb(u)-rt(u))*2.4;return [p[0],p[1]-3*(b/k>1?1:b/k)**2-(h-3)*(q<=0?0:.5*(1-Math.cos(q*Math.PI/2))+.5*q**1.4),Math.sign(a)*(rw(u)*(b<k?b/k*.88:.88+.12*Math.sin(q*Math.PI/2))+(q>0?-3*q:0))]};
poe('rabeta','rabeta',new Malha().junta(grade(tampo,60,60)).junta(grade((s,t)=>{const p=tampo(0,t);return [p[0]+s*7,p[1]-s*3,p[2]*.98]},1,60)).junta(grade((s,k)=>{const p=tampo(s,k?1:0);return [p[0],p[1]+2,p[2]*.95]},60,1)),40);
/* ---------- Alça: um tubo só que passa por trás do banco, com a chapa no meio ---------- */
const meia=[[251,287,118],[244,281,118],[234,272,115],[212,262,108],[192,254.5,102],[181,249,97],[175,240,88],[171.5,229,72],[170.5,225,50],[170.5,224.5,0]].map(p=>G(...p));
poe('alca','alca',new Malha().junta(tubo([...meia,...meia.slice(0,-1).reverse().map(p=>[p[0],p[1],-p[2]])],9,{lados:18,passo:9})).junta(caixa(G(170.5,227.5),[34,7,92],3)).junta(caixa([...G(247,285).slice(0,2),116],[26,30,7],3)).junta(caixa([...G(247,285).slice(0,2),-116],[26,30,7],3)));
/* ---------- Lanterna, para-lama traseiro e placa ---------- */
const lz=k=>(s,t)=>{const a=mix(-1,1,t),b=Math.abs(a),p=G(mix(98.5,116,s**.9),mix(233.5,259,s)),w=mix(54,46,s);return [p[0]+k+b**2.6*mix(34,26,s),p[1]-b**2*5*(1-s)+k*.4,a*w]};
poe('lanterna_lente','lente_vermelha',new Malha().junta(grade(lz(0),24,36)));
{const f=new Malha().junta(grade(lz(15),14,18));for(let i=0;i<4;i++){const s=.14+i*.22;f.junta(tubo([lz(5)(s,.1),lz(4)(s,.3),lz(4)(s,.5),lz(4)(s,.7),lz(5)(s,.9)],2,{lados:6}))}poe('lanterna_fundo','fundo_vermelho',f)}
const pt=new Malha(),cx=lado([[112,240,1],[140,250],[172,265.5,1],[158,274],[138,278],[122,266]],(u,v)=>mix(50,72,(u-112)/60),{h:3.4});pt.junta(cx).junta(cx,true);
pt.junta(calha(G,[116,330],curva([[116,260],[150,268],[200,288],[260,330],[330,366]]),curva([[116,48],[150,66],[230,80],[330,62]]),curva([[116,4],[180,12],[330,10]]))).junta(tronco(G(150,268),G(126,284),62,50,22,14)).junta(tronco(G(128,280),G(63,341),62,38,9,4));poe('paralama_traseiro','fosco',pt);
poe('refletor','lente_vermelha',caixa(G(112,290),[7,24,84],3));poe('placa','placa',tronco(G(112,293),G(72,330),98,98,1.2,1.2));
pecas.push(...rolante({X,Y,p3,poe:solta,serie:'150',cabos:.1,recuoPainel:[-30,-8],escape:'2003',lentePisca:'lente_ambar',piscas:[['f',G(653,175,190).slice(0,2),112,1],['t',G(127,250,120).slice(0,2),58,-1]]}));
await grava('bros150-2003',pecas);
