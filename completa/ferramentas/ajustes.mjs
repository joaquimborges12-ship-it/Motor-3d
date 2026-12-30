// O que é só da Moto completa: sistemas, onde entra cada grupo, peças que nas Carenagens não têm nome e textos trocados para 2015 a 2017.
const GUIDAO=[-180,370,0];
export default {
cor:'vermelha',
/* malhas simples das Carenagens que saem quando chega o 3D detalhado dos freios */
simples:['r_rebites_disco','r_pinos_pinca','r_capa_manete_d','r_rolamento_coluna','r_rolamento_coluna2'],
/* de 2015 a 2017 o chassi é cinza chumbo */
pintar:[{malhas:['r_mesa_cima','r_fixador_guidao'],cor:'#34363a',aspero:.42,metal:.55},{malhas:['q_orelha_quadro','r_chassi','r_olhal_pedaleira_d','r_olhal_pedaleira_e','r_olhal_cavalete'],cor:'#4b4e52',aspero:.34,metal:.35}],
/* os links para Freios e rodas e Elétrica só entram quando esta moto estiver no ar lá (em motos.js, sem previa) */
sistemas:[
  {id:'carenagens',nome:'Carenagens',resumo:'Frente, abas, laterais, tanque e banco',area:'Abrir a área Carenagens',url:'../carenagens/index.html?moto=bros160-2015',vista:[.72,.3,.8]},
  {id:'motor',nome:'Motor',resumo:'Do cabeçote ao câmbio, peça por peça',area:'Abrir a área Motor',url:'../index.html?moto=160',vista:[.45,.28,-1],precisa:['motor','extras'],nota:'O caminho das mangueiras de combustível segue o manual de 2018. A caixa do filtro de ar tem a forma do manual de 2025.'},
  {id:'eletrica',nome:'Elétrica',resumo:'Bateria, partida, injeção, luzes e chicote',vista:[.35,.3,-1],precisa:['extras'],area:'Abrir a área Elétrica',url:'../eletrica/index.html?moto=bros160_2015',nota:'O caminho de alguns fios e a altura da bomba são aproximados.'},
  {id:'freios',nome:'Freios',resumo:'Discos, pinças, pastilhas e mangueiras',area:'Abrir a área Freios e rodas',url:'../freios/index.html?moto=bros160-2015-semcbs#freio-dianteiro',vista:[.35,.3,-1],precisa:['freios']},
  {id:'relacao',nome:'Relação',resumo:'Corrente, coroa e pinhão',area:'Abrir a área Freios e rodas',url:'../freios/index.html?moto=bros160-2015-semcbs#relacao',vista:[.1,.2,-1],precisa:['freios']},
  {id:'rodas',nome:'Rodas',resumo:'Pneus, aros, raios, cubos e eixos',area:'Abrir a área Freios e rodas',url:'../freios/index.html?moto=bros160-2015-semcbs#roda-dianteira',vista:[.75,.3,.9],precisa:['freios']},
  {id:'suspensao',nome:'Suspensão',resumo:'Bengalas, balança e amortecedor',area:'Abrir a área Freios e rodas',url:'../freios/index.html?moto=bros160-2015-semcbs#suspensao-dianteira',vista:[.5,.25,-1],precisa:['freios'],nota:'Na 2017 a balança é preta.'},
  {id:'direcao',nome:'Direção',resumo:'Guidão, comandos, mesas e rolamentos',area:'Abrir a área Freios e rodas',url:'../freios/index.html?moto=bros160-2015-semcbs#direcao',vista:[.85,.35,.8],precisa:['freios']},
  {id:'chassi',nome:'Chassi e escape',resumo:'Quadro, pedaleiras, cavalete e escapamento',vista:[.4,.3,1]}],
/* grupo (ou peça) das Carenagens: [sistema, grupo, quanto sai a mais]. O que não está aqui vem do 3D detalhado de Freios e rodas ou da Elétrica */
grupos:{
  'Frente':['carenagens'],'Meio':['carenagens'],'Traseira':['carenagens'],'Tanque e banco':['carenagens'],
  'Pedaleiras, pedais e cavalete':['chassi'],'Escapamento':['chassi'],'Chassi':['chassi'],
  ...Object.fromEntries(['guidao','fixador_guidao','manopla','manete_embreagem','suporte_manete','interruptor_d','interruptor_e','cabo_acelerador_a','cabo_acelerador_b','cabo_embreagem','retrovisor','painel_instrumentos','chave_ignicao'].map(k=>[k,['direcao','Guidão e comandos',GUIDAO]])),
  pisca_dianteiro:['carenagens','Frente'],capa_polia:['motor','Alimentação'],'Combustível':['motor','Combustível'],
  ...Object.fromEntries(['caixa_filtro','suporte_filtro','paraf_caixa_filtro','paraf_quadro_filtro','elemento_filtro','moldura_filtro','paraf_elemento_filtro','tampa_filtro_ar','paraf_tampa_filtro','entrada_filtro','mangueira_filtro','abracadeira_filtro','dreno_filtro','respiro_carcaca'].map(k=>[k,['motor','Filtro de ar']]))},
/* malhas soltas das Carenagens que vão com uma peça */
junto:{painel_instrumentos:['r_abas_painel','r_tampas_painel','r_fundo_painel'],chassi:['q_orelha_quadro','r_olhal_pedaleira_d','r_olhal_pedaleira_e','r_olhal_cavalete'],pedal_cambio:['r_eixo_cambio'],paralama_traseiro:['placa']},
/* peças de dois lados que se vendem por unidade: viram duas, com _d e _e no fim do id. O valor é o nome no singular, ou 1 para manter */
porLado:{'carenagens/aba':1,'carenagens/aba_inferior':1,'carenagens/tampa_lateral':1,'carenagens/alca':1,'carenagens/pisca_dianteiro':1,'carenagens/pisca_traseiro':'Pisca traseiro',
  'direcao/manopla':1,'direcao/retrovisor':1,
  'chassi/pedaleira':1,'chassi/placa_pedaleira':1,'chassi/mola_pedaleira':1,'chassi/pino_pedaleira':1,'chassi/suporte_garupa':1,'chassi/barra_garupa':1,'chassi/pino_garupa':1,'chassi/placa_cabecote':1,'chassi/placa_motor_frente':1,'chassi/placa_motor_tras':1,
  'suspensao/d_bujao':1,'suspensao/d_mola':1,'suspensao/d_tubo':1,'suspensao/d_pistao':1,'suspensao/d_mola_retorno':1,'suspensao/d_trava_oleo':1,'suspensao/d_canela':1,'suspensao/d_paraf_fundo':1,'suspensao/t_esticador':'Esticador da corrente','suspensao/t_tampa_balanca':'Tampa da ponta da balança',
  'rodas/d_bucha':'Bucha lateral do eixo','rodas/t_bucha':'Espaçador lateral do eixo','eletrica/setas':'Seta dianteira','eletrica/setas_tras':'Seta traseira'},
/* malhas que nas Carenagens vão junto e aqui são peça à parte (tampa do tanque) */
separadas:{tanque:['tampa_tanque','tampa_tanque_meio','paraf_bocal'],tampa_tanque:['paraf_bocal']},
novas:[
  /* caixa do filtro de ar: filtro.mjs. fora: não sai junto com o motor */
  {id:'elemento_filtro',nome:'Filtro de ar',outros:'elemento do filtro, refil',texto:'Papel sanfonado que segura a poeira antes de o ar entrar no motor. Filtro sujo prende o ar, e a moto gasta mais e perde força. Fica embaixo do banco e da tampa da caixa.',malhas:['q_papel','q_vedacao'],sai:[0,.13,0],codigo:'17211-KWG-B00',fora:1},
  {id:'moldura_filtro',nome:'Moldura do filtro',outros:'quadro do filtro de ar',texto:'Segura o filtro no lugar. Não vem junto com o filtro novo: guarde a sua.',malhas:['q_moldura','q_moldura_orelhas'],sai:[0,.18,0],fora:1},
  {id:'paraf_elemento_filtro',nome:'Parafusos do filtro de ar',texto:'São quatro. Prendem a moldura do filtro na parte de cima da caixa.',malhas:['q_paraf_elemento'],sai:[0,.23,0],fora:1},
  {id:'tampa_filtro_ar',nome:'Tampa da caixa do filtro',outros:'tampa do filtro de ar',texto:'Fecha a caixa por cima. Para trocar o filtro, tire as tampas laterais e o banco, e solte os quatro parafusos dela.',malhas:['q_tampa'],sai:[0,.33,0],codigo:'17225-KRE-900',fora:1},
  {id:'paraf_tampa_filtro',nome:'Parafusos da tampa do filtro',texto:'São quatro. Prendem a tampa na caixa.',malhas:['q_paraf_tampa'],sai:[0,.41,0],fora:1},
  {id:'entrada_filtro',nome:'Entrada de ar da caixa',outros:'duto de entrada, bocal duplo',texto:'Dois tubos lado a lado, virados para trás. É por eles que o ar entra na caixa. Fica presa na tampa.',malhas:['q_entrada'],sai:[-.14,.36,0],codigo:'17240-KRE-B00',fora:1},
  {id:'suporte_filtro',nome:'Parte de cima da caixa',outros:'suporte do filtro de ar, bandeja',texto:'O filtro assenta nela. Atrás, tem uma bandeja embaixo do banco.',malhas:['q_suporte','q_tela'],sai:[0,.05,0],fora:1},
  {id:'paraf_caixa_filtro',nome:'Parafusos da caixa do filtro',texto:'São cinco. Juntam a parte de cima da caixa com a de baixo.',malhas:['q_paraf_caixa'],sai:[0,.09,0],fora:1},
  {id:'paraf_quadro_filtro',nome:'Parafuso da caixa no quadro',texto:'Prende a caixa do filtro no quadro, do lado esquerdo.',malhas:['q_paraf_quadro'],sai:[0,.12,-.05],fora:1},
  {id:'caixa_filtro',nome:'Caixa do filtro de ar',outros:'caixa de ar, parte de baixo',texto:'Guarda o ar já limpo, que vai para o motor pela mangueira. Trinca ou encaixe solto deixa entrar poeira.',malhas:['q_caixa'],sai:[0,-.04,0],fora:1},
  {id:'mangueira_filtro',nome:'Mangueira do filtro de ar',outros:'mangote, duto de ar',texto:'Leva o ar limpo da caixa até o corpo do acelerador. Rasgada ou solta, deixa entrar poeira no motor.',malhas:['q_mangueira','q_ressonador'],sai:[.02,-.14,.08],fora:1},
  {id:'abracadeira_filtro',nome:'Abraçadeira da mangueira do filtro',texto:'Aperta a mangueira no corpo do acelerador.',malhas:['q_abracadeiras'],sai:[.02,-.2,.12],fora:1},
  {id:'dreno_filtro',nome:'Dreno da caixa do filtro',outros:'mangueirinha da caixa',texto:'Junta a água e o óleo que entram na caixa. Tire o tampão para esvaziar.',malhas:['q_dreno','q_dreno_presilha'],sai:[-.03,-.14,0],fora:1},
  /* filtro e mangueiras de combustível, no fim de filtro.mjs: caminho do suplemento 2018-19, p. 22-13 a 22-17 */
  {id:'filtro_combustivel',grupo:'Combustível',nome:'Filtro de combustível',outros:'filtro de gasolina',texto:'Fica fora do tanque, em pé, do lado esquerdo, atrás do cilindro. Troque a cada 12.000 km.',malhas:['q_filtro_comb','q_filtro_comb_ponta'],sai:[-.06,.02,-.2],codigo:'16910-KVS-611',fora:1},
  {id:'suporte_filtro_comb',grupo:'Combustível',nome:'Suporte do filtro de combustível',texto:'Borracha que segura o filtro no quadro.',malhas:['q_filtro_comb_suporte'],sai:[-.06,.02,-.13],fora:1},
  {id:'mangueira_bomba_filtro',grupo:'Combustível',nome:'Mangueira de alimentação, da bomba ao filtro',outros:'mangueira de gasolina',texto:'Leva a gasolina da bomba até o filtro. Trabalha com pressão: alivie a pressão antes de soltar. Caminho conforme o manual de 2018.',malhas:['q_alimentacao_1'],sai:[-.04,.1,-.12],fora:1},
  {id:'mangueira_filtro_injetor',grupo:'Combustível',nome:'Mangueira de alimentação, do filtro ao injetor',outros:'mangueira de gasolina',texto:'Leva a gasolina filtrada até o injetor. Trabalha com pressão: alivie a pressão antes de soltar. Caminho conforme o manual de 2018.',malhas:['q_alimentacao_2'],sai:[.03,-.03,-.16],fora:1},
  {id:'mangueira_retorno',grupo:'Combustível',nome:'Mangueira de retorno do combustível',outros:'retorno da gasolina',texto:'Leva de volta para a bomba a gasolina que sobra. Caminho conforme o manual de 2018.',malhas:['q_retorno'],sai:[.02,.08,-.08],fora:1},
  {id:'mangueira_dreno_tanque',grupo:'Combustível',nome:'Mangueira de dreno do tanque',texto:'Escoa para o chão a água que entra em volta da tampa do tanque. Entupida, a água fica parada no bocal. Caminho conforme o manual de 2018.',malhas:['q_dreno_tanque'],sai:[0,-.05,-.24],fora:1},
  {id:'mangueira_respiro_tanque',grupo:'Combustível',nome:'Mangueira de respiro do tanque',texto:'Deixa entrar ar no tanque enquanto a gasolina desce. Entupida ou dobrada, a moto falha e apaga. Caminho conforme o manual de 2018.',malhas:['q_respiro_tanque'],sai:[0,-.05,.2],fora:1},
  {id:'presilhas_combustivel',grupo:'Combustível',nome:'Presilhas das mangueiras de combustível',texto:'Prendem as pontas das mangueiras. Presilha frouxa vaza.',malhas:['q_presilhas_comb'],sai:[0,.14,-.05],fora:1},
  {id:'respiro_carcaca',nome:'Mangueira de respiro da carcaça do motor',outros:'suspiro do motor',texto:'Leva o vapor de óleo do motor para a caixa do filtro de ar. Caminho conforme o manual de 2018.',malhas:['q_respiro_carcaca'],sai:[-.02,.05,.16],fora:1},
  {id:'paraf_bocal',grupo:'Tanque e banco',nome:'Parafusos da tampa do tanque',texto:'Prendem o aro da tampa no tanque.',malhas:['paraf_bocal'],sai:[0,.44,0]},
  {id:'pisca_traseiro',grupo:'Traseira',nome:'Piscas traseiros',outros:'setas',texto:'Lente clara com lâmpada âmbar de 12 V e 10 W, um de cada lado.',malhas:['r_pisca_haste_t1','r_pisca_fundo_t1','r_pisca_lente_t1','r_pisca_lampada_t1','r_pisca_haste_t-1','r_pisca_fundo_t-1','r_pisca_lente_t-1','r_pisca_lampada_t-1'],sai:[-.42,-.08,0]},
  {id:'luz_placa',grupo:'Traseira',nome:'Luz da placa',texto:'Ilumina a placa. Lâmpada de 12 V e 5 W.',malhas:['luz_placa'],sai:[-.44,-.04,0]},
  {id:'refletor',grupo:'Traseira',nome:'Refletor traseiro',outros:'olho de gato',texto:'Devolve a luz do farol de quem vem atrás.',malhas:['refletor'],sai:[-.46,-.16,0]},
  {id:'capa_polia',grupo:'x',nome:'Capa da polia do acelerador',texto:'Capa de plástico que cobre a ponta dos cabos, do lado direito.',malhas:['r_capa_polia','r_paraf_capa_polia'],junto:'tb_corpo',sai:[0,0,.09]}],
/* Desmontar: o que prende, e a peça (ou as peças) que ele prende. Sai junto com ela */
prende:{
  motor:{"paraf_elemento_filtro":"moldura_filtro","moldura_filtro":"elemento_filtro","paraf_tampa_filtro":"tampa_filtro_ar","entrada_filtro":"tampa_filtro_ar","paraf_caixa_filtro":"suporte_filtro caixa_filtro","paraf_quadro_filtro":"suporte_filtro","abracadeira_filtro":"mangueira_filtro","suporte_filtro_comb":"filtro_combustivel","parafuso_tampa":"tampa_cabecote","parafuso_tampa_lat":"tampa_lateral","trava_eixo_adm":"eixo_bal_adm","porca_reg_adm":"regulagem_adm","porca_cab1":"cabecote","arruela_cab1":"cabecote","parafuso_lat1":"cabecote","trava_pino1":"pino","paraf_tampa_pinhao":"tampa_pinhao","parafusos_carcaca":"carcaca_dir carcaca_esq","parafuso_carcaca_dir":"carcaca_dir carcaca_esq","parafuso_tampa_bomba":"tampa_corpo_bomba","parafusos_montagem_bomba":"bomba_oleo","porca_filtro":"rotor_filtro","porca_embreagem":"cubo_embreagem","paraf_livre":"roda_livre","porca_rotor":"rotor","paraf_estator":"estator","porca_balanceiro":"eng_movida","porca_bal_esq":"contrapeso_b","parafuso_limitador":"rol_cam1","trava_varao_a":"varao_a"},
  carenagens:{"paraf_bocal":"tampa_tanque","tampa_tanque":"tanque"},
  chassi:{"paraf_cavalete":"cavalete","porcas_escape":"tubo_escape","abracadeira_escape":"silencioso","paraf_motor_cabecote":"placa_cabecote_d placa_cabecote_e","paraf_motor_frente":"placa_motor_frente_d placa_motor_frente_e","paraf_motor_tras":"placa_motor_tras_d placa_motor_tras_e"},
  freios:{"d_paraf_disco":"d_disco","d_paraf_pinca":"d_suporte_pinca d_pinca","d_trava_mestre":"d_embolo_mestre","d_disco":"rodas/d_cubo","t_disco":"rodas/t_cubo","d_paraf_oco":"d_flexivel","d_arruela_oco":"d_flexivel","d_paraf_oco_mestre":"d_flexivel","t_paraf_disco":"t_disco","t_paraf_oco_pinca":"t_flexivel","t_paraf_oco":"t_flexivel","t_paraf_mestre":"t_mestre"},
  relacao:{"paraf_placa":"placa_pinhao","placa_pinhao":"pinhao","paraf_coroa":"coroa","coroa":"rodas/t_cubo","emenda":"corrente"},
  direcao:{"porca":"mesa_cima","bujao":"mesa_cima"},
  suspensao:{"t_paraf_cima":"t_amortecedor","t_paraf_baixo":"t_amortecedor","t_porca_balanca":"t_eixo_balanca","d_paraf_fundo_d":"d_tubo_d","d_paraf_fundo_e":"d_tubo_e"},
  rodas:{"d_porca":"d_eixo","t_porca":"t_eixo"},},
partes:{freio_dianteiro:['freios','Freio dianteiro','d_'],freio_traseiro:['freios','Freio traseiro','t_'],relacao:['relacao','Relação'],direcao:['direcao','Mesas e rolamentos'],suspensao_dianteira:['suspensao','Bengalas','d_'],suspensao_traseira:['suspensao','Balança e amortecedor','t_'],roda_dianteira:['rodas','Roda dianteira','d_'],roda_traseira:['rodas','Roda traseira','t_']},
mangueiras:{'freios/d_flexivel':['freios/d_mestre','freios/d_pinca'],'freios/t_flexivel':['freios/t_mestre','freios/t_pinca'],'freios/t_mangueira_reservatorio':['freios/t_reservatorio','freios/t_mestre']},
/* no lugar do cachimbo e do pedal do motor solto, os da moto */
doChassi:{cachimbo:['e_c_vela__cachimbo'],cabo_vela:['e_cabo_vela'],pedal:['r_pedal_cambio','r_paraf_cambio','r_borracha_cambio']},
/* com o motor inteiro à vista na moto: o miolo que tapa o vão sai, e o que a moto já tem não aparece duas vezes */
escondeComMotor:['r_miolo'],curtas:{m_estator:[735,404,78],e_rabo_alternador:[590,550,109],e_rabo_ckp:[588,548,119]},repetidas:['m_sensor_o2.3','m_sensor_o2.4','m_tampa_pinhao','m_pinhao_saida','m_placa_pinhao','m_placa_pinhao#0','m_placa_pinhao#1'],
semDono:['r_miolo'],
/* malhas simples das Carenagens que somem quando chega o 3D detalhado, e a peça a que correspondem */
casca:{r_tampa_pinhao:'motor/tampa_pinhao',r_rebites_disco:'freios/d_disco',r_pinos_pinca:'freios/d_pinca',r_capa_manete_d:'freios/d_manete',r_rolamento_coluna:'direcao/esferas_cima',r_rolamento_coluna2:'direcao/esferas_baixo',r_motor_tb_tampa1:'motor/tb_tampa',r_motor_tb_paraf_sensores:'motor/tb_sensores',r_motor_tb_paraf_conexao:'motor/tb_conexao'},
/* A elétrica é a de eletrica/bros160_2015 (lugares do desenho da Honda, fios de verdade). Destas peças fica a das Carenagens, que é a mesma e mais detalhada */
foraDaEletrica:/^c_(painel|interruptor_freio_tras|interruptor_ignicao|interruptor_partida|interruptor_motor|interruptor_setas|comutador_farol|interruptor_buzina|farol|seta_|lanterna|luz_placa)/,
/* e estas das Carenagens somem quando a elétrica chega, porque o lugar certo é o da elétrica */
saem:/^r_(motor_sensor_o2[34]|duto_ar|miolo_banco|bateria|caixa_bateria|cinta_bateria|paraf_cinta_bateria|rele_|borracha_rele|fusivel|caixa_fusivel|cabo_positivo|capa_terminal|cabo_partida|cabo_terra|cabo_vela|cachimbo_vela|chicote|bobina|paraf_bobina|modulo|regulador|paraf_regulador|buzina|sensor_inclinacao|interruptor_fio_)/,
/* dentro do motor ou do tanque: na moto inteira quem aparece é a casca do motor */
soEletrica:/^c_(alternador|sensor_|motor_partida|vela$|interruptor_neutro|interruptor_embreagem|interruptor_freio_diant|injetor|iacv|unidade_sensores|bomba_combustivel|diodo)/,
/* [componente da Elétrica, malhas (das Carenagens, ou da área Elétrica), para onde sai em mm, trocas] */
eletrica:[
['Bateria e partida',[
  ['bateria',['c_bateria*'],[-20,40,-330]],
  ['compartimento_bateria',['f_compartimento_bateria*'],[-20,-60,-120],{nome:'Compartimento da bateria',outros:'suporte da bateria, caixa da bateria',texto:'Peça de plástico presa no quadro, do lado esquerdo. Segura a bateria, o módulo e os relés. A forma segue o manual de 2025.'}],
  ['rele_partida',['c_rele_partida*'],[-150,120,-260]],
  ['fusivel_principal',['c_fusivel_principal'],[-190,200,-280],{texto:'Protege o sistema elétrico. O cabo do motor de partida não passa por ele.'}],
  ['fusiveis',['c_fusivel_secundario*','c_fusivel_painel'],[-60,260,-240],{nome:'Fusíveis secundários (10 A)',texto:'São dois. O 1 protege o painel, as setas, a buzina e a luz de freio. O 2 mantém o relógio e a memória do painel com a chave desligada.',onde:'Na caixa de fusíveis, em cima da bateria, atrás da tampa lateral esquerda'}],
  ['motor_partida',['c_motor_partida*'],[-40,40,-240]],
  ['interruptor_partida',['r_interruptor_botao0_d'],[-60,150,160]]]],
['Carga e ignição',[
  ['alternador',['c_alternador'],[20,-60,-300]],
  ['regulador_retificador',['c_regulador_retificador*'],[-200,60,-160]],
  ['interruptor_ignicao',['r_chave_corpo','r_chave_miolo','r_chave'],[-40,300,0]],
  ['bobina',['c_bobina*'],[60,160,-200]],
  ['vela',['c_vela*','cabo_vela'],[180,-20,160],{nome:'Vela, cachimbo e cabo'}]]],
['Injeção e sensores',[
  ['ecm',['c_ecm*'],[60,260,-160]],
  ['injetor',['c_injetor'],[-80,120,-200]],
  ['iacv',['c_iacv*'],[-120,200,-140]],
  ['unidade_sensores',['c_unidade_sensores*'],[-150,100,-260]],
  ['bomba_combustivel',['c_bomba_combustivel*','c_sensor_nivel*'],[0,300,0],{nome:'Bomba de combustível e boia',texto:'A bomba manda o combustível com pressão para o bico. A boia presa nela mostra o nível no painel.'}],
  ['sensor_ckp',['c_sensor_ckp'],[140,20,-280]],
  ['sensor_eot',['c_sensor_eot'],[60,60,-220]],
  ['sensor_oxigenio',['c_sensor_oxigenio'],[180,0,-80]],
  ['sensor_vs',['c_sensor_vs'],[-120,-60,-200]],
  ['interruptor_neutro',['c_interruptor_neutro'],[-60,-140,-240]],
  ['sensor_inclinacao',['c_sensor_inclinacao*'],[100,180,60]],
  ['dlc',['c_dlc'],[-100,330,-160]],
  ['diodo',['c_diodo'],[-160,260,-120]]]],
['Luzes e sinais',[
  ['farol',['farol_lente','farol_refletor','farol_lampada'],[380,20,0]],
  ['setas',['r_pisca_haste_f_d','r_pisca_fundo_f_d','r_pisca_lente_f_d','r_pisca_lampada_f_d','r_pisca_haste_f_e','r_pisca_fundo_f_e','r_pisca_lente_f_e','r_pisca_lampada_f_e'],[260,-60,0],{nome:'Setas dianteiras',texto:'Uma de cada lado, com lâmpada de 12 V e 10 W.'}],
  ['setas_tras',['r_pisca_haste_t1','r_pisca_fundo_t1','r_pisca_lente_t1','r_pisca_lampada_t1','r_pisca_haste_t-1','r_pisca_fundo_t-1','r_pisca_lente_t-1','r_pisca_lampada_t-1'],[-260,-60,0],{nome:'Setas traseiras',texto:'Uma de cada lado, com lâmpada de 12 V e 10 W.'}],
  ['rele_setas',['c_rele_setas*'],[-120,320,-200],{onde:'Perto da caixa de fusíveis. Este lugar não está confirmado.'}],
  ['lanterna',['lanterna_lente','lanterna_fundo'],[-300,40,0]],
  ['luz_placa',['luz_placa'],[-300,-120,0]],
  ['buzina',['c_buzina*'],[180,-80,-100]],
  ['interruptor_freio_diant',['c_interruptor_freio_diant'],[140,60,220]],
  ['interruptor_freio_tras',['r_interruptor_freio','r_mola_interruptor'],[40,-60,180]]]],
['Painel e comandos',[
  ['painel',['r_painel','r_painel_botoes','r_painel_selo','r_visor_painel','r_suporte_painel','r_abas_painel','r_tampas_painel','r_fundo_painel'],[160,230,0]],
  ['punho_direito',['r_interruptor_d','r_interruptor_botao1_d'],[-60,120,160],{nome:'Interruptor do motor',outros:'corta-corrente, punho direito',texto:'Na posição desligada, corta a energia do módulo, do bico e do botão de partida.',onde:'No punho direito'}],
  ['punho_esquerdo',['r_interruptor_e','r_interruptor_botao0_e','r_interruptor_botao1_e','r_interruptor_botao2_e'],[-60,120,-160],{nome:'Comandos do punho esquerdo',outros:'chave de luz',texto:'Farol alto e baixo, setas e buzina.',onde:'No guidão, no punho esquerdo'}],
  ['interruptor_embreagem',['c_interruptor_embreagem'],[140,60,-220]]]],
['Chicote',[
  ['chicote',['fios','x_con_*','c_buzina__terminais','c_bobina__terminais','c_terra_motor__terminais','c_terra_chassi__terminais','c_motor_partida__terminal','c_bateria__capa_mais'],[0,0,0],{nome:'Chicote',outros:'chicote principal, fiação',texto:'Leva a energia e os sinais para a moto inteira. Cada fio tem a cor do diagrama da Honda.'}],
  ['conectores',['x_con_*'],[0,0,0],{nome:'Conectores',outros:'plugues',texto:'Ligam o chicote a cada peça. Mau contato aqui parece defeito da peça.'}],
  ['terra_motor',['c_terra_motor*'],[-20,-60,-120],{nome:'Terra do motor',texto:'Ponto onde o negativo da bateria prende no motor.'}],
  ['terra_chassi',['c_terra_chassi*'],[100,200,-160]]]]],
codigoEletrica:{bateria:'bateria',rele_partida:'rele_partida',ecm:'modulo',bobina:'bobina',regulador_retificador:'regulador',rele_setas:'rele_pisca',sensor_inclinacao:'sensor_inclinacao',interruptor_ignicao:'chave_ignicao',vela:'cachimbo_vela'},
/* as placas e os parafusos que prendem o motor já saem no lugar certo das Carenagens (gerador/baixo160.mjs, ENCAIXE). Se um dia outra moto precisar, cada linha é {parafusos,placas,furos}: ver encaixa() em cena.js */
encaixe:[],
/* nomes que sozinhos, na busca, não diriam de onde é a peça */
nomes:{
"suspensao/d_mola":"Mola da bengala",
"suspensao/d_bujao":"Bujão da bengala",
"suspensao/d_tubo":"Tubo interno da bengala",
"suspensao/d_pistao":"Haste da bengala com pistão",
"suspensao/d_mola_retorno":"Mola de retorno da bengala",
"suspensao/d_trava":"Anel trava do retentor",
"suspensao/d_retentor":"Retentor de óleo da bengala",
"suspensao/d_arruela":"Arruela de apoio do retentor",
"suspensao/d_canela":"Canela da bengala",
"suspensao/d_paraf_fundo":"Parafuso do fundo da bengala",
"suspensao/t_paraf_cima":"Parafuso de cima do amortecedor",
"suspensao/t_paraf_baixo":"Parafuso de baixo do amortecedor",
"suspensao/t_tampa_balanca":"Tampas da ponta da balança",
"freios/d_trava_mestre":"Anel trava do cilindro mestre",
"freios/d_coifa_mestre":"Coifa do cilindro mestre",
"freios/d_mola_mestre":"Mola do cilindro mestre",
"freios/d_diafragma":"Diafragma e placa do reservatório",
"freios/d_arruela_oco":"Arruelas do parafuso de óleo",
"freios/d_anel_pino":"Anel do pino das pastilhas",
"freios/d_coifa_pinca":"Coifas dos pinos da pinça",
"freios/t_coifa_pinca":"Coifas dos pinos da pinça",
"freios/d_sangrador":"Sangrador da pinça",
"freios/t_sangrador":"Sangrador da pinça",
"freios/d_guarda_po":"Retentores de pó da pinça",
"freios/t_guarda_po":"Retentor de pó da pinça",
"freios/t_mola_mestre":"Mola e gaxeta do cilindro mestre",
"freios/t_haste":"Haste e anel trava do cilindro mestre",
"freios/t_fole":"Coifa do cilindro mestre",
"freios/t_reservatorio":"Reservatório do fluido",
"rodas/d_bucha":"Buchas laterais do eixo",
"rodas/t_bucha":"Espaçadores laterais do eixo",
"rodas/d_retentor":"Retentores do cubo",
"rodas/t_retentor":"Retentores do cubo",
"rodas/d_espacador":"Espaçador interno do cubo",
"rodas/t_espacador":"Espaçador interno do cubo",
"relacao/deslizador":"Deslizador da corrente",
"relacao/paraf_placa":"Parafusos da trava do pinhão",
"chassi/junta_escape":"Junta do escapamento",
"motor/guia":"Guia da corrente de comando"
},
/* rabicho: o pedaço de fio que vem preso na peça e termina no conector do chicote. [nome, ponta do fio, conector, peça da Elétrica que é dona, malha que o leva junto quando é tirada] */
rabichos:[
  ['lanterna',/^lanterna\./,'lanterna','lanterna','lanterna_lente'],['placa',/^luz_placa\./,'placa','luz_placa','luz_placa'],
  ['seta_td',/^seta_tras_dir/,'setas_tras','setas_tras','r_pisca_lente_t1'],['seta_te',/^seta_tras_esq/,'setas_tras','setas_tras','r_pisca_lente_t-1'],
  ['farol',/^farol\./,'farol','farol','farol_lente'],['seta_dd',/^seta_diant_dir/,'seta_diant_dir','setas','r_pisca_lente_f_d'],['seta_de',/^seta_diant_esq/,'seta_diant_esq','setas','r_pisca_lente_f_e'],
  ['bomba',/^(bomba_combustivel|sensor_nivel)/,'bomba','bomba_combustivel','tanque'],['ignicao',/^interruptor_ignicao/,'ignicao','interruptor_ignicao','r_chave_corpo'],
  ['punho_d',/^(interruptor_(partida|motor|freio_diant)|e_ptaz_p$)/,'guidao_dir','punho_direito','r_interruptor_d'],['punho_e',/^(comutador_farol|interruptor_(setas|buzina|embreagem))/,'guidao_esq','punho_esquerdo','r_interruptor_e'],
  ['alternador',/^alternador/,'alternador','alternador','MOTOR:estator'],['ckp',/^sensor_ckp/,'ckp','sensor_ckp','MOTOR:sensor_pulso'],['neutro',/^interruptor_neutro/,'neutro','interruptor_neutro','MOTOR:interruptor_marcha'],
  ['o2',/^sensor_oxigenio/,'o2','sensor_oxigenio','MOTOR:sensor_oxigenio'],['freio_tras',/^interruptor_freio_tras/,'freio_tras','interruptor_freio_tras','r_interruptor_freio']],
/* id: o que muda. null = não mostra */
textos:{
'motor/prisioneiro1':{texto:'Haste comprida presa na carcaça. As quatro atravessam o cilindro e o cabeçote. As duas da direita são mais longas.'},
'motor/sensor_temperatura':{onde:'No cabeçote, atrás, no lado esquerdo'},
'eletrica/sensor_eot':{onde:'No cabeçote, atrás, no lado esquerdo'},
'eletrica/vela':{codigos:[['30700-K13-901','cachimbo']]},
'chassi/porcas_escape':{texto:'Duas porcas de 8 mm que prendem o tubo no cabeçote.'},
'chassi/paraf_motor_cabecote':{texto:'Dois parafusos 8 x 80.'},
'chassi/paraf_motor_frente':{texto:'São três: dois de 8 x 73 e um de 8 x 88.'},
'chassi/paraf_motor_tras':{texto:'O parafuso maior é o 10 x 110.'},
/* o pedal do freio e o interruptor ficam em Freios; o pedal de câmbio, em Chassi e escape */
'chassi/pedal_freio':null,'chassi/vedador_pedal':null,'chassi/mola_freio':null,'chassi/interruptor_freio':null,'chassi/mola_interruptor':null,'motor/pedal':null,
'chassi/chassi':{texto:'É a peça que leva o número gravado, e a troca precisa ser regularizada no Detran. Nesta moto é cinza chumbo. Em batida de frente, confira o tubo da coluna de direção.'},
'motor/interruptor_marcha':{nome:'Interruptor de ponto morto',texto:'Avisa que a moto está em ponto morto: acende a luz do painel e libera a partida.'},
'motor/contato_marcha':{nome:'Contato do interruptor de ponto morto'},
'motor/tb_corpo':{texto:'Controla quanto ar entra no motor quando você gira o acelerador.'},
'motor/cachimbo':{texto:'Encaixa na vela e leva a faísca do cabo até ela. Rachado ou com água dentro, a faísca escapa e o motor falha.'},
'motor/cabo_vela':{texto:'Leva a alta tensão da bobina de ignição até o cachimbo.'},
'motor/sensor_velocidade':{texto:'Conta a velocidade para o painel.'}
}
};
