/* Como as Pops aparecem na tela: as três têm as mesmas peças. O que cada campo quer dizer está em bros160/tela.mjs */
const eixo=z=>[0,0,z],na={grupo:'Na roda'};
/* a cabeça do eixo não passa pelo cubo: o eixo sai por um lado e a porca pelo outro, depois do pneu quando é o lado dele. Na frente o eixo entra pela esquerda; atrás, pelo lado da coroa */
const roda=(id,de,vista,q,rol)=>({id,resumo:'Pneu, aro, raios e rolamentos',de,vista,pecas:[
  {id:'pneu',numero:'borda',de:['pneu'],sai:eixo(620*q)},{id:'camara',de:['camara'],sai:eixo(430*q)},{id:'fita',de:['fita'],sai:eixo(290*q)},{id:'aro',de:['aro'],sai:eixo(150*q)},{id:'raios',de:['raios'],sai:[0,0,0]},{id:'cubo',de:['cubo'],sai:eixo(-170*q)},
  {id:'espacador',de:['espacador'],sai:eixo(-260*q)},...rol,{id:'retentores',de:['retentor'],sai:eixo(-410*q)},{id:'buchas',de:['bucha'],...q<0?{sai:eixo(490)}:{sai:{r_colar_tras_d:eixo(800),r_colar_tras_e:eixo(-490)},dela:1}},{id:'eixo',de:['eixo'],sai:eixo(q<0?-980:-700)},{id:'porca',de:['porca'],sai:eixo(q<0?650:930)}]});
