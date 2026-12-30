// O resto da Bros 150 de 2009 a 2014, que não é carenagem: quadro, tampa do motor, freio traseiro com pedal e as peças que são iguais às da 160 (frente, estribos, descanso).
// Medidas em px da foto lateral da 2009 (G09, z em mm).
import {painel2009,painel2003,bandeja,fundoFarol,chaoFarol,chave150} from './painel150.mjs';
import {tubo,cil,torno,placa,caixa,grade,contorno,chapa,circulo,parafuso,allen,Malha,acabamento,mix,suave,curva,soma,sub,uni} from './geo.mjs';
import {G09} from './traseira150.mjs';
import {rolante,G} from './resto.mjs';
import {frente160,TROCA} from './frente160.mjs';
import {laterais160,TROCA_LAT} from './laterais160.mjs';
import {escape150,TROCA_ESC} from './escape150.mjs';
const TAU=2*Math.PI,LD=[1,-1],Zd=[0,0,1],J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m};
const anel=(o,d,ri,re,a,b,ch=.6,n=40)=>torno(o,d,[[ri,a+ch],[ri+ch,a],[re-ch,a],[re,a+ch],[re,b-ch],[re-ch,b],[ri+ch,b],[ri,b-ch],[ri,a+ch]],n);
const em=(l,z)=>l.map(p=>G09(p[0],p[1],p[2]??z)),xy=(l,z)=>l.map(p=>{const q=G09(p[0],p[1],z);return p[2]?[q[0],q[1],1]:[q[0],q[1]]});

/* Centro do virabrequim, achado pelo mecânico pela tampa direita e pela emenda do cabeçote na foto (as Bros 160 ficam em 735,408) */
const CENTRO=[718,430],PARAF_MOTOR=[[871.6,486.6],[857.6,450.2],[809,463]];
/* ================= Quadro ================= */
export function quadro150(add,mat='preto_brilho'){
  const cb=[1013.4,873,0],ct=[952.6,998,0],dc=uni(sub(ct,cb)),cab=h=>soma(cb,dc,h),T=(l,r,lados=20)=>tubo(l,r,{lados}),lp=(s,l)=>l.map(([u,v,z])=>{const p=G09(u,v,z);return [p[0],p[1],p[2]*s]});
  const q=[torno(cab(-2),dc,[[21,0],[28,0],[28.5,3],[28.5,12],[26,15],[26,124],[28.5,127],[28.5,137],[28,140],[21,140]],40),T([[978,945,0],[930,905,0],[860,858,0],[760,806,0],[690,768,0],[640,744,0],[596,716,0]],22,24),T([[972,888,0],...em([[489,255],[484.6,282],[481.6,297],[477.7,309],[472,323],[468.6,336],[466.4,344]],0)],17.5,24)];
  /* a ponta do tubo da frente fecha redonda sobre a bifurcação, com um cordão de solda em cada tubo que sai dela */
  {const a=G09(468.6,336,0),b=G09(466.4,344,0);q.push(torno(b,uni(sub(b,a)),[[17,-3],[17.5,-1],[17.3,2],[15.8,6.5],[12.4,10.6],[7,13.2],[0,14]],32))}
  for(const s of LD){
    q.push(T(lp(s,[[466.5,343,5],[463,352,20],[457,362,40],[449,372,60],[439,382,77],[427,390,87],[409,396.5,92],[385,400.5,94],[362,399.5,95],[345,393,96],[335,380,96],[331,364,96],[331,349,96],[335,332,95.5],[341,315,94],[348,298,91],[356,281,85],[366,263,72],[374,250,52]]),13.5),
      T(lp(s,[[332.5,336,94],[318,328.5,93],[299,309.5,92],[280,291,90],[262,276,88],[238,258,84]]),10),
      T([[655,748,44*s],[600,724,52*s],[530,706,58*s],[430,697,66*s],[330,712,78*s],[200,758,82*s],[80,810,78*s],[-34,862,74*s],[-74,880,68*s]],11.5));
    {const [a,b]=lp(s,[[463,352,20],[457,362,40]]);q.push(torno(soma(a,uni(sub(b,a)),3),uni(sub(b,a)),[[12.5,-4],[14.8,-2.6],[15.6,0],[14.8,2.6],[12.5,4]],28))}
    /* chapa dos estribos, com a janela no meio, e o mancal do eixo da balança */
    const w=(a,b)=>s>0?[a,b]:[-b,-a];
    q.push(chapa(contorno(xy([[277,310],[284.5,307.5],[296,316],[310,325],[326,330],[333,338],[327,346.5],[313,340],[299,336.5],[289,330],[277,319.5]],92),4),[contorno(xy([[292,320],[301,322.5],[316,331.5],[317,335.5],[303,331],[293,325]],92),4)],...w(90,95)),
      placa(contorno(xy([[330,346],[340,347.5],[350,353],[352.5,361],[346,370],[332,372]],98),4),...w(92,100),{ch:1.5}),
      /* chapa que prende a frente do motor: dois parafusos nas orelhas do tubo e um na orelha da carcaça */
      placa(contorno([[796,472],[801,449],[814,446],[838,440],[852,437],[864,440],[874,462],[882,482],[882,494],[872,498],[856,494],[828,482],[806,478]],5),...w(49,54),{ch:1}),
      ...PARAF_MOTOR.slice(0,2).map(p=>cil([...p,8*s],[...p,49*s],9,20)));
    q.push(cil([531,398,86*s],[531,398,103*s],17,30));
  }
  q.push(cil(G09(337,392,-92),G09(337,392,92),13,22),cil(G09(333,341,-92),G09(333,341,92),11,20),cil([128,790,-76],[128,790,76],8,16));
  add('quadro',mat,J(...q),40);
  add('paraf_quadro','zinco',J(...LD.flatMap(s=>PARAF_MOTOR.map(p=>parafuso([...p,54*s],[0,0,s],6.5,6))),...LD.map(s=>J(torno([531,398,103*s],[0,0,s],[[15.5,-1],[15.5,1.6],[12,2.6]],28),torno([531,398,103*s],[0,0,s],[[12,1],[12,10],[10.6,11.6],[7,11.6],[7,14],[0,14]],6)))));
}

