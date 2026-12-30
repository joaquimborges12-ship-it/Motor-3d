// O que é só da Moto completa da Pop 110i de 2024: sistemas, peças, textos e códigos. Dados do mecânico: dados-moto-completa-pop110-2024.md, na pasta do projeto.
// Códigos: só os que ele confirmou para 2024. As malhas vêm de carenagens/pop110-2016.js (finais _v16), freios/pop110-2016, pop110-2024/novas.js (feitas só para esta tela) e motor.js.
const G=[-200,330,0];
export default {
cor:'branca',
/* malhas das Carenagens que esta moto não tem, ou que novas.js refaz */
fora:/_v25$|^r_(cabos|cabos_freio|miolo|fiacao|fundo_frente|caixa_bateria|tanque|escape_v16|flange_escape|paraf_flange_escape|pedal_freio_v16|braco_freio|quadro|capa_corrente|corrente|mangueira_ar|bracadeira_ar|banco_apoio|sanfona_freio|paraf_sanfona|chapa_buzina_e|barra_pedaleira|pedaleira_[de]|braco_freio_diant|guia_cabo|protetor_escape_v16|fecha_vao|para_barro|pedal_marcha|pedal_partida_v16|paraf_paralama|paraf_protetor_v16|botoes_d|gancho_banco|motor_tampa_pinhao|banco|fundo_banco|motor_(tampa_cabecote|tampa_esq|abracadeira_eot|sensor_temperatura)(_v16)?(__.*)?)$/,
/* do 3D de Freios e rodas: o que novas.js refaz, porque desde 2019 o freio é combinado */
foraDosFreios:/^r_(cabo_diant|terminal_cabo_diant|ponta_cabo_diant|porca_regulagem_diant|pino_conexao_diant|mola_cabo_diant|braco_freio_diant|vareta|cupilha_vareta|pedal_freio|trava_pedal|eixo_pedal|mola_pedal|capa_corrente|corrente|emenda_corrente|para_barro)$/,
/* cor de peça que nas outras telas é diferente. Amortecedor: na foto só o tubo de baixo e o olhal são prateados */
/* sombra gravada na malha das Carenagens que nesta tela aparece como risco: [malhas, [x, y, |z|, raio], luz mínima] */
recolhe:Object.fromEntries(['r_motor_cabecote_v16','m_cabecote'].map(n=>[n,[[824.8,21,5,250],[824.8,-21,5,250]]])),
avessos:'^(r_capa_interna_d|paralama_dianteiro)$',
estreita:{r_mesa_baixo:97},clareia:[['^lateral_',[570,632,46,45],.94]],
pintar:[{malhas:['r_haste_amortecedor_d','r_haste_amortecedor_e','r_topo_amort_d','r_topo_amort_e','r_amortecedor_d','r_amortecedor_e','n_capa_amort_d','n_capa_amort_e'],cor:'#121314',aspero:.42,metal:.2}],
/* o que anda, em mm, para o motor ficar no lugar da foto: virabrequim de (614, 282,6) para (640, 276). A buzina desce para o suporte dela */
desloca:[['^r_motor_(?!(tampa_cabecote|tampa_esq|abracadeira_eot|sensor_temperatura)(__|$))',[26,-6.6,0]],['^e_x_con_eot',[-126,134,27]],['^e_x_con_farol',[-31.8,0,0]],['^r_terminal_cabo_manete$',[-2,8,11.5]],['^e_c_fusivel_(principal|secundario)__fusivel',[0,-2.1,0]],['^r_(pinhao|placa_pinhao|paraf_placa_pinhao)$',[16.8,-7,-5]],['^r_buzina_e$',[0,-20,0]],['^r_fenda_trava$',[0,0,-9.6]]],
/* malha dos freios que novas.js refez, com outro nome */
troca:{r_corrente:'n_corrente',r_emenda_corrente:'n_emenda',r_braco_freio_diant:'r_braco_freio_diant'},
sistemas:[
  {id:'carenagens',nome:'Carenagens',resumo:'Laterais, visor, para-lamas, banco e tanque',area:'Abrir a área Carenagens',url:'../carenagens/index.html?moto=pop110-2016',vista:[.72,.3,.8]},
  {id:'motor',nome:'Motor',resumo:'Do cabeçote ao câmbio, e o filtro de ar',vista:[.45,.28,1],precisa:['motor','extras'],area:'Abrir a área Motor',url:'../index.html?moto=110'},
  {id:'eletrica',nome:'Elétrica',resumo:'Bateria, injeção, luzes e chicote',area:'Abrir a área Elétrica',url:'../eletrica/index.html?moto=pop110',vista:[.35,.3,1],precisa:['extras'],nota:'Fios pelo manual da Honda de 2016. O chicote é o mesmo até 2024.'},
  {id:'freios',nome:'Freios',resumo:'Tambores, sapatas, cabos e freio combinado',area:'Abrir a área Freios e rodas',url:'../freios/index.html?moto=pop110-2016#freio-dianteiro',vista:[.35,.3,1],precisa:['freios'],nota:'O pedal freia a roda de trás e, com mais força, também a da frente. O manete freia só a da frente.'},
  {id:'relacao',nome:'Relação',resumo:'Corrente, coroa e pinhão',area:'Abrir a área Freios e rodas',url:'../freios/index.html?moto=pop110-2016#relacao',vista:[.1,.2,-1],precisa:['freios'],nota:'De 2016 a 2024 a corrente é 428. A de 2025 é 420: as peças não servem de uma na outra.'},
  {id:'rodas',nome:'Rodas',resumo:'Pneus, aros, raios, cubos e eixos',area:'Abrir a área Freios e rodas',url:'../freios/index.html?moto=pop110-2016#roda-dianteira',vista:[.75,.3,.9],precisa:['freios']},
  {id:'suspensao',nome:'Suspensão',resumo:'Bengalas, balança e dois amortecedores',area:'Abrir a área Freios e rodas',url:'../freios/index.html?moto=pop110-2016#suspensao-dianteira',vista:[.5,.25,1],precisa:['freios']},
  {id:'direcao',nome:'Direção',resumo:'Guidão, chave, painel, mesa e rolamentos',area:'Abrir a área Freios e rodas',url:'../freios/index.html?moto=pop110-2016#direcao',vista:[-.6,.6,.7],precisa:['freios']},
  {id:'chassi',nome:'Chassi e escape',resumo:'Quadro, pedaleiras, descanso e escapamento',vista:[.4,.3,1]}],
/* peças que não estão no 3D de Freios e rodas nem no motor: [sistema, grupo, id, nome, malhas, quanto sai, texto, mais]. lados:1 = vende por unidade: vira duas, direita e esquerda */
pecas:[
['carenagens','Laterais','lateral','Lateral',['lateral_d','lateral_e','n_tampo_d','n_tampo_e'],[0,0,360],'Peça pintada comprida, do farol até embaixo do banco. Cada lado e cada cor têm o seu código.',{lados:1,outros:'carenagem, tampa lateral',codigos:{d:[['61405-K62-B00','moto branca'],['61405-K62-BA0ZB','moto vermelha'],['61405-K62-BA0ZC','moto preta']],e:[['61406-K62-B00','moto branca'],['61406-K62-BA0ZB','moto vermelha'],['61406-K62-BA0ZC','moto preta']]}}],
['carenagens','Laterais','capa_interna','Capa interna',['r_capa_interna_d','r_borracha_capa'],[60,-120,0],'Peça da cor da moto, atrás da roda da frente. Fecha o vão entre as duas laterais.'],
['carenagens','Laterais','cobertura','Cobertura do corpo central',['n_cobertura_d','n_cobertura_e'],[0,-60,240],'Plástico preto que aparece embaixo da lateral. Esconde o quadro, a mangueira de ar e os fios.',{lados:1,outros:'tampa interna'}],
['carenagens','Traseira','para_barro','Para-barro',['n_para_barro','n_aba_para_barro'],[40,60,0],'Plástico preto na frente da roda de trás. Não deixa a lama subir para o motor e para a caixa do filtro.',{outros:'guarda-lama interno'}],
['carenagens','Frente','visor','Visor do farol',['visor','r_tira_visor'],[220,200,0],'Peça preta brilhante, em cima do farol.',{outros:'carcaça do farol, para-brisa',codigos:[['61300-K62-BA0']]}],
['carenagens','Frente','farol','Farol',['farol_*'],[320,20,0],'Lente, refletor e lâmpada. A lâmpada é de 12 V, 35/35 W, e acende com o motor ligado.'],
['carenagens','Frente','queixo','Moldura de baixo do farol',['queixo'],[260,-120,0],'Plástico preto que fecha a frente embaixo do farol.'],
['carenagens','Frente','paralama_dianteiro','Para-lama dianteiro',['paralama_dianteiro'],[300,-140,0],'Peça pintada única: a ponta comprida, as duas abas por fora das bengalas e a saia que desce atrás da roda.',{outros:'bico de pato',codigos:[['61100-GFP-C30','só a moto branca']]}],
['carenagens','Frente','paraf_paralama','Parafusos do para-lama dianteiro',['n_paraf_paralama'],[300,-60,0],'Prendem o para-lama na mesa da direção.'],
['carenagens','Frente','pisca_dianteiro','Pisca dianteiro',['r_pisca_f','r_pisca_f_lente','r_pisca_f_frisos'],[60,-20,460],'Encaixa na lateral. Lâmpada de 12 V e 10 W.',{lados:1,parte:1,outros:'seta, dianteira'}],
['carenagens','Traseira','rabeta','Rabeta',['rabeta_d','rabeta_e'],[-140,-20,260],'Plástico preto sem pintura, embaixo do banco e em volta da lanterna. A seta de trás encaixa nele.',{lados:1,outros:'tampa lateral traseira',codigos:{d:[['80110-K62-B00']],e:[['80120-K62-B00']]}}],
['carenagens','Traseira','rabeta_central','Tampa central da rabeta',['rabeta_central'],[-260,140,0],'Tampa preta pequena, entre os dois lados da rabeta, em cima da lanterna.',{outros:'tampa traseira central',codigos:[['80115-K62-B00']]}],
['carenagens','Traseira','lanterna','Lanterna traseira',['r_lanterna_*'],[-360,20,0],'Luz de posição, luz de freio e luz da placa, tudo na mesma peça. Lâmpada de 12 V, 21/5 W.'],
['carenagens','Traseira','pisca_traseiro','Pisca traseiro',['r_pisca_t','r_pisca_t_lente','r_pisca_t_frisos'],[-240,-20,360],'Encaixa na rabeta. Lâmpada de 12 V e 10 W.',{lados:1,parte:1,outros:'seta, traseira'}],
['carenagens','Traseira','paralama_traseiro','Para-lama traseiro',['paralama_traseiro'],[-300,-100,0],'Plástico preto que desce atrás da roda. Segura a placa e o refletor.',{outros:'suporte da placa'}],
['carenagens','Traseira','placa','Placa',['r_placa','r_placa_faixa','r_placa_parafusos','n_apoio_placa'],[-420,-100,0],'Presa no para-lama traseiro com dois parafusos.'],
['carenagens','Traseira','refletor','Refletor traseiro',['r_refletor_base','r_refletor'],[-430,-160,0],'Devolve a luz do farol de quem vem atrás.',{outros:'olho de gato'}],
['carenagens','Tanque e banco','banco','Banco completo',['r_banco','n_base_banco','n_batente_banco','n_dobradica_banco','n_trava_gancho'],[-40,330,0],'Vem inteiro, com a base, a espuma e a capa. A frente é presa numa dobradiça e a traseira trava com chave. Embaixo dele ficam o tanque, a bateria e as ferramentas. A forma da base e dos batentes de borracha é aproximada.',{outros:'assento, selim',codigos:[['77200-K62-BA0ZB','banco preto, motos vermelha e preta']]}],
['carenagens','Tanque e banco','capa_banco','Capa do banco',['r_banco'],[-40,460,0],'Só o revestimento, sem espuma e sem base. É esticada por cima da espuma e grampeada por baixo.',{outros:'forro, revestimento'}],
['carenagens','Tanque e banco','tanque','Tanque de combustível',['n_tanque'],[-40,170,0],'Fica embaixo do banco. Leva 4,2 litros. Para abastecer, levanta o banco.'],
['carenagens','Tanque e banco','tampa_tanque','Tampa do tanque',['n_tampa_tanque'],[-40,270,0],'Fecha a boca do tanque, embaixo do banco. É de girar e não tem chave.',{outros:'tampa de combustível, bocal'}],
['carenagens','Tanque e banco','paraf_dobradica','Parafuso da dobradiça do banco',['n_paraf_dobradica'],[0,60,240],'Comprido, atravessa a dobradiça na frente do banco e a prende no quadro. O banco gira nele quando levanta.'],
['carenagens','Tanque e banco','trava_banco','Trava do banco',['n_trava_miolo','n_trava_cabo','n_trava_corpo'],[-60,60,-160],'O miolo fica do lado esquerdo, embaixo do banco. A chave gira e puxa o cabo, que solta a trava. O lugar da trava é aproximado.',{outros:'fechadura do banco, miolo do banco'}],
['carenagens','Tanque e banco','cobertura_tanque','Cobertura do tanque',['n_cobertura_tanque'],[0,240,0],'Capa de plástico preto, embaixo do banco. Protege a bomba e a mangueira de combustível. A tampa do tanque fica de fora.',{outros:'capa da bomba'}],
['carenagens','Tanque e banco','paraf_cobertura_tanque','Parafusos da cobertura do tanque',['n_paraf_cobertura_tanque'],[0,300,0],'Prendem a cobertura, com arruela.'],
['carenagens','Tanque e banco','ferramentas','Compartimento de ferramentas',['n_ferramentas','n_tampa_ferramentas'],[-40,210,0],'Caixinha com tampa, embaixo do banco, atrás do tanque.',{outros:'porta-ferramentas'}],
['carenagens','Tanque e banco','paraf_ferramentas','Parafusos do compartimento de ferramentas',['n_paraf_ferramentas'],[-40,280,0],'São dois.'],
['carenagens','Tanque e banco','mangueira_comb','Mangueira de combustível',['n_mangueira_comb'],[0,60,-200],'Leva a gasolina com pressão da bomba até o bico injetor. Só se solta com a pressão aliviada.',{outros:'mangueira da injeção'}],
['carenagens','Tanque e banco','alca','Alça do garupa',['r_alca'],[-120,120,120],'Ferro preto ao lado do banco. São duas, uma de cada lado, e cada uma vai presa com dois parafusos. O de baixo é o mesmo do amortecedor.',{lados:1,parte:1,outros:'alça traseira, apoio do garupa'}],
['carenagens','Tanque e banco','paraf_alca','Parafuso de cima da alça',['n_paraf_alca_d','n_paraf_alca_e'],[-60,60,260],'Prende a ponta de cima da alça no quadro, por baixo do banco.',{lados:1}],
['motor','Filtro de ar','condutor_ar','Condutor de ar',['n_condutor_ar'],[-40,300,0],'Bocal de borracha sanfonado, em cima da tampa. É por ele que o ar entra.',{fora:1,outros:'entrada de ar, snorkel',codigos:[['17240-K62-B00']]}],
['motor','Filtro de ar','tampa_filtro_ar','Tampa da caixa do filtro de ar',['n_tampa_filtro'],[-40,230,0],'Fecha a caixa por cima, com seis parafusos Phillips. Tirando ela, sai o elemento.',{fora:1,codigos:[['17230-K62-B00']]}],
['motor','Filtro de ar','paraf_tampa_filtro','Parafusos da tampa do filtro',['n_paraf_tampa_filtro'],[-40,340,0],'São seis, de fenda em cruz. Prendem a tampa na caixa do filtro.',{fora:1}],
['motor','Filtro de ar','elemento_ar','Elemento do filtro de ar',['n_elemento_ar','n_elemento_quadro'],[-40,160,0],'É de papel com óleo: não se limpa nem se sopra, só se troca. A troca é a cada 18.000 km, ou antes em estrada de terra.',{fora:1,outros:'filtro de ar',codigos:[['17211-KWG-B00']]}],
['motor','Filtro de ar','chapa_filtro','Chapa furada do filtro',['n_chapa_filtro'],[-40,95,0],'Fica embaixo do elemento e não deixa ele afundar.',{fora:1}],
['motor','Filtro de ar','caixa_filtro','Caixa do filtro de ar',['n_caixa_filtro'],[-40,20,0],'Fica no meio do quadro, embaixo do banco. O bico de baixo é o dreno: esvazie quando juntar água ou óleo. Forma conforme o manual de 2016.',{fora:1,outros:'caixa de ar, airbox'}],
['motor','Filtro de ar','mangueira_ar','Mangueira do filtro até o corpo do acelerador',['n_mangueira_ar'],[60,90,0],'Borracha que leva o ar limpo para o motor. Rachada, o motor puxa poeira.',{fora:1,outros:'duto de ar, mangote'}],
['motor','Filtro de ar','bracadeira_ar','Braçadeiras da mangueira de ar',['n_bracadeira_ar'],[60,150,0],'Apertam a mangueira nas duas pontas.',{fora:1}],
['motor','Filtro de ar','ressonador','Câmara de ressonância',['n_ressonador','n_bracadeira_ressonador'],[60,150,-120],'Caixinha oca ligada na mangueira de ar. Diminui o barulho da entrada de ar.',{fora:1,outros:'ressonador'}],
['direcao','Guidão e comandos','guidao','Guidão',['r_guidao'],G,'Tubo de aço preto. Torto depois de um tombo, se troca: não se desentorta.',{codigos:[['53100-K62-B00']]}],
['direcao','Guidão e comandos','fixador_guidao','Suporte do guidão',['r_suporte_guidao','r_paraf_guidao'],[-160,180,0],'Prende o guidão na coluna da direção, com parafusos.'],
['direcao','Guidão e comandos','manopla','Manopla',['r_manopla_d','r_manopla_e'],[-200,330,160],'Borracha da mão. A do lado direito gira junto com o acelerador.',{lados:1,outros:'punho'}],
['direcao','Guidão e comandos','comando','Comandos do punho',['r_comando_d','r_comando_e','r_botoes_e'],[-200,430,0],'',{lados:1,textos:{d:'Caixa do acelerador. Não tem botão de partida: esta moto pega no pedal.',e:'Farol alto e baixo, setas e buzina.'},outros:'chave de luz, interruptores'}],
['direcao','Guidão e comandos','retrovisor','Retrovisor',['r_espelho_d_corpo','r_vidro_d','r_espelho_e_corpo','r_vidro_e','n_base_espelho_d','n_base_espelho_e'],[-200,480,40],'Rosqueia no suporte do guidão. Vende por lado.',{lados:1,outros:'espelho'}],
['direcao','Guidão e comandos','manete_embreagem','Manete da embreagem',['r_manete_e'],[-200,380,-160],'Fica do lado esquerdo. Apertado, solta a embreagem para trocar de marcha. A folga na ponta se acerta no cabo.',{outros:'manicoto, alavanca da embreagem'}],
['direcao','Guidão e comandos','suporte_manete_e','Suporte do manete da embreagem',['r_suporte_manete_e','n_garfo_manete_e'],[-160,330,-120],'Abraça o guidão. Segura o manete da embreagem e o retrovisor esquerdo.'],
['direcao','Guidão e comandos','cabo_embreagem','Cabo da embreagem',['n_cabo_embreagem','n_ponta_embreagem','n_sanfona_embreagem'],[0,0,0],'Vai do manete até o braço em cima do motor. A regulagem fica no suporte, perto do motor. Desfiado, troque antes que parta.',{codigos:[['22870-GFP-C31']]}],
['direcao','Guidão e comandos','cabo_acelerador_a','Cabo do acelerador A',['n_cabo_acel_a'],[0,0,0],'Puxa a borboleta para abrir quando você gira a manopla.',{codigos:[['17910-K62-B01']]}],
['direcao','Guidão e comandos','cabo_acelerador_b','Cabo do acelerador B',['n_cabo_acel_b'],[0,0,0],'Puxa a borboleta de volta para fechar.',{codigos:[['17920-K62-B01']]}],
['direcao','Painel e chave','painel_instrumentos','Painel de instrumentos',['r_mostrador*','r_ponteiro*'],[-160,220,0],'Velocímetro de ponteiro, marcador de quilômetros e luzes: ponto morto, setas, farol alto, reserva e injeção.',{outros:'velocímetro'}],
['direcao','Painel e chave','capa_painel','Capa do painel',['r_painel_*'],[-60,130,0],'Plástico preto em volta do painel e da chave.',{outros:'moldura do painel'}],
['direcao','Painel e chave','chave_ignicao','Chave de ignição',['r_chave_*','n_chave','n_chave_lamina'],[-240,220,60],'Fica no painel, do lado direito. Liga a moto. Miolo com folga ou travando: troque o conjunto.',{outros:'miolo, contato, cilindro da chave'}],
['direcao','Painel e chave','trava_direcao','Trava da direção',['r_trava','r_miolo_trava','r_fenda_trava'],[60,-40,200],'Trava o guidão virado. Fica no tubo da direção, separada da chave de ignição.',{outros:'trava do guidão, antifurto'}],
['direcao','Painel e chave','cabo_velocimetro','Cabo do velocímetro',['n_cabo_velocimetro'],[0,0,0],'Vai do espelho do freio da frente até o painel. Partido ou solto, o ponteiro não mexe.',{codigos:[['44830-GFP-C30']]}],
['chassi','Chassi','quadro','Quadro',['n_quadro'],[0,0,0],'É a peça que leva o número gravado, e a troca precisa ser regularizada no Detran. Em batida de frente, confira o tubo da direção.',{outros:'chassi'}],
['chassi','Chassi','paraf_motor','Parafusos do motor',['n_paraf_motor*'],[0,0,200],'Prendem o motor no quadro.'],
['chassi','Pedaleiras, pedais e descanso','barra_pedaleira','Suporte das pedaleiras',['r_barra_pedaleira'],[0,-140,0],'Barra presa embaixo do motor. Segura as duas pedaleiras e o descanso lateral. Torta, a moto deita e ela bate no motor.',{outros:'barra do estribo',codigos:[['50610-K62-B00']]}],
['chassi','Pedaleiras, pedais e descanso','paraf_barra','Parafusos do suporte das pedaleiras',['n_paraf_barra'],[0,-230,0],'São quatro, por baixo. Prendem a barra na carcaça do motor.'],
['chassi','Pedaleiras, pedais e descanso','pedaleira','Borracha da pedaleira',['r_pedaleira_d','r_pedaleira_e'],[0,-140,140],'Encaixa na ponta da barra.',{lados:1,outros:'estribo'}],
['chassi','Pedaleiras, pedais e descanso','pedaleira_garupa','Pedaleira do garupa',['n_garupa_d','n_garupa_e','n_garupa_ferro_d','n_garupa_ferro_e'],[-40,-60,220],'Dobra para trás quando não tem garupa. É vendida por unidade.',{lados:1,outros:'estribo traseiro'}],
['chassi','Pedaleiras, pedais e descanso','suporte_garupa','Suporte da pedaleira do garupa',['n_suporte_garupa_d','n_suporte_garupa_e'],[-40,-60,130],'Ferro preso na balança. É vendido por unidade.',{lados:1}],
['chassi','Pedaleiras, pedais e descanso','descanso','Descanso lateral',['r_descanso','r_paraf_descanso'],[0,-160,-120],'Pezinho do lado esquerdo.',{outros:'pezinho, cavalete lateral'}],
['chassi','Pedaleiras, pedais e descanso','mola_descanso','Mola do descanso',['r_mola_descanso','r_pino_mola'],[0,-160,-220],'Segura o descanso aberto ou fechado. Mola fraca deixa ele cair andando.'],
['chassi','Escapamento','escape','Escapamento',['n_escape'],[-60,-60,320],'Tubo e silencioso são uma peça só. O sensor de oxigênio fica no cabeçote, não no escape.',{outros:'descarga, silencioso'}],
['chassi','Escapamento','protetor_escape','Protetor do escapamento',['n_protetor_escape'],[-60,-20,460],'Chapa prateada que não deixa encostar a perna no silencioso quente.',{outros:'defletor de calor'}],
['chassi','Escapamento','paraf_protetor','Parafusos do protetor',['n_paraf_protetor'],[-60,-20,540],'Prendem o protetor no silencioso.'],
['chassi','Escapamento','flange_escape','Flange do escapamento',['n_flange_escape'],[60,-150,40],'Chapa que aperta o tubo contra o cabeçote.'],
['chassi','Escapamento','porcas_escape','Porcas do escapamento',['n_porcas_escape'],[60,-190,40],'São duas. Aperte um pouco cada uma, para a flange entrar reta.'],
['chassi','Escapamento','junta_escape','Junta do escapamento',['r_motor_junta_escape'],[60,-110,40],'Anel de vedação entre o tubo e o cabeçote. Toda vez que tirar o escape, ponha uma nova.'],
['chassi','Escapamento','paraf_escape','Parafuso do suporte do escapamento',['n_paraf_escape'],[0,0,380],'Prende o silencioso no suporte, atrás.'],
['freios','Freio combinado','pedal','Pedal do freio',['n_pedal_freio'],[0,-60,330],'De leve, freia só a roda de trás. Com mais força, freia as duas.',{codigos:[['46500-K62-BA0']]}],
['freios','Freio combinado','eixo_pedal','Eixo do pedal',['n_eixo_pedal'],[0,-60,420],'O pedal gira nele. Leva graxa antes de montar.'],
['freios','Freio combinado','mola_pedal','Mola do pedal',['n_mola_pedal'],[-20,-110,260],'Puxa o pedal de volta para cima.',{codigos:[['46513-K62-BA0']]}],
['freios','Freio combinado','suporte_cbs','Suporte do freio combinado',['n_suporte_cbs','n_paraf_suporte_cbs'],[-20,-40,140],'Chapa em C, presa por parafuso. Segura a ligação dos dois freios.'],
['freios','Freio combinado','ligacao_cbs','Ligação do freio combinado',['n_ligacao_cbs'],[-20,30,200],'Chapinhas, bielas e pinos que dividem a força do pedal entre a vareta de trás e o cabo da frente. Forma aproximada.',{outros:'equalizador, CBS'}],
['freios','Freio combinado','mola_cbs','Mola do freio combinado',['n_mola_cbs'],[-20,60,260],'Segura a parte da frente até o pedal ser apertado com mais força.'],
['freios','Freio combinado','cabo_cbs','Cabo do freio combinado',['n_cabo_cbs','n_ponta_cabo_cbs'],[0,0,0],'Leva a força do pedal até o freio da frente. Na roda chegam dois cabos de freio, este e o do manete. Siga o cabo com a mão para saber qual é qual.',{outros:'cabo do CBS'}],
['freios','Freio dianteiro','d_cabo','Cabo do freio dianteiro',['n_cabo_manete','r_terminal_cabo_manete','n_ponta_cabo_manete'],[0,0,0],'Vai do manete até o braço do freio da frente, com a porca de regulagem na ponta de baixo. Desfiado, dobrado ou duro para correr, tem de ser trocado.'],
['freios','Freio traseiro','t_vareta','Vareta do freio',['n_vareta'],[0,-30,300],'Liga o pedal ao braço do freio de trás. Uma ponta tem rosca, para regular.',{outros:'tirante do freio'}],
['freios','Freio dianteiro','d_guia_cabos','Guia dos cabos',['n_guia_cabos'],[0,0,-330],'Presa no espelho. Segura a capa dos dois cabos do freio.'],
['eletrica','Bateria e fusíveis','caixa_bateria','Suporte da bateria',['n_caixa_bateria','n_cinta_bateria'],[-40,120,0],'Caixa de plástico embaixo do banco, na frente da caixa do filtro de ar. A cinta de borracha segura a bateria.',{outros:'caixa da bateria'}],
['eletrica','Luzes e sinais','buzina','Buzina',['r_buzina_e'],[140,-60,0],'Fica na frente do motor, presa embaixo do quadro. Toca quando recebe 12 V.'],
['relacao','Relação','capa','Capa da corrente',['n_capa_corrente','n_paraf_capa'],[0,40,-260],'Plástico preto grande, do lado esquerdo. Cobre a corrente por cima e por fora, e termina em ponta atrás da coroa.'],
],
/* ---------- A elétrica é a de eletrica/pop110. Destas peças fica a malha das Carenagens, que é a mesma e mais detalhada ---------- */
foraDaEletrica:/^c_(painel|luz_|interruptor_ignicao|interruptor_setas|comutador_farol|interruptor_buzina|farol|lanterna|seta_|buzina($|__suporte))/,
/* o cachimbo e o cabo da vela da casca do motor saem quando chega a elétrica: o cabo tem de chegar na bobina */
saem:/^r_motor_(cachimbo|cabo_vela)_v16$|^e_c_fusivel_secundario__suporte$/,
/* dentro do motor ou do manete: na moto inteira quem aparece é a casca do motor */
soEletrica:/^c_(alternador|sensor_(ckp|tp|eot|oxigenio)|vela$|interruptor_neutro|interruptor_freio_diant|injetor)/,
/* [grupo, [[componente da Elétrica, malhas, para onde sai em mm, trocas]]] */
eletrica:[
['Bateria e fusíveis',[
  ['bateria',['c_bateria*'],[-20,260,0]],
  ['fusivel_principal',['c_fusivel_principal*'],[-60,240,140]],
  ['fusivel_secundario',['c_fusivel_secundario*','n_suporte_fusivel'],[60,200,140]]]],
['Carga e ignição',[
  ['alternador',['c_alternador'],[20,-60,-300]],
  ['regulador_retificador',['c_regulador_retificador*'],[60,220,160]],
  ['interruptor_ignicao',['r_chave_*','n_chave','n_chave_lamina'],[-240,220,60],{nome:'Chave de ignição',outros:'contato, miolo'}],
  ['bobina',['c_bobina*'],[80,-60,220]],
  ['vela',['c_vela*','cabo_vela'],[180,-60,200],{nome:'Vela, cachimbo e cabo'}]]],
['Injeção e sensores',[
  ['ecm',['c_ecm*'],[60,60,260],{outros:'módulo de injeção, central'}],
  ['injetor',['c_injetor'],[60,140,120]],
  ['bomba_combustivel',['c_bomba_combustivel*','c_sensor_nivel'],[0,300,0],{nome:'Bomba de combustível e boia',texto:'A bomba manda a gasolina com pressão para o bico. A boia presa nela mostra quando está na reserva.'}],
  ['sensor_ckp',['c_sensor_ckp'],[-100,40,-280]],
  ['sensor_tp',['c_sensor_tp'],[60,80,-200]],
  ['sensor_eot',['c_sensor_eot'],[60,-60,-240]],
  ['sensor_oxigenio',['c_sensor_oxigenio'],[80,-100,200]],
  ['interruptor_neutro',['c_interruptor_neutro'],[-80,-60,-240]],
  ['sensor_inclinacao',['c_sensor_inclinacao*'],[100,160,120]],
  ['dlc',['c_dlc'],[-100,240,140]]]],
['Luzes e sinais',[
  ['farol',['farol_*'],[320,20,0]],
  ['setas',['r_pisca_f_d','r_pisca_f_lente_d','r_pisca_f_frisos_d','r_pisca_f_e','r_pisca_f_lente_e','r_pisca_f_frisos_e'],[200,-40,0],{nome:'Setas dianteiras',outros:'piscas',texto:'Uma de cada lado, com lâmpada de 12 V e 10 W.',onde:'Na frente, uma de cada lado'}],
  ['setas_tras',['r_pisca_t_d','r_pisca_t_lente_d','r_pisca_t_frisos_d','r_pisca_t_e','r_pisca_t_lente_e','r_pisca_t_frisos_e'],[-240,-20,0],{nome:'Setas traseiras',outros:'piscas',texto:'Uma de cada lado, com lâmpada de 12 V e 10 W.',onde:'Na traseira, uma de cada lado'}],
  ['rele_setas',['c_rele_setas*'],[-60,160,200]],
  ['lanterna',['r_lanterna_*'],[-360,20,0]],
  ['interruptor_freio_diant',['c_interruptor_freio_diant'],[60,60,220]],
  ['interruptor_freio_tras',['c_interruptor_freio_tras*'],[-20,60,260]]]],
['Painel e comandos',[
  ['painel',['r_mostrador*','r_ponteiro*'],[-160,220,0],{texto:'O velocímetro é por cabo, sem fio. As luzes são lâmpadas pequenas: ponto morto, setas, farol alto, reserva e injeção.'}],
  ['punho_esquerdo',['r_comando_e','r_botoes_e'],[-200,430,-160],{nome:'Comandos do punho esquerdo',outros:'chave de luz',texto:'Farol alto e baixo, setas e buzina.',onde:'No guidão, no punho esquerdo'}]]],
['Chicote',[
  ['chicote',['fios','x_con_*','c_buzina__terminais','c_bobina__terminais','c_terra_chassi__terminais','c_bateria__capa_mais'],[0,0,0],{nome:'Chicote',outros:'chicote principal, fiação',texto:'Leva a energia e os sinais para a moto inteira. Quase todo ele corre escondido dentro de capas pretas.'}],
  ['conectores',['x_con_*'],[0,0,0],{nome:'Conectores',outros:'plugues',texto:'Ligam o chicote a cada peça. Mau contato aqui parece defeito da peça.'}],
  ['terra_chassi',['c_terra_chassi*'],[60,120,200]]]]],
/* o terra da lanterna não passa pelo conector de trás */longe:['f_lanterna_terra'],
/* rabicho: o pedaço de fio que vem preso na peça e termina no conector do chicote. [nome, ponta do fio, conector, peça da Elétrica que é dona, malha que o leva junto quando é tirada] */
rabichos:[
  ['seta_dd',/^seta_diant_dir/,'seta_diant_dir','setas','r_pisca_f_d'],['seta_de',/^seta_diant_esq/,'seta_diant_esq','setas','r_pisca_f_e'],
  ['seta_td',/^seta_tras_dir/,'seta_tras_dir','setas_tras','r_pisca_t_d'],['seta_te',/^seta_tras_esq/,'seta_tras_esq','setas_tras','r_pisca_t_e'],
  ['lanterna',/^lanterna\./,'traseiro','lanterna','r_lanterna_lente'],['ignicao',/^interruptor_ignicao/,'ignicao','interruptor_ignicao','r_chave_miolo'],
  ['punho_e',/^(comutador_farol|interruptor_(setas|buzina))/,'guidao','punho_esquerdo','r_comando_e'],['painel',/^luz_|^e_painel_|^e_az_1$/,'painel','painel','r_mostrador'],
  ['alternador',/^alternador/,'alternador','alternador','MOTOR:estator'],['ckp',/^sensor_ckp/,'ckp','sensor_ckp','MOTOR:sensor_pulso'],['neutro',/^interruptor_neutro/,'neutro','interruptor_neutro','MOTOR:interruptor_marcha'],
  ['o2',/^sensor_oxigenio/,'o2','sensor_oxigenio','MOTOR:sensor_oxigenio'],['freio_diant',/^interruptor_freio_diant/,'freio_diant','interruptor_freio_diant','r_manete_d'],['freio_tras',/^interruptor_freio_tras/,'freio_tras','interruptor_freio_tras','e_c_interruptor_freio_tras']],
/* fios desta tela: os caminhos da foto de 2016. O do sensor de temperatura já vem do motor pela borda da tampa e emenda em cima da carcaça; o do alternador sai em cima da carcaça, atrás dela */
/* a beira de baixo das laterais e o tampo delas, na frente do banco */
folga([x,y,z],r){const s=Math.sign(z),fora=(a,b,v)=>Math.max(0,a-v,v-b);
  if(x>535&&x<610&&y>400&&y<480&&z<0)z=s*Math.min(-z,(x<560?82:x>572?78:82-(x-560)/3)-1.6-r+fora(440,458,y));
  if(x>480&&x<520&&y>415&&y<480&&z>0)z=Math.min(z,89-r+fora(440,456,y));
  if(x>598&&x<656&&y>505&&y<552&&z>0)z=Math.min(z,86.5-r+.6*fora(516,540,y)+.6*fora(612,642,x));
  if(x>638&&x<692&&Math.abs(z)<52&&y>600){const T=[[638,617],[650,620.5],[660,627],[668,632],[675,638],[692,652]];let i=0;while(i<T.length-2&&x>T[i+1][0])i++;const [a,b]=[T[i],T[i+1]];y=Math.min(y,a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])-3.4-r)}
  return [x,y,z]},
