/* Textos da tela Ver a injeção da Bros 160. Pode editar os nomes (n) e as explicações à vontade. Todo número com página foi tirado do manual de serviço desta moto.
   INJ_ITENS, as peças:
   ids     = peças que acendem no 3D (não mudar)          f = a frase da lista          t = o que é e para que serve, em até duas frases
   dados   = até 3 medidas: nome, valor e página          falha = o que acontece quando dá defeito          codigos = piscadas da luz da injeção
   teste   = como conferir a peça                         cuidado = aviso para quem mexe
   motor   = a peça fica longe do conjunto e aparece no motor inteiro, vista desta direção (não mudar)
   INJ_CAMINHO, os passos: sem ids, o passo não tem peça neste 3D. modo = como o conjunto aparece.
   INJ_NUMEROS e INJ_AVISOS: o que fica fechado no fim do caminho. */
window.INJ_ITENS=[
 {id:'corpo',n:'Corpo do acelerador',ids:'tb_corpo',f:'Controla o ar que entra no motor.',t:'Peça de alumínio por onde passa todo o ar do motor. Nela ficam a borboleta, o bico, a IACV e a unidade de sensores.',dados:[['Identificação','GQMSB','1-8'],['Aperto do suporte do cabo','3,4 N.m','2-11'],['Diâmetro interno','26 mm']],falha:'Sujo, a marcha lenta oscila.',teste:'Não mexa na porca pintada de branco.',cuidado:'Ele sai regulado da fábrica. Não desmonte além do que o manual mostra.'},
 {id:'injetor',n:'Bico injetor',ids:'bi_corpo bi_bobina bi_agulha bi_sede bi_mola bi_filtro bi_anel_cima bi_anel_baixo',f:'Solta o combustível em jato fino.',t:'É uma torneira elétrica muito rápida: a bobina levanta a agulha, e a mola fecha quando a corrente é cortada. Quanto mais tempo aberto, mais combustível.',dados:[['Resistência a 20 °C','11 a 13 Ω','1-11'],['Aperto da conexão','5,1 N.m','2-11']],falha:'O motor não pega.',codigos:[12],teste:'Meça a resistência.',cuidado:'Troque os dois anéis de vedação e passe óleo de motor novo neles ao montar.'},
 {id:'iacv',n:'IACV, válvula de ar da marcha lenta',ids:'tb_iacv tb_iacv_valvula tb_iacv_placa',f:'Segura a marcha lenta sozinha, sem regulagem.',t:'Com a borboleta fechada, o motor respira por um desvio. Um motor de passo abre mais ou menos esse desvio, mesmo com o motor frio.',dados:[['Resistência das bobinas a 25 °C','110 a 150 Ω','4-18'],['Aperto','2,1 N.m','2-11']],falha:'O motor morre ou custa a pegar.',codigos:[29],teste:'Ligue a chave com ela solta e conectada: a válvula tem que se mover.'},
 {id:'sensores',n:'Unidade de sensores',ids:'tb_sensores tb_iat tb_map tb_anel_sensores tb_paraf_sensores',f:'São três sensores em uma caixa só: MAP, TP e IAT.',t:'Fica presa ao lado do corpo do acelerador.',dados:[['Alimentação','4,75 a 5,25 V','4-5'],['Aperto dos parafusos','3,4 N.m']],cuidado:'Se ela for retirada, é preciso fazer de novo o ajuste do sensor TP, chamado de reinicialização no manual.'},
 {id:'map',n:'Sensor MAP, pressão do coletor',ids:'tb_map tb_sensores',f:'Mede a pressão do ar que entra.',t:'Borboleta fechada dá muito vácuo; aberta, a pressão chega perto da do ambiente. Diz ao módulo o quanto o motor está sendo exigido.',dados:[['Alimentação','4,75 a 5,25 V','4-5']],falha:'O motor funciona normal.',codigos:[1],teste:'Meça a alimentação entre os fios amarelo/vermelho e verde/branco.'},
 {id:'tp',n:'Sensor TP, posição do acelerador',ids:'tb_sensores tb_borboleta',f:'Diz o quanto o acelerador abriu.',t:'Encaixa na ponta do eixo da borboleta e mede o ângulo de abertura.',dados:[['Alimentação','4,75 a 5,25 V','4-9'],['Resistência a 20 °C','cerca de 5 kΩ']],falha:'Aceleração fraca.',codigos:[8],teste:'Abra devagar: o sinal sobe sem saltos.'},
 {id:'iat',n:'Sensor IAT, temperatura do ar',ids:'tb_iat tb_sensores',f:'Mede a temperatura do ar.',t:'A ponta entra na passagem do ar. Ar frio é mais denso e pede mais combustível.',falha:'O motor funciona normal.',codigos:[9],teste:'Compare a leitura do scanner com a temperatura do dia.'},
 {id:'eot',n:'Sensor EOT, temperatura do óleo',ids:'sensor_temperatura arruela_eot',f:'Diz se o motor está frio.',t:'Informa a temperatura do óleo para a injeção eletrônica.',dados:[['Aperto','14,5 N.m','1-16']],falha:'Custa a pegar frio.',codigos:[7],teste:'Compare a leitura do scanner com o motor frio.',motor:[1,-.7,.1]},
 {id:'o2',n:'Sensor de oxigênio',ids:'sensor_o2',f:'Confere a queima e descobre quanto etanol há.',t:'Mede o oxigênio que sobra no escape, para a injeção acertar a quantidade de combustível.',dados:[['Resistência do aquecedor a 20 °C','13 a 19 Ω','4-17'],['Aperto','22,5 N.m','1-16']],falha:'O motor funciona normal.',codigos:[21,23],teste:'Meça o aquecedor entre os dois fios brancos.',motor:[-1,-.8,-.1]},
 {id:'ckp',n:'Sensor CKP, posição do virabrequim',ids:'sensor_pulso',f:'Dá a rotação e a hora da faísca.',t:'Informa a posição do virabrequim, para a faísca sair na hora certa.',dados:[['Pico de voltagem','0,7 V no mínimo','1-11']],falha:'O motor para ou não pega.',codigos:[19],teste:'Meça o pico dando partida.',motor:[1,-.6,.3]}];
