// Honda Bros 160, carenagem de 2025 e 2026. Gera ../bros160-2025.js
// Contornos medidos em cima da foto lateral oficial da 2025 (1280 x 853 px), já descontando a perspectiva (G).
import {allen,curva,campo,painel,grade,tubo,torno,caixa,Malha,dentro,distancia,mix,lim,suave} from './geo.mjs';
import {nova,grava,tanque,banco,calha,tronco} from './base.mjs';
import {aba25,asa25,bico25,led25,lente25,moldura25,paraBrisa25,paralama25,pretoFarol25,refletor25,tampaDianteira25,tampaMeio25,tampaTras25} from './plasticos160-2025.mjs';
import {rolante} from './resto.mjs';
const G=(u,v,z=0)=>{const k=1-Math.abs(z)/3250;return [678+(u-701.5)*2.07*k,647+(480-v)*2.1*k,z]};
/* De volta para px da foto, para o adesivo cair no lugar */
const naFoto=m=>{m.uv=m.v.map(([x,y,z])=>{const k=1-Math.abs(z)/3250;return [701.5+(x-678)/(2.07*k),480-(y-647)/(2.1*k)]});return m};
const E=2.262,X=u=>(u-215)*E,Y=(u,v)=>(621+.02*(u-215)-v)*E,p3=(u,v,z)=>[X(u),Y(u,v),z]; // foto da 2015, só para o que não é carenagem
const {pecas,poe,par,solta}=nova();
const lado=(borda,z,o={})=>painel({borda,P:(u,v)=>G(u,v,z(u,v)),h:4.4,dobra:1.7,mm:2.07,aba:9,...o});
const rebaixo=(poli,fundo,larg)=>(u,v)=>{const [d]=distancia([u,v],poli);return dentro([u,v],poli)?-fundo*suave(0,larg,d):0};
const LISO=.03;

/* ---------- Tanque e as coberturas dele ---------- */
const topoT=curva([[611,440],[625,425],[645,402],[660,378],[668,358],[673,340],[690,322],[710,305],[722,302],[760,306],[800,313],[830,326],[866,349]]);
const tq=tanque({de:611,ate:866,topo:topoT,baixo:curva([[611,442],[650,440],[700,427],[745,423],[795,436],[830,440],[866,415]]),larg:curva([[611,114],[640,121],[672,127],[700,132],[740,138],[785,138],[825,112],[866,62]]),
  perfil:[[0,0],[.02,.36],[.05,.56],[.12,.76],[.27,.9],[.33,.935],[.6,.985],[.8,1],[.9,.99],[1,.95]],P:G});
{naFoto(tq);const m=new Malha();for(const t of tq.t)if(t.every(i=>tq.v[i][2]>=-.01)&&!t.some(i=>{const [u,v]=tq.uv[i];return u>796&&v>323+(u-796)*.62}))m.t.push(t);m.v=tq.v;m.uv=tq.uv;
 m.junta(asa25());
 par('cobertura_tanque','tanque',naFoto(m),46);
 const dentroT=new Malha().junta(tq);poe('tanque','preto',dentroT.move(p=>[mix(p[0],760,.05),p[1]-14,p[2]*.88]),46);}
/* cobertura preta do meio, em volta do bocal */
const alturaEm=(u,z)=>{let a=topoT(u),b=a+60;for(let i=0;i<24;i++){const m=(a+b)/2;tq.z(u,m)<z?a=m:b=m}return a};
{const zc=curva([[669,34],[676,58],[690,70],[712,66],[740,52],[770,44],[795,40]]);
 poe('cobertura_central','textura',grade((s,t)=>{const u=mix(669,795,s),a=mix(-1,1,t),b=Math.min(s,1-s,(1-Math.abs(a))/2)*14,z=a*zc(u),p=G(u,alturaEm(u,Math.abs(z)),z);return [p[0],p[1]+4.5*suave(0,1,b),z]},50,36),50);
 const c=G(735,302.5);poe('tampa_tanque','metal',new Malha().junta(torno([c[0],c[1]+2,0],[-.03,1,0],[[0,8],[14,8],[15,7],[30,7],[33,5.4],[34,2],[40,2],[42,.5],[42,-6]],56)))}

