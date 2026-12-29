/* Como as Bros 150 aparecem na tela: relação, direção, suspensões e rodas da Bros 160; tambores da Pop. disco = a ESD, com disco na frente; sem isso, a KS e a ES, com tambor. Atrás é sempre tambor com vareta. O que cada campo quer dizer está em bros160/tela.mjs */
import pop from './pop.mjs';
import bros from './bros160/tela.mjs';
import {eixo} from './roda.mjs';
const parte=(m,id)=>m.partes.find(p=>p.id===id),com=(p,muda,mais={})=>({...p,...mais,pecas:p.pecas.filter(x=>muda[x.id]!==0).map(x=>({...x,...muda[x.id]}))}),
  poe=(p,depois,...novas)=>({...p,pecas:p.pecas.flatMap(x=>x.id===depois?[x,...novas]:[x])}),lado={numero:'lado'},para={numero:'para'};
/* o meio do cabo do velocímetro: na KS e na ES ele sai do espelho do freio, na esquerda; na ESD sai da caixa, na direita */
const CABO_E=[[1405,361,-60],[1416,381,-60],[1429,398,-60],[1438,413,-61],[1450,468,-63],[1431,524,-67],[1389,570,-70],[1339,606,-70],[1277,633,-70],[1215,659,-67],[1169,699,-61],[1137,759,-55],[1109,825,-50],[1082,885,-45],[1051,940,-37],[1016,991,-23]],CABO_D=[[1293,355,62],[1263,364,63],[1220,403,67],[1201,457,67],[1193,509,66],[1164,559,69],[1133,611,72],[1103,666,74],[1076,720,73],[1049,775,71],[1023,830,65],[1002,884,53],[995,940,36],[999,1003,21]];
const resumo='Pneu, câmara, aro, raios e rolamentos';
export default ({disco:D})=>({
partes:[
D?poe(com(parte(bros,'freio-dianteiro'),{'mangueira-cbs':0}),'mangueira',{id:'presilha',grupo:'No guidão',fileira:2,de:['presilha_mangueira'],poe:{s:330,y:500},...lado})
 :com(parte(pop,'freio-dianteiro'),{},{o:[1356,0]}),
com(parte(pop,'freio-traseiro'),{cubo:0,'braco-limitador':0,'porca-regulagem':{sai:[-10,57,365],...lado}}),
com(parte(bros,'relacao'),{'parafusos-coroa':lado}),parte(bros,'direcao'),parte(bros,'suspensao-dianteira'),parte(bros,'suspensao-traseira'),
/* o eixo da frente entra pela direita, com a porca na esquerda, como na Bros 160 */
D?poe(com(parte(bros,'roda-dianteira'),{'rolamento-e':para,retentores:{sai:eixo(-170),dela:undefined},buchas:{sai:eixo(-1110),dela:undefined}},{resumo}),'retentores',{id:'retentor-veloc',de:['retentor_veloc'],sai:eixo(240)},{id:'caixa-veloc',de:['caixa_veloc'],sai:eixo(300)},{id:'cabo-veloc',de:['cabo_veloc'],junto:'caixa-veloc',raio:3.4,passa:1,caminho:CABO_D})
 :poe(com(parte(bros,'roda-dianteira'),{'rolamento-e':para,retentores:{sai:eixo(240),dela:undefined},buchas:{sai:eixo(300),dela:undefined},porca:{sai:eixo(-1080)}},{resumo}),'retentores',{id:'cabo-veloc',de:['cabo_veloc'],junto:[0,0,-900],raio:3.4,passa:1,caminho:CABO_E}),
com(parte(bros,'roda-traseira'),{'rolamento-d':para,retentores:{sai:eixo(-255),dela:undefined}},{resumo})],
funciona:{...bros.funciona,
 'freio-dianteiro':D?{...bros.funciona['freio-dianteiro'],comandos:['manete'],mangueiras:{mangueira:{puxa:[[-110,30,90],[-62,34,-100]]}},fluido:{manete:'mangueira'},fora_de:['presilha'],empurra:undefined,banho:undefined}:pop.funciona['freio-dianteiro'],
 'freio-traseiro':{...pop.funciona['freio-traseiro'],perto:pop.funciona['freio-traseiro'].perto.filter(n=>!/limitador/.test(n))}}});
