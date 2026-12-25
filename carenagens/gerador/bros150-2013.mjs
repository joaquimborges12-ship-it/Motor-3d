// Honda Bros 150 de 2013 e 2014. Gera ../bros150-2013.js
// A frente foi medida em cima da foto lateral oficial da 2013 (800 x 534 px); do banco para trás é igual à 2009 no catálogo de peças.
import {allen,curva,torno,Malha,suave} from './geo.mjs';
import {nova,grava,tanque} from './base.mjs';
import {traseira150} from './traseira150.mjs';
import {aba13,bico13,lente13,oficina,paralama13,refletor13,tras13,volta} from './plasticos150.mjs';
import {rolante} from './resto.mjs';
const E=2.262,X=u=>(u-215)*E,Y=(u,v)=>(621+.02*(u-215)-v)*E,p3=(u,v,z)=>[X(u),Y(u,v),z];
/* A foto está um pouco torta (.0185) e tirada mais de perto: perto do banco o ponto sobe para casar com a traseira da 2009 */
const G=(u,v,z=0)=>{const k=3.139*(1-Math.abs(z)/3250);return [678+(u-406+9*(1-suave(384,470,u)))*k,568+(307.7-v-.0185*(u-190)+8.5*(1-suave(384,480,u)))*k,z]};
const {pecas,poe,par,solta}=nova();
traseira150({poe,par});
const topo=curva([[359,252],[365,238],[373,224],[381,210],[385,197],[391,188],[400,180.5],[412,174],[426,169],[443,166.5],[456,169],[466,176],[482,186],[500,198],[518,212]]);
const tq=tanque({de:359,ate:518,topo,baixo:curva([[359,253],[380,256],[405,262],[440,266],[480,262],[518,240]]),larg:curva([[359,104],[372,116],[390,126],[422,137],[455,140],[485,126],[518,90]]),
  perfil:[[0,0],[.02,.34],[.05,.53],[.12,.74],[.27,.9],[.42,.97],[.6,1],[.8,1],[.92,.97],[1,.9]],P:G});poe('tanque','tanque',tq,46);
{const c=G(443,166);poe('tampa_tanque','metal',new Malha().junta(torno([c[0],c[1]+1,0],[-.03,1,0],[[0,9],[14,9],[15,8],[30,8],[33,6],[34,2],[40,2],[42,.5],[42,-8]],56)))}
/* ---------- Plásticos ---------- */
const uv=volta(G,470,220),P=oficina(G,uv);
/* a aba nunca entra no tanque: cada ponto fica pelo menos 9 mm para fora dele */
const foraDoTanque=(u,v,z)=>G(u,v,u<518?Math.max(z,tq.z(u,v)+9):z);
par('aba','pintura',aba13(oficina(foraDoTanque,uv)).junta(allen(foraDoTanque(416,187,100),[0,0,1],7)),42);
poe('bico','bico',bico13(P),42);
poe('farol_lente','vidro',lente13(P),60);
poe('farol_refletor','cromo',refletor13(G),4);
{const p=G(545,177,0);poe('farol_lampada','lampada',torno([p[0]-6,p[1],0],[1,0,0],[[9,-4],[9,10],[11,14],[11,24],[8,30],[0,32]],28))}
{const [t,pf]=tras13(P,G);poe('tras_farol','fosco',t);poe('paraf_tras_farol','zinco',pf)}
poe('paralama_dianteiro','pintura2',paralama13(G),42);
pecas.push(...rolante({X,Y,p3,poe:solta,serie:'150',cabos:.1,lentePisca:'lente_ambar',piscas:[['f',[1038,1062],112,1],['t',[-248,936],66,-1]]}));
await grava('bros150-2013',pecas);
