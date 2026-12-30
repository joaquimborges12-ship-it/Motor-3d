// Honda Bros 160, carenagem de 2015 a 2021. Gera ../bros160-2015.js
// Contornos medidos em cima da foto lateral oficial (px); larguras pela foto de frente; divisão das peças pelo catálogo.
import {allen,curva,campo,painel,grade,torno,placa,Malha,mix,lim,suave,uni} from './geo.mjs';
import {nova,grava} from './base.mjs';
import {rolante} from './resto.mjs';
import {frente160,TROCA} from './frente160.mjs';
import {laterais160,TROCA_LAT} from './laterais160.mjs';
import {escape160,TROCA_ESC} from './escape160.mjs';
import {tras160,TROCA_TRAS} from './tras160.mjs';
import {baixo160,TROCA_BAIXO} from './baixo160.mjs';
import {bico160,tela160,friso160,lente160,refletor160,capa160,paralama160} from './frente-plastico160.mjs';
import {aba160,abaInferior160,tampaLateral160} from './lados-plastico160.mjs';
import {bocal160} from './bocal160.mjs';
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
poe('bico','bico',bico160(p3),27);
/* Moldura: para-brisa preto em cima, friso em volta da lente e queixo embaixo */
const md=new Malha().junta(tela160(p3));friso160(p3).forEach(x=>md.junta(x));poe('moldura','fosco',md,40);
poe('farol_lente','vidro',lente160(p3),60);
poe('farol_refletor','visor_farol',refletor160(p3),42);
poe('farol_lampada','preto',capa160(p3));
/* Tampa de trás do farol */
const costas=[[668,139,1],[675,146],[682,155],[683,172],[692,195],[711,217,1],[703,227],[700,233],[697,241,1],[686,226],[673,203],[664,180],[660,158]];
const tr=new Malha(),zT=campo([[668,139,108],[683,172,138],[711,217,104],[697,241,92],[660,158,98],[673,203,88]]);
const lado=painel({borda:costas,P:(u,v)=>p3(u,v,zT(u,v)-3),h:5,dobra:2,aba:6});tr.junta(lado).junta(lado,true);
/* começa embaixo do painel, que fica na frente dela */
tr.junta(grade((s,t)=>{const v=mix(181,240,s),u=curva([[139,667],[158,662],[180,667],[203,676],[226,688],[241,699]])(v),w=zT(u,v)-6,a=mix(-1,1,t);return p3(u+4+10*(1-a*a),v,w*a)},16,14));
poe('tras_farol','fosco',tr);

{const pf=new Malha();for(const s of [1,-1])pf.junta(allen([X(698),Y(698,223),(zT(698,223)-3)*s],[0,0,s],5));poe('paraf_tras_farol','preto',pf)}

/* ---------- Para-lama dianteiro ---------- */
{const pl=paralama160();poe('paralama_dianteiro','pintura2',pl,42);poe('furos_paralama','furo',pl.furos)}

/* ---------- Tanque ---------- */
const tt=curva([[440,296],[455,283],[466,269],[480,243],[493,221],[517,204],[540,191.5],[553,190],[572,191.4],[596,195.4],[618,204],[640,222],[652,244]]),tb=curva([[440,305],[466,309],[480,310],[518,309],[560,306],[600,304],[625,296],[652,270]]),tw=curva([[440,80],[466,88],[480,95],[510,113],[545,134],[585,146],[620,138],[640,116],[652,80]]);
/* Embaixo da aba a lateral do tanque abre junto com ela, para a emenda ficar rente: cl = altura da borda de baixo da aba, cz = largura dela ali */
const cl=curva([[500,212],[530,223.2],[546,230],[572,236],[594,244.6],[616,256],[636,268.4],[652,276]]),cz=curva([[500,114],[515,122],[530,137],[546,162],[562,176],[572,188],[594,209],[616,221],[636,217],[652,200]]);
const bl=curva([[500,304],[540,303],[560,300],[580,292],[596,286],[612,284],[640,273],[652,277]]),bz=curva([[500,100],[540,112],[560,124],[580,140],[596,148],[612,175],[640,210],[652,190]]);
const encosta=(u,v,z)=>{if(u<500)return z;const c=cl(u),b=Math.max(bl(u),c+4),q=lim((v-c)/(b-c)),t=v<c?z+(cz(u)-z)*suave(c-mix(27,38,suave(560,600,u)),c-1,v):v<b?mix(cz(u),bz(u),q*(1.25-.25*q)):bz(u)-(v-b)*2.5;
  const w=suave(.5,.97,z/tw(u))*suave(500,530,u)*(1-suave(626,651,u)),d=t-z;return z+w*(d>12?d:d<-12?0:(d+12)**2/48)};