window.INJ_CAMINHO=[
 {n:'Bomba',f:'Empurra a gasolina com pressão. Ao ligar a chave ela trabalha uns 2 segundos.'},
 {n:'Mangueira e conexão',f:'Levam a gasolina até o bico, sempre com a mesma pressão.',ids:'tb_conexao tb_paraf_conexao',modo:'inteiro'},
 {n:'Sensores',f:'Dizem ao módulo a rotação, o acelerador, o ar e a temperatura.',ids:'tb_sensores tb_iat tb_map sensor_temperatura sensor_pulso',motor:[1,-.65,.2]},
 {n:'Módulo',f:'Calcula quanto tempo o bico fica aberto.'},
 {n:'Bico',f:'Solta o jato no caminho do ar, antes da válvula.',ids:'bi_corpo bi_bobina bi_agulha bi_sede bi_mola bi_filtro bi_anel_cima bi_anel_baixo',modo:'corte'},
 {n:'Sensor de oxigênio',f:'Confere a queima no escape, e o módulo corrige.',ids:'sensor_o2',motor:[-1,-.8,-.1]}];
window.INJ_NUMEROS=[
 ['Identificação','GQMSB','1-8'],
 ['Marcha lenta','1.400 ± 100 rpm','1-8'],
 ['Pressão da gasolina, em marcha lenta','288 a 300 kPa','1-8 e 2-3'],
 ['Vazão mínima em 10 s, a 12 V','86 cm³','1-8 e 2-3'],
 ['Resistência do bico','11 a 13 Ω a 20 °C','1-11'],
 ['Folga da manopla','2 a 6 mm','1-8'],
 ['Fusível principal','15 A','4-4'],
 ['Fusível da injeção','10 A','4-4']];
window.INJ_AVISOS=[
 ['É flex','Se a luz de etanol piscar ao ligar a chave, a partida será difícil: ar abaixo de 15 °C e 80% ou mais de etanol. O manual manda pôr 3 litros de gasolina se não pegar.','4-26'],
 ['Tirar a pressão','Antes de soltar a mangueira, solte o conector da bomba e deixe o motor funcionar até apagar.'],
 ['Bico novo','Ao trocar o bico, use anéis de vedação novos com óleo de motor.','2-11'],
 ['Sensor de oxigênio','Perto de 0,12 V é mistura pobre. Perto de 0,7 V é rica.'],
 ['Luz de falha','Cada piscada longa vale 10 e cada curta vale 1.']];

// Peças que aparecem no 3D, mas não entram na lista: só mostram o nome quando tocadas.
window.INJ_OUTRAS={tb_borboleta:'Borboleta e tambor do cabo',tb_mola:'Mola da borboleta',tb_batente:'Porca pintada de branco: não mexer',tb_conexao:'Conexão do injetor',tb_paraf_conexao:'Parafusos da conexão do injetor',tb_suporte_cabo:'Suporte do cabo do acelerador',tb_paraf_suporte:'Parafusos do suporte do cabo',tb_tampa:'Tampa do tambor do acelerador'};
