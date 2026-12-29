/* Como a Bros 160 aparece na tela. pecas.json vem do gerador do 3D e tem todas as peças; aqui elas são reunidas nas que levam número, e cada parte ganha a sua arrumação.
   de = peças de pecas.json que formam a linha da lista (a primeira dá o código e os dados).
   sai = para onde vai, em mm. Pode ser poe:{s,y}: o lugar na tela, s para a direita e y de altura, no plano r (o lado direito de quem olha) a partir de o.
   solta = distância a mais de uma das peças reunidas, para ela aparecer separada. */
const L=(k,q)=>z=>[Math.round(k*Math.abs(z)),Math.round(q*Math.abs(z)),z],frente=L(-.42,.26),tras=L(.44,.17);
const eixo=z=>[0,0,z];
export default {
partes:[
{id:'freio-dianteiro',resumo:'Disco, pastilhas, pinça e manete',de:'freio_dianteiro',vista:[1.05,.52,-1.4],r:[-.8,-.6],o:[1356,-54],pecas:[
  {id:'manete',grupo:'No guidão',fileira:2,de:['manete'],poe:{s:-5,y:585},vira:53},
  {id:'cilindro-mestre',grupo:'No guidão',fileira:2,de:['mestre','tampa_mestre','diafragma','suporte_mestre','coifa_mestre','trava_mestre','embolo_mestre','mola_mestre','paraf_oco_mestre'],poe:{s:165,y:590}},
  {id:'mangueira',grupo:'No guidão',fileira:2,de:['flexivel'],pontas:['cilindro-mestre','pinca'],puxa:[[-150,45,-112],[-60,190,-60]]},
  {id:'mangueira-cbs',grupo:'No guidão',fileira:2,de:['flexivel_cbs'],pontas:[null,'pinca'],comeco:{s:640,y:560},puxa:[[-30,-90,-20],[-120,40,-110]]},
  {id:'disco',grupo:'Na roda',de:['disco'],sai:[0,0,0]},
  {id:'parafusos-disco',grupo:'Na roda',de:['paraf_disco'],sai:eixo(-95)},
  {id:'pastilha-dentro',grupo:'Na roda',de:['pastilha_dentro'],poe:{s:-108,y:450}},
  {id:'pastilha-fora',grupo:'Na roda',de:['pastilha_fora','mola_pastilha'],sai:frente(-130),solta:{mola_pastilha:[0,38,0]}},
  {id:'suporte-pinca',grupo:'Na roda',de:['suporte_pinca','paraf_pinca'],sai:frente(-200),solta:{paraf_pinca:[-14,8,-38]}},
  {id:'embolos',grupo:'Na roda',de:['embolo','guarda_po','vedador'],sai:frente(-268),solta:{guarda_po:[-11,7,-26],vedador:[-20,12,-48]}},
  {id:'pinca',grupo:'Na roda',de:['pinca','sangrador','tampa_sangrador','coifa_pinca','paraf_oco','arruela_oco'],sai:frente(-375)},
  {id:'pino-pastilhas',grupo:'Na roda',de:['pino_pastilha','anel_pino'],sai:frente(-462)}]},
{id:'freio-traseiro',resumo:'Disco, pastilhas, pinça e pedal',de:'freio_traseiro',vista:[-1.05,.52,1.4],r:[.8,.6],o:[0,60],pecas:[
  {id:'pedal',grupo:'No pedal',fileira:2,de:['pedal'],poe:{s:35,y:592}},
  {id:'interruptor',grupo:'No pedal',fileira:2,de:['interruptor'],poe:{s:118,y:750}},
  {id:'cilindro-mestre',grupo:'No pedal',fileira:2,de:['mestre','mola_mestre','embolo_mestre','haste','fole','paraf_mestre'],poe:{s:215,y:600}},
  {id:'reservatorio',grupo:'No pedal',fileira:2,de:['reservatorio'],poe:{s:300,y:690}},
  {id:'valvula-cbs',grupo:'No pedal',fileira:2,de:['pcv','suporte_pcv'],poe:{s:400,y:650}},
  {id:'mangueira-reservatorio',grupo:'No pedal',fileira:2,de:['mangueira_reservatorio'],pontas:['reservatorio','cilindro-mestre'],puxa:[[0,-40,0],[20,-60,15]]},
  {id:'mangueira-mestre',grupo:'No pedal',fileira:2,de:['flexivel_mestre'],pontas:['cilindro-mestre','valvula-cbs'],puxa:[[0,60,0],[-40,40,-30]]},
  {id:'mangueira',grupo:'No pedal',fileira:2,de:['flexivel'],pontas:['valvula-cbs','pinca'],puxa:[[60,-20,45],[60,90,45]]},
  {id:'disco',grupo:'Na roda',de:['disco'],sai:[0,0,0]},
  {id:'parafusos-disco',grupo:'Na roda',de:['paraf_disco'],sai:eixo(95)},
  {id:'pastilha-dentro',grupo:'Na roda',de:['pastilha_dentro'],poe:{s:-100,y:436}},
  {id:'pastilha-fora',grupo:'Na roda',de:['pastilha_fora','mola_pastilha'],sai:tras(135),solta:{mola_pastilha:[0,34,0]}},
  {id:'suporte-pinca',grupo:'Na roda',de:['suporte_pinca'],sai:tras(210)},
  {id:'embolos',grupo:'Na roda',de:['embolo','guarda_po','vedador'],sai:tras(290),solta:{guarda_po:[11,4,26],vedador:[20,8,48]}},
  {id:'pinca',grupo:'Na roda',de:['pinca','sangrador','coifa_pinca','paraf_oco_pinca'],sai:tras(405)},
  {id:'pino-pastilhas',grupo:'Na roda',de:['pino_pastilha'],sai:tras(510)}]},
{id:'relacao',resumo:'Corrente, coroa e pinhão',de:'relacao',vista:[.45,.44,-1],pecas:[
  {id:'corrente',de:['corrente']},{id:'emenda',de:['emenda']},{id:'pinhao',de:['pinhao']},{id:'trava-pinhao',de:['placa_pinhao','paraf_placa']},{id:'coroa',de:['coroa']},{id:'parafusos-coroa',de:['paraf_coroa'],sai:eixo(-215)},
  {id:'capa',de:['capa']},{id:'guia',de:['guia']},{id:'deslizador',de:['deslizador']},{id:'rolete',de:['rolete']}]},
{id:'direcao',resumo:'Caixa de direção, guarda-pós e mesas',de:'direcao',fundo:['r_caixa_quadro'],pecas:[
  ...['bujao','porca','mesa_cima','porca_ajuste','guarda_po_cima','pista_coluna_cima','esferas_cima','pista_quadro_cima'].map(d=>({id:d.replace(/_/g,'-'),grupo:'Em cima',de:[d]})),
  ...['pista_quadro_baixo','esferas_baixo','pista_coluna_baixo','guarda_po_baixo','mesa_baixo'].map(d=>({id:d.replace(/_/g,'-'),grupo:'Embaixo',de:[d],/* de cima numa coluna, de baixo noutra: em pé, uma embaixo da outra, as peças ficam pequenas demais */soma:[125,285,0]}))]},
{id:'suspensao-dianteira',resumo:'Bengalas, molas e retentores',de:'suspensao_dianteira',/* a bengala esquerda não é peça de clicar */gemea:[/_d$/,'_e'],fundo:['r_mesa_cima','r_mesa_baixo','r_coluna_direcao'],pecas:[
  {id:'bujao',de:['bujao']},{id:'mola',de:['mola']},{id:'tubo',de:['tubo']},{id:'haste',de:['pistao','mola_retorno','trava_oleo']},{id:'guarda-po',de:['guarda_po']},{id:'retentor',de:['retentor','trava','arruela']},{id:'canela',de:['canela','paraf_fundo']}]},
{id:'suspensao-traseira',resumo:'Balança e amortecedor',de:'suspensao_traseira',pecas:[
  {id:'amortecedor',de:['amortecedor']},{id:'parafusos-amortecedor',de:['paraf_cima','paraf_baixo']},{id:'rolamento-amortecedor',de:['bucha_amortecedor']},{id:'balanca',de:['balanca']},{id:'eixo-balanca',de:['eixo_balanca']},{id:'porca-balanca',de:['porca_balanca']},{id:'bucha-balanca',de:['bucha_balanca']},{id:'rolamentos-balanca',de:['rolamento_balanca']},{id:'vedadores-balanca',de:['vedador_balanca']},{id:'esticadores',de:['esticador','tampa_balanca']}]},
...[['roda-dianteira','roda_dianteira',[1.25,.36,.85],-1],['roda-traseira','roda_traseira',[-1.25,.36,-.85],1]].map(([id,de,vista,q])=>({id,resumo:'Pneu, aro, raios e rolamentos',de,vista,pecas:[
  {id:'pneu',numero:'borda',de:['pneu'],sai:eixo(520*q)},{id:'camara',de:['camara'],sai:eixo(375*q)},{id:'fita',de:['fita'],sai:eixo(255*q)},{id:'aro',de:['aro'],sai:eixo(140*q)},{id:'raios',de:['raios'],sai:[0,0,0]},{id:'cubo',de:['cubo'],sai:eixo(-140*q)},
  {id:'espacador',de:['espacador'],sai:eixo(-215*q)},{id:'rolamentos',de:['rolamento'],sai:eixo(-275*q)},{id:'retentores',de:['retentor'],sai:eixo(-335*q)},/* o eixo sai por um lado e a porca pelo outro, depois do pneu: a cabeça dele não passa pelo cubo */{id:'buchas',de:['bucha'],sai:q<0?{r_bucha_diant_d:eixo(385),r_bucha_diant_e:eixo(-680)}:{r_colar_tras_d:eixo(680),r_colar_tras_e:eixo(-385)},dela:1},{id:'eixo',de:['eixo'],sai:eixo(-550*q)},{id:'porca',de:['porca'],sai:eixo(770*q)}]}))],
/* A aba Funcionando. folga = distância entre pastilha e disco com o freio solto, aumentada para dar para ver */
funciona:{
 'freio-dianteiro':{tipo:'freio',vista:[-1,.5,-1.2],vistaPerto:[-1,.16,.22],/* o pé do disco também cabe */ate:[[1356,201,-54]],r:[-.77,.64],o:[1356,-54],comandos:['manete','pedal'],grupo:'dianteiro',fora:-1,folga:6,/* manete e cilindro mestre andam e viram juntos, como na moto */lugar:{'cilindro-mestre':{s:45,y:590,vira:129},manete:{com:'cilindro-mestre'}},mangueiras:{mangueira:{puxa:[[-110,30,90],[-62,34,-100]]},'mangueira-cbs':{comeco:{p:[1105,560,-170]},puxa:[[-10,-120,0],[-70,35,-45]]}},fluido:{manete:'mangueira',pedal:'mangueira-cbs'},fantasma:['r_cubo_diant','r_canela_e'],
  /* o manete empurra os dois êmbolos das pontas, e o pedal só o do meio (suplemento 2018 a 2019, página 22-19) */empurra:{manete:['r_embolo_pinca1','r_embolo_pinca3'],pedal:['r_embolo_pinca2']},
  banho:[{so:'manete',raio:3.2,pontos:[[1220,328,-93],[1230,330,-93],[1240,330,-93],[1250.5,329,-92]]},{so:'manete',raio:3.2,pontos:[[1220,328,-93],[1229,310,-95],[1240,288,-95],[1259.5,276.5,-92]]},{so:'pedal',raio:3.2,pontos:[[1227,289,-93],[1234,294,-93],[1243,299,-93],[1251.5,302,-92]]},...[['manete',1250.5,329],['pedal',1251.5,302],['manete',1259.5,276.5]].map(([so,x,y])=>({so,raio:10.5,pontos:[[x,y,-94],[x,y,-92],[x,y,-89],[x,y,-87.5]]}))]},
 'freio-traseiro':{tipo:'freio',fora_de:['interruptor'],vista:[-.45,.32,1],vistaPerto:[-.35,1,.28],comandos:['pedal'],grupo:'traseiro',fora:1,folga:6,/* aqui tudo fica no lugar em que está na moto */lugar:{},mangueiras:{'mangueira-reservatorio':{},'mangueira-mestre':{},mangueira:{}},/* do cilindro mestre à PCV, e dela à pinça */fluido:{pedal:['mangueira-mestre','mangueira']},fantasma:['r_cubo_tras'],banho:[{raio:2.8,pontos:[[79.5,402.8,84],[70,398,89],[58,392,92],[45,386,93]]},{raio:15,pontos:[[45,386,96],[45,386,94],[45,386,92],[45,386,90.5]]}]},
 relacao:{tipo:'gira',vista:[.45,.3,-1],fora:['capa','guia','deslizador','rolete'],fantasma:['r_balanca','r_cubo_tras','r_aro_tras'],veloz:1},
 direcao:{tipo:'direcao',vista:[-.62,.3,.8],/* viram em branco transparente, para a caixa aparecer */sopro:['mesa-cima'],soproMalhas:['r_mesa_baixo','r_paraf_mesa_baixo','r_bujao_coluna'],foco:['r_caixa_quadro__corte','r_coluna_direcao','r_porca_ajuste','r_guarda_po_direcao_baixo__corte']},
 'suspensao-dianteira':{tipo:'buraco',vista:[.9,.16,1],com:['roda_dianteira'],fantasma:['r_mesa_cima','r_mesa_baixo','r_coluna_direcao'],vidro:['r_canela_d','r_tubo_bengala_d']},
 'suspensao-traseira':{tipo:'buraco',vista:[-.6,.35,1],com:['roda_traseira'],vidro:['r_amortecedor_corpo']},
 'roda-dianteira':{tipo:'gira',roda:'diant',fantasma:['r_canela_d','r_canela_e'],vista:[.75,.42,1],veloz:.8},
 'roda-traseira':{tipo:'gira',roda:'tras',fantasma:['r_balanca'],vista:[.75,.42,1],veloz:.8}}};
