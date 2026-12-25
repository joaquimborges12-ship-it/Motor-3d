// Honda Bros 160, carenagem de 2015 a 2021. Gera ../bros160-2015.js
// Contornos medidos em cima da foto lateral oficial (px); larguras pela foto de frente; divisão das peças pelo catálogo.
import {allen,curva,campo,painel,grade,tubo,torno,placa,Malha,distancia,mix,lim,suave} from './geo.mjs';
import {nova,grava} from './base.mjs';
import {rolante} from './resto.mjs';
import {frente160,TROCA} from './frente160.mjs';
import {laterais160,TROCA_LAT} from './laterais160.mjs';
import {tras160,TROCA_TRAS} from './tras160.mjs';
import {baixo160,TROCA_BAIXO} from './baixo160.mjs';
import {bico160,tela160,friso160,lente160,refletor160,paralama160} from './frente-plastico160.mjs';
import {aba160,abaInferior160,tampaLateral160} from './lados-plastico160.mjs';
import {traseira160} from './traseira160.mjs';
export const E=2.262,X=u=>(u-215)*E,Y=(u,v)=>(621+.02*(u-215)-v)*E,U=x=>x/E+215;
const p3=(u,v,z)=>[X(u),Y(u,v),z];
const {pecas,poe,par,solta}=nova();

/* ---------- Plásticos dos lados ---------- */
const uvFoto=([x,y])=>{const u=U(x);return [u,621+.02*(u-215)-y/E]};
par('aba','pintura',aba160(p3,uvFoto),42);
par('aba_inferior','textura',abaInferior160(p3));
par('tampa_lateral','lateral',tampaLateral160(p3,uvFoto));
const zpl=138;par('paraf_lateral','inox',allen([X(433),Y(433,393),zpl+.5],[0,0,1],6.5));

/* ---------- Frente ---------- */
poe('bico','bico',bico160(p3),42);
/* Moldura: para-brisa preto em cima, friso em volta da lente e queixo embaixo */
const md=new Malha().junta(tela160(p3));friso160(p3).forEach(x=>md.junta(x));poe('moldura','fosco',md,40);
poe('farol_lente','vidro',lente160(p3),60);
poe('farol_refletor','cromo',refletor160(p3),4);
{const c=p3(716,212,0);poe('farol_lampada','lampada',new Malha().junta(tubo([[c[0]-4,c[1],0],[c[0]+31,c[1],0]],s=>8*(s>.92?.6:1))))}
/* Tampa de trás do farol */
const costas=[[668,139,1],[675,146],[682,155],[683,172],[692,195],[711,217,1],[703,227],[700,233],[697,241,1],[686,226],[673,203],[664,180],[660,158]];
const tr=new Malha(),zT=campo([[668,139,108],[683,172,138],[711,217,104],[697,241,92],[660,158,98],[673,203,88]]);
const lado=painel({borda:costas,P:(u,v)=>p3(u,v,zT(u,v)-3),h:5,dobra:2,aba:6});tr.junta(lado).junta(lado,true);
tr.junta(grade((s,t)=>{const v=mix(148,240,s),u=curva([[139,667],[158,662],[180,667],[203,676],[226,688],[241,699]])(v),w=zT(u,v)-6,a=mix(-1,1,t);return p3(u+4+10*(1-a*a),v,w*a)},16,14));
poe('tras_farol','fosco',tr);

{const pf=new Malha();for(const s of [1,-1])pf.junta(allen([X(698),Y(698,223),(zT(698,223)-3)*s],[0,0,s],5));poe('paraf_tras_farol','preto',pf)}

/* ---------- Para-lama dianteiro ---------- */
poe('paralama_dianteiro','pintura2',paralama160(p3),42);

/* ---------- Tanque ---------- */
const tt=curva([[466,247],[480,233],[493,221],[517,204],[540,190.5],[553,188],[572,190],[596,195],[618,204],[640,222],[652,244]]),tb=curva([[466,280],[480,308],[518,308],[560,303],[600,297],[625,284],[652,264]]),tw=curva([[466,60],[480,86],[510,112],[545,134],[585,146],[620,138],[640,116],[652,80]]);
const tanque=(s,t)=>{const u=mix(466,652,s),a=mix(-1,1,t)*Math.PI/2*1.12,c=Math.cos(a),n=Math.sin(a),T=Y(u,tt(u)),B=Y(u,tb(u));const y=c>0?mix(B+(T-B)*.3,T,c**.62):B+(T-B)*.3*(1+c*2.6);return [X(u),y,tw(u)*Math.sign(n)*Math.abs(n)**.6]};
poe('tanque','tanque',new Malha().junta(grade(tanque,64,56,{tampa:true})),50);
const cp=[X(566),Y(566,189),0];poe('tampa_tanque','metal',new Malha().junta(torno(cp,[-.06,1,0],[[0,6],[14,6],[15,5],[30,5],[33,3.4],[34,0],[40,0],[42,-1.5],[42,-6]],56)).junta(placa([[cp[0]-15,cp[1]+0,1],[cp[0]+15,cp[1],1],[cp[0]+15,cp[1]+1,1],[cp[0]-15,cp[1]+1,1]],-3,3,{passo:99,ch:.2}).move(p=>[p[0],p[1]+6.2,p[2]])));

traseira160({X,Y,E,p3,poe,par});
/* Resto da moto, com a frente e as laterais peça por peça no lugar das comuns. Quem tem dois lados termina em _d ou _e. */
pecas.push(...rolante({X,Y,p3,poe:solta,colo:-34,apoioGarupa:false,eixoBalanca:false}).filter(p=>!TROCA.test(p.id)&&!TROCA_LAT.test(p.id)&&!TROCA_TRAS.test(p.id)&&!TROCA_BAIXO.test(p.id)).map(p=>({...p,id:p.id.replace(/^(r_(?:haste|espelho_capa|espelho|pisca_\w+_f))(-?)1$/,(_,n,m)=>n+(m?'_e':'_d'))})),...[...frente160(),...laterais160(),...tras160(),...baixo160()].map(a=>solta(...a)));
await grava('bros160-2015',pecas);
