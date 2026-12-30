/* Tela "Vista explodida": o motor se abre no ar, cada peça sai pelo eixo em que é montada, e volta a fechar.
   Usa as peças e os parafusos já separados por desmonta.js, e a ordem do câmbio vem de passos-NNN.js. As cores ficam em explode.css.
   Endereço: #explodida, #explodida/embreagem (uma parte) ou #explodida/embreagem/campana (uma peça)

   As distâncias não são escritas à mão: cada peça anda só até sair de dentro da anterior. O que se escreve é a ordem, em FILAS:
     de   = a peça de onde a fila sai (a primeira que existir). As outras da lista só marcam o espaço ocupado
     d    = para onde ela vai: E lado esquerdo, D lado direito, C pelo cilindro, A alto, B baixo, F frente, T trás, V pelo eixo da vela,
            VA e VE pelo eixo de cada válvula, I admissão e S escape (mudam com o cilindro em pé ou deitado)
     l    = as peças, na ordem, da mais perto para a mais longe. | separa os passos, +70 pede mais espaço antes da peça e * completa o nome
     livre = outras peças que a fila não pode atravessar. todo = 1 quando ela tem que passar de todas, mesmo sem estar no caminho
     x    = 1 quando a ordem é a do lugar de cada peça no eixo
     mais = [esquerda, cilindro, para quem olha], em mm: leva a fila inteira para um lugar livre, no motor inteiro. so = o mesmo, quando só a parte aparece */
