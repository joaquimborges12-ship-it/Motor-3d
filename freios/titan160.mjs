/* Como as três CG 160 Titan aparecem na tela. disco = a de 2025, com disco atrás e ABS na frente; as outras têm tambor atrás e freio combinado. separado = disco na frente e tambor atrás, sem freio combinado (Titan 150 até 2014). molas = mola nas duas bengalas, que são iguais por dentro (a de 2025 e a Titan 150). O que cada campo quer dizer está em bros160/tela.mjs. raios = a moto teve roda de liga e de raios, e a pessoa escolhe; soRaios = só de raios. tamborFrente = freio da frente a tambor, igual ao das Pops. coroaNoCubo = a Titan 125: coroa presa direto no cubo, com dois rolamentos do lado direito, e braço limitador no freio de trás (a Fan 125 também; a de 2009 é semBorracha). semVeloc = sem cabo do velocímetro na roda. molaDireita = as duas bengalas são diferentes, com a mola na direita. Peça de pecas.json com ? no fim: nem toda moto tem */
import pop from './pop.mjs';
import {eixo,fila,rolamentos} from './roda.mjs';
const na={grupo:'Na roda'},g2=(grupo,l)=>l.map(p=>({grupo,...p})),guidao=l=>g2('No guidão',l.map(p=>({fileira:2,...p}))),pedal=l=>g2('No pedal',l.map(p=>({fileira:2,...p})));
/* as peças da pinça saem para fora e um pouco para trás */
const L=(k,q)=>z=>[Math.round(k*z),Math.round(q*z),z],frente=L(-.42,.26),tras=L(.44,.17);
const pinca=(sai,k,d)=>[
  {id:'disco',de:['disco'],sai:[0,0,0]},
  {id:'pastilha-dentro',de:['pastilha_dentro'],poe:d.dentro},
  {id:'pastilha-fora',de:['pastilha_fora','mola_pastilha'],sai:sai(130),solta:{mola_pastilha:[0,36,0]}},
  {id:'suporte-pinca',de:['suporte_pinca',k?'paraf_pinca':'paraf_suporte'],sai:sai(205),solta:{[k?'paraf_pinca':'paraf_suporte']:k?[-14,8,38]:[10,4,34]}},
  {id:'embolos',de:['embolo','guarda_po','vedador'],sai:sai(280),solta:{guarda_po:[k?-11:11,5,26],vedador:[k?-20:20,9,48]}},
  {id:'pinca',de:['pinca','sangrador','tampa_sangrador?','coifa_pinca',k?'paraf_oco':'paraf_oco_pinca','arruela_oco?'],sai:sai(390)},
  /* na pinça de um êmbolo, os pinos em que ela corre */{se:1,id:'pinos-deslizantes',de:['pino_deslizante','bujao_pino_deslizante?','arruela_pino_deslizante?'],sai:sai(480),solta:{bujao_pino_deslizante:[-14,8,45],arruela_pino_deslizante:[10,-6,-34]}},
  {id:'pino-pastilhas',de:['pino_pastilha','anel_pino?'],sai:sai(480)}].map(p=>({...na,...p}));
