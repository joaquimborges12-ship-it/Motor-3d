/* Textos do diagnóstico por sintoma. Pode editar os textos à vontade.
   A ordem dos testes segue os manuais de serviço das motos, com palavras nossas.
   Cada sintoma: id (vira o endereço, não mudar), g = grupo, n = nome, foto = peça da foto, t = explicação curta, testes = lista na ordem.
   Cada teste:   n = nome, t = como testar, r = o que costuma ser quando dá errado,
     ids = peças que acendem no 3D (não mudar; as que a moto não tem são puladas),
     so  = só vale nestas motos (ks = Bros 150 KS, com carburador; 150 = Bros 150 com injeção; 2008 e 2009 = CG 125 Fan),  fora = o que testar fica fora do motor em 3D,
     pratica = veio da prática de oficina e não está no manual da moto.
   {vela}, {valvulas} e os outros nomes entre chaves trocam pelo número da moto, na lista DIAG_NUM. */
window.DIAG_NUM={
100:{oleo:'20W-50',vela:'C7HSA (NGK), folga de 0,6 a 0,7 mm',valvulas:'0,10 mm nas duas (± 0,02)',compressao:'1.177 kPa (171 psi) a 700 rpm; até 2008, a 600 rpm',disco:'2,6 mm'},
110:{oleo:'10W-30',vela:'CPR6EA-9S (NGK), folga de 0,8 a 0,9 mm',valvulas:'admissão 0,10 mm e escape 0,15 mm (± 0,02)',compressao:'1.363 kPa (198 psi) a 400 rpm',disco:'2,7 mm nos discos A e B e 3,3 mm no disco C',bomba:'Vazão mínima: 82 cm³ em 10 segundos.',eot:'A 20 °C, o certo é de 2,5 a 2,8 kΩ.',injetor:'11 a 13 Ω'},
125:{oleo:'20W-50',vela:'CPR6EA-9 (NGK), folga de 0,8 a 0,9 mm',valvulas:'0,10 mm nas duas',compressao:'1.265 kPa (184 psi) a 700 rpm',disco:'2,2 mm',bomba:'Pressão em marcha lenta: 294 kPa (43 psi).',eot:'A 20 °C, o certo é de 2,5 a 2,8 kΩ.',iat:'A 20 °C, a resistência é de 1 a 4 kΩ.',injetor:'9 a 12 Ω'},
150:{oleo:'20W-50',vela:'CPR8EA-9 (NGK), folga de 0,8 a 0,9 mm',valvulas:'admissão 0,08 mm e escape 0,12 mm (± 0,02)',compressao:'1.402 kPa (203 psi) a 1.000 rpm',disco:'2,6 mm no disco A',bomba:'Pressão em marcha lenta: 294 kPa (43 psi). Na Mix: 299,8 kPa.',eot:'A 20 °C, o certo é de 2,5 a 2,8 kΩ.',iat:'A 20 °C, a resistência é de 1 a 4 kΩ.',injetor:'9 a 12 Ω'},
160:{oleo:'10W-30',vela:'CPR8EA-9 (NGK), folga de 0,8 a 0,9 mm',valvulas:'admissão 0,08 mm e escape 0,24 mm (± 0,02)',compressao:'1.400 kPa (203 psi) a 650 rpm',disco:'2,7 mm',bomba:'Pressão em marcha lenta: de 288 a 300 kPa.',injetor:'11 a 13 Ω'},
2008:{oleo:'20W-50',vela:'DPR8EA-9 (NGK), folga de 0,8 a 0,9 mm',valvulas:'0,08 mm nas duas (± 0,02)',compressao:'1.294 kPa (188 psi) a 450 rpm',disco:'2,6 mm'},
2009:{oleo:'20W-50',vela:'CPR8EA-9 (NGK), folga de 0,8 a 0,9 mm',valvulas:'admissão 0,08 mm e escape 0,12 mm (± 0,02)',compressao:'1.402 kPa (203 psi) a 500 rpm',disco:'2,6 mm'},
1000:{oleo:'10W-30',vela:'SILMAR8A9S (NGK), folga de 0,8 a 0,9 mm. São 4, trocadas juntas',valvulas:'admissão 0,16 mm (± 0,03) e escape 0,23 mm (± 0,02)',compressao:'1.245 kPa (181 psi) a 500 rpm, em cada cilindro',disco:'3,0 mm',bomba:'Pressão em marcha lenta: de 324 a 367 kPa.',injetor:'11 a 13 Ω'}};

