/* Como as CG 160 Fan e Start aparecem na tela, montadas com partes das outras motos: a Fan é a Titan 160, e a Start até 2024 é a Titan 150 KS/ES, sem cabo do velocímetro. O que cada campo quer dizer está em bros160/tela.mjs e titan160.mjs.
   fan = {} é a de 2018 em diante, igual à Titan. duas = duas rodas de liga, uma para cada ano, e a pessoa escolhe. semCbs = 2016 e 2017. start = tambor na frente e roda de raios; de 2018 a 2024 chegam dois cabos ao braço da frente, um do manete e outro do pedal. cabo = Fan e Start de 2025: o pedal empurra, por um cabo, o cilindro mestre do manete */
import titan from './titan160.mjs';
import {eixo} from './roda.mjs';
const parte=(m,id)=>m.partes.find(p=>p.id===id),com=(p,muda,mais={})=>({...p,...mais,pecas:p.pecas.map(x=>({...x,...muda[x.id]}))}),
  poe=(p,depois,...novas)=>({...p,pecas:p.pecas.flatMap(x=>x.id===depois?[x,...novas]:[x])}),troca=(m,...ps)=>({...m,partes:m.partes.map(p=>ps.find(q=>q.id===p.id)||p)}),
  guidao=x=>({grupo:'No guidão',fileira:2,...x}),pedal=x=>({grupo:'No pedal',fileira:2,...x}),
  leveForte={comandos:['leve','forte'],puxa:{leve:['r_vareta'],forte:['r_vareta']}};
export default ({start:ST,semCbs:N,duas:W,cabo:C})=>{
if(ST){const t=titan({molas:N,separado:1,soRaios:1,tamborFrente:1,semVeloc:1,molaDireita:!N}),
  frente=com(parte(t,'freio-dianteiro'),{'engrenagem-veloc':{id:'retentor-espelho',de:['retentor_espelho'],solta:undefined}});
  if(N)return troca(t,frente);
  const F=t.funciona;
  return {...troca(t,
   poe({...frente,resumo:'Tambor, sapatas, came e dois cabos',pecas:[...frente.pecas,{id:'porca-regulagem-baixo',grupo:'Na roda',de:['porca_regulagem_cbs','pino_conexao_cbs','mola_cabo_cbs'],sai:[40,-20,-370],solta:{pino_conexao_cbs:[-40,-25,0],mola_cabo_cbs:[-60,-25,0]}}]},'cabo',
     guidao({id:'cabo-baixo',de:['cabo_cbs','ponta_cabo_cbs'],pontas:['braco',null],fim:{s:440,y:500},puxa:[[0,100,-60],[0,-80,0]]})),
   poe({...parte(t,'freio-traseiro'),resumo:'Tambor, sapatas, vareta e freio combinado'},'pedal',
     pedal({id:'equalizador',de:['equalizador','cupilha_equalizador','mola_retardo'],poe:{s:150,y:555}}),
     pedal({id:'ponta-cabo',de:['ponta_cabo_cbs','cupilha_cabo_cbs','apoio_cabo_cbs','terminal_cabo_cbs'],poe:{s:20,y:600}}))),
   funciona:{...F,
    'freio-dianteiro':{...F['freio-dianteiro'],moto:1,vista:[.35,.25,-1],comandos:['manete','leve','forte'],nada:['leve'],puxa:{manete:['cabo','r_ponta_cabo_diant'],forte:['cabo-baixo','r_ponta_cabo_cbs_diant']},mais:['r_pedal_freio','r_eixo_pedal','r_equalizador','r_terminal_cabo_cbs_pedal','r_ponta_cabo_cbs_pedal'],
      perto:[...F['freio-dianteiro'].perto,'r_porca_regulagem_cbs_diant','r_pino_conexao_cbs_diant'],vidro:['r_espelho_freio_diant','r_feltro_diant','r_retentor_espelho']},
    'freio-traseiro':{...F['freio-traseiro'],...leveForte,puxa:{leve:['r_vareta'],forte:['r_vareta','r_ponta_cabo_cbs_pedal','r_cabo_cbs_diant']},fantasma:['r_cabo_cbs_diant'],pertoDe:{forte:['r_equalizador','r_ponta_cabo_cbs_pedal']}}}}}
if(!N&&!C){const t=titan({}),outra=p=>({...p,id:p.id+'-raios',de:p.de+'_raios'});
  return W?{...t,partes:[...t.partes,outra(parte(t,'roda-dianteira')),outra(parte(t,'roda-traseira'))]}:t}
const t=titan({molas:1,separado:1,semVeloc:1});if(N)return t;
const D=t.funciona['freio-dianteiro'];
return {...troca(t,
  poe(parte(t,'freio-dianteiro'),'cilindro-mestre',guidao({id:'acionador-cabo',de:['acionador_mestre','entrada_cabo_mestre'],poe:{s:95,y:680}})),
  poe({...parte(t,'freio-traseiro'),resumo:'Tambor, sapatas, vareta e cabo do freio combinado'},'vareta',pedal({id:'cabo-cbs',de:['cabo_cbs'],pontas:[null,null],comeco:{s:230,y:590},fim:{s:-260,y:640},puxa:[[-60,60,0],[60,60,0]]}))),
 funciona:{...t.funciona,
  'freio-dianteiro':{...D,comandos:['manete','leve','forte'],nada:['leve'],fluido:{manete:'mangueira',forte:'mangueira'},moto:1,puxa:{forte:['r_cabo_cbs']},mais:['r_cabo_cbs','r_pedal_freio','r_eixo_pedal'],fantasma:[]},
  'freio-traseiro':{...t.funciona['freio-traseiro'],...leveForte,puxa:{leve:['r_vareta'],forte:['r_vareta','cabo-cbs']},pertoDe:{forte:['r_pedal_freio']},/* no celular, a ponta do cabo não fica debaixo do botão de tela cheia */direita:66}}}};
