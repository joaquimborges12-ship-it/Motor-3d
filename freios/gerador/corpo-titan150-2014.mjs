// Moto branca da Titan 150 de 2014 e 2015, desenhada pela foto lateral da Honda (entre-eixos 1315 mm). Só a forma.
import {Malha,chapa,placa,contorno,painel,grade,tubo,curva,campo,distancia,torno,acabamento,cil,lim,mix} from '../../carenagens/gerador/geo.mjs';
import {le} from './le.mjs';
import {farolBranco,ligaEspelho} from './farol-branco.mjs';
const inverte=m=>{m.t=m.t.map(([a,b,c])=>[a,c,b]);return m};
const dois=m=>new Malha().junta(m).junta(m,true);
const chapaZ=(borda,z,o={})=>painel({borda,P:(u,v)=>[u,v,z(u,v)],h:9,dobra:2,mm:2.2,aba:10,...o});
export function corpo150_2014(){
  const S={},G={};// S: fixo; G: vira com o guidão
  /* tanque */
  const yT=curva([[398,690],[440,768],[470,828],[500,868],[540,903],[600,940],[650,957],[700,963],[780,957],[820,944],[860,918],[890,890],[925,845]]),
    yB=curva([[398,676],[430,668],[480,676],[560,703],[620,731],[680,741],[740,734],[800,712],[925,690]]),
    W=curva([[398,88],[450,106],[520,128],[600,152],[680,166],[760,166],[840,140],[900,96],[925,70]]);
  /* canaleta no tanque em volta da aba: marca a separação das duas peças também de frente */
  const emenda=contorno([[846,690],[806,770],[786,850],[768,908,1],[812,934],[862,926,1],[908,897]],5,false),
    cava=(x,y)=>{if(x<745||y<680)return 0;const d=distancia([x,y],emenda,false)[0];return 9*lim((9-d)/3.5)};
  S.tanque=[grade((s,t)=>{const x=s<.3?mix(398,735,s/.3):mix(735,925,(s-.3)/.7),q=t*2-1,a=yT(x),b=yB(x),w=W(x),h=b+(a-b)*.36,k=Math.abs(q),g=Math.sign(q);
    if(k<.68){const n=k/.68*Math.PI/2,c=Math.cos(n)**.82,e=Math.sin(n)**.86,y=h+(a-h)*c,f=cava(x,y);return [x,y-f*c,g*(w*e-f*e)]}
    const n=(k-.68)/.32,y=mix(h,b,n);return [x,y,g*(w-26*n*n-cava(x,y))]},140,150,{tampa:true}),40];
  S.bocal=[torno([776,956,0],[.03,1,0],[[50,-6],[50,10],[47,14],[44,14],[43,18],[0,20]],40),30];
  /* aba: uma peça só, com dois vincos que se juntam no bico */
  const noTanque=(x,y)=>{const a=yT(x),b=yB(x),h=b+(a-b)*.36,w=W(x);if(y<h)return w-26*((h-y)/(h-b))**2;const n=Math.acos(Math.min(1,(y-h)/(a-h))**(1/.82));return w*Math.sin(n)**.86},enc=(x,y,f=4)=>[x,y,noTanque(x,y)+f];
  const zA=campo([enc(768,908),enc(788,850),enc(806,770),enc(840,705,6),enc(862,926),enc(812,934),[930,585,150],[1032,742,186],[985,690,176],[960,640,164],[905,896,120],[960,850,150],[1010,790,176],[900,780,182],[930,700,180]],.02);
  const vinco=(u,v,p,q,h,l)=>{const dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy),t=((u-p[0])*dx+(v-p[1])*dy)/L/L,d=Math.abs(((u-p[0])*dy-(v-p[1])*dx)/L);return h*lim(1.15-t)*lim(t*2.2)*Math.max(0,1-d/l)};
  const bico=[1028,744];
  const fio=(q,l)=>{const L=[];for(let i=0;i<=26;i++){const t=.03+i/26*.92;L.push([mix(q[0],bico[0],t),mix(q[1],bico[1],t)])}return [L,l]},LV=[fio([790,846],6),fio([870,660],6)];
  S.aba=[dois(chapaZ([[768,908],[786,850],[806,770],[846,690],[922,583,1],[944,581,1],[962,635],[982,688],[1026,728],[1036,745,1],[1012,787],[962,848],[908,897,1],[862,926],[812,934]],(u,v)=>((a,b)=>(a+b+Math.hypot(a-b,16))/2)(zA(u,v),noTanque(Math.min(u,924),v)+3-Math.max(0,u-880)*.5)+vinco(u,v,bico,[790,846],8,40)+vinco(u,v,bico,[870,660],5,36),{h:7,aba:14,linhas:LV})),30];
  /* complemento preto atrás da aba, junto do quadro */
  /* por dentro, a peça preta fecha o vão entre a aba e o quadro */
  const fr=contorno([[905,899],[962,848],[1012,787],[1034,745],[1024,727],[982,688],[962,635],[943,582]],6,false);
  S.fecho_aba=[dois(grade((s,t)=>{const p=fr[Math.round(s*(fr.length-1))],z=Math.min(zA(...p),190)-8;return [p[0]-3-46*t,p[1],mix(z,62,t)]},fr.length-1,8)),40];
  S.complemento=[dois(chapaZ([[850,712],[900,600],[925,588],[952,630],[985,700],[1010,735],[960,800],[900,800]],()=>132)),30];
  /* faixa larga embaixo do tanque */
  const zF=campo([[826,700,142],[700,712,166],[610,690,168],[480,650,160],[360,604,142],[395,450,150],[492,440,166],[515,560,168],[430,560,166],[640,660,170]],.02);
  S.tampa=[dois(chapaZ([[356,606,1],[472,662],[560,701],[620,731],[680,742],[748,735],[832,704,1],[806,671],[752,668],[690,670],[632,655],[568,622],[532,572],[508,505],[496,428,1],[402,440,1],[386,482],[352,592,1]],zF,{h:8})),30];
  const zI=campo([[225,700,96],[400,690,120],[470,665,138],[355,600,132],[390,445,140],[300,490,112],[240,600,100]],.05);
  S.tampa_interna=[dois(chapaZ([[212,704,1],[300,700],[402,688],[470,668,1],[356,604,1],[388,482],[402,440,1],[348,452],[302,488],[238,606],[214,668]],zI)),30];
  /* rabeta */
  const zR=campo([[-332,892,44],[-260,850,86],[-215,884,78],[-120,770,118],[-100,820,118],[0,690,138],[0,790,138],[110,665,142],[195,700,128],[80,745,142]],.02);
  S.rabeta=[dois(chapaZ([[-332,897,1],[-250,890],[-205,880],[-130,848],[-10,806],[80,762],[202,708,1],[196,688],[168,671],[108,662],[48,660],[0,675],[-50,702],[-86,736],[-130,770],[-200,803],[-262,842],[-322,882,1]],zR,{h:8})),30];
  S.rabeta_topo=[grade((s,t)=>{const x=mix(-331,-120,s),z=(t*2-1)*mix(46,92,s);return [x,898-10*s-7*(t*2-1)**2,z]},16,16),30];
  S.lanterna=[inverte(grade((s,t)=>{const q=t*2-1,x=mix(-322,-246,s),y=mix(884,800,s);return [x+22*q*q-6*Math.sin(Math.PI*s),y,q*mix(54,90,Math.sin(Math.PI*s*.8))]},14,24)),40];
  S.fundo_rabeta=[grade((s,t)=>{const q=t*2-1,x=mix(-262,190,s);return [x,curva([[-262,802],[-180,772],[-90,736],[190,700]])(x)+(Math.abs(q)>.8?14:0),q*mix(72,104,s)]},24,12),30];
  /* para-barro: aba comprida, braço preto e o suporte da placa atrás */
  S.para_barro=[new Malha().junta(placa(contorno([[-236,742],[-205,775],[-150,770],[-62,742],[-62,732],[-150,730],[-188,716],[-200,690],[-352,479],[-364,481],[-326,560],[-296,612],[-272,690]],8),-52,52,{ch:7,passo:8})).junta(placa(contorno([[-306,726],[-232,732],[-232,764],[-306,760]],8),-46,46,{ch:4})).junta(cil([-226,752,-74],[-226,752,74],9,14)),34];
  S.placa=[grade((s,t)=>[mix(-312,-374,s),mix(716,566,s),mix(-98,98,t)],2,2),30];
  S.alca=[dois(tubo([[-196,858,112],[-186,872,134],[-150,872,142],[-90,856,146],[-52,838,146],[-34,812,142],[-24,802,128]],8,{lados:12,passo:9})),40];
  /* escapamento: cano preto, silencioso com capa de metal por cima */
  S.cano=[tubo([[792,528,18],[822,530,26],[856,512,42],[876,470,58],[878,412,70],[858,348,82],[822,292,92],[770,252,100],[690,234,106],[590,236,114],[480,254,132],[400,274,152]],s=>s>.93?mix(20,30,(s-.93)/.07):20,{lados:18,passo:18}),40];
  const eixo=s=>[mix(410,-196,s),mix(284,428,s**1.05),mix(156,184,s)],a0=curva([[0,28],[.12,40],[.4,56],[.8,64],[.96,64],[1,58]]);
  S.silencioso=[grade((s,t)=>{const c=eixo(s),r=a0(s),g=t*2*Math.PI;return [c[0]-Math.sin(g)*r*.24,c[1]+Math.sin(g)*r*.97,c[2]+Math.cos(g)*r*.8]},40,36,{tampa:true}),40];
  S.boca=[cil([-190,440,186],[-206,444,187],19,24),40];
  /* capa de metal: recortada, cobre o alto e o lado de fora, com o rasgo comprido no meio */
  const naCapa=(u,g,d)=>{const s=mix(.03,.86,u),c=eixo(s),r=a0(s)+d;return [c[0]-Math.sin(g)*r*.24,c[1]+Math.sin(g)*r*.97,c[2]+Math.cos(g)*r*.8]},
    capaB=contorno([[.02,-.62,1],[.1,-.5],[.3,-.28],[.52,-.02],[.72,.34],[.9,.78],[1,1.25,1],[.985,1.75,1],[.6,1.8],[.2,1.8],[.02,1.75,1]].map(([a,b,c])=>[a*100,b*40,c]),1.6),capaF=contorno([[43,16],[50,23],[60,33],[63,37],[58,37],[49,28],[43,20]],1.2);
  S.capa_escape=[chapa(capaB,[capaF],0,3.4).move(([a,b,h])=>naCapa(a/100,b/40,6+h)),40];
  /* para-lama da frente */
  const pl=[[976,316,1012,310,58],[980,400,1024,392,61],[1005,488,1056,456,65],[1050,560,1104,506,68],[1112,614,1150,503,69],[1182,643,1212,512,69],[1262,652,1262,566,66],[1340,645,1322,598,60],[1420,620,1402,598,46],[1479,592,1475,588,10]],pk=pl.map((_,i)=>i/(pl.length-1)),pc=[0,1,2,3,4].map(k=>curva(pl.map((p,i)=>[pk[i],p[k]])));
  /* curva() é monótona só por trechos: serve, porque cada coluna muda devagar */
  G.paralama=[grade((s,t)=>{const [x,y,X,Y,w]=pc.map(f=>f(s)),n=(t*2-1)*Math.PI/2,k=1-Math.cos(n)**.75;return [mix(x,X,k),mix(y,Y,k),w*Math.sign(n)*Math.abs(Math.sin(n))**.7]},60,28),50];
  /* conjunto do farol */
  const xe=curva([[772,1186],[800,1192],[870,1186],[925,1168],[958,1140]]),xf=curva([[772,1196],[800,1207],[860,1212],[915,1196],[958,1160]]),wl=curva([[772,52],[800,74],[850,98],[900,108],[958,100]]);
  const Xl=(z,y)=>xe(y)+(xf(y)-xe(y))*(1-Math.min(1,Math.abs(z)/(wl(y)+5))**2.4),RF=88,FL=farolBranco({X:Xl,fundo:y=>y<800?1126:Math.max(1034-(y-850)*.47,1000),
    meia:[[0,936],[40,941],[72,950],[96,955,1],[94,905],[88,860],[75,815],[60,793],[30,780],[0,775]],vinco:(z,y)=>-6*Math.max(0,Math.min(1,(Math.hypot(z,y-858)-RF)/3.5))*Math.max(0,Math.min(1,(y-874)/14)),linhas:[[Array.from({length:22},(_,i)=>{const g=.17+i/21*1.05;return [RF*Math.cos(g)+1.6*Math.cos(g),858+(RF+1.6)*Math.sin(g)]}),4]]});
  G.lente=[FL.lente,30];G.carcaca=[FL.moldura,34];
  const zL=campo([[1186,870,102],[1192,795,74],[1165,930,110],[1140,958,104],[1080,930,128],[1000,990,108],[1040,980,118],[1020,930,112],[1100,850,122],[1120,800,102],[1160,778,76]],.02);
  G.lado_farol=[dois(chapaZ([[1000,998,1],[1080,988],[1134,960,1],[1161,928],[1179,872],[1186,790,1],[1162,772,1],[1122,790],[1066,824,1],[1102,840,1],[1088,888],[1040,897,1],[1020,938],[998,972]],(x,y)=>zL(x,y)+Math.max(0,x-1150)*.06,{h:7,aba:9})),30];
  /* bolha: capa preta sobre o painel */
  /* a testa cobre o alto da lente e termina em ponta; a bolha sobe dela, mais estreita */
  const lat=(q,p)=>Math.sign(q)*Math.sin(Math.abs(q)*Math.PI/2)**p;
  G.testa=[grade((s,t)=>{const q=t*2-1,k=Math.abs(q)**1.5,r=curva([[0,0],[.12,.02],[.2,.1],[1,1]])(s),sobe=s<.12?-9*(1-s/.12):0;
    return [mix(mix(1186,1120,r),mix(1140,1016,r),k)+(s<.12?-3:0),mix(mix(936,988,r),mix(958,1000,r),k)+sobe,q*mix(103,114,r)]},30,40),36];
  const cx=curva([[0,1138],[.3,1112],[.7,1076],[1,1050]]),cy=curva([[0,966],[.06,984],[.35,1020],[.7,1047],[1,1062]]),ex=curva([[0,1086],[.3,1062],[.7,1032],[1,1012]]),ey=curva([[0,974],[.06,988],[.35,1004],[.7,1020],[1,1030]]),ew=curva([[0,84],[.5,86],[1,72]]);
  G.bolha=[grade((s,t)=>{const q=t*2-1,k=Math.abs(q)**2.2;return [mix(cx(s),ex(s),k),mix(cy(s),ey(s),k)-(Math.abs(q)>.92?(Math.abs(q)-.92)/.08*22:0),ew(s)*lat(q,.92)]},32,48),38];
  G.liga_espelho=[ligaEspelho(),40];
  /* peças iguais às da CG 160 nas fotos: guidão, espelhos, painel, quadro, pedaleiras, banco. Mudam só de lugar onde a foto manda. */
  const usa=(m,re,f)=>le(new URL(`../../carenagens/${m}.js`,import.meta.url)).pecas.filter(p=>re.test(p.id)).map(p=>{const pos=Float32Array.from(p.pos);if(f)for(let i=0;i<pos.length;i+=3){const r=f(pos[i],pos[i+1],pos[i+2]);pos[i]=r[0];pos[i+1]=r[1];pos[i+2]=r[2]}return {...p,pos}});
  const move=(dx,dy,dz=0)=>(x,y,z)=>[x+dx,y+dy,z+dz*Math.sign(z)];
  const T='cg160-titan-2016';
  const fixo=[...Object.entries(S).map(([id,[m,a]])=>({id,...acabamento(m,a)})),
    ...usa(T,/^r_(quadro$|miolo$|banco|fundo_banco|cavalete|paraf_batente|batente_cavalete|suporte_cavalete|paraf_cavalete|mola_cavalete|suporte_pedal|fundo_suporte|paraf_suporte|pedaleira|base_pedaleira|chapa_garupa|furo_garupa|pedaleira_garupa|base_garupa|capa_corrente|suporte_motor)/),
    ...usa(T,/^r_gancho/,move(18,20)),
    ...usa(T,/^r_pisca_.*tras/,move(104,44)),
    ...usa('bros150-2009',/^r_(motor_(?!sensor_o2|pinhao_saida|placa_pinhao)|cachimbo_vela|duto_ar)/,move(...MOTOR))];
  const vira=[...Object.entries(G).map(([id,[m,a=30]])=>({id,...acabamento(m,a)})),
    ...usa(T,/^r_(guidao|fixa_guidao|paraf_guidao|manopla|comando|botoes|suporte_manete-1|manete-1|haste-?1|espelho(?!_freio)|chave|miolo_chave|fenda_chave)/),
    ...usa(T,/^r_(painel|visor_painel|rebaixo_botao|botao_painel|placa_painel)(?!_farol)/,(x,y,z)=>[x,y,z*.86]),
    ...usa(T,/^(r_pisca_(fundo_|lente_|lamp_)?diant|r_copo_pisca)/,move(18,-12))];
  return {fixo,vira};
}
export const MOTOR=[-58,-37];
