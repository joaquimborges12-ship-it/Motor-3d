/* Textos da tela Ver a injeção da Biz 125. Pode editar os nomes (n) e as explicações à vontade. Todo número com página foi tirado do manual de serviço desta moto.
   INJ_ITENS, as peças:
   ids     = peças que acendem no 3D (não mudar)          f = a frase da lista          t = o que é e para que serve, em até duas frases
   dados   = até 3 medidas: nome, valor e página          falha = o que acontece quando dá defeito          codigos = piscadas da luz da injeção
   teste   = como conferir a peça                         cuidado = aviso para quem mexe
   motor   = a peça fica longe do conjunto e aparece no motor inteiro, vista desta direção (não mudar)
   INJ_CAMINHO, os passos: sem ids, o passo não tem peça neste 3D. modo = como o conjunto aparece.
   INJ_NUMEROS e INJ_AVISOS: o que fica fechado no fim do caminho. */
window.INJ_ITENS=[
 {id:'corpo',n:'Corpo do acelerador',ids:'corpo_acelerador',f:'Controla o ar que entra no motor.',t:'Peça de alumínio por onde passa todo o ar do motor. Na Biz o bico injetor e os sensores ficam presos nela.',dados:[['Identificação','GQR6A','1-7'],['Abertura da braçadeira','7 ± 1 mm','6-39'],['Aperto do coletor','12 N.m','6-40']],falha:'Sujo, a marcha lenta oscila.',teste:'Não use limpador de carburador.',cuidado:'O manual pede para não desmontar o corpo do acelerador. Limpe só com o motor frio e sem forçar a borboleta.'},
 {id:'lenta',n:'Parafuso de ar da marcha lenta',ids:'parafuso_ar_lenta mola_ar_lenta oring_ar_lenta',f:'Acerta a marcha lenta, à mão. A Biz não tem IACV.',t:'Abre ou fecha uma passagem de ar ao lado da borboleta. O acerto é com o motor quente.',dados:[['Marcha lenta','1.400 ± 100 rpm','4-15']],falha:'Sujo, a marcha lenta cai.',teste:'Conte as voltas, tire, limpe com ar e monte igual.',cuidado:'Não limpe a passagem de ar com arame: danifica o corpo do acelerador. Use ar comprimido. Na montagem, anel de vedação novo.'},
 {id:'borboleta',n:'Borboleta e polia do cabo',ids:'borboleta mola_borboleta suporte_cabo_acel parafuso_sup_cabo',f:'Abre a passagem do ar.',t:'O cabo do acelerador gira a polia, e a polia abre o disco que deixa o ar passar. A mola fecha tudo quando você solta a manopla.',dados:[['Aperto do suporte do cabo','3,4 N.m','1-13']]},
 {id:'unidade',n:'Unidade de sensores: TP, MAP e IAT',ids:'unidade_sensores parafusos_unidade',f:'São três sensores em uma caixa só.',t:'Com os três, o módulo calcula a gasolina.',dados:[['Aperto dos parafusos','3,4 N.m','1-13']],cuidado:'Com um sensor ruim, troca a unidade inteira. Se ela for retirada, refaça o ajuste da borboleta fechada.'},
 {id:'map',n:'Sensor MAP, pressão do coletor',ids:'unidade_sensores',f:'Mede a pressão do ar que entra.',t:'Fica dentro da unidade de sensores.',dados:[['Sinal com a chave ligada','2,6 a 3,2 V','6-16']],falha:'Funciona com valor fixo de 1.013 hPa.',codigos:[1],teste:'Meça entre os pinos 27 e 4 do módulo.',parte:1},
 {id:'tp',n:'Sensor TP, posição do acelerador',ids:'unidade_sensores',f:'Diz o quanto o acelerador abriu.',t:'Fica dentro da unidade de sensores.',dados:[['Fechado','0,29 a 0,71 V','6-19'],['Aberto','4,13 a 4,76 V','6-19']],falha:'Aceleração fraca.',codigos:[8],teste:'Meça entre os pinos 5 e 4 do módulo.',parte:1},
 {id:'iat',n:'Sensor IAT, temperatura do ar',ids:'unidade_sensores',f:'Mede a temperatura do ar.',t:'Fica dentro da unidade de sensores.',dados:[['Resistência a 20 °C','1 a 4 kΩ','6-21'],['Sinal a 20 °C','2,7 a 3,1 V','6-20']],falha:'Funciona com valor fixo de 35 °C.',codigos:[9],teste:'Meça entre os pinos 14 e 4 do módulo.',parte:1},
 {id:'injetor',n:'Bico injetor',ids:'injetor anel_injetor anel_injetor2',f:'Solta a gasolina em jato fino.',t:'É uma torneira elétrica muito rápida: o módulo liga a bobina e a gasolina sai em jato fino. Quanto mais tempo aberto, mais gasolina.',dados:[['Resistência a 20 °C','9 a 12 Ω','6-22'],['Pressão da gasolina','294 kPa','1-7'],['Aperto da conexão','5,1 N.m','6-43']],falha:'O motor não pega.',codigos:[12],teste:'Meça a resistência. No fio preto/azul, tensão da bateria menos 1,1 V, no mínimo.',cuidado:'A linha de gasolina fica com pressão. Alivie antes de soltar e troque os anéis de vedação.'},
 {id:'conexao',n:'Conexão da gasolina',ids:'junta_injetor parafusos_injetor',f:'Entrega a gasolina para o bico.',t:'Recebe a mangueira que vem da bomba, dentro do tanque.',dados:[['Pressão em marcha lenta','294 kPa','1-7'],['Aperto','5,1 N.m','6-43']]},
 {id:'coletor',n:'Coletor de admissão',ids:'coletor oring_coletor parafusos_coletor abracadeira',f:'Liga o corpo do acelerador ao cabeçote.',t:'É um cano curto de borracha. Uma braçadeira aperta ele no corpo.',dados:[['Aperto dos parafusos','12 N.m','6-40'],['Abertura da braçadeira','7 ± 1 mm','6-39']]},
 {id:'eot',n:'Sensor EOT, temperatura do óleo',ids:'sensor_temperatura',f:'Diz se o motor está frio.',t:'Fica embaixo do cilindro, atrás de uma chapa de proteção. Com o motor frio, o módulo manda mais gasolina para ele pegar.',dados:[['Resistência a 20 °C','2,5 a 2,8 kΩ','1-7'],['Resistência a 100 °C','0,21 a 0,23 kΩ','1-7'],['Aperto','14 N.m','6-44']],falha:'Custa a pegar frio.',codigos:[7],teste:'Meça a resistência com o motor frio.',motor:[1,-.9,-.75]},
 {id:'o2',n:'Sensor de oxigênio',ids:'sensor_oxigenio',f:'Confere a queima no escape.',t:'Fica embaixo do cabeçote, junto da saída do escape. Mede o oxigênio que sobrou da queima, para o módulo corrigir a gasolina.',dados:[['Aperto','25 N.m','6-48']],falha:'O motor funciona normal.',codigos:[21],teste:'Aqueça a 80 °C, ande e releia o código.',motor:[-1,-.8,-.4]},
 {id:'ckp',n:'Sensor CKP, posição do virabrequim',ids:'gerador_pulsos',f:'Dá a rotação e a hora da faísca.',t:'Fica dentro da tampa esquerda e lê os ressaltos do rotor do alternador.',dados:[['Pico de voltagem','0,7 V no mínimo','1-11'],['Ponto de ignição, em marcha lenta','10° antes do ponto alto','1-11']],falha:'O motor não pega e a luz não pisca.',teste:'Meça o pico dando partida.',motor:[1,-.6,.3]}];
