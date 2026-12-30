// Parte elétrica da Pop 110i: componentes (c_), conectores (x_) e o caminho de cada fio (fios.json).
// Lugares: figuras do manual, p. 1-15 a 1-20, 4-3, 4-13 a 4-27. Medidas a olho por essas figuras. Quem liga em quem vem do dados.json do eletricista.
import {readFileSync} from 'fs';
import {tubo,cil,torno,placa,caixa,grade,contorno,parafuso,allen,Malha,mix,soma,sub,uni,cruz,norma,suave,curva} from '../../carenagens/gerador/geo.mjs';
import {P,M,LD} from './medidas.mjs';
import {motor} from './motor110.mjs';
import {Chicote} from './chicote.mjs';
import {abreMoto,leve} from './pronta.mjs';
import {noPainel} from '../../carenagens/gerador/painel-pop110.mjs';
/* O miolo foi medido com o virabrequim em VIRA; na moto da área Carenagens ele fica 27 mm para trás e 30 mm para cima. No fim tudo anda DESL.
   nela(ponto da moto das Carenagens) dá o mesmo ponto nas medidas daqui. */
const DESL=[-27,30,0],nela=(x,y,z)=>[x-DESL[0],y-DESL[1],z-DESL[2]],anda=p=>p.map((v,i)=>+(v+DESL[i]).toFixed(2));
/* O motor inteiro fica 26 mm à frente e 6,6 mm abaixo de onde as Carenagens o desenham (foto de 2016 sem carenagem): virabrequim em 640, 276 */
export const MOTOR=[26,-6.6,0];const nm=(x,y,z)=>[x+MOTOR[0],y+MOTOR[1],z];
const J=(...l)=>{const m=new Malha();l.flat(9).forEach(x=>m.junta(x));return m},Yc=[0,1,0],Zc=[0,0,1];
const dados=JSON.parse(readFileSync(new URL('../pop110/dados.json',import.meta.url),'utf8'));
/* Eixos de uma peça: D para onde ela aponta, U para cima dela, S para o lado */
const eixos=(d,c=Yc)=>{const D=uni(d);let U=soma(c,D,-(c[0]*D[0]+c[1]*D[1]+c[2]*D[2]));if(norma(U)<.05)U=soma([1,0,0],D,-D[0]);U=uni(U);return [D,U,cruz(D,U)]};
const leva=(p,[D,U,S])=>q=>[0,1,2].map(i=>p[i]+D[i]*q[0]+U[i]*q[1]+S[i]*q[2]);
export function eletrica110(){
  const out=[],add=(id,mat,m,a)=>out.push([id,mat,m,a]),moto=abreMoto('carenagens/pop110-2016.js'),ch=new Chicote(),pino={},cons={};
  /* Peça que a moto das Carenagens já tem; lado: 1 fica só a metade direita, -1 só a esquerda */
  const pega=(de,id,mat,erro=.3,lado=0)=>{const p=moto.find(p=>p.id===de);if(!p)throw new Error('sem peça '+de);let m=p.m;
    if(lado){const o=new Malha(),mapa=new Map(),v=i=>{if(!mapa.has(i))mapa.set(i,o.ponto(m.v[i]));return mapa.get(i)};for(const t of m.t)if(t.every(i=>m.v[i][2]*lado>0))o.t.push(t.map(v));m=o}
    add('c_'+id,mat,leve(m,erro).move(p=>nela(...p)),36)};
  /* ================= Conectores ================= */
  /* p: centro; d: do lado do chicote para o lado da peça; fila: quantas vias em cada fileira; no: pontos extras até o nó do chicote */
  const FILAS={1:[1],2:[2],3:[3],4:[2,2],5:[2,3],6:[3,3],9:[4,5],33:[11,11,11]};
  const con=(id,p,d,{cima=Yc,mat='preto_fosco',L=22,passo=id==='con_ecm'?3.7:4.4,h,c}={})=>{
    const k=dados.conectores.find(x=>x.id===id),fl=FILAS[k.vias],e=eixos(d,cima),f=leva(p,e),W=Math.max(...fl)*passo+4.5,H=fl.length*passo+4.5,pn={};let n=0;
    fl.forEach((q,r)=>{for(let i=0;i<q;i++)pn[++n]=[((fl.length-1)/2-r)*passo,(i-(q-1)/2)*passo]});
    const du=!k.componente;
    add('x_'+id,mat,J(caixa([-L*.2,0,0],[L*.6,H,W],1.1),caixa([L*.28,0,0],[L*.44,H+2.6,W+2.6],1.3),caixa([-L*.02,H/2+1.6,0],[L*.62,2,Math.min(8,W*.5)],.6),caixa([L*.2,H/2+3,0],[3,2,Math.min(9,W*.55)],.5),...(du?[caixa([L*.62,0,0],[L*.3,H,W],1.1)]:[])).move(f),30);
    /* bocas dos fios, no lado do chicote */
    add('x_'+id+'__vias','borracha',J(Object.values(pn).map(([u,s])=>cil(f([-L*.5-1.6,u,s]),f([-L*.5+1,u,s]),1.75,8))),40);
    const fim=du?L*.77:L*.1;
    cons[id]={id,h:id+'.h',c:id+'.c',n:pn,ponto:n=>f([-L*.5-1,...pn[n]]),meio:n=>f([0,...pn[n]]),
      pino:fio=>{const q=k.pinos.find(x=>x.fio===fio);const v=q?pn[q.n]:pn[1];return [f([-L*.5-3,...v]),f([fim+3,...v])]},numero:fio=>k.pinos.find(x=>x.fio===fio)?.n};
    ch.no(id+'.h',h||f([-L*.5-24,0,0]));if(du)ch.no(id+'.c',c||f([fim+22,0,0]))};
  /* Pino de uma peça sem conector próprio */
  const pn=(id,p,no,via=[])=>{pino[id]={p,no,via}};

  /* ================= Tronco do chicote, da frente para trás, pelo lado direito ================= */
  const N={FP:nela(472,613,82),F0:[1012,664,20],N1:[1000,640,56],N2:[944,622,50],N3:[880,585,34],N4:[838,558,37],N5:[782,512,50],N6:[704,482,52],N7:[628,494,86],N8:[560,506,93],N9:[508,511,90],N10:[452,507,84],R1:[402,502,80],
    S:[716,590,40],E:[702,612,-12],UC:[800,494,40],D1:nela(668,526,-63),D2:nela(630,523,-74),D3:nela(522,446,-80),D4:nela(552,407,-82),R2:nela(364,606,107),R3:nela(352,650,99),R4:nela(285,661,72),R5:nela(194,686,57),R6:[110,696,46],R7:nela(3,730,58),R8:nela(-92,720,20),FE:nela(1002,688,-34),G1:nela(970,780,-32),G2:nela(925,804,-54),G3:nela(914,864,-82),G4:nela(904,921,-126),G5:nela(860,958,-184),PN:nela(992,820,22)};
  for(const k in N)ch.no(k,N[k]);
  ch.liga('F0','N1').liga('N1','N2').liga('N2','N3').liga('N3','N4').liga('N4','N5').liga('N5','N6').liga('N6','N7',[[665,482,74]]).liga('N7','N8').liga('N8','N9').liga('N9','N10').liga('N10','R1');
  ch.liga('N5','S',[[770,552,48],[745,582,46]]).liga('S','E').liga('N5','UC').liga('R2','R3').liga('R3','R4',[nela(330,661,87),nela(308,662,74)]).liga('R4','R5',[nela(235,663,71),nela(214,664,66)]).liga('R5','R6').liga('R6','R7').liga('R7','R8').liga('F0','FE').liga('D1','D2').liga('D2','D3',[nela(592,511,-87),nela(558,496,-89),nela(532,472,-86)]).liga('D3','D4',[nela(521,427,-81),nela(531,411,-81)]).liga('E','D1',[[728,585,-46],[718,556,-60]]);
  ch.liga('G1','G2').liga('G2','G3',[nela(920,836,-68)]).liga('G3','G4').liga('G4','G5',[nela(892,942,-152)]);

  /* Emendas: dentro da fita do chicote (lugar exato estimado, o manual não mostra) */
  const pontas={};
  const sem=(a,b,l)=>{ch.semeia(a,b,l.map((id,i)=>[id,(i+.7)/(l.length+.4)]));l.forEach(id=>pontas[id]=1)};
  sem('N1','N2',['e_pt_1','e_pt_2','e_pt_3','e_vd_1','e_vd_2']);
  sem('N2','N3',['e_am_2','e_az_1','e_lr_2','e_lr_1']);
  sem('N3','N4',['e_am_1','e_ac_1','e_ac_2']);
  sem('N5','N6',['e_ptlr_3','e_ptlr_2','e_amvm','e_vdbr']);
  sem('N6','N7',['e_uniao_ptlr','e_ptlr_1']);
  sem('N7','N8',['e_vd_6','e_vd_5','e_vdam_1']);
  sem('N8','N9',['e_pt_4','e_uniao_pt','e_uniao_vdam']);
  sem('R3','R4',['e_vd_3']);sem('R5','R6',['e_vd_4']);

  /* ================= Bateria, fusíveis, DLC, terra ================= */
  /* atravessada na moto, com os dois polos na beira de trás: negativo na esquerda, positivo na direita, fusível principal logo à direita dele (manual, p. 1-19) */
  {const c=[563,537,0];
    add('c_bateria','preto_fosco',J(caixa([c[0],c[1]-4,0],[70,74,107],2.5),caixa([c[0],c[1]-14,53.8],[56,40,1.4],.4)),38);
    add('c_bateria__tampa','bateria',J(caixa([c[0]+9,c[1]+37,0],[51,10,98],2),...LD.map(s=>caixa([c[0]-25,c[1]+36,s*52],[19,8,8],1)),caixa([c[0]-25,c[1]+36,0],[19,8,46],1.5)),38);
    add('c_bateria__polos','metal',J(...LD.map(s=>J(caixa([534,574,36*s],[13,8,13],1),torno([534,578,36*s],Yc,[[5.4,0],[5.4,3.4],[3,3.8],[0,2.8]],18)))));
    add('c_bateria__capa_mais','vermelho',J(caixa([529,583,37],[22,6,19],2.5),caixa([520,578,37],[7,13,17],2.5)),40)}
  /* os fios da bateria e do fusível passam por trás da caixa, por cima do tubo, e descem entre o tubo e a lateral direita */
  ch.liga('FP','N9',[nela(470,598,89),nela(472,572,91)]);
  pn('bateria.mais',[526,580,39],'FP',[nela(489,612,42),nela(484,611,48),nela(473,611,54),nela(470,612,67)]);
  pn('bateria.menos',[526,578,-36],'FP',[nela(489,610,-28),nela(486.5,611,-8),nela(486,611,20),nela(484,613,38),nela(472,614,51),nela(469,614,68)]);
  const fus=(id,p,cor,[d,u]=[Yc,[1,0,0]])=>{const f=leva(p,eixos(d,u));
    add('c_'+id,'preto_fosco',J(caixa([0,0,0],[26,15,20],1.6),caixa([-15,0,0],[8,11,16],1.4),caixa([2,-9,0],[18,4,10],1)).move(f),36);
    add('c_'+id+'__fusivel',cor,J(caixa([19,0,0],[8,6,17],.8),caixa([24,0,0],[3,7,18],.6)).move(f),36);
    return s=>f([-20,0,3.4*s])};
  /* em pé, com a tampa para cima e os fios por baixo, no canto de trás da caixa da bateria, em cima do tubo do quadro (manual, p. 1-19) */
  {const f=fus('fusivel_principal',nela(487,625,62.5),'fusivel',[Yc,[0,0,1]]);
    pn('fusivel_principal.bateria',f(1),'FP',[nela(481,601.5,66),nela(475,606,74)]);pn('fusivel_principal.saida',f(-1),'FP',[nela(487,601.5,69),nela(478,606,77)]);
    const g=fus('fusivel_secundario',[752,592,-8],'fusivel2');add('c_fusivel_secundario__suporte','preto_fosco',placa([[738,548],[752,548],[752,580],[738,580]],-20,-17,{ch:.6}));
    pn('fusivel_secundario.entrada',g(1),'S',[[752,560,-2],[742,556,16],[728,572,32]]);pn('fusivel_secundario.saida',g(-1),'S',[[754,556,-12],[748,546,10],[734,562,34]])}
  add('c_dlc','vermelho',J(caixa([455,595,51],[24,20,20],2.5),caixa([440,595,51],[8,16,18],2)),36);
  con('con_dlc',[477,595,51],[-1,0,0],{mat:'preto_fosco',L:20,h:[499,590,57]});ch.liga('con_dlc.h','N9',[[504,584,66],[507,566,90],[508,540,96]]);
  {const c=[530,440,94],an=(g,r=0)=>soma(c,[Math.cos(g)*(12+r),Math.sin(g)*(12+r),3]);const ag=[2.75,2.3,1.85,1.4];
    add('c_terra_chassi','preto',J(placa([[514,452],[546,452],[542,424],[518,424]],76,90,{ch:2}),cil([530,440,60],[530,440,90],7,12)),36);
    add('c_terra_chassi__parafuso','zinco',parafuso([530,440,96],Zc,6.5,6));
    add('c_terra_chassi__terminais','metal',J(ag.map((g,i)=>J(torno(soma(c,[0,0,-3+i*1.5]),Zc,[[4,0],[9.5,0],[9.5,1.3],[4,1.3],[4,0]],20),cil(soma(c,[Math.cos(g)*8,Math.sin(g)*8,-2.4+i*1.5]),an(g,4),2.3,8)))));
    ag.forEach((g,i)=>pn('terra_chassi.t'+(i+1),an(g,2),'N9',[an(g,12),[508+i*4,472,99],[506+i*3,492,101]]))}

  /* ================= Regulador, atrás da coluna, em cima do tubo ================= */
  {const c=[900,672,0],e=eixos([-.5,.86,0],[.86,.5,0]),f=leva(c,e);
    add('c_regulador_retificador','fundido',J(caixa([0,0,0],[8,50,66],1.5),...Array.from({length:8},(_,i)=>caixa([10,-21+i*6,0],[15,2.4,58],.5)),...LD.map(s=>caixa([-1,0,38*s],[5,18,14],2))).move(f),34);
    add('c_regulador_retificador__corpo','preto_fosco',J(caixa([-9,0,0],[12,42,54],2)).move(f),36);
    add('c_regulador_retificador__suporte','preto',J(placa([[898,622],[912,630],[892,668],[884,662]],-16,16,{ch:1})),36);
    add('c_regulador_retificador__parafusos','zinco',J(LD.map(s=>parafuso(f([2,0,38*s]),e[0],4.5,4))));
    con('con_regulador',[880,646,14],[.35,.72,-.45],{cima:Zc,h:[874,618,34]});ch.liga('con_regulador.h','N3')}
  /* ================= Alternador e CKP, dentro da tampa esquerda ================= */
  con('con_alternador',[722,566,-34],[0,-1,0],{cima:[1,0,0],mat:'leitoso',h:[721,594,-32],c:[718,532,-46]});ch.liga('con_alternador.h','E').liga('con_alternador.c','D1');
  con('con_ckp',[702,562,-42],[0,-1,0],{cima:[1,0,0],mat:'leitoso',h:[702,592,-38],c:[701,530,-54]});ch.liga('con_ckp.h','E').liga('con_ckp.c','D1');
  con('con_neutro',[682,560,-46],[0,-1,0],{cima:[1,0,0],mat:'borracha',L:26,h:[686,586,-37],c:[685,526,-56]});ch.liga('con_neutro.h','E').liga('con_neutro.c','D1');
  /* entram por cima da tampa esquerda, junto da carcaça, e descem por dentro dela */pn('alternador.carga',nm(634,298,-111),'D4',[[650,316,-111],[632,346,-108],[618,366,-97],[608,378,-84]]);pn('alternador.terra',nm(640,299,-113),'D4',[[654,318,-114],[635,349,-111],[621,369,-100],[611,380,-87]]);
  pn('sensor_ckp.sinal_a',nm(560,361,-83),'D4',[[588,366,-82]]);pn('sensor_ckp.sinal_b',nm(557,361,-85),'D4',[[585,366,-84]]);
  pn('interruptor_neutro.sinal',nm(545,304,-72),'D4',[nela(538,326,-80),nela(521,336,-86),nela(518,380,-92),nela(536,398,-86)]);
  /* ================= Módulo ================= */
  {const c=[574,466,67],f=leva(c,eixos([1,.06,0]));
    add('c_ecm','preto_fosco',J(caixa([-4,0,0],[92,20,62],2.5),caixa([42,0,0],[14,17,50],2),...Array.from({length:5},(_,i)=>caixa([-38+i*13,10.5,0],[5,2.4,50],.7))).move(f),36);
    add('c_ecm__cinta','borracha',J(caixa([-14,0,0],[7,24,66],1.5)).move(f),36);
    add('c_ecm__etiqueta','prata',J(caixa([12,10.4,2],[26,.8,34],.2)).move(f),36);
    con('con_ecm',[631,471,67],[-1,-.06,0],{L:24,h:[655,482,72]});ch.liga('con_ecm.h','N7',[[646,490,80]])}
  /* ================= Ignição ================= */
  /* pendurada no centro da moto, no mesmo suporte da buzina, dentro de uma capa de borracha (foto de 2016 sem carenagem) */
  {const c=[842,470,0],e=eixos([.12,-1,0],Zc),f=leva(c,e);
    add('c_bobina','preto_fosco',J(caixa([0,0,0],[46,28,34],4).move(f),torno(f([20,0,0]),e[0],[[12,0],[11,8],[9,14],[9,24],[0,24]],24)),36);
    add('c_bobina__nucleo','aco',J(caixa([4,0,20],[30,16,7],1),caixa([4,0,-20],[30,16,7],1)).move(f),36);
    add('c_bobina__capa','borracha',J(...LD.map(s=>caixa([2,17*s,0],[50,3,56],1.2)),caixa([2,0,28],[50,34,3],1.2),caixa([2,0,-28],[50,34,3],1.2)).move(f),36);
    add('c_bobina__suporte','preto',J(tubo([nela(824,547,0),nela(824,536,0)],5,{lados:10}),caixa(nela(824,532,0),[34,4,24],1)),36);
    add('c_bobina__terminais','metal',J(LD.map(s=>caixa([-27,0,8*s],[10,.9,6],.2).move(f))));
    pn('bobina.mais',f([-30,0,8]),'N5',[f([-36,7,8]),[828,522,34],[806,520,48]]);pn('bobina.comando',f([-30,0,-8]),'N5',[f([-36,7,-6]),[824,518,32],[802,516,46]]);
    const a=f([44,0,0]);pn('bobina.alta',a,'VELA',[f([56,2,0]),[872,416,16],[894,396,44],[898,360,76],[886,322,94],nm(846,300,96)]);
    const ax=uni([43,9,52]),t=nm(833,286,65);ch.no('VELA',nm(842,296,93));
    pn('vela.terminal',soma(t,ax,18),'VELA',[nm(840,292,88)]);
    add('c_vela__cachimbo','borracha',J(torno(soma(t,ax,-22),ax,[[9,0],[11,2],[11,9],[8.6,12],[8.6,38],[7,42],[0,42]],24),tubo([soma(t,ax,15),nm(841,293,90),nm(849,304,98),nm(853,313,99)],6.4,{lados:14,passo:6})),40)}
  con('con_injetor',nm(804,407,36),[-.05,-.1,-1],{cima:[-1,0,0],L:20,h:[832,424,64]});ch.liga('con_injetor.h','UC',[[818,452,58]]);
  con('con_tp',nm(787,364,-32),[-.93,.36,.05],{cima:Zc,L:20,h:nm(814,366,-48)});ch.liga('con_tp.h','UC',[[842,394,-54],[822,424,-44],[804,434,-20],[800,436,18],[798,456,42]]);
  con('con_eot',nm(721,257,-88),[.22,-.95,.12],{cima:[-1,0,0],L:20,h:nm(722,284,-93)});ch.liga('con_eot.h','D1',[nela(725,366,-80),nela(730,425,-63),nela(730,470,-62),nela(718,515,-61)]);
  /* ================= Sensor de inclinação, sensor de oxigênio ================= */
  {const c=[676,540,50];
    add('c_sensor_inclinacao','preto_fosco',J(caixa(c,[26,30,18],2),caixa([c[0],c[1]+18,c[2]],[17,12,13],1.4),...LD.map(s=>torno([c[0]+22*s,c[1]+2,c[2]-7],Zc,[[4.5,0],[10,0],[10.6,2],[10.6,12],[10,14],[4.5,14],[4.5,0]],24))),36);
    add('c_sensor_inclinacao__suporte','zinco',J(placa([[647,520],[712,520],[712,552],[700,552],[694,530],[660,530],[656,552],[647,552]],38,41,{ch:.6}),...LD.map(s=>parafuso([c[0]+22*s,c[1]+2,58],Zc,5,5))),36);
    con('con_inclinacao',[676,574,50],[0,-1,0],{cima:Zc,L:20,h:[684,598,48]});ch.liga('con_inclinacao.h','S')}
  con('con_o2',[688,454,54],[.25,-.95,0],{cima:Zc,mat:'borracha',L:24,h:[680,478,58],c:[698,428,54]});ch.liga('con_o2.h','N7',[[664,492,72]]);
  ch.no('O2',nm(728,262,64)).liga('con_o2.c','O2',[[710,402,68],[738,356,72],[756,324,64],[757,288,60]]);
  pn('sensor_oxigenio.sinal',nm(757,246,80),'O2',[nm(746,244,78),nm(735,248,70)]);
  /* ================= Bomba e sensor de nível, no tanque ================= */
  {const c=nela(337,645.5,0),d=uni([.18,.98,0]),f=leva(c,eixos(d,[1,0,0]));
    add('c_bomba_combustivel','leitoso',J(torno(f([0,0,0]),d,[[0,8],[30,8],[38,6],[38,0],[20,-2],[20,-78],[17,-82],[0,-82]],36),caixa([12,16,10],[18,22,26],2.5).move(f)),36);
    add('c_bomba_combustivel__anel','zinco',torno(f([0,0,0]),d,[[33,6],[33,9],[43,9],[43,3]],36),36);
    add('c_bomba_combustivel__saida','preto_fosco',J(torno(f([6,-12,-10]),d,[[0,0],[9,0],[9,10],[0,10]],18),tubo([f([12,-12,-10]),f([16,-6,-26]),f([14,10,-44])],5,{lados:12})),40);
    add('c_sensor_nivel','cobre',J(caixa([-46,-24,6],[26,3,22],.8),tubo([[-46,-26,6],[-52,-46,10],[-64,-70,14]],1.4,{lados:6}),caixa([-66,-78,14],[16,34,24],4)).move(f),36);
    con('con_bomba',f([20,34,12]),e_neg(f([20,34,12]),f([14,14,10])),{L:22,cima:d,h:[412,640,34],c:f([15,20,10])});ch.liga('con_bomba.h','N10',[nela(406,656,58),nela(414,638,76),nela(418,614,86),nela(420,580,88)]);
    [['bomba_combustivel.mais',4,3],['bomba_combustivel.comando',4,-3],['sensor_nivel.sinal',-3,3],['sensor_nivel.terra',-3,-3]].forEach(([n,u,v])=>pn(n,f([9,8+u,6+v]),'con_bomba.c'))}
  /* ================= Relé das setas, freio de trás ================= */
  {const c=[424,540,100];add('c_rele_setas','preto_fosco',J(caixa(c,[28,34,22],2.4),caixa([c[0],c[1]-19,c[2]],[20,8,15],1.5)),36);add('c_rele_setas__suporte','borracha',caixa([c[0],c[1]+4,c[2]-13],[32,24,6],2));
    con('con_rele_setas',[424,512,100],[0,1,0],{cima:[1,0,0],mat:'leitoso',L:18,h:[430,493,97]});ch.liga('con_rele_setas.h','N10')}
  con('con_freio_tras',[556,484,90],[-1,-.08,0],{L:22,mat:'leitoso',h:[584,493,92],c:[530,477,84]});ch.liga('con_freio_tras.h','N8').no('FT',[531,428,80]).liga('con_freio_tras.c','FT',[[508,462,84]]);
  {const a=[503,398,107],d=[0,-1,0];add('c_interruptor_freio_tras','borracha',torno(a,d,[[0,0],[7,0],[9,6],[9.5,20],[8,24]],20),40);add('c_interruptor_freio_tras__corpo','preto_fosco',torno(a,d,[[8,22],[12.5,23],[12.5,29],[9,30],[9,46],[12.5,47],[12.5,52],[8,53],[8,64],[0,64]],24),36);add('c_interruptor_freio_tras__haste','zinco',J(cil(soma(a,d,60),soma(a,d,84),2.4,10),tubo([[503,314,107],[504,262,107],[505,210,107]],1.6,{lados:6})));
    pn('interruptor_freio_tras.entrada',[501.6,398,107],'FT',[[510,402,107],[523,401,98],[530,409,86]]);pn('interruptor_freio_tras.saida',[504.6,398,107],'FT',[[512,400.5,107],[525,399.5,98],[532,408,86]])}
  /* ================= Traseira ================= */
  con('con_traseiro',nela(369,570,106),[-.12,1,0],{cima:Zc,mat:'leitoso',h:[402,512,86]});ch.liga('con_traseiro.h','R1').liga('con_traseiro.c','R2');
  {pega('r_lanterna_lente','lanterna','lente',.25);pega('r_lanterna_lado','lanterna__fundo','lente',.25);
    add('c_lanterna__lampada','vidro',torno(nela(-206,728,0),[-1,-.1,0],[[9,-10],[9,2],[11,10],[11,18],[8,25],[0,27]],18),40);add('c_lanterna__soquete','preto_fosco',torno(nela(-196,729,0),[-1,-.1,0],[[0,-14],[12,-14],[14,-10],[14,4],[9,5]],24),36);
    [['lanterna',5],['terra',0],['freio',-5]].forEach(([n,z])=>pn('lanterna.'+n,nela(-184,730,z),'R8',[nela(-160,727,z*1.2+3),nela(-132,718,z*1.2+8)]))}
  for(const s of LD){const l=s>0?'dir':'esq',L=s>0?'D':'E';
    for(const [q,m] of [['f','diant'],['t','tras']]){pega('r_pisca_'+q,`seta_${m}_${l}`,'preto',.4,s);pega(`r_pisca_${q}_lente`,`seta_${m}_${l}__lente`,'ambar',.3,s)}
    const a=nela(1000,688,141*s),b=nela(-150,668,108*s);
    con('con_seta_diant_'+l,[1008,s>0?668:676,86*s],[.5,.1,s],{mat:'borracha',L:24,h:s>0?[998,650,68]:[1022,676,-56]});ch.liga('con_seta_diant_'+l+'.h',s>0?'N1':'FE').no('SD'+L,nela(998,706,116*s)).liga('con_seta_diant_'+l+'.c','SD'+L);
    pn('seta_diant_'+l+'.mais',soma(a,[0,2.5,0]),'SD'+L);pn('seta_diant_'+l+'.terra',soma(a,[0,-2.5,0]),'SD'+L);
    con('con_seta_tras_'+l,[14,700,(s>0?66:62)*s],[-1,-.15,.12*s],{mat:'borracha',L:24,h:s>0?[44,704,60]:[44,706,-56]});if(s<0)ch.liga('con_seta_tras_esq.h','R7',[[52,712,-10]]);else ch.liga('con_seta_tras_dir.h','R7',[[52,710,50]]);
    ch.no('ST'+L,nela(-112,684,76*s)).liga('con_seta_tras_'+l+'.c','ST'+L,[[-40,686,52*s]]);
    pn('seta_tras_'+l+'.mais',soma(b,[0,2.5,0]),'ST'+L);pn('seta_tras_'+l+'.terra',soma(b,[0,-2.5,0]),'ST'+L)}
  /* ================= Frente: três conectores no suporte atrás do farol ================= */
  for(const [id,p,c] of [['con_guidao',nela(945,738,46),nela(944,772,42)],['con_ignicao',nela(973,738,46),nela(976,772,50)],['con_painel',nela(1000,738,72),nela(994,768,56)]]){con(id,p,[-.12,1,0],{cima:[1,0,0],mat:id==='con_guidao'?'preto_fosco':'leitoso',c,h:[p[0]-2,p[1]-34,p[2]+4]});ch.liga(id+'.h',p[2]>40?'N1':'F0')}
  ch.liga('con_guidao.c','G1',[nela(966,784,20)]).liga('con_painel.c','PN',[nela(974,780,50),nela(976,800,38)]).no('CH',nela(1002,822,72)).liga('con_ignicao.c','CH');
  con('con_freio_diant',nela(936,700,82),[-.2,1,0],{cima:[1,0,0],mat:'borracha',L:22,h:nela(942,674,74),c:nela(931,734,72)});ch.liga('con_freio_diant.h','N1').no('H4',nela(890,927,130)).no('H5',nela(860,958,184)).liga('con_freio_diant.c','H4',[nela(926,766,54),nela(925,800,64),nela(921.5,830,74),nela(913,860,86)]).liga('H4','H5');
  /* farol */
  {pega('farol_lente','farol__lente','vidro',.12);pega('farol_refletor','farol__refletor','cromado',.7);pega('farol_lampada','farol__lampada','vidro',.2);pega('farol_soquete','farol','preto_fosco',.2);
    con('con_farol',nela(1097,772,0),[1,0,0],{L:20,h:nela(1066,760,14)});ch.no('FR',nela(1050,712,34)).liga('con_farol.h','FR',[nela(1056,736,26)]).liga('FR','N1',[nela(1024,694,52),nela(996,680,58)])}
  /* painel e interruptor de ignição */
  {const f=(z,b,h)=>nela(...noPainel(z,b,h)),n=uni([-1,1,0]),DZ=-27,cx=[[-79,3],[-58,38],[72,43.5],[80,37],[67,21],[54,17],[49,12],[27,-37],[-21,-42],[-68,-31]].map(([a,b])=>[a+DZ,b]);
    add('c_painel','preto_fosco',placa(contorno(cx,8),-15,2,{passo:10,ch:2.5}).move(q=>f(...q)),38);
    pega('r_mostrador','painel__mostrador','preto',.1);pega('r_mostrador_borda','painel__borda','preto_brilho',.2);pega('r_ponteiro','painel__ponteiro','vermelho',.1);pega('r_ponteiro_cubo','painel__cubo','preto_fosco',.2);
    /* luzes: o lugar de cada uma vem do mostrador solto */
    const lz=[['luz_neutro',-84,17,'verde'],['luz_setas',-4,24,'verde'],['luz_reserva',17,24,'ambar'],['luz_farol_alto',34,28,'azul'],['luz_injecao',8,2,'ambar'],['luz_painel',-46,12,'leitoso']];
    ch.no('PI',f(-20,0,-36)).liga('PN','PI');
    for(const [id,z,b,cor] of lz){add('c_'+id,cor,J(torno(f(z,b,3),n,[[0,-22],[4,-22],[4,-12],[5.5,-10],[5.5,0],[5,.8],[0,1.1]],18)),40);
      const l=dados.componentes.find(x=>x.id===id).pinos;l.forEach((q,i)=>pn(id+'.'+q,f(z,b+(i?-2:2),-19),'PI',[f(z*.8-4,b*.8+(i?-2:2),-28)]))}
    ch.no('e_painel_pt_1',f(-10,10,-34)).no('e_painel_pt_2',f(-28,16,-35)).no('e_painel_vd',f(-34,-14,-34));for(const k of ['e_painel_pt_1','e_painel_pt_2','e_painel_vd']){pontas[k]=2;ch.liga(k,'PI')}
    add('c_interruptor_ignicao','preto_fosco',torno(f(78,3,0),n,[[0,-46],[13,-46],[15,-44],[15,-6],[17,-4],[17,0]],28),36);
    pega('r_chave_copo','interruptor_ignicao__copo','preto_brilho');pega('r_chave_miolo','interruptor_ignicao__miolo','zinco');pega('r_chave_corte','interruptor_ignicao__chave','preto');
    [['bat1',3,3],['vo1',3,-3],['bat2',-3,3],['vo2',-3,-3]].forEach(([q,u,s])=>pn('interruptor_ignicao.'+q,f(78+s,3+u,-46),'CH',[f(78+s,3+u,-58)]))}
  /* comandos do guidão */
  {const T=q=>[q[0]+17,q[1]-12,q[2]-12];pega('r_comando_e','comutador_farol','preto_fosco',.1);
    add('c_comutador_farol__botao','prata',caixa(T([808,978,-230]),[8,9,15],1.6));add('c_interruptor_setas','prata',J(caixa(T([807,964,-230]),[9,7,17],1.6),caixa(T([802,964,-230]),[6,10,6],1.2)));add('c_interruptor_buzina','ambar',J(caixa(T([807,951,-230]),[8,9,15],2)));
    ch.no('CG',nela(838,948,-212)).liga('G5','CG');
    [['comutador_farol',['hl','lo','hi'],977],['interruptor_setas',['w','r','l'],964],['interruptor_buzina',['bat','ho'],951]].forEach(([id,l,y])=>l.forEach((n,i)=>pn(id+'.'+n,T([815,y+(i-1)*2.6,-230+(i-1)*3.4]),'CG',[T([823,y*.6+932*.4+i*2,-226+(i-1)*3]),T([832,938,-218+(i-1)*2])])));
    add('c_interruptor_freio_diant','preto_fosco',J(caixa(nela(852,961,212),[24,11,15],1.6),cil(nela(864,961,212),nela(870,961,213),2.4,8)),36);ch.no('FD',nela(836,948,198)).liga('H5','FD');
    pn('interruptor_freio_diant.entrada',nela(840,961,209),'FD',[nela(834,953,206)]);pn('interruptor_freio_diant.saida',nela(840,961,215),'FD',[nela(833,952,210)])}
  /* buzina */
  {pega('r_buzina_e','buzina','preto_fosco',.3);pega('r_chapa_buzina_e','buzina__suporte','preto',.2);out[out.length-2][2].move(q=>[q[0],q[1]-20,q[2]]);out[out.length-1][2].move(q=>[q[0],q[1]-20*suave(Math.min(1,Math.max(0,(570-q[1])/60))),q[2]]);
    add('c_buzina__terminais','metal',J([15,-15].map(z=>caixa(nela(859,506,z),[16,6,.9],.2))));
    ch.no('BZ',nela(857,526,40)).liga('BZ','N3',[nela(853,546,42)]);pn('buzina.mais',nela(852,506,15),'BZ',[nela(853,510,22),nela(856,517,34)]);pn('buzina.menos',nela(852,506,-15),'BZ',[nela(853,513,-10),nela(855,518,8),nela(856,522,26)])}
  ch.liga('con_guidao.h','N2',[nela(938,684,50)]);

  /* ================= Peças que já existem no modelo do motor ================= */
  const mot=motor({estator:['c_alternador','cobre'],gerador_pulsos:['c_sensor_ckp','preto'],vela:['c_vela','leitoso'],sensor_oxigenio:['c_sensor_oxigenio','aco'],sensor_temperatura:['c_sensor_eot','aco'],interruptor_neutro:['c_interruptor_neutro','preto'],sensor_tp:['c_sensor_tp','preto'],injetor:['c_injetor','preto']});

  /* ================= Fios ================= */
  const soE={};for(const id in pontas){soE[id]=1}
  const compCon={};for(const k of dados.conectores)if(k.componente)compCon[k.componente]=k.id;
  const conPino=(k,n)=>({p:cons[k].meio(n),no:cons[k].h,via:[cons[k].ponto(n),cons[k].pino_(n,-8)]});
  for(const k in cons){const c=cons[k],A=c.ponto(1),B=c.meio(1),d=uni(sub(A,B));c.pino_=(n,l)=>soma(c.ponto(n),d,-l);c.fora=d}
  const emd={};const acha=(t,f)=>{if(pontas[t]){return {p:emd[t]||(emd[t]=null,ch.nos[t]),no:t,emenda:1}}
    if(pino[t])return pino[t];const [a,b]=t.split('.');if(cons[a]){/* ponta num conector do meio do chicote: de que lado chega? */const k=cons[a],outro=f.de===t?f.para:f.de,lado=LADO_C.has(f.id)?'c':'h';const [h,c]=[k.pino_(+b,3),soma(k.meio(+b),k.fora,-20)];return lado==='h'?{p:k.meio(+b),no:k.h,via:[k.ponto(+b),k.pino_(+b,-8)]}:{p:k.meio(+b),no:k.c,via:[c,soma(c,k.fora,-6)]}}
    const k=compCon[a];if(k){const n=cons[k].numero(f.id);if(!n)throw new Error(`${f.id} não está em ${k}`);return conPino(k,n)}throw new Error('ponta sem lugar: '+t)};
  const grosso=/^f_bat_/;
  let fios=ch.traca(dados.fios,acha,(k)=>cons[k],f=>f.id==='f_cabo_vela'?3.5:grosso.test(f.id)?1.7:1.1);
  /* a emenda fica onde os fios dela se encontram, na beirada do chicote */
  const emendas={};for(const id of [...Object.keys(pontas)])emendas[id]=ch.nos[id].map(v=>+v.toFixed(1));
  const pinos={};for(const c of dados.componentes)for(const n of c.pinos){const t=c.id+'.'+n,k=compCon[c.id];if(pino[t])pinos[t]=pino[t].p;else if(k){const f=dados.fios.find(f=>f.de===t||f.para===t),q=f&&cons[k].numero(f.id);if(q)pinos[t]=cons[k].ponto(q)}}
  for(const k of dados.conectores)for(const n in cons[k.id].n)pinos[k.id+'.'+n]=cons[k.id].ponto(+n);
  for(const k in pinos)pinos[k]=pinos[k].map(v=>+v.toFixed(1));
  /* capa grossa e luva preta em cada ramo, até o conector */
  const capas=ch.emendadas(2.2),luvas=ch.luvas(fios,Object.values(cons),2.2);for(const c of [...capas,...luvas])c.pontos=c.pontos.map(anda);
  /* tudo para o lugar da moto das Carenagens */
  for(const p of out)p[2]=p[2].move(anda);for(const p of mot)p.pos=p.pos.map((v,i)=>v+DESL[i%3]+MOTOR[i%3]);
  for(const o of [emendas,pinos])for(const k in o)o[k]=anda(o[k]);for(const k in fios)fios[k].pontos=fios[k].pontos.map(anda);return {pecas:out,motor:mot,fios:{fios,emendas,pinos,capas,luvas}};
}
const R=p=>[...p];
const e_neg=(a,b)=>sub(b,a);
/* Fios que chegam no conector pelo lado da peça, e não pelo do chicote */
const LADO_C=new Set(['f_alternador_terra','f_neutro','f_o2_sensor','f_buzina_botao','f_freio_tras_a']);
