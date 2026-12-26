/* Textos da tela Ver a injeção da Bros 150. Pode editar os nomes (n) e as explicações à vontade. Todo número com página foi tirado do manual de serviço desta moto.
   INJ_ITENS, as peças:
   ids     = peças que acendem no 3D (não mudar)          f = a frase da lista          t = o que é e para que serve, em até duas frases
   dados   = até 3 medidas: nome, valor e página          falha = o que acontece quando dá defeito          codigos = piscadas da luz da injeção
   teste   = como conferir a peça                         cuidado = aviso para quem mexe
   motor   = a peça fica longe do conjunto e aparece no motor inteiro, vista desta direção (não mudar)
   INJ_CAMINHO, os passos: sem ids, o passo não tem peça neste 3D. modo = como o conjunto aparece.
   INJ_NUMEROS e INJ_AVISOS: o que fica fechado no fim do caminho. */
window.INJ_ITENS=[
 {id:'corpo',n:'Corpo do acelerador',ids:'tb_corpo',f:'Controla o ar que entra no motor.',t:'Peça de alumínio por onde passa todo o ar do motor. Nela ficam a borboleta, o bico, a IACV e a unidade de sensores.',dados:[['Identificação','GQM3A','1-7'],['Folga da manopla','2 a 6 mm','1-7'],['Abertura da braçadeira do isolador','9 ± 1 mm','6-44']],falha:'Sujo, a marcha lenta oscila.',teste:'Não solte o que está pintado de branco.',cuidado:'Não use limpador de carburador nem arame nas passagens. Com o cabo solto, não deixe a borboleta bater fechada. Houve recall em 2010 para trocar o corpo do acelerador de Bros a gasolina 2009 e 2010, por retorno lento do acelerador: consulte o chassi em uma concessionária Honda.'},
 {id:'injetor',n:'Bico injetor',ids:'bi_corpo bi_bobina bi_agulha bi_sede bi_mola bi_filtro bi_anel_cima bi_anel_baixo',f:'Solta a gasolina em jato fino.',t:'É uma torneira elétrica muito rápida: a bobina levanta a agulha, e a mola fecha quando a corrente é cortada. Quanto mais tempo aberto, mais combustível.',dados:[['Resistência a 20 °C','9 a 12 Ω','6-21'],['Aperto da conexão','5,1 N.m','6-49']],falha:'O motor não pega.',codigos:[12],teste:'Meça a resistência. No fio preto/azul, tensão da bateria menos 1,1 V.',cuidado:'Troque os dois anéis de vedação e passe óleo de motor novo neles ao montar.'},
 {id:'iacv',n:'IACV, válvula de ar da marcha lenta',ids:'tb_iacv tb_iacv_valvula tb_iacv_placa',f:'Segura a marcha lenta sozinha, sem regulagem.',t:'Com a borboleta fechada, o motor respira por um desvio. Um motor de passo abre mais ou menos esse desvio, mesmo com o motor frio.',dados:[['Resistência das bobinas a 25 °C','110 a 150 Ω','6-24'],['Aperto','2,1 N.m','6-52']],falha:'O motor morre ou custa a pegar.',codigos:[29],teste:'Meça a resistência das duas bobinas.',cuidado:'Não use água, querosene, sabão nem ar comprimido direto nela. Só pano limpo e seco.'},
 {id:'sensores',n:'Unidade de sensores',ids:'tb_sensores tb_iat tb_map tb_anel_sensores tb_paraf_sensores',f:'São três sensores em uma caixa só: MAP, TP e IAT.',t:'Fica presa ao lado do corpo do acelerador.',dados:[['Alimentação','4,75 a 5,25 V','6-14'],['Aperto dos parafusos','3,4 N.m','1-12']],cuidado:'Se ela for retirada, é preciso refazer o ajuste da borboleta fechada pelo conector de serviço. Não use água, querosene nem ar comprimido nela.'},
 {id:'map',n:'Sensor MAP, pressão do coletor',ids:'tb_map tb_sensores',f:'Mede a pressão do ar que entra.',t:'Borboleta fechada dá muito vácuo; aberta, a pressão chega perto da do ambiente. Diz ao módulo o quanto o motor está sendo exigido.',dados:[['Sinal com a chave ligada','2,6 a 3,2 V','6-15']],falha:'Funciona com valor fixo de 1.013 hPa.',codigos:[1],teste:'Meça entre os pinos 27 e 4 do módulo.'},
 {id:'tp',n:'Sensor TP, posição do acelerador',ids:'tb_sensores tb_borboleta',f:'Diz o quanto o acelerador abriu.',t:'Encaixa na ponta do eixo da borboleta e mede o ângulo de abertura.',dados:[['Fechado','0,29 a 0,71 V','6-18'],['Aberto','4,13 a 4,76 V','6-18']],falha:'Aceleração fraca.',codigos:[8],teste:'Meça entre os pinos 5 e 4 do módulo.'},
 {id:'iat',n:'Sensor IAT, temperatura do ar',ids:'tb_iat tb_sensores',f:'Mede a temperatura do ar.',t:'A ponta entra na passagem do ar. Ar frio é mais denso e pede mais combustível.',dados:[['Resistência a 20 °C','1 a 4 kΩ','6-20'],['Sinal','2,7 a 3,1 V','6-19']],falha:'Funciona com valor fixo de 35 °C.',codigos:[9],teste:'Meça entre os pinos 14 e 4 do módulo.'},
 {id:'eot',n:'Sensor EOT, temperatura do óleo',ids:'sensor_temperatura arruela_eot',f:'Diz se o motor está frio.',t:'Informa a temperatura do óleo para a injeção eletrônica.',dados:[['Resistência a 20 °C','2,5 a 2,8 kΩ','1-7'],['Resistência a 100 °C','0,21 a 0,23 kΩ','1-7'],['Aperto','14 N.m','6-53']],falha:'Custa a pegar frio.',codigos:[7],teste:'Meça a resistência com o motor frio.',motor:[1,-.7,.1]},
 {id:'o2',n:'Sensor de oxigênio',ids:'sensor_o2',f:'Confere a queima no escape.',t:'Mede o oxigênio que sobra no escape, para a injeção acertar a quantidade de combustível.',dados:[['Aperto','25 N.m','6-57']],falha:'O motor funciona normal.',codigos:[21],teste:'Teste com outro sensor e ande com a moto.',motor:[-1,-.8,-.1]},
 {id:'ckp',n:'Sensor CKP, posição do virabrequim',ids:'sensor_pulso',f:'Dá a rotação e a hora da faísca.',t:'Informa a posição do virabrequim, para a faísca sair na hora certa.',dados:[['Pico de voltagem','0,7 V no mínimo','1-11']],falha:'O motor para.',teste:'Meça o pico dando partida.',motor:[1,-.6,.3]}];