/* ================= Tampa direita do motor: oval lisa, com o círculo grande no meio e o pequeno na frente ================= */
/* Calota: contorno em mm que sobe reto e fecha em cima com a borda redonda */
function calota(b,z0,z1,r,n=9){const c=b.reduce((a,p)=>[a[0]+p[0]/b.length,a[1]+p[1]/b.length],[0,0]),N=b.length,an=[[0,z0]];for(let i=0;i<=n;i++){const a=i/n*Math.PI/2;an.push([r*(1-Math.cos(a)),z1-r+r*Math.sin(a)])}for(const k of [.6,.3,0])an.push([k,z1,1]);
  return grade((s,t)=>{const [d,z,f]=an[Math.round(s*(an.length-1))],p=b[Math.round(t*N)%N],L=Math.hypot(p[0]-c[0],p[1]-c[1]),k=f?d*(1-r/L):1-d/L;return [c[0]+(p[0]-c[0])*k,c[1]+(p[1]-c[1])*k,z]},an.length-1,N)}
const EIXO=[639.5,515,121],DESCE=uni([.27,-.94,-.3]);
export function tampaMotor150(add){
  const z=100,fl=contorno(xy([[351,338],[356,330],[366,326],[378,320],[398,318],[418,317],[434,325],[443,335],[447,349],[445,363],[437,371],[431,384],[410,387],[388,386],[369,382],[357,377],[349,366],[354,352]],70),5);
  const oval=contorno(xy([[363.4,347.5],[366,335.5],[374,327.3],[385,323.6],[398,322.6],[412,325],[426,331.2],[437,339],[442,347.5],[439.5,356.5],[430,363],[415,368],[399,370.6],[383,369.3],[370.5,361.5]],z),3);
  const D=G09(396.4,347.2,z),d=G09(427.6,347.4,z),pl=G09(357.8,367.5,84),m=J(placa(fl,55,80,{ch:4}),calota(oval,76,114,15));
  /* discos grande (0,45 da largura da tampa) e pequeno, lisos, quase encostados: manual da KREL, p. 10-6 */
  m.junta(torno([D[0],D[1],0],Zd,[[60.5,110],[60.5,118],[60,120.6],[58.6,122.6],[56.4,123.6],[52,124],[30,124.4],[0,124.6]],110));
  m.junta(torno([d[0]+3.5,d[1],0],Zd,[[22.6,108],[22.6,115.6],[22,117],[20.6,117.8],[18.6,118.1],[0,118.4]],64));
  /* ressalto do eixo do braço da embreagem na beira de cima do disco, com o retentor de pó: o eixo segue por dentro da tampa */
  m.junta(torno(EIXO,DESCE,[[0,1],[8.4,1],[9.6,2.2],[10,5],[10.2,14],[10.4,22],[9,25],[0,25]],36));
  m.junta(torno([pl[0],pl[1],0],Zd,[[17,76],[17,90],[15.4,92],[12.6,92],[12,90.4],[11,90.4],[10.4,92.6],[8.6,93.4],[0,93.6]],48));
  /* bocal da vareta de óleo, atrás do disco grande, virado para trás */
  m.junta(torno([576,431.2,91],[.89,-.456,0],[[8,0],[12.4,0],[13.4,1],[13.4,5],[12.2,6.4],[12.6,16],[14,26],[14,34]],36));
  /* parte de baixo, com as três nervuras deitadas, direto na tampa */
  for(const [a,b,v] of [[377,427,374.6],[378,426,378],[381,424,381.4]]){const A=G09(a,v,90),B=G09(b,v,90);m.junta(cil([A[0],A[1],79.6],[B[0],B[1],79.6],2.6,12))}
  const bol=[...[[352.5,343],[365,327],[419,319.5],[441,333.5],[445.4,352],[434.5,376],[413,385],[389,384.5],[362,378.8]].map(([u,v])=>G09(u,v,72)),[627,512],[686,518],[799,390]];for(const p of bol)m.junta(torno([p[0],p[1],0],Zd,[[9.5,58],[9.5,82],[8.4,83.4],[0,83.4]],24));
  add('motor_tampa_dir','fundido_liso',m,38);
  add('paraf_tampa_dir','zinco',J(torno(EIXO,DESCE,[[7.6,-1.4],[7.6,.4],[7,1.2]],28),...bol.map(p=>parafuso([p[0],p[1],83],Zd,4.6,5))));
}

