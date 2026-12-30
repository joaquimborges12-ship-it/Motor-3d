/* Textos da tela Ver a injeção da Africa Twin CRF1000L. Pode editar os nomes (n) e as explicações à vontade. Todo número com página foi tirado do manual de serviço desta moto.
   O formato está explicado em textos-injecao-110.js. O desenho é o do corpo do acelerador eletrônico, dos modelos depois de 2018 no Brasil. */
window.INJ_ITENS=[
 {id:'corpo',n:'Corpo do acelerador',ids:'corpo_acelerador placa_corpo vedacao_corpo parafusos_corpo',f:'Controla o ar dos dois cilindros.',t:'Peça de alumínio com duas passagens de ar, uma para cada cilindro.',dados:[['Diâmetro de cada passagem','44 mm','1-9'],['Marcha lenta, até 2018 no Brasil','1.200 ± 100 rpm','1-10'],['Marcha lenta, depois','1.250 ± 100 rpm','1-10']],falha:'Sujo, a marcha lenta oscila.',cuidado:'Não solte os parafusos pintados de branco.'},
 {id:'borboleta',n:'Borboletas',ids:'borboleta',f:'Abrem a passagem do ar.',t:'São duas, no mesmo eixo: abrem juntas, na mesma medida.'},
 {id:'tbw',n:'Unidade do acelerador eletrônico',ids:'unidade_tbw',f:'Um motor elétrico abre as borboletas.',t:'Nos modelos depois de 2018 no Brasil, o cabo do acelerador não chega aqui: um sensor na manopla manda o pedido, e este motor abre as borboletas. Até 2018 no Brasil a moto usa cabo.',dados:[['Sinal da manopla, fechada','0,433 a 0,567 V','4-123'],['Sinal da manopla, toda aberta','4,433 a 4,567 V','4-123']],falha:'O motor perde força ou não acelera.'},
 {id:'injetor',n:'Bicos injetores',ids:'injetor injetor_2',f:'Soltam a gasolina em jato fino.',t:'Um para cada cilindro. O módulo liga cada bico na hora da admissão do cilindro dele. Quanto mais tempo aberto, mais gasolina.',dados:[['Resistência a 20 °C','11 a 13 Ω','1-10'],['Pressão da gasolina','324 a 367 kPa','1-10']],falha:'O motor não pega: o módulo desliga os bicos, a bomba e as bobinas.',codigos:[12,13],teste:'Meça a resistência de cada bico. O código 12 é o da esquerda e o 13 é o da direita.',cuidado:'A linha de gasolina fica com pressão. Alivie antes de soltar e troque os anéis de vedação.'},
 {id:'linha',n:'Linha da gasolina',ids:'linha_combustivel parafusos_injetor oring_injetor',f:'Entrega a gasolina para os dois bicos.',t:'Um tubo curto liga dois cotovelos, um para cada bico. Cada cotovelo é preso com 2 parafusos.',dados:[['Aperto dos parafusos','5,1 N.m','1-19']]},
 {id:'map',n:'Sensor MAP, pressão do ar',ids:'sensor_map',f:'Diz quanto ar entra.',t:'Mede a pressão do ar depois das borboletas. Com ela, o módulo sabe a força que o motor está fazendo.',falha:'O motor funciona, mas pode falhar.',codigos:[1,2],teste:'Confira a mangueira e o conector antes de trocar o sensor.'},
 {id:'coletor',n:'Isolantes da admissão',ids:'coletor coletor_2 abracadeiras',f:'Ligam o corpo do acelerador ao motor.',t:'São de borracha. Seguram o calor e a vibração.',dados:[['Braçadeira do lado do motor, entre as pontas','12 ± 1 mm','10-19'],['Braçadeira do lado do acelerador','14 ± 1 mm','10-19']],falha:'Trincado ou frouxo, entra ar falso e a marcha lenta oscila.'},
 {id:'ect',n:'Sensor ECT, temperatura do líquido',ids:'sensor_temperatura',f:'Diz se o motor está frio.',t:'Fica no motor e mede a água do arrefecimento. Com o motor frio, o módulo manda mais gasolina.',dados:[['Resistência a 40 °C','1,0 a 1,3 kΩ','21-23'],['Resistência a 100 °C','0,14 a 0,18 kΩ','21-23'],['Aperto','12 N.m','4-121']],falha:'Custa a pegar frio.',codigos:[7],teste:'Meça a resistência com o motor frio.',motor:[1,.5,.5]},
 {id:'ckp',n:'Sensor CKP, posição do virabrequim',ids:'sensor_pulso',f:'Dá a rotação e a hora da faísca.',t:'Fica dentro da tampa do alternador e lê os ressaltos do rotor.',dados:[['Pico de tensão','0,7 V no mínimo','1-10']],falha:'O motor não funciona.',teste:'Meça o pico dando partida.',motor:[1,-.6,.3]},
 {id:'vs',n:'Sensor de velocidade',ids:'sensor_velocidade',f:'Conta o giro do câmbio.',t:'Fica em cima da carcaça, atrás dos cilindros.',falha:'O motor funciona normal.',codigos:[11],motor:[.6,1,.7]}];
window.INJ_CAMINHO=[
 {n:'Bomba',f:'Fica no tanque e empurra a gasolina com pressão.'},
 {n:'Linha da gasolina',f:'Leva a gasolina até os dois bicos, sempre com a mesma pressão.',ids:'linha_combustivel parafusos_injetor',modo:'inteiro'},
 {n:'Sensores',f:'Dizem ao módulo a rotação, a pressão do ar, a temperatura e a velocidade.',ids:'sensor_map sensor_temperatura sensor_pulso sensor_velocidade',motor:[1,.7,.5]},
 {n:'Módulo',f:'Calcula quanto tempo cada bico fica aberto.'},
 {n:'Bicos',f:'Cada um solta o jato no caminho do ar do cilindro dele, antes das válvulas.',ids:'injetor injetor_2',modo:'corte'},
 {n:'Sensor de oxigênio',f:'Fica no escapamento. Confere a queima, e o módulo corrige.'}];
window.INJ_NUMEROS=[
 ['Identificação, até 2018 no Brasil','GQA5A ou GQA5B','1-10'],
 ['Identificação, depois','GNH3A ou GNH3B','1-10'],
 ['Pressão da gasolina, em marcha lenta','324 a 367 kPa','1-10'],
 ['Vazão mínima em 10 s, a 12 V','319 cm³','1-10'],
 ['Resistência dos bicos','11 a 13 Ω','1-10'],
 ['Resistência do sensor de oxigênio','6,7 a 10,5 Ω','1-10'],
 ['Resistência do sensor da temperatura do ar, a 40 °C','1,0 a 1,3 kΩ','1-10'],
 ['Resistência da IACV, só até 2018 no Brasil','99 a 121 Ω','1-10'],
 ['Folga da manopla, só com cabo','2 a 6 mm','1-10']];
window.INJ_AVISOS=[
 ['Tirar a pressão','Antes de soltar a mangueira, solte o conector da bomba e deixe o motor funcionar até apagar.'],
 ['Bico novo','Ao trocar o bico, use anéis de vedação novos com óleo de motor.'],
 ['Luz de falha','Cada piscada longa vale 10 e cada curta vale 1.','4-7']];
