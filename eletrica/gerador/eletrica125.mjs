// Parte elétrica da Biz 125 ES (2009 e 2010): componentes (c_), conectores (x_) e o caminho de cada fio (fios.json).
// Lugares: figuras do manual, p. 1-19 a 1-31, 6-6, 6-9, 6-45, 6-47, 16-2, 16-7, 16-12, 18-2 e 19-11. Medidas a olho por essas figuras. Quem liga em quem vem do dados.json do eletricista.
import {readFileSync} from 'fs';
import {tubo,cil,torno,placa,caixa,grade,contorno,parafuso,mix,soma,sub,uni} from '../../carenagens/gerador/geo.mjs';
import {J,LD} from './comum.mjs';
import {abreMoto,leve} from './pronta.mjs';
import {motor} from './fundo125.mjs';
import {abreKit,eixos,leva,Yc,Zc} from './kit.mjs';
const dados=JSON.parse(readFileSync(new URL('../biz125/dados.json',import.meta.url),'utf8'));
export function eletrica125(){
  const {add,ch,con,pn,sem,emenda,tronco,fusivel,bateria,terra,rele,regulador,modulo,bobina,inclinacao,buzina,freioTras,luz,fecha}=abreKit(dados,['f_o2_sensor','f_freio_tras_a']);
  /* Peças que a moto das Carenagens já tem */
  const moto=abreMoto('carenagens/biz125-2006.js'),pega=(de,id,mat,erro=.3,a=36)=>{const p=moto.find(p=>p.id===de);if(!p)throw new Error('sem peça '+de);add('c_'+id,mat,leve(p.m,erro),a)};
  /* ================= Tronco: da frente, pelo lado direito da viga, até a lanterna ================= */
  const N={F0:[992,726,46],F1:[972,672,48],F2:[938,600,46],F3:[880,522,44],F4:[815,466,42],F5:[745,440,40],F6:[680,428,38],F7:[610,434,38],F8:[552,452,48],F9:[502,486,74],A0:[464,512,111],A1:[430,540,119],A2:[350,586,119],A3:[290,612,119],A4:[205,652,118],A5:[146,695,103],T1:[60,718,84],T2:[-30,730,74],T3:[-110,700,40],
    L0:[988,612,0],L1:[994,664,-62]};
  for(const k in N)ch.no(k,N[k]);
  tronco('F0','F1','F2','F3','F4','F5','F6','F7','F8','F9','A0','A1','A2','A3','A4','A5');tronco('T1','T2');ch.liga('T2','T3',[[-80,716,62]]);
  ch.liga('F1','L0',[[972,640,42],[982,618,22]]).liga('L0','L1');
  sem('F1','F2',['e_vm','e_vmbr','e_pt_1','e_pt_2','e_vd_1','e_vd_2']);sem('F2','F3',['e_am','e_ac','e_vcvm']);
  sem('F6','F7',['e_amvm','e_vdbr_1']);sem('F8','F9',['e_vdbr_2','e_ptaz_3']);sem('A0','A1',['e_ptaz_2','e_vdam']);sem('A1','A2',['e_ptaz_1','e_vdpt']);sem('A3','A4',['e_vd_3','e_vd_4']);sem('T1','T2',['e_vd_5']);
  /* ================= Frente: bateria, relé de partida, regulador, chave, fusível, buzina ================= */
  const B=bateria([1062,700,0],[71,92,114],-1,-1);/* positivo no lado esquerdo */
  const RP=[985,772,-74],rp=rele('rele_partida',RP,[0,-1,.1],[1,0,0],[40,32,40]);
  add('c_rele_partida__terminais','metal',J([[14,-10],[14,10]].map(([u,s])=>J(cil(rp([-20,u-6,s]),rp([-31,u-6,s]),4,14),torno(rp([-26,u-6,s]),uni(sub(rp([-1,0,0]),rp([0,0,0]))),[[3,0],[7,0],[7,3],[3,3]],16)))));
  add('c_rele_partida__suporte','preto',caixa([985,776,-38],[18,5,32],1),36);
  con('con_rele_partida',rp([30,0,0]),[0,1,-.1],{cima:[1,0,0],mat:'vermelho',L:20,h:[990,716,-78],c:rp([12,0,0])});tronco('con_rele_partida.h','L1');
  add('c_fusivel_principal','vermelho',J(caixa(rp([8,19,0]),[8,15,17],1),caixa(rp([8,22,0]),[5,18,19],.6)),36);
  pn('fusivel_principal.entrada',rp([4,14,-4]),'con_rele_partida.c');pn('fusivel_principal.saida_chave',rp([10,14,4]),'con_rele_partida.c');pn('fusivel_principal.saida_carga',rp([10,14,-4]),'con_rele_partida.c');
  pn('rele_partida.bobina_mais',rp([14,-4,4]),'con_rele_partida.c');pn('rele_partida.bobina_comando',rp([14,-4,-4]),'con_rele_partida.c');
  /* cabos grossos: cada um no seu caminho */
  const grosso=(a,b,pa,pb,via)=>{ch.no(a,via[0]).no(b,via[via.length-1]).liga(a,b,via.slice(1,-1));return [a,b]};
  grosso('G1','G2',0,0,[[1012,768,-50],[1002,800,-66]]);pn('bateria.mais',B(1),'G1',[[1024,762,-40]]);pn('rele_partida.bateria',rp([-31,8,-10]),'G2');
  grosso('G3','G4',0,0,[[966,812,-86],[950,770,-80],[948,700,-56],[920,623.7,-40],[839,532,-36],[791,504,-34],[741,492,-28],[717,496,2],[697,472,36],[687,442,58],[677,422,54]]);pn('rele_partida.motor',rp([-31,8,10]),'G3',[[978,816,-84]]);pn('motor_partida.mais',[665,414,18],'G4',[[669,420,34]]);add('c_motor_partida__terminal','metal',J(torno([657,403,18],uni([.6,1,0]),[[7,0],[7,5],[3,5],[3,13],[0,13]],18)));
  grosso('G5','G6',0,0,[[1012,764,52],[992,744,62],[972,700,62],[948,640,60],[874,546,58],[803,486,56],[739,466,54],[685,452,56],[655,428,60]]);pn('bateria.menos',B(-1),'G5',[[1026,762,42]]);
  {const f=terra('terra_motor',[633,406,56],[0,.15,1],Yc,1,[.9],placa([[621,394],[647,394],[647,420],[621,420]],50,55,{ch:2}));pn('terra_motor.cabo',f(0),'G6',[f(0,10)])}
  {const R=regulador('regulador_retificador',[1000,736,97],[.55,.1,.83],Yc);add('c_regulador_retificador__suporte','preto',placa([[974,704],[992,704],[1006,772],[980,772]],69,73,{ch:1}),36);
    con('con_regulador',R([-4,-46,0]),[0,1,0],{cima:Zc,mat:'leitoso',h:[1000,664,74]});tronco('con_regulador.h','F1')}
  /* chave: o miolo sai no protetor de pernas, do lado direito */
  {const K=[906.5,813.8,84],d=uni([-.82,-.47,.33]),c=soma(K,d,-26),e=eixos(d),f=leva(c,e);
    add('c_interruptor_ignicao','preto_fosco',torno(c,d,[[0,-46],[13,-46],[16,-44],[16,-6],[18,-4],[18,16],[0,16]],28),36);pega('chave','interruptor_ignicao__miolo','zinco',.15);add('c_interruptor_ignicao__chave','zinco',J(caixa([40,0,0],[32,2.4,14],.8).move(f)),36);
    con('con_ignicao',[1000,786,36],[-.5,.8,.2],{cima:Zc,mat:'leitoso',h:[1000,752,40],c:[978,796,42]});tronco('con_ignicao.h','F0');ch.no('CH',f([-60,0,0]));ch.liga('con_ignicao.c','CH',[[984,826,46]]);
    [['bat1',4,4],['vo1',4,-4],['bat2',-4,4],['vo2',-4,-4]].forEach(([n,u,s])=>pn('interruptor_ignicao.'+n,f([-46,u,s]),'CH',[f([-56,u,s])]))}
  {const c=[1032,814,2],g=fusivel('fusivel_secundario',c,'fusivel2',Yc,[1,0,0]);add('c_fusivel_secundario__suporte','preto_fosco',caixa([1019,808,2],[10,26,22],1.5));ch.no('FS',[1026,776,36]);tronco('FS','F0');pn('fusivel_secundario.entrada',g(1),'FS',[[1034,786,8]]);pn('fusivel_secundario.saida',g(-1),'FS',[[1034,785,0]])}
  {const f=buzina([1046,648,104],uni([.75,-.05,.66]));add('c_buzina__suporte','preto',J(tubo([f([-18,0,0]),f([-30,10,0]),[1006,690,80]],4,{lados:8})),36);ch.no('BZ',[996,668,98]);tronco('BZ','F1');pn('buzina.mais',f([-14,31,9]),'BZ',[f([-18,40,8])]);pn('buzina.menos',f([-14,31,-9]),'BZ',[f([-18,40,-6])])}
  {const f=terra('terra_chassi',[958,742,30],[0,0,1],Yc,4,[.4,0,-.4,-.8].map(a=>a+Math.PI-.4),placa([[944,730],[972,730],[972,756],[944,756]],24,29,{ch:2}));[0,1,2,3].forEach(i=>pn('terra_chassi.t'+(i+1),f(i),'F1',[f(i,8),[962+i*2,702,44]]))}
  /* os dois conectores de 9 vias que sobem para o guidão, do lado esquerdo, abaixo da bateria */
  con('con_guidao_branco',[1004,660,-88],[-.35,1,0],{cima:Zc,mat:'branco',h:[1010,632,-78],c:[986,712,-98]});con('con_guidao_preto',[1026,664,-104],[-.35,1,0],{cima:Zc,h:[1026,634,-86],c:[996,716,-108]});
  tronco('con_guidao_branco.h','L1');tronco('con_guidao_preto.h','L1');
  /* setas da frente: a lente da tampa dianteira */
  for(const s of LD){const l=s>0?'dir':'esq',k=s>0?'d':'e',em=p=>[p[0],p[1],p[2]*s];
    pega('r_pisca_lente_'+k,'seta_diant_'+l,'ambar');pega('r_pisca_fundo_'+k,`seta_diant_${l}__concha`,'preto_fosco',.4);pega('r_pisca_borda_'+k,`seta_diant_${l}__borda`,'preto_fosco',.3);pega('r_pisca_lampada_'+k,`seta_diant_${l}__lampada`,'vidro',.2);
    const t=em([1050,741,108]),S='SD'+l;add(`c_seta_diant_${l}__soquete`,'preto_fosco',torno(em([1060,744,118]),em(uni([-.75,-.2,-.6])),[[0,-4],[8,-4],[8,10],[5,13],[0,13]],18),36);ch.no(S,em(s>0?[1068,722,88]:[1034,722,84]));for(const [n,q] of [['mais',3],['terra',-3]])pn(`seta_diant_${l}.${n}`,[t[0],t[1]+q,t[2]],S,[[t[0]-8,t[1]+q-2,t[2]-4*s]]);
    if(s>0){con('con_seta_dir',[1068,690,78],[-.1,1,.1],{cima:Zc,mat:'leitoso',L:20,h:[1044,664,70],c:[1068,712,82]});tronco('con_seta_dir.h','F1')}
    else{con('con_seta_esq',[1050,696,-106],[-.1,1,-.1],{cima:Zc,L:20,h:[1046,672,-107],c:[1048,718,-102]});ch.no('SE',[966,734,-110]);tronco('con_seta_esq.h','SE',)}
    tronco(s>0?'con_seta_dir.c':'con_seta_esq.c',S)}
  /* ================= Guidão ================= */
  const H={H0:[950,752,-106],H1:[934,826,-74],H2:[930,884,-46],H3:[920,934,-44],PN:[902,972,-14],HE:[890,968,-96],HD:[886,964,84]};for(const k in H)ch.no(k,H[k]);
  tronco('con_guidao_branco.c','H0');tronco('con_guidao_preto.c','H0');tronco('SE','H0','H1','H2','H3','PN');tronco('PN','HE');tronco('PN','HD');
  const emE=(id,p,mat)=>{con(id,p,[-.75,0,-.66],{cima:Yc,mat,L:18,h:soma(p,[16,-4,16])});tronco(id+'.h','HE')};
  {const e=eixos(uni([-51,65,0]),[1,0,0]),c=[850,1012,0],f=leva(c,e),bo=contorno([[62,0],[54,-34],[22,-78],[-14,-96],[-44,-58],[-56,0],[-44,58],[-14,96],[22,78],[54,34]],12);
    add('c_painel','preto_fosco',placa(bo,-22,2,{ch:5,passo:12}).move(q=>f([q[2],q[0],q[1]])),38);
    add('c_painel__mostrador','leitoso',placa(bo.map(q=>[q[0]*.86,q[1]*.86]),2,3.2,{ch:.4,passo:12}).move(q=>f([q[2],q[0],q[1]])),38);
    add('c_painel__velocimetro','preto_fosco',torno(f([3.4,2,22]),e[0],[[40,0],[42,0],[42,1.4],[40,1.4],[40,0]],40),30);
    add('c_painel__ponteiro','vermelho',J(caixa([6,14,34],[1.4,2.4,34],.3),torno([5,2,22],[1,0,0],[[0,3],[5,3],[5,0]],16)).move(f),38);
    add('c_medidor_combustivel','preto_fosco',torno(f([-24,-14,-46]),e[0],[[0,0],[17,0],[17,28],[19,28],[19,29.5],[0,29.5]],30),36);add('c_medidor_combustivel__ponteiro','ambar',J(caixa([7,-8,-46],[1.4,20,2.2],.3),torno([6.4,-16,-46],[1,0,0],[[0,2.4],[3.6,2.4],[3.6,0]],14)).move(f),38);
    ch.no('PI',f([-46,2,4]));tronco('PN','PI');
    const pinosDe=(id,l,u,s)=>l.forEach((n,i)=>pn(id+'.'+n,f([-34,u+(i?-2.2:2.2),s]),'PI',[f([-42,u*.8+(i?-2:2),s*.72])]));
    for(const [id,u,s,cor,l,p=''] of [['luz_injecao',32,50,'ambar',['mais','comando']],['luz_seta_esq',8,70,'verde',['mais','terra']],['luz_neutro',34,-42,'verde',['comando','mais']],['luz_farol_alto',12,-68,'azul',['mais','terra']],['luz_seta_dir',-12,-78,'verde',['mais','terra']],['luz_painel',40,8,'vidro',['mais','terra']],['luz_painel',-38,-2,'vidro',['mais2','terra2'],'__2']]){
      luz(id,f,e[0],u,s,cor,p);add('c_'+id+(p||'')+'__soquete','borracha',torno(f([-34,u,s]),e[0],[[0,0],[7,0],[7,12],[5,14]],16),40);pinosDe(id,l,u,s)}
    [['mais',5],['sinal',0],['terra',-5]].forEach(([n,k])=>pn('medidor_combustivel.'+n,f([-25,-14+k,-46]),'PI',[f([-40,-12+k,-34])]));
    emenda('PI',[['e_painel_pt',f([-40,14,14])],['e_painel_vd',f([-41,-10,18])],['e_painel_ac',f([-40,-6,-14])],['e_painel_lr',f([-41,10,30])],['e_painel_am',f([-41,22,-6])],['e_painel_az',f([-41,18,-24])],['e_painel_vcvm',f([-41,2,-30])]]);
    const rs=rele('rele_setas',[902,1010,-44],[-.35,-.9,0],[1,0,0],[30,30,24]);con('con_rele_setas',rs([24,0,0]),[.35,.9,0],{cima:[1,0,0],mat:'leitoso',L:16,h:[902,964,-40]});tronco('con_rele_setas.h','PN')}
  emE('con_comutador',[890,1010,-134],'leitoso');emE('con_int_setas',[886,990,-138],'vermelho');emE('con_int_buzina',[884,970,-136],'preto_fosco');
  /* teclas na tampa de trás do guidão */
  {const tecla=(id,y,z,cor,larg)=>{add('c_'+id,'preto_fosco',caixa([826,y,z],[24,15,26],2),38);add('c_'+id+'__tecla',cor,caixa([809,y,z],[9,9,larg],1.6),40)};
    tecla('comutador_farol',1006,-172,'prata',17);tecla('interruptor_setas',989,-172,'prata',17);tecla('interruptor_buzina',972,-172,'ambar',14);tecla('interruptor_partida',984,172,'ambar',15);
    /* cada interruptor tem o chicote dele até o conector */
    }
  con('con_int_partida',[888,972,136],[-.75,0,.66],{cima:Yc,mat:'leitoso',L:18,h:[904,966,118]});tronco('con_int_partida.h','HD');
  con('con_freio_diant',[894,1008,132],[-.3,0,1],{cima:Yc,mat:'borracha',L:20,h:[900,996,108],c:[888,1006,160]});tronco('con_freio_diant.h','HD');
  add('c_interruptor_freio_diant','preto_fosco',J(caixa([876,968,196],[24,11,15],1.6),cil([888,968,196],[894,968,197],2.4,8)),36);ch.no('FD',[872,992,182]);tronco('con_freio_diant.c','FD');pn('interruptor_freio_diant.entrada',[864,968,193],'FD',[[860,976,190]]);pn('interruptor_freio_diant.saida',[864,968,199],'FD',[[860,976,194]]);
  /* cabos curtos dos interruptores: vêm com eles, do conector até a tecla */
  add('c_comutador_farol__cabo','preto_fosco',tubo([[876,1010,-146],[862,1010,-160],[838,1006,-170]],3.4,{lados:8}),40);add('c_interruptor_setas__cabo','preto_fosco',tubo([[872,990,-150],[858,990,-162],[838,989,-170]],3.4,{lados:8}),40);add('c_interruptor_buzina__cabo','preto_fosco',tubo([[870,970,-148],[858,971,-160],[838,972,-170]],3.4,{lados:8}),40);add('c_interruptor_partida__cabo','preto_fosco',tubo([[874,973,148],[860,980,160],[838,984,170]],3.4,{lados:8}),40);
  /* farol: lente e refletor na tampa da frente */
  {pega('r_farol_lente','farol__lente','vidro',.2);pega('r_farol_refletor','farol__refletor','cromado',.7);pega('r_farol_lampada','farol__lampada','vidro',.2);
    add('c_farol','preto_fosco',torno([952,968,0],[1,0,0],[[0,0],[15,0],[22,4],[24,12],[24,18]],30),40);
    con('con_farol',[928,930,42],[.15,1,0],{cima:[1,0,0],mat:'branco',L:20,h:[920,908,44],c:[930,954,34]});ch.liga('con_farol.h','H3',[[904,908,42],[888,918,24],[886,926,-6],[898,930,-28]]);
    [['alto',5,5],['baixo',5,-5],['terra',-5,0]].forEach(([n,y,z])=>pn('farol.'+n,[952,968+y,z],'con_farol.c',[[941,966+y,z+8]]))}
  /* ================= Módulo, relé de carga e diagnóstico, atrás do porta-objetos ================= */
  modulo('ecm',[246,578,118],[1,-.32,0],Zc);con('con_ecm',[303,560,118],[-1,.32,0],{cima:Zc,passo:3.7,L:24,h:[336,552,118]});tronco('con_ecm.h','A2');
  add('c_ecm__suporte','borracha',caixa([240,592,104],[30,76,5],1.5),36);
  /* do lado de dentro do tubo direito, no vão entre os tubos (fotos das p. 6-47 e 16-12); medida estimada */
  rele('rele_carga',[298,580,56],[-1,.25,0],Yc,[26,30,24]);add('c_rele_carga__suporte','preto',caixa([298,598,76],[14,34,16],1),36);con('con_rele_carga',[321,574,56],[-1,.25,0],{cima:Yc,L:18,h:[348,562,60]});ch.liga('con_rele_carga.h','A2',[[360,549,78],[366,546,100],[364,560,116]]);
  add('c_dlc','vermelho',J(caixa([392,601,96],[24,20,22],2.5),caixa([407,600.6,96],[8,15,16],2)),36);con('con_dlc',[372,601.5,96],[1,0,0],{L:18,h:[352,606,104]});tronco('con_dlc.h','A2');
  /* ================= Motor: tudo sobe entre o motor de partida e o cilindro ================= */
  con('con_motor',[707,422,64],[-.1,-1,-.15],{cima:Zc,mat:'leitoso',h:[709,446,58],c:[703,404,54]});tronco('con_motor.h','F5');
  ch.no('MT',[561,374,-84]);ch.liga('con_motor.c','MT',[[699,388,40],[695,380,10],[693,380,-24],[689,388,-60],[669,408,-86],[625,408,-92],[585,392,-90]]);
  pn('alternador.carga',[568,344,-97],'MT',[[565,362,-96]]);pn('alternador.terra',[571,343,-97],'MT',[[569,362,-98]]);pn('sensor_ckp.sinal_a',[595,337,-103],'MT',[[585,360,-104]]);pn('sensor_ckp.sinal_b',[599,337,-102],'MT',[[589,362,-104]]);
  pn('interruptor_neutro.sinal',[535,318,-72],'MT',[[537,336,-80]]);
  con('con_o2',[633,422,66],[.1,-1,0],{cima:Zc,mat:'leitoso',L:20,h:[631,444,54],c:[637,404,72]});tronco('con_o2.h','F7');ch.no('O2',[771,226,82]);ch.liga('con_o2.c','O2',[[659,378,74],[695,348,70],[717,292,66],[729,246,74]]);pn('sensor_oxigenio.sinal',[789,232,72],'O2',[[783,226,78]]);
  {const f=bobina([566,492,0],[1,-.12,0],Zc);add('c_bobina__suporte','preto',J(caixa([570,474,0],[34,8,46],1)),36);pn('bobina.mais',f([-30,0,8]),'F8',[f([-42,2,16]),[528,484,34]]);pn('bobina.comando',f([-30,0,-8]),'F8',[f([-40,4,-2]),[522,488,24]]);
    const a=f([44,0,0]);ch.no('V0',[771,374,88]).no('V1',[621,464,34]);ch.liga('V1','V0',[[665,458,64],[707,440,84],[745,412,92]]);pn('bobina.alta',a,'V1',[f([56,0,0]),[597,458,18]]);pn('vela.terminal',[781,342,84],'V0',[[777,358,88]])}
  con('con_injetor',[719,416,-22],[.55,-.1,.75],{cima:Yc,L:18,h:[705,424,-42]});ch.liga('con_injetor.h','F5',[[693,440,-36],[697,476,-20],[707,488,0],[715,476,24]]);
  con('con_sensores',[771,408,56],[0,.1,-1],{cima:Yc,L:20,h:[767,416,80]});ch.liga('con_sensores.h','F4',[[767,430,82],[775,454,64]]);
  con('con_eot',[707,208,-46],[0,.1,1],{cima:Yc,L:20,h:[703,214,-74]});ch.liga('con_eot.h','F6',[[693,246,-86],[689,306,-86],[687,360,-80],[683,406,-62],[681,450,-38],[677,472,-12],[673,472,12]]);
  inclinacao([486,454,-36],[1,0,0],Yc);add('c_sensor_inclinacao__suporte','zinco',J(caixa([474,452,-36],[3,22,70],.6),caixa([474,440,-10],[3,14,50],.6)),36);con('con_inclinacao',[486,488,-36],[0,-1,0],{cima:[1,0,0],mat:'cinza',L:18,h:[486,506,-18]});ch.liga('con_inclinacao.h','F9',[[492,496,20],[498,470,48]]);
  /* freio de trás */
  con('con_freio_tras',[466,422,92],[-.15,-1,.1],{cima:Zc,mat:'leitoso',L:20,h:[474,444,82],c:[460,400,96]});tronco('con_freio_tras.h','F9');ch.no('FT',[456,382,97]);tronco('con_freio_tras.c','FT');
  freioTras([454,372,98],[462,212,100]);pn('interruptor_freio_tras.entrada',[452.6,372,98],'FT');pn('interruptor_freio_tras.saida',[455.6,372,98],'FT');
  /* bomba e nível, no tanque */
  {const c=[62,694,0],f=leva(c,eixos(Yc,[1,0,0]));add('c_bomba_combustivel','leitoso',J(torno(c,Yc,[[0,8],[30,8],[36,6],[36,0],[20,-2],[20,-66],[17,-70],[0,-70]],36),caixa([12,12,10],[14,20,26],2.5).move(f)),36);add('c_bomba_combustivel__anel','zinco',torno(c,Yc,[[32,5],[32,8],[42,8],[42,2]],36),36);
    add('c_bomba_combustivel__saida','preto_fosco',J(torno(f([6,-12,-10]),Yc,[[0,0],[9,0],[9,8],[0,8]],18),tubo([f([12,-12,-10]),f([14,-6,-26]),f([12,16,-46])],5,{lados:12})),40);
    add('c_sensor_nivel','cobre',J(caixa([-40,-22,6],[22,3,22],.8),tubo([[-42,-24,6],[-46,-52,10],[-54,-86,14]],1.4,{lados:6}),caixa([-56,-98,14],[16,34,24],4)).move(f),36);
    con('con_bomba',f([16,36,14]),[-.9,-.1,-.1],{L:22,cima:Yc,mat:'branco',h:[126,712,30],c:f([12,20,10])});ch.liga('con_bomba.h','A5',[[150,716,50],[152,714,80]]);
    [['bomba_combustivel.mais',4,3],['bomba_combustivel.comando',4,-3],['sensor_nivel.sinal',-3,3],['sensor_nivel.terra',-3,-3]].forEach(([n,u,v])=>pn(n,f([9,8+u,6+v]),'con_bomba.c'))}
  /* ================= Traseira ================= */
  con('con_traseiro',[104,714,92],[-1,.24,-.06],{cima:Zc,mat:'leitoso',h:[130,706,97],c:[74,720,88]});tronco('con_traseiro.h','A5');tronco('con_traseiro.c','T1');
  pega('r_lanterna_lente','lanterna','lente');pega('r_lanterna_fundo','lanterna__fundo','preto_fosco',.6);{const b=[-176,716,0];add('c_lanterna__lampada','vidro',torno(b,[-1,-.1,0],[[7,-12],[7,2],[9,8],[9,16],[6,22],[0,24]],18),40);[['lanterna',5],['terra',0],['freio',-5]].forEach(([n,z])=>pn('lanterna.'+n,[-163,716,z],'T3',[[-150,712,z*1.2+8]]))}
  for(const s of LD){const l=s>0?'dir':'esq',k=s>0?'d':'e';
    pega('r_lanterna_pisca_'+k,'seta_tras_'+l,'ambar');pega('r_lanterna_pisca_fundo_'+k,`seta_tras_${l}__concha`,'preto_fosco',.5);pega('r_lanterna_pisca_lampada_'+k,`seta_tras_${l}__lampada`,'vidro',.2);
    const t=[-140,711,74*s];add(`c_seta_tras_${l}__soquete`,'preto_fosco',torno([-146,711,80*s],uni([.6,0,-.8*s]),[[0,-3],[8,-3],[8,6],[5,9],[0,9]],18),36);
    const no='ST'+l;ch.no(no,s>0?[-96,704,58]:[-104,706,-46]);if(s>0)tronco(no,'T2');else ch.liga(no,'T3',[[-108,704,-10]]);pn(`seta_tras_${l}.mais`,[t[0],t[1]+2.5,t[2]],no,[[t[0]+8,t[1],t[2]-6*s]]);pn(`seta_tras_${l}.terra`,[t[0],t[1]-2.5,t[2]],no,[[t[0]+8,t[1]-5,t[2]-6*s]])}
  /* ================= Peças que já existem no modelo do motor ================= */
  const mot=motor({estator:['c_alternador','cobre'],gerador_pulsos:['c_sensor_ckp','preto'],chicote_alternador:['c_alternador__saida','borracha'],motor_partida:['c_motor_partida','fundido'],vela:['c_vela','leitoso'],cachimbo:['c_vela__cachimbo','borracha'],sensor_oxigenio:['c_sensor_oxigenio','aco'],sensor_temperatura:['c_sensor_eot','aco'],interruptor_neutro:['c_interruptor_neutro','preto'],unidade_sensores:['c_unidade_sensores','preto'],injetor:['c_injetor','preto']});
  const gr=new Set(dados.fios.filter(f=>f.grosso).map(f=>f.id));
  return fecha(mot,f=>f.id==='f_cabo_vela'?3.5:gr.has(f.id)?3.1:1.1);
}