rotas:{capas:[[44,[634,523,-74],6.6,[[634,523,-74],[600,512,-85],[570,500,-88],[562,484,-87],[565,458,-85],[571,430,-80],[577,405,-69],[580,388,-61],[581,374,-57]]],[45,[525,451,-83],8.8,[[580.4,386,-60.5],[581,378,-58],[581,371,-56]]]],
  luvas:[[11,[720,307,-89],3.5,[[594,425,-64],[597,436,-79],[602,455,-86],[618,482,-87],[645,508,-82],[668,522,-72],[684,533,-62]]],[157,[720,290,-87]],[164,[720,286,-90]],[54,[633,321,-111]],[62,[639,322,-113]],[121,[559,384,-83]],[127,[556,384,-85]],
    [250,[527,417,-85],2.6,[[563,470,-87],[553,440,-87],[548,412,-85],[546,388,-78],[545,366,-70],[544,345,-69],[544,330,-69]]]]},
/* o que muda no texto das peças de Freios e rodas. null = não entra (outra no lugar) */
textos:{
'freios/d_cabo':null,'freios/d_porca_regulagem':null,'freios/d_pino_conexao':null,'freios/d_mola_cabo':null,'freios/d_braco':{texto:'São duas chapas compridas, para baixo. Nele prendem os dois cabos: o do manete e o do pedal.'},'freios/t_pedal':null,'freios/t_trava_pedal':null,'freios/t_mola_pedal':null,'freios/t_eixo_pedal':null,'freios/t_vareta':null,'freios/t_cupilha_vareta':null,'relacao/capa':null,
'freios/d_manete':{codigos:[['53175-K62-BA0']],texto:'Puxa o cabo do freio da frente. Não freia a roda de trás.'},
'freios/d_tambor':{texto:'O anel de ferro onde a lona encosta. Faz parte do cubo e não sai dele: aqui aparece separado só para você ver. No manual de 2016 o limite é 111 mm.'},
'freios/t_tambor':{texto:'O anel de ferro onde a lona encosta. Faz parte do cubo e não sai dele: aqui aparece separado só para você ver. No manual de 2016 o limite é 111 mm.'},
'freios/d_espelho':{codigos:[['45010-K62-BA0']]},'freios/t_espelho':{codigos:[['43100-KSS-J30']]},
'suspensao/t_esticador':{texto:'Puxa o eixo para trás e regula a folga da corrente. Deixe os dois lados na mesma marca.'},'rodas/t_bucha':{texto:'Fica no eixo, deste lado, e mantém a roda no meio.'},
'direcao/porca':{texto:'Prende a coluna, com uma arruela embaixo.'},
'suspensao/d_mola':{nome:'Mola da bengala',dado:null},'suspensao/d_canela':{dado:null,texto:'A parte de baixo, onde vai o eixo da roda. A da esquerda é diferente: tem o encaixe do espelho do freio.'},
'suspensao/t_amortecedor':{texto:'São dois, vendidos montados, com a mola. Têm regulagem de pré-carga. Se vazar óleo ou a traseira ficar balançando, troque os dois.'},
'rodas/d_porca':{dado:null},'rodas/t_porca':{dado:null},
'rodas/d_pneu':{dado:'60/100-17, 25 psi'},'rodas/t_pneu':{dado:'80/100-14, 29 psi (36 com garupa)'}},
/* códigos de Freios e rodas que o mecânico confirmou para 2024 */
valem:['H4470-GCE-900','H4270-GCE-900','42301-GFP-900','91251-KPH-901','H5321-GFP-900','45010-K62-BA0','43100-KSS-J30','H0643-GCE-900','51490-GCE-901','H0640-K62-B00','53219-K62-BA0','53216-GFP-900'],
/* vendidas por unidade: [ids com malha _d e _e] */
porLado:{'suspensao/t_esticador':'Esticador da corrente','suspensao/t_bucha_balanca':'Bucha da balança','suspensao/d_bujao':'Bujão da bengala','suspensao/d_mola':'Mola da bengala','suspensao/d_tubo':'Tubo interno da bengala','suspensao/d_pistao':'Haste da bengala com pistão','suspensao/d_canela':'Canela da bengala','suspensao/d_mola_retorno':'Mola de retorno da bengala','suspensao/d_paraf_fundo':'Parafuso do fundo da bengala',
  'suspensao/t_amortecedor':'Amortecedor','suspensao/t_mola':'Mola do amortecedor','suspensao/t_haste':'Haste e batente do amortecedor','suspensao/t_bucha_amortecedor':'Buchas do amortecedor','suspensao/t_paraf_cima':'Parafuso de cima do amortecedor','suspensao/t_paraf_baixo':'Porca de baixo do amortecedor','rodas/t_bucha':'Espaçador lateral da roda'},
