// Honda Bros 160, carenagem de 2022 a 2024. Gera ../bros160-2022.js
// Contornos medidos em cima da foto lateral de estúdio da 2022 (px de uma versão de 2000 de largura), já descontando a perspectiva (G).
import {allen,curva,campo,painel,grade,tubo,torno,Malha,dentro,distancia,mix,lim,suave} from './geo.mjs';
import {nova,grava,tanque} from './base.mjs';
import {rolante,G} from './resto.mjs';
import {T160} from './frente-plastico160.mjs';
import {aba22,abaInferior22,bico22,lente22,moldura22,paralama22,refletor22,tampaLateral22} from './plasticos160-2022.mjs';
import {traseira160} from './traseira160.mjs';
const E=2.262,X=u=>(u-215)*E,Y=(u,v)=>(621+.02*(u-215)-v)*E,p3=(u,v,z)=>[X(u),Y(u,v),z]; // foto da 2015, das peças que não mudaram
const {pecas,poe,par,solta}=nova();
const lado=(borda,z,o={})=>painel({borda,P:(u,v)=>G(u,v,z(u,v)),h:7,dobra:2.6,mm:1.319,aba:9,...o});
/* Rebaixo de fundo chato dentro de um contorno */
const rebaixo=(poli,fundo,larg)=>(u,v)=>{const [d]=distancia([u,v],poli);return dentro([u,v],poli)?-fundo*suave(0,larg,d):0};

/* ---------- Tanque ---------- */
const topoT=curva([[831,652],[877,594],[912,539],[920,500],[938,480],[957,463],[987,450],[1013,446.5],[1065,454],[1109,462],[1150,480],[1190,503],[1235,545]]);
const tq=tanque({de:831,ate:1235,topo:topoT,baixo:curva([[831,657],[900,651],[1000,633],[1060,621],[1110,612],[1170,640],[1235,610]]),larg:curva([[831,112],[880,118],[920,124],[960,130],[1010,136],[1060,140],[1110,138],[1170,122],[1235,70]]),
  perfil:[[0,0],[.02,.36],[.06,.62],[.14,.8],[.3,.915],[.55,.985],[.8,1],[.86,.995],[.93,.955],[1,.9]],P:(u,v,z)=>G(u,v,z)});
poe('tanque','tanque',tq,46);
{const c=G(1040,452,0);poe('tampa_tanque','metal',new Malha().junta(torno(c,[-.03,1,0],[[0,8],[14,8],[15,7],[30,7],[33,5.4],[34,2],[40,2],[42,.5],[42,-6]],56)))}

/* ---------- Plásticos ---------- */
par('aba','pintura',aba22(),42);
par('aba_inferior','textura',abaInferior22());
par('tampa_lateral','lateral',tampaLateral22());
par('paraf_lateral','inox',allen([...G(812,830,0).slice(0,2),141],[0,0,1],6.5));

/* ---------- Frente ---------- */
par('bico','bico',bico22(),42);
poe('moldura','fosco',moldura22(),40);
poe('farol_lente','vidro',lente22(),60);
poe('farol_refletor','cromo',refletor22(),4);
poe('farol_lampada','lampada',new Malha().junta(tubo([G(1310,496,0),G(1330,496,0)],s=>9*(s>.92?.6:1))));
/* Tampa de trás do farol */
const zTr=campo([[1190,388,96],[1240,366,104],[1252,419,130],[1278,460,122],[1254,474,128],[1285,532,108],[1225,470,104],[1255,515,104]]);
const tr=new Malha(),tl=lado([[1194,388,1],[1238,364],[1250,392],[1255,420],[1268,441],[1282,462],[1258,473],[1272,500],[1288,533],[1262,520],[1228,478],[1202,430]],(u,v)=>zTr(u,v)-5,{h:6});tr.junta(tl).junta(tl,true);
tr.junta(grade((s,t)=>{const v=mix(384,535,s),u=curva([[384,1194],[430,1202],[478,1228],[520,1262],[535,1288]])(v),w=zTr(u,v)-7,a=mix(-1,1,t);return G(u+6+14*(1-a*a),v,w*a)},16,14));
poe('tras_farol','fosco',tr);
{const pf=new Malha();for(const s of [1,-1]){const c=G(1310,545.5,100);pf.junta(allen([c[0],c[1],(c[2]-1)*s],[0,0,s],5))}poe('paraf_tras_farol','preto',pf)}

/* ---------- Para-lama dianteiro ---------- */
poe('paralama_dianteiro','pintura2',paralama22(T160.map(l=>l.map(q=>p3(...q)))),42);

traseira160({X,Y,E,p3,poe,par});
pecas.push(...rolante({X,Y,p3,poe:solta,sanfona:true,piscas:[['f',G(1262,403,200).slice(0,2),132,1],['t',[X(137),Y(137,219)],104,-1]]}));
await grava('bros160-2022',pecas);
