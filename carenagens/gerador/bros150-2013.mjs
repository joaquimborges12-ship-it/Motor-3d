// Honda Bros 150 de 2013 e 2014. Gera ../bros150-2013.js
// A frente foi medida em cima da foto lateral oficial da 2013 (800 x 534 px); do banco para trás é igual à 2009 no catálogo de peças.
import {curva,placa,torno,Malha,suave} from './geo.mjs';
import {nova,grava,tanque} from './base.mjs';
import {G09,miolo150,traseira150,uv09} from './traseira150.mjs';
import {oficina,tras13,VIDRO13,volta} from './plasticos150.mjs';
import {aba13,bico13,furo13,lanterna13,luzPlaca13,paralama13,paralamaTras13,placa13,refletor13,tampa13} from './plasticos-bros2013.mjs';
import {resto150} from './resto150.mjs';
import {farol150} from './farol150.mjs';
const E=2.262,X=u=>(u-215)*E,Y=(u,v)=>(621+.02*(u-215)-v)*E,p3=(u,v,z)=>[X(u),Y(u,v),z];
/* A foto está um pouco torta (.0185) e tirada mais de perto: perto do banco o ponto sobe para casar com a traseira da 2009 */
const G=(u,v,z=0)=>{const k=3.139*(1-Math.abs(z)/3250);return [678+(u-406+9*(1-suave(384,470,u)))*k,568+(307.7-v-.0185*(u-190)+8.5*(1-suave(384,480,u)))*k,z]};
const {pecas,poe,par,solta}=nova();
/* da traseira comum ficam banco, laterais, rabeta e alças; lanterna, para-lama traseiro e placa são daqui */
const furo=(id,mat,peca,ang,o,d)=>{const [a,b,c]=furo13(o,d);par(id,mat,peca.junta(a),ang);par('fundo_furo_'+id,'preto_fosco',b);par('paraf_'+id,'zinco',c)};
traseira150({par:(id,...r)=>id==='tampa_lateral'||par(id,...r),poe:(id,...r)=>/^(lanterna|paralama_tras|luz_placa|refletor|placa)/.test(id)||poe(id,...r)});
furo('tampa_lateral','lateral',tampa13(oficina(G09,uv09)),36,G09(275,286,141),[0,0,1]);
{const [l,f]=lanterna13();poe('lanterna_lente','lente_vermelha',l);poe('lanterna_fundo','fundo_lente',f)}
poe('paralama_traseiro','fosco',paralamaTras13());poe('luz_placa','preto',luzPlaca13());poe('refletor','lente_vermelha',refletor13());poe('placa','placa',placa13());
const topo=curva([[359,252],[365,238],[373,224],[381,210],[385,197],[391,188],[400,180.5],[412,174],[426,169],[443,166.5],[456,169],[466,176],[482,186],[500,198],[518,212]]);
const tq=tanque({de:359,ate:518,topo,baixo:curva([[359,253],[380,256],[405,262],[440,266],[480,262],[518,240]]),larg:curva([[359,100],[372,110],[390,119],[422,128],[455,131],[485,120],[518,88]]),
  perfil:[[0,0],[.02,.34],[.05,.53],[.12,.74],[.27,.9],[.42,.97],[.6,1],[.8,1],[.92,.97],[1,.9]],P:G});poe('tanque','tanque',tq,46);
{const c=G(443,166);poe('tampa_tanque','metal',new Malha().junta(torno([c[0],c[1]+1,0],[-.03,1,0],[[0,9],[17,9],[18,8],[37,8],[40.5,6],[41.5,2],[48,2],[50,.5],[50,-9]],56)))}
/* ---------- Plásticos ---------- */
const uv=volta(G,470,220),P=oficina(G,uv);
/* a aba nunca entra no tanque: cada ponto fica pelo menos 7 mm para fora dele */
const fora=p=>{const [u,v]=uv(p);if(u>=518||u<360)return p;const t=tq.z(u,v)+7,h=Math.max(0,14-Math.abs(p[2]-t));return Number.isFinite(t)?[p[0],p[1],Math.max(p[2],t+(p[2]-t)*.15)+h*h/56*suave(518,500,u)]:p};
furo('aba','pintura',aba13({uv}).move(fora),42,fora([733,932,147]),[-.05,.42,.9]);
/* avesso preto e fosco, e uma parede escura no fundo da boca da aba */
par('forro_aba','preto_fosco',aba13({aba:.6,encolhe:4}).move(p=>{const q=fora(p);return [q[0],q[1],q[2]-5.6]}),42);
{const l=[[480,231],[498,223],[508,238],[487,266],[472,280],[467,270]].map(([u,v])=>G(u,v,115).slice(0,2)),m=new Malha();for(const [a,b] of [[76,112],[-112,-76]])m.junta(placa(l,a,b,{ch:4}));poe('r_fundo_aba','preto_fosco',m)}
poe('bico','bico',bico13({uv}),42);
farol150({poe,F:G,...VIDRO13});
{const [t,pf]=tras13(P,G);poe('tras_farol','fosco',t);poe('paraf_tras_farol','zinco',pf)}
poe('paralama_dianteiro','pintura2',paralama13(),36);
poe('r_miolo_banco','preto_fosco',miolo150());
pecas.push(...resto150({X,Y,p3,solta,painel:{centro:[1001,1089],graus:50,fundo:-46},beira:[[527.5,124.2,0],[520.5,120.6,54],[511.3,116.8,111],[512.6,121,118],[521.5,141,139]].map(p=>G(...p)),protetor:'plastico_preto',piscaLosango:true,piscas:[['f',[1040,1008],112,1],['t',[-248,936],66,-1]]}));
await grava('bros150-2013',pecas,/^aba|^tampa_lateral|^bico|^r_mostrador/,true);