/* ================= Freio de trás a tambor: braço, vareta e pedal prateado ================= */
export function freio150(add){
  const ce=[-41,345,70],pt=[-53,405,80],lv=G09(304,352.5,104);
  add('tambor_tras','fundido_liso',J(torno([0,310,0],Zd,[[17,72],[30,72],[33,69],[36,64],[62,61.5],[68,59.5],[72,56],[73.5,51],[76,49.5],[80,48],[81,44],[81,33],[78,30],[74,30],[74,-26],[68,-32],[40,-34]],84),torno([0,310,0],Zd,[[52,61],[52,64.4],[50,65.4],[46,65.4],[44,64],[44,60]],72),torno([ce[0],ce[1],0],Zd,[[13,50],[13,70],[11.5,72],[0,72]],28)),34);
  add('braco_freio','zinco',J(placa(contorno([[ce[0]-11,ce[1]-6],[ce[0]+2,ce[1]-12],[ce[0]+11,ce[1]-3],[ce[0]+4,ce[1]+22],[pt[0]+7,pt[1]-4],[pt[0]+6,pt[1]+8],[pt[0]-6,pt[1]+8],[pt[0]-8,pt[1]-3],[ce[0]-12,ce[1]+20]],4),72,77,{ch:1}),parafuso([ce[0],ce[1],77],Zd,6,5),
    tubo([[pt[0]-22,pt[1]-2,pt[2]+2],[pt[0],pt[1],pt[2]+2],[120,411,90],[lv[0]-10,lv[1],lv[2]],lv],2.9,{lados:12}),torno([pt[0]-6,pt[1],pt[2]+2],[-1,0,0],[[8,-14],[8,8],[6.4,10],[0,10]],8)),40);
  {const l=[];for(let i=0;i<=11*12;i++){const k=i/132,g=k*11*TAU;l.push([mix(pt[0]+14,pt[0]+74,k),mix(pt[1]+.4,pt[1]+2.4,k)+6.4*Math.sin(g),pt[2]+3+6.4*Math.cos(g)])}add('mola_vareta','mola_aco',tubo(l,1.3,{lados:7,passo:400}),60)}
  /* pedal: braço de cima até a vareta, giro e o braço comprido que passa por fora da tampa do motor */
  const Z=curva([[455,112],[520,113],[560,121],[600,129],[720,131]]),pd=xy([[301.6,350.2],[304.5,346.5],[310,347.4],[312.5,354],[314.4,366],[318.6,372.6],[324,371.4],[331,368],[338,368.6],[345,373.2],[353,379.2],[362,381.8],[376,383.6],[392,385.4],[404,388.6],[415.5,389.4,1],[415.5,393.4,1],[403,393],[391,389.8],[375,388.4],[360,387.2],[350,384.2],[342,378.6],[335.5,373.8],[331.5,373.4],[326,377.4],[321.6,382.8],[315.6,384],[311,380],[309.8,373],[307.6,360],[302.4,355]],116),m=placa(contorno(pd,3),-3.6,3.6,{ch:1.3,passo:4}).move(p=>[p[0],p[1],p[2]+Z(p[0])]),pv=G09(317,378,112);
  m.junta(anel(pv,Zd,6,14.5,-14,10,1.4,36));const a=G09(407,391,131),b=G09(415.5,391,131);
  m.junta(placa([[a[0],a[1]-4,1],[b[0],a[1]-4,1],[b[0],a[1]+4,1],[a[0],a[1]+4,1]],126,156,{ch:1}));for(let i=0;i<3;i++)for(let k=0;k<5;k++)m.junta(torno([mix(a[0]+4,b[0]-4,i/2),a[1]+3.4,131+k*5.4],[0,1,0],[[3.2,0],[.6,3.8],[0,3.8]],4));
  add('pedal_freio','prata',m,34);
  add('trava_pedal','zinco',J(parafuso([pv[0],pv[1],122],Zd,7.5,5),cil([pv[0],pv[1],92],[pv[0],pv[1],123],6,24),parafuso([lv[0],lv[1],116],Zd,4.4,4)));
}

