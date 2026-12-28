/* Serviços do motor: o que se troca junto e o que se conta ao cliente.
   Usado em dois lugares: na lista "Troque junto" da aba Peças e na tela Mostrar ao cliente (cliente.js).
   Pode editar os textos à vontade. Os nomes de peça à esquerda (disco1, junta_dir...) são os do 3D: não mudar.
   Uma peça que não existe na moto escolhida some sozinha da lista.
     troca   = as peças do serviço. Quem abre uma delas na aba Peças vê a lista
     junto   = como as peças de troca puxam umas às outras: quem abre: [sempre ou confira, por quê]; '*' vale para as demais
     alvo    = igual a troca, quando quem abre a lista não é a peça trocada (a tela do óleo, por exemplo)
     sempre  = [peça, por quê]: entra nova em todo serviço destes
     confira = [peça, por quê]: olhar com o motor aberto e trocar se precisar
     fora    = [nome, 'sempre' ou 'confira', por quê]: o que vai junto e não está neste motor em 3D
     compara = [peça, nome para o cliente, tipo de desgaste, o que se vê na gasta]: peça boa ao lado da gasta
     explica = para que serve;  sinais = o que o cliente percebe na moto */
(function(){
'use strict';
const id=window.MOTO.id,biz=id==='125',carb=id==='100',bros=id==='150'||id==='160'||id==='2009',vareta=id==='2008',dois=id==='1000';   // dois = Africa Twin, de dois cilindros e com água
const OLEO=['Óleo do motor','sempre','Ele é escoado para abrir este lado do motor.'];
const JUNTA='Junta usada não veda de novo.';
// O que entra novo toda vez que a tampa do cabeçote da Bros 150 ou da Fan 2009 sai
const TAMPA=[['oring_duto_oleo','Entra novo e com óleo sempre que o duto sai.'],['junta_espacador_par','Entra nova sempre que o espaçador sai da tampa.'],['arruela_tampa_lateral','Entra nova se o parafuso lateral da tampa sair.']];
window.SERVICOS=[
{id:'oleo',nome:'Troca de óleo',foto:dois?'filtro_oleo':'tela_oleo',alvo:['tela_oleo','filtro_oleo','bujao_dreno','medidor_oleo','vareta_oleo'],troca:[],
 explica:'O óleo lubrifica, limpa e ajuda a esfriar o motor. Com o tempo ele escurece, perde a força e deixa sujeira na tela que o filtra.',
 sinais:['Motor mais barulhento','Motor esquentando mais','Óleo escuro e grosso ou abaixo do nível'],
 compara:[['tela_oleo','Tela do óleo','borra','A borra tampa os furos e o óleo passa com dificuldade.']],
 sempre:[['arruela_dreno','Ela amassa no aperto e só veda bem uma vez.'],['filtro_oleo','É de papel e não se lava. O manual pede troca junto com o óleo, conforme a revisão.']],
 confira:[['tela_oleo',dois?'Só dá para ver com o cárter fora. Lave e troque se estiver rasgada.':'Lave e troque se estiver rasgada.'],['junta_filtro','Entra nova quando o filtro centrífugo é aberto para limpar.'],['oring_medidor','Ressecado, deixa o óleo suar pela tampa.'],['bujao_dreno','Veja se a rosca está boa.']],
 fora:[['Óleo do motor','sempre','Use o tipo e a quantidade do manual da moto.']]},
{id:'vela',nome:'Vela de ignição',foto:'vela',troca:['vela','vela_lateral'],
 junto:{'*':['sempre','São 4 velas: troque todas juntas.']},
 explica:'A vela solta a faísca que queima o combustível. É ela que faz o motor pegar e render.',
 sinais:['Moto demora para pegar','Motor falha na aceleração','Consumo de combustível mais alto'],
 compara:[['vela','Vela','vela','A ponta fica coberta de carvão e a faísca sai fraca.']],
 sempre:[],confira:[],
 fora:[['Filtro de ar','confira','Filtro sujo deixa a mistura rica e carboniza a vela nova.'],['Cachimbo da vela','confira','Ressecado ou solto, ele também faz o motor falhar.']]},
{id:'embreagem',nome:biz?'Embreagem de mudança':'Embreagem',foto:'disco1',troca:['disco1','separador1','mola_emb1'],
 junto:{'*':['sempre','Gastam juntos: troque o conjunto.']},
 explica:'A embreagem liga a força do motor ao câmbio. Os discos se apertam uns nos outros para a moto andar.',
 sinais:['Motor acelera e a moto não anda junto','Moto perde força na subida','Cheiro de queimado'],
 compara:[['disco1','Disco','queimado','O material que agarra fica fino, liso e queimado.'],['separador1','Separador','calor','O calor mancha e empena o aço, e o disco novo não assenta.']],
 sempre:[['junta_dir',JUNTA],...(dois?[['porca_embreagem','É amassada no eixo: entra nova.'],['oring_saida_bomba','Veda o tubo da bomba d’água. Entra novo toda vez que a tampa direita sai.']]:[])],
 confira:[['campana','Dente marcado pelos discos faz a embreagem prender.'],['cubo_embreagem','Veja se há marcas nas ranhuras.'],['plato','A face que aperta os discos deve estar lisa.'],['rol_6003','Deve girar macio e sem barulho.'],['rol_embreagem','Deve girar macio e sem barulho.'],['mola_judder','Fraca, a embreagem treme na saída.'],['retentor_haste','Troque se houver óleo perto da alavanca da embreagem.'],['oring_bomba_agua','Fica entre a bomba d’água e a tampa. Entra nova se a bomba for solta.'],['retentor_braco','Troque se houver óleo perto do braço da embreagem.'],['arruela_embreagem','Trava a porca do cubo. Troque se estiver marcada.']],
 fora:[OLEO,...(dois?[['Líquido de arrefecimento','sempre','Ele é escoado porque a bomba d’água fica na tampa direita.']]:[]),...(biz?[]:[['Cabo da embreagem','confira','Cabo desfiado ou duro estraga a regulagem da embreagem nova.']])]},
{id:'centrifuga',nome:'Embreagem centrífuga',foto:'contrapesos',troca:['contrapesos','molas_centrifuga'],
 junto:{'*':['confira','Contrapesos e molas trabalham juntos.']},
 explica:'É a embreagem que agarra sozinha quando você acelera. Os contrapesos abrem com o giro e levam a força para o câmbio.',
 sinais:['Moto demora para sair do lugar','Motor grita e a moto não anda','Moto treme ao arrancar'],
 compara:[['contrapesos','Contrapesos','lona','O material de fora, que agarra, fica fino e queimado.']],
 sempre:[['junta_dir',JUNTA],['junta_filtro','O filtro centrífugo é aberto para chegar na porca.'],['arruela_trava','Ela trava a porca e é dobrada na montagem.']],
 confira:[['carcaca_centrifuga','Riscada ou azulada por dentro, estraga os contrapesos novos.'],['borrachas_centrifuga','Ressecadas, dão tranco na saída.'],['embreagem_interna','Veja a pista dos roletes.'],['roletes_catraca','Devem estar lisos.'],['disco1','Aproveite para medir os discos da embreagem de mudança.']],
 fora:[OLEO]},
{id:'relacao',nome:'Relação',foto:'pinhao_saida',troca:['pinhao_saida'],
 explica:'O pinhão, a corrente e a coroa levam a força do motor até a roda de trás.',
 sinais:['Corrente fazendo barulho','Tranco ao acelerar','Corrente que afrouxa logo depois de esticar'],
 compara:[['pinhao_saida','Pinhão','dentes','Os dentes ficam finos e tortos, como um gancho.']],
 sempre:[],
 confira:[['placa_pinhao','Segura o pinhão no eixo. Troque se estiver gasta ou torta.'],['retentor_saida','Troque se houver óleo atrás do pinhão.'],['guia_pinhao','Veja se a corrente já comeu a guia.']],
 fora:[['Corrente de transmissão','sempre','Corrente velha gasta o pinhão novo em pouco tempo.'],['Coroa','sempre','Pinhão, corrente e coroa gastam juntos.'],['Travas dos parafusos da coroa','confira','Troque as que já foram dobradas.']]},
{id:'pistao',nome:'Pistão e anéis',foto:'pistao',troca:['pistao','anel1'],
 junto:{pistao:['sempre','Pistão novo pede o jogo de anéis novo.'],anel1:['confira','Meça a folga. Pistão gasto estraga os anéis novos.']},
 explica:'O pistão recebe a força da queima do combustível. Os anéis vedam a folga entre ele e o cilindro.',
 sinais:['Fumaça azulada no escapamento','Óleo do motor baixando','Moto fraca'],
 compara:[['pistao','Pistão','pistao','Riscos na lateral e carvão no topo.'],['anel1','Anéis','aneis','A ponta abre, o anel perde a pressão e o óleo passa.'],['cilindro','Cilindro','cilindro','A parede lisa fica riscada de cima a baixo.']],
 sempre:[['trava_pino1','A trava perde a pressão quando é retirada.'],['junta_cabecote',JUNTA],['parafusos_biela','Esticam no aperto: não se usam de novo.'],['junta_cilindro',JUNTA],['junta_escape','Entra nova sempre que o escapamento sai.'],...TAMPA],
 confira:[['bronzina_biela','Com o motor aberto, meça a folga de óleo.'],['cilindro','Meça o desgaste: pode pedir retífica com pistão sobremedida ou cilindro novo.'],['pino','Troque se tiver degrau ou marca azulada.'],['biela','Folga embaixo pede serviço no virabrequim.'],['retentor_adm','Com o cabeçote fora, é a hora de trocar.'],['junta_tampa','Troque se estiver dura ou marcada.'],['oring_lateral','Troque se estiver duro ou achatado.'],['junta_lateral_dir',JUNTA],['junta_acionador',JUNTA],['arruela_haste','Entra nova quando o tensor é aberto.']],
 fora:[['Óleo do motor','sempre','Óleo velho carrega a sujeira do desgaste para as peças novas.']]},
{id:'valvulas',nome:'Válvulas',foto:'valvula_esc',troca:['valvula_adm','valvula_esc','retentor_adm','guia_val_adm'],
 junto:{'*':['confira','Meça a folga da válvula na guia.']},
 explica:'As válvulas abrem e fecham a entrada da mistura e a saída da queima. Fechadas, precisam vedar por completo.',
 sinais:['Moto difícil de pegar','Motor fraco e falhando','Fumaça azulada ao ligar ou ao reduzir'],
 compara:[['valvula_esc','Válvula','valvula','A borda queima e deixa a força do motor escapar.'],['retentor_adm','Retentor da válvula','borracha','A borracha endurece, racha e deixa o óleo descer.']],
 sempre:[['retentor_adm','Entra novo sempre que a válvula sai.'],['junta_cabecote',JUNTA],['junta_escape','Entra nova sempre que o escapamento sai.'],...TAMPA],
 confira:[['mola_adm1','Meça o comprimento. Mola cansada não fecha a válvula a tempo.'],['mola_adm_int1','Meça junto com a mola externa.'],['oring_guia_adm','Entra novo quando a guia é trocada.'],['trava_adm1','Troque se estiver marcada.'],['junta_cilindro','Entra nova se o cilindro descolar da base.'],['junta_tampa','Troque se estiver dura ou marcada.'],['oring_valvula_adm','Troque se estiver duro ou achatado.'],['oring_val_adm','Troque se estiver duro ou achatado.'],['oring_lateral','Troque se estiver duro ou achatado.'],['junta_lateral_dir',JUNTA],['junta_acionador',JUNTA],['arruela_haste','Entra nova quando o tensor é aberto.'],['vela','Aproveite para trocar se estiver no fim da vida.']],
 fora:[]},
{id:'junta',nome:'Junta do cabeçote',foto:'junta_cabecote',troca:['junta_cabecote'],
 explica:'Ela veda a união entre o cabeçote e o cilindro, para a pressão da queima não escapar.',
 sinais:[dois?'Líquido de arrefecimento baixando sem vazar por fora':'Vazamento de óleo no meio do motor','Motor sem força','Sopro ou estalo perto do cabeçote'],
 compara:[['junta_cabecote','Junta','junta','Ela queima em um ponto e abre passagem para a pressão.']],
 sempre:[['junta_escape','Entra nova sempre que o escapamento sai.'],...TAMPA],
 confira:[['cabecote','Confira o empenamento com régua. Torto, ele queima a junta nova.'],['junta_cilindro','Entra nova se o cilindro descolar da base.'],['junta_tampa','Troque se estiver dura ou marcada.'],['oring_lateral','Troque se estiver duro ou achatado.'],['junta_lateral_dir',JUNTA],['junta_acionador',JUNTA],['arruela_haste','Entra nova quando o tensor é aberto.'],['retentor_adm','Com o cabeçote fora, é a hora de trocar.'],['prisioneiro1','Veja se a rosca não espanou.']],
 fora:[]},
{id:'corrente',nome:'Corrente de comando',foto:'corrente',troca:['corrente','coroa','tensor','guia','rolete_tensor','rolete_guia'],
 junto:{corrente:['sempre','Corrente nova em peça gasta dura pouco.'],'*':['confira','Olhe o conjunto todo com a tampa aberta.']},
 explica:'Ela liga o virabrequim ao comando e faz as válvulas abrirem na hora certa.',
 sinais:['Barulho de corrente do lado '+(dois?'direito':'esquerdo')+' do motor','Barulho mais forte com o motor frio','Motor perdendo força'],
 compara:[['coroa','Engrenagem','dentes','Os dentes afinam e a corrente fica com folga.'],['corrente','Corrente','ferrugem','Os elos se desgastam e a corrente fica mais comprida.'],...(bros||biz||dois?[['tensor','Tensor','sulco','A corrente cava um caminho na face de apoio.']]:[['rolete_tensor','Rolete do tensor','borracha','A borracha endurece, racha e cria folga.']])],
 sempre:[['junta_esq',JUNTA],['junta_acionador',JUNTA],['arruela_haste','Entra nova quando o tensor é aberto.'],['oring_base','Entra novo quando a base do estator sai.'],...TAMPA],
 confira:[['pinhao','Dente gasto embaixo come a corrente nova.'],['acionador_tensor','Deve empurrar firme e não voltar.'],['mola_tensor','Mola cansada deixa a corrente frouxa.'],['junta_tampa','Troque se estiver dura ou marcada.'],['oring_lateral','Troque se estiver duro ou achatado.'],['retentor_vira','Com o rotor fora, é a hora de trocar.']],
 fora:[]},
{id:'comando',nome:'Comando e balancins',foto:'comando',troca:['comando','balancim_adm','balancim_esc','tucho_adm'],
 junto:{'*':['confira','Comando e balancim gastam um ao outro.']},
 explica:vareta?'O comando gira embaixo, ao lado do virabrequim. Ele empurra os braços e as varetas, que movem os balancins e abrem as válvulas.':'O comando gira e empurra os balancins, que abrem as válvulas.',
 sinais:['Batida metálica na parte de cima do motor','Regulagem de válvulas que não segura','Motor fraco'],
 compara:[['comando','Comando','comando','O ressalto perde altura e a superfície fica áspera.'],['rol_cam1','Rolamento','ferrugem','Pistas marcadas fazem barulho e criam folga.']],
 sempre:[...TAMPA],
 confira:[['coroa','Olhe os dentes: é a engrenagem que gira o comando.'],['braco_osc_adm','Ressalto gasto costuma marcar a pista do braço também.'],['haste_adm','Role em uma mesa plana. Torta, troque.'],['rol_cam1','Deve girar macio e sem folga.'],['rol_cam0','Deve girar macio e sem folga.'],['mancal_comando_a','O comando gira direto nos suportes. Meça a folga de óleo.'],['calco_adm','A folga da admissão se acerta com ele.'],['eixo_bal_esc','Veja se há degrau onde o balancim trabalha.'],['eixo_bal_adm','Veja se há degrau onde o balancim trabalha.'],['regulagem_adm','A ponta que toca a válvula deve estar lisa.'],['bomba_oleo','Comando gasto cedo pode ser falta de óleo.'],['tampa_bomba','Comando gasto cedo pode ser falta de óleo.'],['corpo_bomba','Comando gasto cedo pode ser falta de óleo.'],['junta_tampa','Troque se estiver dura ou marcada.'],['oring_valvula_adm','Troque se estiver duro ou achatado.'],['oring_val_adm','Troque se estiver duro ou achatado.'],['oring_suporte','Troque se estiver duro ou achatado.'],['oring_lateral','Troque se estiver duro ou achatado.'],['junta_lateral_dir',JUNTA]],
 fora:[['Regulagem das válvulas','sempre','Precisa ser refeita depois do serviço.']]},
{id:'virabrequim',nome:'Biela e virabrequim',foto:'biela',troca:['biela','virabrequim','rol_vira0','rol_vira1','bronzina_biela','bronzina1'],
 junto:{'*':['confira','Meça a folga junto com esta peça.']},
 explica:'A biela e o virabrequim transformam o sobe e desce do pistão no giro que move a moto.',
 sinais:['Batida forte na parte de baixo do motor','Vibração fora do normal','Ronco que aumenta com a rotação'],
 compara:[['biela','Biela','biela','Sem óleo, o aço esquenta, fica azulado e cria folga.'],['rol_vira1','Rolamento','ferrugem','Pistas e esferas marcadas roncam e vibram.']],
 sempre:[['parafusos_biela','Esticam no aperto: não se usam de novo.'],['junta_carcaca','A carcaça é aberta neste serviço.'],['junta_dir',JUNTA],['junta_esq',JUNTA],['junta_cabecote',JUNTA],['junta_cilindro',JUNTA],['junta_escape','Entra nova sempre que o escapamento sai.'],['retentor_saida','Com o motor aberto, entra novo.'],['retentor_pedal','Com o motor aberto, entra novo.'],['retentor_kick','Com o motor aberto, entra novo.'],['retentor_vira','Com o motor aberto, entra novo.'],...TAMPA],
 confira:[['pistao','Meça o pistão, os anéis e o cilindro.'],['rol_bal0','O rolamento do balanceiro deve girar macio.'],['corrente','Aproveite para ver a corrente de comando.'],['bomba_oleo','Descubra por que faltou óleo.'],['tampa_bomba','Descubra por que faltou óleo.'],['corpo_bomba','Descubra por que faltou óleo.'],['tela_oleo','Lave bem: os restos de metal param nela.']],
 fora:[OLEO]},
{id:'cambio',nome:'Câmbio',foto:'movida3',troca:['motora2','motora3','motora4','motora5','movida1','movida2','movida3','movida4','movida5','garfo_c4','garfo_c5','garfo_m3','garfo_primario','garfo_secundario','garfo_m','garfo_c6','motora6','movida6','tambor'],
 explica:'As engrenagens mudam a força e a velocidade da moto. Os garfos empurram cada marcha para o lugar.',
 sinais:['Marcha escapando','Marcha dura de entrar','Ronco em uma marcha só'],
 compara:[['movida3','Engrenagem','quebrado','Dentes quebrados ou marcados roncam e fazem a marcha escapar.'],[bros||vareta?'garfo_m3':dois?'garfo_m':'garfo_primario','Garfo','garfo','A ponta gasta e azulada não segura a marcha.']],
 sempre:[['junta_carcaca','A carcaça é aberta neste serviço.'],['junta_dir',JUNTA],['junta_esq',JUNTA],['retentor_saida','Com o motor aberto, entra novo.'],['retentor_pedal','Com o motor aberto, entra novo.'],['retentor_kick','Com o motor aberto, entra novo.'],['retentor_vira','Com o motor aberto, entra novo.']],
 confira:[['rol_prim_d','Deve girar macio e sem barulho.'],['rol_prim_e','Deve girar macio e sem barulho.'],['rol_sec_d','Deve girar macio e sem barulho.'],['rol_sec_e','Deve girar macio e sem barulho.'],['mola_posicionador','Mola cansada deixa a marcha escapar.'],['mola_seletor','Mola cansada deixa o pedal sem retorno.']],
 fora:[OLEO,['A engrenagem que trabalha com ela','sempre','Dente novo com dente gasto ronca e estraga cedo: troque o par.']]},
{id:'retentores',nome:'Vazamento de óleo',foto:'retentor_saida',troca:['retentor_saida','retentor_pedal','retentor_braco','retentor_haste','retentor_kick','retentor_vira'],
 explica:'Os retentores deixam o eixo girar e seguram o óleo dentro do motor.',
 sinais:['Mancha de óleo no chão','Óleo perto do pinhão ou do pedal de marcha','Nível de óleo baixando'],
 compara:[['retentor_saida','Retentor','borracha','A borracha endurece, racha e o óleo passa.']],
 sempre:[],
 confira:[['eixo_secundario','Risco no eixo faz o retentor novo vazar.'],['eixo_pedal','Risco no eixo faz o retentor novo vazar.'],['junta_esq','Veja se o óleo não vem da junta.'],['junta_dir','Veja se o óleo não vem da junta.']],
 fora:[['Nível do óleo','sempre','Complete depois do serviço.']]},
{id:'partida',nome:'Partida a pedal',foto:'catraca_kick',troca:['catraca_kick','pinhao_kick'],
 junto:{'*':['confira','Uma peça gasta estraga a outra.']},
 explica:'O pedal gira a catraca, que encaixa no pinhão e faz o motor virar.',
 sinais:['Pedal pisa em falso','Estalo ao dar a partida','Pedal que não volta'],
 compara:[['catraca_kick','Catraca','arredonda','Os dentes ficam gastos e marcados e a catraca escapa.']],
 sempre:window.MOTO.pedalKS&&!vareta?[['junta_dir',JUNTA]]:[['junta_carcaca','A carcaça é aberta neste serviço.'],['junta_dir',JUNTA],['junta_esq',JUNTA],['retentor_kick','Com o motor aberto, entra novo.']],
 confira:[['mola_catraca','Mola cansada não encosta a catraca.'],['mola_kick','É ela que faz o pedal voltar.'],['eixo_kick','Veja as ranhuras do eixo.'],...(window.MOTO.pedalKS?[['retentor_kick','Troque se houver óleo em volta do eixo.']]:[])],
 fora:[OLEO]},
{id:'eletrica',nome:'Partida elétrica',foto:'roda_livre',troca:['roda_livre','partida_movida','roletes_livre','rolete_livre','rolamento_agulhas'],
 junto:{'*':['confira','Uma peça gasta estraga a outra.']},
 explica:'A roda livre leva o giro do motor de partida para o motor da moto e solta quando ele pega.',
 sinais:['Motor de partida gira e a moto não vira','Barulho de engrenagem ao ligar','A partida pega uma vez e falha outra'],
 compara:[['roda_livre','Roda livre','calor','As pistas gastas não prendem mais os roletes.']],
 sempre:[['junta_esq',JUNTA]],
 confira:[['mola_livre','Devem empurrar os roletes por igual.'],['molas_livre','Devem empurrar os roletes por igual.'],['partida_intermediaria','Veja se há dente lascado.'],['partida_redutora','Veja se há dente lascado.'],['pinhao_partida','Veja se há dente lascado.'],['pinhao_arranque','Veja se há dente lascado.'],['oring_partida','Entra novo se o motor de partida sair.'],['paraf_livre','Precisam de trava-rosca na montagem.']],
 fora:[['Bateria','confira','Bateria fraca dá sintoma parecido.']]},
{id:'carburador',nome:'Carburador',foto:'gicleur_principal',troca:['gicleur_principal','gicleur_lenta','valvula_boia','agulha_carb'],
 junto:{'*':['confira','Com a cuba aberta, é a hora de olhar.']},
 explica:'O carburador mistura a gasolina com o ar na medida certa.',
 sinais:['Marcha lenta irregular','Moto engasgando','Cheiro de gasolina ou carburador pingando'],
 compara:[['agulha_carb','Agulha','sulco','A agulha gasta deixa passar gasolina demais.']],
 sempre:[['junta_cuba','Incha com a gasolina e não veda de novo.'],['junta_carburador',JUNTA]],
 confira:[['boia','Troque se houver gasolina dentro dela.'],['diafragma_ar','Furado ou duro, faz estourar no escapamento.'],['oring_coletor','Entrada de ar por aqui estraga a regulagem.'],['oring_isolador','Entrada de ar por aqui estraga a regulagem.'],['bracadeira','Frouxa, deixa entrar ar falso.'],['oring_carburador','Entra novo. Entrada de ar por aqui estraga a regulagem.'],['pistonete','Veja se corre livre e sem riscos.']],
 fora:[['Filtro de ar','confira','Filtro sujo engana a regulagem.'],['Filtro da torneira de combustível','confira','A sujeira do tanque volta a entupir o giclê.']]},
{id:'agua',nome:'Bomba d’água e termostato',foto:'corpo_bomba_agua',troca:['corpo_bomba_agua','termostato'],
 junto:{'*':['confira','Com o líquido fora, é a hora de olhar.']},
 explica:'A bomba faz o líquido circular entre o motor e os radiadores. O termostato abre a passagem quando o motor esquenta.',
 sinais:['Motor esquentando demais','Líquido baixando no reservatório','Pingo embaixo da tampa direita'],
 compara:[['oring_termostato','Borracha do termostato','borracha','A borracha endurece, racha e deixa o líquido passar.']],
 sempre:[['oring_bomba_agua','Entra novo sempre que a bomba é aberta.'],['oring_junta_agua','Entra novo se a mangueira sair do motor.']],
 confira:[['oring_termostato','Troque se estiver dura ou rachada.'],['mangueira_agua','Aperte com a mão. Mole ou rachada, troque.'],['abracadeiras_agua','Frouxa, vaza com o motor quente.']],
 fora:[['Líquido de arrefecimento','sempre','Use o tipo do manual. Água de torneira cria ferrugem por dentro.'],['Tampa do radiador','confira','Ela segura a pressão. Fraca, o motor ferve.']]},
{id:'bico',nome:'Bico injetor',foto:'injetor',troca:['injetor','anel_injetor','anel_injetor2','bi_corpo'],compara:[],
 sempre:[['oring_injetor','Entram novos sempre que o bico sai.'],['anel_injetor','Entra novo sempre que o bico sai.'],['anel_injetor2','Entra novo sempre que o bico sai.']],
 confira:[['oring_coletor','Entrada de ar por aqui deixa a lenta irregular.'],['oring_isolador','Entrada de ar por aqui deixa a lenta irregular.']],
 fora:[...(bros?[['Anéis de vedação do bico','sempre','Entram novos sempre que o bico sai.']]:[]),['Filtro de combustível','confira','Filtro sujo entope o bico de novo.']]}
].filter(s=>!(vareta&&s.id==='corrente'));   // a Fan 2008 não tem corrente de comando

/* ---------- Lista "Troque junto" no painel da aba Peças ---------- */
const cria=(t,pai,txt,cl)=>{const e=document.createElement(t);if(txt!=null)e.textContent=txt;if(cl)e.className=cl;if(pai)pai.append(e);return e};
// Troca os nomes do 3D pelas peças da moto e tira o que ela não tem.
function resolve(s,itemDe){if(s.pronto)return s.pronto;const acha=l=>[...new Set(l.map(i=>itemDe[i]).filter(Boolean))];
  const troca=acha(s.troca),ja=new Set();
  const lista=l=>l.map(([i,p])=>({x:itemDe[i],porque:p})).filter(r=>r.x&&!ja.has(r.x)&&ja.add(r.x));
  const fora=n=>s.fora.filter(f=>f[1]===n).map(f=>({nome:f[0],porque:f[2]}));
  const sempre=[...lista(s.sempre),...fora('sempre')],confira=[...lista(s.confira),...fora('confira')];
  return s.pronto={s,troca,alvo:s.alvo?acha(s.alvo):troca,sempre,confira,compara:s.compara.filter(c=>itemDe[c[0]])}}
const existe=r=>r.alvo.length>0;
function linha(pai,r,abre){const li=cria('li',pai),x=r.x,b=cria(x?'button':'div',li);
  if(x){b.type='button';const i=cria('img',b);i.loading='lazy';i.alt='';i.src=window.MOTO.fotos+(window.MOTO.nomeFoto?window.MOTO.nomeFoto(x.id):x.id)+'.webp';b.onclick=()=>abre(x)}else cria('i',b,'','sem-foto');
  const t=cria('span',b);cria('strong',t,x?x.n:r.nome);if(r.porque)cria('small',t,r.porque);
  const l=x&&window.EDICOES.local(x);if(l)cria('em',b,l)}
function mostra(x,itemDe,abre,cliente){
  let caixa=document.getElementById('p-junto');if(!caixa){caixa=cria('section');caixa.id='p-junto';document.getElementById('p-outras').before(caixa)}
  caixa.replaceChildren();const todos=window.SERVICOS.map(s=>resolve(s,itemDe)).filter(existe),meus=todos.filter(r=>r.alvo.includes(x)),outros=todos.filter(r=>!meus.includes(r)&&[...r.troca,...[...r.sempre,...r.confira].map(q=>q.x)].includes(x));
  caixa.hidden=!meus.length&&!outros.length;
  meus.forEach((r,n)=>{const d=cria('details',caixa);d.open=n===0;const s=cria('summary',d);cria('strong',s,r.s.nome);
    const usa=new Set([...r.sempre,...r.confira].map(q=>q.x)),regra=(r.s.junto||{})[x.id]||(r.s.junto||{})['*'],par=n=>regra&&regra[0]===n?r.troca.filter(y=>y!==x&&!usa.has(y)).map(y=>({x:y,porque:regra[1]})):[];
    const lista=n=>[...par(n),...r[n]].filter(q=>q.x!==x||r.s.alvo&&n==='confira'),enche=(pai,l)=>{const u=cria('ul',pai);for(const q of l)linha(u,q,abre)};
    const sempre=lista('sempre'),confira=lista('confira');
    if(sempre.length){cria('h3',d,'Sempre');enche(d,sempre)}
    if(confira.length){const c=cria('details',d,null,'p-confira');c.open=!sempre.length;const t=cria('summary',c);cria('strong',t,'Confira também');cria('span',t,confira.length+(confira.length===1?' item':' itens'));enche(c,confira)}
    if(r.compara.length&&cliente){const c=r.compara.find(c=>itemDe[c[0]]===x)||r.compara[0],b=cria('button',d,'Mostrar ao cliente','principal');b.type='button';b.onclick=()=>cliente(r.s.id+'/'+c[0])}});
  if(outros.length){const p=cria('p',caixa,meus.length?'Entra também em: ':'Esta peça entra em: ','p-entra');for(const r of outros){const b=cria('button',p,r.s.nome);b.type='button';b.onclick=()=>abre(r.alvo[0])}}
}
window.TROCA_JUNTO={mostra,resolve,existe};
})();