/* o que cada parafuso segura, para o Desmontar: { sistema: { parafuso: 'peças presas' } } */
prende:{
  motor:{paraf_tampa_filtro:'tampa_filtro_ar',condutor_ar:'tampa_filtro_ar',bracadeira_ar:'mangueira_ar',parafuso_tampa1:'tampa_cabecote',borracha_tampa1:'tampa_cabecote',trava_eixo_adm:'eixo_bal_adm',porca_reg_adm:'regulagem_adm',parafuso_coroa:'coroa',porca_cab1:'cabecote',arruela_cab1:'cabecote',parafuso_lat1:'cabecote cilindro',trava_pino1:'pino',paraf_protetor_eot:'protetor_eot',paraf_protetor_o2:'protetor_o2',parafusos_carcaca:'carcaca_dir carcaca_esq',parafusos_tampa_dir:'tampa_dir',parafusos_tampa_esq:'tampa_esq',parafusos_pinhao:'tampa_pinhao',paraf_batente:'batente_oleo',parafuso_tensor:'braco_tensor',parafuso_haste:'arruela_haste',parafusos_tampa_bomba:'tampa_bomba',parafusos_bomba:'bomba_oleo',porca_filtro:'rotor_filtro',tampa_filtro:'rotor_filtro',porca_embreagem:'cubo_embreagem',arruela_embreagem:'cubo_embreagem',porca_rotor:'rotor',arruela_rotor:'rotor',paraf_estator:'estator',parafuso_estrela:'estrela',paraf_neutro:'interruptor_neutro',parafusos_suporte_cabo:'suporte_cabo',parafuso_sup_cabo:'suporte_cabo_acel',parafusos_corpo:'corpo_acelerador',parafusos_coletor:'coletor',parafusos_injetor:'injetor',paraf_separador:'separador_oleo',bujao_dreno:'arruela_dreno'},
  carenagens:{paraf_paralama:'paralama_dianteiro',paraf_dobradica:'banco',paraf_cobertura_tanque:'cobertura_tanque',paraf_ferramentas:'ferramentas',paraf_alca_d:'alca_d',paraf_alca_e:'alca_e',banco:'tanque tampa_tanque',tampa_tanque:'tanque'},
  chassi:{paraf_barra:'barra_pedaleira',porcas_escape:'flange_escape escape',flange_escape:'escape',paraf_escape:'escape',paraf_protetor:'protetor_escape',mola_descanso:'descanso',paraf_motor:'motor/carcaca_dir motor/carcaca_esq'},
  freios:{d_paraf_braco:'d_braco',t_paraf_braco:'t_braco',t_porca_regulagem:'t_vareta',t_paraf_limitador:'t_braco_limitador',mola_pedal:'pedal',eixo_pedal:'pedal'},
  relacao:{paraf_placa:'placa_pinhao',placa_pinhao:'pinhao',porca_coroa:'coroa',coroa:'rodas/t_cubo',emenda:'corrente'},
  direcao:{porca:'mesa_baixo',porca_ajuste:'mesa_baixo'},
  suspensao:{t_paraf_cima_d:'t_amortecedor_d',t_paraf_cima_e:'t_amortecedor_e',t_paraf_baixo_d:'t_amortecedor_d',t_paraf_baixo_e:'t_amortecedor_e',t_porca_balanca:'t_eixo_balanca',t_eixo_balanca:'t_balanca',d_paraf_fundo_d:'d_tubo_d',d_paraf_fundo_e:'d_tubo_e'},
  rodas:{d_porca:'d_eixo',t_porca:'t_eixo'}},
