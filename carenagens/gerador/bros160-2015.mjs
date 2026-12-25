// Honda Bros 160, carenagem de 2015 a 2021. Gera ../bros160-2015.js
// Contornos medidos em cima da foto lateral oficial (px); larguras pela foto de frente; divisão das peças pelo catálogo.
import {allen,curva,campo,painel,grade,tubo,torno,placa,Malha,distancia,mix,lim,suave} from './geo.mjs';
import {nova,grava,esp} from './base.mjs';
import {rolante} from './resto.mjs';
import {frente160,TROCA} from './frente160.mjs';
import {laterais160,TROCA_LAT} from './laterais160.mjs';
import {traseira160} from './traseira160.mjs';
export const E=2.262,X=u=>(u-215)*E,Y=(u,v)=>(621+.02*(u-215)-v)*E,U=x=>x/E+215;
const p3=(u,v,z)=>[X(u),Y(u,v),z];
const {pecas,poe,par,solta}=nova();

/* ---------- Aba do tanque, parte pintada ---------- */
const vc=curva([[505,213],[540,216],[570,218],[600,223],[640,236],[680,253],[715,270]]),zc=curva([[505,117],[540,143],[570,162],[600,178],[640,202],[680,221],[700,223],[715,217]]);
const zAba=(u,v)=>{const t=vc(u)-v,k=suave(-7,7,t);return zc(u)+mix(t*.42,-t*.95-t*t*.045,k)};
par('aba','pintura',painel({borda:[[512,215,1],[528,204.5],[546,199.5],[565,197.6],[597,197],[612,201],[640,214],[665,230],[688,246],[700,255.5],[709,264.5],[711.5,274,1],[690,272.5],[660,270],[640,268.6],[631,265],[615,255],[600,247.5],[585,240],[572,235],[562,237,1],[545,229.5],[530,223]],
  P:(u,v)=>p3(u,v,zAba(u,v)),h:2.2,dobra:1.5,aba:9}),75);

/* ---------- Aba inferior, plástico preto: ponta da frente e o braço que vai até a tampa lateral ---------- */
const zInf0=campo([[518,291,121],[488,318,125],[560,285,122],[560,309,126],[590,283,126],[590,310,132],[607,292,152],[638,268,196],[690,272,213],[711,274,209],[708,284,203],[660,314,178],[634,334,158],[610,320,152],[595,345,140],[615,362,140],[578,379,122]]);
const quina=[[606,284],[603,302],[595,330],[584,356],[574,384]];
const zInf=(u,v)=>{const [d,s]=distancia([u,v],quina,false);const f=d*-s;return zInf0(u,v)+(f>0?6*suave(0,4,f)+3*Math.exp(-(((f-5)/5)**2)):-2)};
par('aba_inferior','textura',painel({borda:[[518,291,1],[560,285.5],[600,281,1],[612,284],[621,277],[639,269.4,1],[660,270.8],[690,273.3],[711.5,275,1],[708.5,284,1],[695,288.7],[676,300],[660,313],[645,327],[635,333,1],[628,350],[613,363],[595,373.5],[577,379.5,1],[583,350],[591,326],[590.5,313],[584,308.5],[560,308.5],[530,311],[505,314.5],[488,318,1]],
  P:(u,v)=>p3(u,v,zInf(u,v)),h:4,dobra:2,aba:9,furos:[]}));

/* ---------- Tampa lateral ---------- */
const zLat0=campo([[240,259,101],[270,270,104],[300,281,109],[345,298,111],[390,312,112],[440,303,114],[518,291,121],[488,317,126],[452,362,133],[439,398,139],[400,396,141],[365,385,137],[350,370,133],[300,325,121],[268,299,112],[330,325,122],[390,345,131],[420,360,136]]);
const v1=[[352,296],[372,318],[392,345],[412,378],[420,402]],v2=[[372,306],[386,322],[398,345],[408,372]];
const zLat=(u,v)=>{const [d,s]=distancia([u,v],v1,false),f=d*s,[d2]=distancia([u,v],v2,false);return zLat0(u,v)+5*suave(-3,3,-f)-3.5*Math.exp(-((d2/5)**2))-2};
const janela=[[419,331,1],[445,325],[469,321,1],[452,335],[442,354],[435.5,378,1],[428,371],[422,352]];
par('tampa_lateral','lateral',painel({borda:[[240,259,1],[268,269.5],[300,280],[340,297],[366,309.5],[390,314],[420,311.5],[470,302],[518,292,1],[488,317.5,1],[467,336],[453,362],[446,383],[440,398],[434,402.5],[420,402],[400,397],[380,390],[365,387,1],[350,371],[325,347],[300,326],[268,299.5,1],[252,279]],
  furos:[janela],P:(u,v)=>p3(u,v,zLat(u,v)),h:4,dobra:1.8,aba:9}));

const zpl=zLat(433,393);par('paraf_lateral','inox',allen([X(433),Y(433,393),zpl+.5],[0,0,1],6.5));

