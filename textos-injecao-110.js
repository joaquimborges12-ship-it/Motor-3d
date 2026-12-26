/* Textos da tela Ver a injeção da Pop 110i. Pode editar os nomes (n) e as explicações à vontade. Todo número com página foi tirado do manual de serviço desta moto.
   INJ_ITENS, as peças:
   ids     = peças que acendem no 3D (não mudar)          f = a frase da lista          t = o que é e para que serve, em até duas frases
   dados   = até 3 medidas: nome, valor e página          falha = o que acontece quando dá defeito          codigos = piscadas da luz da injeção
   teste   = como conferir a peça                         cuidado = aviso para quem mexe
   motor   = a peça fica longe do conjunto e aparece no motor inteiro, vista desta direção (não mudar)
   INJ_CAMINHO, os passos: sem ids, o passo não tem peça neste 3D. modo = como o conjunto aparece.
   INJ_NUMEROS e INJ_AVISOS: o que fica fechado no fim do caminho. */
window.INJ_ITENS=[
 {id:'corpo',n:'Corpo do acelerador',ids:'corpo_acelerador',f:'Controla o ar que entra no motor.',t:'Peça de alumínio por onde passa todo o ar do motor. Na Pop 110i ela é bem simples: tem a borboleta, um sensor de posição e um parafuso de mistura.',dados:[['Diâmetro interno','22 mm','1-6'],['Folga da manopla','2 a 6 mm','1-7'],['Marcha lenta','1.400 ± 100 rpm','1-7']],falha:'Sujo, a marcha lenta oscila.',teste:'Não solte o que está pintado de branco.'},
 {id:'borboleta',n:'Borboleta e polia do cabo',ids:'borboleta tampa_acelerador suporte_cabo_acel parafuso_sup_cabo',f:'Abre a passagem do ar.',t:'O cabo do acelerador gira a polia, e a polia abre o disco que deixa o ar passar.',dados:[['Aperto do suporte do cabo','3,4 N.m','1-11']]},
 {id:'injetor',n:'Bico injetor',ids:'injetor anel_injetor anel_injetor2',f:'Solta a gasolina em jato fino.',t:'É uma torneira elétrica muito rápida: o módulo liga a bobina e a gasolina sai em jato fino. Quanto mais tempo aberto, mais gasolina.',dados:[['Resistência a 24 °C','11 a 13 Ω','4-9'],['Pressão da gasolina','294 kPa','1-7']],falha:'O motor não pega.',codigos:[12],teste:'Meça a resistência. No fio preto/laranja tem que haver tensão de bateria.',cuidado:'A linha de gasolina fica com pressão. Alivie antes de soltar e troque os anéis de vedação.'},
 {id:'conexao',n:'Conexão da gasolina',ids:'junta_injetor parafusos_injetor',f:'Entrega a gasolina para o bico.',t:'Recebe a mangueira que vem da bomba, dentro do tanque.',dados:[['Pressão em marcha lenta','294 kPa','1-7']]},
 {id:'tp',n:'Sensor TP, posição do acelerador',ids:'sensor_tp',f:'Diz o quanto o acelerador abriu.',t:'Fica na ponta do eixo da borboleta. A Pop 110i não tem sensor de pressão nem de temperatura do ar no corpo do acelerador.',dados:[['Alimentação','4,75 a 5,25 V','4-7']],falha:'Aceleração fraca.',codigos:[8],teste:'Abra devagar: o sinal sobe sem saltos. Com defeito, troca o corpo inteiro.'},
 {id:'mistura',n:'Parafuso de mistura',ids:'parafuso_mistura mola_mistura oring_mistura',f:'Acerta a marcha lenta, à mão.',t:'Acerta a mistura com o acelerador fechado, como em um carburador.',dados:[['Abertura inicial','2 voltas para fora','2-8'],['Marcha lenta','1.400 ± 100 rpm','1-7']],falha:'Marcha lenta irregular.',teste:'Conte as voltas antes de tirar.',cuidado:'Antes de tirar, gire para dentro com cuidado e conte as voltas, para montar igual.'},
 {id:'coletor',n:'Coletor de admissão',ids:'coletor isolador oring_coletor oring_coletor2 parafusos_coletor',f:'Liga o corpo do acelerador ao cabeçote.',t:'É um cano curto. O bico injetor fica preso nele, bem perto da válvula.'},
 {id:'eot',n:'Sensor EOT, temperatura do óleo',ids:'sensor_temperatura arruela_eot protetor_eot paraf_protetor_eot',f:'Diz se o motor está frio.',t:'Fica no lado esquerdo do cilindro, embaixo, com uma chapa de proteção. Com o óleo frio, o módulo manda mais gasolina para o motor pegar.',dados:[['Resistência a 20 °C','2,5 a 2,8 kΩ','1-9'],['Aperto','14 N.m','1-13']],falha:'Custa a pegar frio.',codigos:[7],teste:'Meça a resistência com o motor frio.',motor:[1,-.7,-.25]},
 {id:'o2',n:'Sensor de oxigênio',ids:'sensor_oxigenio protetor_o2 paraf_protetor_o2',f:'Confere a queima no escape.',t:'Fica no cabeçote, do lado direito, na saída do escape, com uma chapa de proteção. Mede o oxigênio que sobrou da queima, para o módulo corrigir a gasolina.',dados:[['Aperto','25 N.m','1-13']],falha:'O motor funciona normal.',codigos:[21],teste:'Teste com outro sensor e ande com a moto.',motor:[-1,-.8,-.15]},
 {id:'ckp',n:'Sensor CKP, posição do virabrequim',ids:'gerador_pulsos',f:'Dá a rotação e a hora da faísca.',t:'Fica dentro da tampa esquerda, atrás e em cima do rotor. Lê os ressaltos do rotor do alternador.',dados:[['Pico de voltagem','0,7 V no mínimo','1-9']],falha:'O motor não funciona.',teste:'Meça o pico dando partida.',motor:[1,-.6,.3]}];
