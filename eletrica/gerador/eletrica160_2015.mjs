// Parte elétrica da Bros 160 ESD e ESDD de 2015 a 2017: componentes (c_), conectores (x_) e o caminho de cada fio (fios.json).
// Lugares: suplemento da Bros 160 ESDD 2018-2019, da mesma geração (p. 22-8 a 22-24), medidos a olho nas figuras. Quem liga em quem vem do dados.json do eletricista.
import {readFileSync} from 'fs';
import {tubo,cil,torno,placa,caixa,soma,uni} from '../../carenagens/gerador/geo.mjs';
import {J,LD} from './comum.mjs';
import {motor} from './fundo160_2015.mjs';
import {abreMoto,leve} from './pronta.mjs';
import {abreKit,eixos,leva,Yc,Zc} from './kit.mjs';
const dados=JSON.parse(readFileSync(new URL('../bros160_2015/dados.json',import.meta.url),'utf8')),Xc=[1,0,0];
const DA_PECA=/^(interruptor_|comutador_|sensor_(oxigenio|nivel)|bomba_)/,meio=k=>dados.conectores.some(c=>c.id===k&&!c.componente);
export function eletrica160_2015(){
  const {add,ch,con,pn,sem,emenda,tronco,bateria,terra,rele,regulador,modulo,bobina,inclinacao,buzina,freioTras,fecha,cons}=abreKit(dados,dados.fios.filter(f=>[[f.de,f.para],[f.para,f.de]].some(([a,b])=>meio(a.split('.')[0])&&DA_PECA.test(b))).map(f=>f.id));
  /* Peças que a moto das Carenagens já tem */
  const moto=abreMoto('carenagens/bros160-2015.js'),pega=(de,id,mat,erro=.3)=>{const p=moto.find(p=>p.id===de);if(!p)throw new Error('sem peça '+de);add(/^f_/.test(id)?id:'c_'+id,mat,leve(p.m,erro),36)};
  const nos=N=>{for(const k in N)ch.no(k,N[k])};
  /* ================= Tronco: de trás do farol, pelo lado esquerdo da viga, por dentro do trilho do banco, até a rabeta (p. 22-9, 22-12 e 22-15) ================= */
  nos({F0:[1066,936,-16],F1:[1010,908,-50],F2:[950,876,-46],F3:[900,854,-38],F4:[850,824,-36],F5:[800,798,-36],F6:[750,772,-36],F7:[700,752,-40],F8:[650,738,-52],F9:[590,734,-60],A0:[530,724,-64],A1:[450,718,-64],A2:[350,728,-64],A3:[250,762,-60],A4:[150,800,-58],A5:[80,836,-52],A6:[0,866,-44],T1:[-60,888,-28],T2:[-98,900,-6]});
  tronco('F0','F1','F2','F3','F4','F5','F6','F7','F8','F9','A0','A1','A2','A3','A4','A5','A6','T1','T2');
  sem('F0','F1',['e_ac','e_lr']);sem('F1','F2',['e_vd_frente','e_vdam']);sem('F2','F3',['e_ptlr_4','e_ptlr_3']);sem('F4','F5',['e_vd_carga','e_am']);sem('F5','F6',['e_vdbr_2','e_amvm']);sem('F6','F7',['e_ptaz_1']);sem('F7','F8',['e_vdbr_1']);
  sem('A0','A1',['e_vd_ecm','e_ptaz_2']);sem('A1','A2',['e_vdvm_1','e_pt','e_vdvm_2']);sem('A6','T1',['e_am_tras','e_vd_tras']);sem('T1','T2',['e_vd_setas']);
  /* ================= Atrás da tampa lateral esquerda (p. 22-15) ================= */
  const B=bateria([417,610,-42],[70,85,113],1,-1,true);
  add('c_bateria__cinta','borracha',J(caixa([417,612,-78.4],[16,80,1.6],.4)),36);
  /* módulo em cima da frente da bateria, com o conector para a frente */
  {const f=modulo('ecm',[436,682,-36],Xc,Yc);con('con_ecm',f([61,0,0]),[-1,0,0],{cima:Yc,passo:3.7,L:24,h:f([88,8,-4])});ch.liga('con_ecm.h','A0')}
  const RP=[334,644,-46],rp=rele('rele_partida',RP,Yc,Xc,[40,32,40]);
  add('c_rele_partida__terminais','metal',J([-10,10].map(s=>J(cil(rp([-20,4,s]),rp([-31,4,s]),4,14),torno(rp([-26,4,s]),Yc,[[3,0],[7,0],[7,3],[3,3]],16)))));
  con('con_rele_partida',rp([30,0,0]),[0,-1,0],{cima:Xc,mat:'vermelho',L:20,h:[332,706,-50],c:rp([12,0,0])});tronco('con_rele_partida.h','A2');
  add('c_fusivel_principal','vermelho',J(caixa(rp([8,0,-22]),[17,15,8],1),caixa(rp([8,0,-25]),[19,18,5],.6)),36);
  pn('fusivel_principal.entrada',rp([4,-4,-17]),'con_rele_partida.c');pn('fusivel_principal.saida_painel',rp([12,4,-17]),'con_rele_partida.c');pn('fusivel_principal.saida',rp([12,-4,-17]),'con_rele_partida.c');
  pn('rele_partida.bobina_mais',rp([14,-4,4]),'con_rele_partida.c');pn('rele_partida.bobina_comando',rp([14,4,4]),'con_rele_partida.c');
  /* caixa com os dois fusíveis de 10 A, atrás do módulo; a tomada de diagnóstico logo atrás dela */
  add('c_fusivel_secundario__caixa','preto_fosco',J(caixa([366,704,-38],[40,22,18],2),caixa([366,704,-48],[34,18,4],1.2),caixa([341,695,-28],[14,3,14],.6)),36);
  [['fusivel_secundario',375],['fusivel_painel',357]].forEach(([id,x])=>{add('c_'+id,'vermelho',J(caixa([x,704,-51],[8,17,7],.8),caixa([x,704,-55],[7,18,3],.6)),36);pn(id+'.entrada',[x+2,694,-34],'con_fusiveis.c');pn(id+'.saida',[x-2,694,-30],'con_fusiveis.c')});
  con('con_fusiveis',[362,680,-22],[.1,1,-.2],{cima:Xc,filas:[2,2],L:14,h:[348,668,-16],c:[364,690,-27]});ch.liga('con_fusiveis.h','A2',[[338,680,-2],[340,722,-6],[342,734,-30]]);
  add('c_dlc','vermelho',J(caixa([326,706,-28],[20,18,20],2.5),caixa([314,706,-28],[8,14,15],2)),36);con('con_dlc',[346,706,-14],[-1,0,0],{L:10,h:[352,722,-16]});ch.liga('con_dlc.h','A2',[[350,736,-30]]);
  rele('rele_setas',[299,674,-36],Yc,Xc,[28,22,28]);con('con_rele_setas',[299,650,-36],Yc,{cima:Xc,L:14,h:[299,630,-36]});
  {const R=regulador('regulador_retificador',[232,706,-40],[0,0,-1],Yc);con('con_regulador',R([-4,-38,0]),Yc,{cima:Zc,h:[232,640,-40]})}
  ch.no('KR',[276,650,-52]);ch.liga('con_regulador.h','KR',[[248,630,-44],[266,634,-48]]);ch.liga('con_rele_setas.h','KR',[[286,630,-44]]);ch.liga('KR','A3',[[284,700,-58],[282,736,-60]]);
  /* cabos grossos: o do motor de partida sobe e segue junto do tronco; o negativo desce na frente da bateria */
  const grosso=(a,b,via)=>{ch.no(a,via[0]).no(b,via[via.length-1]).liga(a,b,via.slice(1,-1))},bm=B(1),bn=B(-1);
  grosso('G1','G2',[soma(bm,[-8,-1,-1]),[360,640,-80],[352,604,-76],[342,592,-64],rp([-42,4,10])]);pn('bateria.mais',bm,'G1');pn('rele_partida.bateria',rp([-31,4,10]),'G2');
  grosso('G3','G4',[rp([-42,4,-10]),[326,594,-40],[312,600,-52],[308,650,-68],[312,712,-54],[330,742,-46],[400,734,-46],[480,734,-46],[540,732,-44],[586,706,-46],[608,650,-60],[616,590,-60],[640,545,-24]]);pn('rele_partida.motor',rp([-31,4,-10]),'G3');pn('motor_partida.mais',[663.5,523,-10],'G4');add('c_motor_partida__terminal','metal',J(torno([669,508,-10],uni([-.35,1,0]),[[7,0],[7,5],[3,5],[3,16],[0,16]],18)));
  grosso('G5','G6',[soma(bn,[8,-1,-1]),[482,644,-82],[486,600,-84],[490,560,-72],[530,546,-36],[600,556,-14],[650,552,20],[686,540,44]]);pn('bateria.menos',bn,'G5');
  {const f=terra('terra_motor',[700,500,52],Zc,Yc,1,[.5],placa([[688,488],[712,488],[712,512],[688,512]],46,51,{ch:2}));pn('terra_motor.cabo',f(0),'G6',[f(0,10)])}
  /* ================= Debaixo do tanque (p. 22-9, 22-10 e 22-24) ================= */
  {const f=bobina([866,752,-46],[-1,0,0],Zc);add('c_bobina__suporte','preto',J(caixa([872,772,-30],[36,16,18],1.5),caixa([872,808,-22],[22,80,3],.6)),36);
    ch.no('BO',[914,790,-56]);ch.liga('BO','F3',[[916,824,-50]]);pn('bobina.mais',f([-30,0,8]),'BO',[f([-42,4,8])]);pn('bobina.comando',f([-30,0,-8]),'BO',[f([-42,4,-8])]);
    ch.no('V0',f([64,0,0]));ch.no('V1',[738,692,66]);ch.liga('V0','V1',[[778,740,-4],[752,724,38]]);pn('bobina.alta',f([44,0,0]),'V0');pn('vela.terminal',[754,642,68],'V1',[[742,666,68]])}
  inclinacao([884,798,36],Zc,Yc);add('c_sensor_inclinacao__suporte','zinco',caixa([884,806,24],[62,40,3],.6),36);con('con_inclinacao',[884,834,36],[0,-1,0],{cima:Zc,L:18,h:[880,858,38]});ch.liga('con_inclinacao.h','F4',[[862,854,50],[844,800,40],[842,790,10],[842,800,-22]]);
  {const f=terra('terra_chassi',[846,864,-26],[0,0,-1],Yc,5,[-.9,-.45,0,.45,.9].map(a=>a+Math.PI),placa([[832,850],[860,850],[860,878],[832,878]],-25,-10,{ch:2}));ch.no('TC',[838,834,-50]);tronco('TC','F4');tronco('TC','F5');[0,1,2,3,4].forEach(i=>pn('terra_chassi.t'+(i+1),f(i),'TC',[f(i,8)]))}
  {const f=buzina([1004,752,-58],uni([.55,0,-.84]));add('c_buzina__suporte','preto',tubo([f([-18,0,0]),f([-30,8,0]),[964,770,-14]],4,{lados:8}),36);ch.no('BZ',[972,806,-46]);ch.liga('BZ','F2',[[958,846,-52]]);pn('buzina.mais',f([-14,31,9]),'BZ',[f([-18,40,6])]);pn('buzina.menos',f([-14,31,-9]),'BZ',[f([-18,40,-4])])}
  con('con_o2',[858,790,-66],Xc,{cima:Yc,L:20,h:[828,792,-62],c:[888,786,-68]});ch.liga('con_o2.h','F5');ch.no('O2',[878,626,-44]);ch.liga('con_o2.c','O2',[[912,764,-72],[922,700,-64],[908,650,-50]]);[['terra',0,-3],['sinal',0,3],['aquecedor_a',-4,0],['aquecedor_b',4,0]].forEach(([n,x,z])=>pn('sensor_oxigenio.'+n,[866+x,594,-37+z],'O2',[[868+x,604,-38+z]]));
  /* bomba e nível dentro do tanque */
  add('c_bomba_combustivel','leitoso',J(torno([612,770,0],Yc,[[0,0],[44,0],[44,5],[24,8],[21,12],[21,92],[14,96],[0,96]],36),caixa([638,812,0],[14,60,24],2.5)),36);add('c_bomba_combustivel__anel','zinco',torno([612,770,0],Yc,[[36,5],[36,8],[48,8],[48,2]],36),36);
  add('c_sensor_nivel','cobre',J(caixa([588,806,8],[4,26,20],.8),tubo([[586,806,14],[566,800,22],[548,824,30]],1.4,{lados:6}),caixa([546,828,30],[24,13,18],4)),36);
  nos({BB:[584,752,24]});con('con_bomba',[560,752,40],[1,.1,0],{cima:Yc,L:20,h:[534,748,38],c:[582,754,36]});tronco('con_bomba.c','BB');
  [['bomba_combustivel.mais',600,8],['bomba_combustivel.comando',604,14],['sensor_nivel.terra',596,2],['sensor_nivel.sinal',592,-4]].forEach(([n,x,z])=>pn(n,[x,769,z],'BB',[[x-3,760,z+3]]));
  /* ---------- Capa de borracha entre o tubo do quadro e a bateria: rotação, alternador, freio de trás e ponto morto ---------- */
  ch.no('CB',[508,676,-66]);tronco('CB','A0');
  {const p=[['con_alternador',506,-56],['con_ckp',492,-62],['con_neutro',482,-54],['con_freio_tras',494,-42]];for(const [k,x,z] of p)con(k,[x,618,z],[-.05,-1,0],{cima:Zc,L:20,...(k==='con_neutro'?{forma:0}:{}),h:[x+2,648,z],c:[x-2,588,z]});for(const [k] of p)tronco(k+'.h','CB')}
  add('f_capa_conectores','borracha',tubo([[496,648,-53],[494,618,-53],[492,588,-53]],27,{lados:18,aberto:true}),36);
  ch.no('AL',[646,512,-104]);ch.no('MO',[560,528,-104]);ch.liga('con_alternador.c','MO',[[510,560,-84]]);ch.liga('con_ckp.c','MO',[[500,560,-90]]);tronco('MO','AL');
  pn('alternador.carga',[703,442,-96],'AL',[[686,460,-103],[664,488,-107]]);pn('alternador.terra',[700,439,-93],'AL',[[683,456,-100],[661,484,-104]]);pn('sensor_ckp.sinal_a',[716,466,-98],'AL',[[694,484,-101],[668,499,-103]]);pn('sensor_ckp.sinal_b',[716,463,-95],'AL',[[694,481,-98],[668,496,-100]]);
  ch.no('NE',[673,376,-71]);ch.liga('con_neutro.c','MO',[[496,558,-86]]);ch.liga('MO','NE',[[620,520,-102],[656,500,-95],[673,476,-82],[673,420,-72]]);pn('interruptor_neutro.sinal',[656,354,-62],'NE',[[665,362,-68]]);
  con('con_eot',[678,590,-68],[1,0,.1],{cima:Yc,L:20,h:[654,592,-84]});ch.liga('con_eot.h','F8',[[628,612,-84],[616,660,-76],[628,706,-64]]);
  con('con_vs',[592,497,38],[0,-1,0],{cima:Xc,L:18,h:[600,530,24]});ch.liga('con_vs.h','F8',[[612,560,-10],[612,590,-52],[610,650,-74],[624,704,-66]]);
  /* ---------- Corpo do acelerador: unidade de sensores na esquerda, válvula da marcha lenta na direita ---------- */
  for(const k of ['tb_corpo','tb_borboleta','tb_borboleta1','tb_borboleta2','tb_suporte_cabo','tb_conexao'])pega('r_motor_'+k,'f_'+k,'fundido');
  pega('r_motor_tb_sensores','unidade_sensores','preto_fosco');pega('r_motor_tb_iat','unidade_sensores__iat','preto');pega('r_motor_tb_iacv','iacv','preto_fosco');pega('r_motor_tb_iacv_placa1','iacv__placa','preto_fosco');pega('r_motor_bi_corpo1','injetor','preto_fosco');
  con('con_sensores',[646,582,-62],Zc,{cima:Yc,L:20,h:[634,590,-88]});ch.liga('con_sensores.h','F8',[[620,612,-88],[612,662,-80],[628,708,-68]]);
  ch.no('CR',[620,716,14]);ch.liga('CR','F9',[[596,716,8],[580,718,-20]]);ch.liga('con_bomba.h','CR',[[528,736,30],[560,722,22]]);
  con('con_injetor',[668,664,0],[.2,-1,0],{cima:Zc,L:18,h:[656,692,6]});tronco('con_injetor.h','CR');
  con('con_iacv',[655,688,32],[.05,-1,0],{cima:Zc,L:16,h:[648,708,30]});tronco('con_iacv.h','CR');
  /* freio de trás: o fio passa por baixo da curva do escapamento até o lado direito (p. 22-12 e 22-16) */
  ch.no('FT',[562,488,112]);ch.liga('con_freio_tras.c','FT',[[504,556,-24],[508,516,8],[518,482,34],[538,474,72]]);freioTras([556,476,116],[551,378,112]);pn('interruptor_freio_tras.entrada',[554.6,476,116],'FT');pn('interruptor_freio_tras.saida',[557.6,476,116],'FT');
  /* ================= Atrás do farol (p. 22-8): chave e farol no meio; o resto dentro da capa de borracha, na esquerda ================= */
  con('con_ignicao',[1078,988,24],Yc,{cima:Xc,h:[1078,962,20],c:[1070,1014,22]});ch.liga('con_ignicao.h','F0',[[1074,946,6]]);
  con('con_farol',[1098,950,14],Xc,{cima:Yc,filas:[3],L:18,h:[1078,944,8],c:[1118,952,10]});tronco('con_farol.h','F0');
  nos({S1:[1072,976,-14],S2:[1078,1010,-34]});tronco('F0','S1','S2');
  {const p=[['con_guidao_esq',1094,-62,1],['con_guidao_dir',1076,-58,1],['con_seta_diant_dir',1061,-48,0],['con_seta_diant_esq',1061,-64,0],['con_buzina_punho',1076,-77,0]];
    for(const [k,x,z,g] of p){con(k,[x,966,z],[0,-1,0],{cima:Xc,...(g?{}:{forma:0,L:16}),h:[x-1,996,z+3],c:[x-3,930,z]});tronco(k+'.h','S2')}}
  add('f_capa_guidao','borracha',tubo([[1080,998,-60],[1080,966,-61],[1080,936,-62]],32,{lados:20,aberto:true}),36);
  nos({P0:[1062,916,-50],P1:[1062,912,48]});tronco('P0','P1');for(const k of ['con_guidao_dir','con_seta_diant_dir'])tronco(k+'.c','P0');
  /* painel digital, com o conector de 16 vias nas costas, no lado direito */
  pega('r_painel','painel','preto_fosco');pega('r_visor_painel','painel__visor','visor');pega('r_painel_botoes','painel__botoes','borracha');
  {const f=leva([1023,1094,0],eixos(uni([-.66,.75,0]),[.75,.66,0]));con('con_painel',f([-46,0,34]),[-.66,.75,0],{cima:[.75,.66,0],filas:[8,8],passo:3.6,L:22,mat:'cinza',h:f([-74,-6,28])});ch.liga('con_painel.h','S1',[[1082,1022,8]])}
  /* chave, no centro */
  {const d=uni([.4,-.92,0]),f=leva([1006,1036,0],eixos(d,Zc));add('c_interruptor_ignicao','preto_fosco',torno(f([0,0,0]),d,[[0,0],[16,0],[16,24],[13,26],[13,38],[0,38]],28),36);pega('r_chave_corpo','interruptor_ignicao__capa','preto_fosco');pega('r_chave_miolo','interruptor_ignicao__miolo','zinco');pega('r_chave','interruptor_ignicao__chave','zinco');
    ch.no('CH',[1040,1010,24]);ch.liga('CH','con_ignicao.c');[['bat1',4,4],['vo1',4,-4],['bat2',-4,4],['vo2',-4,-4]].forEach(([n,u,s])=>pn('interruptor_ignicao.'+n,f([26+u,14,s]),'CH',[f([26+u,22,s+2])]))}
  /* sobe de cada lado e vai por baixo do guidão até os punhos */
  for(const s of LD){const l=s>0?'D':'E',z=p=>[p[0],p[1],p[2]*s];nos({['H1'+l]:z([1064,976,102]),['H2'+l]:z([1040,1010,126]),['H3'+l]:z([885,1094,186]),['H4'+l]:z([846,1086,226])});
    ch.liga('H2'+l,'H3'+l,[[1006,1028,136],[976,1048,140],[946,1064,146],[920,1077,156],[902,1086,168]].map(z));tronco('H1'+l,'H2'+l);tronco('H3'+l,'H4'+l)}
  ch.liga('P1','H1D',[[1064,934,84]]);for(const k of ['con_guidao_esq','con_buzina_punho','con_seta_diant_esq'])ch.liga(k+'.c','H1E',[[1070,924,-90]]);
  /* punhos */
  pega('r_interruptor_d','interruptor_partida__corpo','preto_fosco');pega('r_interruptor_botao1_d','interruptor_partida','ambar');pega('r_interruptor_botao0_d','interruptor_motor','vermelho');
  pega('r_interruptor_e','interruptor_setas__corpo','preto_fosco');pega('r_interruptor_botao0_e','comutador_farol','prata');pega('r_interruptor_botao1_e','interruptor_setas','prata');pega('r_interruptor_botao2_e','interruptor_buzina','ambar');
  const punho=(id,p,l,via)=>pn(id,p,'H4'+l,[via]);
  punho('interruptor_partida.st',[836,1094,250],'D',[840,1080,240]);punho('interruptor_partida.ig',[842,1094,250],'D',[846,1080,240]);punho('interruptor_motor.batt1',[850,1094,250],'D',[852,1080,240]);punho('interruptor_motor.ig',[856,1094,250],'D',[857,1080,240]);
  emenda('H4D',[['e_ptaz_p',[848,1077,234]]]);
  [['comutador_farol.lo',830],['comutador_farol.hi',835],['comutador_farol.hl',840],['interruptor_setas.l',845],['interruptor_setas.w',850],['interruptor_setas.r',855],['interruptor_buzina.ho',860],['interruptor_buzina.bat',865]].forEach(([id,x],i)=>punho(id,[853+(x-847.5)*.75,1094,-250+(i%2)*5],'E',[x*.5+850*.5,1080,-240]));
  add('c_interruptor_embreagem','preto_fosco',J(caixa([892,1098,-206],[26,10,14],1.6),cil([905,1098,-206],[911,1098,-207],2.4,8)),36);pn('interruptor_embreagem.terra',[878,1097,-203],'H3E',[[872,1092,-198]]);pn('interruptor_embreagem.sinal',[878,1097,-209],'H3E',[[872,1090,-202]]);
  add('c_interruptor_freio_diant','preto_fosco',J(caixa([892,1096,206],[26,10,14],1.6),cil([905,1096,206],[911,1096,207],2.4,8)),36);pn('interruptor_freio_diant.entrada',[878,1095,203],'H3D',[[872,1090,198]]);pn('interruptor_freio_diant.saida',[878,1095,209],'H3D',[[872,1088,202]]);
  /* farol de lâmpada e setas da frente */
  pega('farol_lente','farol__lente','vidro',.15);pega('farol_refletor','farol__refletor','cromado',.15);pega('farol_lampada','farol__lampada','vidro');add('c_farol','preto_fosco',torno([1132,955,0],Xc,[[0,0],[13,0],[13,8],[20,10],[20,22],[9,24],[9,32],[0,32]],26),36);
  ch.no('FA',[1123,953,3]);tronco('con_farol.c','FA');[['alto',5,5],['baixo',5,-5],['terra',-5,0]].forEach(([n,y,z])=>pn('farol.'+n,[1131,955+y,z],'FA'));
  for(const s of LD){const l=s>0?'dir':'esq',a=s>0?'f_d':'f_e',b=s>0?'t1':'t-1';
    for(const [q,m] of [[a,'diant'],[b,'tras']]){pega(`r_pisca_lente_${q}`,`seta_${m}_${l}`,'vidro');pega(`r_pisca_fundo_${q}`,`seta_${m}_${l}__refletor`,'cromado');pega(`r_pisca_haste_${q}`,`seta_${m}_${l}__haste`,'preto_fosco');pega(`r_pisca_lampada_${q}`,`seta_${m}_${l}__lampada`,'ambar')}
    ch.no('SD'+l,[1046,1040,122*s]);tronco('H1'+(s>0?'D':'E'),'SD'+l);
    for(const [n,v] of [['mais',2.4],['terra',-2.4]])pn(`seta_diant_${l}.${n}`,[1046,1061+v,212*s],'SD'+l,[[1040,1054+v,190*s],[1041,1048+v,150*s]])}
  /* ================= Debaixo do assento, atrás, e rabeta (p. 22-22) ================= */
  add('c_diodo','preto_fosco',J(caixa([-44,922,14],[18,12,14],1.5)),36);con('con_diodo',[-26,922,14],[-1,0,0],{cima:Yc,L:14,h:[-4,906,2]});ch.liga('con_diodo.h','A6',[[14,890,-18]]);[['entrada',1],['saida',2]].forEach(([n,i])=>pn('diodo.'+n,cons.con_diodo.ponto(i),'con_diodo.h',[cons.con_diodo.pino_(i,-8)]));
  con('con_lanterna',[-130,886,-12],[-1,0,0],{cima:Yc,L:20,h:[-108,890,-12],c:[-156,884,-8]});tronco('con_lanterna.h','T2');con('con_setas_tras',[-128,900,18],[-1,0,.1],{cima:Yc,forma:0,L:16,h:[-106,902,10],c:[-150,902,22]});tronco('con_setas_tras.h','T2');con('con_placa',[-130,868,-28],[-1,-.1,0],{cima:Yc,L:18,h:[-108,874,-26],c:[-156,862,-26]});tronco('con_placa.h','T2');
  pega('lanterna_lente','lanterna','lente');pega('lanterna_fundo','lanterna__fundo','preto_fosco',.4);add('c_lanterna__soquete','preto_fosco',torno([-182,880,0],[-1,0,0],[[0,0],[9,0],[11,6],[11,30],[0,30]],20),36);add('c_lanterna__lampada','vidro',torno([-212,880,0],[-1,0,0],[[6,0],[9,6],[9,16],[5,23],[0,25]],18),40);ch.no('LA',[-170,882,-4]);tronco('con_lanterna.c','LA');[['lanterna',5],['terra',0],['freio',-5]].forEach(([n,z])=>pn('lanterna.'+n,[-181,880,z],'LA'));
  pega('luz_placa','luz_placa','vidro');add('c_luz_placa__corpo','preto_fosco',caixa([-286,783,0],[24,9,44],2),36);ch.no('PL',[-272,800,-4]);ch.liga('con_placa.c','PL',[[-190,836,-20],[-240,814,-10]]);pn('luz_placa.mais',[-282,788,3],'PL');pn('luz_placa.terra',[-282,788,-3],'PL');
  for(const s of LD){const l=s>0?'dir':'esq';ch.no('ST'+l,[-156,906,60*s]);ch.liga('con_setas_tras.c','ST'+l,s>0?[]:[[-158,902,10]]);for(const [n,v] of [['mais',2.4],['terra',-2.4]])pn(`seta_tras_${l}.${n}`,[-161,905+v,170*s],'ST'+l,[[-153,905+v,140*s],[-153,905+v,100*s]])}
  /* ================= Peças que já existem no modelo do motor ================= */
  const mot=motor({estator:['c_alternador','cobre'],sensor_pulso:['c_sensor_ckp','preto'],motor_partida:['c_motor_partida','fundido'],vela:['c_vela','leitoso'],cachimbo:['c_vela__cachimbo','borracha'],sensor_oxigenio:['c_sensor_oxigenio','aco'],sensor_temperatura:['c_sensor_eot','aco'],interruptor_marcha:['c_interruptor_neutro','preto'],sensor_velocidade:['c_sensor_vs','preto']});
  /* o estator do 3D traz os fios colados, saindo por outro lugar: fica só o que está em volta do virabrequim */
  for(const p of mot)if(p.id==='c_alternador'){const longe=i=>Math.hypot(p.pos[3*i]-735,p.pos[3*i+1]-408)>49||p.pos[3*i+2]<-106,ix=[];for(let i=0;i<p.idx.length;i+=3)if(![0,1,2].some(k=>longe(p.idx[i+k])))ix.push(p.idx[i],p.idx[i+1],p.idx[i+2]);p.idx=ix}
  const gr=new Set(dados.fios.filter(f=>f.grosso).map(f=>f.id));
  return fecha(mot,f=>f.id==='f_cabo_vela'?3.5:gr.has(f.id)?3.1:1.1);
}