/* ---------- Bico: carenagem do farol. Desenhado de frente: z em mm, h é a altura na foto lateral ---------- */
const xBico=campo([[0,155,715],[0,165,725],[0,176,736],[0,187,744],[45,150,706],[45,165,721],[45,180,737],[90,139,682],[90,155,703],[90,170,718],[110,177,721],[100,195,731],[85,213,741],[78,232,744],[72,247,743],[126,139,671],[146,159,680],[150,178,688],[126,200,702],[107,221,711],[107,238,715],[88,250,728],[0,130,697]]);
const pBico=(z,h,rec=0)=>[X(xBico(Math.abs(z),h)-rec),Y(xBico(Math.abs(z),h),h),z];
const meioBico=[[0,163.5,1],[-40,157.5],[-68,152.5],[-85,146],[-100,138.4,1],[-124,137.6,1],[-138,149],[-147,160],[-150,177,1],[-139,189],[-127,200],[-114,212],[-107,222],[-107,237],[-100,245],[-88,250.5,1],[-74,247.5,1],[-79,232],[-87,212],[-99,193],[-111,177.6,1],[-70,181.5],[-35,185.5],[0,189,1]];
poe('bico','bico',painel({borda:esp(meioBico),P:(z,h)=>{const a=Math.abs(z),f=-2.2*Math.exp(-(((h-(150+a*.19))/2.6)**2))*(a>20&&h<178?1:0);const p=pBico(z,h);return [p[0]+f+3.2*Math.exp(-((a/8)**2))*(h<190?1:0),p[1],p[2]]},uv:(u,v)=>[u,v],fora:[1,0,0],h:6,dobra:2.2,mm:1.6,aba:12}));
/* Moldura: para-brisa preto em cima e queixo embaixo do farol */
const md=new Malha();
const tela=[[0,117.5],[-25,118.5],[-48,121],[-68,125],[-86,131.5],[-100,139.4,1],[-85,147],[-68,153.5],[-40,158.5],[0,164.5,1]];
const pTela=(z,h)=>{const a=Math.abs(z),c=curva([[117,681],[121,685],[130,696],[143,707],[160,718.5],[166,723]])(h);const x=c-(a/100)**2.2*mix(4,25,lim((h-118)/22))-1.2;return [X(x),Y(x,h),z]};
md.junta(painel({borda:esp(tela),P:pTela,fora:[1,.3,0],h:6,dobra:2,mm:1.6,aba:7}));
const queixo=[[0,249.5],[-40,248.5],[-72,247.6,1],[-86,251.5,1],[-70,256],[-45,262],[-25,265],[0,266]];
md.junta(painel({borda:esp(queixo),P:(z,h)=>{const a=Math.abs(z),x=mix(748,741,lim((h-248)/18))-(a/90)**2*12;return [X(x),Y(x,h),z]},fora:[1,-.2,0],h:6,dobra:2,mm:1.6,aba:22}));
poe('moldura','fosco',md);
/* Farol: lente lisa, refletor com lâmpada atrás */
const lente=[[0,189.6,1],[-35,186.2],[-70,182.3],[-110,178.6,1],[-98,194],[-86,213],[-78,232],[-73,246.8,1],[-40,248],[0,249]];
const pLente=(z,h)=>{const a=Math.abs(z)/100,c=curva([[178,737],[190,745.5],[205,751],[220,754.5],[235,754],[250,747]])(h),b=xBico(Math.abs(z),h),x=mix(c-a*a*13,b-1.2,suave(.35,1,Math.abs(z)/mix(112,74,lim((h-178)/68))));return [X(x),Y(x,h),z]};
poe('farol_lente','vidro',painel({borda:esp(lente),P:pLente,fora:[1,0,0],h:6,dobra:1.6,mm:1.6,aba:3}));
const fundo=new Malha().junta(painel({borda:esp(lente.map(p=>[p[0]*.97,mix(p[1],214,.03),p[2]])),P:(z,h)=>{const q=pLente(z,h),r=Math.hypot(z/80,(h-214)/30);return [q[0]-14-64*Math.exp(-1.5*r*r),q[1],z]},fora:[1,0,0],h:7,dobra:1,mm:1,aba:1}));
poe('farol_refletor','cromo',fundo,60);
poe('farol_lampada','lampada',new Malha().junta(tubo([[X(716),Y(716,214),0],[X(733),Y(733,214),0]],s=>9*(s>.92?.6:1))));
/* Tampa de trás do farol */
const costas=[[668,139,1],[675,146],[682,155],[683,172],[692,195],[711,217,1],[703,227],[700,233],[697,241,1],[686,226],[673,203],[664,180],[660,158]];
const tr=new Malha(),zT=campo([[668,139,108],[683,172,138],[711,217,104],[697,241,92],[660,158,98],[673,203,88]]);
const lado=painel({borda:costas,P:(u,v)=>p3(u,v,zT(u,v)-3),h:5,dobra:2,aba:6});tr.junta(lado).junta(lado,true);
tr.junta(grade((s,t)=>{const v=mix(148,240,s),u=curva([[139,667],[158,662],[180,667],[203,676],[226,688],[241,699]])(v),w=zT(u,v)-6,a=mix(-1,1,t);return p3(u+4+10*(1-a*a),v,w*a)},16,14));
poe('tras_farol','fosco',tr);