/* ---------- Plásticos do lado ---------- */
par('aba','pintura',aba25(),42);
par('tampa_dianteira','textura',tampaDianteira25());
{const p=G(607,534.5,140);par('tampa_meio','textura',tampaMeio25().junta(allen(p,[0,0,1],6.5)))}
par('tampa_lateral','lateral',tampaTras25(),42);

/* ---------- Farol e a carenagem dele ---------- */
poe('bico','bico',bico25(),42);
poe('moldura','fosco',moldura25(),42);
poe('para_brisa','acrilico',paraBrisa25(),42);
poe('farol_lente','vidro',lente25(),60);
poe('farol_refletor','cromo',refletor25(),20);
poe('farol_preto','plastico',pretoFarol25(),30);
poe('farol_lampada','lampada',led25());
const zT=campo([[868,268,104],[889,278,122],[903,302,114],[901,325,108],[887,317,110],[898,338,108],[860,300,100],[885,347,104]],.01),tr=new Malha(),tl=lado([[866,268,1],[884,262],[890,278],[898,288],[904,300],[904,308],[902,326,1],[887,317,1],[899,338],[906,354,1],[890,349.5],[874,338],[863,312],[861,290]],(u,v)=>zT(u,v)-3+rebaixo([[895,298],[902,303],[900,323],[890,316]],5,3)(u,v),{h:3.4});tr.junta(tl).junta(tl,true);
tr.junta(grade((s,t)=>{const v=mix(264,350,s),u=curva([[264,868],[290,861],[312,863],[338,874],[350,890]])(v),w=zT(u,v)-5,a=mix(-1,1,t);return G(u+3+7*(1-a*a),v,w*a)},16,14));
poe('tras_farol','fosco',tr);
{const pf=new Malha();for(const s of [1,-1]){const c=G(866,303,0);pf.junta(allen([c[0],c[1],(zT(866,303)-2)*s],[0,0,s],5))}poe('paraf_tras_farol','preto',pf)}

/* ---------- Para-lama dianteiro ---------- */
poe('paralama_dianteiro','pintura2',naFoto(paralama25()),42);

/* ---------- Banco ---------- */
poe('banco','banco',banco({de:318,ate:667,topo:curva([[318,342],[360,345.5],[400,348.5],[430,348.5],[447,348.5],[462,355],[480,366],[500,375],[530,384],[560,388],[600,390],[615,387],[635,374],[650,360],[667,344]]),
  baixo:curva([[318,344],[360,351],[390,360],[410,371],[440,391],[470,403],[486,416],[520,430],[560,439],[590,438],[605,434],[620,419],[640,395],[658,370],[667,350]]),larg:curva([[318,72],[330,92],[360,104],[420,118],[470,116],[520,108],[570,98],[610,88],[645,82],[667,66]]),P:G}),60);

