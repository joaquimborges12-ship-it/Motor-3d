// Parte elétrica da Bros 160 CBS (2025): componentes (c_), conectores (x_) e o caminho de cada fio (fios.json).
// Lugares: figuras do manual, p. 1-18 a 1-34, 4-3, 4-33 e 4-51. Medidas a olho por essas figuras. Quem liga em quem vem do dados.json do eletricista.
import {readFileSync} from 'fs';
import {tubo,cil,torno,placa,caixa,soma,uni,Malha} from '../../carenagens/gerador/geo.mjs';
import {J,LD} from './comum.mjs';
import {motor} from './fundo160.mjs';
import {abreMoto,leve} from './pronta.mjs';
import {abreKit,eixos,leva,Yc,Zc} from './kit.mjs';
const dados=JSON.parse(readFileSync(new URL('../bros160/dados.json',import.meta.url),'utf8')),Xc=[1,0,0];
export function eletrica160(){
  const {add,ch,con,pn,sem,emenda,tronco,bateria,terra,rele,regulador,modulo,bobina,inclinacao,buzina,freioTras,fecha}=abreKit(dados,['f_chave_fi_a','f_chave_sub_a','f_corta_mais_b','f_embreagem_b','f_embreagem_c','f_bomba_mais_b','f_bomba_comando_a','f_nivel_terra_a','f_nivel_sinal_a','f_o2_terra_a','f_o2_sinal_a','f_o2_aquece_mais_b','f_pt_placa_b','f_marcha1_a','f_marcha2_a','f_marcha3_a','f_marcha4_a','f_marcha5_a','f_comut_hl_b','f_comut_lo_a','f_comut_hi_a','f_buzina_mais_a','f_freio_tras_a']);
  /* Peças que as motos das Carenagens já têm. corta: fica só com os triângulos que passam no teste */
  const motos={},pega=(de,id,mat,erro=.3,arq='bros160-2025',corta=null)=>{const p=(motos[arq]??=abreMoto(`carenagens/${arq}.js`)).find(p=>p.id===de);if(!p)throw new Error('sem peça '+de);let m=p.m;if(corta){const n=new Malha();n.junta(m);n.t=m.t.filter(t=>corta(t.reduce((s,i)=>s+m.v[i][1],0)/3));m=n}add('c_'+id,mat,leve(m,erro),36)};
  const nos=N=>{for(const k in N)ch.no(k,N[k])};
  /* ================= Tronco: de trás do painel, pelo lado esquerdo do quadro, até a rabeta ================= */
  nos({F0:[1098,950,-24],F1:[1026,922,-56],F2:[935,880,-54],F3:[880,824,-66],F4:[800,780,-74],F5:[720,738,-82],F6:[650,706,-92],F7:[590,688,-106],F8:[530,668,-104],F9:[470,654,-110],A1:[400,656,-108],A2:[330,670,-108],A3:[260,694,-108],A4:[190,720,-104],A5:[110,764,-102],A6:[30,806,-100],T1:[-34,838,-104],T2:[-92,896,-36]});
  ch.liga('F0','F1',[[1076,938,-50]]);tronco('F1','F2','F3','F4','F5','F6','F7','F8','F9','A1','A2','A3','A4','A5','A6','T1');ch.liga('T1','T2',[[-84,862,-90],[-104,884,-66]]);
  sem('F0','F1',['e_ac','e_lr','e_az','e_mr','e_vdam']);sem('F1','F2',['e_vd_frente','e_ptaz']);sem('F2','F3',['e_vd_carga']);sem('F3','F4',['e_vd_ecm','e_vd_painel']);sem('F4','F5',['e_vdbr_2','e_amvm']);
  sem('F5','F6',['e_ptbr','e_vdbr_1']);sem('F7','F8',['e_pt']);sem('A1','A2',['e_vdvm_1','e_vdvm_2']);sem('A6','T1',['e_vd_tras','e_vd_setas']);
  /* ================= Atrás da tampa lateral esquerda ================= */
  const B=bateria([374,606,-46],[62,106,113],1,-1,true);
  add('c_bateria__cinta','borracha',J(caixa([374,612,-78.4],[16,90,1.6],.4)),36);
  modulo('ecm',[469,588,-66],[0,1,0],Xc);con('con_ecm',[469,646,-66],[0,-1,0],{cima:Xc,passo:3.7,L:24,h:[470,662,-80]});tronco('con_ecm.h','F9');
  const RP=[284,584,-54],rp=rele('rele_partida',RP,Yc,Xc,[40,32,40]);
  add('c_rele_partida__terminais','metal',J([-10,10].map(s=>J(cil(rp([-20,4,s]),rp([-31,4,s]),4,14),torno(rp([-26,4,s]),Yc,[[3,0],[7,0],[7,3],[3,3]],16)))));
  con('con_rele_partida',rp([30,0,0]),[0,-1,0],{cima:Xc,mat:'vermelho',L:20,h:[287,642,-70],c:rp([12,0,0])});ch.liga('con_rele_partida.h','A2',[[302,654,-92]]);
  add('c_fusivel_principal','vermelho',J(caixa(rp([8,0,-22]),[17,15,8],1),caixa(rp([8,0,-25]),[19,18,5],.6)),36);
  pn('fusivel_principal.entrada',rp([4,-4,-17]),'con_rele_partida.c');pn('fusivel_principal.saida_painel',rp([12,4,-17]),'con_rele_partida.c');pn('fusivel_principal.saida',rp([12,-4,-17]),'con_rele_partida.c');
  pn('rele_partida.bobina_mais',rp([14,-4,4]),'con_rele_partida.c');pn('rele_partida.bobina_comando',rp([14,4,4]),'con_rele_partida.c');
  /* caixa com quatro fusíveis e o diodo */
  add('c_fusivel_secundario__caixa','preto_fosco',J(caixa([266,664,-50],[66,25,16],2),caixa([266,664,-40],[58,20,8],1.5)),36);nos({CX:[266,674,-22],KX:[262,698,-60]});ch.liga('CX','KX',[[264,690,-34]]);ch.liga('KX','A3',[[261,699,-86]]);
  [['fusivel_secundario',242,'vermelho'],['fusivel_usb',254,'marrom'],['fusivel_fi',266,'vermelho'],['fusivel_painel',278,'marrom'],['diodo',290,'preto_fosco']].forEach(([id,x,cor])=>{add('c_'+id,cor,J(caixa([x,664,-61],[7,17,8],.8),caixa([x,664,-65.5],[6,18,3],.6)),36);pn(id+'.entrada',[x,668,-36],'CX',[[x,669,-30]]);pn(id+'.saida',[x,660,-36],'CX',[[x,661,-29]])});
  rele('rele_setas',[212,690,-56],[-.2,-1,0],Xc,[30,30,24]);con('con_rele_setas',[217,715,-56],[-.2,-1,0],{cima:Xc,L:16,h:[232,728,-54]});ch.liga('con_rele_setas.h','KX',[[250,718,-54]]);
  add('c_dlc','vermelho',J(caixa([420,688,-44],[22,18,20],2.5),caixa([406,688,-44],[8,14,15],2)),36);con('con_dlc',[439,688,-44],[-1,0,0],{L:18,h:[462,688,-46]});ch.liga('con_dlc.h','con_ecm.h',[[474,680,-54],[474,669,-66]]);
  {const R=regulador('regulador_retificador',[136,694,-116],[0,0,-1],Yc);con('con_regulador',R([-4,-46,0]),Yc,{cima:Zc,h:[148,614,-114]});ch.liga('con_regulador.h','A3',[[182,618,-116],[216,646,-114],[240,674,-112]])}
  /* cabos grossos: cada um no seu caminho */
  const grosso=(a,b,via)=>{ch.no(a,via[0]).no(b,via[via.length-1]).liga(a,b,via.slice(1,-1))};
  const bm=B(1),bn=B(-1);
  grosso('G1','G2',[[326,676,-34],[312,650,-24],[300,598,-14],[300,556,-24]]);pn('bateria.mais',bm,'G1');pn('rele_partida.bateria',rp([-31,4,10]),'G2');
  grosso('G3','G4',[[284,548,-70],[300,534,-66],[340,536,-58],[400,530,-58],[455,518,-60],[510,530,-54],[560,540,-46],[610,542,-34],[640,540,-18]]);pn('rele_partida.motor',rp([-31,4,-10]),'G3');pn('motor_partida.mais',[663.5,523,-10],'G4');add('c_motor_partida__terminal','metal',J(torno([669,508,-10],uni([-.35,1,0]),[[7,0],[7,5],[3,5],[3,16],[0,16]],18)));
  grosso('G5','G6',[[432,668,-62],[442,650,-54],[442,610,-52],[442,552,-52],[474,530,-46],[530,546,-36],[600,556,-14],[650,552,20],[686,540,44]]);pn('bateria.menos',bn,'G5');
  {const f=terra('terra_motor',[700,500,52],Zc,Yc,1,[.5],placa([[688,488],[712,488],[712,512],[688,512]],46,51,{ch:2}));pn('terra_motor.cabo',f(0),'G6',[f(0,10)])}
  /* ================= Debaixo do tanque ================= */
  {const f=bobina([866,750,-42],[-1,0,0],Zc);add('c_bobina__suporte','preto',caixa([872,770,-34],[36,16,8],1.5),36);
    ch.no('BO',[914,790,-56]);ch.liga('BO','F2',[[926,838,-56]]);pn('bobina.mais',f([-30,0,8]),'BO',[f([-42,4,8])]);pn('bobina.comando',f([-30,0,-8]),'BO',[f([-42,4,-8])]);
    ch.no('V0',f([64,0,0]));ch.no('V1',[738,692,66]);ch.liga('V0','V1',[[778,740,-4],[752,724,38]]);pn('bobina.alta',f([44,0,0]),'V0');pn('vela.terminal',[754,642,68],'V1',[[742,666,68]])}
  add('c_valvula_evap','preto_fosco',J(torno([736,710,-92],Xc,[[0,0],[11,0],[12,3],[12,30],[8,33],[8,38],[0,38]],24),cil([774,710,-92],[786,710,-92],4,12),cil([754,710,-92],[754,694,-92],4,12)),36);con('con_evap',[718,710,-92],Xc,{cima:Yc,L:18,h:[694,708,-96]});tronco('con_evap.h','F6');
  inclinacao([898,942,0],[1,0,0],Yc);add('c_sensor_inclinacao__suporte','zinco',caixa([886,934,0],[3,34,66],.6),36);con('con_inclinacao',[898,978,0],[0,-1,0],{cima:Xc,L:18,h:[894,996,-14]});ch.liga('con_inclinacao.h','F2',[[902,980,-40],[914,930,-56]]);
  {const f=terra('terra_chassi',[874,880,-44],[0,0,-1],Yc,4,[-.75,-.25,.25,.75].map(a=>a+Math.PI),placa([[860,866],[888,866],[888,894],[860,894]],-43,-20,{ch:2}));ch.no('TC',[868,840,-62]);tronco('TC','F4');tronco('TC','F3');[0,1,2,3].forEach(i=>pn('terra_chassi.t'+(i+1),f(i),'TC',[f(i,8)]))}
  {const f=buzina([1004,752,-58],uni([.55,0,-.84]));add('c_buzina__suporte','preto',tubo([f([-18,0,0]),f([-30,8,0]),[964,770,-14]],4,{lados:8}),36);ch.no('BZ',[972,806,-46]);ch.liga('BZ','F2',[[956,850,-50]]);pn('buzina.mais',f([-14,31,9]),'BZ',[f([-18,40,6])]);pn('buzina.menos',f([-14,31,-9]),'BZ',[f([-18,40,-4])])}
  con('con_o2',[862,744,-76],Xc,{cima:Yc,L:20,h:[832,744,-80],c:[890,740,-76]});ch.liga('con_o2.h','F5',[[790,744,-90]]);ch.no('O2',[878,626,-44]);ch.liga('con_o2.c','O2',[[906,722,-72],[914,690,-60],[904,650,-48]]);[['terra',0,-3],['sinal',0,3],['aquecedor_a',-4,0],['aquecedor_b',4,0]].forEach(([n,x,z])=>pn('sensor_oxigenio.'+n,[866+x,594,-37+z],'O2',[[868+x,604,-38+z]]));
  /* bomba e nível dentro do tanque */
  add('c_bomba_combustivel','leitoso',J(torno([612,770,0],Yc,[[0,0],[44,0],[44,5],[24,8],[21,12],[21,92],[14,96],[0,96]],36),caixa([638,812,0],[14,60,24],2.5)),36);add('c_bomba_combustivel__anel','zinco',torno([612,770,0],Yc,[[36,5],[36,8],[48,8],[48,2]],36),36);
  add('c_sensor_nivel','cobre',J(caixa([588,806,8],[4,26,20],.8),tubo([[586,806,14],[566,800,22],[548,824,30]],1.4,{lados:6}),caixa([546,828,30],[24,13,18],4)),36);
  nos({BB:[584,752,24]});con('con_bomba',[566,728,36],[1,.3,0],{cima:Yc,L:20,h:[540,714,34],c:[588,742,34]});tronco('con_bomba.c','BB');
  [['bomba_combustivel.mais',600,8],['bomba_combustivel.comando',604,14],['sensor_nivel.terra',596,2],['sensor_nivel.sinal',592,-4]].forEach(([n,x,z])=>pn(n,[x,769,z],'BB',[[x-3,760,z+3]]));
  /* ---------- Capa de borracha atrás do cilindro, no lado esquerdo ---------- */
  ch.no('CB',[648,688,-78]);tronco('CB','F6');
  con('con_marcha',[618,634,-54],[.1,-1,0],{cima:Zc,L:20,h:[624,664,-58],c:[622,604,-60]});con('con_alternador',[643,640,-64],[.1,-1,0],{cima:Zc,L:20,h:[644,666,-66],c:[646,612,-70]});con('con_ckp',[668,640,-68],[.1,-1,0],{cima:Zc,L:20,h:[666,666,-70],c:[668,612,-76]});con('con_freio_tras',[646,664,-46],[.1,-1,0],{cima:Zc,L:20,h:[650,688,-52],c:[640,634,-42]});
  for(const k of ['con_marcha','con_alternador','con_ckp','con_freio_tras'])tronco(k+'.h','CB');
  ch.no('AL',[646,512,-104]);ch.liga('con_alternador.c','AL',[[644,560,-90]]);ch.liga('con_ckp.c','AL',[[660,575,-92]]);
  pn('alternador.carga',[703,442,-96],'AL',[[686,460,-103],[664,488,-107]]);pn('alternador.terra',[700,439,-93],'AL',[[683,456,-100],[661,484,-104]]);pn('sensor_ckp.sinal_a',[716,466,-98],'AL',[[694,484,-101],[668,499,-103]]);pn('sensor_ckp.sinal_b',[716,463,-95],'AL',[[694,481,-98],[668,496,-100]]);
  ch.no('NE',[673,376,-71]);ch.liga('con_marcha.c','NE',[[610,560,-80],[632,545,-92],[656,512,-93],[673,482,-82],[673,420,-72]]);['m1','m2','m3','m4','m5','neutro'].forEach((n,i)=>{const g=i/6*2*Math.PI;pn('interruptor_marcha.'+n,[656+8*Math.cos(g),346+8*Math.sin(g),-62],'NE',[[665+3*Math.cos(g),357+4*Math.sin(g),-68]])});
  con('con_eot',[678,590,-68],[1,0,.1],{cima:Yc,L:20,h:[654,592,-84]});ch.liga('con_eot.h','CB',[[640,612,-92],[642,650,-92]]);
  con('con_vs',[592,506,38],[0,-1,0],{cima:Xc,L:18,h:[600,530,24]});ch.liga('con_vs.h','CB',[[622,562,-10],[634,600,-30],[640,640,-26],[640,680,-34],[646,692,-60]]);
  /* ---------- Corpo do acelerador ---------- */
  ch.no('CR',[634,694,2]);ch.liga('F6','CR',[[646,694,-62],[640,692,-30]]);ch.liga('con_bomba.h','CR',[[540,692,24],[580,684,10]]);
  add('f_corpo_acelerador_duto','fundido',torno([612,632,18],Xc,[[24,0],[27,0],[27,8],[25,12],[25,30],[22,34]],30),36);
  add('c_unidade_sensores','preto_fosco',J(caixa([670,620,46],[36,40,14],2.5),cil([670,622,52],[670,622,58],11,20)),36);con('con_sensores',[668,586,48],Yc,{cima:Zc,L:20,h:[656,560,58]});ch.liga('con_sensores.h','CR',[[636,572,74],[626,620,76],[624,668,58],[628,690,28]]);
  {const b=[692,624,8],d=uni([-10,36,2]);add('c_injetor','preto_fosco',torno(b,d,[[0,-8],[5,-8],[5,2],[10,4],[10,24],[8,26],[8,40],[0,40]],20),36);con('con_injetor',soma(b,d,52),[10,-36,-2],{cima:Zc,L:18,h:[662,702,14]});tronco('con_injetor.h','CR')}
  add('c_iacv','preto_fosco',J(torno([654,648,22],Yc,[[0,0],[13,0],[13,14],[9,16],[9,22],[0,22]],24),caixa([654,650,22],[38,5,18],1.5)),36);con('con_iacv',[650,682,26],[.1,-1,0],{cima:Zc,L:16,h:[640,702,24]});tronco('con_iacv.h','CR');
  /* freio de trás */
  ch.no('FT',[562,488,112]);ch.liga('con_freio_tras.c','FT',[[620,588,-24],[592,575,10],[572,545,34],[562,505,52],[560,488,84]]);freioTras([556,476,116],[551,378,112]);pn('interruptor_freio_tras.entrada',[554.6,476,116],'FT');pn('interruptor_freio_tras.saida',[557.6,476,116],'FT');
  /* ================= Atrás do painel e do farol ================= */
  nos({S1:[1098,956,26],S2:[1098,956,-40]});tronco('F0','S1');tronco('F0','S2');
  con('con_ignicao',[1100,994,20],Yc,{cima:Xc,h:[1100,970,20],c:[1090,1020,18]});tronco('con_ignicao.h','S1');
  con('con_guidao_dir',[1112,976,56],[.1,1,.1],{cima:Xc,h:[1108,952,46],c:[1112,1004,68]});tronco('con_guidao_dir.h','S1');con('con_seta_diant_dir',[1106,982,88],[.1,1,.1],{cima:Xc,forma:0,L:16,h:[1104,960,74],c:[1106,1006,98]});tronco('con_seta_diant_dir.h','con_guidao_dir.h');
  con('con_guidao_esq',[1112,976,-58],[.1,1,-.1],{cima:Xc,h:[1108,952,-50],c:[1112,1004,-70]});con('con_buzina_punho',[1112,978,-82],[.1,1,-.1],{cima:Xc,forma:0,L:16,h:[1108,956,-68],c:[1112,1002,-86]});con('con_seta_diant_esq',[1106,982,-98],[.1,1,-.1],{cima:Xc,forma:0,L:16,h:[1104,958,-82],c:[1106,1006,-104]});
  tronco('con_guidao_esq.h','S2');tronco('con_buzina_punho.h','con_guidao_esq.h');tronco('con_seta_diant_esq.h','con_buzina_punho.h');
  con('con_farol',[1118,934,0],Xc,{cima:Yc,L:20,h:[1096,940,-4],c:[1138,938,0]});tronco('con_farol.h','F0');
  /* painel digital: uma peça só, com o conector de 24 vias atrás */
  pega('painel','painel','preto_fosco');pega('visor_painel','painel__visor','visor');pega('visor_friso','painel__friso','preto_brilho');pega('painel_botoes','painel__botoes','borracha');
  {const f=leva([1023,1094,0],eixos(uni([-.66,.75,0]),[.75,.66,0]));con('con_painel',f([-62,6,-4]),[-.66,.75,0],{cima:[.75,.66,0],passo:3.6,L:22,h:f([-92,-4,-10])});ch.liga('con_painel.h','F0',[[1108,996,-14]])}
  {const D=[-.66,.75,0],p=[1028,1092,-100];add('c_carregador_usb','preto_fosco',torno(p,uni(D),[[0,-14],[11,-14],[11,6],[15,8],[15,12],[0,12]],28),36);add('c_carregador_usb__tampa','borracha',torno(soma(p,uni(D),12),uni(D),[[0,0],[13,0],[13,3],[0,4]],28),36);con('con_usb',soma(p,uni(D),-28),D,{cima:[.75,.66,0],L:16,h:soma(p,uni(D),-56)});ch.liga('con_usb.h','S2',[[1086,1026,-76],[1096,990,-44]])}
  /* chave, no centro */
  {const d=uni([.4,-.92,0]),f=leva([996,1034,0],eixos(d,Zc));add('c_interruptor_ignicao','preto_fosco',torno(f([0,0,0]),d,[[0,0],[16,0],[16,24],[13,26],[13,38],[0,38]],28),36);pega('r_chave_corpo','interruptor_ignicao__capa','preto_fosco');pega('r_chave_miolo','interruptor_ignicao__miolo','zinco');pega('r_chave','interruptor_ignicao__chave','zinco');
    ch.no('CH',[1012,1008,-38]);ch.liga('CH','con_ignicao.c',[[1040,1008,-48],[1066,1012,-38],[1082,1020,-6]]);[['bat1',4,4],['vo1',4,-4],['bat2',-4,4],['vo2',-4,-4]].forEach(([n,u,s])=>pn('interruptor_ignicao.'+n,f([26+u,-16,s]),'CH',[f([26+u,-25,s])]))}
  /* sobe de cada lado e vai por baixo do guidão até os punhos */
  for(const s of LD){const l=s>0?'D':'E',z=p=>[p[0],p[1],p[2]*s];nos({['H1'+l]:z([1092,998,84]),['H2'+l]:z([1050,1004,120]),['H3'+l]:z([885,1094,186]),['H4'+l]:z([846,1086,226])});
    ch.liga('H2'+l,'H3'+l,[[1010,1026,134],[976,1048,140],[946,1064,146],[920,1077,156],[902,1086,168]].map(z));tronco('H1'+l,'H2'+l);tronco('H3'+l,'H4'+l);tronco(s>0?'con_guidao_dir.c':'con_guidao_esq.c','H1'+l)}
  tronco('con_buzina_punho.c','H1E');
  /* punhos */
  pega('r_comando1','interruptor_partida__corpo','preto_fosco');pega('r_botoes21','interruptor_partida','ambar');pega('r_botoes1','interruptor_motor','vermelho');
  pega('r_comando-1','interruptor_setas__corpo','preto_fosco');pega('r_botoes-1','comutador_farol','prata');pega('r_botoes2-1','interruptor_setas','prata',.3,'bros160-2025',y=>y>1109.5);pega('r_botoes2-1','interruptor_buzina','ambar',.3,'bros160-2025',y=>y<=1109.5);
  const punho=(id,p,l,via)=>pn(id,p,'H4'+l,[via]);
  punho('interruptor_partida.st',[836,1094,250],'D',[840,1080,240]);punho('interruptor_partida.ig',[842,1094,250],'D',[846,1080,240]);punho('interruptor_motor.batt1',[850,1094,250],'D',[852,1080,240]);punho('interruptor_motor.ig',[856,1094,250],'D',[857,1080,240]);
  emenda('H4D',[['e_ptaz_p',[848,1077,234]]]);
  [['comutador_farol.lo',830],['comutador_farol.hi',835],['comutador_farol.hl',840],['interruptor_setas.l',845],['interruptor_setas.w',850],['interruptor_setas.r',855],['interruptor_buzina.ho',860],['interruptor_buzina.bat',865]].forEach(([id,x],i)=>punho(id,[853+(x-847.5)*.75,1094,-250+(i%2)*5],'E',[x*.5+850*.5,1080,-240]));
  add('c_interruptor_embreagem','preto_fosco',J(caixa([892,1098,-206],[26,10,14],1.6),cil([905,1098,-206],[911,1098,-207],2.4,8)),36);pn('interruptor_embreagem.terra',[878,1097,-203],'H3E',[[872,1092,-198]]);pn('interruptor_embreagem.sinal',[878,1097,-209],'H3E',[[872,1090,-202]]);
  add('c_interruptor_freio_diant','preto_fosco',J(caixa([892,1096,206],[26,10,14],1.6),cil([905,1096,206],[911,1096,207],2.4,8)),36);pn('interruptor_freio_diant.entrada',[878,1095,203],'H3D',[[872,1090,198]]);pn('interruptor_freio_diant.saida',[878,1095,209],'H3D',[[872,1088,202]]);
  /* farol e setas da frente */
  pega('farol_lente','farol__lente','vidro',.15);pega('farol_refletor','farol__refletor','cromado',.15);pega('farol_preto','farol','preto_fosco',.12);add('c_farol__modulo','preto_fosco',J(caixa([1174,942,0],[40,40,58],3),caixa([1153,940,0],[8,18,20],1)),36);pega('farol_lampada','farol__led','vidro');
  ch.no('FA',[1141,938,0]);tronco('con_farol.c','FA');[['led_mais',5,5],['led_menos',5,-5],['comutador',-5,5],['alto',-5,-5]].forEach(([n,y,z])=>pn('farol.'+n,[1149,940+y,z],'FA'));
  for(const s of LD){const l=s>0?'dir':'esq',k=s>0?'1':'-1';
    for(const [q,m] of [['f','diant'],['t','tras']]){pega(`r_pisca_lente_${q}${k}`,`seta_${m}_${l}`,'vidro');pega(`r_pisca_fundo_${q}${k}`,`seta_${m}_${l}__refletor`,'cromado');pega(`r_pisca_haste_${q}${k}`,`seta_${m}_${l}__haste`,'preto_fosco');pega(`r_pisca_lampada_${q}${k}`,`seta_${m}_${l}__lampada`,'ambar')}
    ch.no('SD'+l,[1086,1040,122*s]);tronco(`con_seta_diant_${l}.c`,'SD'+l);
    for(const [n,v] of [['mais',2.4],['terra',-2.4]])pn(`seta_diant_${l}.${n}`,[1070,1084+v,212*s],'SD'+l,[[1062,1062+v,200*s],[1066,1050+v,160*s]])}
  /* ================= Rabeta ================= */
  con('con_lanterna',[-116,914,-14],[-1,.15,0],{cima:Yc,L:20,h:[-94,908,-18],c:[-142,920,-10]});tronco('con_lanterna.h','T2');con('con_setas_tras',[-114,900,22],[-1,.1,.1],{cima:Yc,forma:0,L:16,h:[-92,898,12],c:[-140,902,26]});tronco('con_setas_tras.h','T2');con('con_placa',[-116,890,-26],[-1,-.1,0],{cima:Yc,L:18,h:[-94,892,-28],c:[-142,888,-24]});tronco('con_placa.h','T2');
  pega('lanterna_lente','lanterna','lente');pega('lanterna_fundo','lanterna__fundo','preto_fosco',.4);add('c_lanterna__soquete','preto_fosco',torno([-219,932,0],[-1,0,0],[[0,0],[9,0],[11,6],[11,34],[0,34]],20),36);ch.no('LA',[-190,928,-4]);tronco('con_lanterna.c','LA');[['lanterna',5],['terra',0],['freio',-5]].forEach(([n,z])=>pn('lanterna.'+n,[-218,932,z],'LA'));
  pega('luz_placa','luz_placa','vidro');ch.no('PL',[-226,866,-8]);tronco('con_placa.c','PL');pn('luz_placa.mais',[-250,842,3],'PL');pn('luz_placa.terra',[-250,842,-3],'PL');
  for(const s of LD){const l=s>0?'dir':'esq';ch.no('ST'+l,[-150,914,60*s]);ch.liga('con_setas_tras.c','ST'+l,s>0?[]:[[-152,906,10]]);for(const [n,v] of [['mais',2.4],['terra',-2.4]])pn(`seta_tras_${l}.${n}`,[-168,928+v,208*s],'ST'+l,[[-156,922+v,180*s],[-152,918+v,110*s]])}
  /* ================= Peças que já existem no modelo do motor ================= */
  const mot=motor({estator:['c_alternador','cobre'],sensor_pulso:['c_sensor_ckp','preto'],motor_partida:['c_motor_partida','fundido'],vela:['c_vela','leitoso'],cachimbo:['c_vela__cachimbo','borracha'],sensor_oxigenio:['c_sensor_oxigenio','aco'],sensor_temperatura:['c_sensor_eot','aco'],interruptor_marcha:['c_interruptor_marcha','preto'],sensor_velocidade:['c_sensor_vs','preto'],corpo_acelerador:['f_corpo_acelerador','fundido']});
  /* o estator do 3D traz os fios colados, saindo por outro lugar: fica só o que está em volta do virabrequim */
  for(const p of mot)if(p.id==='c_alternador'){const longe=i=>Math.hypot(p.pos[3*i]-735,p.pos[3*i+1]-408)>49||p.pos[3*i+2]<-106,ix=[];for(let i=0;i<p.idx.length;i+=3)if(![0,1,2].some(k=>longe(p.idx[i+k])))ix.push(p.idx[i],p.idx[i+1],p.idx[i+2]);p.idx=ix}
  const gr=new Set(dados.fios.filter(f=>f.grosso).map(f=>f.id));
  return fecha(mot,f=>f.id==='f_cabo_vela'?3.5:gr.has(f.id)?3.1:1.1);
}
