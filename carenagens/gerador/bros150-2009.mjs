// Honda Bros 150 de 2009 a 2012 e Bros 125 de 2013 a 2015. Gera ../bros150-2009.js
// Contornos medidos em cima da foto lateral oficial da 2009 (800 x 534 px).
import {allen,curva,placa,torno,Malha} from './geo.mjs';
import {nova,grava,tanque} from './base.mjs';
import {traseira150,G09 as G,uv09} from './traseira150.mjs';
import {aba09,bico09,vidro09,le} from './bico-bros150.mjs';
import {oficina,tras09,VIDRO09} from './plasticos150.mjs';
import {miolo150} from './traseira150.mjs';
import {paralama150} from './paralama-bros150.mjs';
import {bico09 as bico09cage} from './pontos-bros150.mjs';
import {rabicho09} from './lingua-bros150.mjs';
import {resto150} from './resto150.mjs';
import {farol150} from './farol150.mjs';
const E=2.262,X=u=>(u-215)*E,Y=(u,v)=>(621+.02*(u-215)-v)*E,p3=(u,v,z)=>[X(u),Y(u,v),z];
const {pecas,poe,par,solta}=nova();
traseira150({poe,par,rabicho:rabicho09(G)});
const topo=curva([[351,235],[357,222],[366,208],[375,194],[380,177],[388,168],[400,160],[420,151],[440,147],[460,147],[470,152],[480,161],[495,172],[512,183]]);
const tq=tanque({de:351,ate:512,topo,baixo:curva([[351,236],[375,240],[400,246],[440,250],[480,246],[512,222]]),larg:curva([[351,100],[365,110],[385,119],[420,128],[455,131],[485,120],[512,90]]),
  perfil:[[0,0],[.02,.34],[.05,.53],[.12,.74],[.27,.9],[.42,.97],[.6,1],[.8,1],[.92,.97],[1,.9]],P:G});poe('tanque','tanque',tq,46);
{const c=G(445,146);poe('tampa_tanque','metal',new Malha().junta(torno([c[0],c[1]+1,0],[-.03,1,0],[[0,9],[17,9],[18,8],[37,8],[40.5,6],[41.5,2],[48,2],[50,.5],[50,-9]],56)))}
/* ---------- Plásticos ---------- */
const P=oficina(G,uv09);
/* a aba nunca entra no tanque: cada ponto fica pelo menos 9 mm para fora dele */
{const minimo=(x,y,z)=>{const [u,v]=uv09([x,y,z]);return u<512?tq.z(u,v)+9:-1e3},c=G(415.5,164,0),p=aba09({uv:uv09,minimo});
  par('aba','pintura',p.junta(allen([c[0],c[1],Math.max(minimo(c[0],c[1],100),100)+2],[0,0,1],7)),42);
  /* avesso preto e fosco, como o plástico sem pintura do lado de dentro */
  par('forro_aba','preto_fosco',aba09({uv:uv09,minimo,recuo:4.4,aba:.6}),42)}
poe('bico','bico',bico09(),42);
farol150({poe,F:(...q)=>q,...vidro09(VIDRO09,G)});
{const [t,pf]=tras09(P,G);poe('tras_farol','fosco',t);poe('paraf_tras_farol','zinco',pf)}
poe('paralama_dianteiro','pintura2',paralama150(2009),36);
/* parede escura no fundo da boca da aba: de frente não se vê o outro lado da moto */
{const l=[[476,214],[492,210],[500,228],[470,253],[452,264],[449,252]].map(([u,v])=>G(u,v,120).slice(0,2)),m=new Malha();for(const [a,b] of [[76,122],[-122,-76]])m.junta(placa(l,a,b,{ch:4}));poe('r_fundo_aba','preto_fosco',m)}
poe('r_miolo_banco','preto_fosco',miolo150());
pecas.push(...resto150({X,Y,p3,solta,painel:{centro:[1014,1092]},beira:['p00','p01','p02','T','e1'].map(n=>le(bico09cage.p)[n]).map(([x,y,z],i)=>[x-3,y-(i<4?2:0),z?z-2:0]),piscas:[['f',G(533,124,190).slice(0,2),112,1],['t',G(82,170,130).slice(0,2),66,-1]]}));
await grava('bros150-2009',pecas,/^aba|^tampa_lateral|^bico|^r_mostrador/,true);
