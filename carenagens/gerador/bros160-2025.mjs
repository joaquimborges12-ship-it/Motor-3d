// Honda Bros 160, carenagem de 2025 e 2026. Gera ../bros160-2025.js
// Contornos medidos em cima da foto lateral oficial da 2025 (1280 x 853 px), já descontando a perspectiva (G).
import {allen,curva,campo,painel,grade,tubo,torno,caixa,Malha,dentro,distancia,mix,lim,suave} from './geo.mjs';
import {nova,grava,esp,maior,tanque,paralama,linha,ladoDe,banco,calha,tronco} from './base.mjs';
import {rolante} from './resto.mjs';
const G=(u,v,z=0)=>{const k=1-z/3250;return [678+(u-701.5)*2.07*k,647+(480-v)*2.1*k,z]};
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
 /* asa pintada da frente, por cima da aba preta */
 const beiraAs=curva([[742,327],[775,325],[800,329],[820,338],[850,352.5],[880,366],[908,379]]),zBe=curva([[742,132],[775,137.5],[800,142],[820,149],[850,163],[880,179],[908,190]]);
 const zAs=(u,v)=>zBe(u)-1.75*(beiraAs(u)-v);
 const asa=lado([[742,322,1],[758,313],[775,309],[800,312],[816,317],[850,333],[880,349],[894,361],[906,375,1],[902,378.5,1],[880,366],[850,352.5],[820,338],[800,329],[775,325],[755,328,1]],zAs,{dobra:1.4,h:3.6});m.junta(asa);
 par('cobertura_tanque','tanque',naFoto(m),46);
 const dentroT=new Malha().junta(tq);poe('tanque','preto',dentroT.move(p=>[mix(p[0],760,.05),p[1]-14,p[2]*.88]),46);}
/* cobertura preta do meio, em volta do bocal */
const alturaEm=(u,z)=>{let a=topoT(u),b=a+60;for(let i=0;i<24;i++){const m=(a+b)/2;tq.z(u,m)<z?a=m:b=m}return a};
{const zc=curva([[669,34],[676,58],[690,70],[712,66],[740,52],[770,44],[795,40]]);
 poe('cobertura_central','textura',grade((s,t)=>{const u=mix(669,795,s),a=mix(-1,1,t),b=Math.min(s,1-s,(1-Math.abs(a))/2)*14,z=a*zc(u),p=G(u,alturaEm(u,Math.abs(z)),z);return [p[0],p[1]+4.5*suave(0,1,b),z]},50,36),50);
 const c=G(735,302.5);poe('tampa_tanque','metal',new Malha().junta(torno([c[0],c[1]+2,0],[-.03,1,0],[[0,8],[14,8],[15,7],[30,7],[33,5.4],[34,2],[40,2],[42,.5],[42,-6]],56)))}

/* ---------- Aba: a peça preta grande, com o nome BROS ---------- */
const zAb0=campo([[718,338,139],[760,325,134],[800,328,138],[850,352,162],[890,372,186],[915,395,200],[738,361,146],[768,376,149],[782,405,153],[795,433,155],[818,480,161],[838,508,164],[848,440,184],[856,404,190],[880,389,190],[820,400,166]],LISO);
const quinaAb=linha([[902,386],[872,377],[856,390],[849,415],[844,450],[838,500]]),faixaAb=linha([[722,339],[765,335],[810,347],[850,363],[890,381]]),qAb=ladoDe(quinaAb),fAb=ladoDe(faixaAb);
const zAba=(u,v)=>zAb0(u,v)-17*suave(0,9,-qAb(u,v))*suave(376,392,v)*(1-suave(866,882,u))-5*suave(-1,5,fAb(u,v))*suave(722,745,u);
par('aba','pintura',lado([[718,337.5,1],[735,331],[760,324.5],[775,321.5],[800,326],[820,336.5],[850,351],[880,364.5],[898,374],[908,383,1],[900,386.5],[893,387],[880,388],[866,394],[860,402],[856,430],[848,470],[838.5,510,1],[818,481],[805,460],[795,433],[788,420],[782,405],[776,390],[768,376],[755,369],[738,361],[727,350]],zAba,{h:3.8,linhas:[[quinaAb,8],[faixaAb,5]]}),70);

/* ---------- Faixa preta embaixo do tanque (tampa lateral dianteira) ---------- */
const zFx0=campo([[565,444,110],[611,441,119],[660,441,126],[700,428,136],[745,421,143],[795,434,152],[838,505,162],[648,480,125],[750,460,134],[690,471,130],[806,470,146]],LISO);
const crFx=linha([[600,452],[655,458],[700,443],[740,436],[775,441],[800,462],[832,498]]),cFx=ladoDe(crFx);
par('tampa_dianteira','textura',lado([[565,443.5,1],[585,442.5],[603,437.5],[611,441.5],[640,443.5],[662,440.5],[700,427.5],[725,420.5],[745,420.5],[765,425],[795,433.5],[806,458],[820,481],[836,501],[838,509.5,1],[812,496],[792,481],[772,469],[752,461.5],[738,461],[712,465.5],[690,473],[668,481.5],[648,487,1],[644,475],[620,464],[590,453.5]],(u,v)=>zFx0(u,v)+4-9*suave(0,9,cFx(u,v)),{linhas:[[crFx,8]]}));

