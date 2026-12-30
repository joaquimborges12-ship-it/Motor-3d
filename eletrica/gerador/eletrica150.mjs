// Parte elétrica da Bros 150 ESD injetada (2009 e 2010): componentes (c_), conectores (x_) e o caminho de cada fio (fios.json).
// Lugares: figuras do manual, p. 1-20 a 1-29, 6-6, 6-8, 6-9, 16-2, 18-2 e 19-2. Medidas a olho por essas figuras. Quem liga em quem vem do dados.json do eletricista.
import {readFileSync} from 'fs';
import {tubo,cil,torno,placa,caixa,soma,uni} from '../../carenagens/gerador/geo.mjs';
import {J,LD} from './comum.mjs';
import {motor} from './fundo150.mjs';
import {abreMoto,leve} from './pronta.mjs';
import {abreKit,eixos,leva,Yc,Zc} from './kit.mjs';
const dados=JSON.parse(readFileSync(new URL('../bros150/dados.json',import.meta.url),'utf8')),Xc=[1,0,0];
export function eletrica150(){
  const {add,ch,con,pn,sem,emenda,tronco,fusivel,bateria,terra,rele,regulador,modulo,bobina,inclinacao,buzina,freioTras,luz,fecha}=abreKit(dados,['f_o2_sensor','f_freio_tras_a','f_freio_tras_b','f_chave_a','f_embreagem_b','f_embreagem_c','f_neutro_mais_b','f_mil_mais_b','f_medidor_terra_a']);
  /* Peças que a moto das Carenagens já tem */
  const moto=abreMoto('carenagens/bros150-2009.js'),pega=(de,id,mat,erro=.3,a=36)=>{const p=moto.find(p=>p.id===de);if(!p)throw new Error('sem peça '+de);add('c_'+id,mat,leve(p.m,erro),a)};
  const nos=N=>{for(const k in N)ch.no(k,N[k])};
  /* ================= Tronco: do suporte do farol, pelo lado esquerdo do quadro, até a rabeta ================= */
  nos({F0:[1062,936,-20],F1:[1005,896,-60],F2:[980,792,-46],F3:[896,794,-44],F4:[806,784,-44],F5:[720,750,-44],F6:[650,712,-76],F7:[590,692,-108],F8:[530,668,-92],F9:[470,664,-90],A1:[400,666,-92],A2:[330,686,-104],A3:[260,708,-112],A4:[190,742,-110],A5:[110,775,-106],A6:[30,818,-98],T1:[-34,838,-104],T2:[-92,896,-36]});
  /* desce atrás da coluna, do lado esquerdo, passa por baixo da borda da frente do tanque e só então vai para trás (p. 1-22 e 1-28) */
  ch.liga('F0','F1',[[1034,916,-31]]);ch.liga('F1','F2',[[1002,866,-64],[1008,822,-60],[1002,794,-54]]);tronco('F2','F3','F4','F5','F6','F7','F8','F9','A1','A2','A3','A4','A5','A6','T1');ch.liga('T1','T2',[[-84,862,-90],[-104,884,-66]]);
  sem('F0','F1',['e_ptc','e_az','e_ac','e_lr','e_vdam','e_vd_6']);sem('F2','F3',['e_am_2','e_pt_3','e_vd_1','e_vmbr','e_pt_2']);sem('F3','F4',['e_am_1','e_vd_2','e_amvm','e_vdbr_2']);
  sem('F5','F6',['e_ptaz_2','e_vdbr_1','e_vd_3']);sem('F7','F8',['e_vcvm','e_vdvm']);sem('F9','A1',['e_ptaz_1']);sem('A2','A3',['e_pt_1']);sem('A6','T1',['e_vd_4','e_vd_5']);
  /* ================= Atrás da tampa lateral esquerda ================= */
  const B=bateria([374,606,-46],[62,106,113],1,-1,true);
  add('c_bateria__cinta','borracha',J(caixa([374,612,-78.4],[16,90,1.6],.4)),36);
  modulo('ecm',[469,588,-66],[0,1,0],Xc);con('con_ecm',[469,646,-66],[0,-1,0],{cima:Xc,passo:3.7,L:24,h:[470,664,-72]});tronco('con_ecm.h','F9');
  const RP=[284,604,-54],rp=rele('rele_partida',RP,Yc,Xc,[40,32,40]);
  add('c_rele_partida__terminais','metal',J([-10,10].map(s=>J(cil(rp([-20,4,s]),rp([-31,4,s]),4,14),torno(rp([-26,4,s]),Yc,[[3,0],[7,0],[7,3],[3,3]],16)))));
  con('con_rele_partida',rp([30,0,0]),[0,-1,0],{cima:Xc,mat:'vermelho',L:20,h:[284,662,-62],c:rp([12,0,0])});ch.liga('con_rele_partida.h','A2',[[292,676,-78]]);
  add('c_fusivel_principal','vermelho',J(caixa(rp([8,0,-22]),[17,15,8],1),caixa(rp([8,0,-25]),[19,18,5],.6)),36);
  pn('fusivel_principal.entrada',rp([4,-4,-17]),'con_rele_partida.c');pn('fusivel_principal.saida_chave',rp([12,4,-17]),'con_rele_partida.c');pn('fusivel_principal.saida_regulador',rp([12,-4,-17]),'con_rele_partida.c');
  pn('rele_partida.bobina_mais',rp([14,-4,4]),'con_rele_partida.c');pn('rele_partida.bobina_comando',rp([14,4,4]),'con_rele_partida.c');
  {const c=[244,672,-48],g=fusivel('fusivel_secundario',c,'fusivel2',[0,0,-1],Xc);ch.no('FS',[262,690,-60]);tronco('FS','A3');pn('fusivel_secundario.entrada',g(1),'FS',[[250,682,-26]]);pn('fusivel_secundario.saida',g(-1),'FS',[[238,682,-26]])}
  rele('rele_setas',[212,690,-56],[-.2,-1,0],Xc,[30,30,24]);con('con_rele_setas',[217,715,-56],[-.2,-1,0],{cima:Xc,L:16,h:[232,730,-62]});ch.liga('con_rele_setas.h','A3',[[248,728,-60],[262,716,-58],[272,700,-62],[276,694,-84]]);
  add('c_dlc','vermelho',J(caixa([322,684,-56],[22,18,20],2.5),caixa([308,684,-56],[8,14,15],2)),36);con('con_dlc',[341,682,-56],[-1,0,0],{L:18,h:[362,674,-62]});ch.liga('con_dlc.h','A1',[[378,668,-76]]);
  /* cabos grossos: cada um no seu caminho */
  const grosso=(a,b,via)=>{ch.no(a,via[0]).no(b,via[via.length-1]).liga(a,b,via.slice(1,-1))};
  const bm=B(1),bn=B(-1);
  grosso('G1','G2',[[326,676,-34],[312,650,-24],[300,598,-14],[300,572,-24]]);pn('bateria.mais',bm,'G1');pn('rele_partida.bateria',rp([-31,4,10]),'G2');
  grosso('G3','G4',[[284,566,-70],[300,546,-66],[340,536,-58],[400,530,-58],[455,518,-60],[510,530,-54],[552,546,-46],[596,560,-34],[623,562,-18]]);pn('rele_partida.motor',rp([-31,4,-10]),'G3');pn('motor_partida.mais',[646.5,545,-10],'G4');add('c_motor_partida__terminal','metal',J(torno([652,530,-10],uni([-.35,1,0]),[[7,0],[7,5],[3,5],[3,16],[0,16]],18)));
  grosso('G5','G6',[[432,668,-62],[442,650,-54],[442,610,-52],[442,552,-52],[474,530,-46],[530,546,-36],[584,570,-14],[633,574,20],[669,562,44]]);pn('bateria.menos',bn,'G5');
  {const f=terra('terra_motor',[683,522,52],Zc,Yc,1,[.5],placa([[671,510],[695,510],[695,534],[671,534]],46,51,{ch:2}));pn('terra_motor.cabo',f(0),'G6',[f(0,10)])}
  /* ================= Debaixo do tanque ================= */
  {const R=regulador('regulador_retificador',[912,742,62],[.12,.1,1],[.35,1,0]);add('c_regulador_retificador__suporte','preto',J(caixa([924,744,32],[18,46,20],1.5)),36);
    con('con_regulador',R([-4,-46,0]),[.35,1,0],{cima:Zc,h:R([-6,-82,-4])});ch.no('RG',[888,822,0]);ch.liga('RG','F3',[[886,806,-22]]);ch.liga('con_regulador.h','RG',[[874,668,50],[862,700,40],[868,770,34],[880,806,20]])}
  {const f=bobina([826,868,48],[-.62,-.78,0],Zc);add('c_bobina__suporte','preto',J(caixa([830,858,26],[40,26,10],1.5)),36);
    ch.no('BO',[866,914,10]);ch.liga('BO','F3',[[876,926,-14],[890,914,-42],[888,850,-44]]);pn('bobina.mais',f([-30,0,8]),'BO',[f([-44,2,6])]);pn('bobina.comando',f([-30,0,-8]),'BO',[f([-44,0,-8])]);
    const a=f([44,0,0]);ch.no('V0',f([66,0,2]));ch.no('V1',[774,672,82]);ch.liga('V0','V1',[[770,792,46],[768,748,47],[772,712,72]]);pn('bobina.alta',a,'V0');pn('vela.terminal',[771,648,81],'V1',[[773,660,82]])}
  inclinacao([898,928,0],[1,0,0],Yc);add('c_sensor_inclinacao__suporte','zinco',caixa([886,920,0],[3,34,66],.6),36);con('con_inclinacao',[898,956,0],[0,-1,0],{cima:Xc,L:18,h:[893,972,-12]});ch.liga('con_inclinacao.h','F3',[[893,962,-28],[902,934,-42],[900,850,-44]]);
  {const f=terra('terra_chassi',[762,822,-28],[0,0,-1],Yc,5,[-.9,-.45,0,.45,.9].map(a=>a+Math.PI),placa([[748,808],[776,808],[776,836],[748,836]],-27,-21,{ch:2}));ch.no('TC',[752,780,-46]);tronco('TC','F5');tronco('TC','F4');[0,1,2,3,4].forEach(i=>pn('terra_chassi.t'+(i+1),f(i),'TC',[f(i,8)]))}
  {const f=buzina([960,745,-58],uni([.55,0,-.84]));add('c_buzina__suporte','preto',tubo([f([-18,0,0]),f([-30,8,0]),[946,764,-16]],4,{lados:8}),36);ch.no('BZ',[934,794,-54]);ch.liga('BZ','F3');pn('buzina.mais',f([-14,31,9]),'BZ',[f([-18,40,6])]);pn('buzina.menos',f([-14,31,-9]),'BZ',[f([-18,40,-4])])}
  con('con_o2',[800,764,-60],Xc,{cima:Yc,L:20,h:[772,762,-56],c:[828,764,-60]});tronco('con_o2.h','F5');ch.no('O2',[875,612,-42]);ch.liga('con_o2.c','O2',[[874,756,-56],[900,726,-52],[897,672,-46]]);pn('sensor_oxigenio.sinal',[857,587,-37],'O2',[[867,594,-39]]);
  /* sensor de nível: a bóia fica dentro do tanque, a placa por baixo */
  {const c=[716,724,-96],f=leva(c,eixos(Yc,Xc));add('c_sensor_nivel','zinco',J(torno(c,Yc,[[0,-3],[22,-3],[22,2],[0,2]],30),cil(f([2,0,0]),f([50,0,0]),4,12)),36);add('c_sensor_nivel__boia','preto_fosco',J(tubo([f([48,0,0]),f([54,-14,0]),f([44,-40,4])],1.4,{lados:6}),caixa([672,768,-92],[26,14,20],4)),38);
    pn('sensor_nivel.sinal',f([-5,4,0]),'NV',[f([-14,4,0])]);pn('sensor_nivel.terra',f([-5,-4,0]),'NV',[f([-14,-4,0])]);ch.no('NV',[714,692,-98])}
  /* ---------- Capa de borracha atrás do cilindro, no lado esquerdo ---------- */
  ch.no('CB',[646,692,-80]);tronco('CB','F6');
  con('con_motor',[628,646,-80],[.1,-1,0],{cima:Zc,mat:'leitoso',L:20,h:[628,672,-82],c:[634,616,-84]});con('con_neutro',[606,640,-78],[.1,-1,0],{cima:Zc,mat:'leitoso',L:18,h:[612,668,-78],c:[610,614,-80]});con('con_nivel',[652,646,-80],[.1,-1,0],{cima:Zc,L:20,h:[650,672,-82],c:[660,622,-86]});
  for(const k of ['con_motor','con_neutro','con_nivel'])tronco(k+'.h','CB');ch.liga('con_nivel.c','NV',[[676,624,-92],[696,650,-96]]);
  ch.no('AL',[647,542,-62]);ch.liga('con_motor.c','AL',[[634,584,-80],[638,562,-68]]);
  /* entra por cima e por trás da tampa esquerda, rente à carcaça */
  {const v=(a,b)=>[[660,535-b,-68+a],[668,525-b,-72+a],[675,511-b,-73+a],[684,488-b,-74+a]];pn('alternador.carga',[690,468,-86],'AL',v(0,0).reverse());pn('alternador.terra',[687,465,-84],'AL',v(2.6,1).reverse());pn('sensor_ckp.sinal_a',[700,488,-90],'AL',v(0,-2.6).slice(0,3).concat([[689,488,-76]]).reverse());pn('sensor_ckp.sinal_b',[700,485,-88],'AL',v(2.6,-1.6).slice(0,3).concat([[686,485,-74]]).reverse())}
  ch.no('NE',[634,400,-73]);ch.liga('con_neutro.c','NE',[[610,582,-86],[616,556,-74],[624,524,-72],[630,480,-72],[631,440,-73]]);pn('interruptor_neutro.sinal',[641,368,-65],'NE',[[637,382,-70]]);
  con('con_eot',[677,570,-66],[1,.1,.2],{cima:Yc,L:20,h:[651,578,-80]});ch.liga('con_eot.h','CB',[[640,600,-98],[646,640,-100],[652,676,-94]]);
  /* ---------- Lado direito: corpo do acelerador e bomba ---------- */
  ch.no('CR',[684,722,16]);ch.liga('F5','CR',[[699,732,-36],[690,724,-14]]);
  con('con_corpo',[663,706,58],[-1,0,0],{cima:Yc,L:20,h:[691,708,46],c:[637,704,60]});tronco('con_corpo.h','CR');
  con('con_bomba',[617,690,86],[-.6,-.8,0],{cima:Zc,L:20,h:[643,704,78],c:[599,666,84]});ch.liga('con_bomba.h','CR',[[673,692,64]]);
  add('f_corpo_acelerador','fundido',J(torno([595,640,18],Xc,[[0,0],[27,0],[27,8],[22,12],[22,46],[27,50],[27,58],[0,58]],30),caixa([625,640,48],[44,52,18],3)),36);
  add('c_unidade_sensores','preto_fosco',J(caixa([625,640,64],[38,44,14],2.5),cil([625,640,70],[625,640,76],11,20)),36);
  con('con_sensores',[655,634,66],[-1,0,0],{cima:Yc,L:20,h:[677,646,72]});ch.liga('con_sensores.h','CR',[[691,664,66],[695,690,40]]);
  {const a=[667,650,10],b=[651,614,8],d=uni([16,36,2]);add('c_injetor','preto_fosco',J(torno(b,d,[[0,-8],[5,-8],[5,2],[10,4],[10,24],[8,26],[8,40],[0,40]],20)),36);con('con_injetor',soma(b,d,56),[-16,-36,-2],{cima:Zc,L:18,h:[687,692,12]});tronco('con_injetor.h','CR');
    ch.liga('con_corpo.c','con_injetor.h',[[623,694,42],[647,688,26],[673,690,16]])}
  {add('c_iacv','preto_fosco',J(torno([609,662,14],Yc,[[0,0],[14,0],[14,16],[10,18],[10,24],[0,24]],24),caixa([609,664,14],[42,5,18],1.5)),36);con('con_iacv',[634,677,20],[-1,0,0],{cima:Zc,L:18,h:[656,686,28]});ch.liga('con_iacv.h','con_corpo.c',[[654,700,46]])}
  /* bomba de combustível: fora do tanque, atrás do motor */
  add('c_bomba_combustivel','leitoso',J(torno([510,468,14],Yc,[[0,0],[16,0],[20,4],[20,72],[0,72]],32)),36);add('c_bomba_combustivel__tampa','preto_fosco',J(torno([510,540,14],Yc,[[0,0],[24,0],[24,12],[14,16],[0,16]],32),cil([510,550,14],[510,560,32],5,12)),36);
  add('c_bomba_combustivel__suporte','preto',J(caixa([510,504,36],[34,40,3],1),caixa([510,504,43],[20,12,14],1)),36);
  ch.no('BB',[534,582,42]);ch.liga('con_bomba.c','BB',[[596,640,78],[566,600,64]]);pn('bomba_combustivel.mais',[516,555,10],'BB',[[522,570,20]]);pn('bomba_combustivel.comando',[510,555,10],'BB',[[516,572,20]]);
  /* freio de trás */
  con('con_freio_tras',[410,728,-92],[-1,0,0],{cima:Yc,mat:'leitoso',L:20,h:[438,722,-96],c:[384,732,-88]});ch.liga('con_freio_tras.h','F9',[[462,708,-98],[474,684,-98]]);ch.no('FT',[436,512,114]);ch.liga('con_freio_tras.c','FT',[[366,730,-60],[360,728,0],[362,726,60],[372,712,102],[392,650,114],[418,570,114]]);
  freioTras([440,498,114],[446,392,116]);pn('interruptor_freio_tras.entrada',[438.6,498,114],'FT');pn('interruptor_freio_tras.saida',[441.6,498,114],'FT');
  /* ================= Atrás do farol ================= */
  const Y0=982;
  con('con_farol',[1086,Y0,64],Yc,{cima:Xc,mat:'leitoso',h:[1086,950,58],c:[1096,1004,60]});con('con_ignicao',[1086,Y0,33],Yc,{cima:Xc,mat:'leitoso',h:[1086,948,30],c:[1080,1012,30]});
  rele('rele_carga',[1086,Y0+25,0],Yc,Xc,[28,32,24]);con('con_rele_carga',[1086,Y0,0],Yc,{cima:Xc,mat:'leitoso',L:18,h:[1084,948,0]});
  con('con_medidor',[1086,Y0,-29],Yc,{cima:Xc,h:[1086,948,-26],c:[1078,1010,-28]});con('con_painel',[1086,Y0,-64],Yc,{cima:Xc,mat:'leitoso',h:[1086,950,-54],c:[1076,1012,-56]});
  add('c_rele_carga__suporte','preto',caixa([1070,Y0-2,0],[3,20,150],1),36);
  tronco('con_farol.h','con_ignicao.h','con_rele_carga.h','con_medidor.h','con_painel.h');tronco('con_rele_carga.h','F0');tronco('con_medidor.h','F0');
  /* conectores dentro das capas de borracha */
  ch.no('CD',[1076,912,34]).no('CE',[1076,912,-46]);ch.liga('CD','F0',[[1070,922,10]]);tronco('CE','F0');
  con('con_guidao_dir',[1112,918,48],[.15,1,.1],{cima:Xc,mat:'leitoso',h:[1100,894,42],c:[1118,948,62]});con('con_setas_diant',[1112,916,76],[.15,1,.2],{cima:Xc,forma:0,L:16,h:[1100,896,66],c:[1116,940,86]});
  con('con_guidao_esq',[1112,918,-50],[.15,1,-.1],{cima:Xc,mat:'leitoso',h:[1100,894,-46],c:[1118,948,-64]});con('con_embreagem',[1112,918,-84],[.15,1,-.1],{cima:Xc,mat:'leitoso',h:[1100,896,-70],c:[1116,946,-86]});
  tronco('con_guidao_dir.h','CD');tronco('con_setas_diant.h','CD');tronco('con_guidao_esq.h','CE');tronco('con_embreagem.h','CE');
  /* sobe de cada lado e vai por baixo do guidão até os punhos */
  for(const s of LD){const l=s>0?'D':'E',z=p=>[p[0],p[1],p[2]*s];nos({['H1'+l]:z([1092,1000,98]),['H2'+l]:z([1050,1062,102]),['H3'+l]:z([885,1094,186]),['H4'+l]:z([846,1086,226])});
    ch.liga('H2'+l,'H3'+l,[[990,1072,106],[946,1068,116],[918,1078,140],[902,1086,160]].map(z));tronco('H1'+l,'H2'+l);tronco('H3'+l,'H4'+l);tronco(s>0?'con_guidao_dir.c':'con_guidao_esq.c','H1'+l)}
  tronco('con_embreagem.c','H1E');
  /* punhos */
  pega('r_interruptor_d','interruptor_partida__corpo','preto_fosco');pega('r_interruptor_botao1_d','interruptor_partida','ambar');pega('r_interruptor_botao0_d','interruptor_motor','vermelho');
  pega('r_interruptor_e','interruptor_setas__corpo','preto_fosco');pega('r_interruptor_botao0_e','comutador_farol','prata');pega('r_interruptor_botao1_e','interruptor_setas','prata');pega('r_interruptor_botao2_e','interruptor_buzina','ambar');
  const punho=(id,p,l,via)=>pn(id,p,'H4'+l,[via]);
  punho('interruptor_partida.st',[836,1094,250],'D',[840,1080,240]);punho('interruptor_partida.ig',[842,1094,250],'D',[846,1080,240]);punho('interruptor_motor.bat4',[850,1094,250],'D',[852,1080,240]);punho('interruptor_motor.ig',[856,1094,250],'D',[857,1080,240]);
  emenda('H4D',[['e_ptaz_p',[848,1077,234]]]);
  [['comutador_farol.lo',830],['comutador_farol.hi',835],['comutador_farol.hl',840],['interruptor_setas.l',845],['interruptor_setas.w',850],['interruptor_setas.r',855],['interruptor_buzina.ho',860],['interruptor_buzina.bat',865]].forEach(([id,x],i)=>punho(id,[853+(x-847.5)*.75,1094,-250+(i%2)*5],'E',[x*.5+850*.5,1080,-240]));
  add('c_interruptor_embreagem','preto_fosco',J(caixa([892,1098,-206],[26,10,14],1.6),cil([905,1098,-206],[911,1098,-207],2.4,8)),36);pn('interruptor_embreagem.terra',[878,1097,-203],'H3E',[[872,1092,-198]]);pn('interruptor_embreagem.sinal',[878,1097,-209],'H3E',[[872,1090,-202]]);
  add('c_interruptor_freio_diant','preto_fosco',J(caixa([892,1096,206],[26,10,14],1.6),cil([905,1096,206],[911,1096,207],2.4,8)),36);pn('interruptor_freio_diant.entrada',[878,1095,203],'H3D',[[872,1090,198]]);pn('interruptor_freio_diant.saida',[878,1095,209],'H3D',[[872,1088,202]]);
  /* chave, no centro */
  pega('r_chave_corpo','interruptor_ignicao','preto_fosco');pega('r_chave_miolo','interruptor_ignicao__miolo','zinco');pega('r_chave','interruptor_ignicao__chave','preto_fosco');
  ch.no('CH',[1040,968,30]);ch.liga('CH','con_ignicao.c',[[1050,984,30],[1060,1004,30],[1070,1012,30]]);[['bat1',4,4],['vo1',4,-4],['bat2',-4,4],['vo2',-4,-4]].forEach(([n,u,s])=>pn('interruptor_ignicao.'+n,[1024+u*.9,996+u*.4,35+s],'CH',[[1030+u*.9,982+u*.4,35+s]]));
  /* painel: caixa e mostradores da moto, com as lâmpadas por dentro */
  pega('r_painel','painel','preto_fosco');pega('r_painel_moldura','painel__moldura','preto_brilho');pega('r_mostrador','painel__mostrador','leitoso');pega('r_aro_painel','painel__aro','cromado');pega('r_ponteiro','painel__ponteiro','vermelho');
  {const e=eixos(uni([-.66,.75,0]),[.75,.66,0]),f=leva([1006,1086,0],e);ch.no('PI',[1054,1046,-6]);const e2=eixos([-.88,.48,0],[.48,.88,0]),f2=leva([1023.5,1104,0],e2);tronco('con_painel.c','PI');tronco('con_medidor.c','PI');
    add('c_medidor_combustivel','preto_fosco',torno(f2([-12,0,-20]),e2[0],[[0,0],[9.5,0],[9.5,11.5],[10.5,11.5],[10.5,13],[0,13]],30),36);add('c_medidor_combustivel__ponteiro','ambar',caixa([0,0,0],[1.2,11,1.6],.3).move(leva(f2([1.6,0,-20]),e2)),38);
    for(const [id,u,s,cor,l] of [['luz_neutro',-1,-38,'verde',['comando','mais']],['luz_setas',-1,-48,'verde',['esquerda','direita']],['luz_farol_alto',-1,-58,'azul',['mais','terra']],['luz_injecao',-1,-68,'ambar',['mais','comando']],['luz_painel',0,14,'vidro',['mais','terra']]]){
      const j=id==='luz_painel',n0=(j?e:e2)[0],g=q=>j?f([q[0]+4,q[1],q[2]]):f2([q[0]-2,q[1],q[2]]);add('c_'+id,cor,torno(g([0,u,s]),n0,[[0,5],[3,4.6],[4,3],[4,-4],[3,-5],[3,-9],[0,-9]],16),40);add('c_'+id+'__soquete','borracha',torno(g([-21,u,s]),n0,[[0,0],[4.6,0],[4.6,12],[4,14]],16),40);
      l.forEach((n,i)=>pn(id+'.'+n,g([-21,u+(i?-2:2),s]),'PI',[g([-31,u*.8+(i?-2:2),s*.9])]))}
    [['mais',5],['sinal',0],['terra',-5]].forEach(([n,k])=>pn('medidor_combustivel.'+n,f2([-12,k,-20]),'PI',[f2([-24,k-3,-16])]));emenda('PI',[['e_painel_vd',f([-38,-4,6])]])}
  /* farol e setas da frente */
  pega('farol_lente','farol__lente','vidro',.4);pega('farol_refletor','farol__refletor','cromado',.6);pega('farol_lampada','farol__lampada','vidro');
  add('c_farol','preto_fosco',torno([1122,946,0],[1,0,0],[[0,0],[15,0],[22,4],[24,12],[24,18],[19,22],[19,30],[0,30]],30),40);ch.no('FA',[1112,972,26]);ch.liga('con_farol.c','FA',[[1108,1000,50]]);[['alto',5,5],['baixo',5,-5],['terra',-5,0]].forEach(([n,y,z])=>pn('farol.'+n,[1121,946+y,z],'FA',[[1112,950+y,z+6]]));
  for(const s of LD){const l=s>0?'dir':'esq',k=s>0?'1':'-1';
    for(const [q,m] of [['f','diant'],['t','tras']]){pega(`r_pisca_lente_${q}${k}`,`seta_${m}_${l}`,'ambar');pega(`r_pisca_fundo_${q}${k}`,`seta_${m}_${l}__refletor`,'cromado');pega(`r_pisca_haste_${q}${k}`,`seta_${m}_${l}__haste`,'preto_fosco');pega(`r_pisca_lampada_${q}${k}`,`seta_${m}_${l}__lampada`,'vidro')}
    ch.no('SD'+l,[1052,1006,106*s]);if(s>0)ch.liga('con_setas_diant.c','SDdir',[[1096,980,104]]);else ch.liga('con_setas_diant.c','SDesq',[[1126,950,74],[1120,966,40],[1118,976,0],[1116,976,-50],[1096,984,-104]]);
    for(const [n,v] of [['mais',2.4],['terra',-2.4]])pn(`seta_diant_${l}.${n}`,[1019,1038+v,168*s],'SD'+l,[[1016,1016+v,160*s],[1028,1008+v,130*s]])}
  /* ================= Rabeta ================= */
  con('con_lanterna',[-116,906,-14],[-1,.15,0],{cima:Yc,mat:'leitoso',L:20,h:[-94,900,-18],c:[-142,912,-10]});tronco('con_lanterna.h','T2');con('con_setas_tras',[-112,896,22],[-1,.1,.1],{cima:Yc,forma:0,L:16,h:[-90,894,12],c:[-138,898,26]});tronco('con_setas_tras.h','T2');
  add('c_diodo','preto_fosco',J(caixa([-52,900,8],[24,16,14],2)),36);ch.no('DI',[-78,902,-4]);tronco('DI','T2');pn('diodo.entrada',[-65,903,8],'DI');pn('diodo.saida',[-65,897,8],'DI');
  pega('lanterna_lente','lanterna','lente');pega('lanterna_fundo','lanterna__fundo','preto_fosco',.4);{const b=[-196,916,0];add('c_lanterna__lampada','vidro',torno(b,[-1,0,0],[[7,-12],[7,2],[9,8],[9,16],[6,22],[0,24]],18),40);ch.no('LA',[-160,914,-4]);tronco('con_lanterna.c','LA');[['lanterna',5],['terra',0],['freio',-5]].forEach(([n,z])=>pn('lanterna.'+n,[-183,916,z],'LA'))}
  for(const s of LD){const l=s>0?'dir':'esq';ch.no('ST'+l,[-152,908,44*s]);ch.liga('con_setas_tras.c','ST'+l,s>0?[]:[[-150,902,10]]);for(const [n,v] of [['mais',2.4],['terra',-2.4]])pn(`seta_tras_${l}.${n}`,[-168,922+v,120*s],'ST'+l,[[-160,914+v,84*s]])}
  /* ================= Peças que já existem no modelo do motor ================= */
  const mot=motor({estator:['c_alternador','cobre'],sensor_pulso:['c_sensor_ckp','preto'],motor_partida:['c_motor_partida','fundido'],vela:['c_vela','leitoso'],sensor_oxigenio:['c_sensor_oxigenio','aco'],sensor_temperatura:['c_sensor_eot','aco'],interruptor_neutro:['c_interruptor_neutro','preto']});
  add('c_vela__cachimbo','borracha',tubo([[760,597,46],[764,612,62],[768,634,78],[771,650,81]],q=>q<.55?9:11,{lados:16}),40);
  /* o estator do 3D traz os fios colados, saindo por outro lugar: fica só o que está em volta do virabrequim */
  for(const p of mot)if(p.id==='c_alternador'){const longe=i=>Math.hypot(p.pos[3*i]-718,p.pos[3*i+1]-430)>49||p.pos[3*i+2]<-106,ix=[];for(let i=0;i<p.idx.length;i+=3)if(![0,1,2].some(k=>longe(p.idx[i+k])))ix.push(p.idx[i],p.idx[i+1],p.idx[i+2]);p.idx=ix}
  const gr=new Set(dados.fios.filter(f=>f.grosso).map(f=>f.id));
  return fecha(mot,f=>f.id==='f_cabo_vela'?3.5:gr.has(f.id)?3.1:1.1);
}
