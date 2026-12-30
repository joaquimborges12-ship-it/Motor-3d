// Parte elétrica da Bros 150 ESD com carburador (2003 a 2005): componentes (c_), conectores (x_) e o caminho de cada fio (fios.json).
// Lugares: figuras do suplemento da Honda, p. 21-16 a 21-21 e 21-82. Medidas a olho por essas figuras. Quem liga em quem vem do dados.json do eletricista.
import {readFileSync} from 'fs';
import {tubo,cil,torno,placa,caixa,parafuso,soma,uni} from '../../carenagens/gerador/geo.mjs';
import {J,LD} from './comum.mjs';
import {motor} from './fundo150carb.mjs';
import {abreMoto,leve} from './pronta.mjs';
import {abreKit,eixos,leva,Yc,Zc} from './kit.mjs';
const dados=JSON.parse(readFileSync(new URL('../bros150carb/dados.json',import.meta.url),'utf8')),Xc=[1,0,0];
export function eletrica150carb(){
  const {add,ch,con,pn,sem,emenda,tronco,fusivel,bateria,terra,rele,regulador,bobina,buzina,freioTras,luz,fecha}=abreKit(dados,['f_pulso_a','f_embreagem_b','f_embreagem_c','f_neutro_mais_b','f_freio_tras_a','f_freio_tras_b','f_freio_diant_a']);
  /* Peças que a moto das Carenagens já tem */
  const moto=abreMoto('carenagens/bros150-2003.js'),pega=(de,id,mat,erro=.3,a=36)=>{const p=moto.find(p=>p.id===de);if(!p)throw new Error('sem peça '+de);add('c_'+id,mat,leve(p.m,erro),a)};
  const nos=N=>{for(const k in N)ch.no(k,N[k])};
  /* ================= Tronco: do suporte do farol, pelo lado esquerdo do quadro, até a rabeta ================= */
  nos({F0:[1062,936,-32],F1:[1003,886,-68],F2:[996,784,-52],F3:[896,786,-44],F4:[806,780,-44],F5:[720,750,-44],F6:[650,712,-76],F7:[590,692,-101],F8:[530,668,-96],F9:[470,664,-97],A1:[400,666,-93],A2:[330,686,-104],A3:[260,708,-112],A4:[190,742,-110],A5:[110,775,-106],A6:[30,818,-98],T1:[-34,838,-104],T2:[-92,896,-36]});
  /* desce atrás da coluna, do lado esquerdo, passa por baixo da borda da frente do tanque e só então vai para trás (p. 21-18 e 21-20) */
  ch.liga('F0','F1',[[1036,922,-48],[1008,906,-64]]);ch.liga('F1','F2',[[1022,848,-70],[1026,802,-68],[1019,777,-60]]);tronco('F2','F3','F4','F5','F6','F7','F8','F9','A1','A2','A3','A4','A5','A6','T1');ch.liga('T1','T2',[[-84,862,-90],[-104,884,-66]]);
  sem('F0','F1',['e_vd_3','e_vd_10','e_vd_2','e_lr_2','e_ac_2','e_az','e_pt','e_mr']);sem('F2','F3',['e_ac_1','e_lr_1','e_ptmr_1','e_vd_4']);sem('F3','F4',['e_am','e_ptmr_2','e_vd_1']);
  sem('F4','F5',['e_vdam','e_vd_5','e_vd_7']);sem('F5','F6',['e_vd_8','e_vd_6']);sem('F7','F8',['e_vcvm']);sem('F9','A1',['e_vdvm']);sem('A6','T1',['e_vd_9','e_vd_11']);
  /* ================= Atrás da tampa lateral esquerda ================= */
  const B=bateria([374,606,-46],[62,106,113],1,-1,true);
  add('c_bateria__cinta','borracha',J(caixa([374,612,-78.4],[16,90,1.6],.4)),36);
  /* módulo de ignição: em pé na frente da bateria, com o conector por cima dela */
  add('c_icm','preto_fosco',J(caixa([461,632,-58],[32,96,40],2.5),caixa([461,682,-58],[24,6,30],1.5),caixa([461,632,-79],[24,70,3],1)),36);
  con('con_icm',[434,674,-57],Xc,{cima:Yc,L:22,h:[404,679,-54]});ch.liga('con_icm.h','A1',[[386,678,-66],[384,672,-86]]);
  const RP=[284,604,-54],rp=rele('rele_partida',RP,Yc,Xc,[40,32,40]);
  add('c_rele_partida__terminais','metal',J([-10,10].map(s=>J(cil(rp([-20,4,s]),rp([-31,4,s]),4,14),torno(rp([-26,4,s]),Yc,[[3,0],[7,0],[7,3],[3,3]],16)))));
  con('con_rele_partida',rp([30,0,0]),[0,-1,0],{cima:Xc,mat:'vermelho',L:20,h:[284,662,-62],c:rp([12,0,0])});ch.liga('con_rele_partida.h','A2',[[292,676,-78]]);
  add('c_fusivel_principal','vermelho',J(caixa(rp([8,0,-22]),[17,15,8],1),caixa(rp([8,0,-25]),[19,18,5],.6)),36);
  pn('fusivel_principal.entrada',rp([4,-4,-17]),'con_rele_partida.c');pn('fusivel_principal.saida_chave',rp([12,4,-17]),'con_rele_partida.c');pn('fusivel_principal.saida_regulador',rp([12,-4,-17]),'con_rele_partida.c');
  pn('rele_partida.bobina_mais',rp([14,-4,4]),'con_rele_partida.c');pn('rele_partida.bobina_comando',rp([14,4,4]),'con_rele_partida.c');
  /* caixa com os dois fusíveis pequenos, em cima do relé, e o diodo */
  [['fusivel_secundario',254,'fusivel2'],['fusivel_setas',232,'ambar']].forEach(([id,x,cor])=>{const g=fusivel(id,[x,676,-52],cor,[0,0,-1],Xc),n='N_'+id;ch.no(n,[x+4,694,-66]);tronco(n,'A3');pn(id+'.entrada',g(1),n,[[x+4,686,-28]]);pn(id+'.saida',g(-1),n,[[x-4,686,-28]])});
  add('c_diodo','preto_fosco',caixa([208,694,-60],[18,20,14],2),36);con('con_diodo',[208,716,-60],[0,-1,0],{cima:Xc,L:16,h:[212,734,-68]});ch.liga('con_diodo.h','A4',[[204,744,-90]]);
  /* cabos grossos: cada um no seu caminho */
  const grosso=(a,b,via)=>{ch.no(a,via[0]).no(b,via[via.length-1]).liga(a,b,via.slice(1,-1))};
  const bm=B(1),bn=B(-1);
  grosso('G1','G2',[[326,676,-34],[312,650,-24],[300,598,-14],[300,572,-24]]);pn('bateria.mais',bm,'G1');pn('rele_partida.bateria',rp([-31,4,10]),'G2');
  grosso('G3','G4',[[284,566,-70],[300,546,-66],[340,536,-58],[400,530,-58],[455,518,-60],[510,530,-54],[552,546,-46],[596,560,-34],[623,562,-18]]);pn('rele_partida.motor',rp([-31,4,-10]),'G3');pn('motor_partida.mais',[646.5,545,-10],'G4');add('c_motor_partida__terminal','metal',J(torno([652,530,-10],uni([-.35,1,0]),[[7,0],[7,5],[3,5],[3,16],[0,16]],18)));
  grosso('G5','G6',[[424,668,-82],[438,652,-84],[438,610,-80],[440,556,-62],[474,530,-46],[530,546,-36],[560,556,0],[590,548,28],[630,552,36],[669,562,44]]);pn('bateria.menos',bn,'G5');
  {const f=terra('terra_bateria',[683,522,52],Zc,Yc,1,[.5],placa([[671,510],[695,510],[695,534],[671,534]],46,51,{ch:2}));pn('terra_bateria.cabo',f(0),'G6',[f(0,10)])}
  /* ================= Debaixo do tanque ================= */
  /* regulador em pé, logo atrás da coluna, do lado esquerdo e embaixo do tanque: aletas para cima, conector embaixo (p. 21-18) */
  {const pl=(w,y0,y1,k,z0,z1)=>placa([[942-w,y0],[942+w,y0],[942+w,y1-k],[942+w-k,y1],[942-w+k,y1],[942-w,y1-k]],z0,z1,{ch:1.2});
    add('c_regulador_retificador','fundido',J(pl(20,838,882,11,-48,-40),...Array.from({length:7},(_,i)=>caixa([926.5+i*5.2,857,-51],[2,24,7],.4))),34);
    add('c_regulador_retificador__corpo','preto_fosco',pl(17,841,878,9,-41,-33),36);add('c_regulador_retificador__parafusos','zinco',parafuso([942,875,-48],[0,0,-1],4,3.5));
    add('c_regulador_retificador__suporte','preto',J(caixa([942,872,-30],[16,14,8],1)),36);
    con('con_regulador',[942,828,-42],[0,1,0],{cima:Zc,h:[941,806,-43]});ch.liga('con_regulador.h','F3',[[934,794,-43]])}
  {const f=bobina([826,868,48],[-.62,-.78,0],Zc);add('c_bobina__suporte','preto',J(caixa([830,858,26],[40,26,10],1.5)),36);
    con('con_bobina',[872,892,34],[-1,-.3,.1],{cima:Yc,L:22,h:[894,882,30],c:[856,890,44]});ch.liga('con_bobina.h','F3',[[900,850,24],[900,804,-10]]);pn('bobina.comando',f([-30,0,8]),'con_bobina.c',[f([-42,2,7])]);
    /* a bobina se aterra pelo parafuso do suporte: é o mesmo ponto do terminal verde */
    pn('bobina.terra',[826,842,20],'con_bobina.c');
    const a=f([44,0,0]);ch.no('V0',f([66,0,2]));ch.no('V1',[774,672,82]);ch.liga('V0','V1',[[770,792,46],[768,748,47],[772,712,72]]);pn('bobina.alta',a,'V0');pn('vela.terminal',[771,648,81],'V1',[[773,660,82]])}
  {const f=terra('terra_chassi',[820,848,31],[0,0,-1],Yc,1,[Math.PI*1.25],placa([[806,834],[834,834],[834,862],[806,862]],31,37,{ch:2}));ch.no('TC',[811,796,-34]);tronco('TC','F4');pn('terra_chassi.t1',f(0),'TC',[f(0,8),[798,832,24],[798,812,32],[800,790,24],[804,780,-6]])}
  {const f=buzina([960,745,58],uni([.55,0,.84]));add('c_buzina__suporte','preto',tubo([f([-18,0,0]),f([-30,8,0]),[946,764,16]],4,{lados:8}),36);ch.no('BZ',[942,806,46]);ch.liga('BZ','F3',[[932,806,38],[914,804,22],[900,796,-10]]);pn('buzina.mais',f([-14,31,9]),'BZ',[f([-18,40,6])]);pn('buzina.terra',f([-14,31,-9]),'BZ',[f([-18,40,-4])])}
  /* ---------- Capa de borracha atrás do cilindro, no lado esquerdo ---------- */
  ch.no('CB',[646,692,-70]);tronco('CB','F6');
  con('con_motor',[628,646,-62],[.1,-1,0],{cima:Zc,mat:'leitoso',L:20,h:[628,672,-64],c:[634,616,-66]});con('con_pulso',[652,646,-62],[.1,-1,0],{cima:Zc,L:22,h:[650,672,-64],c:[656,616,-70]});
  for(const k of ['con_motor','con_pulso'])tronco(k+'.h','CB');
  ch.no('AL',[647,542,-62]);ch.liga('con_motor.c','AL',[[634,584,-72],[638,562,-66]]);ch.liga('con_pulso.c','AL',[[652,586,-72],[646,562,-68]]);
  /* entra por cima e por trás da tampa esquerda, rente à carcaça */
  {const v=(a,b)=>[[660,535-b,-68+a],[668,525-b,-72+a],[675,511-b,-73+a],[684,488-b,-74+a]];pn('alternador.carga',[690,468,-86],'AL',v(0,0).reverse());pn('alternador.luzes',[687,465,-84],'AL',v(2.6,1).reverse());pn('alternador.terra',[688,471,-88],'AL',v(1.2,3).reverse());pn('sensor_pulso.sinal',[700,488,-90],'AL',v(0,-2.6).slice(0,3).concat([[689,488,-76]]).reverse())}
  ch.no('NE',[634,400,-73]);ch.liga('con_motor.c','NE',[[610,582,-86],[616,556,-74],[624,524,-72],[630,480,-72],[631,440,-73]]);pn('interruptor_neutro.sinal',[641,368,-65],'NE',[[637,382,-70]]);
  /* freio de trás */
  con('con_freio_tras',[668,726,40],[-1,-.1,.1],{cima:Yc,mat:'leitoso',L:20,h:[694,732,24],c:[642,722,46]});ch.liga('con_freio_tras.h','F5',[[712,738,6],[718,734,-24]]);ch.no('FT',[436,512,114]);ch.liga('con_freio_tras.c','FT',[[612,700,86],[572,646,107],[530,600,108],[480,556,110]]);
  freioTras([440,498,114],[446,392,116]);pn('interruptor_freio_tras.entrada',[438.6,498,114],'FT');pn('interruptor_freio_tras.saida',[441.6,498,114],'FT');
  /* ================= Atrás do farol ================= */
  /* fileira de quatro conectores embaixo do painel: da direita para a esquerda, punho direito, painel, punho esquerdo e embreagem */
  const Y0=988,X0=1072;
  add('c_painel__suporte_conectores','preto',caixa([X0-14,Y0-2,3],[3,20,104],1),36);
  con('con_guidao_dir',[X0,Y0,45],Yc,{cima:Xc,h:[X0-2,958,36],c:[X0,1012,50]});con('con_painel',[X0,Y0,19],Yc,{cima:Xc,h:[X0-2,956,14],c:[X0-6,1014,18],filas:[4,5]});
  con('con_guidao_esq',[X0,Y0,-11],Yc,{cima:Xc,h:[X0-2,956,-10],c:[X0,1012,-16],filas:[4,5]});con('con_embreagem',[X0,Y0,-36],Yc,{cima:Xc,L:20,h:[X0-2,958,-32],c:[X0,1012,-40]});
  con('con_ignicao',[1066,Y0,-58],Yc,{cima:Xc,L:20,h:[1062,958,-50],c:[1060,1010,-54]});con('con_setas_diant',[1066,Y0,74],Yc,{cima:Xc,forma:0,L:16,h:[1064,960,64],c:[1068,1006,78]});
  tronco('con_setas_diant.h','con_guidao_dir.h','con_painel.h','con_guidao_esq.h','con_embreagem.h','con_ignicao.h');tronco('con_painel.h','F0');tronco('con_guidao_esq.h','F0');tronco('con_embreagem.h','F0');
  /* ramo do farol: a lâmpada e o relé das setas embaixo dela */
  con('con_farol',[1098,954,0],Xc,{cima:Yc,mat:'leitoso',L:18,h:[1080,938,8],c:[1112,954,0]});ch.liga('con_farol.h','F0',[[1074,924,2]]);
  rele('rele_setas',[1108,888,26],[0,-1,0],Xc,[28,30,24]);con('con_rele_setas',[1108,914,26],[0,-1,0],{cima:Xc,L:16,h:[1100,932,26]});tronco('con_rele_setas.h','con_farol.h');
  /* sobe de cada lado e vai por baixo do guidão até os punhos */
  for(const s of LD){const l=s>0?'D':'E',z=p=>[p[0],p[1],p[2]*s];nos({['H1'+l]:z([1092,1000,98]),['H2'+l]:z([1050,1062,102]),['H3'+l]:z([885,1094,186]),['H4'+l]:z([846,1086,226])});
    ch.liga('H2'+l,'H3'+l,[[990,1072,106],[946,1068,116],[918,1078,140],[902,1086,160]].map(z));tronco('H1'+l,'H2'+l);tronco('H3'+l,'H4'+l);ch.liga(s>0?'con_guidao_dir.c':'con_guidao_esq.c','H1'+l,[[1086,1018,70*s]])}
  tronco('con_embreagem.c','con_guidao_esq.c');
  /* punhos */
  pega('r_interruptor_d','interruptor_partida__corpo','preto_fosco');pega('r_interruptor_botao1_d','interruptor_partida','ambar');pega('r_interruptor_botao0_d','interruptor_motor','vermelho');
  pega('r_interruptor_e','interruptor_setas__corpo','preto_fosco');pega('r_interruptor_botao0_e','comutador_farol','prata');pega('r_interruptor_botao1_e','interruptor_setas','prata');pega('r_interruptor_botao2_e','interruptor_buzina','ambar');
  const punho=(id,p,l,via)=>pn(id,p,'H4'+l,[via]);
  punho('interruptor_partida.st',[836,1094,250],'D',[840,1080,240]);punho('interruptor_partida.ig',[842,1094,250],'D',[846,1080,240]);punho('interruptor_motor.bat5',[850,1094,250],'D',[852,1080,240]);punho('interruptor_motor.ig',[856,1094,250],'D',[857,1080,240]);
  add('c_interruptor_iluminacao','prata',J(caixa([850,1152.5,-246],[22,3,12],1),caixa([846,1156,-246],[8,6,9],1.2)),36);
  [['interruptor_iluminacao.hl',828],['interruptor_iluminacao.bat4',831.6],['interruptor_iluminacao.tl',835.2],['comutador_farol.lo',838.8],['comutador_farol.hi',842.4],['comutador_farol.hl',846],['interruptor_setas.l',849.6],['interruptor_setas.w',853.2],['interruptor_setas.r',856.8],['interruptor_buzina.ho',860.4],['interruptor_buzina.bat3',864]].forEach(([id,x],i)=>punho(id,[853+(x-847.5)*.75,1094,-250+(i%3)*4],'E',[x*.5+850*.5,1080-(i%2)*2,-240]));
  add('c_interruptor_embreagem','preto_fosco',J(caixa([892,1098,-206],[26,10,14],1.6),cil([905,1098,-206],[911,1098,-207],2.4,8)),36);pn('interruptor_embreagem.terra',[878,1097,-203],'H3E',[[872,1092,-198]]);pn('interruptor_embreagem.sinal',[878,1097,-209],'H3E',[[872,1090,-202]]);
  add('c_interruptor_freio_diant','preto_fosco',J(caixa([892,1096,206],[26,10,14],1.6),cil([905,1096,206],[911,1096,207],2.4,8)),36);pn('interruptor_freio_diant.entrada',[878,1095,203],'H3D',[[872,1090,198]]);pn('interruptor_freio_diant.saida',[878,1095,209],'H3D',[[872,1088,202]]);
  /* chave, no centro */
  pega('r_chave_corpo','interruptor_ignicao','preto_fosco');pega('r_chave_miolo','interruptor_ignicao__miolo','zinco');pega('r_chave','interruptor_ignicao__chave','preto_fosco');
  ch.no('CH',[1036,972,14]);ch.liga('CH','con_ignicao.c',[[1038,968,-26],[1046,980,-52],[1050,1002,-56]]);[['bat1',4],['bat2',-4]].forEach(([n,s])=>pn('interruptor_ignicao.'+n,[1024,996,35+s],'CH',[[1030,982,33+s]]));
  /* painel: caixa e mostradores da moto, com as lâmpadas por dentro */
  pega('r_painel_es','painel','preto_fosco');pega('r_painel_moldura_es','painel__moldura','preto_brilho');pega('r_mostrador_es','painel__mostrador','leitoso');pega('r_ponteiro_es','painel__ponteiro','vermelho');
  {const e=eixos(uni([-.66,.75,0]),[.75,.66,0]),f=leva([976,1078,0],e);ch.no('PI',f([-65,41,0]));const e2=eixos([-.88,.48,0],[.48,.88,0]),f2=leva([993,1102,0],e2);tronco('con_painel.c','PI');
    for(const [id,u,s,cor,l] of [['luz_neutro',-1,-22,'verde',['comando','mais']],['luz_setas',-1,-38,'verde',['esquerda','direita']],['luz_farol_alto',-1,-54,'azul',['mais','terra']],['luz_painel',0,14,'vidro',['mais','terra']]]){
      const j=id==='luz_painel',n0=(j?e:e2)[0],g=q=>j?f([q[0]+4,q[1],q[2]]):f2([q[0]-2,q[1],q[2]]);add('c_'+id,cor,torno(g([0,u,s]),n0,[[0,5],[3,4.6],[4,3],[4,-4],[3,-5],[3,-9],[0,-9]],16),40);add('c_'+id+'__soquete','borracha',torno(g([-21,u,s]),n0,[[0,0],[5.5,0],[5.5,12],[4,14]],16),40);
      l.forEach((n,i)=>pn(id+'.'+n,g([-21,u+(i?-2:2),s]),'PI',[g([-31,u*.8+(i?-2:2),s*.8])]))}
    emenda('PI',[['e_painel_vd',f([-58,34,8])]])}
  /* farol e setas da frente */
  pega('farol_lente','farol__lente','vidro',.4);pega('farol_refletor','farol__refletor','cromado',.6);pega('farol_lampada','farol__lampada','vidro');
  add('c_farol','preto_fosco',torno([1112,954,0],[1,0,0],[[0,0],[13,0],[20,4],[22,12],[22,18],[17,22],[17,27],[0,27]],30),40);[['alto',5,5],['baixo',5,-5],['terra',-5,0]].forEach(([n,y,z])=>pn('farol.'+n,[1112,954+y*.6,z],'con_farol.c'));
  for(const s of LD){const l=s>0?'dir':'esq',k=s>0?'1':'-1';
    for(const [q,m] of [['f','diant'],['t','tras']]){pega(`r_pisca_lente_${q}${k}`,`seta_${m}_${l}`,'ambar');pega(`r_pisca_fundo_${q}${k}`,`seta_${m}_${l}__refletor`,'cromado');pega(`r_pisca_haste_${q}${k}`,`seta_${m}_${l}__haste`,'preto_fosco');pega(`r_pisca_lampada_${q}${k}`,`seta_${m}_${l}__lampada`,'vidro')}
    ch.no('SD'+l,[1040,1000,106*s]);if(s>0)ch.liga('con_setas_diant.c','SDdir',[[1060,1010,96]]);else ch.liga('con_setas_diant.c','SDesq',[[1086,1012,60],[1092,1016,0],[1088,1012,-60],[1062,1006,-98]]);
    for(const [n,v] of [['mais',2.4],['terra',-2.4]])pn(`seta_diant_${l}.${n}`,[1003,1034+v,166*s],'SD'+l,[[1002,1012+v,158*s],[1016,1004+v,130*s]])}
  /* ================= Rabeta ================= */
  con('con_lanterna',[-116,906,-14],[-1,.15,0],{cima:Yc,mat:'leitoso',L:20,h:[-94,900,-18],c:[-142,912,-10]});tronco('con_lanterna.h','T2');con('con_setas_tras',[-112,896,22],[-1,.1,.1],{cima:Yc,forma:0,L:16,h:[-90,894,12],c:[-138,898,26]});tronco('con_setas_tras.h','T2');
  pega('lanterna_lente','lanterna','lente');pega('lanterna_fundo','lanterna__fundo','preto_fosco',.4);{const b=[-222,901,0];add('c_lanterna__lampada','vidro',torno(b,[-1,0,0],[[7,-12],[7,2],[9,8],[9,16],[6,22],[0,24]],18),40);ch.no('LA',[-184,903,-4]);tronco('con_lanterna.c','LA');[['lanterna',5],['terra',0],['freio',-5]].forEach(([n,z])=>pn('lanterna.'+n,[-209,901,z],'LA'))}
  for(const s of LD){const l=s>0?'dir':'esq';ch.no('ST'+l,[-156,878,22*s]);ch.liga('con_setas_tras.c','ST'+l,s>0?[]:[[-152,890,6]]);for(const [n,v] of [['mais',2.4],['terra',-2.4]])pn(`seta_tras_${l}.${n}`,[-170,873+v,104*s],'ST'+l,[[-168,873+v,48*s]])}
  /* ================= Peças que já existem no modelo do motor ================= */
  const mot=motor({estator:['c_alternador','cobre'],sensor_pulso:['c_sensor_pulso','preto'],motor_partida:['c_motor_partida','fundido'],vela:['c_vela','leitoso'],interruptor_neutro:['c_interruptor_neutro','preto']});
  add('c_vela__cachimbo','borracha',tubo([[760,597,46],[764,612,62],[768,634,78],[771,650,81]],q=>q<.55?9:11,{lados:16}),40);
  /* o estator do 3D traz os fios colados, saindo por outro lugar: fica só o que está em volta do virabrequim */
  for(const p of mot)if(p.id==='c_alternador'){const longe=i=>Math.hypot(p.pos[3*i]-718,p.pos[3*i+1]-430)>49||p.pos[3*i+2]<-106,ix=[];for(let i=0;i<p.idx.length;i+=3)if(![0,1,2].some(k=>longe(p.idx[i+k])))ix.push(p.idx[i],p.idx[i+1],p.idx[i+2]);p.idx=ix}
  const gr=new Set(dados.fios.filter(f=>f.grosso).map(f=>f.id));
  return fecha(mot,f=>f.id==='f_cabo_vela'?3.5:gr.has(f.id)?3.1:1.1);
}