/* ---------- Tampa lateral do meio, preta ---------- */
const tri=linha([[517,448,1],[545,457],[570,474],[592,499],[614,521,1],[585,506],[557,490],[538,476],[517,448,1]]);
const zMe0=campo([[487,417,106],[525,433,108],[570,446,113],[647,485,124],[616,541,140],[530,481,126],[555,505,132],[616,493,131],[500,447,112],[590,480,122]],LISO),abMe=linha([[624,540],[617,512],[616,497],[624,489],[648,481]]),aMe=ladoDe(abMe);
par('tampa_meio','textura',new Malha().junta(lado([[486,416,1],[520,430],[550,439],[570,446],[600,457],[640,473],[648,486,1],[628,487],[619,491],[616,497],[620,512],[623,525],[621,537],[616,543,1],[600,536],[577,523],[555,506],[536,495],[526,485,1],[531,480.5],[515,462],[500,445],[488,430]],(u,v)=>zMe0(u,v)+rebaixo(tri,9,4)(u,v)-7*suave(0,8,aMe(u,v)),{linhas:[[tri,4.5]]})).junta(allen([...G(607,534.5,0).slice(0,2),zMe0(607,534.5)],[0,0,1],6.5)));

/* ---------- Tampa lateral de trás, pintada ---------- */
const zTr0=campo([[331,367,90],[395,384,100],[470,401,106],[487,428,112],[532,480,130],[420,440,120],[365,398,107],[500,484,130],[440,415,112]],LISO),crTr=linha([[350,378],[400,404],[450,433],[490,458],[528,481]]),cTr=ladoDe(crTr);
par('tampa_lateral','lateral',lado([[331,366,1],[345,374.5],[365,379.5],[395,384],[430,393.5],[455,398],[470,401.5],[484,414],[487,429],[500,447],[515,463],[532,480,1],[526,484.5,1],[501,484.5],[485,476],[450,456],[420,440],[395,420.5],[365,398.5],[346,383.5]],(u,v)=>zTr0(u,v)+3-7*suave(0,8,cTr(u,v)),{h:3.6,linhas:[[crTr,7]]}));

