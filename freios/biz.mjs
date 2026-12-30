/* Como as Biz 125 aparecem na tela, montadas com partes das outras motos: tambor, direção, suspensão e relação da Pop; roda de trás da Titan, com a coroa no suporte e coxins; disco no lado esquerdo, como na Bros. O que cada campo quer dizer está em bros160/tela.mjs. disco = disco na frente e roda de liga; sem isso, tambor e roda de raios. cbs = a de 2018: o pedal, com mais força, manda fluido também para a pinça da frente, e a porca do eixo da frente fica na esquerda. duas = duas rodas de liga, uma para cada ano, e a pessoa escolhe. esquerdo = a de 2025: sem pedal, o manete esquerdo freia as duas rodas */
import pop from './pop.mjs';
import titan from './titan160.mjs';
import bros from './bros160/tela.mjs';
import {eixo} from './roda.mjs';
const parte=(m,id)=>m.partes.find(p=>p.id===id),/* muda algumas peças de uma parte: {id: campos}, ou nada para tirar */com=(p,muda,mais={})=>({...p,...mais,pecas:p.pecas.filter(x=>muda[x.id]!==0).map(x=>({...x,...muda[x.id]}))}),
  poe=(p,depois,...novas)=>({...p,pecas:p.pecas.flatMap(x=>x.id===depois?[x,...novas]:[x])}),
  raios=titan({separado:1,soRaios:1}),liga=titan({molas:1});