const tanque=(s,t)=>{const u=mix(440,652,s),a=mix(-1,1,t)*Math.PI/2*1.12,c=Math.cos(a),n=Math.sin(a),T=Y(u,tt(u)),B=Y(u,tb(u));const y=c>0?mix(B+(T-B)*.3,T,c**.62):B+(T-B)*.3*(1+c*2.6);return [X(u),y,encosta(u,(621+.02*(u-215)-y/E),tw(u)*Math.abs(n)**.6)*Math.sign(n)]};
/* o lado esquerdo usa outro pedaço do desenho (400 px à frente), para o nome sair legível dos dois lados */
const mt=new Malha().junta(grade(tanque,150,150,{tampa:true}));mt.uv=mt.v.map(p=>{const [u,v]=uvFoto(p);return [u+(p[2]<-1e-6?400:0),v]});
/* No meio do tanque os pontos se repetem, um para cada lado: senão o desenho inteiro da textura se espremia num fio em cima da emenda */
{const par=new Map();mt.t=mt.t.map(f=>f.some(i=>mt.v[i][2]<-1e-6)?f.map(i=>{if(mt.v[i][2]<-1e-6)return i;if(!par.has(i)){par.set(i,mt.ponto(mt.v[i],[mt.uv[i][0]+400,mt.uv[i][1]]));mt.n[mt.v.length-1]=mt.n[i]}return par.get(i)}):f)}
poe('tanque','tanque',mt,50);
bocal160(poe,[X(566),Y(566,191.2),0],uni([-.05,1,0]));

traseira160({X,Y,E,p3,poe,par});
/* Fundo preto debaixo do banco e atrás do vão da tampa lateral: na moto real não se vê o outro lado por ali */
{const cx=(l,z)=>placa(l.map(([u,v])=>[X(u),Y(u,v)]),-z,z,{ch:3});poe('r_miolo_banco','preto_fosco',new Malha().junta(cx([[258,262],[300,272],[345,290],[392,304],[424,301],[425,318],[392,324],[340,308],[290,287]],98)).junta(cx([[414,322],[458,318],[446,350],[437,384],[424,378]],62)))}
/* Resto da moto, com a frente e as laterais peça por peça no lugar das comuns. Quem tem dois lados termina em _d ou _e. */
pecas.push(...rolante({X,Y,p3,poe:solta,colo:-34,apoioGarupa:false,eixoBalanca:false}).filter(p=>!TROCA.test(p.id)&&!TROCA_LAT.test(p.id)&&!TROCA_ESC.test(p.id)&&!TROCA_TRAS.test(p.id)&&!TROCA_BAIXO.test(p.id)).map(p=>({...p,id:p.id.replace(/^(r_(?:haste|espelho_capa|espelho|pisca_\w+_f))(-?)1$/,(_,n,m)=>n+(m?'_e':'_d'))})),...[...frente160(),...laterais160(),...escape160(p3),...tras160(),...baixo160()].map(a=>solta(...a)));
await grava('bros160-2015',pecas,/^aba|^tampa_lateral|^bico|^tanque$/,true);