window.INJ_CAMINHO=[
 {n:'Bomba',f:'Empurra a gasolina com pressão. Ao ligar a chave ela trabalha uns 2 segundos.'},
 {n:'Mangueira e conexão',f:'Levam a gasolina até o bico, sempre com a mesma pressão.',ids:'junta_injetor parafusos_injetor',modo:'inteiro'},
 {n:'Sensores',f:'Dizem ao módulo a rotação, o acelerador, o ar e a temperatura.',ids:'unidade_sensores sensor_temperatura gerador_pulsos',motor:[1,-.65,-.1]},
 {n:'Módulo',f:'Calcula quanto tempo o bico fica aberto.'},
 {n:'Bico',f:'Solta o jato no caminho do ar, antes da válvula.',ids:'injetor',modo:'corte'},
 {n:'Sensor de oxigênio',f:'Confere a queima no escape, e o módulo corrige.',ids:'sensor_oxigenio',motor:[-1,-.8,-.4]}];
window.INJ_NUMEROS=[
 ['Identificação','GQR6A','1-7'],
 ['Marcha lenta','1.400 ± 100 rpm','1-7'],
 ['Pressão da gasolina, em marcha lenta','294 kPa','1-7 e 6-31'],
 ['Vazão mínima em 10 s, a 12 V','13,9 cm³','1-7 e 6-32'],
 ['Resistência do bico','9 a 12 Ω a 20 °C','1-7 e 6-22'],
 ['Folga da manopla','2 a 6 mm','1-7'],
 ['Fusível principal','15 A','6-33']];
window.INJ_AVISOS=[
 ['Sensores em peça única','MAP, TP e IAT são uma peça só: com um defeito, troca a unidade. Se ela for retirada, refaça o ajuste da borboleta fechada.','6-40'],
 ['Tirar a pressão','Antes de soltar a mangueira, solte o conector da bomba e deixe o motor funcionar até apagar.','6-27'],
 ['Bico novo','Ao trocar o bico, use anéis de vedação novos com óleo de motor.','6-42'],
 ['Sensor de oxigênio','Perto de 0,12 V é mistura pobre. Perto de 0,7 V é rica.','5-18 do manual básico da Honda'],
 ['Luz de falha','Cada piscada longa vale 10 e cada curta vale 1.']];