/* Tudo junto. muda: opções do rolante; corQuadro e protetor: materiais */
export function resto150({X,Y,p3,solta,corQuadro,protetor,escape,painel,beira,piscaLosango=false,...muda}){
  const novas=[],add=(id,mat,m,a)=>novas.push(['r_'+id,mat,m,a]);
  quadro150(add,corQuadro);tampaMotor150(add);freio150(add);painel.quadrado?painel2003(add,painel):painel2009(add,painel);add('bandeja_painel','preto_fosco',J(bandeja(beira,painel),painel.quadrado?fundoFarol(1046,.7):fundoFarol(),painel.quadrado?[]:chaoFarol()),60);chave150(add,[996,1052,34]);
  const lat=laterais160().filter(([id])=>!/^r_(pedal_freio|vedador_pedal|trava_pedal|mola_freio|mola_interruptor|interruptor_freio)$/.test(id)).map(([id,mat,m,a])=>[id,mat,/cavalete/.test(id)?m.move(p=>[p[0]-28,p[1],p[2]]):m,a]);
  /* os cabos da 150 passam baixo, entre o guidão e o painel */
  const fr=frente160(529).filter(([id])=>!/^r_(cabo_embreagem|cabo_acelerador_[ab]|flexivel_diant|painel.*|\w+_painel|tampa_mestre|chave.*)$/.test(id));
  for(const f of fr)if(/tubo_bengala/.test(f[0])){f[1]='polido';f[2]=emAneis(f[2],15.5)}
  fr.push(...cabos150(!!painel.quadrado),CACHIMBO(),CABO_EMB());
  /* o regulador da manete vai 10 mm para a frente: no lugar da 160 ele entrava no guidão */
  fr.find(([id])=>id==='r_regulagem_cabo_e')[2].move(p=>[p[0]+10,p[1],p[2]]);
  const SAI=/^r_(quadro|suporte_motor|paraf_quadro|tambor_tras|braco_freio|motor_tampa_dir|haste_freio|suporte_freio)$/;
  let comum=rolante({X,Y,p3,poe:solta,serie:'150',centroMotor:CENTRO,bocaDuto:escape==='2003'?[592.3,621.3,-3]:[606.3,633.3,-1],carburador:escape==='2003',lentePisca:'lente_ambar',apoioGarupa:false,eixoBalanca:false,...muda}).filter(p=>![TROCA.test(p.id)||/^r_(painel|visor_painel|chave)$/.test(p.id),TROCA_LAT.test(p.id),TROCA_ESC.test(p.id),SAI.test(p.id)||p.id==='r_cachimbo_vela'].some(Boolean));
  /* da 2013 em diante o pisca é o losango de lente clara, o mesmo da 160 */
  if(piscaLosango)comum=[...comum.filter(p=>!/^r_pisca/.test(p.id)),...rolante({X,Y,p3,poe:solta,serie:'160',piscas:muda.piscas}).filter(p=>/^r_pisca/.test(p.id))];
  for(const p of comum){if(p.id==='r_motor_tampa_pinhao')p.mat='fundido_liso';
    /* o braço da embreagem e o suporte do cabo ficam em cima da oval */
    if(/^r_motor_(suporte_cabo|braco_embreagem)$/.test(p.id))for(let i=1;i<p.pos.length;i+=3){p.pos[i]+=2;p.pos[i-1]+=17}
    if(/^r_motor_(medidor_oleo|oring_medidor)$/.test(p.id))for(let i=2;i<p.pos.length;i+=3){p.pos[i]+=14;p.pos[i-1]-=22;p.pos[i-2]+=17} /* a tampa da moto é mais alta ali */
    /* o eixo do braço entra no ressalto da tampa: dali para baixo ele não aparece */
    if(p.id==='r_motor_braco_embreagem'){const fora=k=>p.pos[k*3+1]<509&&p.pos[k*3]<676,l=[];for(let t=0;t<p.idx.length;t+=3)if(![0,1,2].every(j=>fora(p.idx[t+j])))l.push(p.idx[t],p.idx[t+1],p.idx[t+2]);
      for(const k of l)if(fora(k)){const c=(p.pos[k*3+1]-505)/-.96;if(c>0){p.pos[k*3+1]=505;p.pos[k*3]-=c*.27}}p.idx=l}}
  return [...comum,...[...novas,...fr,...lat,...escape150({protetor,modelo:escape})].map(a=>solta(...a))];
}
/* Tubo da bengala em anéis curtos: só com as pontas, que ficam escondidas, a sombra delas escurecia o tubo inteiro */
function emAneis(m,r){const l=acabamento(m).pos,c=[[0,0,0,0],[0,0,0,0]];let y0=1e9,y1=-1e9;for(let i=1;i<l.length;i+=3){y0=Math.min(y0,l[i]);y1=Math.max(y1,l[i])}
  for(let i=0;i<l.length;i+=3){const k=c[l[i+1]>(y0+y1)/2?0:1];for(let e=0;e<3;e++)k[e]+=l[i+e];k[3]++}const [a,b]=c.map(k=>[0,1,2].map(e=>k[e]/k[3]));
  return tubo([a,a.map((v,e)=>(v+b[e])/2),b],r,{lados:36,passo:10})}