{const pf=new Malha();for(const s of [1,-1])pf.junta(allen([X(698),Y(698,223),(zT(698,223)-3)*s],[0,0,s],5));poe('paraf_tras_farol','preto',pf)}

/* ---------- Para-lama dianteiro ---------- */
const cx=curva([[0,634],[.1,644],[.2,657],[.3,673],[.4,691],[.47,706],[.55,729],[.65,765],[.76,806],[.88,857],[1,913]]);
const cy=curva([[634,361],[644,336],[657,311],[673,292],[691,268],[706,248],[729,246.5],[765,253],[806,261],[857,283],[913,316.5]]);
const cw=curva([[0,42],[.06,56],[.2,64],[.4,63],[.47,63],[.52,82],[.58,101],[.66,103],[.76,97],[.88,83],[.97,66],[1,48]]);
const cd=curva([[0,6],[.1,14],[.2,20],[.3,23],[.4,38],[.47,40],[.53,36],[.6,28],[.7,20],[.8,18],[.9,13],[.97,7],[1,3]]);
const plama=(s,t)=>{const u0=cx(s),a=mix(-1,1,t),b=Math.abs(a),w=cw(s),q=b<.42?0:((b-.42)/.58)**1.35,g=s>.5?1:0,crista=(4.5*Math.exp(-(((b-.42)/.07)**2))-3*Math.exp(-((b/.2)**2)))*suave(.5,.62,s)*(1-suave(.93,1,s));
  const v=cy(u0)+cd(s)*q-crista/E-(1-b*b)*1.2,tr=1-suave(.36,.47,s);return p3(u0+tr*cd(s)*.8*q-b**4*(s>.97?6:0),v-tr*cd(s)*.75*q,Math.sign(a)*(b<.42?b/.42*w*.55:mix(w*.55,w,((b-.42)/.58)**.8)))};
const pf=grade(plama,90,40);pf.junta(grade((s,t)=>{const p=plama(s,t);return [p[0],p[1]-3.2,p[2]*.985]},45,20));
for(const t of [0,1])pf.junta(grade((s,k)=>{const p=plama(s,t);return [p[0],p[1]-3.2*k,p[2]*mix(1,.985,k)]},90,1));
for(const s of [0,1])pf.junta(grade((t,k)=>{const p=plama(s,t);return [p[0],p[1]-3.2*k,p[2]*mix(1,.985,k)]},40,1));
for(const a of [-1,1])for(const u of [694,716]){const s=u<700?.415:.5;const p=plama(s,.5+a*.16);pf.junta(torno([p[0],p[1]-1,p[2]],[-.25,1,0],[[0,5],[5,5],[6,4],[6,2],[9,2],[9,0]],16))}
poe('paralama_dianteiro','pintura2',pf,42);

/* ---------- Tanque ---------- */
const tt=curva([[466,247],[480,233],[493,221],[517,204],[540,190.5],[553,188],[572,190],[596,195],[618,204],[640,222],[652,244]]),tb=curva([[466,280],[480,308],[518,308],[560,303],[600,297],[625,284],[652,264]]),tw=curva([[466,60],[480,86],[510,112],[545,134],[585,146],[620,138],[640,116],[652,80]]);
const tanque=(s,t)=>{const u=mix(466,652,s),a=mix(-1,1,t)*Math.PI/2*1.12,c=Math.cos(a),n=Math.sin(a),T=Y(u,tt(u)),B=Y(u,tb(u));const y=c>0?mix(B+(T-B)*.3,T,c**.62):B+(T-B)*.3*(1+c*2.6);return [X(u),y,tw(u)*Math.sign(n)*Math.abs(n)**.6]};
poe('tanque','tanque',new Malha().junta(grade(tanque,64,56,{tampa:true})),50);
const cp=[X(566),Y(566,189),0];poe('tampa_tanque','metal',new Malha().junta(torno(cp,[-.06,1,0],[[0,6],[14,6],[15,5],[30,5],[33,3.4],[34,0],[40,0],[42,-1.5],[42,-6]],56)).junta(placa([[cp[0]-15,cp[1]+0,1],[cp[0]+15,cp[1],1],[cp[0]+15,cp[1]+1,1],[cp[0]-15,cp[1]+1,1]],-3,3,{passo:99,ch:.2}).move(p=>[p[0],p[1]+6.2,p[2]])));

traseira160({X,Y,E,p3,poe,par});
/* Resto da moto, com a frente e as laterais peça por peça no lugar das comuns. Quem tem dois lados termina em _d ou _e. */
pecas.push(...rolante({X,Y,p3,poe:solta,colo:-34,apoioGarupa:false}).filter(p=>!TROCA.test(p.id)&&!TROCA_LAT.test(p.id)).map(p=>({...p,id:p.id.replace(/^(r_(?:haste|espelho_capa|espelho|pisca_\w+_f))(-?)1$/,(_,n,m)=>n+(m?'_e':'_d'))})),...[...frente160(),...laterais160()].map(a=>solta(...a)));
await grava('bros160-2015',pecas);