export default ({disco:D,molas:M=D,separado:S,raios:RA,soRaios:SR,tamborFrente:TF,coroaNoCubo:CC,semBorracha:SB,semVeloc:NV,molaDireita:MD})=>{
const dianteiro={id:'freio-dianteiro',resumo:D?'Disco com ABS, pastilhas, pinça e manete':'Disco, pastilhas, pinça e manete',de:'freio_dianteiro',vista:[1.05,.52,1.4],r:[.8,-.6],o:[1315,58],pecas:[
  ...guidao([{id:'manete',de:['manete'],poe:{s:175,y:560},vira:-53},
  {id:'cilindro-mestre',de:['mestre','tampa_mestre','diafragma','suporte_mestre','coifa_mestre','trava_mestre','embolo_mestre','mola_mestre','paraf_oco_mestre'],poe:{s:0,y:575}},
  ...D?[{id:'mangueira-mestre',de:['flexivel_mestre'],pontas:['cilindro-mestre',null],fim:{s:-330,y:640},puxa:[[-60,60,40],[60,70,0]]},
        {id:'mangueira',de:['flexivel'],pontas:[null,'pinca'],comeco:{s:-400,y:610},puxa:[[-20,-60,0],[20,90,50]]}]
      :S?[{id:'mangueira',de:['flexivel'],pontas:['cilindro-mestre','pinca'],puxa:[[-70,60,60],[-40,150,60]]}]
      :[{id:'mangueira',de:['flexivel'],pontas:['cilindro-mestre','pinca'],puxa:[[-70,60,60],[-40,150,60]]},
        {id:'mangueira-cbs',de:['flexivel_cbs'],pontas:[null,'pinca'],comeco:{s:-480,y:560},puxa:[[0,-90,0],[-30,90,60]]}],
  {id:'presilha',de:['presilha_mangueira'],poe:S?{s:-300,y:470}:{s:-190,y:545},numero:S?'lado':undefined}]),
  ...D?g2('ABS',[{id:'sensor',de:['sensor','paraf_sensor'],poe:{s:200,y:430},solta:{paraf_sensor:[25,25,0]}},{id:'fio-sensor',de:['cabo_sensor'],pontas:[null,'sensor'],comeco:{s:330,y:560},puxa:[[-10,-60,0],[40,60,0]]},
    {id:'anel-abs',de:['anel_abs','paraf_anel'],sai:eixo(-90),solta:{paraf_anel:[0,0,45]}}]):[],
  {...na,id:'parafusos-disco',de:['paraf_disco'],sai:eixo(D?50:90)},...pinca(frente,1,{dentro:{s:115,y:445}})]};
const deDisco={id:'freio-traseiro',resumo:'Disco, pastilhas, pinça e pedal',de:'freio_traseiro',vista:[-1.05,.52,1.4],r:[.8,.6],o:[0,72],pecas:[
  ...pedal([{id:'pedal',de:['pedal','trava_pedal','mola_pedal','eixo_pedal'],poe:{s:120,y:560}},
  {id:'cilindro-mestre',de:['mestre','mola_mestre','embolo_mestre','haste','fole','paraf_mestre','paraf_oco'],poe:{s:300,y:575}},
  {id:'reservatorio',de:['reservatorio'],poe:{s:400,y:660}},
  {id:'mangueira-reservatorio',de:['mangueira_reservatorio'],pontas:['reservatorio','cilindro-mestre'],puxa:[[0,-40,0],[20,-60,15]]},
  {id:'mangueira',de:['flexivel'],pontas:['cilindro-mestre','pinca'],puxa:[[40,60,30],[60,90,45]]},
  {id:'presilha',de:['presilha'],poe:{s:420,y:510}}]),
  {...na,id:'parafusos-disco',de:['paraf_disco'],sai:eixo(80)},...pinca(tras,0,{dentro:{s:-100,y:436}})]};
const simples={id:'freio-traseiro',resumo:'Tambor, sapatas, came e vareta'},deTambor={id:'freio-traseiro',resumo:'Tambor, sapatas, vareta e freio combinado',de:'freio_traseiro',vista:[-.75,.28,.65],r:[.65,.75],o:[0,0],pecas:[
  ...pedal([{id:'pedal',de:['pedal','trava_pedal','mola_pedal','eixo_pedal'],poe:{s:300,y:470}},
  {id:'equalizador',de:['equalizador','cupilha_equalizador','mola_retardo'],poe:{s:150,y:555}},
  {id:'vareta',de:['vareta','mola_vareta','cupilha_vareta'],poe:{s:60,y:445}},
  {id:'cilindro-pedal',de:['mestre_cbs','paraf_mestre_cbs','haste_mestre_cbs','coifa_mestre_cbs','trava_mestre_cbs','embolo_mestre_cbs','mola_mestre_cbs','paraf_oco_cbs'],poe:{s:270,y:600}},
  {id:'reservatorio',de:['reservatorio_cbs'],poe:{s:400,y:690}},
  {id:'mangueira-reservatorio',de:['mangueira_reservatorio_cbs'],pontas:['reservatorio','cilindro-pedal'],puxa:[[0,-40,0],[-30,60,-20]]},
  {id:'mangueira-cilindro',de:['flexivel_cbs_tras'],pontas:['cilindro-pedal',null],fim:{s:120,y:700},puxa:[[-10,70,0],[60,0,60]]},
  {id:'tubo',de:['tubo_cbs'],pontas:[null,null],comeco:{s:90,y:700},fim:{s:-260,y:640},puxa:[[-80,10,-90],[60,60,60]]}]),
  ...[{id:'tambor',de:['tambor'],sai:eixo(0)},{id:'sapatas',de:['sapatas'],sai:eixo(80)},{id:'molas-sapata',de:['molas_sapata'],sai:eixo(120)},{id:'came',de:['came'],sai:eixo(165)},{id:'espelho',de:['espelho'],sai:eixo(215)},{id:'feltro',de:['feltro'],sai:eixo(265)},{id:'placa-indicadora',de:['placa_indicadora'],sai:eixo(300)},
  {id:'braco',de:['braco','paraf_braco'],sai:eixo(335),solta:{r_paraf_braco_freio_tras:[0,0,30]}},{id:'porca-regulagem',de:['porca_regulagem','pino_conexao'],sai:[-30,0,335],solta:{r_pino_conexao_tras:[30,0,0]}},
  {se:1,id:'braco-limitador',de:['braco_limitador','borracha_limitador?','paraf_limitador?','paraf_limitador_frente?','cupilha_limitador?'],sai:[0,-70,300],solta:{borracha_limitador:[0,0,-30],paraf_limitador:[0,0,40],paraf_limitador_frente:[0,0,40],cupilha_limitador:[0,0,70]}}].map(p=>({...na,...p}))]};
const V=q=>q<0&&S&&!TF&&!NV;/* com velocímetro de cabo, a caixa da engrenagem fica no lado esquerdo do cubo: retentor da engrenagem, retentor de pó, caixa e porca, nessa ordem */
const roda=(id,de,vista,q)=>({id,resumo:q<0?'Pneu, roda de liga e rolamentos':'Pneu, roda de liga, coxins e rolamentos',de,vista,pecas:[
  /* o eixo sai por um lado e a porca pelo outro: a cabeça dele não passa pela roda */
  {id:'pneu',numero:'borda',de:['pneu'],sai:eixo(360*q)},{id:'valvula',de:['valvula'],sai:eixo(190*q)},{id:'roda',de:['roda'],sai:[0,0,0]},
  {id:'espacador',de:['espacador'],sai:eixo(q<0?170:-180)},...q<0?rolamentos(['d',250],['e',-310]):/* atrás há um de cada lado da roda e outro dentro do suporte da coroa */rolamentos(['d',290],['d2',-105],['e',-425]),
  ...q<0?[]:[{se:1,id:'coxins',de:['coxim'],sai:eixo(-265)},{id:'suporte-coroa',de:['suporte_coroa'],sai:eixo(-350)}],
  {id:'retentores',de:['retentor'],sai:q<0&&!TF?{r_retentor_diant_d:eixo(320),r_retentor_diant_e:eixo(V(q)?-460:-430)}:eixo(q<0?320:-490),dela:q<0&&!TF?1:undefined},
  ...V(q)?[{id:'retentor-veloc',de:['retentor_veloc'],sai:eixo(-400)},{id:'caixa-veloc',de:['caixa_veloc'],sai:eixo(-790)},{id:'cabo-veloc',de:['cabo_veloc'],junto:'caixa-veloc',raio:3.4,passa:1,caminho:CABO}]:q<0&&TF&&!NV?[{id:'cabo-veloc',de:['cabo_veloc'],junto:[0,0,-900],raio:3.4,passa:1,caminho:CABO}]:[],
  {id:'buchas',de:['bucha'],sai:V(q)?eixo(400):q<0?{r_bucha_diant_d:eixo(400),r_bucha_diant_e:eixo(-650)}:{r_colar_tras_d:eixo(660),r_colar_tras_e:eixo(-540)},dela:V(q)?undefined:1},
  {id:'eixo',de:['eixo'],sai:eixo((q<0?-560:-720)*q)},{id:'porca',de:['porca'],sai:eixo((V(q)?950:770)*q)}]});
/* o meio do cabo do velocímetro, da caixa até o painel: passa da tela por cima, como na moto */
const CABO=[...TF?[CC?[1263,282,-60]:[1259,289,-60],[1226,CC?288:292,-62],[1185,302,-66],[1158,318,-72],[1140,342,-76],[1128,380,-78]]:[CC?[1275,326,-60]:[1274,333,-60],[1235,CC?336:338,-61],[1190,350,-65],[1160,368,-70],[1140,390,-74],[1128,420,-78]],[1119,458,-81],[1112,500,-82],[1108,560,-82],[1104,600,-82],[1095,641,-81],[1082,680,-80],[1059,720,-79],[1029,759,-73],[1012,785,-66],[1000,825,-57],[1005,858,-53],[1011,900,-51],[1007,960,-47],[1000,975,-45]];
/* Roda de raios (raios:1): a mesma parte, com as peças soltas. A tela troca uma pela outra. As peças do aro saem para o lado do pneu, em fila */
const deRaios=(id,de,vista,q)=>{const R=roda(id,de,vista,q),W=V(q),dir=(d,e)=>({r_retentor_diant_d:eixo(d),r_retentor_diant_e:eixo(e)}),sai=q<0?{espacador:eixo(125),'rolamento-d':eixo(180),'rolamento-e':eixo(TF?-130:-115),'retentor-veloc':eixo(-160),retentores:TF?eixo(240):dir(240,W?-215:-170),buchas:W||TF?eixo(300):{r_bucha_diant_d:eixo(300),/* o que fica do lado de fora do pneu sai o bastante para aparecer */r_bucha_diant_e:eixo(-1100)},eixo:eixo(480),'caixa-veloc':eixo(-1170),porca:eixo(W?-1330:TF?-1080:-1220)}:
    {'rolamento-d':eixo(125),buchas:{r_colar_tras_d:eixo(1030),r_colar_tras_e:eixo(-540)},porca:eixo(1140)};
  /* a coroa encaixa no próprio cubo: as borrachas e ela saem primeiro, e os rolamentos passam pelo meio dela */const direto=CC&&q>0;if(direto){Object.assign(sai,{'rolamento-d':eixo(190),coxins:eixo(-120),'suporte-coroa':eixo(SB?-160:-195),espacador:eixo(-305),'rolamento-e':eixo(-380),retentores:eixo(-440),eixo:eixo(-690)});sai.buchas={r_colar_tras_d:eixo(1090),r_colar_tras_e:eixo(-495)};sai.porca=eixo(1200)}
  return {...R,id:SR?id:id+'-raios',resumo:q<0?'Pneu, câmara, aro, raios e rolamentos':direto?SB?'Pneu, câmara, aro, raios, coroa e rolamentos':'Pneu, câmara, aro, raios, borrachas e rolamentos':'Pneu, câmara, aro, raios, coxins e rolamentos',de:SR?de:de+'_raios',pecas:[
  ...fila(q,q<0?(W?340:TF?230:290):direto?290:230),{id:'cubo',de:['cubo'],sai:[0,0,0]},
  ...R.pecas.filter(p=>!/^(pneu|valvula|roda)$/.test(p.id)).map(p=>direto&&p.id==='rolamento-d2'?{...rolamentos(['d2',125])[0],numero:'para'}:direto&&p.id==='suporte-coroa'?{...p,id:'coroa',de:['coroa'],sai:sai[p.id]}:{...p,...sai[p.id]?{sai:sai[p.id]}:{}})]}};
const lado=(grupo,l)=>g2(grupo,l.map(([id,...de])=>({id,de})));
return {
/* na de 2022 a capa vem em duas cores, uma para cada versão, no mesmo lugar */
esconde:['r_capa_corrente_es'],
partes:[TF?{...pop.partes[0],o:[1315,0]}:dianteiro,D?deDisco:S?{...deTambor,...simples,pecas:deTambor.pecas.filter(p=>p.grupo!=='No pedal'||/^(pedal|vareta)$/.test(p.id)).map(p=>p.id==='pedal'?{...p,poe:{s:265,y:475}}:p)}:deTambor,
{id:'relacao',resumo:'Corrente, coroa e pinhão',de:'relacao',pecas:[...['corrente','emenda','pinhao'].map(d=>({id:d,de:[d]})),{id:'trava-pinhao',de:['placa_pinhao','paraf_placa']},...['coroa','porca_coroa','prisioneiro'].map(d=>({id:d.replace(/_/g,'-'),de:[d],numero:d!=='coroa'?'lado':undefined})),{se:1,id:'trava-coroa',de:['trava_coroa','arruela_coroa?']},{se:1,id:'suporte-coroa',de:['suporte_coroa'],numero:'lado'},{se:1,id:'coxins',de:['coxim','bucha_coxim?'],numero:'lado'},/* sobe, para não tapar a corrente */{id:'capa',de:['capa'],sai:[0,190,0]}]},
{id:'direcao',resumo:'Caixa de direção, guarda-pó e mesas',de:'direcao',fundo:['r_caixa_quadro'],pecas:[
  ...['porca','mesa_cima','porca_ajuste','pista_coluna_cima','esferas_cima','pista_quadro_cima'].map(d=>({id:d.replace(/_/g,'-'),grupo:'Em cima',de:[d]})),
  ...['pista_quadro_baixo','esferas_baixo','pista_coluna_baixo','guarda_po_baixo','mesa_baixo'].map(d=>({id:d.replace(/_/g,'-'),grupo:'Embaixo',de:[d],soma:[125,285,0]}))]},
M?{id:'suspensao-dianteira',resumo:'Bengalas, molas e retentores',de:'suspensao_dianteira',gemea:[/_d$/,'_e'],fundo:['r_mesa_cima','r_mesa_baixo','r_coluna_direcao'],pecas:[
  {id:'bujao',de:['bujao']},{id:'mola',de:['mola']},{id:'tubo',de:['tubo']},{id:'haste',de:['pistao','mola_retorno','trava_oleo']},{id:'guarda-po',de:['guarda_po']},{id:'retentor',de:['retentor','trava','arruela']},{id:'bucha',de:['bucha']},{id:'canela',de:['canela','paraf_fundo']}]}
:{/* as duas bengalas são diferentes por dentro: abrem as duas */id:'suspensao-dianteira',resumo:'Uma bengala com mola e outra só com óleo',de:'suspensao_dianteira',fundo:['r_mesa_cima','r_mesa_baixo','r_coluna_direcao'],pecas:[
  ...MD?[...lado('Bengala direita, com a mola',[['bujao','bujao'],['mola','mola'],['tubo','tubo'],['haste','pistao','mola_retorno','trava_oleo'],['guarda-po','guarda_po'],['retentor','retentor','trava','arruela'],['bucha','bucha'],['canela','canela','paraf_fundo']]),...lado('Bengala esquerda, só com óleo e ar',[['bujao-e','bujao_e'],['tubo-e','tubo_e','bucha_desl'],['guarda-po-e','guarda_po_e'],['retentor-e','retentor_e','trava_e','arruela_e'],['bucha-e','bucha_e'],['canela-e','canela_e']])]:[...lado('Bengala esquerda, com a mola',[['bujao-e','bujao_e'],['mola','mola'],['tubo-e','tubo_e'],['haste','pistao','mola_retorno','trava_oleo'],['guarda-po-e','guarda_po_e'],['retentor-e','retentor_e','trava_e','arruela_e'],['bucha-e','bucha_e'],['canela-e','canela_e','paraf_fundo']]),
  ...lado('Bengala direita, só com óleo e ar',[['bujao','bujao'],['tubo','tubo','bucha_desl'],['guarda-po','guarda_po'],['retentor','retentor','trava','arruela'],['bucha','bucha'],['canela','canela']])]]},
{id:'suspensao-traseira',resumo:'Dois amortecedores e balança',de:'suspensao_traseira',gemea:[/(amort(ecedor)?(_cima|_baixo)?)_d$/,'$1_e'],fundoGemea:1,pecas:[
  {id:'amortecedor',de:['amortecedor'],/* o corpo leva o número e desce mais */primeira:'r_corpo_amortecedor_d',sai:{r_amortecedor_d:[24,92,172],r_corpo_amortecedor_d:[-75,-235,167]}},{id:'mola',de:['mola']},{id:'haste',de:['haste']},{id:'buchas-amortecedor',de:['bucha_amortecedor']},{id:'parafusos-amortecedor',de:['paraf_cima','paraf_baixo']},{id:'balanca',de:['balanca']},{id:'eixo-balanca',de:['eixo_balanca']},{id:'porca-balanca',de:['porca_balanca']},{se:1,id:'suporte-silencioso',de:['suporte_silencioso']},{se:1,id:'placa-lateral',de:['placa_lateral']},{id:'buchas-balanca',primeira:CC?'r_tubo_bucha_balanca_d':'r_bucha_balanca_d',de:['bucha_balanca']},{se:1,id:'capas-balanca',primeira:'r_capa_balanca_d',de:['capa_balanca']},{se:1,id:'deslizador',de:['deslizador','paraf_deslizador?']},{se:1,id:'guia-corrente',de:['guia_corrente']},{id:'esticadores',de:['esticador']},{se:1,id:'pinos-esticador',primeira:'r_pino_esticador_d',de:['pino_esticador']},{se:1,id:'pedaleiras-garupa',de:['pedaleira_garupa'],sai:[250,-300,0]}]},
...SR?[]:[roda('roda-dianteira','roda_dianteira',[1.25,.36,.85],-1),roda('roda-traseira','roda_traseira',[-1.25,.36,-.85],1)],
...RA||SR?[deRaios('roda-dianteira','roda_dianteira',[1.25,.36,.85],-1),deRaios('roda-traseira','roda_traseira',[-1.25,.36,-.85],1)]:[]],
funciona:{
 /* tudo no lugar em que está na moto */
 'freio-dianteiro':TF?pop.funciona['freio-dianteiro']:{tipo:'freio',vista:[1,.35,1.2],vistaPerto:[-1,.16,-.22],r:[.77,-.64],o:[1315,58],comandos:D||S?['manete']:['manete','leve','forte'],nada:D||S?undefined:['leve'],grupo:'dianteiro',fora:1,folga:6,lugar:{},
  ...D?{fora_de:['presilha','fio-sensor'],mangueiras:{'mangueira-mestre':{},mangueira:{}},fluido:{manete:['mangueira-mestre','mangueira']}}:S?{fora_de:['presilha'],mangueiras:{mangueira:{}},fluido:{manete:'mangueira'}}:{fora_de:['presilha'],mangueiras:{mangueira:{},'mangueira-cbs':{}},fluido:{manete:'mangueira',forte:'mangueira-cbs'}},fantasma:['r_canela_e']},
 'freio-traseiro':D?{tipo:'freio',fora_de:['presilha'],vista:[-.45,.32,1],vistaPerto:[-.35,1,.28],comandos:['pedal'],grupo:'traseiro',fora:1,folga:6,lugar:{},mangueiras:{'mangueira-reservatorio':{},mangueira:{}},fluido:{pedal:'mangueira'}}
  :S?{tipo:'freio',vista:[-.2,.25,1],vistaPerto:[-.12,.1,1],comandos:['pedal'],grupo:'traseiro',perto:['r_tambor_tras','r_braco_freio_tras','r_porca_regulagem_tras','r_pino_conexao_tras'],exagero:3,puxa:{pedal:['r_vareta']},vidro:['r_espelho_freio_tras','r_feltro_tras']}
  :{tipo:'freio',vista:[-.2,.25,1],vistaPerto:[-.12,.1,1],comandos:['leve','forte'],grupo:'traseiro',perto:['r_tambor_tras','r_braco_freio_tras','r_porca_regulagem_tras','r_pino_conexao_tras'],exagero:3,/* com força, a câmera mostra também o equalizador e o cilindro do pedal */pertoDe:{forte:['r_equalizador','r_mestre_cbs','r_haste_mestre_cbs']},puxa:{leve:['r_vareta'],forte:['r_vareta']},fluido:{forte:['mangueira-cilindro','tubo']},vidro:['r_espelho_freio_tras','r_feltro_tras']},
 relacao:{tipo:'gira',vista:[.45,.3,-1],fora:['capa'],fantasma:['r_balanca','r_roda_tras'],veloz:1},
 direcao:{tipo:'direcao',vista:[-.62,.3,.8],sopro:['mesa-cima'],soproMalhas:['r_mesa_baixo','r_paraf_mesa_baixo'],foco:['r_caixa_quadro__corte','r_coluna_direcao','r_porca_ajuste','r_guarda_po_direcao_baixo__corte']},
 'suspensao-dianteira':{tipo:'buraco',vista:M?[.9,.16,1]:[1,.16,.75],com:['roda_dianteira'],fantasma:['r_mesa_cima','r_mesa_baixo','r_coluna_direcao'],vidro:M?['r_canela_d','r_tubo_bengala_d']:['r_canela_d','r_tubo_bengala_d','r_canela_e','r_tubo_bengala_e']},
 'suspensao-traseira':{tipo:'buraco',vista:[-.6,.35,1],com:['roda_traseira'],vidro:['r_corpo_amortecedor_d']},
 ...Object.fromEntries(['','-raios'].flatMap(v=>[['roda-dianteira'+v,{tipo:'gira',roda:'diant',fantasma:['r_canela_d','r_canela_e'],vista:[.75,.42,1],veloz:.8}],['roda-traseira'+v,{tipo:'gira',roda:'tras',fantasma:['r_balanca'],vista:[.75,.42,1],veloz:.8}]]))}}};