/* como se diz o grupo depois de "Tirar", quando o nome dele não serve (completa.js) */
diz:{Chassi:'o quadro e os parafusos do motor'},
partes:{freio_dianteiro:['freios','Freio dianteiro','d_'],freio_traseiro:['freios','Freio traseiro','t_'],relacao:['relacao','Relação'],direcao:['direcao','Mesa e rolamentos'],suspensao_dianteira:['suspensao','Bengalas','d_'],suspensao_traseira:['suspensao','Balança e amortecedores','t_'],roda_dianteira:['rodas','Roda dianteira','d_'],roda_traseira:['rodas','Roda traseira','t_']},
/* malhas simples das Carenagens que somem quando chega o 3D detalhado, e a peça a que correspondem */
casca:{r_furos_cubo_diant:'rodas/d_cubo',r_espelho_diant:'freios/d_espelho',r_furos_cubo_tras:'rodas/t_cubo',r_espelho_freio:'freios/t_espelho',r_trava_canela:'suspensao/d_canela_e',r_mesa:'direcao/mesa_baixo',r_coluna:'direcao/mesa_baixo',r_paraf_eixo_d:'rodas/d_porca',r_paraf_eixo_e:'rodas/d_eixo',r_mola_d:'suspensao/t_mola_d',r_mola_e:'suspensao/t_mola_e',r_corpo_amort_d:'suspensao/t_amortecedor_d',r_corpo_amort_e:'suspensao/t_amortecedor_e',r_topo_amort_d:'suspensao/t_amortecedor_d',r_topo_amort_e:'suspensao/t_amortecedor_e',r_paraf_amort_d:'suspensao/t_paraf_cima_d',r_paraf_amort_e:'suspensao/t_paraf_cima_e',r_bengala_d:'suspensao/d_tubo_d',r_bengala_e:'suspensao/d_tubo_e',n_pedal_partida:'motor/pedal_partida',r_motor_pinhao_saida:'relacao/pinhao',r_motor_placa_pinhao:'relacao/placa_pinhao'},
nomes:{'suspensao/d_trava':'Anel trava do retentor','suspensao/d_retentor':'Retentor de óleo da bengala','suspensao/d_arruela':'Anel de apoio do retentor','rodas/d_bucha':'Espaçador lateral da roda dianteira','rodas/d_retentor':'Retentor do cubo','rodas/t_retentor':'Retentor do cubo','rodas/d_espacador':'Espaçador interno do cubo','rodas/t_espacador':'Espaçador interno do cubo','relacao/paraf_placa':'Parafusos da trava do pinhão','suspensao/t_paraf_limitador':'Parafuso da frente do braço limitador','motor/tampa_filtro':'Tampa do filtro de óleo'},
repetidas:['m_pinhao_saida','m_placa_pinhao','m_placa_pinhao#0','m_placa_pinhao#1'],
/* malhas desta tela que vão junto com uma peça de Freios e rodas */
mais:{'freios/d_suporte_manete':['n_garfo_manete_d'],'rodas/t_pneu':['n_talao_tras'],'suspensao/t_eixo_balanca':['n_arruela_balanca'],'suspensao/t_amortecedor':['n_capa_amort_d','n_capa_amort_e']},
/* malhas que esta tela refez, no lugar das do motor */
motorTroca:{tampa_pinhao:['n_tampa_pinhao'],parafusos_pinhao:['n_paraf_tampa_pinhao'],pedal:['n_pedal_marcha','n_paraf_pedal']},
/* o que esta tela diz diferente da área Motor. O resto vem de textos-pecas-110.js, sem os apertos */
motor:{
pinhao_saida:['Pinhão da corrente de transmissão'],
rolete_adm:[,'Rola sobre o ressalto do comando e diminui o atrito.'],
pedal:[,'O pé esquerdo move o pedal para trocar de marcha. A ordem é N, 1, 2, 3 e 4, sempre para o mesmo lado.']},
codigosMotor:{mola_kick:'28281-KWB-600'}};
