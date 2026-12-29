// Moto branca da Titan 150 de 2004 a 2008, desenhada pela foto lateral da Honda (rodas no lugar, 1 px = 2,6 mm) e pelas peças soltas. Só a forma.
import {Malha,chapa,placa,contorno,painel,grade,tubo,curva,campo,torno,acabamento,cil,mix,lim} from '../../carenagens/gerador/geo.mjs';
import {le} from './le.mjs';
import {corpo150_2014} from './corpo-titan150-2014.mjs';
const inverte=m=>{m.t=m.t.map(([a,b,c])=>[a,c,b]);return m},dois=m=>new Malha().junta(m).junta(m,true),sv=t=>{t=lim(t);return t*t*(3-2*t)};
const chapaZ=(borda,z,o={})=>painel({borda,P:(u,v)=>[u,v,z(u,v)],h:9,dobra:2,mm:2.2,aba:10,...o});
/* altura do vinco de p a q no ponto (x,y): h no meio da linha, some em l */
const vinco=(x,y,p,q,h,l)=>{const dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy),t=((x-p[0])*dx+(y-p[1])*dy)/L/L,d=Math.abs(((x-p[0])*dy-(y-p[1])*dx)/L);return h*lim(1.1-t)*lim(t*4+.4)*Math.max(0,1-Math.hypot(d,5)/l)};
const fio=(p,q,l)=>[Array.from({length:30},(_,i)=>[mix(p[0],q[0],.03+i/29*.94),mix(p[1],q[1],.03+i/29*.94)]),l];
/* KS e ES: sem os suportes de alumínio dos pés. As chapas e as pedaleiras de trás, presas na balança, são peças de restoTitan */
export function corpo150_2004ks(){const c=corpo150_2004();return {...c,fixo:c.fixo.filter(p=>!/^r_(suporte_pedal|fundo_suporte|paraf_suporte|chapa_garupa|furo_garupa|pedaleira_garupa|base_garupa)/.test(p.id))}}
export function corpo150_2004(){
  const S={},G={};
  /* tanque: ombro alto e, embaixo dele, o rebaixo que termina em ponta */
  const yT=curva([[470,795],[500,832],[540,862],[590,884],[637,894],[723,902],[809,900],[840,894],[866,878],[890,856]]),
    H=curva([[470,790],[520,815],[580,842],[640,850],[694,846],[803,819],[877,792],[934,766],[974,742],[1000,722]]),
    yB=curva([[560,682],[620,676],[677,672],[740,663],[797,649],[837,633],[868,627],[900,636],[951,676],[1000,716]]),
    W=curva([[470,98],[520,118],[580,136],[660,152],[740,162],[820,166],[880,160],[940,140],[980,116],[1000,96]]),
    yC=curva([[540,690],[711,686],[790,722],[866,761],[930,752],[1000,719]]);
  S.tanque=[grade((s,t)=>{const q=t*2-1,k=Math.abs(q),g=Math.sign(q),xc=mix(470,890,s),xr=mix(478,1000,s),xb=mix(562,1000,s),a=yT(xc),h=H(xr),b=yB(xb),w=W(xr);
    if(k<.5){const n=k/.5*Math.PI/2;return [mix(xc,xr,(1-Math.cos(n))**.8),h+(a-h)*Math.cos(n)**.84,g*w*Math.sin(n)**.84]}
    /* uma fileira da malha cai bem em cima do vinco, para a ponta sair limpa */
    let nc=.6;for(let i=1;i<=200;i++){const m=i/200;if(mix(h,b,m)<=yC(lim(mix(xr,xb,m),540,1000))){nc=m;break}}nc=lim(nc,.15,.9);
    const u=(k-.5)/.5,n=u<.7?nc*u/.7:u<.8?nc+Math.min(.1,(1-nc)*.5)*(u-.7)/.1:mix(nc+Math.min(.1,(1-nc)*.5),1,(u-.8)/.2),x=mix(xr,xb,n),y=mix(h,b,n),e=u<=.7?sv(u/.7):lim(1-(u-.7)/.1),f=12*e*sv((866-x)/110)*lim((x-470)/60);return [x,y,g*(w-22*n**2.4-f)]},100,160,{tampa:true}),42];
  S.aba_tanque=[dois(tubo(Array.from({length:26},(_,i)=>{const x=mix(566,994,i/25);return [x,yB(x)+1,W(x)-20]}),5,{lados:8,passo:14})),40];
  S.bocal=[torno([765,898,0],[.02,1,0],[[50,-6],[50,8],[46,12],[43,12],[42,17],[0,19]],40),30];
  /* banco */
  const bT=curva([[-185,848],[-176,862],[-158,871],[-130,869],[0,845],[145,822],[200,802],[300,783],[390,783],[450,796],[474,796],[530,742],[560,706]]),bV=curva([[-185,842],[-150,842],[0,812],[145,790],[230,770],[320,752],[400,752],[470,765],[530,728],[560,704]]),bZ=curva([[-185,74],[-150,90],[0,112],[145,128],[230,134],[330,130],[440,114],[520,100],[560,84]]),bB=curva([[-185,822],[-80,780],[40,733],[105,707],[200,680],[265,652],[390,658],[500,669],[545,684],[560,698]]);
  S.banco=[grade((s,t)=>{const x=mix(-185,560,s),q=t*2-1,k=Math.abs(q),g=Math.sign(q),z=bZ(x);if(k<.6){const n=k/.6;return [x,mix(bT(x),bV(x),n**2.8),g*z*Math.sin(n*Math.PI/2)**.9]}const n=(k-.6)/.4;return [x,mix(bV(x),Math.min(bB(x),bV(x)-4),n),g*(z+5*Math.sin(n*Math.PI))]},80,56,{tampa:true}),50];
  /* tampa lateral: faixa clara que abre em cima e vira ponta na frente */
  const zF=campo([[267,637,112],[390,655,116],[500,662,120],[590,667,130],[676,656,138],[640,640,142],[570,610,146],[520,575,148],[500,550,148],[480,505,146],[462,462,142],[365,515,128],[325,560,120],[290,605,114],[400,590,138],[480,580,148],[420,630,130]],.02);
  S.tampa=[dois(chapaZ([[267,637,1],[390,655],[500,663],[590,667],[640,664],[684,652,1],[640,640],[600,624],[570,610],[540,591],[520,575],[505,552],[493,528],[480,500],[464,460,1],[442,465],[420,475],[365,515],[325,560],[290,605]],(x,y)=>zF(x,y)+vinco(x,y,[285,630],[560,592],7,34),{h:7,dobra:3,linhas:[fio([285,630],[560,592],6)]})),30];
  /* tampa interna preta */
  const zI=campo([[235,655,96],[265,610,104],[315,480,112],[375,425,118],[475,417,124],[540,575,124],[620,650,118],[420,560,122]],.05);
  S.tampa_interna=[dois(chapaZ([[226,662,1],[400,664],[560,672],[640,664,1],[600,630],[540,580],[506,530],[500,475],[478,417,1],[420,414],[372,424],[340,452],[315,482],[300,530],[272,605]],zI)),30];
  {const yg=curva([[200,672],[265,650],[390,656],[500,667],[590,672]]);S.sob_banco=[dois(grade((s,t)=>{const x=mix(200,590,s);return [x,yg(x)-8+40*t,mix(108,34,t)]},24,8)),40]}
  /* rabeta: vinco comprido da ponta até embaixo do banco e a concha na frente */
  const rA=[-322,855],zR=campo([[-343,865,34],[-322,855,46],[-195,795,82],[-80,747,106],[15,717,122],[130,695,130],[190,680,128],[-182,840,64],[-80,777,88],[40,731,112],[-320,830,46],[-210,740,80],[-110,687,98],[-60,655,106],[30,613,112],[130,630,120],[60,665,126],[-120,740,100]],.02),
    cr=curva([[610,14],[640,6],[680,-8],[720,-22]]),linhaC=k=>[Array.from({length:22},(_,i)=>{const y=622+i/21*82;return [cr(y)+k,y]}),4],concha=(x,y)=>7*lim((x-cr(lim(y,610,720)))/7)*sv((190-x)/130)*sv((716-y)/40)*sv((y-606)/30);
  S.rabeta=[dois(chapaZ([[-343,866,1],[-260,856],[-184,842,1],[-150,812],[-80,781],[40,734],[105,708],[196,680,1],[180,655],[130,630],[65,615],[30,611],[-10,627],[-60,655],[-110,687],[-150,710],[-212,739,1],[-262,776],[-296,805],[-322,836]],(x,y)=>zR(x,y)+vinco(x,y,rA,[-15,722],5,26)+concha(x,y),{h:6,dobra:3,linhas:[fio(rA,[-15,722],5),linhaC(0),linhaC(7)]})),28];
  S.rabeta_topo=[grade((s,t)=>{const x=mix(-342,-170,s),q=t*2-1,e=mix(38,71,s);return [x+10*q*q*(1-s),curva([[-342,868],[-260,861],[-170,848]])(x)-5*q**4,q*e]},18,18),30];
  S.lanterna=[inverte(grade((s,t)=>{const q=t*2-1,x=mix(-330,-214,s),y=mix(846,738,s);return [x+16*q*q-15*Math.sin(Math.PI*s)**.8*(1-.5*q*q),y,q*mix(42,79,s)]},16,24)),40];
  S.fundo_rabeta=[grade((s,t)=>{const q=t*2-1,x=mix(-214,190,s);return [x,curva([[-214,738],[-110,687],[-10,640],[40,632],[190,668]])(x)+(Math.abs(q)>.8?12:0),q*mix(74,116,s)]},24,12),30];
  /* para-barro com o suporte da placa */
  S.para_barro=[new Malha().junta(placa(contorno([[-214,742],[-160,722],[-110,692],[-110,682],[-142,676],[-176,652],[-240,588],[-312,518],[-362,492],[-372,496],[-318,592],[-252,690]],8),-60,60,{ch:9,passo:8})).junta(cil([-206,700,-66],[-206,700,66],8,14)),34];
  /* escapamento cromado: cano que desce rente ao motor e silencioso comprido com protetor de dois rasgos */
  S.cano=[tubo([[792,528,18],[822,520,28],[856,494,44],[880,452,60],[888,400,74],[874,344,86],[838,292,94],[786,250,100],[720,226,104],[620,214,110],[500,212,120],[430,222,126]],s=>s>.93?mix(20,24,(s-.93)/.07):20,{lados:20,passo:14}),40];
  const eixo=s=>[mix(470,-288,s),mix(217,357,s**1.03),mix(124,186,s)],a0=curva([[0,22],[.12,32],[.4,44],[.75,52],[.97,54],[1,52]]),naCapa=(u,g,d)=>{const s=mix(.03,.9,u),c=eixo(s),r=a0(s)+d;return [c[0]-Math.sin(g)*r*.18,c[1]+Math.sin(g)*r*.98,c[2]+Math.cos(g)*r]};
  S.silencioso=[grade((s,t)=>{const c=eixo(s),r=a0(s),g=t*2*Math.PI;return [c[0]-Math.sin(g)*r*.18,c[1]+Math.sin(g)*r*.98,c[2]+Math.cos(g)*r]},40,40,{tampa:true}),40];
  S.boca=[cil([-284,356,186],[-302,359,187],20,24),40];
  const capaB=contorno([[.02,-.5,1],[.3,-.42],[.6,-.34],[.8,-.1],[.92,.5],[.98,1.3,1],[.96,1.8,1],[.6,1.85],[.2,1.85],[.02,1.8,1]].map(([a,b,c])=>[a*100,b*40,c]),1.6),ras=(a,b)=>contorno([[a,3],[a+4,-1],[b-3,3],[b,8],[b-4,10],[a+3,6]],1);
  S.capa_escape=[chapa(capaB,[ras(14,42),ras(48,76)],0,3).move(([a,b,h])=>naCapa(a/100,b/40,5+h)),40];
  /* para-lama da frente, com a aba que desce ao lado da bengala */
  const pl=[[991,287,1012,292,50],[993,333,1034,348,58],[1014,424,1068,424,63],[1054,493,1108,466,66],[1100,556,1160,464,68],[1151,596,1200,478,69],[1186,619,1228,480,69],[1237,630,1264,482,68],[1300,634,1300,546,63],[1380,630,1346,562,57],[1437,610,1426,578,42],[1477,587,1472,584,10]],pk=pl.map((_,i)=>i/(pl.length-1)),pc=[0,1,2,3,4].map(k=>curva(pl.map((p,i)=>[pk[i],p[k]])));
  G.paralama=[grade((s,t)=>{const [x,y,X,Y,w]=pc.map(f=>f(s)),n=(t*2-1)*Math.PI/2,k=1-Math.cos(n)**.75;return [mix(x,X,k),mix(y,Y,k),w*Math.sign(n)*Math.abs(Math.sin(n))**.7]},72,32),50];
  /* farol redondo: lente, aro com sulco e concha com o ressalto atrás */
  const o=[1193,870,0],X=[1,0,0];
  G.lente=[torno(o,X,[[78,1],[74,4.5],[60,9],[40,12.5],[20,14.4],[0,15]],80),40];
  G.aro=[torno(o,X,[[77.5,-6],[79,0],[80.5,4],[83,6],[86.5,4.5],[88.5,0],[89,-10],[87.5,-13],[84,-13.4]],80),24];
  G.concha=[torno(o,X,[[83.5,-10],[84,-14],[86,-15.5],[86.4,-30],[84,-62],[76,-90],[60,-108],[36,-114],[0,-115]],72),34];
  G.ressalto=[placa(contorno([[-36,808],[-38,900],[-30,938],[-14,946],[14,946],[30,938],[38,900],[36,808],[20,800],[-20,800]],6),-122,-78,{ch:7,passo:7}).move(([z,y,h])=>[1193+h+Math.max(0,(y-905)*.7),y,z]),34];
  G.suporte_farol=[dois(placa(contorno([[1040,905],[1080,892],[1150,884],[1156,870],[1150,852],[1080,846],[1052,826],[1050,860]],6),84,90,{ch:1.5,passo:8})),34];
  /* painel: capa de dois gomos, com o vale no meio, e o mostrador virado para o piloto */
  const fx=curva([[0,1176],[.12,1168],[.4,1143],[.75,1108],[1,1083]]),fy=curva([[0,958],[.12,972],[.4,1012],[.75,1048],[1,1066]]),ex=curva([[0,1130],[.33,1088],[.66,1046],[1,1018]]),ey=curva([[0,942],[.33,948],[.66,964],[1,988]]),ew=curva([[0,78],[.3,98],[.7,104],[1,100]]);
  const P=(s,q)=>{const a=Math.abs(q),k=lim((a-.45)/.55)**2.3,v=Math.exp(-((a/.24)**2))*(6+8*s);return [mix(fx(s),ex(s),k)-v*.6,mix(fy(s),ey(s),k)-v*.8,q*ew(s)*(1-.06*k)]};
  G.painel_capa=[dois(grade((s,t)=>P(s,t*2-1),40,72)),36];
  G.painel_rosto=[dois(grade((s,t)=>{const q=(t*2-1)*.95,p=P(.95,q);return [mix(p[0]-3,1022,s),mix(p[1]-2,988,s),mix(p[2],q*92,s)]},14,48)),36];
  G.painel_fundo=[dois(grade((s,t)=>{const q=t*2-1;return [mix(1020,1132,s),mix(988,944,s)-8*Math.sin(Math.PI*s)*(1-q*q),q*mix(93,72,s)]},10,16)),36];
  const pega=(m,re,f)=>le(new URL(`../../carenagens/${m}.js`,import.meta.url)).pecas.filter(p=>re.test(p.id)).map(p=>{const pos=Float32Array.from(p.pos);for(let i=0;i<pos.length;i+=3){const r=f(pos[i],pos[i+1],pos[i+2]);pos[i]=r[0];pos[i+1]=r[1];pos[i+2]=r[2]}return {...p,pos}}),mv=(dx,dy,dz=0)=>(x,y,z)=>[x+dx,y+dy,z+dz*Math.sign(z)],F='cg125-fan-2008';
  const B=corpo150_2014(),SAI=/^(tanque|bocal|aba|fecho_aba|complemento|tampa|tampa_interna|rabeta|rabeta_topo|lanterna|fundo_rabeta|para_barro|placa|alca|cano|silencioso|boca|capa_escape|paralama|lente|carcaca|lado_farol|testa|liga_espelho|bolha)$|^r_(banco|fundo_banco|gancho|painel|visor_painel|rebaixo_botao|botao_painel|placa_painel|haste|espelho|pisca|copo_pisca)/;
  const pronta=o=>Object.entries(o).map(([id,[m,a]])=>({id,...acabamento(m,a)}));
  return {fixo:[...pronta(S),...B.fixo.filter(p=>!SAI.test(p.id)),...pega(F,/^r_pisca_(corpo|lente|haste)_tras/,mv(8,-8)),...pega(F,/^r_alca_/,mv(-2,-2,-18))],
    vira:[...pronta(G),...B.vira.filter(p=>!SAI.test(p.id)),...pega(F,/^r_pisca_(corpo|lente|haste)_diant/,mv(30,4)),...pega(F,/^r_(haste_espelho_[de]|espelho_(capa_)?[de])$/,mv(14,28))]};
}