window.INJ_CAMINHO=[
 {n:'Bomba',f:'Empurra a gasolina com pressão. Ao ligar a chave ela trabalha uns 2 segundos.'},
 {n:'Mangueira e conexão',f:'Levam a gasolina até o bico, sempre com a mesma pressão.',ids:'tb_conexao tb_paraf_conexao',modo:'inteiro'},
 {n:'Sensores',f:'Dizem ao módulo a rotação, o acelerador, o ar e a temperatura.',ids:'tb_sensores tb_iat tb_map sensor_temperatura sensor_pulso',motor:[1,-.65,.2]},
 {n:'Módulo',f:'Calcula quanto tempo o bico fica aberto.'},
 {n:'Bico',f:'Solta o jato no caminho do ar, antes da válvula.',ids:'bi_corpo bi_bobina bi_agulha bi_sede bi_mola bi_filtro bi_anel_cima bi_anel_baixo',modo:'corte'},
 {n:'Sensor de oxigênio',f:'Confere a queima no escape, e o módulo corrige.',ids:'sensor_o2',motor:[-1,-.8,-.1]}];
window.INJ_NUMEROS=[
 ['Identificação','GQM3A','1-7'],
 ['Marcha lenta','1.400 ± 100 rpm','1-7'],
 ['Pressão da gasolina, em marcha lenta','294 kPa','1-7 e 6-33'],
 ['Vazão mínima em 10 s, a 12 V','100 cm³','1-7 e 6-34'],
 ['Resistência do bico','9 a 12 Ω a 20 °C','1-7 e 6-21'],
 ['Folga da manopla','2 a 6 mm','1-7'],
 ['Fusível principal','15 A','2-5']];
window.INJ_AVISOS=[
  ['Ano da moto','Vale para a Bros 150 de 2009 em diante. Até 2008 ela usa carburador.'],
 ['Tirar a pressão','Antes de soltar a mangueira, solte o conector da bomba e deixe o motor funcionar até apagar.','6-30'],
 ['Bico novo','Ao trocar o bico, use anéis de vedação novos com óleo de motor.'],
 ['Sensor de oxigênio','Perto de 0,12 V é mistura pobre. Perto de 0,7 V é rica.','5-18 do manual básico da Honda'],
 ['Luz de falha','Cada piscada longa vale 10 e cada curta vale 1.']];

// Peças que aparecem no 3D, mas não entram na lista: só mostram o nome quando tocadas.
window.INJ_OUTRAS={tb_borboleta:'Borboleta e tambor do cabo',tb_mola:'Mola da borboleta',tb_batente:'Parafuso pintado de branco: não mexer',tb_conexao:'Conexão do injetor',tb_paraf_conexao:'Parafusos da conexão do injetor',tb_suporte_cabo:'Suporte do cabo do acelerador',tb_paraf_suporte:'Parafusos do suporte do cabo',tb_tampa:'Tampa do tambor do acelerador'};