/* Cachimbo encaixado na ponta da vela, e o cabo que sobe para a bobina por fora da tampa do cabeçote */
const CACHIMBO=()=>['r_cachimbo_vela','borracha',J(tubo([[763.2,598.4,42.8],[767.1,612.8,63.3],[770,628,77],[773,648,82],[775,668,81]],q=>q<.3?10:9.6-q*1.4,{lados:20}),tubo([[775,664,81],[777,690,76],[776,722,60],[768,752,34],[760,772,10]],3.6,{lados:10})),60];
/* Freio e acelerador: saem do guidão, passam entre o painel e a carenagem e descem rente à bengala e à coluna */
/* porBaixo: em 2003 o painel encosta no guidão e a mangueira cruza por baixo dele, por dentro da carenagem */
function cabos150(porBaixo=false){
  const bt=[842,1120,268],pn=[804,1112,388],d=uni(sub(pn,bt)),b=k=>soma(bt,d,k),mz=b(-58),lc=p=>soma(soma(soma(b(-22),d,p[2]),[1,0,0],p[0]),[0,1,0],p[1]);
  const ap=2.98,er=[Math.cos(ap),Math.sin(ap)],es=[-er[1],er[0]],C=[1356,321],Q=(r,q,z)=>[C[0]+er[0]*r+es[0]*q,C[1]+er[1]*r+es[1]*q,z],fa=[995,988],fb=[1200,574],fd=uni([fb[0]-fa[0],fb[1]-fa[1],0]),fn=[-fd[1],fd[0]],F=(t,o,z)=>[fa[0]+fd[0]*t+fn[0]*o,fa[1]+fd[1]*t+fn[1]*o,z];
  const ac=k=>tubo([lc(k?[22,26,-4]:[9,34,-4]),soma(lc(k?[22,26,-4]:[9,34,-4]),k?[16,10,-6]:[8,13,-4]),[k?912:902,1150+k*6,200],[950,1126+k*7,160],[996,1080+k*7,122-k*4],[1042,1030,74-k*6],[1046,965,52-k*8],[1000,890,46+k*8],[930,810,48+k*7],[902,738,58+k*7],[840,708,63+k*6],[760,684-k*6,62],[702,666-k*10,50],[668,654-k*12,33]],3.4,{lados:10});
  return [['r_flexivel_diant','borracha',tubo([Q(140,20,-84),Q(145,-12,-86),F(520,-46,-112),F(330,-40,-126),F(150,-34,-130),F(40,-22,-128),...(porBaixo?[[1012,1000,-124],[1034,1004,-92],[1058,1006,-30],[1058,1010,40],[1036,1030,96],[985,1082,128],[925,1120,164]]:[[1008,1008,-128],[1002,1034,-112],[997,1040,-80],[997,1040,-42],[996,1046,-12],[993,1062,12],[991,1070,36],[988,1077,60],[962,1098,112],[920,1122,160]]),[mz[0]+40,mz[1]+20,mz[2]-32],[mz[0]+16,mz[1]+4,mz[2]-32]],5.2,{lados:12}),70],['r_cabo_acelerador_a','borracha',ac(0),70],['r_cabo_acelerador_b','borracha',ac(1),70]];
}
/* Cabo da embreagem: sai pela frente do guidão, desce por trás da mesa, dá a volta pela frente da coluna, segue pela esquerda do tubo do quadro e cruza por trás dele, embaixo do escapamento (nas fotos de 2006 a 2014 ele não aparece na frente do tubo). Caminho medido com folga nas três motos */
const CABO_EMB=()=>['r_cabo_embreagem','borracha',tubo([[911,1118,-181],[919.5,1121,-171],[929,1124,-157],[941,1120,-138],[957,1104,-121],[966,1083,-109],[965,1057,-100],[953,1033,-93],[940,1008,-86],[958,976,-78],[984,955,-64],[1008,937,-51],[1036,920,-47],[1064,901,-46],[1080,875,-39],[1072,846,-31],[1045,815,-20],[1010,781,-15],[972,753,-25],[944,722,-29],[931,680,-30],[929,640,-30],[922,600,-30],[900,570,-28],[876,545,-16],[861,520,8],[855,508,32],[848,507,56],[834,514,68],[814,522,64],[792,529,57.5]],3.8,{lados:12}),70];
