/* Qual moto o site mostra: Pop 100, Pop 110i, Biz 125, Bros 150, Bros 160, CG 125 Fan 2008, CG 125 Fan 2009 ou Africa Twin.
   Aqui ficam os números e os textos que mudam de uma moto para a outra. As peças ficam em:
     Bros 150: motor-modelo.js,     textos-pecas.js,     textos-injecao.js     e pasta fotos/
     Bros 160: motor-modelo-160.js, textos-pecas-160.js, textos-injecao-160.js e pasta fotos160/
     Pop 100:  motor-modelo-100.js, textos-pecas-100.js, textos-injecao-100.js e pasta fotos100/
     Pop 110i: motor-modelo-110.js, textos-pecas-110.js, textos-injecao-110.js e pasta fotos110/
     Biz 125:  motor-modelo-125.js, textos-pecas-125.js, textos-injecao-125.js e pasta fotos125/
     Fan 2008: motor-modelo-2008.js, textos-pecas-2008.js, textos-injecao-2008.js e pasta fotos2008/
     Fan 2009: motor-modelo-2009.js, textos-pecas-2009.js, textos-injecao-2009.js e pasta fotos2009/
     Africa Twin: motor-modelo-1000.js, textos-pecas-1000.js, textos-injecao-1000.js e pasta fotos1000/
   Só os arquivos da moto escolhida são baixados. */
