// Moto branca da Titan 150 de 2011 a 2013, desenhada por uma foto da moto real com a câmera calculada (rodas, bengala e amortecedor no lugar). Só a forma.
// Quadro, motor, guidão, pedaleiras e para-lama são os mesmos da de 2014 nas fotos.
import {Malha,chapa,placa,contorno,painel,grade,tubo,curva,campo,torno,acabamento,cil,mix,lim} from '../../carenagens/gerador/geo.mjs';
import {farolBranco,ligaEspelho} from './farol-branco.mjs';
import {corpo150_2014} from './corpo-titan150-2014.mjs';
const inverte=m=>{m.t=m.t.map(([a,b,c])=>[a,c,b]);return m},dois=m=>new Malha().junta(m).junta(m,true);
const chapaZ=(borda,z,o={})=>painel({borda,P:(u,v)=>[u,v,z(u,v)],h:9,dobra:2,mm:2.2,aba:10,...o});
export function corpo150_2011(){
  const S={},G={};
  /* tanque: bojo alto com o ombro que desce até o bico da frente */
  const yT=curva([[392,700],[430,768],[470,828],[500,868],[540,903],[600,940],[650,957],[700,963],[780,957],[830,942],[870,920],[905,893]]),
    H=curva([[392,698],[450,735],[520,790],[590,846],[650,872],[720,853],[800,822],[880,800],[985,781]]),
    yB=curva([[392,691],[454,704],[537,720],[590,726],[669,714],[721,697],[793,686],[866,702],[932,727],[978,750]]),
    W=curva([[392,86],[450,106],[520,128],[600,150],[700,168],[780,174],[850,170],[920,155],[960,136],[985,112]]);
  S.tanque=[grade((s,t)=>{const q=t*2-1,k=Math.abs(q),g=Math.sign(q),xc=mix(392,905,s),xr=mix(392,985,s),xb=mix(392,978,s),a=yT(xc),h=H(xr),b=yB(xb),w=W(xr);
    if(k<.66){const n=k/.66*Math.PI/2;return [mix(xc,xr,(1-Math.cos(n))**.8),h+(a-h)*Math.cos(n)**.86,g*w*Math.sin(n)**.84]}
    const n=(k-.66)/.34;return [mix(xr,xb,n),mix(h,b,n),g*(w-18*n**1.6)]},72,72,{tampa:true}),50];
  /* aba de solda, embaixo */
  S.aba_tanque=[dois(tubo(Array.from({length:26},(_,i)=>{const x=mix(396,978,i/25);return [x,yB(x)+1,W(mix(392,985,i/25))-15]}),5,{lados:8,passo:14})),40];
  S.bocal=[torno([776,956,0],[.03,1,0],[[50,-6],[50,10],[47,14],[44,14],[43,18],[0,20]],40),30];
  /* banco */
  const bT=curva([[-318,824],[-296,846],[-260,855],[-150,854],[-27,841],[62,829],[150,808],[238,781],[347,784],[400,800],[436,808],[466,818]]),bV=curva([[-318,816],[-221,824],[-83,820],[30,806],[117,782],[214,768],[333,774],[436,792],[466,800]]),bZ=curva([[-318,56],[-221,76],[-83,92],[30,102],[117,116],[214,128],[333,124],[436,100],[466,94]]),bB=curva([[-318,806],[-216,808],[-117,785],[-28,762],[59,728],[126,700],[199,674],[266,671],[335,684],[387,702],[466,770]]);
  S.banco=[grade((s,t)=>{const x=mix(-318,466,s),q=t*2-1,k=Math.abs(q),g=Math.sign(q),z=bZ(x);if(k<.7){const n=k/.7;return [x,mix(bT(x),bV(x),n**2.6),g*z*Math.sin(n*Math.PI/2)**.9]}const n=(k-.7)/.3;return [x,mix(bV(x),Math.min(bB(x),bV(x)-6),n),g*(z+4*Math.sin(n*Math.PI))]},70,48,{tampa:true}),50];
  /* tampa lateral em bumerangue, a grelha preta com três rasgos em cima e a tampa interna */
  const zF=campo([[205,648,118],[299,633,132],[358,637,140],[483,692,145],[574,728,143],[672,714,142],[609,676,150],[521,628,155],[485,560,154],[485,481,148],[425,493,142],[211,594,120],[400,590,146]],.02);
  S.tampa=[dois(chapaZ([[205,648,1],[250,638],[299,630],[358,636],[423,660],[483,690],[502,715,1],[574,728],[621,727],[674,713,1],[609,676],[540,644],[508,624],[491,598],[485,508],[487,478,1],[471,472,1],[425,493],[300,552],[211,594],[199,626,1]],zF,{h:8,dobra:3})),30];
  const zG=campo([[200,646,110],[391,695,108],[489,711,128],[354,638,132],[480,691,138]],.05);
  const rasgo=x=>contorno([[x,664],[x+34,684],[x+62,692],[x+50,682],[x+22,668]],3);
  S.grelha=[dois(chapa(contorno([[205,652],[299,634],[358,640],[423,664],[483,694],[498,716],[454,706],[391,692],[300,672],[230,664]],6),[rasgo(300),rasgo(345),rasgo(390)],0,4).move(([x,y,h])=>[x,y,zG(x,y)+h])),30];
  /* fundo da grelha: fecha os rasgos por dentro */
  S.fundo_grelha=[dois(chapa(contorno([[285,652],[430,674],[462,692],[450,700],[390,689],[290,672]],6),[],0,2).move(([x,y,h])=>[x,y,zG(x,y)-7+h])),30];
  {const yg=curva([[200,655],[300,670],[391,690],[454,704],[505,716],[590,728]]);S.sob_banco=[dois(grade((s,t)=>{const x=mix(200,590,s);return [x,yg(x)-3+48*t,mix(Math.min(zG(x,yg(x)),126)-3,34,t)]},24,8)),40]}
  const zI=campo([[205,587,108],[423,487,132],[492,465,138],[543,475,132],[541,602,124],[483,576,138],[371,412,126],[309,418,118],[155,610,102],[480,680,120],[620,700,120]],.05);
  S.tampa_interna=[dois(chapaZ([[196,640,1],[300,640],[420,660],[500,700],[610,690,1],[560,640],[548,602],[543,475,1],[492,462],[440,440],[371,412,1],[309,418],[200,520],[160,606]],zI)),30];
  /* rabeta fina que sobe para trás, peça preta do meio, lanterna */
  const zR=campo([[-356,833,48],[-292,821,60],[-220,787,85],[-141,767,100],[-61,786,105],[6,765,112],[91,712,122],[183,679,127],[173,661,130],[46,666,132],[-107,694,126],[-219,765,102],[-309,804,72]],.02);
  S.rabeta=[dois(chapaZ([[-356,837,1],[-292,822],[-220,802],[-141,797],[-61,790],[6,765],[91,712],[186,680,1],[172,661,1],[118,653],[46,666],[-31,681],[-107,694],[-124,711],[-219,765],[-309,804],[-352,828,1]],zR,{h:7,dobra:3})),30];
  S.rabeta_topo=[grade((s,t)=>{const x=mix(-398,-150,s),q=t*2-1,e=mix(44,94,s);return [x+26*q*q*(1-s),mix(849,812,s)-9*q*q,q*e]},18,18),30];
  S.lanterna=[inverte(grade((s,t)=>{const q=t*2-1,x=mix(-396,-322,s),y=mix(842,770,s);return [x+30*q*q-8*Math.sin(Math.PI*s),y,q*mix(46,70,Math.sin(Math.PI*s*.8))]},14,24)),40];
  S.fundo_rabeta=[grade((s,t)=>{const q=t*2-1,x=mix(-330,180,s);return [x,curva([[-330,775],[-219,742],[-107,680],[180,664]])(x)+(Math.abs(q)>.8?14:0),q*mix(64,112,s)]},24,12),30];
  S.para_barro=[placa(contorno([[-268,752],[-150,744],[-118,690],[-170,640],[-262,505],[-322,482],[-338,494],[-300,620]],8),-58,58,{ch:9,passo:8}),34];
  S.alca=[dois(tubo([[-262,792,92],[-258,814,108],[-236,824,126],[-180,822,136],[-120,808,138],[-98,790,132],[-92,772,116]],8,{lados:12,passo:9})),40];
  /* escapamento */
  S.cano=[tubo([[792,528,18],[815,526,30],[838,500,48],[846,440,64],[838,370,78],[800,305,88],[740,262,96],[660,238,106],[560,228,116],[450,234,134]],s=>s>.93?mix(20,25,(s-.93)/.07):20,{lados:18,passo:18}),40];
  const eixo=s=>[mix(460,-335,s),mix(232,386,s**1.04),mix(134,190,s)],a0=curva([[0,24],[.12,36],[.4,48],[.75,53],[.97,52],[1,47]]),naCapa=(u,g,d)=>{const s=mix(.03,.84,u),c=eixo(s),r=a0(s)+d;return [c[0]-Math.sin(g)*r*.2,c[1]+Math.sin(g)*r*.98,c[2]+Math.cos(g)*r]};
  S.silencioso=[grade((s,t)=>{const c=eixo(s),r=a0(s),g=t*2*Math.PI;return [c[0]-Math.sin(g)*r*.2,c[1]+Math.sin(g)*r*.98,c[2]+Math.cos(g)*r]},40,36,{tampa:true}),40];
  S.boca=[cil([-330,386,190],[-347,389,191],16,24),40];
  const capaB=contorno([[.02,-.9,1],[.2,-1.05],[.6,-1.05],[.86,-.9],[.93,-.3],[.97,.5],[1,1.3,1],[.985,1.75,1],[.6,1.8],[.2,1.8],[.02,1.75,1]].map(([a,b,c])=>[a*100,b*40,c]),1.6),capaF=contorno([[17,14],[24,24],[34,34],[38,37],[32,37],[22,27],[14,17]],1.2);
  S.capa_escape=[chapa(capaB,[capaF],0,3.4).move(([a,b,h])=>naCapa(a/100,b/40,5+h)),40];
  /* farol: lente em escudo, laterais na cor, bolha preta e a base preta */
  /* contornos medidos nas fotos da peça solta de 2011 a 2013, de frente, de lado e por trás */
  const xe=curva([[774,1212],[798,1214],[847,1204],[890,1184],[930,1152],[961,1120],[990,1092],[1010,1074]]),xf=curva([[774,1222],[801,1228],[870,1224],[935,1202],[990,1160],[1010,1142]]),wl=curva([[774,40],[795,56],[850,74],[900,84],[950,96],[990,97],[1010,97]]);
  const RF=66,cF=862,Xl=(z,y)=>xe(y)+(xf(y)-xe(y))*(1-Math.min(1,Math.abs(z)/wl(y))**2.4),
    FL=farolBranco({X:Xl,fundo:y=>y<800?1128:Math.max(1058-(y-850)*.47,1024),meia:[[0,921],[30,941],[62,972],[86,1000,1],[91,975],[88,945],[77,898],[67,850],[57,815],[49,792,1],[26,783],[0,778]],
      /* piscas embutidos nos cantos de cima, separados do refletor redondo por um degrau */
      vinco:(z,y)=>{const d=Math.hypot(z,y-cF)-RF;return (-5*lim(d/3)-5*Math.exp(-(((d-3.5)/2.4)**2)))*lim((y-848)/14)},linhas:[[Array.from({length:22},(_,i)=>{const g=-.24+i/21*1.4;return [(RF+3.2)*Math.cos(g),cF+(RF+3.2)*Math.sin(g)]}),6]]});
  G.lente=[FL.lente,30];G.carcaca=[FL.moldura,34];G.liga_espelho=[ligaEspelho(),40];
  /* lateral: sai alta e aberta junto da bengala e afina, curva, até o bico de baixo do farol */
  const zL=campo([[950,1024,127],[1000,1011,121],[1064,1004,106],[1087,988,105],[1120,956,103],[1154,926,97],[1187,884,88],[1204,842,79],[1210,795,61],[1157,808,72],[1090,824,84],[1050,872,109],[1028,901,117],[990,959,125],[1106,892,119],[1060,955,125],[1110,850,100],[1160,862,96]],.02),
    vL=(x,y)=>{const p=[985,985],q=[1150,850],d=Math.abs((x-p[0])*(q[1]-p[1])-(y-p[1])*(q[0]-p[0]))/213,t=((x-p[0])*(q[0]-p[0])+(y-p[1])*(q[1]-p[1]))/213**2;return 4*Math.exp(-((d/17)**2))*Math.sin(Math.PI*lim(t))**.7};
  G.lado_farol=[dois(chapaZ([[947,1026,1],[968,1016],[1004,1009],[1064,1004,1],[1087,988],[1120,956],[1154,926],[1186,884],[1203,842],[1211,793,1],[1157,806],[1096,820],[1068,840],[1050,872],[1028,901],[990,959]],(x,y)=>zL(x,y)+vL(x,y),{h:6,aba:9,dobra:3})),40];
  /* fecha por cima o vão entre a lateral e a bolha */
  {const yt=curva([[950,1022],[1000,1007],[1064,1001],[1084,988]]);G.topo_farol=[dois(grade((s,t)=>{const x=mix(956,1082,s);return [x,yt(x)-1-3*t,mix(zL(x,yt(x))-2,72,t)]},16,6)),30]}
  const zQ=campo([[1056,840,92],[1110,765,72],[1157,808,70],[1206,794,56],[1206,772,46]],.03);
  G.base_farol=[new Malha().junta(dois(chapaZ([[1052,846,1],[1078,826],[1157,812],[1206,798,1],[1210,774,1],[1170,764],[1108,760],[1070,790]],zQ,{h:7}))).junta(grade((s,t)=>{const q=t*2-1;return [mix(1092,1206,s)-16*q*q*s,mix(768,773,s)-4*(1-q*q),q*mix(74,46,s)]},14,16)),30];
  /* bolha: escudo que termina em ponta sobre a lente */
  const bC=[[1221,908],[1192,988],[1140,1044],[1094,1088],[1062,1106]],bE=[[1217,914,10],[1166,957,72],[1120,992,101],[1070,1030,106],[1034,1066,98]],cb=(L,k)=>curva(L.map((b,i)=>[i/4,b[k]])),be=[0,1].map(k=>cb(bC,k)),bl=[0,1,2].map(k=>cb(bE,k));
  const vb=curva([[0,30],[.25,44],[1,80]]);
  G.bolha=[grade((s,t)=>{const q=t*2-1,k=Math.abs(q)**2.6,z=bl[2](s)*Math.sign(q)*Math.sin(Math.abs(q)*Math.PI/2)**.9,sobe=6*lim((s-.16)/.2)*lim((vb(s)-Math.abs(z))/7+.5);return [mix(be[0](s),bl[0](s),k)+sobe*.8,mix(be[1](s),bl[1](s),k)+sobe*.3,z]},60,110),38];
  const B=corpo150_2014(),SAI=/^(tanque|bocal|aba|fecho_aba|complemento|tampa|tampa_interna|rabeta|rabeta_topo|lanterna|fundo_rabeta|para_barro|placa|alca|cano|silencioso|boca|capa_escape|lente|topo_farol|carcaca|lado_farol|testa|liga_espelho|bolha)$|^r_(banco|fundo_banco|gancho)|pisca.*diant|copo_pisca/;
  const pronta=o=>Object.entries(o).map(([id,[m,a]])=>({id,...acabamento(m,a)}));
  return {fixo:[...pronta(S),...B.fixo.filter(p=>!SAI.test(p.id))],vira:[...pronta(G),...B.vira.filter(p=>!SAI.test(p.id))]};
}