export default {
partes:[
{id:'freio-dianteiro',resumo:'Tambor, sapatas, came e cabo',de:'freio_dianteiro',vista:[.75,.28,-.65],r:[-.65,-.75],o:[1234,0],pecas:[
  {id:'manete',grupo:'No guidão',fileira:2,de:['manete','suporte_manete'],poe:{s:10,y:500}},
  {id:'cabo',grupo:'No guidão',fileira:2,de:['cabo'],pontas:['braco','manete'],puxa:[[0,120,-60],[-60,60,-90]]},
  {id:'cubo',...na,de:['cubo'],sai:eixo(40)},
  {id:'tambor',...na,de:['tambor'],sai:eixo(-50)},
  {id:'sapatas',...na,de:['sapatas'],sai:eixo(-125)},
  {id:'molas-sapata',...na,de:['molas_sapata'],sai:eixo(-165)},
  {id:'came',...na,de:['came'],sai:eixo(-205)},
  {id:'engrenagem-veloc',...na,de:['engrenagem_veloc','retentor_espelho'],sai:eixo(-195),solta:{r_retentor_espelho:[0,0,25]}},
  {id:'espelho',...na,de:['espelho'],sai:eixo(-255)},
  {id:'mola-retorno',...na,de:['mola_retorno','feltro'],sai:eixo(-310),solta:{r_feltro_diant:[0,0,18]}},
  {id:'placa-indicadora',...na,de:['placa_indicadora'],sai:eixo(-335)},
  {id:'braco',...na,de:['braco','paraf_braco'],sai:eixo(-370),solta:{r_paraf_braco_freio_diant:[0,0,-30]}},
  {id:'porca-regulagem',...na,de:['porca_regulagem','pino_conexao','mola_cabo'],sai:[40,-20,-370],solta:{r_pino_conexao_diant:[-40,-25,0],r_mola_cabo_diant:[-60,-25,0]}}]},
{id:'freio-traseiro',resumo:'Tambor, sapatas, came e vareta',de:'freio_traseiro',vista:[-.75,.28,.65],r:[.65,.75],o:[0,0],pecas:[
  {id:'pedal',grupo:'No pedal',fileira:2,de:['pedal','trava_pedal','mola_pedal','eixo_pedal'],poe:{s:330,y:480}},
  {id:'vareta',grupo:'No pedal',fileira:2,de:['vareta','mola_vareta','cupilha_vareta'],poe:{s:90,y:430}},
  {id:'cubo',...na,de:['cubo'],sai:eixo(-40)},
  {id:'tambor',...na,de:['tambor'],sai:eixo(50)},
  {id:'sapatas',...na,de:['sapatas'],sai:eixo(125)},
  {id:'molas-sapata',...na,de:['molas_sapata'],sai:eixo(165)},
  {id:'came',...na,de:['came'],sai:eixo(205)},
  {id:'espelho',...na,de:['espelho'],sai:eixo(255)},
  {id:'feltro',...na,de:['feltro'],sai:eixo(300)},
  {id:'placa-indicadora',...na,de:['placa_indicadora'],sai:eixo(330)},
  {id:'braco',...na,de:['braco','paraf_braco'],sai:eixo(365),solta:{r_paraf_braco_freio_tras:[0,0,30]}},
  {id:'braco-limitador',...na,de:['braco_limitador','paraf_limitador'],sai:[0,-60,330],solta:{r_paraf_limitador:[0,0,40],r_cupilha_limitador:[0,0,60]}},
  {id:'porca-regulagem',...na,de:['porca_regulagem','pino_conexao'],sai:[-30,0,365],solta:{r_pino_conexao_tras:[30,0,0]}}]},
{id:'relacao',resumo:'Corrente, coroa e pinhão',de:'relacao',pecas:[...['corrente','emenda','coroa','porca_coroa','prisioneiro','pinhao','placa_pinhao','paraf_placa'].map(d=>({id:d.replace(/_/g,'-'),de:[d]})),/* sobe, para não tapar a corrente */{id:'capa',de:['capa'],sai:[0,190,0]}]},
{id:'direcao',resumo:'Caixa de direção, guarda-pó e mesa',de:'direcao',fundo:['r_caixa_quadro'],pecas:[
  {/* a 110i não tem */se:1,id:'anel',grupo:'Em cima',de:['anel']},{id:'porca',grupo:'Em cima',de:['porca'],so:['r_porca_coluna']},{id:'arruela',grupo:'Em cima',de:['porca'],so:['r_arruela_coluna'],limpo:1},
  ...['porca_ajuste','pista_coluna_cima','esferas_cima','pista_quadro_cima'].map(d=>({id:d.replace(/_/g,'-'),grupo:'Em cima',de:[d]})),
  ...['pista_quadro_baixo','esferas_baixo','pista_coluna_baixo','guarda_po_baixo','mesa_baixo'].map(d=>({id:d.replace(/_/g,'-'),grupo:'Embaixo',de:[d],soma:[125,285,0]}))]},
{id:'suspensao-dianteira',resumo:'Bengalas, molas e retentores',de:'suspensao_dianteira',gemea:[/_d$/,'_e'],fundo:['r_mesa_baixo','r_coluna_direcao'],pecas:[
  {id:'bujao',de:['bujao']},{id:'mola',de:['mola']},{id:'tubo',de:['tubo']},{id:'haste',de:['pistao','mola_retorno']},{id:'guarda-po',de:['guarda_po']},{id:'retentor',de:['retentor','trava','arruela']},{id:'canela',de:['canela','paraf_fundo']}]},
{id:'suspensao-traseira',resumo:'Dois amortecedores e balança',de:'suspensao_traseira',gemea:[/_d$/,'_e'],fundoGemea:1,pecas:[
  {id:'amortecedor',de:['amortecedor']},{id:'mola',de:['mola']},{id:'haste',de:['haste']},{id:'buchas-amortecedor',de:['bucha_amortecedor']},{id:'parafusos-amortecedor',de:['paraf_cima','paraf_baixo']},{id:'balanca',de:['balanca']},{id:'eixo-balanca',de:['eixo_balanca']},{id:'porca-balanca',de:['porca_balanca']},{id:'buchas-balanca',de:['bucha_balanca']},{id:'esticadores',de:['esticador']},{id:'parafuso-limitador',de:['paraf_limitador']}]},
roda('roda-dianteira','roda_dianteira',[1.25,.36,.85],-1,[{id:'rolamentos',de:['rolamento'],sai:eixo(340)}]),
/* atrás são dois tamanhos de rolamento, que se vendem separados */
roda('roda-traseira','roda_traseira',[-1.25,.36,-.85],1,[{id:'rolamentos',de:['rolamento'],so:['r_rolamento_tras_d','r_rolamento_tampa_tras_d','r_rolamento_tras_d2','r_rolamento_tampa_tras_d2'],sai:{r_rolamento_tras_d:eixo(-300),r_rolamento_tampa_tras_d:eixo(-300),r_rolamento_tras_d2:eixo(-325),r_rolamento_tampa_tras_d2:eixo(-325)}},{id:'rolamento-coroa',de:['rolamento'],so:['r_rolamento_tras_e','r_rolamento_tampa_tras_e'],limpo:1,sai:eixo(-365)}])],
/* A aba Funcionando. No tambor não há fluido: o comando puxa o cabo ou a vareta (em vermelho), o braço gira o came, e ele abre as sapatas. exagero = quanto a folga parada aumenta */
funciona:{
 'freio-dianteiro':{tipo:'freio',vista:[.35,.25,-1],vistaPerto:[.12,.1,-1],comandos:['manete'],grupo:'dianteiro',capa:2,perto:['r_tambor_diant','r_braco_freio_diant','r_porca_regulagem_diant','r_pino_conexao_diant'],exagero:3,puxa:{manete:['cabo','r_ponta_cabo_diant']},vidro:['r_espelho_freio_diant','r_feltro_diant','r_engrenagem_veloc','r_arruela_veloc','r_retentor_espelho']},
 'freio-traseiro':{tipo:'freio',vista:[-.2,.25,1],vistaPerto:[-.12,.1,1],comandos:['pedal'],grupo:'traseiro',perto:['r_tambor_tras','r_braco_freio_tras','r_porca_regulagem_tras','r_pino_conexao_tras','r_paraf_limitador','r_cupilha_limitador'],exagero:3,puxa:{pedal:['r_vareta']},vidro:['r_espelho_freio_tras','r_feltro_tras']},
 relacao:{tipo:'gira',vista:[.45,.3,-1],fora:['capa'],fantasma:['r_balanca','r_cubo_tras','r_aro_tras'],veloz:1},
 direcao:{tipo:'direcao',vista:[-.62,.3,.8],soproMalhas:['r_mesa_baixo','r_paraf_mesa_baixo'],foco:['r_caixa_quadro__corte','r_coluna_direcao','r_porca_ajuste','r_guarda_po_direcao_baixo__corte']},
 'suspensao-dianteira':{tipo:'buraco',vista:[.9,.16,1],com:['roda_dianteira'],fantasma:['r_mesa_baixo','r_coluna_direcao'],vidro:['r_canela_d','r_tubo_bengala_d']},
 'suspensao-traseira':{tipo:'buraco',vista:[-.6,.35,1],com:['roda_traseira'],vidro:['r_corpo_amortecedor_d']},
 'roda-dianteira':{tipo:'gira',roda:'diant',fantasma:['r_canela_d','r_canela_e'],vista:[.75,.42,1],veloz:.8},
 'roda-traseira':{tipo:'gira',roda:'tras',fantasma:['r_balanca'],vista:[.75,.42,1],veloz:.8}}};