/* o meio do cabo do velocímetro, do espelho até o painel */
const CABO=[[1230,292,-60],[1190,305,-68],[1120,352,-78],[1058,400,-84],[1018,470,-84],[996,560,-78],[980,660,-66],[950,760,-50],[916,840,-30],[886,920,-14],[868,980,-6]];
/* atrás: a bucha do suporte da coroa sai junto dele, e o anel de vedação fica entre o cubo e a coroa */
const tras=(p,e,anel,semCamara)=>poe(com(p,{espacador:{sai:{r_espacador_tras:eixo(e),r_bucha_suporte_coroa:eixo(anel-45)}},...!semCamara&&p.pecas.some(x=>x.id==='valvula')?{valvula:{id:'camara',de:['camara']}}:{}}),'espacador',{id:'anel-cubo',de:['anel_cubo'],sai:eixo(anel)});
export default ({disco:D,cbs:C,duas:W,esquerdo:E})=>{
const guidao=x=>({grupo:'No guidão',fileira:2,...x}),braco=com(parte(pop,'freio-traseiro'),{...D?{cubo:0}:{},...E?{pedal:0,vareta:0,'porca-regulagem':{de:['porca_regulagem','pino_conexao','mola_cabo'],solta:{pino_conexao:[30,0,0],mola_cabo:[60,0,0]}}}:{}}),
  traseiro=E?{...braco,resumo:'Tambor, sapatas, manete esquerdo e cabo',pecas:[guidao({id:'manete-esquerdo',de:['manete-esquerda','suporte_manete_esquerda'],poe:{s:-40,y:520}}),guidao({id:'cabo-esquerdo',de:['cabo_esquerda'],pontas:['manete-esquerdo',null],fim:{s:200,y:570},puxa:[[40,30,40],[-60,0,-60]]}),guidao({id:'cabo',de:['cabo'],pontas:['braco',null],fim:{s:470,y:520},puxa:[[60,60,60],[0,-90,0]]}),...braco.pecas]}:braco,
  tambor=com(parte(pop,'freio-dianteiro'),{manete:{de:E?['manete','suporte_manete']:['manete']},...E?{'engrenagem-veloc':{id:'retentor-espelho',de:['retentor_espelho'],solta:undefined}}:{}},{o:[1261,0]});
const frente={...com(parte(liga,'roda-dianteira'),{...E?{}:{valvula:{id:'camara',de:['camara']}},/* o eixo entra pela esquerda */...C?{}:{eixo:{sai:eixo(-930)},porca:{sai:eixo(490)}}}),resumo:(E?'Pneu, ':'Pneu, câmara, ')+'roda de liga e rolamentos'},
  outra=p=>({...p,id:p.id+'-raios',de:p.de+'_raios'}),atras=D?tras({...parte(liga,'roda-traseira'),resumo:(E?'Pneu, ':'Pneu, câmara, ')+'roda de liga, coxins e rolamentos'},-180,-145,E):tras(parte(raios,'roda-traseira'),-180,-145);
const dianteiro=com(parte(bros,'freio-dianteiro'),C?{}:{'mangueira-cbs':0},{resumo:'Disco, pastilhas, pinça e manete',o:[1261,-54]});
return {
partes:[
D?poe(dianteiro,'mangueira',{id:'presilha',grupo:'No guidão',fileira:2,de:['presilha_mangueira'],poe:{s:330,y:500},numero:'lado'})
 :E?poe({...tambor,resumo:'Tambor, sapatas, came e dois cabos',pecas:[...tambor.pecas,{id:'porca-regulagem-baixo',grupo:'Na roda',de:['porca_regulagem_cbs','pino_conexao_cbs','mola_cabo_cbs'],sai:[40,-20,-370],solta:{pino_conexao_cbs:[-40,-25,0],mola_cabo_cbs:[-60,-25,0]}}]},'cabo',guidao({id:'cabo-baixo',de:['cabo_cbs'],pontas:['braco',null],fim:{s:440,y:500},puxa:[[0,100,-60],[0,-80,0]]})):tambor,
traseiro,
com(parte(pop,'relacao'),{'porca-coroa':{numero:'lado'},prisioneiro:{numero:'lado'}}),parte(pop,'direcao'),
com(parte(pop,'suspensao-dianteira'),{bujao:{de:['bujao','trava_bujao']}}),
/* o corpo leva o número e desce mais, para não tapar a balança */com(parte(pop,'suspensao-traseira'),{amortecedor:{primeira:'r_corpo_amortecedor_d',sai:{r_amortecedor_d:[24,92,172],r_corpo_amortecedor_d:[-75,-235,167]}},mola:{numero:'lado'},'porca-balanca':{numero:'lado'},'buchas-balanca':{numero:'lado'},'parafusos-amortecedor':{numero:'lado'}}),
D?frente:E?{...parte(pop,'roda-dianteira'),resumo:'Pneu, câmara, aro, raios e rolamentos'}:poe(com(parte(pop,'roda-dianteira'),{},{resumo:'Pneu, câmara, aro, raios e rolamentos'}),'retentores',{id:'cabo-veloc',de:['cabo_veloc'],junto:[0,0,-820],raio:3.4,passa:1,caminho:CABO}),
atras,...W?[outra(frente),outra(atras)]:[]].map(p=>/* o rolamento que sai do lado do pneu: o número vai para fora, com linha */p.id.startsWith('roda-')?com(p,{[p.id.startsWith('roda-d')?'rolamento-e':'rolamento-d']:{numero:'para'}}):p),
funciona:{...pop.funciona,
 ...D?{'freio-dianteiro':{...bros.funciona['freio-dianteiro'],ate:undefined,o:[1261,-54],comandos:C?['manete','leve','forte']:E?['manete','esquerda']:['manete'],nada:C?['leve']:undefined,mangueiras:{mangueira:{puxa:[[-110,30,90],[-62,34,-100]]},...C?{'mangueira-cbs':{comeco:{p:[1010,560,-170]},puxa:[[-10,-120,0],[-70,35,-45]]}}:{}},fluido:{manete:'mangueira',forte:C?'mangueira-cbs':undefined,esquerda:E?'mangueira':undefined},fora_de:['presilha'],fantasma:['r_canela_e'],empurra:E?{manete:['r_embolo_pinca1'],esquerda:['r_embolo_pinca1']}:undefined,banho:undefined}}:E?{'freio-dianteiro':{...pop.funciona['freio-dianteiro'],comandos:['manete','esquerda'],/* o outro manete em branco transparente, para se ver aonde o segundo cabo vai */fantasma:['r_manete_e','r_suporte_manete_e','r_cabo_esquerdo'],tracejado:[['cabo-baixo',[887,824,-36]]],puxa:{manete:['cabo','r_ponta_cabo_diant'],esquerda:['cabo-baixo','r_ponta_cabo_cbs_diant']},perto:[...pop.funciona['freio-dianteiro'].perto,'r_porca_regulagem_cbs_diant','r_pino_conexao_cbs_diant'],vidro:['r_espelho_freio_diant','r_feltro_diant','r_retentor_espelho']}}:{},
 ...E?{'freio-traseiro':{...pop.funciona['freio-traseiro'],comandos:['esquerda'],tracejado:[['cabo-esquerdo','cabo']],/* o manete vem para perto da roda, para a tela não ficar vazia */leva:{'manete-esquerdo':[-470,-330,150],'cabo-esquerdo':[-470,-330,150]},puxa:{esquerda:['cabo','cabo-esquerdo','r_ponta_cabo_tras']}}}:{},
 ...C?{'freio-traseiro':{...pop.funciona['freio-traseiro'],comandos:['leve','forte'],puxa:{leve:['r_vareta'],forte:['r_vareta']}}}:{},
 ...W?{'roda-dianteira-raios':pop.funciona['roda-dianteira'],'roda-traseira-raios':pop.funciona['roda-traseira']}:{},
 relacao:{...pop.funciona.relacao,fantasma:D?['r_balanca','r_roda_tras']:pop.funciona.relacao.fantasma}}}};
