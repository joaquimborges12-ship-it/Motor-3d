/* Ordem das peças da Africa Twin na tela "Vista explodida". O formato de FILAS está explicado em explode.js.
   Neste motor a carcaça abre em cima e embaixo: a metade de cima, com os cilindros, sobe com o cabeçote, e a de baixo desce com o cárter.
   doEixo e JUNTOS vêm de explode.js. A ordem do câmbio sai de passos-1000.js. */
window.FILAS_MOTO=({doEixo})=>{
const FILAS=[
 {l:'virabrequim'},{de:'virabrequim',d:'C',l:'chaveta1'},
 // Coluna dos cilindros
 {de:'virabrequim',d:'C',l:'bronzina1 bronzina2 bronzina3 bronzina_biela bronzina_biela_2 | biela biela_2 | +60 pistao pistao_2 | anel3* | anel2* | anel1* | injetor_oleo | +70 cilindro | junta_cabecote pino_guia1 pino_guia2 | +100 cabecote'},
 {de:'pistao',d:'E',l:'pino | trava_pino1'},{de:'pistao',d:'D',l:'trava_pino2'},{de:'pistao_2',d:'E',l:'trava_pino1_2'},{de:'pistao_2',d:'D',l:'pino_2 | trava_pino2_2'},
 ...['','_b','_2','_2b'].flatMap(x=>[{de:'cabecote',d:'-VA',l:'valvula_adm'+x},{de:'cabecote',d:'VA',l:`guia_val_adm${x} | assento_adm${x} | assento_mola_adm${x} | retentor_adm${x} | mola_adm${x} | prato_adm${x} | trava1_adm${x} trava2_adm${x} | calco_adm${x} | tucho_adm${x}`},
   {de:'cabecote',d:'-VE',l:'valvula_esc'+x},{de:'cabecote',d:'VE',l:`guia_val_esc${x} | assento_esc${x} | assento_mola_esc${x} | retentor_esc${x} | mola_esc${x} | prato_esc${x} | trava1_esc${x} trava2_esc${x}`}]),
 {de:'cabecote',d:'C',livre:'arruelas_cabecote',l:'arruelas_cabecote | parafusos_cabecote'},
 {de:'cabecote',d:'C',livre:'tucho_adm* trava1_* parafusos_cabecote',l:'+90 balancim_esc* | porca_reg_esc* | regulagem_esc* | comando | mancal_comando_a mancal_comando_b1 mancal_comando_b2 | parafusos_mancal'},
 {de:'balancim_esc',d:'E',l:'rolete_esc*'},
 {de:'cabecote',d:'E',mais:[120,60,0],l:'eixo_bal_esc | arruela_eixo_bal | parafuso_eixo_bal'},{de:'cabecote',d:'C',mais:[0,0,120],l:'parafusos_eixo_bal'},
 {de:'cabecote',d:'C',todo:1,livre:'parafusos_mancal regulagem_esc* comando',l:parte=>(parte?'+90 ':'')+'tubos_vela | junta_tampa | retentores_vela | tampa_cabecote | borrachas_tampa | parafusos_tampa_cabecote | cachimbo cachimbo_2'},
 {de:'tampa_cabecote',d:'F',l:'palhetas_pair | defletoras_pair | tampa_pair | parafusos_pair'},
 {de:'cabecote',d:'V',mais:[0,0,150],l:'vela vela_2'},
 {de:'cabecote',d:'E',l:'vela_lateral | cachimbo_lateral'},{de:'cabecote',d:'D',l:'vela_lateral_2 | cachimbo_lateral_2 | parafusos_galeria'},
 {de:'cabecote',d:'F',l:'junta_escape | prisioneiros_escape'},{de:'cabecote',d:'T',mais:[60,0,0],l:'sensor_temperatura'},
 {de:'cabecote',d:'T',l:'junta_acionador | acionador_tensor | parafusos_acionador'},
 {de:'cabecote',d:'E',mais:[60,60,-20],l:'oring_termostato | termostato | tampa_termostato | parafusos_termostato'},
 // Corrente de comando, para a direita
 {de:'cabecote',d:'D',mais:[-60,40,0],l:'coroa | parafusos_coroa'},
 {de:'cilindro',d:'D',mais:[-60,0,0],l:'guia | corrente | placa_guia_corrente | parafusos_placa_guia | arruela_tensor | tensor | parafuso_tensor'},
 {de:'cilindro',d:'D',mais:[0,0,140],l:'oring_junta_agua | junta_agua | parafusos_junta_agua | abracadeiras_agua | mangueira_agua'},
 // Alimentação, atrás dos cilindros
 {de:'cabecote',d:'T',mais:[300,120,0],so:[0,0,0],l:'coletor coletor_2 | abracadeiras | vedacao_corpo | placa_corpo | corpo_acelerador | parafusos_corpo'},
 {de:'corpo_acelerador',d:'E',l:'borboleta'},{de:'corpo_acelerador',d:'D',l:'unidade_tbw'},{de:'corpo_acelerador',d:'A',l:'sensor_map'},
 {de:'corpo_acelerador',d:'F',mais:[0,110,0],l:'oring_injetor'},{de:'oring_injetor',d:'A',l:'injetor injetor_2 | linha_combustivel | parafusos_injetor'},
 // Pontas do virabrequim
 {de:'virabrequim',d:'D',l:'+70 eng_primaria | mola_primaria | eng_primaria_b | pinhao | arruela_primaria | parafuso_primaria'},
 {de:'virabrequim',d:'E',l:'+60 eng_motora | agulhas_partida | partida_movida | roda_livre | rotor | parafusos_roda_livre | arruela_rotor | parafuso_rotor'},
 {de:'virabrequim',d:'E',todo:1,livre:'parafuso_rotor rotor',l:'parafusos_sensor sensor_pulso paraf_estator | estator | guias_tampa_esq | +40 tampa_esq | parafusos_tampa_esq suporte_fiacao | tampa_fiacao oring_virabrequim oring_ponto | parafusos_fiacao tampa_virabrequim tampa_ponto'},
 {de:'tampa_esq',d:'A',l:'oring_abastecimento oring_vareta | tampa_abastecimento vareta_oleo'},
 // Balanceiro dianteiro
 {de:'virabrequim',mais:[0,-190,60],so:[0,-160,0],l:'balanceiro'},{de:'balanceiro',d:'D',l:'rol_bal0 | placa_rol_bal | parafusos_placa_bal'},{de:'balanceiro',d:'E',l:'rol_bal1 | eng_movida | mola_balanceiro | eng_movida_b | contrapeso_a | arruela_porca_bal | parafuso_balanceiro'},
 // Eixos do câmbio, um embaixo do outro. A embreagem segue na ponta da árvore primária
 {de:'virabrequim',mais:[0,-370,0],so:parte=>parte==='cambio'?[0,0,0]:[0,-300,0],l:'eixo_primario'},
 {de:'eixo_primario',d:'E',l:()=>doEixo('motora3','E')+' | rol_prim_e'},{de:'eixo_primario',d:'D',l:'rol_prim_d | placa_rol1 | parafusos_placa_rol'},
 {de:'eixo_primario',d:'D',livre:'parafusos_placa_rol',l:'+60 arruela_guia | guia_campana | rol_campana | campana | molas_campana | arruela_campana | cubo_embreagem | assento_judder | mola_judder | disco1 | separador1 | disco2 | separador2 | disco3 | separador3 | disco4 | separador4 | disco5 | separador5 | disco6 | separador6 | disco7 | separador7 | disco8 | plato | assentos_mola_emb | arruela_embreagem | arruela_trava_emb | porca_embreagem | mola_emb1 mola_emb2 mola_emb3 | placa_molas_emb | parafusos_placa_emb | rol_embreagem | receptor_embreagem'},
 {de:'virabrequim',mais:[0,-560,0],so:[0,-170,0],l:'eixo_secundario'},
 {de:'eixo_secundario',d:'D',l:()=>doEixo('movida3','D')+' | rol_sec_d'},{de:'eixo_secundario',d:'E',l:'anel_rol_sec | rol_sec_e | retentor_saida | espacador_saida | pinhao_saida | arruela_pinhao | parafuso_pinhao | tampa_pinhao | parafusos_tampa_pinhao'},
 {de:'virabrequim',mais:[0,-720,0],so:[0,-330,0],l:'tambor'},{de:'tambor',d:'D',l:'rol_tambor | parafuso_rol_tambor | pino_estrela | estrela | parafuso_estrela'},
 {de:'virabrequim',mais:[0,-840,0],so:[0,-450,0],l:'eixo_garfos'},{de:'eixo_garfos',mais:[0,70,0],so:[0,70,0],l:'garfo_m garfo_c5 garfo_c6'},
 {de:'virabrequim',mais:[0,-930,0],so:[0,-540,0],l:'eixo_pedal'},{de:'eixo_pedal',d:'E',l:'retentor_pedal | suporte_eixo_pedal | parafusos_eixo_pedal | pedal'},{de:'eixo_pedal',d:'D',l:'arruela_eixo_pedal | anel_eixo_pedal | pino_seletor | mola_seletor | placa_eixo_pedal | parafuso_placa_eixo_pedal'},
 {de:'tambor',d:'D',mais:[-190,-60,0],so:[-190,-60,0],l:'arruela_posicionador | mola_posicionador | braco_posicionador | parafuso_posicionador'},
 {de:'tambor',d:'E',mais:[80,0,0],so:[80,0,0],l:'oring_contato | contato_marcha | capa_sensor_marcha | parafusos_contato'},
 // Metade de baixo da carcaça, bomba e cárter
 {de:'virabrequim',d:'B',l:'capa_biela capa_biela_2 | parafusos_biela*'},
 {de:'virabrequim',mais:[0,-1160,0],so:[0,-260,0],l:'carcaca_inf'},{de:'carcaca_inf',d:'A',l:'pinos_carcaca conexoes_oleo'},
 {de:'carcaca_inf',d:'B',l:'parafusos_mancal_vira parafusos_carcaca sensor_pressao | placa_eixo_bomba | parafusos_montagem_bomba'},
 {de:'carcaca_inf',mais:[0,-230,0],so:[0,-60,0],l:'corpo_bomba_b'},
 {de:'corpo_bomba_b',d:'D',l:'pino_bomba1 | rotor_interno | rotor_externo | corpo_bomba_a'},{de:'corpo_bomba_b',d:'E',l:'pino_bomba2 | rotor_interno_ret | rotor_externo_ret | corpo_bomba_c | bujao_alivio | parafusos_bomba'},{de:'corpo_bomba_b',d:'A',l:'eixo_bomba'},{de:'corpo_bomba_b',d:'B',l:'valvula_alivio | oring_tela | tela_oleo'},
 {de:'corpo_bomba_a',d:'D',l:'engrenagem_bomba'},
 {de:'carcaca_inf',d:'B',todo:1,livre:'tela_oleo valvula_alivio corpo_bomba_* parafusos_montagem_bomba',l:'aneis_apoio_carter | oring_carter conexoes_carter tela_oleo2 | junta_carter | +50 carter | parafusos_carter | arruela_dreno | bujao_dreno'},
 {de:'carcaca_inf',d:'F',l:'parafuso_filtro | filtro_oleo'},
 {de:'carcaca_inf',d:'D',l:'rol_bal_tras'},{de:'carcaca_inf',d:'D',mais:[-60,-80,0],l:'eixo_balanceiro_tras | arruela_bal_b | balanceiro_tras | arruela_bal_a | rol_encosto_bal | mola_encosto | bucha_bal | pinos_suporte_bal | suporte_balanceiro | parafusos_suporte_bal'},
 // Tampa direita, bomba d’água e alavanca da embreagem
 {de:'virabrequim',d:'D',todo:1,mais:[-560,0,0],so:parte=>parte==='carcaca'?[-60,0,0]:[0,0,0],l:'junta_dir guias_tampa_dir | tampa_dir | parafusos_tampa_dir'},
 // a bomba d’água sai por dentro da tampa
 {de:'tampa_dir',d:'E',l:'+50 oring_bomba_agua pinos_bomba_agua | eixo_bomba_agua | corpo_bomba_agua | parafusos_bomba_agua oring_saida_bomba'},
 {de:'tampa_dir',d:'D',l:'dreno_agua capa_traseira_dir | parafusos_capa_traseira'},
 {de:'tampa_dir',d:'A',l:'cotovelo_agua agulhas_alavanca | mola_braco | retentor_haste | came_embreagem'},
 // Partida
 {de:'virabrequim',d:'E',mais:[60,-90,-260],so:[0,0,-160],l:'partida_intermediaria | eixo_redutora_a | partida_intermediaria2 | eixo_redutora_b'},
 {de:'cilindro',d:'T',mais:[330,-120,0],so:[0,0,-200],l:'motor_partida | parafusos_partida'},{de:'motor_partida',d:'E',l:'oring_partida | induzido | pinhao_partida'},{de:'motor_partida',d:'D',l:'escovas | terminal_partida'},
 {de:'cilindro',d:'T',mais:[60,-60,0],l:'sensor_velocidade'},{de:'cilindro',d:'T',mais:[120,-40,40],l:'arruelas_interruptores | interruptor_neutro interruptor_eixo | porcas_interruptores'},{de:'cilindro',d:'T',mais:[-60,120,60],l:'suporte_cabo'},
];return FILAS};
