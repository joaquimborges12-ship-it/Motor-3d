/* Textos do treinamento. Pode editar à vontade.
   Cada etapa tem: pecas = as peças estudadas (nomes do 3D; as que a moto não tem são puladas) e perguntas.
   Em cada pergunta, a PRIMEIRA resposta é a certa: o site embaralha na hora. x = a explicação mostrada depois.
   so = só nestas motos; menos = em todas, menos nestas. */
(function(){
'use strict';
const id=window.MOTO.id||'150',M=window.MOTO,CARB=!!M.carburador,KS=M.versao==='ks',eu=KS?'ks':id;   // nas perguntas, so e menos = só nestas motos e menos nestas; ks = Bros 150 KS, com carburador; 2008 e 2009 = CG 125 Fan
/* Valores dos manuais de serviço: Pop 100 (2007 a 2011), Pop 110i (2016), Biz 125 (2009), Bros 150 (2009 a 2011), Bros 160 CBS/ABS, CG 125 Fan 2006 (a 2008 tem o mesmo motor), CG 125 Fan 2009 a 2011 e CRF1000L Africa Twin (2016 a 2020) */
const V={
 100:{adm:'0,10',esc:'0,10',oleo:'0,7',desm:'0,9',sae:'20W-50',vela:'C7HSA',eletrodo:'0,60 a 0,70',dreno:24,taxa:'8,8',disco:'2,6'},
 110:{adm:'0,10',esc:'0,15',oleo:'0,8',desm:'1,0',sae:'10W-30',vela:'CPR6EA-9S',eletrodo:'0,8 a 0,9',dreno:24,taxa:'9,3',disco:'2,70'},
 125:{adm:'0,10',esc:'0,10',oleo:'0,7',desm:'0,9',sae:'20W-50',vela:'CPR6EA-9',eletrodo:'0,80 a 0,90',dreno:24,taxa:'9,3',disco:'2,2'},
 150:{adm:'0,08',esc:'0,12',oleo:'1,0',desm:'1,2',sae:'20W-50',vela:'CPR8EA-9',eletrodo:'0,8 a 0,9',dreno:30,taxa:'9,5',disco:'2,6'},
 160:{adm:'0,08',esc:'0,24',oleo:'1,0',desm:'1,2',sae:'10W-30',vela:'CPR8EA-9',eletrodo:'0,8 a 0,9',dreno:30,taxa:'9,5',disco:'2,70'},
 2008:{adm:'0,08',esc:'0,08',oleo:'0,9',desm:'1,1',sae:'20W-50',vela:'DPR8EA-9',eletrodo:'0,8 a 0,9',dreno:15,taxa:'9,5',disco:'2,6'},
 2009:{adm:'0,08',esc:'0,12',oleo:'1,0',desm:'1,2',sae:'20W-50',vela:'CPR8EA-9',eletrodo:'0,8 a 0,9',dreno:30,taxa:'9,2',disco:'2,6'},
 1000:{adm:'0,16',esc:'0,23',oleo:'3,9',desm:'4,9',sae:'10W-30',vela:'SILMAR8A9S',eletrodo:'0,8 a 0,9',dreno:30,taxa:'10',disco:'3,0'}}[id],FAN=id==='2008';
// Monta as respostas de um valor: a certa e três erradas da lista.
const op=(certa,lista,un='')=>[certa,...lista.filter(x=>x!==certa).slice(0,3)].map(x=>x+un);
const NOME=M.nome||'',LITRO=id==='1000'?' litros':' litro',LENTA=FAN?'1.500':id==='1000'?'1.200':'1.400';
const DO_MANUAL=KS?' (manuais da Bros 150 e da CG 150 Titan, motores de mesma medida).':FAN?' (suplemento da CG 125 Fan 2006, mesmo motor).':' (manual de serviço da '+(M.manual||NOME)+').';

window.TREINO_MOTOS=[['','Pop 100','Pop 110i','Biz 125','Bros 150','Bros 160','CG 125 Fan 2008','CG 125 Fan 2009','Africa Twin'],
 ['Cilindrada','97,1 cc','109,1 cc','124,9 cc','149,2 cc','162,7 cc','124,1 cc','124,7 cc','999,1 cc, 2 cilindros'],
 ['Alimentação','Carburador','Injeção','Injeção','KS até 2008: carburador. 2009 em diante: injeção','Injeção','Carburador','Carburador','Injeção'],
 ['Marchas','4','4','4','5','5','5','5','6'],
 ['Embreagem','Com manete','Com manete','Automática, sem manete','Com manete','Com manete','Com manete','Com manete','Com manete'],
 ['Partida','Pedal','Pedal','KS: pedal. ES e +: elétrica','KS: pedal. ES e ESD: elétrica','Elétrica','Pedal','KS: pedal. ES: elétrica','Elétrica'],
 ['Comando','Corrente','Corrente','Corrente','Corrente','Corrente','Engrenagem e varetas','Corrente','Corrente']];

const etapas={
vendedor:[
{id:'fora',n:'O motor por fora',t:'Os nomes que o cliente usa no balcão e o lado certo de cada coisa.',cena:'fora',
 pecas:'tampa_cabecote tampa_valvula_adm cabecote cilindro tampa_dir tampa_esq vela corpo_acelerador tb_corpo carburador motor_partida pedal_partida pedal carter filtro_oleo corpo_bomba_agua',
 perguntas:[
 {p:'Quando o catálogo diz “tampa direita”, é a direita de quem?',r:['De quem está sentado na moto','De quem olha a moto de frente','De quem olha a moto pelo lado do escape'],x:'Os lados são sempre os de quem pilota. Combine isso com o cliente antes de separar a peça.'},
 {p:'O que fica atrás da tampa direita do motor?',r:['A embreagem','O alternador','O pistão','O pinhão da corrente de transmissão'],x:'A embreagem fica do lado direito. O alternador fica do lado esquerdo.'},
 {p:'O cliente diz que vaza óleo na tampa do lado do pedal de marcha. Qual é essa tampa?',r:['A tampa esquerda','A tampa direita','A tampa do cabeçote'],x:'O pedal de marcha fica do lado esquerdo da moto.'},
 {p:'O que o alternador, atrás da tampa esquerda, faz?',r:['Gera a energia elétrica da moto','Leva a gasolina ao motor','Troca as marchas','Bombeia o óleo'],x:'O rotor gira junto com o virabrequim e o estator, parado, gera a energia.'}]},
{id:'motos',n:'Qual é a moto do cliente?',t:'As diferenças entre as motos que mais geram venda errada.',tabela:true,pecas:'',
 perguntas:[
 {p:'Qual destas motos usa carburador?',r:['Pop 100','Pop 110i','Biz 125 de 2009','Bros 150 de 2009'],x:'O “i” da Pop 110i vem de injeção. Aqui no site, a Pop 100, a Bros 150 KS de 2006 a 2008 e as CG 125 Fan de 2008 e 2009 têm carburador.'},
 {p:'Quais destas têm câmbio de 5 marchas?',r:['Bros 150 e Bros 160','Biz 125 e Pop 110i','Só a Bros 160','Pop 100 e Biz 125'],x:'As duas Bros e a CG 125 Fan têm 5 marchas. As duas Pop e a Biz têm 4. A Africa Twin tem 6.'},
 {p:'O cliente pede manete de embreagem para a Biz 125. O que responder?',r:['A Biz não tem manete de embreagem: a embreagem é automática','Serve a da Bros 150','Serve a da Pop 100','Só existe para a versão KS'],x:'Na Biz a embreagem trabalha sozinha e com o pedal de câmbio. Confirme se ele quer o manete do freio ou se a moto é outra.'},
 {p:'O cliente pede bico injetor para a Pop 100. O que está errado?',r:['A Pop 100 tem carburador e não usa bico','Nada, é só pegar o da Pop 110i','O bico só vem com o corpo do acelerador','A Pop 100 usa dois bicos'],x:'Confirme o modelo: se a moto tem bico injetor, é a Pop 110i.',menos:'ks'},
 {p:'O que perguntar antes de buscar qualquer peça?',r:['Modelo, ano e versão da moto','Só a cor da moto','Só a cilindrada','A quilometragem'],x:'A mesma moto muda de peça conforme o ano e a versão. Se der, peça para ver a peça velha.'},
 {p:'Na Bros 150, o que muda da versão KS para a ES?',r:['A KS liga no pedal e a ES tem partida elétrica','A KS tem 4 marchas e a ES tem 5','A KS tem dois carburadores','Nada, só o adesivo'],x:'KS é partida a pedal, ES é partida elétrica e ESD é partida elétrica com freio a disco na frente. Carburador ou injeção depende do ano: até 2008, carburador.'},
 {p:'Qual destas tem o maior motor?',r:['Bros 160','Bros 150','Biz 125','Pop 110i'],x:'São 162,7 cc na Bros 160 e 149,2 cc na Bros 150.'}]},
{id:'cima',n:'Cabeçote e válvulas',t:'As peças de quem vai fazer o cabeçote.',
 pecas:'cabecote valvula_adm valvula_esc mola_adm1 retentor_adm guia_val_adm trava_adm1 junta_cabecote comando balancim_adm balancim_esc tucho_adm calco_adm',
 perguntas:[
 {p:'No catálogo da Honda, como costuma aparecer o “eixo de comando”?',r:['Árvore de comando','Árvore de manivelas','Eixo secundário','Eixo primário'],x:'Árvore de comando é o comando de válvulas. Árvore de manivelas é o virabrequim.'},
 {p:'Solta fumaça azul logo que liga e depois diminui. Qual peça pequena do cabeçote pode estar gasta?',r:['O retentor da válvula','A trava da válvula','A vela','A junta do escapamento'],x:'Com o retentor gasto, o óleo desce pela haste e queima. O mecânico precisa confirmar antes.'},
 {p:'Qual das duas válvulas tem a cabeça maior?',r:['A de admissão','A de escape','As duas são iguais'],x:'A admissão é maior para entrar mais mistura. Confira na caixa: ADM ou ESC.'},
 {p:'O cliente quer usar de novo a junta do cabeçote que tirou. O que dizer?',r:['Junta usada já foi amassada e pode vazar: use uma nova','Pode, se lavar com gasolina','Pode, se colocar do outro lado'],x:'A junta amassa no aperto para vedar. Depois de aberta, ela não garante mais a vedação.'}]},
{id:'cilindro',n:'Cilindro, pistão e anéis',t:'O que entra na conta quando o motor perde força ou queima óleo.',
 pecas:'cilindro pistao anel1 pino trava_pino1 biela virabrequim junta_cilindro',
 perguntas:[
 {p:'O cilindro foi para a retífica. Que pistão vender?',r:['O da sobremedida que a retífica indicar','O original, medida padrão','Qualquer um da mesma cilindrada'],x:'A retífica aumenta o furo. O pistão e os anéis têm de ser da mesma sobremedida.'},
 {p:'No catálogo da Honda, como costuma aparecer o “virabrequim”?',r:['Árvore de manivelas','Árvore de comando','Eixo de partida','Balanceiro'],x:'Virabrequim e árvore de manivelas são a mesma peça.'},
 {p:'O pistão tem três anéis. Para que servem?',r:['Dois vedam a pressão e um raspa o óleo','Os três vedam a pressão','Os três raspam o óleo','Um prende o pino do pistão'],x:'O de baixo, de óleo, é formado por mais de uma peça. Por isso os anéis são vendidos em jogo.'},
 {p:'Que peça barata não deve faltar em uma troca de pistão?',r:['A trava do pino, sempre nova','A mola da embreagem','A arruela do rotor'],x:'Se a trava usada soltar, o pino risca o cilindro novo.'}]},
{id:'embreagem',n:'Embreagem',t:'O pedido mais comum do balcão: saiba o que é disco, separador e mola.',
 pecas:'disco1 separador1 mola_emb1 plato cubo_embreagem campana contrapesos carcaca_centrifuga junta_dir',
 perguntas:[
 {p:'“O motor acelera, mas a moto não ganha velocidade.” O que isso costuma indicar?',r:['Embreagem patinando, com discos gastos','Corrente de comando esticada','Vela errada','Pinhão pequeno demais'],x:'Com o disco gasto, a embreagem escorrega e a força não chega à roda.'},
 {p:'O mecânico vai abrir a tampa direita para trocar os discos. O que oferecer junto?',r:['A junta da tampa direita e o óleo do motor','A junta do cabeçote','O kit de relação','A trava do pino do pistão'],x:'O óleo sai para abrir a tampa, e a junta velha costuma rasgar.'},
 {p:'Por que o óleo da moto precisa ser JASO MA?',r:['A embreagem trabalha dentro do óleo e pode patinar com o óleo errado','É só uma marca de óleo','Porque óleo de moto não esquenta'],x:'Óleos com aditivo para “economia de energia” podem fazer a embreagem molhada patinar.'},
 {p:'Quantas embreagens tem o motor da Biz 125?',r:['Duas: a centrífuga e a de mudança','Uma','Nenhuma'],x:'A centrífuga arranca a moto e a de mudança solta na troca de marcha. Pergunte qual das duas ele quer.',so:'125'},
 {p:'Qual a diferença entre disco e separador?',r:['O disco tem material de atrito; o separador é a chapa lisa de aço','São dois nomes da mesma peça','O separador é de borracha'],x:'Eles vão alternados, um disco e um separador.'}]},
{id:'juntas',n:'Juntas e retentores',t:'Peças baratas que o cliente esquece e volta para buscar.',
 pecas:'junta_tampa junta_cabecote junta_cilindro junta_dir junta_esq junta_escape retentor_saida arruela_dreno oring_medidor oring_32 oring_30',
 perguntas:[
 {p:'Qual a diferença entre junta e retentor?',r:['A junta veda duas partes paradas; o retentor veda um eixo que se mexe','São a mesma coisa','A junta é de metal e o retentor é de papel'],x:'Vazou em volta de um eixo, é retentor. Vazou na união de duas tampas, é junta.'},
 {p:'Um retentor traz a medida 20 x 34 x 7. O que é o 20?',r:['O diâmetro do eixo, em mm','A largura do retentor','O diâmetro de fora'],x:'A ordem é: eixo, diâmetro de fora e largura.'},
 {p:'O cliente troca só o óleo. Qual vedação oferecer?',r:['A arruela do bujão de dreno','A junta do cabeçote','O retentor da válvula'],x:'Os manuais pedem arruela nova no bujão. Custa pouco e evita o pinga-pinga.',menos:'2008'},
 {p:'O cliente troca só o óleo. Qual vedação oferecer?',r:['O anel de vedação do bujão da tela','A junta do cabeçote','O retentor da válvula'],x:'Nesta moto o óleo sai pelo bujão grande, o mesmo da tela do filtro. Quem veda é um anel de borracha.',so:'2008'},
 {p:'Aparece óleo atrás do pinhão da corrente de transmissão. Qual peça oferecer primeiro para o mecânico conferir?',r:['O retentor da saída do câmbio','A junta do cabeçote','O anel do pistão'],x:'O eixo que leva o pinhão sai da carcaça por dentro desse retentor.'}]},
{id:'oleo',n:'Óleo do motor',t:'Quantidade, tipo e o que vai junto na troca.',
 pecas:'bujao_dreno arruela_dreno medidor_oleo tela_oleo tampa_filtro filtro_oleo vareta_oleo corpo_bomba_a bomba_oleo tampa_bomba corpo_bomba',
 perguntas:[
 {p:'Quantos litros de óleo vão na troca normal da '+NOME+'?',r:op(V.oleo,id==='1000'?['1,2','2,5','6,0']:['0,7','1,0','0,8','1,5','0,4'],LITRO),x:'São '+V.oleo+LITRO+' depois de drenar e '+V.desm+LITRO+' com o motor desmontado'+DO_MANUAL},
 {p:'Qual óleo o manual desta '+NOME+' recomenda?',r:op('SAE '+V.sae,['SAE 10W-30','SAE 20W-50','SAE 5W-40','SAE 90']),x:'SAE '+V.sae+DO_MANUAL+' Em outro ano da mesma moto, confira o manual do ano.'},
 {p:'O cliente vai trocar o óleo da Africa Twin. O que oferecer junto?',r:['O filtro de óleo e as 2 arruelas dos drenos','Só uma arruela','A junta da tampa direita'],x:'Ela usa filtro de cartucho, na frente do motor, e tem dois parafusos de drenagem no cárter.',so:'1000'},
 {p:'O cliente pede o filtro de óleo de papel desta moto. O que explicar?',r:['Ela não usa: tem uma tela e um filtro centrífugo, que são limpos','É o mesmo da vela','Ele vem dentro da bomba de óleo'],x:'A tela segura a sujeira grossa. O centrífugo junta a fina. Os dois são limpos na oficina.',menos:'1000'}]},
{id:'eletrica',n:'Vela, ignição e combustível',t:'A vela certa e as peças que não se vende no palpite.',
 pecas:'vela vela_lateral rotor estator sensor_pulso gerador_pulsos bi_corpo injetor tb_corpo corpo_acelerador carburador boia gicleur_principal gicleur_lenta coletor',
 perguntas:[
 {p:'Quantas velas tem a Africa Twin?',r:['4: duas em cada cilindro','2: uma em cada cilindro','1'],x:'Cada cilindro tem uma vela principal e uma secundária. Troque as quatro juntas.',so:'1000'},
 {p:'Qual vela NGK o manual indica para a '+NOME+'?',r:op(V.vela,FAN?['CPR8EA-9','C7HSA','CPR6EA-9']:['CPR8EA-9','C7HSA',id==='110'?'BKR6E':'CPR6EA-9','DPR8EA-9']),x:V.vela+DO_MANUAL+' Vela parecida pode ter rosca, tamanho ou calor diferentes.'},
 {p:'A luz da injeção acendeu e o cliente quer comprar o bico. O que fazer?',r:['Indicar o diagnóstico antes de vender peça','Vender o bico e a bomba juntos','Vender uma bateria nova'],x:'A luz avisa que existe uma falha, mas não que é o bico. O código da falha aponta onde olhar.',menos:'100 ks 2008 2009'},
 {p:'O que é o giclê do carburador?',r:['Um furo calibrado que dosa a gasolina','A borracha que veda a cuba','A mola do acelerador'],x:'Há um para marcha lenta e um principal. O número gravado é a medida do furo.',so:'100 ks 2008 2009'},
 {p:'O cliente pede “aquilo que gera energia e fica parado, com fios de cobre”. O que é?',r:['O estator do alternador','O rotor do alternador','O motor de partida','A bobina de ignição'],x:'O estator tem as bobinas e fica parado. O rotor tem os ímãs e gira.'}]},
{id:'transmissao',n:'Pinhão, correntes e pedal',t:'Para nunca confundir corrente de comando com corrente de transmissão.',
 pecas:'pinhao_saida placa_pinhao parafuso_pinhao retentor_saida pedal eixo_pedal corrente tampa_pinhao guia_pinhao',
 perguntas:[
 {p:'O cliente pede “a corrente do motor”. Qual pergunta resolve?',r:['É a de comando, dentro do motor, ou a de transmissão, que vai para a roda?','É a original ou a mais barata?','Quantos quilômetros a moto rodou?'],x:'A de comando move as válvulas. A de transmissão leva a força para a roda de trás.',menos:'2008'},
 {p:'O cliente pede a corrente de comando da CG 125 Fan 2008. O que responder?',r:['Este motor não tem: o comando é girado por engrenagem','Serve a da Bros 150','Serve a da Fan 2009','Só vendemos o kit com tensor'],x:'O motor de 2008 é de varetas. A Fan 2009 já é outro motor, com corrente.',so:'2008'},
 {p:'Quantos dentes tem o pinhão original desta '+NOME+'?',r:op(String(M.pinhao),['14','15','16','17','13'],' dentes'),x:'O pinhão tem '+M.pinhao+' dentes e a coroa tem '+M.coroa+DO_MANUAL},
 {p:'A coroa e a corrente estão gastas. O que recomendar?',r:['Trocar pinhão, coroa e corrente juntos','Trocar só a corrente','Trocar só a coroa'],x:'Peça gasta estraga a nova. Por isso existe o kit de relação.'}]}
],
mecanico:[
{id:'tempos',n:'Os quatro tempos',t:'A base de todo diagnóstico: o que acontece em cada meia-volta.',veja:[['Ver os quatro tempos em corte','quatro-tempos']],
 pecas:'pistao valvula_adm valvula_esc vela comando biela virabrequim',
 perguntas:[
 {p:'Quantas voltas o virabrequim dá em um ciclo completo?',r:['Duas','Uma','Quatro','Meia'],x:'São quatro tempos de meia-volta cada. O comando dá só uma volta.'},
 {p:'Qual é a ordem dos tempos?',r:['Admissão, compressão, combustão e escape','Admissão, combustão, compressão e escape','Compressão, admissão, escape e combustão'],x:'Só a combustão produz força. Os outros três gastam.'},
 {p:'Quando a vela solta a faísca?',r:['Um pouco antes de o pistão chegar ao ponto alto','Quando o pistão está embaixo','Quando a válvula de escape abre'],x:'A queima leva um tempo. A faísca adiantada faz a pressão máxima chegar logo depois do ponto alto.'},
 {p:'Em que momento as duas válvulas estão fechadas com o pistão no alto?',r:['No fim da compressão','No fim do escape','No começo da admissão'],x:'No fim do escape o pistão também está no alto, mas as válvulas estão se cruzando.'},
 {p:'O que quer dizer taxa de compressão '+V.taxa+' para 1?',r:['A mistura é apertada em um espaço '+V.taxa+' vezes menor','A pressão no cilindro é de '+V.taxa+' bar','O pistão sobe '+V.taxa+' mm'],x:'É a taxa da '+NOME+DO_MANUAL}]},
{id:'comando',n:FAN?'Comando e varetas':'Comando e corrente de comando',t:FAN?'O caminho do comando até a válvula e o ponto do motor.':'Ponto do motor, tensor e o que acontece quando sai do lugar.',veja:[FAN?['Passo a passo do comando','passo/comando']:['Passo a passo da corrente','passo/corrente']],
 pecas:'comando coroa pinhao braco_osc_adm haste_adm haste_esc eixo_comando corrente guia guia_corrente rolete_guia tensor braco_tensor acionador_tensor haste_tensor balancim_adm balancim_esc',
 perguntas:[
 {p:'O que quer dizer a marca T2 do rotor?',r:['Posição para medir as válvulas do cilindro 2','Segunda marcha','Ponto da faísca do cilindro 1'],x:'T1 serve para a admissão do cilindro 1, T2 para as 4 válvulas do cilindro 2 e E1 para o escape do cilindro 1.',so:'1000'},
 {p:'Quantos graus separam os dois moentes do virabrequim da Africa Twin?',r:['270 graus','180 graus','360 graus'],x:'Por isso as explosões não ficam no mesmo espaço uma da outra, e o ronco é diferente.',so:'1000'},
 {p:'Qual marca do rotor do alternador indica o pistão no ponto alto?',r:['T','F','IN','N'],x:'A marca T vai alinhada com a referência da tampa esquerda. A marca F é a do ponto de ignição.',menos:'1000'},
 {p:'A engrenagem do comando tem o dobro de dentes do pinhão. Por quê?',r:['Para o comando girar na metade da rotação do virabrequim',FAN?'Para a engrenagem durar mais':'Para a corrente durar mais','Para o comando girar no dobro da rotação'],x:'Cada válvula abre uma vez a cada duas voltas do virabrequim.'},
 {p:'O motor foi montado com o comando um dente fora. O que esperar?',r:['Motor fraco ou que não pega, com risco de a válvula tocar no pistão','Só mais barulho na embreagem','Marcha lenta mais alta e nada mais'],x:'Antes de fechar, gire o motor devagar com a mão e confira as marcas de novo.'},
 {p:'Barulho de corrente batendo dentro do motor. O que conferir primeiro?',r:['O tensor e a corrente de comando','Os discos da embreagem','O estator'],x:'Corrente alongada ou tensor travado deixam folga, e a corrente bate na guia.',menos:'2008'},
 {p:'Nesta moto, como o comando abre as válvulas?',r:['Ele empurra os braços e as varetas, que movem os balancins','Ele fica no cabeçote e toca direto nas válvulas','Uma corrente puxa os balancins'],x:'O comando fica embaixo, ao lado do virabrequim. As varetas levam o movimento até o cabeçote.',so:'2008'},
 {p:'Como se acerta o ponto do comando neste motor?',r:['Marcas de punção das duas engrenagens frente a frente','Marca do comando na altura da tampa do cabeçote','Corrente com o elo pintado para cima'],x:'A engrenagem do virabrequim e a do comando têm uma marca cada uma.',so:'2008'}]},
{id:'valvulas',n:'Regulagem de válvulas',t:'Os valores da '+NOME+' e o jeito certo de medir.',veja:[['Passo a passo da regulagem','passo/valvulas']],
 pecas:'regulagem_adm porca_reg_adm balancim_adm balancim_esc valvula_adm valvula_esc eixo_bal_adm eixo_bal_esc rolete_adm tucho_adm calco_adm regulagem_esc rolete_esc',
 perguntas:[
 {p:'Qual a folga da válvula de admissão da '+NOME+'?',r:op(V.adm,['0,02',id==='1000'?'0,08':'0,20','0,30'],' mm'),x:'Admissão '+V.adm+' mm'+DO_MANUAL},
 {p:'Qual a folga da válvula de escape da '+NOME+(id==='160'?' CBS/ABS':'')+'?',r:op(V.esc,['0,03',id==='1000'?'0,12':'0,19','0,30'],' mm'),x:'Escape '+V.esc+' mm e admissão '+V.adm+' mm'+DO_MANUAL+(id==='160'?' Em uma Bros 160 mais antiga, confira o manual do ano dela.':'')},
 {p:'Como se acerta a folga da admissão na Africa Twin?',r:['Trocando o calço embaixo do tucho','Girando o parafuso do balancim','Apertando a corrente de comando'],x:'Só o escape tem parafuso de ajuste. Na admissão são 51 medidas de calço.',so:'1000'},
 {p:'Em que condição se mede a folga?',r:['Motor frio, abaixo de 35 °C','Motor quente, em marcha lenta','Tanto faz'],x:'Quente, as peças dilatam e a medida engana.',so:'1000'},
 {p:'Em que condição se mede a folga?',r:['Motor frio, pistão no ponto alto da compressão','Motor quente, em marcha lenta','Motor frio, pistão embaixo'],x:'Quente, as peças dilatam e a medida engana. Na compressão, as duas válvulas estão fechadas.',menos:'1000'},
 {p:'A folga ficou pequena demais. O que pode acontecer?',r:['A válvula não fecha direito, perde compressão e queima','O motor só fica mais silencioso','A corrente de comando solta'],x:'Sem encostar na sede, a válvula não passa o calor para o cabeçote.'},
 {p:'Você apertou a contraporca do parafuso de regulagem. E agora?',r:['Mede a folga de novo','Fecha a tampa','Solta meia-volta'],x:'O parafuso pode girar junto no aperto e mudar a folga.'}]},
{id:'cabecote',n:'Cabeçote',t:'Desmontagem, vedação e teste de compressão.',
 pecas:'cabecote junta_cabecote guia_val_adm retentor_adm mola_adm1 prato_adm trava_adm1 assento_adm prisioneiro1 porca_cab1',
 perguntas:[
 {p:'Como soltar e apertar as porcas do cabeçote?',r:['Em cruz e em várias etapas','Uma por vez, até o fim','Todas do mesmo lado primeiro'],x:'Assim o cabeçote não empena e a junta assenta por igual.'},
 {p:'A compressão deu baixa. Você põe um pouco de óleo no cilindro e ela sobe. O que indica?',r:['Anéis ou cilindro gastos','Válvula queimada','Junta do escapamento furada'],x:'O óleo veda os anéis por um instante. Se não subir, desconfie das válvulas ou da junta.'},
 {p:'Para que serve o retentor da válvula?',r:['Não deixar o óleo descer pela haste','Segurar a mola no lugar','Alinhar a válvula'],x:'Quem alinha é a guia. Quem segura a mola são o prato e as travas.'},
 {p:'Antes de montar uma válvula nova, o que conferir?',r:['A folga na guia e o assentamento na sede','A cor da mola','O peso do cabeçote'],x:'Guia gasta estraga retentor e sede novos.'}]},
{id:'forca',n:'Pistão, biela e virabrequim',t:'Medir antes de trocar e montar do lado certo.',
 pecas:'pistao anel1 pino trava_pino1 biela virabrequim cilindro rol_vira0 rol_vira1 bronzina_biela bronzina1 parafusos_biela balanceiro balanceiro_tras eng_movida',
 perguntas:[
 {p:'Para que lado vai a marca IN do pistão?',r:['Para o lado da admissão','Para o lado do escape','Para o lado da corrente'],x:'O pistão tem posição certa. IN fica virado para a admissão.'},
 {p:'Como ficam as aberturas dos anéis na montagem?',r:['Separadas, a 120 graus uma da outra','Todas alinhadas com a admissão','Todas alinhadas com o pino'],x:'Alinhadas, elas formam um caminho por onde a pressão escapa.'},
 {p:'Fumaça azul o tempo todo e compressão baixa. O que é mais provável?',r:['Anéis, pistão ou cilindro gastos','Vela fria demais','Embreagem patinando'],x:'O óleo passa pelos anéis e queima. Meça cilindro e pistão antes de decidir pela retífica.'},
 {p:'Por onde sai o pistão da Africa Twin?',r:['Por cima do cilindro, com a biela','Por baixo, pelo cárter','Pelo lado do alternador'],x:'Os cilindros fazem parte da carcaça de cima. Primeiro saem o câmbio e o virabrequim.',so:'1000'},
 {p:'Ao tirar o pistão, por que tampar a abertura da carcaça com um pano limpo?',r:['Para a trava do pino não cair dentro do motor','Para o óleo não esfriar','Para o virabrequim não girar'],x:'Se a trava cair, pode ser preciso abrir o motor para tirar.',menos:'1000'},
 {p:'Para que serve o balanceiro?',r:['Diminuir a vibração do motor','Girar a bomba de óleo','Ajudar na partida'],x:'Ele gira ao contrário do virabrequim. Na montagem, as marcas das engrenagens precisam ficar alinhadas.',so:'150 ks 160 1000'}]},
{id:'oleo',n:'Lubrificação',t:'O caminho do óleo e os números da '+NOME+'.',
 pecas:'bomba_oleo tampa_bomba corpo_bomba engrenagem_bomba rotor_interno rotor_externo tela_oleo tampa_filtro rotor_filtro passagem_oleo corpo_bomba_a filtro_oleo tela_oleo2 valvula_alivio carter injetor_oleo bujao_dreno arruela_dreno',
 perguntas:[
 {p:'Quanto óleo vai depois de desmontar o motor da '+NOME+'?',r:op(V.desm,id==='1000'?['1,2','3,0','6,5']:['0,9','1,2','1,0','0,7','1,5'],LITRO),x:'São '+V.desm+LITRO+' com o motor desmontado e '+V.oleo+LITRO+' na troca'+DO_MANUAL},
 {p:'Qual o aperto do bujão de dreno da '+NOME+'?',r:op(String(V.dreno),['24','30','12','54'].filter(x=>!FAN||x!=='54'),' N.m'),x:'São '+V.dreno+' N.m, '+(FAN?'com o anel de borracha em bom estado':'com arruela de vedação nova')+DO_MANUAL},
 {p:'Quantos parafusos de drenagem de óleo tem a Africa Twin?',r:['Dois','Um','Três'],x:'Um fica embaixo do cárter e o outro na lateral esquerda. Soltar só um deixa óleo velho dentro.',so:'1000'},
 {p:'Como o filtro centrífugo separa a sujeira?',r:['Ele gira e joga as partículas contra a parede','Ele passa o óleo por um papel','Ele esquenta o óleo'],x:'A sujeira gruda na parede. Por isso ele é aberto e limpo na revisão.',menos:'1000'},
 {p:'A tela do filtro de óleo entupiu. Qual o risco?',r:['Falta óleo na bomba e as peças de cima gastam','A embreagem trava','O estator para de gerar'],x:'O comando e os balancins ficam no fim do caminho do óleo e sofrem primeiro.'}]},
{id:'embreagem',n:'Embreagem',t:'Do acionador aos discos, e os defeitos mais comuns.',veja:[['Passo a passo da embreagem','passo/embreagem'],['Diagnóstico: embreagem patinando','diagnostico/embreagem-patina']],
 pecas:'campana cubo_embreagem disco1 separador1 plato mola_emb1 placa_acionador braco_embreagem came_embreagem receptor_embreagem mola_judder contrapesos carcaca_centrifuga acionador_esferas',
 perguntas:[
 {p:'O que fazer com os discos novos antes de montar?',r:['Passar óleo de motor limpo','Lixar os dois lados','Limpar com gasolina e montar secos'],x:'A embreagem trabalha em óleo. Disco seco pode queimar na primeira saída.'},
 {p:'Qual a espessura mínima '+(id==='100'||id==='110'?'dos discos de fricção A e B':'do disco de fricção')+' da '+NOME+'?',r:op(V.disco.length>3?V.disco.slice(0,3):V.disco,['1,5',id==='1000'?'2,2':'3,2','3,8'],' mm'),x:'O limite de uso é '+V.disco+' mm'+DO_MANUAL+' Menos que isso, troque o jogo.'+(id==='100'||id==='110'?' O disco C é mais grosso: o limite dele é 3,3 mm.':'')},
 {p:'A moto anda com a embreagem apertada e a marcha entra arranhando. O que conferir?',r:['Folga do cabo e separadores empenados','A vela','A tela de óleo'],x:'A embreagem está arrastando: os discos não se separam por completo.',menos:'125'},
 {p:'Qual a folga livre do manete da embreagem?',r:['10 a 20 mm','0 mm','40 a 50 mm'],x:'Sem folga, a embreagem fica meio solta e patina'+DO_MANUAL,menos:'125'},
 {p:'Na Biz, o que faz a embreagem centrífuga pegar?',r:['Os contrapesos, que abrem com a rotação','O cabo do manete','O pedal de câmbio'],x:'Em marcha lenta as molas seguram os contrapesos e a moto não anda.',so:'125'},
 {p:'Em que ordem apertar os parafusos das molas da embreagem?',r:['Em cruz e aos poucos','Um de cada vez, até o fim','Tanto faz'],x:'Aperto desigual entorta o conjunto e a embreagem trepida.'}]},
{id:'cambio',n:'Câmbio',t:'Quem desliza, quem empurra e por que a marcha escapa.',veja:[['Ver o câmbio funcionando','funcionando'],['Diagnóstico: marcha escapando','diagnostico/marcha-escapa']],
 pecas:'eixo_primario eixo_secundario tambor garfo_c4 garfo_c5 garfo_m3 garfo_primario garfo_secundario garfo_m garfo_c6 eixo_garfos estrela braco_posicionador motora3 movida4 movida2 mola_seletor',
 perguntas:[
 {p:'Qual peça gira e empurra os garfos?',r:['O tambor seletor','O eixo primário','A campana da embreagem'],x:'Os garfos têm pinos que andam nos canais do tambor.'},
 {p:'A marcha entra e escapa quando acelera. O que procurar no câmbio?',r:['Garfo torto ou dentes de engate arredondados','Junta da tampa direita furada','Bujão de dreno frouxo'],x:'O garfo não leva a engrenagem até o fim, ou os dentes de engate já não seguram.'},
 {p:'Na 1ª marcha da '+NOME+', o eixo primário tem '+M.marchas[1][0]+' dentes e o secundário '+M.marchas[1][1]+'. O que isso faz?',r:['Mais força e menos velocidade','Mais velocidade e menos força','Nada, só muda o barulho'],x:'O eixo de saída gira '+(M.marchas[1][1]/M.marchas[1][0]).toLocaleString('pt-BR',{maximumFractionDigits:1})+' vezes mais devagar, com mais força.'},
 {p:'O que o braço posicionador faz?',r:['Segura o tambor parado em cada marcha','Empurra o platô da embreagem','Estica a corrente de comando'],x:'O rolete dele cai nos encaixes da estrela, puxado pela mola.'},
 {p:'O pedal não volta sozinho depois da troca. Qual peça conferir?',r:['A mola de retorno do seletor','A mola da embreagem','O interruptor do neutro'],x:'Ela fica no eixo do pedal. Quebrada ou solta, o pedal fica bambo.'}]},
{id:'partida',n:'Partida e alternador',t:'Do botão ou do pedal até o virabrequim.',veja:[['Diagnóstico: não pega','diagnostico/nao-pega']],
 pecas:'motor_partida partida_intermediaria partida_intermediaria2 partida_redutora partida_movida roda_livre pedal_partida eixo_kick catraca_kick pinhao_kick mola_kick rotor porca_rotor estator sensor_pulso gerador_pulsos',
 perguntas:[
 {p:'O motor de partida gira, mas o motor da moto não. Qual peça suspeitar?',r:['A roda livre da partida','O estator','A junta do cabeçote'],x:'A roda livre prende em um sentido e solta no outro. Gasta, ela escorrega.',menos:'100 110 ks 2008'},
 {p:'O pedal de partida desce sem girar o motor. O que conferir?',r:['A catraca de partida e a mola dela','O estator','A boia do carburador'],x:'A catraca precisa encostar no pinhão de partida para levar o giro ao motor.',so:'100 110 125 ks 2008'},
 {p:'Como tirar o rotor do alternador do virabrequim?',r:['Com o extrator próprio','Batendo com martelo por trás','Com alavanca apoiada na carcaça'],x:'O encaixe é cônico e muito justo. Pancada desmagnetiza o rotor e entorta o virabrequim.'},
 {p:'O que o sensor de pulsos (CKP) informa?',r:['A posição e a rotação do virabrequim','A temperatura do óleo','A pressão da gasolina'],x:'Sem esse sinal não há faísca na hora certa.'},
 {p:'Qual a folga dos eletrodos da vela na '+NOME+'?',r:op(V.eletrodo,['0,8 a 0,9','0,60 a 0,70','0,3 a 0,4','1,2 a 1,3'].filter(x=>!(x[2]==='8'&&V.eletrodo[2]==='8')),' mm'),x:'São '+V.eletrodo+' mm, com a vela '+V.vela+DO_MANUAL}]},
{id:'alimentacao',n:CARB?'Carburador':'Injeção eletrônica',t:CARB?'Boia, giclês, agulha e marcha lenta.':'Os sensores, o bico e o que cada um muda na mistura.',
 veja:[[CARB?'Ver o carburador por dentro':'Ver a injeção desmontada','injecao'],['Diagnóstico: luz da injeção','diagnostico/luz-injecao']],
 pecas:'tb_corpo corpo_acelerador tb_borboleta borboleta bi_corpo injetor unidade_tbw sensor_map linha_combustivel tb_sensores unidade_sensores sensor_tp tb_iacv sensor_o2 sensor_oxigenio sensor_temperatura carburador cuba boia valvula_boia gicleur_principal gicleur_lenta agulha_carb pistonete afogador',
 perguntas:[
 {p:'O que a boia do carburador controla?',r:['O nível de gasolina na cuba','A abertura do acelerador','A entrada de ar da marcha lenta'],x:'Quando a cuba enche, a boia sobe e fecha a válvula.',so:'100 ks 2008 2009'},
 {p:'O carburador pinga gasolina com a moto parada. O que conferir primeiro?',r:['A válvula da boia e a sede dela','O giclê principal','A agulha do pistão'],x:'Sujeira ou desgaste na válvula deixa a gasolina passar mesmo com a cuba cheia.',so:'100 ks 2008 2009'},
 {p:'A moto só morre em marcha lenta e anda bem acelerada. Qual giclê olhar?',r:['O de marcha lenta','O principal','Nenhum dos dois'],x:'O furo dele é muito fino e entope primeiro.',so:'100 ks 2008 2009'},
 {p:'O que o sensor TP informa?',r:['Quanto o acelerador está aberto','A temperatura do óleo','A rotação do motor'],x:'Ele fica no eixo da borboleta.',menos:'100 ks 2008 2009'},
 {p:'O que o sensor de oxigênio mede?',r:['O oxigênio que sobra no escape','O ar que entra pelo filtro','O oxigênio dentro do tanque'],x:'Com isso o módulo acerta a mistura, para mais ou para menos gasolina.',menos:'100 ks 2008 2009'},
 {p:'Qual a pressão de combustível em marcha lenta na '+NOME+'?',r:[id==='1000'?'De 324 a 367 kPa':'Perto de 300 kPa','30 kPa','600 kPa','1.400 kPa'],x:(id==='1000'?'De 324 a 367 kPa':id==='160'?'De 288 a 300 kPa':id==='150'?'294 kPa no manual de 2009 e 299,8 kPa no de 2011':'294 kPa, cerca de 3 kgf/cm²')+DO_MANUAL+' Meça antes de condenar o bico.',menos:'100 ks 2008 2009'},
 {p:'Qual a marcha lenta da '+NOME+'?',r:[LENTA+' rpm','900 rpm','2.000 rpm','2.500 rpm'],x:'São '+LENTA+' rpm, com 100 para mais ou para menos'+DO_MANUAL}]}
]};
const vale=q=>q.so?q.so.split(' ').includes(eu):!(q.menos||'').split(' ').includes(eu);
for(const t in etapas)for(const e of etapas[t])e.perguntas=e.perguntas.filter(vale);
window.TREINO_TRILHAS={
 vendedor:{nome:'Trilha do vendedor',texto:'Reconhecer as peças, falar os nomes certos e não vender errado.',etapas:etapas.vendedor},
 mecanico:{nome:'Trilha do mecânico',texto:'Funcionamento, medidas, montagem e defeitos.',etapas:etapas.mecanico}};
})();