window.INJ_CAMINHO=[
 {n:'Bomba',f:'Empurra a gasolina com pressão. Ao ligar a chave ela trabalha uns 2 segundos.'},
 {n:'Mangueira e conexão',f:'Levam a gasolina até o bico, sempre com a mesma pressão.',ids:'junta_injetor parafusos_injetor',modo:'inteiro'},
 {n:'Sensores',f:'Dizem ao módulo a rotação, o acelerador e a temperatura.',ids:'sensor_tp sensor_temperatura gerador_pulsos',motor:[1,-.65,.1]},
 {n:'Módulo',f:'Calcula quanto tempo o bico fica aberto.'},
 {n:'Bico',f:'Solta o jato no caminho do ar, antes da válvula.',ids:'injetor',modo:'corte'},
 {n:'Sensor de oxigênio',f:'Confere a queima no escape, e o módulo corrige.',ids:'sensor_oxigenio',motor:[-1,-.8,-.15]}];
window.INJ_NUMEROS=[
 ['Identificação','GQR3B','1-7'],
 ['Marcha lenta','1.400 ± 100 rpm','1-7'],
 ['Pressão da gasolina, em marcha lenta','294 kPa','1-7'],
 ['Pressão no teste','298 kPa','2-3'],
 ['Vazão mínima em 10 s, a 12 V','82 cm³','2-3'],
 ['Resistência do bico','11 a 13 Ω','4-9'],
 ['Folga da manopla','2 a 6 mm','1-7'],
 ['Fusível principal','15 A','4-4'],
 ['Fusível da injeção','10 A','4-4']];
window.INJ_AVISOS=[
 ['Inicializar o módulo','É preciso depois de trocar bico, bomba, filtro, sensor de oxigênio ou parafuso de mistura, ou de abrir o cabeçote ou o cilindro.','2-12'],
 ['Tirar a pressão','Antes de soltar a mangueira, solte o conector da bomba e deixe o motor funcionar até apagar.'],
 ['Bico novo','Ao trocar o bico, use anéis de vedação novos com óleo de motor.'],
 ['Sensor de oxigênio','Perto de 0,12 V é mistura pobre. Perto de 0,7 V é rica.','5-18 do manual básico da Honda'],
 ['Luz de falha','Cada piscada longa vale 10 e cada curta vale 1.']];