(function(){
'use strict';
const MOTOS={
100:{
  queima:{lenta:9,vela:[-14,-145,25],voo:55,cabeca:12,tubo:9,nevoa:[[-83,132],[-100,137],[-129,137],[-145,128],[-150,110],[-154,81],[-155,61],[-148,48],[-141,39]],entra:[[-72,138],[-100,137],[-129,137],[-145,128],[-150,110],[-154,81],[-155,61],[-148,48],[-141,39]],sai:[[-152,8],[-162,6],[-166,-8],[-169,-25],[-172,-42]],vista:{c:[0,-130,72],r:104}},
  nome:'Pop 100', dados:'97,1 cc, 4 marchas, carburador', quadro:'Carburador, 4 marchas',   // quadro = o detalhe na tela de escolha
  carburador:true,   // a tela Ver o carburador no lugar da injeção
  marchas:{1:[12,34],2:[17,29],3:[21,26],4:[24,23]},
  primaria:[17,69], pinhao:14, coroa:35, raioRoda:.25,
  molaValvula:26.6, escalaValvula:8, taxa:'8,8',
  bomba:-14/25, rotorBomba:-14/25*.8,
  sobe:0,
  fotos:'fotos100/',
  vistas:{tempos:{c:[0,-92,36],r:180},motor:{c:[0,-62,36],r:222},cambio:{c:[-10,55,-5],r:165}},
  // Câmbio de 4 marchas: onde cada garfo fica em N, 1, 2, 3 e 4, em mm, quem anda junto com ele e as engrenagens que giram soltas.
  cambio4:{garfos:{engate_m:[0,0,3.6,0,-3.6],engate_c:[0,3.6,0,-3.6,0]},deslizam:{desliza_motora3:'engate_m',desliza_movida2:'engate_c'},
    livres:{1:'movida',2:'motora',3:'movida',4:'motora'},
    kick:12/22,engata:2.1},
  casca:'parafusos_carcaca parafusos_tampa_dir parafusos_tampa_esq medidor_oleo oring_medidor suporte_cabo parafusos_suporte_cabo tampa_val_adm tampa_val_esc oring_val_adm oring_val_esc base_estator parafusos_base oring_base retentor_vira tampa_lateral oring_lateral tampa_lateral_dir junta_lateral_dir parafusos_lat_dir parafuso_longo parafuso_lat1 tubo_pair junta_pair parafusos_pair tampao_borracha pino_dir1 pino_dir2',
  fica:'',cambio:'',
  aba:{nome:'Ver o carburador',cartao:'Cuba, boia, agulha e giclês'},
  textos:{
    'm-primaria':'17 e 69 dentes',
    'm-nota-vel':'Os números de dentes vêm do manual de serviço. A velocidade usa uma coroa de 35 dentes e o raio da roda estimado em 250 mm.',
    'm-rodape':'Projeto educativo independente, sem ligação com a Honda. O motor foi modelado a partir de uma Pop 100 de 2009 a 2011, de 97,1 cc, com carburador. Várias formas e medidas são aproximadas: serve para estudar, não para fabricar peças.'
  },
  resumo:'Explore em 3D um motor de moto de 100 cilindradas: os quatro tempos em corte, o motor funcionando com embreagem, quatro marchas e pedal de partida, o carburador por dentro e cada peça com o nome.'
},
110:{
  queima:{lenta:5,vela:[-14,-152,27],voo:28,cabeca:12,tubo:9,bico:[[-151,127],[-156,110],[-161,88],[-163,65],[-156,49]],entra:[[-90,135],[-136,135],[-152,130],[-160,112],[-163,84],[-163,61],[-156,48],[-150,39]],sai:[[-159,10],[-169,9],[-175,-2],[-179,-25],[-182,-42]],vista:{c:[0,-136,72],r:104}},
  nome:'Pop 110i', dados:'109,1 cc, 4 marchas, injeção eletrônica', quadro:'Injeção, 4 marchas',
  marchas:{1:[13,34],2:[18,28],3:[22,25],4:[24,22]},
  primaria:[17,69], pinhao:14, coroa:34, raioRoda:.25,
  molaValvula:26.6, escalaValvula:10, taxa:'9,3',
  bomba:-16/23, rotorBomba:-16/23*.8,
  sobe:0,
  fotos:'fotos110/',
  vistas:{tempos:{c:[0,-102,22],r:182},motor:{c:[0,-76,34],r:234},cambio:{c:[-10,55,-5],r:165}},
  cambio4:{garfos:{engate_m:[0,0,3.6,-3.6,0],engate_c:[0,-3.6,0,0,3.6]},deslizam:{desliza_motora4:'engate_m',desliza_movida3:'engate_c'},
    livres:{1:'movida',2:'motora',3:'motora',4:'movida'},
    kick:13/23,engata:-2.1},
  casca:'parafusos_carcaca parafusos_tampa_dir parafusos_tampa_esq medidor_oleo oring_medidor suporte_cabo parafusos_suporte_cabo tampa_pinhao parafusos_pinhao tampao_30 oring_30 tampao_14 oring_14 parafuso_tampa1 borracha_tampa1 parafuso_tampa2 borracha_tampa2 parafuso_lat1 parafuso_lat2 abracadeira_eot protetor_eot paraf_protetor_eot arruela_eot protetor_o2 paraf_protetor_o2 pino_dir1 pino_dir2 pino_esq1 pino_esq2',
  fica:'',cambio:'',
  aba:{nome:'Ver a injeção',cartao:'Corpo do acelerador e bico'},
  textos:{
    'm-primaria':'17 e 69 dentes',
    'm-nota-vel':'Os números de dentes vêm do manual de serviço. A velocidade usa uma coroa de 34 dentes e o raio da roda estimado em 250 mm.',
    'm-rodape':'Projeto educativo independente, sem ligação com a Honda. O motor foi modelado a partir de uma Pop 110i de 2016, de 109,1 cc, com partida a pedal. Várias formas e medidas são aproximadas: serve para estudar, não para fabricar peças.'
  },
  resumo:'Explore em 3D um motor de moto de 110 cilindradas: os quatro tempos em corte, o motor funcionando com embreagem, quatro marchas e pedal de partida, a injeção eletrônica e cada peça com o nome.'
},
125:{
  queima:{lenta:10,vela:[-15,-148,26],voo:30,cabeca:12,tubo:10,bico:[[-135,134],[-143,124],[-151,106],[-156,85],[-158,64],[-151,50]],entra:[[-148,172],[-150,129],[-152,103],[-157,83],[-158,63],[-151,49],[-144,40]],sai:[[-155,11],[-165,14],[-170,3],[-173,-23],[-176,-42]],vista:{c:[0,-134,88],r:106}},
  nome:'Biz 125', dados:'124,9 cc, 4 marchas, injeção eletrônica', quadro:'Injeção, 4 marchas',
  marchas:{1:[14,35],2:[20,31],3:[20,23],4:[26,24]},
  primaria:[20,67], pinhao:14, coroa:34, raioRoda:.258,
  molaValvula:26.6, escalaValvula:10, taxa:'9,3',
  bomba:-20/36, rotorBomba:-20/36*.875,
  sobe:0,
  fotos:'fotos125/',
  vistas:{tempos:{c:[0,-102,22],r:182},motor:{c:[0,-40,34],r:250},cambio:{c:[-20,55,-5],r:190}},
  cambio4:{garfos:{engate_m:[0,0,3.6,-3.6,0],engate_c:[0,-3.6,0,0,3.6]},rotativo:true,deslizam:{desliza_motora4:'engate_m',desliza_movida3:'engate_c'},
    livres:{1:'movida',2:'motora',3:'motora',4:'movida'},
    kick:14/22,engata:-2.1},
  // Embreagem centrífuga: a rotação em que os contrapesos começam a encostar e a rotação em que já não patinam. As duas são estimadas.
  centrifuga:[1800,3200],
  // Partida elétrica: voltas da engrenagem redutora e do pinhão do motor de partida para cada volta do virabrequim.
  partida:[-57/17,57/17*57/10],
  casca:'parafusos_carcaca parafusos_tampa_dir parafusos_tampa_esq medidor_oleo oring_medidor protetor_dir parafusos_protetor tampa_pinhao parafusos_tampa_pinhao tampao_30 oring_30 tampao_14 oring_14 tampa_valvula_adm tampa_valvula_esc oring_valvula_adm oring_valvula_esc parafusos_tampa_valvula_adm parafusos_tampa_valvula_esc tampa_lateral oring_lateral arruela_longo suporte_escudo_esq suporte_escudo_dir borracha_suporte_esq borracha_suporte_dir bucha_suporte_esq bucha_suporte_dir parafuso_suporte_esq parafuso_suporte_dir',
  fica:'',
  cambio:'motora_bomba pino_motora_bomba placa_centrifuga embreagem_interna contrapesos borrachas_centrifuga molas_centrifuga assento_friccao mola_friccao placa_lateral presilhas_centrifuga arruela_trava arruela_centrifuga junta_filtro tampa_filtro parafusos_filtro porca_centrifuga carcaca_centrifuga engrenagem_secundaria presilha_secundaria mola_secundaria retentor_secundaria pino_secundaria roletes_catraca molas_catraca arruela_catraca presilha_catraca',
  aba:{nome:'Ver a injeção',cartao:'Corpo do acelerador e bico'},
  textos:{
    'm-primaria':'20 e 67 dentes',
    'm-nota-vel':'Os números de dentes vêm do manual de serviço. A velocidade usa uma coroa de 34 dentes e o raio da roda estimado em 258 mm. A rotação em que a embreagem centrífuga começa a pegar também é estimada.',
    'm-rodape':'Projeto educativo independente, sem ligação com a Honda. O motor foi modelado a partir de uma Biz 125 de 2009, de 124,9 cc, com partida elétrica e a pedal. Várias formas e medidas são aproximadas: serve para estudar, não para fabricar peças.'
  },
  resumo:'Explore em 3D um motor de moto de 125 cilindradas: os quatro tempos em corte, o motor funcionando com embreagem centrífuga, quatro marchas e partida elétrica ou a pedal, a injeção eletrônica e cada peça com o nome.'
},
150:{
  queima:{lenta:8,vela:[-18,-37,139],voo:30,cabeca:14,tubo:11,bico:[[48,198],[44,188],[29,180],[8,174],[-10,165],[-21,155]],entra:[[89,197],[71,191],[29,179],[8,174],[-10,166],[-23,157],[-26,145]],sai:[[-57,142],[-69,145],[-88,149],[-108,145],[-129,138]],vista:{c:[0,-14,147],r:95}},
  nome:'Bros 150', dados:'149,2 cc, 2009 a 2011, injeção eletrônica, partida elétrica', quadro:'2009 a 2011, injeção',
  marchas:{1:[14,39],2:[16,30],3:[22,31],4:[25,28],5:[32,30]},   // dentes: eixo primário, eixo secundário
  primaria:[20,67], pinhao:17, coroa:49, raioRoda:.315,
  molaValvula:28.4,              // altura da mola montada, em mm
  escalaValvula:8,               // topo do gráfico das válvulas, em mm
  bomba:-.625, rotorBomba:-.5,   // voltas da bomba de óleo para cada volta do motor
  partida:[-58/15,58/15*5.3],    // engrenagem intermediária e pinhão da partida, para cada volta da movida
  sobe:12.7, sobeEscape:19,      // quanto o comando (e a admissão) e a saída do escape ficam acima do primeiro desenho da 150, em mm
  fotos:'fotos/',
  vistas:{tempos:{c:[0,-6,103],r:195},motor:{c:[0,-11,69],r:250},cambio:{c:[-10,48,8],r:165}},
  // Peças de fora e do câmbio que ficam depois da lista antiga do modelo.
  casca:'medidor_oleo oring_medidor parafusos_carcaca parafuso_carcaca_dir tampao_32 tampao_14 oring_32 oring_14 tampa_pinhao paraf_tampa_pinhao suporte_cabo parafuso_lat1 parafuso_lat2 pino_dir1 pino_dir2 pino_esq1 pino_esq2 pino_carc1 pino_carc2 parafuso_tampa_lateral arruela_tampa_lateral',
  fica:'placas_rol_vira',
  cambio:'guia_pinhao mola_seletor pino_seletor arruela_embreagem mola_retorno_braco retentor_braco retentor_saida trava_varao_a trava_varao_b mola_posicionador arruela_ponta anel_ponta',
  resumo:'Explore em 3D um motor de moto de 150 cilindradas: os quatro tempos em corte, o motor funcionando com embreagem e cinco marchas, o corpo do acelerador com os sensores e o bico e cada peça com o nome. Motor de 2009 a 2011, com injeção eletrônica. A Bros 150 até 2008 usa carburador.',
  // A versão KS tem endereço próprio (?moto=150&versao=ks). É a de 2006 a 2008, com carburador e partida a pedal. As peças e os textos dela ficam em versoes-150.js e textos-injecao-ks.js.
  // Sem "bico", a queima mostra a névoa contínua do carburador e não corta a gasolina com o acelerador solto. Ponto na lenta: 8 graus, manual da CG 150 Titan, motor de mesma medida.
  versoes:{ks:{nome:'Bros 150 KS',dados:'149,2 cc, 2006 a 2008, com carburador, partida a pedal',quadro:'2006 a 2008, carburador',pedalKS:true,carburador:true,carbInclinado:true,
    queima:{lenta:8,vela:[-18,-37,139],voo:55,cabeca:14,tubo:11,nevoa:[[82,194],[71,191],[29,179],[8,174],[-10,166],[-23,157],[-26,145]],entra:[[89,197],[71,191],[29,179],[8,174],[-10,166],[-23,157],[-26,145]],sai:[[-57,142],[-69,145],[-88,149],[-108,145],[-129,138]],vista:{c:[0,-14,147],r:95}},
    fotosMudam:'inicio-func inicio-injecao inicio-tempos inicio-desmontar inicio-dentro inicio-explodida',
    aba:{nome:'Ver o carburador',cartao:'Cuba, boia, agulha e giclês'},
    textos:{'m-rodape':'Projeto educativo independente, sem ligação com a Honda. Bros 150 KS de 2006 a 2008, com carburador. O motor foi modelado a partir da Bros 150 de 2009 a 2011, de mesma medida. O carburador segue a CG 150 Titan e fotos da peça da Bros. Várias formas e medidas são aproximadas: serve para estudar, não para fabricar peças.'},
    resumo:'Explore em 3D o motor da Bros 150 KS de 2006 a 2008, com carburador e partida a pedal: os quatro tempos em corte, o motor funcionando com embreagem e cinco marchas, o carburador por dentro e cada peça com o nome.'}}
},
160:{
  queima:{lenta:7.9,vela:[-18,-41,152],voo:30,cabeca:14,tubo:11,bico:[[47,202],[43,191],[28,183],[9,177],[-12,172],[-22,164]],entra:[[92,201],[74,195],[30,183],[9,177],[-10,174],[-24,166],[-29,156]],sai:[[-62,152],[-72,154],[-88,150],[-107,143],[-128,136]],vista:{c:[0,-12,156],r:92}},
  nome:'Bros 160', dados:'162,7 cc, 5 marchas, injeção eletrônica', quadro:'Injeção, 5 marchas',
  marchas:{1:[14,39],2:[16,30],3:[19,27],4:[22,25],5:[28,26]},
  primaria:[22,69], pinhao:16, coroa:48, raioRoda:.315,
  molaValvula:30.7, escalaValvula:10,
  bomba:-22/33, rotorBomba:-22/33*.8,
  partida:[-62/14,62/14*6],
  sobe:17.128,
  fotos:'fotos160/',
  vistas:{tempos:{c:[0,-6,106],r:200},motor:{c:[0,-12,71],r:252},cambio:{c:[-10,48,8],r:165}},
  // Peças que só existem na 160: as de fora, as que ficam com o virabrequim e as do câmbio.
  casca:'medidor_oleo oring_medidor parafusos_carcaca parafuso_carcaca_dir tampao_32 tampao_14 oring_32 oring_14 tampa_pinhao paraf_tampa_pinhao tampa_lateral oring_lateral parafuso_tampa parafuso_tampa_lat suporte_cabo pino_dir1 pino_dir2 pino_esq1 pino_esq2 pino_carc1 pino_carc2',
  fica:'contrapeso_a contrapeso_b arruela_bal_esq porca_bal_esq',
  cambio:'guia_pinhao mola_seletor pino_seletor receptor_embreagem arruela_embreagem mola_retorno_braco retentor_braco retentor_saida trava_varao_a trava_varao_b mola_posicionador interruptor_marcha contato_marcha porca_embreagem',
  textos:{   // troca os textos do index.html, que são os da 150
    'm-primaria':'22 e 69 dentes',
    'm-nota-vel':'Os números de dentes vêm do manual de serviço. A velocidade usa uma coroa de 48 dentes e o raio da roda estimado em 315 mm.',
    'm-rodape':'Projeto educativo independente, sem ligação com a Honda. O motor foi modelado a partir de uma Bros 160 CBS/ABS, de 162,7 cc. Várias formas e medidas são aproximadas: serve para estudar, não para fabricar peças.'
  },
  resumo:'Explore em 3D um motor de moto de 160 cilindradas: os quatro tempos em corte, o motor funcionando com embreagem e cinco marchas, o corpo do acelerador com os sensores e o bico e cada peça com o nome.'
},
// CG 125 Fan 2008. O comando fica embaixo e abre as válvulas por varetas: não há corrente de comando.
2008:{
  // A faísca vai de 15 graus na lenta a 35 graus a 5.500 rpm (suplemento da Fan 2006, p. 25-8).
  queima:{lenta:15,alta:35,sobe:4000,vela:[-18,-41,155],voo:55,cabeca:12,tubo:10,nevoa:[[97,208],[69,199],[27,187],[6,182],[-13,178],[-26,171],[-30,161]],entra:[[106,211],[69,199],[27,187],[6,182],[-13,178],[-26,171],[-30,161]],sai:[[-61,157],[-72,159],[-89,155],[-108,147],[-129,140]],vista:{c:[0,-17,160],r:92}},
  nome:'CG 125 Fan 2008', curto:'CG 125 Fan', dados:'124,1 cc, 2008, com carburador, partida a pedal', quadro:'2008, carburador',   // curto = o nome na tela de escolha, sem o ano, que vai embaixo
  carburador:true, carbInclinado:true, pedalKS:true,
  marchas:{1:[13,36],2:[17,32],3:[20,28],4:[23,26],5:[25,24]},
  primaria:[18,60], pinhao:14, coroa:44, raioRoda:.3,
  // Quanto cada garfo anda da 1ª, neutro, 2ª, 3ª, 4ª e 5ª, a engrenagem que vai junto e as que giram soltas no eixo.
  cambio5:{garfos:{m3:[0,0,0,-4,0,4],c4:[-4,0,0,0,4,0],c5:[0,0,4,0,0,0]},leva:{m3:'motora4',c4:'movida3',c5:'movida5'},soltas:{movida:[1,2,4],motora:[3,5]}},
  kick:{dentes:[18,38,29],mola:[-73.1,-80.6]},   // campana, intermediária e pinhão do pedal: estimados
  molaValvula:29.4, escalaValvula:8, taxa:'9,5', lenta:1500,
  bomba:-18/33, rotorBomba:-18/33*.8,
  sobe:20.58,
  fotos:'fotos2008/',
  vistas:{tempos:{c:[0,8,110],r:212},motor:{c:[0,-12,74],r:255},cambio:{c:[-10,55,0],r:175}},
  inteiras:'comando braco_osc_adm braco_osc_esc eixo_osc haste_adm haste_esc balancim_adm balancim_esc regulagem_adm regulagem_esc porca_reg_adm porca_reg_esc',
  casca:'medidor_oleo oring_medidor parafusos_carcaca parafusos_tampa_dir parafusos_tampa_esq parafusos_tampa_cabecote parafusos_cilindro parafuso_cabecote arruela_parafuso_cabecote tubo_ar oring_tubo_ar parafusos_tubo_ar pino_guia_ar oring_pino_ar tampao_32 tampao_14 oring_32 oring_14 tampa_pinhao paraf_tampa_pinhao suporte_cabo suporte_retentor parafusos_suporte_retentor pino_dir1 pino_dir2 pino_esq1 pino_esq2 pino_carc1 pino_carc2',
  fica:'rolamento_biela mola_empuxo pino_empuxo placa_empuxo',
  cambio:'mola_seletor pino_seletor mola_posicionador parafuso_posicionador mola_retorno_braco retentor_braco retentor_saida',
  aba:{nome:'Ver o carburador',cartao:'Cuba, boia, agulha e giclês'},
  textos:{
    'm-primaria':'18 e 60 dentes',
    'm-nota-vel':'Os números de dentes vêm do manual de serviço. A velocidade usa uma coroa de 44 dentes e o raio da roda estimado em 300 mm.',
    'm-rodape':'Projeto educativo independente, sem ligação com a Honda. O motor foi modelado do zero para a CG 125 Fan 2008, de 124,1 cc, com comando por varetas, carburador e partida a pedal. As medidas vêm do manual da CG 125 Titan e do suplemento da CG 125 Fan 2006, porque não existe manual com o ano 2008 na capa. Várias formas e medidas são aproximadas: serve para estudar, não para fabricar peças.'
  },
  resumo:'Explore em 3D o motor da CG 125 Fan 2008, com comando por varetas, carburador e partida a pedal: os quatro tempos em corte, o motor funcionando com embreagem e cinco marchas, o carburador por dentro e cada peça com o nome.'
},
2009:{
  // Ponto na lenta: 10 graus (manual, p. 15-7). O manual não dá o avanço em rotação alta.
  queima:{lenta:10,vela:[-18,-37,139],voo:55,cabeca:14,tubo:11,nevoa:[[82,194],[71,191],[29,179],[8,174],[-10,166],[-23,157],[-26,145]],entra:[[89,197],[71,191],[29,179],[8,174],[-10,166],[-23,157],[-26,145]],sai:[[-57,142],[-69,145],[-88,149],[-108,145],[-129,138]],vista:{c:[0,-14,147],r:95}},
  nome:'CG 125 Fan 2009', curto:'CG 125 Fan', dados:'124,7 cc, 2009 a 2011, com carburador, partida elétrica', quadro:'2009 a 2011, carburador',
  manual:'CG 125 Fan de 2009 a 2011',   // o manual de serviço que as telas citam
  carburador:true, carbInclinado:true,
  marchas:{1:[14,39],2:[19,34],3:[20,27],4:[25,28],5:[24,23]},
  primaria:[20,67], pinhao:14, coroa:43, raioRoda:.3,
  molaValvula:28.4, escalaValvula:8, taxa:'9,2',
  bomba:-.625, rotorBomba:-.5,
  partida:[-58/15,58/15*5.3],
  sobe:0,
  fotos:'fotos2009/',
  vistas:{tempos:{c:[0,-6,103],r:195},motor:{c:[0,-11,69],r:250},cambio:{c:[-10,48,8],r:165}},
  casca:'medidor_oleo oring_medidor parafusos_carcaca tampao_32 tampao_14 oring_32 oring_14 tampa_pinhao paraf_tampa_pinhao suporte_cabo parafuso_lat1 parafuso_lat2 pino_dir1 pino_dir2 pino_esq1 pino_esq2 pino_carc1 pino_carc2 tubo_ar oring_tubo_ar parafusos_tubo_ar parafuso_tampa_lateral arruela_tampa_lateral parafuso_carcaca_dir',
  fica:'placas_rol_vira',
  cambio:'guia_pinhao mola_seletor pino_seletor arruela_embreagem mola_retorno_braco retentor_braco retentor_saida trava_varao_a trava_varao_b mola_posicionador arruela_ponta anel_ponta',
  aba:{nome:'Ver o carburador',cartao:'Cuba, boia, agulha e giclês'},
  textos:{
    'm-nota-vel':'Os números de dentes vêm do manual de serviço. A velocidade usa uma coroa de 43 dentes e o raio da roda estimado em 300 mm.',
    'm-rodape':'Projeto educativo independente, sem ligação com a Honda. O motor é o da CG 125 Fan ES de 2009 a 2011, de 124,7 cc, com carburador e partida elétrica. A versão KS, de partida a pedal, não está neste desenho. Ele foi modelado a partir da Bros 150, que tem a mesma família de motor, com as medidas do manual de serviço da Fan. Várias formas e medidas são aproximadas: serve para estudar, não para fabricar peças.'
  },
  resumo:'Explore em 3D o motor da CG 125 Fan de 2009 a 2011, com comando no cabeçote, carburador e partida elétrica: os quatro tempos em corte, o motor funcionando com embreagem e cinco marchas, o carburador por dentro e cada peça com o nome.'
},
// Africa Twin CRF1000L: dois cilindros em linha, 6 marchas, arrefecida a água.
1000:{
  // Ponto na lenta: 10 graus (manual, p. 5-7). O manual não dá o avanço em rotação alta.
  queima:{lenta:10,vela:[0,-77,184],voo:34,cabeca:15,tubo:16,bico:[[-7,289],[-5,273],[-13,256],[-26,239],[-42,227],[-64,213],[-62,199]],entra:[[46,307],[27,289],[9,272],[-11,254],[-26,240],[-42,227],[-64,213],[-62,199],[-60,189]],sai:[[-98,179],[-107,192],[-127,187],[-142,181],[-154,174],[-170,159]],vista:{c:[0,-70,190],r:125}},
  nome:'Africa Twin', dados:'999,1 cc, 2 cilindros, 6 marchas, injeção eletrônica', quadro:'2 cilindros, 6 marchas',
  manual:'CRF1000L Africa Twin',
  // Os dois cilindros: a distância de cada um até o primeiro (o da esquerda) e em que ângulo do primeiro começa a admissão dele.
  cilindros:[{x:0,atraso:0},{x:-101.7,atraso:270}],
  marchas:{1:[15,43],2:[18,34],3:[25,37],4:[26,32],5:[30,33],6:[32,31]},
  pecasMarcha:{4:['motora3','movida4'],6:['motora6','movida6']},   // no eixo primário, a 3ª e a 4ª são uma peça só
  primaria:[45,78], pinhao:17, coroa:42, raioRoda:.325,
  // Quanto cada garfo anda e quanto o tambor gira na 1ª, neutro, 2ª, 3ª, 4ª, 5ª e 6ª, a engrenagem que vai junto e as que giram soltas no eixo.
  cambio6:{garfos:{m:[0,0,0,0,0,-4.3,4.3],c5:[-4.3,0,0,4.3,0,0,0],c6:[0,0,4.3,0,-4.3,0,0]},leva:{m:'motora3',c5:'movida5',c6:'movida6'},soltas:{movida:[1,2,3,4],motora:[5,6]},tambor:[-30,0,30,90,150,210,270]},
  molaValvula:33.4, escalaValvula:10, taxa:'10', lenta:1250, corte:8000,
  bomba:20/24, rotorBomba:20/24*.8,
  partida:[-75/18,-75/18*29/18*58/12,75/18*29/18],   // primeira engrenagem redutora, pinhão do motor de partida e segunda redutora, para cada volta da movida
  sobe:0,
  fotos:'fotos1000/', nomeFoto:n=>({carcaca_dir:'carcaca_inf',mola_adm1:'mola_adm'})[n]||n,
  inteiras:'valvula_adm mola_adm prato_adm trava1_adm trava2_adm calco_adm valvula_esc mola_esc prato_esc trava1_esc trava2_esc balancim_esc rolete_esc regulagem_esc porca_reg_esc',
  vistas:{tempos:{c:[0,-60,122],r:308},motor:{c:[-50,-5,60],r:330},cambio:{c:[-60,70,20],r:230}},
  casca:'carcaca_inf carter junta_carter parafusos_carter parafusos_carcaca tampa_virabrequim tampa_ponto oring_virabrequim oring_ponto vareta_oleo oring_vareta tampa_abastecimento oring_abastecimento tampa_fiacao parafusos_fiacao capa_traseira_dir parafusos_capa_traseira cotovelo_agua tampa_pinhao parafusos_tampa_pinhao parafusos_tampa_dir parafusos_tampa_esq parafusos_tampa_cabecote borrachas_tampa guias_tampa_esq guias_tampa_dir suporte_eixo_pedal parafusos_eixo_pedal suporte_cabo suporte_fiacao tampa_pair parafusos_pair palhetas_pair defletoras_pair parafusos_galeria conexoes_oleo filtro_oleo parafuso_filtro prisioneiros_escape retentores_vela corpo_bomba_agua parafusos_bomba_agua oring_bomba_agua oring_saida_bomba dreno_agua pinos_carcaca pinos_bomba_agua junta_dir conexoes_carter oring_carter aneis_apoio_carter',
  fica:'biela_2 capa_biela capa_biela_2 parafusos_biela parafusos_biela_2 pistao_2 pino_2 anel1_2 anel2_2 anel3_2 trava_pino1_2 trava_pino2_2 bronzina1 bronzina2 bronzina3 bronzina_biela bronzina_biela_2 chaveta1 eng_primaria_b mola_primaria arruela_primaria parafuso_primaria eng_movida_b mola_balanceiro contrapeso_a parafuso_balanceiro balanceiro_tras eixo_balanceiro_tras rol_bal_tras rol_encosto_bal arruela_bal_b bucha_bal pinos_suporte_bal placa_rol_bal parafusos_placa_bal suporte_balanceiro parafusos_suporte_bal',
  cambio:'suporte_eixo_pedal parafusos_eixo_pedal contato_marcha capa_sensor_marcha oring_contato parafusos_contato interruptor_neutro interruptor_eixo arruelas_interruptores porcas_interruptores came_embreagem agulhas_alavanca mola_braco',
  aba:{nome:'Ver a injeção',cartao:'Corpo do acelerador e bicos'},
  textos:{
    'm-primaria':'45 e 78 dentes',
    'm-nota-vel':'Os números de dentes vêm do manual de serviço. A velocidade usa uma coroa de 42 dentes e o raio da roda estimado em 325 mm. A rotação máxima, de 8.000 rpm, também é estimada.',
    'm-rodape':'Projeto educativo independente, sem ligação com a Honda. O motor foi modelado do zero para a CRF1000L Africa Twin, de 999,1 cc, com dois cilindros e câmbio manual de 6 marchas. As medidas principais vêm do manual de serviço. Várias formas e posições são aproximadas: serve para estudar, não para fabricar peças.'
  },
  resumo:'Explore em 3D o motor da CRF1000L Africa Twin, de dois cilindros: os quatro tempos em corte, o motor funcionando com embreagem e seis marchas, a injeção eletrônica e cada peça com o nome.'
}};

// Cada motor tem o próprio endereço (?moto=160). Sem motor no endereço, abre a escolha.
// Endereços antigos, só com a tela (#pecas), continuam abrindo a Bros 150.
const $=id=>document.getElementById(id),pedida=(/[?&]moto=(\d+)/.exec(location.search)||[])[1];
const id=MOTOS[pedida]?pedida:/^#[a-z]/.test(location.hash)?'150':null,
  versoes=id&&MOTOS[id].versoes||{},versao=Object.keys(versoes).find(v=>new RegExp('[?&]versao='+v+'(&|$)').test(location.search))||'',M=id&&{...MOTOS[id],...versoes[versao]},endereco=(k,v)=>'?moto='+k+(v?'&versao='+v:'');
window.MOTO=Object.assign({id,versao,
  // O celular na tela Ligar o motor (os mesmos de comandos.css)
  EM_PE:'(max-width:759px) and (orientation:portrait)',DEITADO:'(max-height:480px) and (orientation:landscape)'},M);
// O arquivo de uma foto de início: a versão que tem foto própria usa o nome dela na frente (ks-inicio-func.webp).
const fotoDe=(x,v,n)=>x.fotos+((x.fotosMudam||'').split(' ').includes(n)?v+'-':'')+n+'.webp';

// Na escolha, todos os motores ocupam quase a mesma área: quanto da largura livre cada foto usa. Trocou uma foto? largura = raiz(largura ÷ altura) ÷ 1,22
const LARGURA={100:.94,110:1,125:.95,150:.69,ks:.96,160:.715,2008:.71,2009:.71,1000:.8};
// A ordem na escolha, a mesma das Carenagens e da Elétrica. Moto nova entra aqui.
const ORDEM=['2008','2009','150 ks','150','160','100','110','125','1000'].map(o=>o.split(' '));
// Os cartões da escolha. Dentro de um motor, a troca abre o outro na mesma tela e, em Mostrar ao cliente, no mesmo serviço.
function cartoes(caixa,tela){caixa.replaceChildren();for(const [k,v=''] of ORDEM){const x=v?{...MOTOS[k],...MOTOS[k].versoes[v]}:MOTOS[k],a=document.createElement('a'),i=document.createElement('img'),t=document.createElement('span'),n=document.createElement('strong'),d=document.createElement('small');
  a.href=endereco(k,v)+(tela||'');i.src=fotoDe(x,v,'inicio-func');i.alt='';i.style.setProperty('--l',LARGURA[v||k]);n.textContent=tela==null&&x.curto||x.nome;if(tela==null)d.append(x.dados.split(' cc')[0]+' cc',document.createElement('br'),x.quadro);else d.textContent=x.dados;t.append(n,d);a.append(i,t);
  if(k===id&&v===versao){a.setAttribute('aria-current','true');a.onclick=e=>{e.preventDefault();$('troca').close()}}
  caixa.append(a)}}

const area=(/[?&]area=(\w+)/.exec(location.search)||[])[1];

if(!id){
  // Sem motor no endereço: a entrada com as quatro áreas, a escolha do motor (?area=motor) ou a escolha da moto (?area=completa, ?area=carenagens, ?area=eletrica e ?area=freios).
  if(area==='motor'){$('escolha').hidden=false;$('ir-inicio').setAttribute('aria-current','page');cartoes($('escolha').querySelector('.motores'))}
  else if(area==='carenagens'){$('qual-bros').hidden=false;$('ir-carenagens').setAttribute('aria-current','page');
    // ?comparar pergunta a primeira moto, e ?comparar=bros160-2015 pergunta a segunda
    const comparar=new URLSearchParams(location.search).get('comparar'),primeira=comparar&&GRUPOS_BROS.find(g=>g.id===comparar)?.id;
    cartoesDeMotos($('qual-bros').querySelector('.familias'),{raiz:'carenagens/',...comparar!==null&&(primeira?{atual:primeira,travada:primeira,marca:primeira,endereco:id=>`carenagens/comparar.html?a=${primeira}&b=${id}`}:{endereco:id=>'index.html?area=carenagens&comparar='+id})});
    if(comparar!==null){$('bros-titulo').textContent=primeira?'E a segunda?':'Qual é a primeira?';$('qual-bros').classList.add('escolhendo');$('ir-comparar').textContent='Cancelar';$('ir-comparar').className='';$('ir-comparar').href='index.html?area=carenagens'}
    // O orçamento que ficou esperando preço volta com um toque
    let todos=[],guardados=[];try{todos=JSON.parse(localStorage.getItem('motor3d-orcamentos'))||[];guardados=todos.filter(o=>o.itens.length)}catch(e){}
    const aberto=guardados[0]===todos[0]&&guardados[0],moto=guardados.flatMap(o=>o.itens).find(i=>i.moto)?.moto;
    if(moto&&comparar===null){const a=$('orc-guardado');a.href='carenagens/index.html?moto='+moto+'#orcamento';a.textContent=guardados.length>1?guardados.length+' orçamentos guardados':'Continuar o orçamento'+(aberto?.cliente?' de '+aberto.cliente:'');a.hidden=false}}
  else if(area==='completa'){$('qual-completa').hidden=false;$('ir-completa').setAttribute('aria-current','page');cartoesCompletos($('qual-completa').querySelector('.passos'),{raiz:'completa/'})}
  else if(area==='eletrica'){$('qual-eletrica').hidden=false;$('ir-eletrica').setAttribute('aria-current','page');cartoesDaEletrica($('qual-eletrica').querySelector('.passos'),{raiz:'eletrica/',titulo:$('eletrica-titulo')})}
  else if(area==='freios'){$('qual-freios').hidden=false;$('ir-freios').setAttribute('aria-current','page');cartoesDosFreios($('qual-freios').querySelector('.passos'),{raiz:'freios/',titulo:$('freios-titulo')})}
  else{$('familias-prontas').textContent=familiasProntas()+' por ano, peça por peça, e orçamento';$('entrada').hidden=false}}
else{
  // O nome, as fotos e os textos entram antes de o 3D carregar, para nunca aparecer o nome de outro motor.
  document.body.dataset.tela='inicio';$('inicio').hidden=/^#(?!inicio)/.test(location.hash);
  document.title='Motor '+M.nome+' em 3D';document.querySelector('meta[name=description]').content=M.resumo;
  $('nome-motor').textContent=M.nome;$('ir-inicio').setAttribute('aria-current','page');$('ir-inicio').href='index.html'+endereco(id,versao);$('trocar').textContent=M.nome;$('trocar').setAttribute('aria-label','Trocar motor, agora '+M.nome);
  for(const i of document.querySelectorAll('[data-foto]'))i.src=fotoDe(M,versao,i.dataset.foto);
  for(const k in M.textos)$(k).textContent=M.textos[k];
  if(M.aba){const b=document.querySelector('#funcoes [data-tela=injecao]');b.querySelector('strong').textContent=M.aba.nome;b.querySelector('small').textContent=M.aba.cartao}
  /* Enquanto o motor é baixado: nas telas de dentro, a foto e o aviso; nas nove funções, o toque fica guardado e abre a tela quando der */
  const aviso=$('abrindo'),funcoes=$('funcoes');let falhou='',pronto=false;aviso.querySelector('img').src=fotoDe(M,versao,'inicio-func');
  aviso.querySelector('p').textContent='Abrindo o motor da '+M.nome;aviso.querySelector('button').onclick=()=>location.reload();
  aviso.hidden=!$('inicio').hidden;
  const mostraFalha=()=>{$('inicio').hidden=true;aviso.hidden=false;aviso.classList.add('falhou');aviso.querySelector('p').textContent=falhou;aviso.querySelector('button').hidden=false};
  const toque=e=>{const b=e.target.closest('button');if(!b)return;MOTO.toque=b.dataset.tela;for(const x of funcoes.children)x.classList.toggle('esperando',x===b);if(falhou)mostraFalha()};
  funcoes.addEventListener('click',toque);
  MOTO.falha=t=>{if(pronto||falhou)return;falhou=t||'O motor não abriu. Confira a internet.';if(MOTO.toque||!aviso.hidden)mostraFalha()};
  MOTO.pronto=()=>{pronto=true;denovo();aviso.hidden=true;funcoes.removeEventListener('click',toque);for(const x of funcoes.children)x.classList.remove('esperando')};
  // A busca da página das funções leva à busca das peças. O que foi escrito antes da hora vai junto.
  const busca=$('i-busca'),procura=()=>{if(pronto)MOTO.procura();else MOTO.toque='pecas'};
  busca.onclick=procura;busca.oninput=e=>{if(!e.isComposing)procura()};busca.addEventListener('compositionend',procura);
  // Um arquivo que não chegou, comum no sinal do celular: tenta mais uma vez sozinho, antes de avisar.
  const denovo=v=>{try{const a=sessionStorage['motor3d-denovo'];if(v)sessionStorage['motor3d-denovo']=1;else delete sessionStorage['motor3d-denovo'];return a}catch(e){return 1}};
  addEventListener('error',e=>{const falta=e.target.tagName==='SCRIPT';if(falta&&!pronto&&navigator.onLine&&!denovo(1))location.reload();else if(e.error||falta)MOTO.falha()},true);
  const janela=$('troca');$('trocar').hidden=false;
  $('trocar').onclick=()=>{cartoes(janela.querySelector('.motores'),location.hash.split('/').slice(0,/^#cliente/.test(location.hash)?2:1).join('/'));janela.showModal()};
  $('troca-fecha').onclick=()=>janela.close();janela.onclick=e=>{if(e.target===janela)janela.close()}}
})();