/* ---------- Farol e a carenagem dele ---------- */
/* Frente: perfil do meio (u em cada altura) e quanto ela recua para os lados. Os três andares do perfil vêm da silhueta na foto */
const meioF=curva([[230,886],[240,897],[249,907],[257,914],[272,925],[284,933],[290,937],[306,943.5],[315,947.5],[325,951.5],[335,955],[345,957],[355,957.5],[368,955]]),recuo=curva([[228,12],[247,18],[262,19],[288,19.5],[300,18],[310,16.5],[334,15],[350,17],[370,18]]);
const uF=(z,h)=>meioF(h)-recuo(h)*(z/90)**2,dF=(z,h,rec=0)=>G(uF(z,h)-rec,h,z);
const deFrente=(meia,P,o={})=>painel({borda:esp(meia),P,fora:[1,.2,0],h:4,dobra:1.4,mm:2.07,aba:8,...o});
const md=new Malha();
md.junta(deFrente([[0,243],[-30,241.5],[-60,237],[-80,233],[-96,231,1],[-92,243],[-88,260,1],[-66,268],[-44,276.5],[-26,282],[0,284]],(z,h)=>{const p=dF(z,h,-1.5),a=Math.abs(z);return [p[0]+3*Math.exp(-(((a-mix(66,34,lim((h-235)/45)))/8)**2)),p[1],z]}));
/* moldura preta em volta da lente e queixo */
md.junta(deFrente([[0,304],[-28,302],[-50,297],[-70,290],[-94,285.5,1],[-92,296],[-86,297],[-60,301],[-30,308],[0,309]],(z,h)=>dF(z,h,2.2),{aba:16,h:3}));
md.junta(deFrente([[0,362],[-24,362],[-34,359,1],[-38,364],[-20,368],[0,368]],(z,h)=>dF(z,h,-.6),{fora:[1,-.2,0],aba:20,h:3}));
const zQ=campo([[887,316,116],[901,326,112],[910,333,106],[930,347,82],[948,360,46],[955,365,28],[945,367,40],[925,360,78],[905,353,104],[890,349,112],[898,339,114]],.01);
const lat=lado([[886,315.5,1],[901,325.5],[910,332.5],[930,346.5],[948,359.5],[955.5,364.5,1],[946,367.5],[925,361],[905,354],[893,349.5,1],[898,338]],(u,v)=>zQ(u,v)-1,{h:3.4});md.junta(lat).junta(lat,true);
poe('moldura','fosco',md);
/* Lado: segue a mesma superfície da frente até chegar na largura máxima daquela altura */
const largB=curva([[235,108],[250,113],[277,126],[302,120],[325,115],[338,106],[350,88],[358,66],[366,36]]);
const zBi0=(u,v)=>-maior(-90*Math.sqrt(Math.max(.02,(meioF(v)-u)/recuo(v))),-largB(v),14);
const crB=linha([[890,277],[905,292],[925,316],[944,338]],2),cB=ladoDe(crB),crB2=linha([[903,305],[920,319],[948,350]],2),cB2=ladoDe(crB2);
const bi=new Malha(),biL=lado([[882,247,1],[886,248.5],[900,262],[914,268.5],[925,277],[933,284,1],[937,290],[941,298.5],[943,306,1],[937,302],[930,294],[922,287.5],[916,286,1],[922,296],[930,310],[940,327],[945,334],[947,345],[950,357],[954,363.5,1],[946,357.5],[930,346],[910,332],[901,325,1],[901,315],[903.5,306],[902.5,299],[897,288],[889,277.5],[882,266],[879,255]],(u,v)=>zBi0(u,v)+4*Math.exp(-Math.abs(cB(u,v))/5)+3*Math.exp(-Math.abs(cB2(u,v))/5),{h:3,dobra:1.3,linhas:[[crB,2.6],[crB2,2.6]]});
bi.junta(biL).junta(biL,true).junta(deFrente([[0,283.5],[-30,283],[-37,284],[-36,295],[-31,306],[0,307]],(z,h)=>dF(z,h,-.4),{h:3,aba:6}));
poe('bico','bico',bi,66);
const lente=[[0,307],[-30,305.5],[-55,299],[-72,292],[-92,288,1],[-88,300],[-85,310],[-71,334],[-58,350],[-46,358],[-28,363.5],[0,364]];
poe('farol_lente','vidro',deFrente(lente,(z,h)=>dF(z,h),{aba:3,dobra:1,h:3}));
/* refletores: dois andares, de LED */
const andar=h=>h<333?[318,13,60]:[348,12,40],fd=(z,h)=>{const [c,a,b]=andar(h),r=Math.hypot(z/b,(h-c)/a),q=dF(z,h,7);return [q[0]-34*Math.exp(-1.2*r*r)-6*Math.exp(-(((h-333)/1.6)**2)),q[1],z]};
poe('farol_refletor','cromo',deFrente(lente.map(p=>[p[0]*.97,mix(p[1],330,.02),p[2]]),fd,{aba:1,dobra:.7,h:2.6}),30);
poe('farol_lampada','lampada',new Malha().junta(caixa([...G(934,318).slice(0,1),G(934,318)[1],0],[8,7,54],2)).junta(caixa([G(941,348)[0],G(941,348)[1],0],[8,7,36],2)));
const zT=campo([[868,268,104],[889,278,122],[903,302,114],[901,325,108],[887,317,110],[898,338,108],[860,300,100],[885,347,104]],.01),tr=new Malha(),tl=lado([[866,268,1],[884,262],[890,278],[898,288],[904,300],[904,308],[902,326,1],[887,317,1],[899,338],[906,354,1],[890,349.5],[874,338],[863,312],[861,290]],(u,v)=>zT(u,v)-3+rebaixo([[895,298],[902,303],[900,323],[890,316]],5,3)(u,v),{h:3.4});tr.junta(tl).junta(tl,true);
tr.junta(grade((s,t)=>{const v=mix(264,350,s),u=curva([[264,868],[290,861],[312,863],[338,874],[350,890]])(v),w=zT(u,v)-5,a=mix(-1,1,t);return G(u+3+7*(1-a*a),v,w*a)},16,14));
poe('tras_farol','fosco',tr);
{const pf=new Malha();for(const s of [1,-1]){const c=G(866,303,0);pf.junta(allen([c[0],c[1],(zT(866,303)-2)*s],[0,0,s],5))}poe('paraf_tras_farol','preto',pf)}

/* ---------- Para-lama dianteiro ---------- */
const pl=(s,u,v)=>{const p=G(u,v);return [s,p[0],p[1]]};
poe('paralama_dianteiro','pintura2',naFoto(paralama({linha:[pl(0,846,505),pl(.1,857,474),pl(.2,870,444),pl(.3,886,420),pl(.4,902,398),pl(.47,908,363),pl(.53,940,365),pl(.6,970,364.5),pl(.67,1000,372),pl(.75,1040,387),pl(.83,1072,399),pl(.92,1110,418),pl(1,1143,435)],
  larg:[[0,40],[.06,54],[.2,66],[.4,72],[.47,100],[.53,114],[.6,113],[.67,106],[.75,95],[.83,80],[.92,55],[.97,34],[1,16]],desce:[[0,14],[.2,45],[.4,90],[.47,108],[.53,76],[.6,66],[.67,58],[.75,48],[.83,40],[.92,23],[1,4]],
  perfil:[[0,0,0],[.2,.24,.02],[.34,.4,.08],[.6,.8,.5],[.68,.88,.6],[.85,.96,.82],[1,1,1]],crista:(s,b)=>(5*Math.exp(-(((b-.33)/.05)**2))-3*Math.exp(-((b/.22)**2)))*suave(.6,.7,s)*(1-suave(.9,1,s))})),42);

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