/* ---------- Rabeta, borrachas e alças ---------- */
const rt=curva([[216,333],[222,328],[233,323.5],[265,328],[300,335],[332,345]]),rw=curva([[216,42],[222,56],[240,68],[270,80],[300,90],[332,98]]),rh=curva([[216,3],[230,8],[270,9],[332,9]]);
const tampo=(s,t)=>{const u=mix(216,332,s),a=mix(-1,1,t),b=Math.abs(a),k=.8,q=b<k?0:(b-k)/(1-k),p=G(u,rt(u)),w=rw(u);return [p[0],p[1]-rh(u)*2.1*(1-Math.cos(q*Math.PI/2))-3*suave(.24,.3,b)*(1-suave(.62,.68,b))*suave(228,238,u),Math.sign(a)*w*(b<k?b/k*.9:.9+.1*Math.sin(q*Math.PI/2))]};
const rb=new Malha().junta(grade(tampo,56,60)).junta(grade((s,t)=>{const p=tampo(0,t);return [p[0]+s*6,p[1]-s*8,p[2]]},1,60));
const zBr=campo([[302,352,84],[330,358,92],[348,384,100],[364,399,106],[303,367,86]]),br=lado([[301,350,1],[325,351],[332,368],[348,383.5],[365,399.5,1],[345,390.5],[325,379],[303,368,1]],zBr,{h:3.4});
rb.junta(br).junta(br,true);poe('rabeta','rabeta',rb,40);
{const c=new Malha();for(const [a,b] of [[237,266],[272,303]])c.junta(grade((s,t)=>{const u=mix(a,b,s),bd=Math.min(s,1-s,t,1-t),p=tampo((u-216)/116,.5+.5*mix(.3,.74,t));return [p[0],p[1]+7*suave(0,.09,bd),p[2]]},20,16));par('coxim','borracha',c,50)}
const zAl=campo([[214,334,58],[245,335,92],[300,343,118],[360,351,130],[400,358,134],[430,378,130],[465,400,118]]),cAl=curva([[214,335],[300,346],[360,353],[400,360],[430,378],[465,401]]);
const al=new Malha().junta(lado([[213,334,1],[222,331],[240,331.5],[300,339],[360,347],[400,351],[418,360.5],[440,377],[466,400,1],[456,402],[440,395],[420,381.5],[404,370.5],[390,364],[360,360],[325,355.5],[300,351.5],[255,342],[225,338.5]],(u,v)=>{const d=(v-cAl(u))/6;return zAl(u,v)-d*d*3},{h:3.4,dobra:2.4,aba:20}));
for(const [u,v] of [[262,340],[318,349]])al.junta(caixa([...G(u,v).slice(0,2),84+(u-262)*.25],[50,9,46],2));
par('alca','alca',al);

/* ---------- Lanterna, para-lama traseiro e suporte da placa ---------- */
const lant=k=>(s,t)=>{const a=mix(-1,1,t),c=(1-a**8)*7*(1-Math.abs(2*s-1)**8),p=G(mix(239.5,257,s),mix(353,380.5,s));return [p[0]-c*.9+k,p[1]-c*.4+k*.45,a*mix(60,55,s)]};
poe('lanterna_lente','lente_vermelha',new Malha().junta(grade(lant(0),24,34)));
{const lf=new Malha().junta(grade(lant(20),14,18));for(let i=0;i<4;i++){const s=.2+i*.2;lf.junta(tubo([lant(8)(s,.08),lant(5)(s,.5),lant(8)(s,.92)],2.4,{lados:6}))}poe('lanterna_fundo','fundo_vermelho',lf)}
const ptr=new Malha(),cx=lado([[236,346,1],[247,343],[300,352],[307,368],[302,384],[262,383,1],[252,370]],(u,v)=>mix(62,82,lim((u-236)/70))-(v>372?(v-372)*.6:0),{h:3.6});ptr.junta(cx).junta(cx,true);
ptr.junta(calha(G,[238,302],curva([[238,344.5],[302,352]]),curva([[238,60],[302,80]]),curva([[238,5],[302,6]]),12)).junta(calha(G,[258,440],curva([[258,383],[300,386],[350,400],[440,450]]),curva([[258,58],[300,74],[350,82],[440,60]]),curva([[258,6],[350,16],[440,14]])));
ptr.junta(tronco(G(300,392),G(262,404),72,52,22,16)).junta(tronco(G(266,398),G(236,447),54,50,15,11)).junta(tronco(G(238,442),G(191,538),58,44,9,4));
poe('paralama_traseiro','fosco',ptr);
poe('luz_placa','preto',caixa(G(238,414.5),[58,24,76],5));
poe('refletor','lente_vermelha',caixa(G(233,429),[7,24,84],3));
poe('placa','placa',tronco(G(227,443),G(188,524),98,98,1.2,1.2));

pecas.push(...rolante({X,Y,p3,poe:solta,sanfona:true,canela:'preto_brilho',espelho:'angular',escape:'2025',piscas:[['f',G(884,265,200).slice(0,2),124,1],['t',G(281,353,130).slice(0,2),92,-1]]}));
await grava('bros160-2025',pecas,/^aba|^tampa_lateral|^cobertura_tanque|^paralama_dianteiro/);