(window.TELAS_EXTRA=window.TELAS_EXTRA||[]).push({id:'explodida',cria(app){
'use strict';
const {T,P,cria,cam,orb,parado,limita}=app,tela=document.getElementById('cena'),palco=document.querySelector('.palco');
const V=(x,y,z)=>new T.Vector3(x,y,z),inc=(window.MOTOR.tabelas.dim.TILT||15)*Math.PI/180,DEITADO=inc>1;
const C=V(0,-Math.sin(inc),Math.cos(inc)),N=DEITADO?V(0,Math.cos(inc),Math.sin(inc)):V(0,-Math.cos(inc),-Math.sin(inc));   // N aponta para quem olha
const RUMO={E:V(1,0,0),D:V(-1,0,0),C,A:V(0,0,1),B:V(0,0,-1),F:V(0,-1,0),T:V(0,1,0),V:V(...window.PASSOS.eixoVela).normalize(),VA:V(...window.MOTOR.grupos.abre_adm.e).normalize(),VE:V(...window.MOTOR.grupos.abre_esc.e).normalize(),I:DEITADO?V(0,0,1):V(0,1,0),S:DEITADO?V(0,0,-1):V(0,-1,0),VS:V(0,.61,.79)};   // VS: o sensor de velocidade da Biz, que é inclinado
for(const k of ['VA','VE']){if(RUMO[k].dot(C)<0)RUMO[k].negate();RUMO['-'+k]=RUMO[k].clone().negate()}   // as válvulas são inclinadas: cada uma anda no próprio eixo
const OLHA=DEITADO?V(.24,-.5,.84):V(.42,-1,.36);

/* ---------- Partes: nome, e os conjuntos da aba Peças que entram nela ---------- */
const PARTES=[
 ['cabecote','Cabeçote e válvulas',/^Cabeçote/],['comando',P.haste_adm?'Comando e varetas':'Comando e corrente',/^Comando/],['alimentacao','Alimentação',/^(Alimentação|Injeção|Carburador)/],
 ['cilindro','Cilindro, pistão e virabrequim',/^Cilindro/],['balanceiro','Balanceiro',/^Balanceiro/],['embreagem','Embreagem',/^Embreagem/],['cambio','Câmbio',/^Câmbio/],
 ['partida','Partida e parte elétrica',/^(Partida|Alternador)/],['lubrificacao','Lubrificação',/^Lubrificação/],['carcaca','Carcaça e tampas',/^Carcaça/]];
if(window.PECAS.some(c=>/^Arrefecimento/.test(c.conjunto)))PARTES.splice(-1,0,['arrefecimento','Arrefecimento',/^Arrefecimento/]);   // só nos motores com água

/* ---------- Ordem das peças ---------- */
// O câmbio de cada moto já está em ordem no passo a passo: o que sai por último fica mais perto do eixo.
function doEixo(peca,lado){for(const s of window.PASSOS.servicos.find(s=>s.id==='cambio').passos){const t=typeof s==='object'&&s.s||'',g=t.split('|').map(x=>x.trim());
  if(g.length>5&&new RegExp('\\b'+peca+'\\b').test(t)&&!/eixo_/.test(t))return g.filter(x=>x.startsWith(lado+'>')).map(x=>x.slice(2)).reverse().join(' | ')}return ''}
const SO_PEDAL=DEITADO?[0,170,0]:[0,250,0];   // na parte Câmbio, o eixo e o pedal ficam fora da linha dos dois eixos
const FILAS=window.FILAS_MOTO?window.FILAS_MOTO({doEixo}):[   // a Africa Twin tem a ordem dela em explode-1000.js
 // Virabrequim no meio, com as duas metades da carcaça
 {l:'virabrequim biela rolamento_biela chaveta chaveta1 chaveta2'},
 {de:'virabrequim',d:'E',l:'rol_vira1 | '+(P.haste_adm?'':'mola_empuxo pino_empuxo | placa_empuxo ')+'placas_rol_vira | junta_carcaca pino_carc* | carcaca_esq batente_oleo paraf_batente pressao_rolamento retentor_pedal tampao_borracha'},
 {de:'virabrequim',d:'D',l:'rol_vira0 | carcaca_dir placas_rolamento'},
 // Coluna do cilindro
 {de:'biela',d:'C',l:'pistao | anel3 anel_oleo* | anel2 | anel1 | junta_cilindro pino_guia_b* $guiaBaixo | cilindro borracha_cima borracha_baixo | junta_cabecote $guiaAlto | +100 cabecote'},
 {de:'cilindro',d:'D',l:'borracha_lado'},
 {de:'pistao',d:'E',l:'pino | trava_pino1'},{de:'pistao',d:'D',l:'trava_pino2'},
 {de:'carcaca_dir',d:'C',l:'$prisDir'},{de:'carcaca_esq',d:'C',l:'$prisEsq'},
 {de:'cabecote',d:'-VA',l:'valvula_adm'},{de:'cabecote',d:'VA',l:'oring_guia_adm | guia_val_adm | presilha_adm | assento_adm | retentor_adm | mola_adm* | prato_adm | trava_adm*'},
 {de:'cabecote',d:'-VE',l:'valvula_esc'},{de:'cabecote',d:'VE',l:'oring_guia_esc | guia_val_esc | presilha_esc | assento_esc | retentor_esc | mola_esc* | prato_esc | trava_esc*'},
 {de:'cabecote',d:'C',livre:'trava_adm1 trava_esc1',l:'oring_suporte | suporte_comando suporte_balancins | balancim_adm balancim_esc | porca_reg_* | regulagem_*'},
 // Fan 2008: os balancins ficam em um suporte parafusado, e o ar limpo entra por um tubo na frente do cabeçote
 {de:'suporte_balancins',d:'D',l:'eixo_bal_adm eixo_bal_esc'},{de:'suporte_balancins',d:'C',livre:'balancim_* porca_reg_* regulagem_*',l:'parafusos_eixo_bal parafusos_suporte_bal'},{de:'cabecote',d:'C',livre:'balancim_* regulagem_* suporte_balancins',l:'pino_guia_ar | oring_pino_ar'},
 {de:'balancim_adm',d:'E',l:'rolete_adm'},{de:'balancim_esc',d:'E',l:'rolete_esc'},
 {de:'suporte_comando cabecote',d:'D',l:'eixo_bal_adm eixo_bal_esc'},{de:'eixo_bal_adm',d:'C',l:'trava_eixo_adm trava_eixo_esc'},
 {de:'suporte_comando cabecote',d:'C',livre:'suporte_comando',l:'$prisAlto | arruela_cab* arruelas_cabecote | porca_cab* porcas_cabecote'},
 {de:'suporte_comando',d:'C',livre:'balancim_* regulagem_* porca_reg_*',l:'oring_duto_oleo | duto_oleo'},
 {de:'suporte_comando cabecote',d:'C',todo:1,livre:'prisioneiro* porca_cab* balancim_* regulagem_* retentor_adm retentor_esc mola_* prato_* trava_adm* trava_esc*',l:parte=>(parte?'+120 ':'')+'junta_tampa | espacador_par | junta_espacador_par | tampa_cabecote | borracha_tampa* coxim* | parafusos_tampa_cabecote parafuso_tampa parafuso_tampa1 parafuso_tampa2'},
 {de:'tampa_cabecote',d:'T',l:'arruela_tampa_lateral | parafuso_tampa_lateral'},
 {de:'tampa_cabecote',d:'C',l:'oring_tubo_ar | tubo_ar | parafusos_tubo_ar'},   // depois da tampa: a fila sai de onde ela parou
 {de:'cabecote',d:'A',livre:'mola_adm* prato_adm trava_adm* regulagem_adm',l:'oring_val_adm oring_valvula_adm | tampa_val_adm tampa_valvula_adm'},{de:'cabecote',d:DEITADO?'C':'F',todo:DEITADO,livre:'mola_esc* prato_esc trava_esc* regulagem_esc porca_reg_esc',l:'oring_val_esc oring_valvula_esc | tampa_val_esc tampa_valvula_esc'},
 {de:'cilindro',d:'C',mais:[60,0,0],l:'parafuso_lat1 parafuso_lat2 | parafusos_cilindro | arruela_parafuso_cabecote | parafuso_cabecote'},
 // Comando e corrente, para a esquerda
 {de:'suporte_comando cabecote',d:'E',l:''+(P.haste_adm?'':'rol_cam0 | came_descompressor | comando | rol_cam1 | placa_limitadora | parafuso_limitador | pino_comando | coroa | parafuso_coroa | ')+' oring_lateral | tampa_lateral | parafuso_tampa_lat'},
 {de:'cabecote',d:'D',l:'junta_lateral_dir | tampa_lateral_dir | arruela_longo | parafuso_longo'},
 // Fan 2008: comando embaixo, movido por engrenagem. Os braços oscilantes e as varetas saem por cima dele
 ...(P.haste_adm?[{de:'carcaca_esq',d:'E',l:'pino_empuxo | mola_empuxo | oring_empuxo | placa_empuxo | parafuso_empuxo'},{de:'cilindro',d:'E',mais:[60,-150,60],so:[0,0,0],l:'comando | coroa | anel_coroa | pinos_coroa | coroa_b | mola_coroa | aneltrava_coroa | oring_eixo_comando | eixo_comando | mola_eixo_comando | placa_limitadora | parafuso_placa_limitadora'},{de:'comando',d:'C',l:'braco_osc_adm braco_osc_esc | haste_adm haste_esc'},{de:'braco_osc_adm',d:'E',l:'arruela_ondulada | oring_eixo_osc | eixo_osc'},{de:'comando',mais:[0,-140,0],so:[0,-110,0],l:'pinhao'}]:[]),
 {de:'cilindro',d:'E',so:[0,-160,0],l:'pinhao | guia guia_corrente rolete_guia | pino_rolete | tensor braco_tensor rolete_tensor | corrente'},
 {de:'braco_tensor',d:'E',l:'colar_tensor | arruela_tensor | parafuso_tensor'},
 {de:'tensor',d:'E',l:'placa_tensor | parafuso_placa_tensor'},{de:'tensor',d:'B',l:'embolo_tensor | mola_embolo'},
 {de:'carcaca_esq',d:'B',l:'tampao_haste haste_tensor | mola_tensor | arruela_haste | parafuso_haste'},
 {de:'cilindro',d:'I',mais:DEITADO?[0,0,0]:[170,40,0],l:'junta_acionador | acionador_tensor | oring_acionador | tampao_acionador'},
 {de:'cabecote',d:'B',l:'embolo_comando | mola_comando | arruela_embolo | parafuso_embolo'},
 // Vela e sensores
 {de:'cabecote',d:'V',l:'vela | cachimbo | cabo_vela'},
 {de:'cabecote',d:'S',mais:DEITADO?[-150,60,0]:[0,0,0],l:'junta_escape | prisioneiros_escape'},{de:'cabecote',d:'S',mais:DEITADO?[190,110,0]:[-190,-40,0],so:DEITADO?[0,0,0]:[-120,-60,0],l:'sensor_o2 sensor_oxigenio'},{de:'cabecote',d:'D',l:'protetor_o2 | paraf_protetor_o2'},
 {de:'cabecote',d:'E',l:'junta_pair | tubo_pair'},
 {de:DEITADO?'cilindro':'cabecote',d:DEITADO?'E':'T',so:DEITADO?[0,0,0]:[-60,-190,0],l:'arruela_eot | sensor_temperatura | protetor_eot | paraf_protetor_eot'},
 {de:'cilindro',d:'E',l:'suporte_escudo_esq | borracha_suporte_esq | bucha_suporte_esq | parafuso_suporte_esq'},{de:'cilindro',d:'D',l:'suporte_escudo_dir | borracha_suporte_dir | bucha_suporte_dir | parafuso_suporte_dir'},
 // Alimentação
 {de:'cabecote',d:'I',mais:DEITADO?[-250,150,0]:[230,210,0],l:'junta_isolador | oring_isolador oring_coletor | isolador | oring_coletor2 bracadeira | coletor | parafusos_coletor abracadeira parafusos_isolador prisioneiros_carburador'},
 {de:'coletor isolador',d:DEITADO?'T':'I',l:'junta_carburador oring_corpo oring_carburador | tb_corpo tb_batente corpo_acelerador carburador | parafusos_corpo parafusos_carb porcas_carburador'},
 {de:'tb_corpo',d:'E',l:'tb_anel_sensores | tb_iat tb_map tb_sensores'},{de:'tb_corpo',d:'D',l:'tb_borboleta | tb_mola | tb_tampa'},
 {de:'tb_corpo',d:'A',l:'tb_iacv_valvula | tb_iacv_placa | tb_iacv'},{de:'tb_corpo',d:'A',l:'tb_suporte_cabo'},
 {de:'tb_corpo',d:'A',l:'bi_anel_baixo | bi_corpo bi_bobina bi_agulha bi_sede bi_mola bi_filtro | bi_anel_cima | tb_conexao'},
 {de:'coletor corpo_acelerador',d:'A',l:'anel_injetor | injetor | anel_injetor2 | junta_injetor | parafusos_injetor'},
 {de:'corpo_acelerador',d:'E',l:'mola_borboleta | sensor_tp | oring_mistura | mola_mistura | parafuso_mistura'},{de:'corpo_acelerador',d:'D',l:'borboleta | unidade_sensores | tampa_acelerador | oring_ar_lenta | mola_ar_lenta | parafuso_ar_lenta'},
 {de:'corpo_acelerador',d:'A',l:'suporte_cabo_acel | parafuso_sup_cabo'},
 {de:'carburador',d:'A',l:'pistonete | arruela_agulha | agulha_carb | mola_agulha | retentor_agulha | mola_carb | anel_tampa | tampa_carb'},
 {de:'carburador',d:'B',l:'gicleur_agulha | pulverizador | gicleur_principal gicleur_lenta | valvula_boia | boia pino_boia | junta_cuba | cuba | parafusos_cuba'},{de:'cuba',d:'E',l:'oring_dreno_cuba | parafuso_dreno_cuba'},
 {de:'carburador',d:'E',l:'diafragma_ar | mola_ar | tampa_ar'},{de:'carburador',d:DEITADO?'D':'T',l:'afogador'},...(window.MOTO.id==='2009'?[{de:'carburador',d:'E',l:'arruela_afogador | alavanca_afogador | placa_afogador | parafuso_afogador'}]:[{de:'carburador',d:'E',l:'alavanca_afogador | placa_afogador | arruela_afogador'},{de:'carburador',d:'A',l:'parafuso_afogador'}]),
 {de:'carburador',d:window.MOTO.carbInclinado?'B':'E',l:'oring_mistura | arruela_mistura | mola_mistura | parafuso_mistura'},{de:'carburador',d:window.MOTO.carbInclinado?'D':'E',l:'mola_lenta | oring_lenta | parafuso_lenta'},
 // Lado direito: ponta do virabrequim, embreagem, balanceiro, bomba e a tampa
 {de:'carcaca_dir',d:'D',so:parte=>/embreagem|lubrificacao/.test(parte)&&P.carcaca_centrifuga?[0,150,0]:[0,0,0],l:'+170 motora_bomba pino_motora_bomba | eng_motora | espacador_vira | eng_primaria | colar_primaria colar_filtro | $tambor | rotor_filtro | arruela_filtro | porca_filtro | junta_filtro | '+(P.grampo_guia?'grampo_guia | tampa_filtro | mola_passagem | passagem_oleo':'tampa_filtro | parafusos_filtro | passagem_oleo | mola_passagem')},
 {de:'carcaca_dir',d:'D',l:'+70 colar_balanceiro | bucha_balanceiro | eng_movida chaveta3 | mola_am* borracha1 borracha2 | arruela_bal_b | mola_encosto | arruela_bal_a | anel_elastico_bal | contrapeso_a | arruela_porca_bal | porca_balanceiro'},
 {de:P.haste_adm?'carcaca_esq':'carcaca_dir',d:P.haste_adm?'E':'D',mais:P.haste_adm?[0,-60,0]:[-20,-120,0],l:P.haste_adm?'tela_oleo | mola_tela | oring_tela | bujao_dreno':'tela_oleo'},{de:'carcaca_dir',d:'D',mais:[0,-90,0],l:'+120 '+(P.junta_bomba?'eixo_bomba | junta_bomba | bomba_oleo | rotor_interno | rotor_externo | tampa_bomba | parafusos_tampa_bomba | parafusos_bomba':P.corpo_bomba?'pino_bomba engrenagem_bomba | placa_bomba | eixo_bomba | rotor_interno | rotor_externo | corpo_bomba | presilha_bomba':(P.tampa_corpo_bomba?'pino_bomba1 pino_bomba2 | parafuso_tampa_bomba | tampa_corpo_bomba | ':'')+'eixo_bomba | rotor_interno | rotor_externo | bomba_oleo tampa_bomba'+(P.tampa_corpo_bomba?' | parafusos_montagem_bomba':'')+(P.haste_adm?' | engrenagem_bomba | parafusos_bomba':P.tampa_bomba?'':' | engrenagem_bomba'))},
 {de:'carcaca_esq eixo_bomba',d:'E',livre:'corrente',l:'engrenagem_bomba'}   /* nas duas Pops ela mora na carcaça esquerda, movida pela corrente */,
 {de:'carcaca_dir',d:'D',l:'+60 placa_rol1 placa_rol2 | colar_primario | arruela_manga | guia_campana | campana | arruela_campana | plato | disco1 | separador1 | disco2 | separador2 | disco3 | separador3 | disco4 | separador4 | disco5 | mola_judder | assento_judder | cubo_embreagem | arruela_embreagem trava_embreagem | porca_embreagem | mola_emb* | placa_acionador | rol_6003 rol_embreagem | placa_came | acionador_esferas mola_acionador | placa_ajuste | parafuso_ajuste | haste_acionador receptor_embreagem | separador_oleo | paraf_separador'},
 {de:'carcaca_dir',d:'D',mais:[0,-150,0],so:SO_PEDAL,l:'+60 mola_posicionador | arruela_posicionador | braco_posicionador | parafuso_posicionador | estrela | prato_estrela | parafuso_estrela | pino_seletor | '+(window.MOTO.id==='2009'?'arruela_eixo_pedal | mola_seletor':'mola_seletor garra_mudanca | arruela_eixo_pedal')+' | eixo_pedal | alavanca_embreagem | mola_freio | freio_embreagem | arruela_freio | presilha_freio'},
 {de:'carcaca_dir haste_acionador receptor_embreagem',d:'D',livre:'mola_passagem tampa_filtro haste_acionador receptor_embreagem porca_balanceiro engrenagem_bomba presilha_bomba eixo_pedal presilha_freio parafuso_ajuste placa_acionador',l:'junta_dir pino_dir* | rol_ponta | tampa_dir | protetor_dir | parafusos_tampa_dir suporte_cabo | parafusos_suporte_cabo | retentor_kick | junta_pedal_partida | pedal_partida | borracha_pedal_partida'},
 {de:'junta_pedal_partida',d:'B',l:'arruela_pedal_partida | trava_pedal_partida'},{de:'carcaca_dir',d:'D',l:(P.haste_adm?'':'placa_kick ')+'injetor_oleo'},{de:'tampa_dir',d:'D',l:'anel_ajuste | porca_ajuste'},
 {de:'tampa_dir',d:'A',l:'oring_medidor | medidor_oleo'},{de:'tampa_dir haste_acionador receptor_embreagem placa_acionador',d:'A',l:'mola_retorno_braco | retentor_braco | braco_embreagem'},
 // Lado esquerdo: partida, alternador, tampa e pinhão da corrente
 {de:'carcaca_esq',d:'E',l:'parafusos_carcaca'},{de:'carcaca_dir',d:'D',l:'parafuso_carcaca_dir'},
 {de:'carcaca_esq',d:'E',livre:'corrente',l:'oring_base | base_estator | suporte_retentor | retentor_vira | parafusos_suporte_retentor | $estatorAntes | rolamento_agulhas | partida_movida | roda_livre | rolete_livre mola_livre roletes_livre molas_livre guias_mola_livre | placa_livre | rotor | paraf_livre | arruela_rotor | porca_rotor'},
 {de:'carcaca_esq',d:'E',l:'partida_intermediaria | eixo_intermediaria | colar_intermediaria'},{de:'carcaca_esq',d:'E',l:'partida_redutora | eixo_redutora | bucha_redutora'},
 {de:'carcaca_esq',d:'E',todo:1,livre:'rotor paraf_livre porca_rotor colar_intermediaria bucha_redutora',l:'paraf_estator | placa_chicote chicote_alternador cabo_estator sensor_pulso gerador_pulsos | estator | junta_esq pino_esq* | tampa_esq | parafusos_tampa_esq abracadeira_eot oring_32 oring_14 oring_30 | tampao_32 tampao_14 tampao_30'},
 {de:'carcaca_esq',d:'E',mais:[0,DEITADO?-110:110,0],so:parte=>parte==='cambio'?[215,-120,0]:[0,0,0],l:'retentor_saida | pinhao_saida | placa_pinhao | guia_pinhao buchas_tampa_pinhao | tampa_pinhao | paraf_tampa_pinhao parafusos_pinhao'},
 {de:'carcaca_esq',d:'E',todo:1,so:SO_PEDAL,livre:'rotor porca_rotor',l:'pedal'},
 {de:'carcaca_esq',d:'E',mais:[60,-140,0],so:[190,-210,0],l:'contato_marcha | interruptor_neutro interruptor_marcha | paraf_neutro placa_interruptor | parafuso_interruptor'},
 {de:'virabrequim',mais:DEITADO?[0,0,130]:[-230,130,0],l:'motor_partida'},{de:'motor_partida',d:'E',l:'oring_partida | pinhao_partida pinhao_arranque'},
 {de:DEITADO?'carcaca_esq':'carcaca_dir',d:DEITADO?'VS':'A',mais:DEITADO?[0,0,0]:[-70,0,0],so:DEITADO?[0,0,120]:[0,0,0],l:'oring_velocidade | sensor_velocidade | parafuso_velocidade'},
 {de:'carcaca_dir carcaca_esq',d:'B',l:'arruela_dreno'+(P.haste_adm?'':' | bujao_dreno')},
 // Balanceiro e câmbio, que moram entre as duas metades: descem para um lugar livre
 {de:'virabrequim',mais:[0,-120,0],l:'balanceiro'},{de:'balanceiro',d:'E',l:'rol_bal1 | contrapeso_b | arruela_bal_esq | porca_bal_esq'},{de:'balanceiro',d:'D',l:'rol_bal0'},
 {de:'virabrequim',mais:[0,-330,0],l:'eixo_primario'},{de:'eixo_primario',d:'E',l:()=>doEixo('motora3','E')+' | rol_prim_e'},{de:'eixo_primario',d:'D',l:()=>doEixo('motora3','D')+' | rol_prim_d'},
 {de:'virabrequim',mais:[0,-460,0],so:[0,-120,0],l:'eixo_secundario'},{de:'eixo_secundario',d:'E',l:()=>doEixo('movida3','E')+' | rol_sec_e'},{de:'eixo_secundario',d:'D',l:()=>doEixo('movida3','D')+' | rol_sec_d | arruela_ponta arruela_kick1 | bucha_kick | engrenagem_kick | arruela_kick2 | anel_ponta'+(P.haste_adm?'':' aneltrava_kick')},
 {de:'virabrequim',mais:[0,-550,0],so:[0,-210,0],l:'tambor'},{de:'tambor',mais:[0,-120,0],so:[0,-120,0],l:'garfo_c4 garfo_c5 garfo_m3 garfo_primario garfo_secundario'},
 {de:'garfo_c4',d:'E',l:'varao_a varao_b'},{de:'garfo_c4',d:'D',l:'trava_varao_a trava_varao_b'},{de:'garfo_primario',d:'E',l:'eixo_garfos'},{de:'garfo_primario',d:'A',l:'pino_garfo_primario pino_garfo_secundario | presilha_primario presilha_secundario'},
 {de:'tambor',d:'E',l:'contato_neutro | parafuso_tambor'},
 {de:'virabrequim',mais:[0,-740,0],so:[0,-330,0],l:'eixo_kick'},...(window.MOTO.pedalKS?P.placa_kick&&P.haste_adm?[{de:'eixo_kick',d:'E',l:'catraca_kick | arruela_kick3 | mola_catraca | placa_kick | aneltrava_kick | arruela_kick4'},{de:'eixo_kick',d:'D',l:'pinhao_kick | arruela_kick6 | aneltrava_kick2 | arruela_kick5 | mola_kick | retentor_mola_kick'}]:[{de:'eixo_kick',d:'E',l:'catraca_kick | mola_catraca | arruela_kick3'},{de:'eixo_kick',d:'D',l:'arruela_kick4 | arruela_kick5 | pinhao_kick | arruela_kick6 | aneltrava_kick2 | mola_kick | retentor_mola_kick'}]
  :P.base_estator?[{de:'eixo_kick',d:'D',l:'pinhao_kick | catraca_kick mola_catraca | mola_kick | retentor_mola_kick'}]   // na Pop 100, tudo sai pelo lado do pedal
  :[{de:'eixo_kick',d:'E',x:1,l:'pinhao_kick catraca_kick mola_catraca arruela_kick* aneltrava_kick2'},{de:'eixo_kick',d:'D',l:'retentor_mola_kick mola_kick'}]),
];
// Os prisioneiros e os pinos-guia ficam em lugares diferentes em cada motor.
// Na Biz, a embreagem centrífuga fica na ponta do virabrequim: primeiro o tambor, depois a embreagem de um sentido e os contrapesos.
const JUNTOS={$tambor:P.carcaca_centrifuga?'retentor_secundaria | mola_secundaria | presilha_secundaria | engrenagem_secundaria pino_secundaria | carcaca_centrifuga | embreagem_interna | roletes_catraca molas_catraca | arruela_catraca | presilha_catraca | presilhas_centrifuga | placa_lateral | mola_friccao | assento_friccao | contrapesos molas_centrifuga borrachas_centrifuga | placa_centrifuga | arruela_trava | arruela_centrifuga | porca_centrifuga':'',
 $estatorAntes:P.base_estator?'estator gerador_pulsos | paraf_estator':'',   // na Pop 100 o rotor cobre o estator e sai antes dele
 $prisDir:DEITADO?'prisioneiro1 prisioneiro2':'',$prisEsq:DEITADO?'prisioneiro3 prisioneiro4':'',$prisAlto:DEITADO?'':P.haste_adm?'prisioneiro1 prisioneiro2 prisioneiro3 prisioneiro4':'prisioneiro*',$guiaBaixo:P.pino_guia3?'pino_guia1 pino_guia2':'',$guiaAlto:P.pino_guia3?'pino_guia3 pino_guia4':'pino_guia1 pino_guia2'};

/* ---------- Unidades: as mesmas de Desmontar, com as formas que andam juntas ---------- */
let U=null,desm,motor;const q0=new T.Quaternion(),_m=new T.Matrix4(),_v=V(0,0,0),_w=V(0,0,0);
const chave=u=>u.k.replace(/#\d+$/,'').replace(/^(\w+)\.\d+$/,'$1');
function prepara(){ // guarda o lugar de cada forma com o motor fechado e parado
  desm=window.DESMONTA;U=desm.unidades();app.poeMotor(0);if(!motor){motor=P.campana.o;while(motor.parent&&motor.parent.parent)motor=motor.parent}
  motor.updateMatrixWorld(true);motor.getWorldQuaternion(q0);const inv=motor.matrixWorld.clone().invert();
  for(const u of U)for(const id of u.ids){const o=P[id].o;if(o.matrixAutoUpdate){o.updateMatrix();o.matrixAutoUpdate=false}}   // as peças da injeção calculam o próprio lugar: aqui quem manda é a tela
  for(const u of U){u.os=(u.m?[u.m]:u.ids.map(id=>P[id].o)).map(o=>({o,m:o.matrix.clone(),q:o.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(q0)}));
    if(!u.pts){u.pts=[];for(const {o} of u.os){const g=o.geometry,p=g.attributes.position,ix=g.index,n=Math.max(1,Math.floor(ix.count/(420/u.os.length)));_m.multiplyMatrices(inv,o.matrixWorld);for(let i=0;i<ix.count;i+=n)u.pts.push(_v.fromBufferAttribute(p,ix.getX(i)).applyMatrix4(_m).clone())}
      const b=new T.Box3().setFromPoints(u.pts);u.c=b.getCenter(V(0,0,0));u.t=b.getSize(V(0,0,0));u.cantos=[0,1,2,3,4,5,6,7].map(i=>V(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z));
      const nome=u.x?u.x.conjunto:/^(tb|bi)_/.test(u.k)?'Alimentação':'Carcaça';u.parte=PARTES.find(p=>p[2].test(nome))[0]}}
  for(const u of U)if(u.furo)u.furos=[{o:u.furo,m:u.furo.matrix.clone(),q:u.os[0].q}]}
function solta(){if(!U)return;for(const u of U)for(const {o,m} of [...u.os,...u.furos||[]]){o.matrix.copy(m);o.matrixWorldNeedsUpdate=true}}

/* ---------- A conta das distâncias ---------- */
// As pontas do virabrequim podem continuar um pouco dentro das metades da carcaça: o motor aberto fica mais curto e dá para ver melhor.
const ENTRA={virabrequim:{E:-52,D:-52}};
const OITO=[0,1,2,3,4,5,6,7].map(i=>[Math.cos(i*Math.PI/8),Math.sin(i*Math.PI/8)]);
const quadros={};   // para cada direção: a direção e as oito medidas de lado
const quadro=k=>quadros[k]||(quadros[k]=(d=>{const a=V(0,0,0).crossVectors(d,Math.abs(d.x)>.9?C:V(1,0,0)).normalize(),b=V(0,0,0).crossVectors(d,a);return[d,...OITO.map(([c,s])=>a.clone().multiplyScalar(c).addScaledVector(b,s))]})(RUMO[k]));
function medida(u,k){const g=u.med||(u.med={});return g[k]||(g[k]=quadro(k).map(e=>{let a=1e9,b=-1e9;for(const p of u.pts){const x=p.dot(e);if(x<a)a=x;if(x>b)b=x}return[a,b]}))}
const cobre=(a,oa,b,ob,k)=>{const q=quadro(k),x=medida(a,k),y=medida(b,k);for(let i=1;i<9;i++){const e=q[i],sa=oa.dot(e),sb=ob.dot(e);if(x[i][0]+sa>=y[i][1]+sb-1||y[i][0]+sb>=x[i][1]+sa-1)return false}return true};
const vao=(u,k)=>{const m=medida(u,k)[0];return limita(8+(m[1]-m[0])*.2,9,24)};

const ABRE_CARCACA=100;   // quando só a carcaça aparece, as metades e as tampas ficam longe o bastante para mostrar a face de cada uma
function arruma(parte){ // devolve, para cada unidade, até onde ela vai
  const uso=parte?U.filter(u=>u.parte===parte):U,por=new Map(),L=new Map();for(const u of uso){const c=chave(u);if(!por.has(c))por.set(c,[]);por.get(c).push(u)}
  const lista=t=>t.split(/\s+/).filter(Boolean).flatMap(x=>x[0]==='$'?lista(JUNTOS[x]):x.endsWith('*')?[...por].filter(([k])=>k.startsWith(x.slice(0,-1))).flatMap(([,l])=>l):por.get(x)||[]).filter(u=>!u.dono);
  const poe=(u,o)=>L.set(u,o);
  for(const f of FILAS){const k=f.d||'C',d=RUMO[k],refs=lista(f.de||'').filter(u=>L.has(u)),base=refs[0]?L.get(refs[0]).off.clone():V(0,0,0);
    const leva=parte?typeof f.so==='function'?f.so(parte):f.so:f.mais;if(leva)base.addScaledVector(RUMO.E,leva[0]).addScaledVector(C,leva[1]).addScaledVector(N,leva[2]);
    const livre=lista(f.livre||'').filter(u=>L.has(u)),postas=[...refs,...livre];let s=0;
    // O parafuso que prende a peça de onde a fila sai também ocupa lugar.
    const passos=(typeof f.l==='function'?f.l(parte):f.l).replace(/\$(tambor|estatorAntes)/g,x=>JUNTOS[x]).split('|').map(p=>Object.assign(lista(p.replace(/\+\d+/,'')),{mais:+(/\+(\d+)/.exec(p)||[])[1]||0})),ordem=f.x?passos[0].sort((a,b)=>a.c.dot(d)-b.c.dot(d)).map(u=>[u]):passos;
    for(const p of ordem){const us=p.filter(u=>!L.has(u));if(!us.length)continue;const folga=Math.max(p.mais||0,parte==='carcaca'&&p.some(u=>/^(carcaca_|tampa_)/.test(u.k)&&!u.dono)?ABRE_CARCACA:0);   // +70 = pelo menos 70 mm além da peça anterior
      if(!f.d){us.forEach(u=>poe(u,{off:base.clone(),d:V(0,0,0),de:base}));postas.push(...us);continue}
      for(const u of us){const m=medida(u,k)[0],o=_w.copy(base).addScaledVector(d,s);
        for(const b of postas){const ob=L.get(b).off;if(f.todo&&livre.includes(b)||cobre(u,o,b,ob,k))s=Math.max(s,medida(b,k)[0][1]+ob.dot(d)-m[0]-base.dot(d)+(ENTRA[chave(b)]?.[k]&&!u.parafuso?ENTRA[chave(b)][k]:Math.max(folga,vao(u,k),vao(b,k))))}}
      const novas=[];us.forEach(u=>{poe(u,{off:base.clone().addScaledVector(d,s),d,de:base,k});novas.push(u)});
      // Parafusos da peça: vão na mesma direção, um pouco além dela, ou para o lado do furo deles.
      for(const u of us)for(const y of uso)if(y.dono===u&&!L.has(y)){poe(y,parafuso(y,L.get(u),d));if(!L.get(y).lado)novas.push(y)}
      postas.push(...novas)}}
  for(const u of uso)if(!L.has(u)){const q=u.dono||u.prende&&u.prende[0],dono=q&&L.get(q);if(dono)poe(u,parafuso(u,dono,dono.d,q));else{poe(u,{off:V(0,0,0),d:V(0,0,0),de:V(0,0,0)});(window.__explodeFalta=window.__explodeFalta||new Set()).add(chave(u))}}
  let maior=1;for(const o of L.values())maior=Math.max(maior,o.off.length());
  for(const [u,o] of L)o.ini=u.dono||u.parafuso?0:.42*(1-o.off.length()/maior);
  return L}
// O eixo do parafuso é o lado mais curto da cabeça. Ele sai para longe do meio da peça que prende.
function parafuso(y,dono,d,q=y.dono){const t=[y.t.x,y.t.y,y.t.z],i=t.indexOf(Math.min(...t)),e=V(0,0,0);e.setComponent(i,1);const f=y.c.getComponent(i)-q.c.getComponent(i),reto=Math.abs(e.dot(d))>.8;
  if(reto)e.copy(d);else if(f<0)e.negate();return{off:dono.off.clone().addScaledVector(e,reto?34:30),d:e,de:dono.off,lado:!reto,dono}}

/* ---------- Posição de cada peça para o quanto está aberto ---------- */
const E={parte:'',sel:null,k:0},suave=x=>x<=0?0:x>=1?1:x*x*(3-2*x),cad={};let L=null,antes=null,mist=1,ultimo=null;
const quanto=o=>suave((E.k-o.ini)/.58);
function alvoDe(u,v){const o=L.get(u);if(!o)return null;if(o.dono){v.copy(o.dono.off).multiplyScalar(quanto(o.dono));return v.addScaledVector(o.d,_w.copy(o.off).sub(o.dono.off).length()*quanto(o))}return v.copy(o.off).multiplyScalar(quanto(o))}
function posiciona(){const m=suave(mist);for(const u of U){if(!L.has(u))continue;const v=u.off||(u.off=V(0,0,0));alvoDe(u,v);if(m<1){const a=antes.get(u);if(a)v.lerp(a,1-m)}move(u.os,v);
    if(u.furos){const w=u.dono&&u.dono.off;if(w)move(u.furos,w);u.furo.visible=!!w&&v.distanceToSquared(w)>.5}}
  riscos()}
function move(os,v){for(const {o,m,q} of os){_v.copy(v).applyQuaternion(q);o.matrix.copy(m);const e=o.matrix.elements;e[12]+=_v.x;e[13]+=_v.y;e[14]+=_v.z;o.matrixWorldNeedsUpdate=true}}
function mostra(){for(const id in P)P[id].alvo=P[id].op=0;for(const u of U){const s=L.has(u);if(u.m){u.m.visible=s;if(!s&&u.furo)u.furo.visible=false}else for(const id of u.ids)P[id].alvo=P[id].op=s?1:0}pinta()}

/* Linhas finas entre as peças do mesmo eixo. A biblioteca do site não traz a classe de linhas: esta é uma malha desenhada como linha. */
const geoL=new T.BufferGeometry(),linhas=new T.Mesh(geoL,new T.MeshBasicMaterial({color:'#a3a9ae'}));Object.assign(linhas,{isMesh:false,isLine:true,isLineSegments:true,frustumCulled:false,visible:false});linhas.raycast=()=>{};
const GRANDE=/^(carcaca_|tampa_(dir|esq|cabecote|pinhao)|junta_(dir|esq|carcaca|tampa|cilindro|cabecote)|cilindro|cabecote|corrente|tensor|guia|pedal|suporte|estator|motor_partida|tb_|corpo|borracha_pedal|carburador|coletor|cabo_vela|cachimbo|sensor_o)/;
function riscos(){const p=geoL.attributes.position;let n=0;if(p){for(const [u,o] of L){if(o.k===undefined&&!o.dono||GRANDE.test(u.k)&&!u.dono)continue;const b=o.dono?_w.copy(o.dono.off).multiplyScalar(quanto(o.dono)):_w.copy(o.de).multiplyScalar(quanto(o));
    _v.copy(u.c).add(u.off).toArray(p.array,n);n+=3;_v.copy(u.c).add(b).toArray(p.array,n);n+=3}p.needsUpdate=true}geoL.setDrawRange(0,n/3);linhas.visible=n>0&&E.k>.04&&mist>=1}
function trocaParte(p,anima){antes=new Map(U.map(u=>[u,u.off?u.off.clone():null]));E.parte=p;L=cad[p]||(cad[p]=arruma(p));mist=anima&&!parado?0:1;
  geoL.setAttribute('position',new T.BufferAttribute(new Float32Array(L.size*6),3))}

/* ---------- Câmera: acompanha a abertura e mantém o ângulo da pessoa ---------- */
function cabe(dir,futuro){ // centro e distância para tudo que está à vista caber no espaço livre
  const l=tela.clientWidth,h=tela.clientHeight,{alto,baixo}=livre(),gy=Math.tan(cam.fov*Math.PI/360),kx=gy*l/h*.95,ky=gy*(h-alto-baixo)/h*.96,f=dir.clone().normalize(),x=V(0,0,0).crossVectors(cam.up,f).normalize(),y=V(0,0,0).crossVectors(f,x),m=[-1e9,-1e9,-1e9,-1e9,-1e9,1e9],w=V(0,0,0);
  for(const u of L.keys()){if(futuro)alvoDe(u,w);else w.copy(u.off);for(const c of u.cantos){_v.copy(c).add(w).applyMatrix4(motor.matrixWorld);const a=_v.dot(x),b=_v.dot(y),e=_v.dot(f);
    m[0]=Math.max(m[0],a+kx*e);m[1]=Math.max(m[1],-a+kx*e);m[2]=Math.max(m[2],b+ky*e);m[3]=Math.max(m[3],-b+ky*e);m[4]=Math.max(m[4],e);m[5]=Math.min(m[5],e)}}
  const meio=(m[4]+m[5])/2,dist=Math.max((m[0]+m[1])/2/kx,(m[2]+m[3])/2/ky)-meio;
  return{dist,c:x.multiplyScalar((m[0]-m[1])/2).addScaledVector(y,(m[2]-m[3])/2).addScaledVector(f,meio)}}
// No celular, enquanto a dica está na tela, nenhuma peça fica atrás dela.
const livre=()=>({alto:Math.max(12,...[...palco.querySelectorAll('.volta-topo')].map(e=>e.offsetTop+e.offsetHeight)),baixo:barra.offsetHeight+8+(tela.clientWidth<620?document.getElementById('dica').offsetHeight:0)});
const noMundo=v=>V(v.x,v.z,-v.y),direcao=()=>cam.position.clone().sub(orb.target);
let indo=null;   // passagem entre duas partes: de onde a câmera saiu
function segue(){const d=direcao(),g=cabe(d,true),a=ultimo||g,zoom=d.length()/a.dist,anda=orb.target.clone().sub(a.c);ultimo=g;let c=g.c.clone(),t=g.dist;
  if(indo){const s=suave(mist);c=indo.c.clone().lerp(g.c,s);t=indo.t+(g.dist-indo.t)*s;if(s>=1)indo=null}else{c.add(anda);t*=zoom}
  orb.target.copy(c);cam.position.copy(c).addScaledVector(d.normalize(),t);limites(t)}
function limites(t){cam.near=Math.max(1,t/60);cam.far=t*6+3000;cam.updateProjectionMatrix();orb.minDistance=20;orb.maxDistance=9000}

/* ---------- Abrir e fechar ---------- */
let abrindo=null,andou=false;
function poe(k){E.k=limita(k,0,1);regua.value=Math.round(E.k*1000);regua.setAttribute('aria-valuetext',Math.round(E.k*100)+'% aberto');posiciona();segue()}
const para=()=>{abrindo=null};

/* ---------- Escolha ---------- */
const VERM=new T.MeshStandardMaterial({color:'#e3141c',metalness:.15,roughness:.42,emissive:'#d1191f',emissiveIntensity:.38}),pintadas=new Map();
function pinta(){for(const [o,m] of pintadas)o.material=m;pintadas.clear();if(E.sel)for(const {o} of E.sel.os){pintadas.set(o,o.material);o.material=VERM}}
const nomeParte=p=>PARTES.find(x=>x[0]===p)[1],achaPeca=k=>U.find(u=>u.k===k);
function vaiPara(parte,sel){para();if(parte!==E.parte){indo={c:orb.target.clone(),t:direcao().length()};trocaParte(parte,true);if(!mist)posiciona();else{indo=null;posiciona();const d=direcao().normalize(),g=cabe(d,true);ultimo=g;orb.target.copy(g.c);cam.position.copy(g.c).addScaledVector(d,g.dist);limites(g.dist)}
    if(parte&&E.k<1){if(parado)poe(1);else abrindo={t:E.k*2}}}
  E.sel=sel||null;mostra();desenha();app.guarda()}

/* ---------- Painel e régua ---------- */
const painel=cria('div',null,null,'explodida'),barra=cria('div',palco,null,'ex-barra');
const regua=(()=>{cria('span',barra,'Fechado').setAttribute('aria-hidden','true');const r=cria('input',barra);r.type='range';r.min=0;r.max=1000;r.value=0;r.setAttribute('aria-label','Abrir o motor');cria('span',barra,'Aberto').setAttribute('aria-hidden','true');return r})();
regua.oninput=()=>{para();poe(regua.value/1000)};
regua.onkeydown=e=>{const s={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(s){e.preventDefault();regua.value=+regua.value+s*50;regua.oninput()}};
const bot=(pai,txt,cl,f)=>{const b=cria('button',pai,txt,cl);b.type='button';b.onclick=f;return b};
const SETA='<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
function desenha(){painel.textContent='';const u=E.sel;painel.classList.toggle('com-peca',!!u);
  if(u){const v=bot(painel,null,'volta',()=>vaiPara(E.parte,null));v.innerHTML=SETA;v.append(E.parte?nomeParte(E.parte):'Todas as partes');
    const f=cria('div',painel,null,'ex-ficha');f.setAttribute('aria-live','polite');if(E.parte!==u.parte)cria('p',f,nomeParte(u.parte),'nota');cria('h2',f,desm.nome(u));
    if(u.x&&!u.de){if(u.x.t)cria('p',f,u.x.t);if(u.x.qtd>1)cria('p',f,u.x.qtd+' no motor','nota')}
    if(u.x)bot(f,u.de?'Ver a peça que ele prende':'Ver a peça','seta-vai',()=>app.abrePeca(u.x));return}
  cria('h2',painel,'Vista explodida');cria('p',painel,'Escolha uma parte para ver de perto, ou toque em uma peça.');
  const l=cria('ul',painel,null,'ex-partes'),linha=(id,nome,n)=>{const b=bot(cria('li',l),null,'',()=>vaiPara(id,null));cria('span',b,nome);cria('small',b,n+(n===1?' peça':' peças'));b.setAttribute('aria-pressed',E.parte===id)};
  linha('','Motor inteiro',U.length);for(const [id,nome] of PARTES){const n=U.filter(u=>u.parte===id).length;if(n)linha(id,nome,n)}}

return{painel,
  abre(resto){const [p,s]=(resto||'').split('/');E.pede=[PARTES.some(x=>x[0]===p)?p:'',s||''];E.nova=!E.dentro},
  sub:()=>(E.sel?(E.parte||'motor')+'/'+encodeURIComponent(E.sel.k.replace('#','~')):E.parte),
  alvos(){solta();prepara();motor.add(linhas);E.dentro=true;if(!E.pede)E.pede=[E.parte,E.sel?E.sel.k:''];const [p,s]=E.pede;trocaParte(p,false);E.sel=s?achaPeca(decodeURIComponent(s).replace('~','#'))||null:null;E.pede=null;
    if(E.nova){E.nova=false;ultimo=null;const ja=parado||p||s;E.k=ja?1:0;abrindo=ja?null:{t:-.5}}
    regua.value=E.k*1000;posiciona();mostra();desenha()},
  enquadra(){if(!L||!E.dentro)return null;const d=noMundo(OLHA),g=cabe(d,true);ultimo=g;indo=null;return{d:d.normalize().multiplyScalar(g.dist).add(g.c),c:g.c,dist:g.dist,min:20,max:9000,y:(livre().alto-livre().baixo)/2}},
  vista:()=>app.VISTAS.fechado,
  malhas:()=>U.filter(u=>u.m&&u.m.visible).map(u=>u.m),
  toca(p){para();const u=p&&(p.u||U.find(x=>x.ids.includes(p.id)));vaiPara(E.parte,u&&u!==E.sel?u:null)},
  passo(dt){
    if(abrindo){abrindo.t+=dt;if(abrindo.t>0){poe(abrindo.t/2);if(abrindo&&abrindo.t>=2)para()}}
    if(mist<1){mist=Math.min(1,mist+dt/.7);posiciona();segue()}},
  sai(){E.dentro=false;para();pintadas.forEach((m,o)=>{o.material=m});pintadas.clear();E.sel=null;solta();linhas.visible=false;for(const u of U)if(u.m){u.m.visible=false;if(u.furo)u.furo.visible=false}},
  _:{E,FILAS,semLinhas(){linhas.material.visible=false},poe,vaiPara,U:()=>U,L:()=>L}}}});
