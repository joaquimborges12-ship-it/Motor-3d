/* Como a Pop 100 de 2007 a 2012 aparece na tela. O que cada campo quer dizer está em ../bros160/tela.mjs */
const eixo=z=>[0,0,z],na={grupo:'Na roda'};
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
  {id:'porca-regulagem',...na,de:['porca_regulagem','pino_conexao'],sai:[-30,0,365],solta:{r_pino_conexao_tras:[30,0,0]}}]}],
/* A aba Funcionando. No tambor não há fluido: o comando puxa o cabo ou a vareta (em vermelho), o braço gira o came, e ele abre as sapatas. exagero = quanto a folga parada aumenta */
funciona:{
 'freio-dianteiro':{tipo:'freio',vista:[.35,.25,-1],vistaPerto:[.12,.1,-1],comandos:['manete'],grupo:'dianteiro',capa:2,perto:['r_tambor_diant','r_braco_freio_diant','r_porca_regulagem_diant','r_pino_conexao_diant'],exagero:3,puxa:{manete:['cabo','r_ponta_cabo_diant']},vidro:['r_espelho_freio_diant','r_feltro_diant','r_engrenagem_veloc','r_arruela_veloc','r_retentor_espelho']},
 'freio-traseiro':{tipo:'freio',vista:[-.2,.25,1],vistaPerto:[-.12,.1,1],comandos:['pedal'],grupo:'traseiro',perto:['r_tambor_tras','r_braco_freio_tras','r_porca_regulagem_tras','r_pino_conexao_tras'],exagero:3,puxa:{pedal:['r_vareta']},vidro:['r_espelho_freio_tras','r_feltro_tras']}}};
