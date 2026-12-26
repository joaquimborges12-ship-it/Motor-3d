// Parte elétrica da Pop 110i: componentes (c_), conectores (x_) e o caminho de cada fio (fios.json).
// Lugares: figuras do manual, p. 1-15 a 1-20, 4-3, 4-13 a 4-27. Medidas a olho por essas figuras. Quem liga em quem vem do dados.json do eletricista.
import {readFileSync} from 'fs';
import {tubo,cil,torno,placa,caixa,grade,contorno,parafuso,allen,Malha,mix,soma,sub,uni,cruz,norma,suave,curva} from '../../carenagens/gerador/geo.mjs';
import {P,M,LD} from './medidas.mjs';
import {motor} from './motor110.mjs';
import {Chicote} from './chicote.mjs';
const J=(...l)=>{const m=new Malha();l.flat(9).forEach(x=>m.junta(x));return m},Yc=[0,1,0],Zc=[0,0,1];
const dados=JSON.parse(readFileSync(new URL('../pop110/dados.json',import.meta.url),'utf8'));
/* Eixos de uma peça: D para onde ela aponta, U para cima dela, S para o lado */
const eixos=(d,c=Yc)=>{const D=uni(d);let U=soma(c,D,-(c[0]*D[0]+c[1]*D[1]+c[2]*D[2]));if(norma(U)<.05)U=soma([1,0,0],D,-D[0]);U=uni(U);return [D,U,cruz(D,U)]};
const leva=(p,[D,U,S])=>q=>[0,1,2].map(i=>p[i]+D[i]*q[0]+U[i]*q[1]+S[i]*q[2]);
export function eletrica110(){
  const out=[],add=(id,mat,m,a)=>out.push([id,mat,m,a]),ch=new Chicote(),pino={},cons={};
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
  const N={F0:[1012,664,20],N1:[1000,640,56],N2:[944,622,50],N3:[880,585,46],N4:[838,558,45],N5:[782,512,50],N6:[704,482,52],N7:[628,494,86],N8:[560,506,93],N9:[508,511,90],N10:[452,507,84],R1:[402,502,80],
    S:[716,590,40],E:[702,612,-12],UC:[812,488,24],D1:[690,498,-64],D2:[646,455,-68],D3:[602,408,-80],D4:[566,382,-86],R2:[391,574,64],R3:[382,626,61],R4:[300,657,60],R5:[200,682,48],R6:[110,696,46],R7:[30,712,36],R8:[-90,712,14],FE:[1030,672,-34],G1:[985,742,-16],G2:[934,792,-36],G3:[893,818,-46],G4:[873,858,-90],G5:[856,912,-144],PN:[985,800,20]};
  for(const k in N)ch.no(k,N[k]);
  ch.liga('F0','N1').liga('N1','N2').liga('N2','N3').liga('N3','N4').liga('N4','N5').liga('N5','N6').liga('N6','N7',[[665,482,74]]).liga('N7','N8').liga('N8','N9').liga('N9','N10').liga('N10','R1');
  ch.liga('N5','S',[[770,552,48],[745,582,46]]).liga('S','E').liga('N5','UC').liga('R2','R3').liga('R3','R4').liga('R4','R5').liga('R5','R6').liga('R6','R7').liga('R7','R8').liga('F0','FE').liga('D1','D2').liga('D2','D3').liga('D3','D4').liga('E','D1',[[728,585,-46],[720,540,-64]]);
  ch.liga('G1','G2').liga('G2','G3').liga('G3','G4').liga('G4','G5');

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
  {const c=[572,551,0];
    add('c_bateria','preto_fosco',J(caixa([c[0],c[1]-4,0],[70,74,113],2.5),caixa([c[0],c[1]-14,57],[56,40,1.4],.4)),38);
    add('c_bateria__tampa','bateria',J(caixa([c[0]+9,c[1]+37,0],[51,10,112],2),...LD.map(s=>caixa([c[0]-25,c[1]+36,s*52],[19,8,8],1)),caixa([c[0]-25,c[1]+36,0],[19,8,46],1.5)),38);
    add('c_bateria__polos','metal',J(...LD.map(s=>J(caixa([543,588,36*s],[13,8,13],1),torno([543,592,36*s],Yc,[[5.4,0],[5.4,3.4],[3,3.8],[0,2.8]],18)))));
    add('c_bateria__capa_mais','vermelho',J(caixa([538,597,37],[22,6,19],2.5),caixa([529,592,37],[7,13,17],2.5)),40)}
  pn('bateria.mais',[535,594,39],'N9',[[528,594,48],[524,596,64],[521,592,84],[517,574,99],[512,545,101],[510,526,97]]);
  pn('bateria.menos',[535,592,-36],'N9',[[527,593,-30],[523,593,-10],[522,593,20],[521,594,52],[518,590,82],[513,572,99],[508,545,101],[507,526,97]]);
  const fus=(id,p,cor,[d,u]=[Yc,[1,0,0]])=>{const f=leva(p,eixos(d,u));
    add('c_'+id,'preto_fosco',J(caixa([0,0,0],[26,15,20],1.6),caixa([-15,0,0],[8,11,16],1.4),caixa([2,-9,0],[18,4,10],1)).move(f),36);
    add('c_'+id+'__fusivel',cor,J(caixa([19,0,0],[8,6,17],.8),caixa([24,0,0],[3,7,18],.6)).move(f),36);
    return s=>f([-20,0,3.4*s])};
  {const f=fus('fusivel_principal',[540,588,91],'fusivel');add('c_fusivel_principal__suporte','preto_fosco',caixa([540,580,75],[22,16,14],1.5));
    pn('fusivel_principal.bateria',f(-1),'N9',[[537,560,101],[528,544,103],[518,526,99]]);pn('fusivel_principal.saida',f(1),'N9',[[541,558,104],[533,542,106],[523,524,101]]);
    const g=fus('fusivel_secundario',[752,592,-8],'fusivel2');add('c_fusivel_secundario__suporte','preto_fosco',placa([[738,548],[752,548],[752,580],[738,580]],-20,-17,{ch:.6}));
    pn('fusivel_secundario.entrada',g(1),'S',[[752,560,-2],[742,556,16],[728,572,32]]);pn('fusivel_secundario.saida',g(-1),'S',[[754,556,-12],[748,546,10],[734,562,34]])}
  add('c_dlc','vermelho',J(caixa([446,596,86],[26,22,24],2.5),caixa([430,596,86],[8,16,18],2)),36);
  con('con_dlc',[469,596,86],[-1,0,0],{mat:'preto_fosco',L:20,h:[496,593,91]});ch.liga('con_dlc.h','N9',[[509,583,98],[513,566,101],[510,540,101]]);
  {const c=[530,440,102],an=(g,r=0)=>soma(c,[Math.cos(g)*(12+r),Math.sin(g)*(12+r),3]);const ag=[2.75,2.3,1.85,1.4];
    add('c_terra_chassi','preto',J(placa([[514,452],[546,452],[542,424],[518,424]],84,98,{ch:2}),cil([530,440,60],[530,440,98],7,12)),36);
    add('c_terra_chassi__parafuso','zinco',parafuso([530,440,104],Zc,6.5,6));
    add('c_terra_chassi__terminais','metal',J(ag.map((g,i)=>J(torno(soma(c,[0,0,-3+i*1.5]),Zc,[[4,0],[9.5,0],[9.5,1.3],[4,1.3],[4,0]],20),cil(soma(c,[Math.cos(g)*8,Math.sin(g)*8,-2.4+i*1.5]),an(g,4),2.3,8)))));
    ag.forEach((g,i)=>pn('terra_chassi.t'+(i+1),an(g,2),'N9',[an(g,12),[508+i*4,472,105],[506+i*3,492,101]]))}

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
  con('con_neutro',[682,560,-46],[0,-1,0],{cima:[1,0,0],mat:'borracha',L:26,h:[684,590,-42],c:[685,526,-56]});ch.liga('con_neutro.h','E').liga('con_neutro.c','D1');
  pn('alternador.carga',[634,298,-111],'D4',[[620,316,-113],[590,350,-104]]);pn('alternador.terra',[640,299,-113],'D4',[[626,322,-115],[592,354,-108]]);
  pn('sensor_ckp.sinal_a',[560,361,-83],'D4',[[561,368,-84]]);pn('sensor_ckp.sinal_b',[557,361,-85],'D4',[[558,368,-86]]);
  pn('interruptor_neutro.sinal',[545,304,-72],'D4',[[544,318,-82],[550,350,-88]]);
  /* ================= Módulo ================= */
  {const c=[545,466,67],f=leva(c,eixos([1,.06,0]));
    add('c_ecm','preto_fosco',J(caixa([-4,0,0],[92,20,62],2.5),caixa([42,0,0],[14,17,50],2),...Array.from({length:5},(_,i)=>caixa([-38+i*13,10.5,0],[5,2.4,50],.7))).move(f),36);
    add('c_ecm__cinta','borracha',J(caixa([-14,0,0],[7,24,66],1.5)).move(f),36);
    add('c_ecm__etiqueta','prata',J(caixa([12,10.4,2],[26,.8,34],.2)).move(f),36);
    con('con_ecm',[602,469.5,67],[-1,-.06,0],{L:24,h:[634,476,73]});ch.liga('con_ecm.h','N7',[[640,484,80]])}
  /* ================= Ignição ================= */
  {const c=[838,470,56],e=eixos([.2,-1,.06],Zc),f=leva(c,e);
    add('c_bobina','preto_fosco',J(caixa([0,0,0],[46,28,34],4),torno(f([20,0,0]),e[0],[[12,0],[11,8],[9,14],[9,24],[0,24]],24).move(q=>q),torno(f([-20,0,0]),e[0].map(x=>-x),[[13,0],[12,7],[0,7]],20)).move((q,)=>q),36);
    out.pop();add('c_bobina','preto_fosco',J(caixa([0,0,0],[46,28,34],4).move(f),torno(f([20,0,0]),e[0],[[12,0],[11,8],[9,14],[9,24],[0,24]],24)),36);
    add('c_bobina__nucleo','aco',J(caixa([4,0,20],[30,16,7],1),caixa([4,0,-20],[30,16,7],1)).move(f),36);
    add('c_bobina__suporte','preto',J(placa([[812,520],[846,540],[852,500],[846,446],[826,446],[820,490]],30,34,{ch:1})),36);
    add('c_bobina__terminais','metal',J(LD.map(s=>caixa([-27,0,8*s],[10,.9,6],.2).move(f))));
    pn('bobina.mais',f([-30,0,8]),'N5',[f([-42,2,9]),[812,520,56]]);pn('bobina.comando',f([-30,0,-8]),'N5',[f([-40,2,-8]),[806,516,50]]);
    const a=f([44,0,0]);pn('bobina.alta',a,'VELA',[f([56,0,0]),[860,398,66],[866,360,82],[858,322,96],[846,300,96]]);
    const ax=uni([43,9,52]),t=[833,286,65];ch.no('VELA',[842,296,93]);
    pn('vela.terminal',soma(t,ax,18),'VELA',[[840,292,88]]);
    add('c_vela__cachimbo','borracha',J(torno(soma(t,ax,-22),ax,[[9,0],[11,2],[11,9],[8.6,12],[8.6,38],[7,42],[0,42]],24),tubo([soma(t,ax,15),[841,293,90],[849,304,98],[853,313,99]],6.4,{lados:14,passo:6})),40)}
  con('con_injetor',[804,407,36],[-.05,-.1,-1],{cima:[-1,0,0],L:20,h:[812,432,62]});ch.liga('con_injetor.h','UC',[[816,462,44]]);
  con('con_tp',[787,364,-32],[-.93,.36,.05],{cima:Zc,L:20,h:[814,366,-48]});ch.liga('con_tp.h','UC',[[822,400,-50],[824,440,-34],[818,474,-6]]);
  con('con_eot',[721,257,-88],[.22,-.95,.12],{cima:[-1,0,0],L:20,h:[722,284,-93]});ch.liga('con_eot.h','D2',[[712,318,-93],[692,360,-88],[664,404,-74]]);
  /* ================= Sensor de inclinação, sensor de oxigênio ================= */
  {const c=[676,540,50];
    add('c_sensor_inclinacao','preto_fosco',J(caixa(c,[26,30,18],2),caixa([c[0],c[1]+18,c[2]],[17,12,13],1.4),...LD.map(s=>torno([c[0]+22*s,c[1]+2,c[2]-7],Zc,[[4.5,0],[10,0],[10.6,2],[10.6,12],[10,14],[4.5,14],[4.5,0]],24))),36);
    add('c_sensor_inclinacao__suporte','zinco',J(placa([[640,520],[712,520],[712,552],[700,552],[694,530],[660,530],[654,552],[640,552]],38,41,{ch:.6}),...LD.map(s=>parafuso([c[0]+22*s,c[1]+2,58],Zc,5,5))),36);
    con('con_inclinacao',[676,574,50],[0,-1,0],{cima:Zc,L:20,h:[684,598,48]});ch.liga('con_inclinacao.h','S')}
  con('con_o2',[650,470,96],[.25,-.95,0],{cima:Zc,mat:'borracha',L:24,h:[640,488,94],c:[664,440,97]});ch.liga('con_o2.h','N7');
  ch.no('O2',[728,262,64]).liga('con_o2.c','O2',[[694,404,94],[716,362,82],[730,330,64],[731,295,60]]);
  pn('sensor_oxigenio.sinal',[757,246,80],'O2',[[746,244,78],[735,248,70]]);
  /* ================= Bomba e sensor de nível, no tanque ================= */
  {const c=[352,624,0],d=uni([.26,.96,0]),f=leva(c,eixos(d,[1,0,0]));
    add('c_bomba_combustivel','leitoso',J(torno(f([0,0,0]),d,[[0,8],[30,8],[38,6],[38,0],[20,-2],[20,-78],[17,-82],[0,-82]],36),caixa([12,16,10],[18,22,26],2.5).move(f)),36);
    add('c_bomba_combustivel__anel','zinco',torno(f([0,0,0]),d,[[33,6],[33,9],[43,9],[43,3]],36),36);
    add('c_bomba_combustivel__saida','preto_fosco',J(torno(f([6,-12,-10]),d,[[0,0],[9,0],[9,10],[0,10]],18),tubo([f([12,-12,-10]),f([16,-6,-26]),f([14,10,-44])],5,{lados:12})),40);
    add('c_sensor_nivel','cobre',J(caixa([-46,-24,6],[26,3,22],.8),tubo([[-46,-26,6],[-52,-52,10],[-64,-86,14]],1.4,{lados:6}),caixa([-66,-96,14],[16,34,24],4)).move(f),36);
    con('con_bomba',f([20,34,12]),e_neg(f([20,34,12]),f([14,14,10])),{L:22,cima:d,h:[412,640,34],c:f([15,20,10])});ch.liga('con_bomba.h','N10',[[432,622,52],[437,588,66],[440,545,82]]);
    [['bomba_combustivel.mais',4,3],['bomba_combustivel.comando',4,-3],['sensor_nivel.sinal',-3,3],['sensor_nivel.terra',-3,-3]].forEach(([n,u,v])=>pn(n,f([9,8+u,6+v]),'con_bomba.c'))}
  /* ================= Relé das setas, freio de trás ================= */
  {const c=[424,540,100];add('c_rele_setas','preto_fosco',J(caixa(c,[28,34,22],2.4),caixa([c[0],c[1]-19,c[2]],[20,8,15],1.5)),36);add('c_rele_setas__suporte','borracha',caixa([c[0],c[1]+4,c[2]-13],[32,24,6],2));
    con('con_rele_setas',[424,512,100],[0,1,0],{cima:[1,0,0],mat:'leitoso',L:18,h:[430,493,97]});ch.liga('con_rele_setas.h','N10')}
  con('con_freio_tras',[556,484,106],[-1,-.08,0],{L:22,mat:'leitoso',h:[584,493,102],c:[530,477,112]});ch.liga('con_freio_tras.h','N8').no('FT',[502,430,100]).liga('con_freio_tras.c','FT',[[508,462,114]]);
  {const a=[503,398,97],d=[0,-1,0];add('c_interruptor_freio_tras','borracha',torno(a,d,[[0,0],[7,0],[9,6],[9.5,20],[8,24]],20),40);add('c_interruptor_freio_tras__corpo','preto_fosco',torno(a,d,[[8,22],[12.5,23],[12.5,29],[9,30],[9,46],[12.5,47],[12.5,52],[8,53],[8,64],[0,64]],24),36);add('c_interruptor_freio_tras__haste','zinco',J(cil(soma(a,d,60),soma(a,d,84),2.4,10),tubo([[503,314,97],[506,296,98],[512,270,102],[520,226,112]],1.6,{lados:6})));
    pn('interruptor_freio_tras.entrada',[501.6,398,97],'FT',[[501.6,408,97]]);pn('interruptor_freio_tras.saida',[504.6,398,97],'FT',[[504.6,408,97]])}
  /* ================= Traseira ================= */
  con('con_traseiro',[396,540,82],[-.12,1,-.12],{cima:Zc,mat:'leitoso',h:[402,512,86]});ch.liga('con_traseiro.h','R1').liga('con_traseiro.c','R2');
  {const vv=(a,b)=>P(a,b),lt=(z,k)=>{const pts=[[40,460],[138,481],[140,540],[84,521]].map(([u,v])=>vv(u,v));return placa(pts.map(p=>[p[0]+k*(p[0]<-230?1:-1)*0,p[1],1]),-z,z,{ch:5})};
    add('c_lanterna','lente',J(lt(48,0)),30);add('c_lanterna__fundo','preto_fosco',placa([P(138,476),P(152,480),P(154,545),P(139,543)].map(p=>[p[0],p[1],1]),-56,56,{ch:2}),36);
    const b=[-176,690,0];add('c_lanterna__lampada','vidro',J(torno(b,[-1,-.1,0],[[7,-10],[7,2],[10,10],[10,18],[7,24],[0,26]],18)),40);
    [['lanterna',5],['terra',0],['freio',-5]].forEach(([n,z])=>pn('lanterna.'+n,[-146,706,z],'R8',[[-128,710,z*1.2+4]]))}
  const seta=(id,p,s,mat,lente,dx)=>{/* corpo na ponta da haste; dx: para onde a lente aponta */
    const c=contorno([[-30,-14,1],[-20,-29,1],[16,-29,1],[34,-4,1],[22,25,1],[-18,30,1],[-30,14,1]],8),k=c.length,em=(q,x)=>[p[0]+dx*x,p[1]+q[1],p[2]+q[0]*s*.9];
    add('c_'+id,mat,J(cil([p[0]-dx*6,p[1],p[2]-s*52],[p[0]-dx*10,p[1],p[2]-s*14],11,18),grade((a,b)=>{const q=c[Math.round(b*k)%k],r=Math.cos(a*Math.PI/2)**.7;return em([q[0]*r,q[1]*r],-26*Math.sin(a*Math.PI/2))},7,k)),40);
    add('c_'+id+'__lente',lente,grade((a,b)=>{const q=c[Math.round(b*k)%k],r=Math.cos(a*Math.PI/2)**.5;return em([q[0]*r*.97,q[1]*r*.97],10*Math.sin(a*Math.PI/2)+.5)},6,k),40);
    return [p[0]-dx*10,p[1],p[2]-s*50]};
  for(const s of LD){const l=s>0?'dir':'esq',L=s>0?'D':'E';
    const a=seta('seta_diant_'+l,[1046,698,164*s],s,'preto','ambar',1),b=seta('seta_tras_'+l,[-124,640,142*s],s,'preto','ambar',-1);
    con('con_seta_diant_'+l,[1008,s>0?668:676,86*s],[.5,.1,s],{mat:'borracha',L:24,h:s>0?[998,650,68]:[1022,676,-56]});ch.liga('con_seta_diant_'+l+'.h',s>0?'N1':'FE').no('SD'+L,[1030,692,106*s]).liga('con_seta_diant_'+l+'.c','SD'+L);
    pn('seta_diant_'+l+'.mais',soma(a,[0,2.5,0]),'SD'+L,[[1036,700,110*s]]);pn('seta_diant_'+l+'.terra',soma(a,[0,-2.5,0]),'SD'+L,[[1036,695,110*s]]);
    con('con_seta_tras_'+l,[14,700,(s>0?66:62)*s],[-1,-.15,.12*s],{mat:'borracha',L:24,h:s>0?[44,704,60]:[44,706,-56]});if(s<0)ch.liga('con_seta_tras_esq.h','R7',[[52,712,-10]]);else ch.liga('con_seta_tras_dir.h','R7',[[52,710,50]]);
    ch.no('ST'+L,[-76,664,62*s]).liga('con_seta_tras_'+l+'.c','ST'+L,[[-40,686,52*s]]);
    pn('seta_tras_'+l+'.mais',soma(b,[0,2.5,0]),'ST'+L,[[-100,654,84*s]]);pn('seta_tras_'+l+'.terra',soma(b,[0,-2.5,0]),'ST'+L,[[-100,649,84*s]])}
  /* ================= Frente: três conectores no suporte atrás do farol ================= */
  for(const [id,p,c] of [['con_guidao',[996,704,14],[990,738,2]],['con_ignicao',[1020,706,40],[1012,742,40]],['con_painel',[1040,704,68],[1030,744,60]]]){con(id,p,[-.12,1,0],{cima:[1,0,0],mat:id==='con_guidao'?'preto_fosco':'leitoso',c,h:[p[0]-2,672,p[2]+4]});ch.liga(id+'.h',p[2]>40?'N1':'F0')}
  ch.liga('con_guidao.c','G1').liga('con_painel.c','PN').no('CH',[1002,786,62]).liga('con_ignicao.c','CH');
  con('con_freio_diant',[972,676,66],[-.2,1,0],{cima:[1,0,0],mat:'borracha',L:22,h:[978,650,60],c:[966,712,64]});ch.liga('con_freio_diant.h','N1').no('H4',[873,858,90]).no('H5',[857,912,146]).liga('con_freio_diant.c','H4',[[946,762,50],[915,808,44],[893,826,48]]).liga('H4','H5');
  /* farol */
  {const ax=uni([.985,-.17,0]),b=[1086,765,0],e=eixos(ax),f=leva(b,e),fr=(s,t)=>{const a=t*2*Math.PI,r=mix(.32,1,Math.sin(s*Math.PI/2)),y=Math.sin(a),z=Math.cos(a),k=(Math.abs(y)**3+Math.abs(z)**3)**(-1/3);return f([58*(1-Math.cos(s*Math.PI/2)),y*k*48*r,z*k*80*r])};
    add('c_farol__refletor','cromado',grade(fr,12,40),40);
    add('c_farol__lente','vidro',grade((s,t)=>{const p=fr(1,t),c=f([74,0,0]);return p.map((v,i)=>mix(v,c[i]+(i===0?0:0),1-s)).map((v,i)=>v+(ax[i]*10*(1-s*s)))},8,40),60);
    add('c_farol','preto_fosco',J(torno(f([-16,0,0]),ax,[[0,0],[15,0],[24,5],[27,14],[27,18]],32)),40);
    add('c_farol__lampada','vidro',torno(f([2,0,0]),ax,[[8,0],[8,22],[6,28],[0,30]],20),40);
    con('con_farol',f([-26,0,0]),ax,{L:20,h:[1050,752,16]});ch.no('FR',[1064,700,40]).liga('con_farol.h','FR',[[1052,728,34]]).liga('FR','N1',[[1040,668,56],[1020,650,58]])}
  /* painel e interruptor de ignição */
  {const c=[985,866,0],e=eixos([-.56,.83,0],[.83,.56,0]),f=leva(c,e),bo=contorno([[-42,-58],[-20,-78],[24,-76],[42,-50],[42,50],[24,76],[-20,78],[-42,58]],10);
    add('c_painel','preto_fosco',placa(bo,-13,4,{ch:4,passo:12}).move(q=>f([q[2],q[0],q[1]])),38);
    add('c_painel__mostrador','leitoso',placa(bo.map(q=>[q[0]*.82,q[1]*.82]),4,5.4,{ch:.4,passo:12}).move(q=>f([q[2],q[0],q[1]])),38);
    add('c_painel__ponteiro','vermelho',J(caixa([7,6,-14],[1.4,30,2.4],.3),torno([7,-8,-14],[1,0,0],[[0,2],[5,2],[5,0]],16)).move(f),38);
    const lz=[['luz_injecao',22,42,'ambar'],['luz_neutro',4,46,'verde'],['luz_farol_alto',-14,44,'azul'],['luz_reserva',22,-48,'ambar'],['luz_setas',-24,8,'verde'],['luz_painel',-6,-46,'leitoso']];
    ch.no('PI',f([-24,4,0])).liga('PN','PI');
    for(const [id,u,s,cor] of lz){add('c_'+id,cor,J(torno(f([-2,u,s]),e[0],[[0,9.5],[4.5,9],[5.5,7],[5.5,-4],[4,-6],[4,-16],[0,-16]],18)),40);
      const l=dados.componentes.find(x=>x.id===id).pinos;l.forEach((n,i)=>pn(id+'.'+n,f([-19,u+(i?-2:2),s]),'PI',[f([-26,u*.8+(i?-2:2),s*.7])]))}
    ch.no('e_painel_pt_1',f([-26,10,12])).no('e_painel_pt_2',f([-27,16,-4])).no('e_painel_vd',f([-25,-14,-10]));for(const k of ['e_painel_pt_1','e_painel_pt_2','e_painel_vd']){pontas[k]=2;ch.liga(k,'PI')}
    const k=f([-2,-14,62]);k[2]=64;const kk=soma(k,[-14,-6,0]);
    add('c_interruptor_ignicao','preto_fosco',torno(kk,e[0],[[0,-46],[13,-46],[15,-44],[15,-6],[17,-4],[17,4],[14,6]],28),36);add('c_interruptor_ignicao__chave','zinco',J(torno(kk,e[0],[[13.6,4],[13.6,7],[0,7]],28),caixa([22,0,0],[32,2.4,14],.8).move(leva(kk,e))),36);
    const b=q=>leva(kk,e)(q);[['bat1',3,3],['vo1',3,-3],['bat2',-3,3],['vo2',-3,-3]].forEach(([n,u,s])=>pn('interruptor_ignicao.'+n,b([-46,u,s]),'CH',[b([-58,u,s])]))}
  /* comandos do guidão */
  {const c=[836,957,-230];add('c_comutador_farol','preto_fosco',J(torno([836,957,-216],[0,0,-1],[[11,0],[19,0],[21,3],[21,26],[19,29],[11,29]],30),caixa([820,966,-230],[20,26,26],4)),38);
    add('c_comutador_farol__botao','prata',caixa([808,978,-230],[8,9,15],1.6));add('c_interruptor_setas','prata',J(caixa([807,964,-230],[9,7,17],1.6),caixa([802,964,-230],[6,10,6],1.2)));add('c_interruptor_buzina','ambar',J(caixa([807,951,-230],[8,9,15],2)));
    ch.no('CG',[836,930,-206]).liga('G5','CG',[[846,928,-178]]);
    [['comutador_farol',['hl','lo','hi'],977],['interruptor_setas',['w','r','l'],964],['interruptor_buzina',['bat','ho'],951]].forEach(([id,l,y])=>l.forEach((n,i)=>pn(id+'.'+n,[813,y+(i-1)*2.6,-230+(i-1)*3.4],'CG',[[823,y*.6+932*.4+i*2,-226+(i-1)*3],[832,938,-218+(i-1)*2]])));
    add('c_interruptor_freio_diant','preto_fosco',J(caixa([862,945,197],[24,11,15],1.6),cil([874,945,197],[880,945,198],2.4,8)),36);ch.no('FD',[848,928,182]).liga('H5','FD');
    pn('interruptor_freio_diant.entrada',[850,945,194],'FD',[[844,940,192]]);pn('interruptor_freio_diant.saida',[850,945,200],'FD',[[844,940,197]])}
  /* buzina */
  {const c=[930,470,-34],d=uni([.72,.05,-.7]),e=eixos(d),f=leva(c,e);add('c_buzina','preto_fosco',J(torno(c,d,[[0,-20],[14,-20],[15,-10],[34,-6],[40,-2],[40,2],[36,5],[0,5]],40)),36);add('c_buzina__tampa','aco',torno(c,d,[[30,5],[30,7],[20,10],[10,8],[0,10]],36),36);
    add('c_buzina__suporte','preto',J(tubo([f([-18,0,0]),f([-26,24,0]),[908,512,-20],[906,528,-14]],4,{lados:8}),parafuso([905,528,-18],[0,0,-1],5,4)),36);add('c_buzina__terminais','metal',J(LD.map(s=>caixa([-14,24,9*s],[.9,14,6],.2).move(f))));
    ch.no('BZ',[900,560,20]).liga('BZ','N3');pn('buzina.mais',f([-14,31,9]),'BZ',[f([-14,44,8]),[896,530,-20],[900,545,0]]);pn('buzina.menos',f([-14,31,-9]),'BZ',[f([-14,46,-6]),[902,532,-18],[904,548,0]])}
  ch.liga('con_guidao.h','N2',[[975,650,40]]);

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
  return {pecas:out,motor:mot,fios:{fios,emendas,pinos,capas:ch.capas()}};
}
const R=p=>[...p];
const e_neg=(a,b)=>sub(b,a);
/* Fios que chegam no conector pelo lado da peça, e não pelo do chicote */
const LADO_C=new Set(['f_alternador_terra','f_neutro','f_o2_sensor','f_buzina_botao','f_freio_tras_a']);