(function(){
// Testes que aparecem em mais de um sintoma.
const INJ='110 125 150 160 1000', CARB='100 ks 2008 2009', MANETE='100 110 150 ks 160 2008 2009 1000', ELETRICA='125 150 160 2009 1000';
const vela={n:'Vela de ignição',ids:'vela',t:'Tire a vela e olhe a ponta. Confira a folga. Vela certa: {vela}.',r:'Vela gasta, suja, com folga errada ou de outro tipo.'};
const faisca={n:'Faísca',ids:'vela cachimbo cabo_vela gerador_pulsos sensor_pulso rotor',t:'Encoste a vela no cabeçote, dê partida e veja se a faísca sai forte. Faça isso longe de gasolina.',r:'Cabo ou cachimbo da vela, bobina, conector solto, sensor de pulso do virabrequim ou módulo.'};
const faisca100={...faisca,ids:'vela cachimbo cabo_vela gerador_pulsos estator rotor',so:'100',r:'Cabo ou cachimbo da vela, bobina de ignição, gerador de pulsos, bobina de excitação do estator ou módulo (ICM).'};
const faiscaKS={...faisca,ids:'vela cachimbo cabo_vela sensor_pulso rotor',so:'ks 2008 2009',r:'Cabo ou cachimbo da vela, bobina de ignição, sensor de pulso, CDI ou bateria descarregada.'};
const torneira={n:'Torneira do tanque',so:'ks 2008 2009',fora:true,ids:'',t:'Veja se a torneira está aberta (ON). Com pouca gasolina, passe para a reserva (RES).',r:'Torneira fechada, tanque na reserva ou filtro da torneira entupido.'};
const bomba={n:'Bomba de combustível',so:INJ,fora:true,ids:'injetor bi_corpo',t:'Ligue a chave e escute a bomba trabalhar por uns 2 segundos. Depois meça. {bomba}',r:'Tanque vazio, filtro entupido, mangueira dobrada, fusível queimado ou bomba fraca.'};
const luz={n:'Luz da injeção',so:INJ,ids:'injetor bi_corpo tb_sensores unidade_sensores sensor_tp sensor_temperatura',t:'Veja se a luz da injeção pisca. Se piscar, conte e abra o sintoma “Luz da injeção”.',r:'O código diz qual circuito está com defeito.'};
const compressao={n:'Compressão',ids:'valvula_adm valvula_esc anel1 pistao cilindro junta_cabecote',t:'Meça com o acelerador todo aberto. O certo é {compressao}. Se vier baixa, pingue um pouco de óleo no cilindro e meça de novo.',r:'Subiu com o óleo: anéis, pistão ou cilindro. Não subiu: válvulas ou junta do cabeçote.'};
const regula={n:'Folga das válvulas',ids:'regulagem_adm porca_reg_adm balancim_adm balancim_esc tucho_adm calco_adm regulagem_esc valvula_adm valvula_esc',t:'Com o motor frio, meça com o calibre de lâminas: {valvulas}.',r:'Folga pequena deixa a válvula aberta e tira a compressão. Folga grande faz barulho.'};
const ponto2008={n:'Ponto do comando',so:'2008',ids:'coroa pinhao comando',t:'Com a tampa esquerda e o volante fora, veja se as marcas de punção das duas engrenagens ficam frente a frente.',r:'Comando montado um dente fora.'};
const ponto={n:'Ponto do comando',so:'100 110 125 150 ks 160 2009 1000',ids:'coroa pinhao corrente comando',t:'Confira se as marcas da engrenagem do comando batem com o ponto alto do pistão.',r:'Engrenagem montada fora do ponto ou corrente que pulou dente.'};
const arFalso={n:'Entrada falsa de ar',ids:'isolador oring_carburador coletor abracadeiras oring_coletor oring_isolador junta_carburador bracadeira abracadeira oring_corpo',t:'Olhe trincas e apertos entre o cabeçote e o {admissao}.',r:'Isolador, coletor ou anel de vedação solto ou estragado.'};
const carbSujo={n:'Carburador sujo',so:CARB,ids:'carburador gicleur_principal gicleur_lenta agulha_carb',t:'Desmonte e olhe se os giclês e as passagens estão livres.',r:'Sujeira que passou pelo filtro de ar ou falta de limpeza.'};
const filtroAr={n:'Filtro de ar',fora:true,ids:'',t:'Tire o filtro e olhe contra a luz.',r:'Filtro entupido deixa a mistura rica e tira força.'};
const oleo={n:'Óleo do motor',ids:'medidor_oleo vareta_oleo tela_oleo filtro_oleo bujao_dreno',t:'Confira o nível, a cor e se é o óleo certo para moto.',r:'Nível alto ou baixo, óleo velho ou com aditivo.'};
const ajusteManete={n:'Folga da manete',so:MANETE,ids:'braco_embreagem came_embreagem suporte_cabo',t:'Meça a folga na ponta da manete. O certo é de 10 a 20 mm.',r:'Cabo desregulado, dobrado ou sujo.'};
const ajusteBiz={n:'Regulagem da embreagem',so:'125',ids:'parafuso_ajuste porca_ajuste alavanca_embreagem',t:'Solte a contraporca, gire o parafuso uma volta para a direita e volte até sentir resistência. Daí, gire 1/8 de volta para a direita e aperte a contraporca com 12 N·m.',r:'Embreagem desregulada.'};
const discos={n:'Discos e separadores',ids:'disco1 separador1',t:'Meça a espessura dos discos. Mínimo: {disco}. Veja se os separadores estão retos.',r:'Discos gastos ou separadores empenados ou queimados.'};
const garfos={n:'Garfos',ids:'garfo_c4 garfo_c5 garfo_m3 garfo_primario garfo_secundario garfo_m garfo_c6 varao_a eixo_garfos',t:'Com o motor aberto, veja se os garfos estão retos e sem desgaste na ponta e no pino.',r:'Garfo torto ou gasto, ou eixo dos garfos empenado.'};
const tambor={n:'Tambor seletor',ids:'tambor',t:'Olhe se as ranhuras do tambor estão lisas e sem marcas.',r:'Ranhura gasta: o garfo não vai até o fim.'};
const posicionador={n:'Posicionador de marchas',ids:'estrela braco_posicionador mola_posicionador parafuso_estrela',t:'Tire a tampa direita e veja o rolete, a mola e o parafuso do posicionador.',r:'Mola fraca, braço gasto ou parafuso solto.'};
const seletor={n:'Eixo do pedal de câmbio',ids:'eixo_pedal mola_seletor garra_mudanca pedal',t:'Veja se o pedal volta sozinho e se o eixo está reto.',r:'Eixo empenado ou mola de retorno fraca ou quebrada.'};
const carvao={n:'Carvão na câmara',ids:'pistao cabecote',t:'Tire o cabeçote e olhe a cabeça do pistão e a câmara.',r:'Carvão acumulado aumenta a compressão e faz bater pino.'};

window.DIAG=[
{id:'nao-pega',g:'Partida',n:'Não pega ou custa a pegar',foto:'vela',t:'O motor gira na partida, mas não funciona ou demora.',testes:[
  torneira,{n:'Combustível no carburador',so:CARB,ids:'carburador cuba boia valvula_boia',t:'Veja se a gasolina chega ao carburador.',r:'Tanque vazio, respiro da tampa do tanque, filtro ou mangueira entupidos, ou válvula da boia presa.'},
  vela,
  {n:'Afogador na partida a frio',so:'ks 2008 2009',ids:'alavanca_afogador afogador placa_afogador',t:'Com o motor frio, feche o afogador pela alavanca e veja se a borboleta dele fecha toda. Com o motor quente, ele fica aberto.',r:'Alavanca fora do lugar ou borboleta do afogador presa.'},
  {n:'Motor afogado',so:CARB,ids:'vela afogador pistonete',t:'Se a vela saiu molhada, confira o afogador e o pistão de aceleração.',r:'Afogador fechado, pistão preso aberto ou filtro de ar sujo.'},
  faisca100,faiscaKS,{...faisca,so:INJ},bomba,luz,
  {n:'Álcool com tempo frio',so:'160',fora:true,ids:'',t:'Com muito álcool no tanque e menos de 15 °C, o indicador de etanol pisca ao ligar a chave.',r:'Ponha 3 litros de gasolina e deixe 2 minutos em marcha lenta.'},
  compressao,regula,arFalso]},
{id:'partida-nao-gira',g:'Partida',so:ELETRICA,n:'O motor de partida não gira',foto:'motor_partida',t:'Aperta o botão e nada acontece, ou só faz um clique.',testes:[
  {n:'Fusível',fora:true,ids:'',t:'Olhe o fusível principal, de '+(window.MOTO.id==='1000'?30:15)+' A, e os secundários.',r:'Fusível queimado. Procure o curto antes de trocar.'},
  {n:'Bateria e cabos',fora:true,ids:'',t:'Meça a bateria. Carregada, ela marca cerca de 13 V. Veja se os cabos estão limpos e apertados.',r:'Bateria descarregada ou cabo com mau contato.'},
  {n:'Neutro e embreagem',so:'150 160 2009 1000',ids:'interruptor_neutro interruptor_marcha'+(window.MOTO.id==='1000'?'':' contato_marcha'),t:'Tente em neutro e depois com a manete apertada.',r:'Interruptor de neutro, interruptor da manete ou diodo com defeito.'},
  {n:'Relé de partida',fora:true,ids:'',t:'Aperte o botão e escute o clique do relé.',r:'Sem clique: botão, fio ou relé. Com clique: siga para o próximo teste.'},
  {n:'Motor de partida',ids:'motor_partida',t:'Tire o cabo do motor de partida e ligue nele, por um instante, o positivo da bateria com um cabo grosso. A moto precisa estar em neutro.',r:'Se girar, o defeito é o relé ou o cabo. Se não girar, é o motor de partida.'}]},
{id:'partida-gira-falso',g:'Partida',so:ELETRICA,n:'A partida gira, mas o motor não',foto:'roda_livre',t:'O motor de partida faz barulho, mas o motor da moto fica parado.',testes:[
  {n:'Embreagem de partida',ids:'roda_livre roletes_livre rolete_livre molas_livre mola_livre',t:'Tire a tampa '+(window.MOTO.id==='1000'?'do alternador':'esquerda')+'. A engrenagem da partida deve girar livre para um lado e travar para o outro.',r:'Roletes ou molas gastos: a embreagem de partida patina.'},
  {n:'Engrenagens da partida',ids:'partida_movida partida_intermediaria partida_redutora pinhao_partida pinhao_arranque',t:'Olhe os dentes das engrenagens, uma por uma.',r:'Dente quebrado ou gasto.'},
  {n:'Montagem do motor de partida',ids:'motor_partida',t:'Se ele foi aberto há pouco tempo, confira a posição da carcaça e dos fios.',r:'Montado errado, ele gira ao contrário.'}]},

{id:'lenta-ruim',g:'Funcionamento',n:'Morre ou falha na marcha lenta',foto:'inicio-injecao',t:'A marcha lenta certa é de '+({2008:'1.500',1000:'1.250'}[window.MOTO.id]||'1.400')+' rpm, com 100 para mais ou para menos.',testes:[
  arFalso,
  {n:'Parafuso de mistura e marcha lenta',so:CARB,ids:'parafuso_mistura parafuso_lenta gicleur_lenta',t:'Com o motor quente, acerte a marcha lenta e o parafuso de mistura.',r:'Desregulado ou giclê de lenta entupido.'},
  {n:'Ajuste da marcha lenta',so:'125',ids:'parafuso_ar_lenta',t:'Com o motor quente, acerte o parafuso de ar da marcha lenta, no corpo do acelerador.',r:'Parafuso desregulado ou passagem suja.'},
  {n:'IACV, o ar da marcha lenta',so:'150 160',ids:'tb_iacv',t:'Ligue a chave e veja se a luz da injeção pisca 29 vezes. Confira se a válvula se move livre.',r:'IACV presa: fechada, a lenta cai; aberta, a lenta sobe.'},
  vela,faisca100,faiscaKS,luz,bomba,carbSujo,regula,compressao]},
{id:'sem-forca',g:'Funcionamento',n:'Perdeu força',foto:'pistao',t:'A moto anda, mas ficou fraca.',testes:[
  {n:'Roda presa ou pneu vazio',fora:true,ids:'',t:'Levante a roda de trás e gire com a mão. Calibre os pneus.',r:'Freio pegando, rolamento da roda, corrente muito apertada ou pneu murcho.'},
  {n:'Embreagem',ids:'disco1 separador1 mola_emb1 contrapesos',t:'Acelere e passe da 1ª para a 2ª. Se o motor sobe de giro e a moto não acompanha, ela patina.',r:'Abra o sintoma “Embreagem patina”.'},
  filtroAr,
  {n:'Escapamento',fora:true,ids:'junta_escape',t:'Veja se o gás sai livre pelo escapamento.',r:'Silencioso entupido.'},
  vela,oleo,compressao,bomba,luz,carbSujo,
  {n:'Lubrificação do comando',ids:'comando balancim_adm balancim_esc bomba_oleo tampa_bomba corpo_bomba tela_oleo passagem_oleo',t:'Abra a tampa de cima e veja se chega óleo no comando.',r:'Tela de óleo suja, passagem entupida ou bomba de óleo gasta.'}]},
{id:'falha-em-alta',g:'Funcionamento',n:'Falha em alta rotação',foto:'mola_adm1',t:'Vai bem devagar, mas falha ou não passa de certa velocidade.',testes:[
  bomba,torneira,{n:'Combustível no carburador',so:CARB,ids:'carburador cuba',t:'Solte a mangueira no carburador e veja se a gasolina desce livre.',r:'Filtro, mangueira ou respiro da tampa do tanque entupidos.'},
  vela,filtroAr,luz,carbSujo,ponto,ponto2008,
  {n:'Molas das válvulas',ids:'mola_adm1 mola_adm_int1',t:'Tire as molas e meça o comprimento solto.',r:'Mola fraca: a válvula não acompanha o comando.'},
  {n:'Comando gasto',ids:'comando',t:'Meça a altura dos ressaltos do comando.',r:'Ressalto gasto abre menos a válvula.'}]},
{id:'esquenta',g:'Funcionamento',n:'Esquenta demais ou bate pino',foto:'cilindro',t:'Bater pino é aquele som metálico ao acelerar com carga.',testes:[
  oleo,
  {n:'Combustível',fora:true,ids:'',t:'Pergunte onde o cliente abasteceu e troque o combustível se tiver dúvida.',r:'Combustível ruim ou de tipo errado.'},
  {n:'Líquido de arrefecimento',so:'1000',ids:'corpo_bomba_agua dreno_agua',t:'Com o motor frio, confira o nível no reservatório e procure vazamento nas mangueiras. Escute se as ventoinhas dos radiadores ligam.',r:'Falta de líquido, ar no sistema ou ventoinha parada.'},
  {n:'Termostato',so:'1000',ids:'termostato oring_termostato',t:'Esquente o termostato em água. Ele começa a abrir de 80 a 84 °C.',r:'Preso fechado, o líquido não circula.'},
  {n:'Bomba d’água',so:'1000',ids:'corpo_bomba_agua eixo_bomba_agua',t:'Olhe o furo embaixo da bomba. Líquido escorrendo é selo gasto.',r:'A bomba troca inteira.'},
  {n:'Aletas limpas',pratica:true,so:'100 110 125 150 ks 160 2008 2009',ids:'cilindro cabecote',t:'Veja se há barro ou óleo entre as aletas do cilindro.',r:'Com as aletas cobertas, o motor não solta o calor.'},
  {n:'Embreagem patinando',ids:'disco1 separador1 mola_emb1',t:'Veja se o motor sobe de giro sem a moto acompanhar.',r:'A embreagem patinando esquenta o motor.'},
  {n:'Mistura pobre',so:'ks',ids:'gicleur_principal valvula_boia boia isolador bracadeira',t:'Veja se os giclês estão livres, se a boia não prende e se não entra ar pelo isolador. O nível certo da boia desta moto não está confirmado.',r:'Pouca gasolina para o ar que entra.'},
  {n:'Mistura pobre',so:'2009',ids:'gicleur_principal valvula_boia boia isolador bracadeira oring_isolador',t:'Confira os giclês, o nível da boia (13,8 mm) e a entrada falsa de ar.',r:'Pouca gasolina para o ar que entra.'},
  {n:'Mistura pobre',so:'2008',ids:'gicleur_principal valvula_boia boia isolador oring_carburador',t:'Confira os giclês, o nível da boia (14 mm) e a entrada falsa de ar.',r:'Pouca gasolina para o ar que entra.'},
  {n:'Mistura pobre',so:'100',ids:'gicleur_principal valvula_boia isolador coletor',t:'Confira os giclês, o nível da boia (10,7 mm) e a entrada falsa de ar.',r:'Pouca gasolina para o ar que entra.'},
  carvao,
  {n:'Pistão e cilindro',ids:'pistao cilindro anel1',t:'Meça a folga e procure riscos.',r:'Pistão ou cilindro gasto.'}]},

{id:'fumaca-azul',g:'Fumaça e óleo',n:'Fumaça azul ou baixando óleo',foto:'anel1',t:'Fumaça azulada é óleo queimando dentro do cilindro. A leitura pela cor vem da prática de oficina.',testes:[
  {n:'Vazamento por fora',ids:'junta_tampa junta_cilindro junta_dir junta_esq bujao_dreno retentor_saida retentor_pedal',t:'Limpe o motor, ande um pouco e procure óleo nas juntas, no bujão e nos retentores.',r:'O óleo pode estar vazando, e não queimando.'},
  {n:'Óleo na tampa do cabeçote',so:'2009',ids:'tampa_cabecote junta_tampa coxim1 coxim2',t:'Tire a tampa. Procure trinca ou batida no canal da junta e veja se a junta está inteira.',r:'Junta ou tampa marcada. Se vazava, troque sempre as duas borrachas dos parafusos, código 90543-KRM-840: as melhoradas têm uma marca branca. Aperto de 10 N.m. É o boletim BT 001-10 da Honda.'},
  {n:'Quando a fumaça aparece',pratica:true,ids:'retentor_adm guia_val_adm anel1',t:'Só na primeira partida do dia aponta para os retentores de válvula. Acelerando, o tempo todo, aponta para os anéis.',r:'É uma pista, não uma certeza: confirme nos testes seguintes.'},
  {n:'Teste com óleo na compressão',ids:'anel1 pistao cilindro',t:'Meça a compressão ({compressao}). Pingue óleo no cilindro e meça de novo.',r:'Se subiu, são os anéis, o pistão ou o cilindro.'},
  {n:'Retentores e guias de válvula',ids:'retentor_adm guia_val_adm valvula_adm valvula_esc',t:'Tire o cabeçote e veja a folga das válvulas nas guias.',r:'Retentor ressecado ou guia gasta deixa o óleo descer.'},
  {n:'Anéis, pistão e cilindro',ids:'anel1 pistao cilindro',t:'Tire o cilindro. Procure riscos e confira a posição dos anéis.',r:'Anéis gastos ou montados errado, ou cilindro riscado.'}]},
{id:'fumaca-preta',g:'Fumaça e óleo',n:'Fumaça preta ou gastando muito',foto:'inicio-injecao',t:'Fumaça preta é combustível sobrando: a mistura está rica. A leitura pela cor vem da prática de oficina.',testes:[
  filtroAr,
  {n:'Afogador',so:CARB,ids:'afogador alavanca_afogador',t:'Veja se o afogador volta todo.',r:'Afogador preso ligado.'},
  {n:'Boia e válvula da boia',so:'ks',ids:'boia valvula_boia cuba',t:'Veja se há gasolina dentro da boia e se a ponta da válvula está gasta ou suja. O nível certo desta moto não está confirmado.',r:'Nível alto ou válvula que não veda. A boia não tem ajuste: troque a peça.'},
  {n:'Boia e válvula da boia',so:'2009',ids:'boia valvula_boia cuba',t:'Meça o nível da boia: 13,8 mm.',r:'Nível alto ou válvula que não veda. A boia não tem ajuste: troque a peça.'},
  {n:'Boia e válvula da boia',so:'2008',ids:'boia valvula_boia cuba',t:'Meça o nível da boia: 14 mm.',r:'Nível alto ou válvula que não veda. A boia não tem ajuste: troque a peça.'},
  {n:'Boia e válvula da boia',so:'100',ids:'boia valvula_boia cuba',t:'Meça o nível da boia: 10,7 mm.',r:'Nível alto ou válvula que não veda. O nível desta boia não tem ajuste: troque a peça.'},
  {n:'Giclês de ar',so:CARB,ids:'carburador gicleur_principal gicleur_lenta',t:'Limpe as passagens de ar do carburador.',r:'Passagem de ar entupida.'},
  luz,
  {n:'Bico injetor',so:INJ,ids:'injetor bi_corpo',t:'Veja se o bico pinga com a moto desligada. Resistência a 20 °C: {injetor}.',r:'Bico que não fecha direito.'},
  {n:'Pressão do combustível',so:INJ,fora:true,ids:'injetor bi_corpo',t:'Meça a pressão ou a vazão da bomba. {bomba}',r:'Regulador de pressão, que faz parte da bomba.'},
  {n:'Sensores da admissão',so:'125 150 160',ids:'tb_sensores unidade_sensores',t:'Confira no scanner a leitura do sensor de pressão (MAP).',r:'Leitura errada faz o módulo mandar combustível demais.'},
  vela]},

{id:'barulho-em-cima',g:'Barulho',n:'Barulho na parte de cima',foto:'corrente balancim_adm',t:'Encoste o estetoscópio no cabeçote para localizar.',testes:[
  regula,
  {n:'Corrente e tensor',so:'100 110 125 150 ks 160 2009 1000',ids:'corrente tensor acionador_tensor rolete_tensor braco_tensor haste_tensor mola_tensor embolo_tensor guia guia_corrente rolete_guia',t:'Veja se a corrente de comando está frouxa e se o tensor empurra.',r:'Corrente alongada, tensor travado ou guia gasta.'},
  {n:'Varetas e braços',so:'2008',ids:'haste_adm haste_esc braco_osc_adm braco_osc_esc eixo_osc',t:'Role as varetas em uma mesa plana. Olhe as pontas e a pista dos braços.',r:'Vareta torta, ponta gasta ou braço marcado.'},
  {n:'Balancins e eixos',ids:'balancim_adm balancim_esc eixo_bal_adm eixo_bal_esc rolete_adm',t:'Procure folga e marcas nos balancins.',r:'Balancim ou eixo gasto.'},
  {n:'Comando e engrenagem',so:'100 110 125 150 ks 160 2009 1000',ids:'comando coroa mancal_comando_a rol_cam0 rol_cam1',t:'Olhe os ressaltos do comando, os rolamentos e os dentes da engrenagem.',r:'Comando, rolamento ou engrenagem gasto.'},
  {n:'Comando e engrenagem',so:'2008',ids:'comando coroa eixo_comando',t:'Olhe o ressalto do comando, o furo dele, o eixo e os dentes das engrenagens. Neste motor o comando gira direto no eixo, sem rolamento.',r:'Ressalto, eixo ou engrenagem gasto.'},
  {n:'Válvulas e molas',ids:'valvula_adm valvula_esc mola_adm1',t:'Veja se alguma válvula prende ou se há mola quebrada.',r:'Válvula presa, mola quebrada ou sede gasta.'},
  {n:'Pistão e pino',ids:'pistao pino anel1 cilindro',t:'Se o som vem do meio do cilindro, meça o pistão, o pino e o cilindro.',r:'Pistão, pino ou cilindro com folga.'}]},
{id:'barulho-embaixo',g:'Barulho',n:'Barulho na parte de baixo',foto:'virabrequim',t:'Encoste o estetoscópio na carcaça e compare os dois lados.',testes:[
  {n:'Nível do óleo',ids:'medidor_oleo vareta_oleo tela_oleo',t:'Antes de abrir o motor, confira o nível e a cor do óleo.',r:'Pouco óleo faz barulho e gasta tudo.',pratica:true},
  {n:'Biela',ids:'biela',t:'Meça a folga da biela no virabrequim e no pino do pistão.',r:(window.MOTO.id==='1000'?'Bronzina':'Rolamento')+' da biela gast'+(window.MOTO.id==='1000'?'a':'o')+'. Costuma bater mais forte ao acelerar.'},
  {n:'Bronzinas',so:'1000',ids:'bronzina1 bronzina_biela virabrequim',t:'Meça a pressão do óleo: 614 kPa a 5.000 rpm, com o óleo a 80 °C.',r:'Pressão baixa e batida forte apontam para bronzina gasta.'},
  {n:'Rolamentos do virabrequim',so:'100 110 125 150 ks 160 2008 2009',ids:'rol_vira0 rol_vira1 virabrequim',t:'Gire o virabrequim com a mão e sinta se arranha ou tem folga.',r:'Rolamento gasto.'},
  {n:'Rolamentos do balanceiro',so:'150 ks 160 1000',ids:'rol_bal0 rol_bal1 balanceiro balanceiro_tras rol_bal_tras',t:'Gire o eixo do balanceiro com a mão e sinta se arranha.',r:'Rolamento do balanceiro gasto.'},
  {n:'Câmbio',ids:'rol_prim_d rol_prim_e rol_sec_d rol_sec_e eixo_primario eixo_secundario',t:'Veja se o som muda de uma marcha para outra. Procure dentes marcados.',r:'Engrenagem ou rolamento do câmbio gasto.'}]},

{id:'embreagem-patina',g:'Embreagem e câmbio',n:'Embreagem patina',foto:'disco1',t:'O motor sobe de giro e a moto não acompanha.',testes:[
  ajusteManete,ajusteBiz,
  {n:'Óleo certo',ids:'medidor_oleo vareta_oleo bujao_dreno',t:'Veja se o óleo tem aditivo ou é óleo de carro.',r:'Óleo com aditivo, molibdênio ou grafite faz os discos escorregarem.'},
  {n:'Acionamento preso',so:MANETE,ids:'braco_embreagem haste_acionador came_embreagem receptor_embreagem placa_acionador',t:'Solte a manete e veja se o braço da embreagem volta todo.',r:'Acionamento travado: a embreagem não fecha.'},
  {n:'Embreagem centrífuga',so:'125',ids:'contrapesos molas_centrifuga carcaca_centrifuga campana',t:'Meça a lona dos contrapesos. Mínimo: 1,0 mm. Veja também a carcaça onde eles encostam.',r:'Lona ou carcaça gasta. Troque os contrapesos em conjunto.'},
  discos,
  {n:'Molas da embreagem',ids:'mola_emb1',t:'Meça o comprimento das molas soltas.',r:'Mola fraca aperta pouco os discos.'}]},
{id:'embreagem-nao-solta',g:'Embreagem e câmbio',n:'Embreagem não solta',foto:'plato',t:'A moto quer andar parada, ou a marcha arranha ao entrar.',testes:[
  ajusteManete,ajusteBiz,
  {n:'Nível do óleo',ids:'medidor_oleo vareta_oleo',t:'Confira se o óleo não passou do nível e se é o do manual: {oleo}.',r:'Óleo demais ou grosso faz os discos arrastarem.'},
  {n:'Contrapesos e molas',so:'125',ids:'contrapesos molas_centrifuga',t:'Com o motor em marcha lenta, os contrapesos precisam estar soltos.',r:'Mola dos contrapesos fraca ou contrapeso com defeito.'},
  {n:'Acionamento',ids:'placa_acionador haste_acionador receptor_embreagem braco_embreagem rol_6003 rol_embreagem acionador_esferas placa_came',t:'Veja se o acionamento empurra o platô por igual.',r:'Acionador ou rolamento com defeito.'},
  {n:'Separadores',ids:'separador1',t:'Apoie os separadores em uma mesa plana e veja se estão retos.',r:'Separador empenado.'},
  {n:'Porca do cubo',so:'160',ids:'porca_embreagem cubo_embreagem',t:'Confira se a porca do cubo está apertada.',r:'Porca frouxa.'}]},
{id:'marcha-dura',g:'Embreagem e câmbio',n:'Marcha dura de entrar',foto:'pedal',t:'O pedal fica pesado ou a marcha demora para entrar.',testes:[
  ajusteManete,ajusteBiz,
  {n:'Óleo do motor',ids:'medidor_oleo vareta_oleo',t:'Confira se o óleo é o do manual desta moto: {oleo}.',r:'Óleo grosso demais.'},
  seletor,posicionador,garfos,tambor]},
{id:'marcha-escapa',g:'Embreagem e câmbio',n:'Marcha escapa',foto:'garfo_c4 garfo_primario garfo_m',t:'A marcha entra e pula para fora sozinha, mais com carga.',testes:[
  posicionador,{...seletor,so:'160'},
  {n:'Encaixes das engrenagens',ids:'motora3 movida4 movida5 movida2 motora4 movida3',t:'Com o motor aberto, olhe os dentes de encaixe na lateral das engrenagens que deslizam.',r:'Cantos arredondados: a marcha não segura.'},
  garfos,tambor]},
{id:'luz-injecao',g:'Luz da injeção',so:INJ,n:'Luz da injeção acesa ou piscando',foto:'inicio-injecao',t:'Conte as piscadas e descubra qual peça testar.',testes:[]}];

/* ---------- Códigos da luz da injeção ----------
   so = motos em que o código existe no manual, e = o que o piloto sente, peca = teste da própria peça */
const conector=q=>({n:'Conector',t:'Com a chave desligada, solte e encaixe de novo o conector '+q+'. Procure pino torto ou oxidado.',r:'Mau contato. É o mais simples de resolver.'});
const fio={n:'Fiação',t:'Meça se há fio partido ou em curto entre o conector e o módulo.',r:'Fio partido, amassado ou descascado.'};
const modulo={n:'Módulo (ECM)',fora:true,t:'Só pense no módulo depois que todo o resto estiver bom. Apague o código e teste de novo.',r:'Se o mesmo código voltar, teste com outro módulo.'};
const c=(num,so,n,ids,e,q,peca)=>({num,so,n,ids,e,testes:[conector(q),fio,peca,modulo]});
const UNI='tb_sensores unidade_sensores', NORMAL='O motor funciona normalmente.', TROCA='Sensor com defeito. Ele faz parte da unidade de sensores, que troca inteira.';
window.DIAG_CODIGOS=[
 c(1,'1000','Sensor MAP, pressão do ar','sensor_map',NORMAL,'do sensor MAP',{n:'Sensor MAP',t:'Se a fiação está boa, teste com outro sensor.',r:'Sensor com defeito.'}),
 c(2,'1000','Sensor MAP, leitura parada','sensor_map',NORMAL,'do sensor MAP',{n:'Mangueira do sensor',t:'Veja se a mangueira do sensor está solta, dobrada ou furada.',r:'Mangueira solta ou sensor com defeito.'}),
 c(7,'1000','Sensor de temperatura do líquido (ECT)','sensor_temperatura','Custa a pegar com o motor frio.','do sensor',{n:'Sensor ECT',t:'Meça a resistência. A 40 °C, o certo é de 1,0 a 1,3 kΩ.',r:'Sensor com defeito.'}),
 c(8,'1000','Sensor TP, posição do acelerador','corpo_acelerador borboleta','A aceleração fica fraca.','do sensor TP',{n:'Sensor TP',t:'Abra o acelerador devagar. A tensão do sinal deve subir sem saltos.',r:'Sensor com defeito. Ele fica no corpo do acelerador.'}),
 c(9,'1000','Sensor IAT, temperatura do ar','',NORMAL,'do sensor',{n:'Sensor IAT',fora:true,t:'Meça a resistência. A 40 °C, o certo é de 1,0 a 1,3 kΩ.',r:'Sensor com defeito.'}),
 c(11,'1000','Sensor de velocidade (VS)','sensor_velocidade',NORMAL,'do sensor',{n:'Sensor de velocidade',t:'Se a fiação está boa, teste com outro sensor.',r:'Sensor com defeito.'}),
 c(12,'1000','Bico do cilindro 1, da esquerda','injetor','O motor não pega: o módulo desliga os bicos, a bomba e as bobinas.','do bico da esquerda',{n:'Bico injetor',t:'Meça a resistência do bico: {injetor}.',r:'Bico com a bobina queimada.'}),
 c(13,'1000','Bico do cilindro 2, da direita','injetor_2','O motor não pega: o módulo desliga os bicos, a bomba e as bobinas.','do bico da direita',{n:'Bico injetor',t:'Meça a resistência do bico: {injetor}.',r:'Bico com a bobina queimada.'}),
 c(21,'1000','Sensor de oxigênio','',NORMAL,'do sensor',{n:'Sensor de oxigênio',fora:true,t:'Se a fiação está boa, teste com outro sensor, apague o código e ande com a moto.',r:'Sensor com defeito.'}),
 c(23,'1000','Aquecedor do sensor de oxigênio','',NORMAL,'do sensor',{n:'Sensor de oxigênio',fora:true,t:'O aquecedor fica dentro do sensor. Meça a resistência: de 6,7 a 10,5 Ω.',r:'Aquecedor queimado: troca o sensor.'}),
 c(29,'1000','IACV, o ar da marcha lenta','','Morre, custa a pegar e a marcha lenta oscila.','da IACV',{n:'IACV',fora:true,t:'Meça a resistência das bobinas. A 25 °C, o certo é de 99 a 121 Ω.',r:'IACV presa ou queimada.'}),
 {num:33,so:'1000',n:'Memória do módulo',ids:'',e:'Funciona normal, mas o módulo não guarda os códigos de falha.',testes:[{n:'Apagar e ler de novo',fora:true,t:'Apague o código e leia outra vez.',r:'Se o código não voltar, a falha era passageira.'},{n:'Módulo (ECM)',fora:true,t:'Se o 33 voltar, o defeito está na memória do módulo.',r:'Troca o módulo.'}]},
 c(41,'1000','Sensor de posição de marcha','contato_marcha capa_sensor_marcha','Funciona normal, mas o controle de tração (HSTC) para.','do sensor de marcha',{n:'Sensor de marcha',t:'Se a fiação está boa, teste com outro sensor.',r:'Sensor com defeito.'}),
 c(54,'1000','Sensor de inclinação da moto','',NORMAL,'do sensor de inclinação',{n:'Sensor de inclinação',fora:true,t:'Ele fica no chassi e desliga o motor se a moto cair. Confira se está bem preso.',r:'Sensor solto ou com defeito.'}),
 c(66,'1000','Sensor de velocidade da roda traseira','',NORMAL,'do sensor da roda traseira',{n:'Sensor da roda traseira',fora:true,t:'Se a fiação está boa, teste com outro sensor, apague o código e ande com a moto.',r:'Sensor com defeito.'}),
 c(67,'1000','Sensor de velocidade da roda dianteira','',NORMAL,'do sensor da roda dianteira',{n:'Sensor da roda dianteira',fora:true,t:'Se a fiação está boa, teste com outro sensor, apague o código e ande com a moto.',r:'Sensor com defeito.'}),
 c(71,'1000','Sensor TP 1, posição da borboleta','unidade_tbw corpo_acelerador','A moto não passa de cerca de 120 km/h e o controle de tração (HSTC) para.','da unidade do acelerador eletrônico',{n:'Sensor TP 1',t:'Leia o sensor no scanner e abra a borboleta devagar. O valor deve subir sem saltos.',r:'O sensor não é vendido separado: o manual manda trocar o corpo do acelerador com a unidade eletrônica.'}),
 c(72,'1000','Sensor TP 2, posição da borboleta','unidade_tbw corpo_acelerador','A moto não passa de cerca de 120 km/h e o controle de tração (HSTC) para.','da unidade do acelerador eletrônico',{n:'Sensor TP 2',t:'Leia o sensor no scanner e abra a borboleta devagar. O valor deve subir sem saltos.',r:'O sensor não é vendido separado: o manual manda trocar o corpo do acelerador com a unidade eletrônica.'}),
 c(73,'1000','Diferença entre os sensores TP 1 e TP 2','unidade_tbw corpo_acelerador','O motor fica só na marcha lenta e o controle de tração (HSTC) para.','da unidade do acelerador eletrônico',{n:'Sensores TP',t:'Veja se os fios dos dois sensores não estão em curto um com o outro.',r:'O sensor não é vendido separado: o manual manda trocar o corpo do acelerador com a unidade eletrônica.'}),
 c(74,'1000','Sensor da manopla do acelerador, APS 1','','O motor fica só na marcha lenta e o controle de tração (HSTC) para.','do sensor da manopla',{n:'Sensor da manopla',fora:true,t:'Ele lê quanto a manopla girou. Confira a alimentação, perto de 5 V.',r:'Sensor da manopla com defeito. Troque o sensor.'}),
 c(75,'1000','Sensor da manopla do acelerador, APS 2','','O motor fica só na marcha lenta e o controle de tração (HSTC) para.','do sensor da manopla',{n:'Sensor da manopla',fora:true,t:'Ele lê quanto a manopla girou. Confira a alimentação, perto de 5 V.',r:'Sensor da manopla com defeito. Troque o sensor.'}),
 c(76,'1000','Diferença entre os sensores APS 1 e APS 2','','O motor fica só na marcha lenta e o controle de tração (HSTC) para.','do sensor da manopla',{n:'Sensor da manopla',fora:true,t:'Veja se os fios dos dois sinais não estão em curto um com o outro.',r:'Sensor da manopla com defeito. Troque o sensor.'}),
 c(77,'1000','Mola de retorno do acelerador eletrônico','corpo_acelerador borboleta','A moto não passa de cerca de 120 km/h e o controle de tração (HSTC) para.','da unidade do acelerador eletrônico',{n:'Mola de retorno',t:'Tire o corpo do acelerador, abra a borboleta com o dedo e solte. Ela tem que voltar sozinha.',r:'A mola não é vendida separada: troca o corpo do acelerador com a unidade eletrônica.'}),
 c(78,'1000','Motor do acelerador eletrônico','unidade_tbw corpo_acelerador','O motor fica só na marcha lenta e o controle de tração (HSTC) para.','da unidade do acelerador eletrônico',{n:'Motor da borboleta',t:'Se a fiação está boa, o defeito é no motor que abre a borboleta.',r:'O motor não é vendido separado: troca o corpo do acelerador com a unidade eletrônica.'}),
 c(79,'1000','Controle do acelerador eletrônico','unidade_tbw corpo_acelerador',NORMAL,'da unidade do acelerador eletrônico',{n:'Unidade do acelerador',t:'Se a fiação está boa, teste com outro corpo do acelerador.',r:'Unidade com defeito.'}),
 c(85,'1000','Relé do acelerador eletrônico','','Depende do código do scanner. Com 85-1 a moto não passa de cerca de 120 km/h. Com 85-2 o motor fica só na marcha lenta.','do relé',{n:'Relé',fora:true,t:'Se a fiação está boa, teste com outro relé.',r:'Relé com defeito.'}),
 c(88,'1000','Válvula de purga (EVAP)','',NORMAL,'da válvula de purga',{n:'Válvula de purga',fora:true,t:'Ela leva o vapor do tanque para o motor. Meça a resistência: a 20 °C, o certo é de 30 a 34 Ω.',r:'Válvula com defeito.'}),
 c(89,'1000','Válvula solenoide do PAIR','',NORMAL,'da válvula solenoide',{n:'Válvula solenoide',fora:true,t:'Ela controla o ar que entra no escape. Meça a resistência: a 20 °C, o certo é de 24 a 28 Ω.',r:'Válvula com defeito.'}),
 c(91,'1000','Bobina principal do cilindro 1, da esquerda','cachimbo vela','O módulo desliga essa bobina e o bico do cilindro 1.','da bobina',{n:'Bobina de ignição',fora:true,t:'Dê partida e meça o pico de tensão no primário da bobina: 100 V no mínimo.',r:'Bobina com defeito.'}),
 c(92,'1000','Bobina principal do cilindro 2, da direita','cachimbo_2 vela_2','O módulo desliga essa bobina e o bico do cilindro 2.','da bobina',{n:'Bobina de ignição',fora:true,t:'Dê partida e meça o pico de tensão no primário da bobina: 100 V no mínimo.',r:'Bobina com defeito.'}),
 c(93,'1000','Bobina secundária do cilindro 1, da esquerda','cachimbo_lateral vela_lateral','O módulo desliga essa bobina e o bico do cilindro 1.','da bobina',{n:'Bobina de ignição',fora:true,t:'Dê partida e meça o pico de tensão no primário da bobina: 100 V no mínimo.',r:'Bobina com defeito.'}),
 c(94,'1000','Bobina secundária do cilindro 2, da direita','cachimbo_lateral_2 vela_lateral_2','O módulo desliga essa bobina e o bico do cilindro 2.','da bobina',{n:'Bobina de ignição',fora:true,t:'Dê partida e meça o pico de tensão no primário da bobina: 100 V no mínimo.',r:'Bobina com defeito.'}),
 c(103,'1000','Comunicação entre o módulo e o painel','','Funciona normal, mas o controle de tração (HSTC) para.','do painel',{n:'Painel',fora:true,t:'Se a fiação está boa, teste com outro painel e leia o código de novo.',r:'Painel com defeito.'}),
 c(107,'1000','Sensor do curso do eixo seletor','','Funciona normal, mas o seletor rápido (opcional) não funciona.','do sensor do curso',{n:'Sensor do curso',fora:true,t:'Se a fiação está boa, teste com outro sensor.',r:'Sensor com defeito.'}),
 c(108,'1000','Interruptor do eixo seletor','interruptor_eixo','Funciona normal, mas o seletor rápido (opcional) não funciona.','do interruptor',{n:'Interruptor do eixo seletor',t:'Se a fiação está boa, teste com outro interruptor.',r:'Interruptor com defeito. Na troca, ponha arruela nova.'}),
 c(113,'1000','Interruptor da embreagem','','Funciona normal, mas o seletor rápido (opcional) não funciona.','do interruptor da embreagem',{n:'Interruptor da embreagem',fora:true,t:'Se a fiação está boa, teste com outro interruptor.',r:'Interruptor com defeito.'}),
 c(1,'125 150 160','Sensor MAP, pressão do ar',UNI,NORMAL,'da unidade de sensores',{n:'Sensor MAP',t:'Confira a alimentação da unidade: de 4,75 a 5,25 V.',r:TROCA}),
 c(7,'110 125 150 160','Sensor de temperatura do óleo (EOT)','sensor_temperatura','Custa a pegar com o motor frio.','do sensor',{n:'Sensor EOT',t:'Com o motor frio, solte o conector e meça a resistência. {eot}',r:'Sensor com defeito.'}),
 c(8,'125 150 160','Sensor TP, posição do acelerador',UNI,'A aceleração fica fraca.','da unidade de sensores',{n:'Sensor TP',t:'Abra o acelerador devagar. A tensão do sinal deve subir sem saltos.',r:TROCA}),
 c(8,'110','Sensor TP, posição do acelerador','sensor_tp','A aceleração fica fraca.','do sensor',{n:'Sensor TP',t:'Abra o acelerador devagar. A tensão do sinal deve subir sem saltos.',r:'Sensor com defeito. O manual manda trocar o corpo do acelerador.'}),
 c(9,'125 150 160','Sensor IAT, temperatura do ar',UNI,NORMAL,'da unidade de sensores',{n:'Sensor IAT',t:'Compare a temperatura do ar que o scanner mostra com a do dia. {iat}',r:TROCA}),
 c(12,'110 125 150 160','Bico injetor','injetor bi_corpo','O motor não pega: o módulo desliga o bico, a bomba e a bobina.','do bico',{n:'Bico injetor',t:'Meça a resistência do bico: {injetor}.',r:'Bico com a bobina queimada.'}),
 c(19,'160','Sensor de pulso do virabrequim (CKP)','sensor_pulso rotor','O motor para ou não pega.','do sensor, no lado esquerdo do motor',{n:'Sensor CKP',t:'Dê partida e meça o pico de tensão do sensor: 0,7 V no mínimo.',r:'Sensor com defeito.'}),
 c(21,'110 125 150 160','Sensor de oxigênio','sensor_o2 sensor_oxigenio',NORMAL,'do sensor',{n:'Sensor de oxigênio',t:'Se a fiação está boa, teste com outro sensor, apague o código e ande com a moto.',r:'Sensor com defeito.'}),
 c(23,'150 160','Aquecedor do sensor de oxigênio','sensor_o2',NORMAL,'do sensor',{n:'Sensor de oxigênio',t:'O aquecedor fica dentro do sensor. Teste com outro sensor.',r:'Aquecedor queimado: troca o sensor.'}),
 c(29,'150 160','IACV, o ar da marcha lenta','tb_iacv','Morre, custa a pegar e a marcha lenta oscila.','da IACV',{n:'IACV',t:'Meça a resistência das bobinas. A 25 °C, o certo é de 110 a 150 Ω.',r:'IACV presa ou queimada.'}),
 {num:33,so:'110 160',n:'Memória do módulo',ids:'',e:'Morre, custa a pegar e a marcha lenta oscila.',testes:[{n:'Apagar e ler de novo',fora:true,t:'Apague o código e leia outra vez.',r:'Se o código não voltar, a falha era passageira.'},{n:'Módulo (ECM)',fora:true,t:'Se o 33 voltar, o defeito está na memória do módulo.',r:'Troca o módulo.'}]},
 c(54,'110 125 150 160','Sensor de inclinação da moto','',NORMAL,'do sensor de inclinação',{n:'Sensor de inclinação',fora:true,t:'Ele fica no chassi e desliga o motor se a moto cair. Confira a alimentação, perto de 5 V, e a posição do sensor.',r:'Sensor solto ou com defeito.'}),
 c(88,'160','Válvula de purga (EVAP)','',NORMAL,'da válvula de purga',{n:'Válvula de purga',fora:true,t:'Ela leva o vapor do tanque para o motor. Se a fiação está boa, teste com outra válvula.',r:'Válvula com defeito.'}),
 c(91,'160','Bobina de ignição','vela','O motor não pega: o módulo desliga o bico e a bobina.','da bobina',{n:'Bobina de ignição',fora:true,t:'Dê partida e meça o pico de tensão no primário da bobina: 100 V no mínimo.',r:'Bobina com defeito.'})];
// O que o manual diz só de uma moto.
window.DIAG_NOTAS={'150/23':'Este código só existe na Bros 150 Mix.','125/54':'No manual da Biz, este defeito pode desligar o bico, a bomba e a bobina.','160/54':'A função que desliga o motor na queda deixa de trabalhar.','1000/8':'Este código só existe nas motos até 2018 no Brasil. Nas mais novas, veja do 71 ao 73.','1000/29':'Este código só existe nas motos até 2018 no Brasil. Nas mais novas, veja do 71 ao 79.','1000/41':'Só nas versões com acelerador eletrônico, depois de 2018 no Brasil.','1000/54':'A função que desliga o motor na queda deixa de trabalhar.'};
})();
