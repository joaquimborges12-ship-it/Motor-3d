// Honda Bros 150 de 2009 a 2012 e Bros 125 de 2013 a 2015. Gera ../bros150-2009.js
// Contornos medidos em cima da foto lateral oficial da 2009 (800 x 534 px).
import {allen,curva,torno,Malha} from './geo.mjs';
import {nova,grava,tanque} from './base.mjs';
import {traseira150,G09 as G,uv09} from './traseira150.mjs';
import {aba09,bico09,lente09,oficina,paralama09,refletor09,tras09} from './plasticos150.mjs';
import {rolante} from './resto.mjs';
const E=2.262,X=u=>(u-215)*E,Y=(u,v)=>(621+.02*(u-215)-v)*E,p3=(u,v,z)=>[X(u),Y(u,v),z];
const {pecas,poe,par,solta}=nova();
traseira150({poe,par});
const topo=curva([[351,235],[357,222],[366,208],[375,194],[380,177],[388,168],[400,160],[420,151],[440,147],[460,147],[470,152],[480,161],[495,172],[512,183]]);
const tq=tanque({de:351,ate:512,topo,baixo:curva([[351,236],[375,240],[400,246],[440,250],[480,246],[512,222]]),larg:curva([[351,104],[365,116],[385,126],[420,137],[455,140],[485,126],[512,92]]),
  perfil:[[0,0],[.02,.34],[.05,.53],[.12,.74],[.27,.9],[.42,.97],[.6,1],[.8,1],[.92,.97],[1,.9]],P:G});poe('tanque','tanque',tq,46);
{const c=G(445,146);poe('tampa_tanque','metal',new Malha().junta(torno([c[0],c[1]+1,0],[-.03,1,0],[[0,9],[14,9],[15,8],[30,8],[33,6],[34,2],[40,2],[42,.5],[42,-8]],56)))}
/* ---------- Plásticos ---------- */
const P=oficina(G,uv09);
/* a aba nunca entra no tanque: cada ponto fica pelo menos 9 mm para fora dele */
const foraDoTanque=(u,v,z)=>G(u,v,u<512?Math.max(z,tq.z(u,v)+9):z);
{const a=aba09(oficina(foraDoTanque,uv09)).junta(allen(foraDoTanque(416,164,100),[0,0,1],7));par('aba','pintura',a,42)}
poe('bico','bico',bico09(P),42);
poe('farol_lente','vidro',lente09(P),60);
poe('farol_refletor','cromo',refletor09(G),4);
{const p=G(563,167,0);poe('farol_lampada','lampada',torno([p[0]-6,p[1],0],[1,0,0],[[9,-4],[9,10],[11,14],[11,24],[8,30],[0,32]],28))}
{const [t,pf]=tras09(P,G);poe('tras_farol','fosco',t);poe('paraf_tras_farol','zinco',pf)}
poe('paralama_dianteiro','pintura2',paralama09(G),42);
pecas.push(...rolante({X,Y,p3,poe:solta,serie:'150',cabos:.1,lentePisca:'lente_ambar',piscas:[['f',G(533,124,190).slice(0,2),112,1],['t',G(82,170,130).slice(0,2),66,-1]]}));
await grava('bros150-2009',pecas);
