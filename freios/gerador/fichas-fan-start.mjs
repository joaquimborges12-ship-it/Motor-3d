// Fichas da CG 160 Fan e Start, de 2016 a 2026 (oito caixas). As formas e os textos partem da Titan 160, da Titan 150 de 2011 e da Titan 150 KS;
// todo número, código e fonte delas é apagado e escrito de novo. Dados: dados-fan-start160.md e codigos-fan-start160.md, do mecânico.
import {grava,listaPastilhas,inclui} from './fichas-titan.mjs';
import {de2011,de2004,deKS,comRaios} from './fichas-titan150.mjs';
import {DUAS} from './fichas-biz.mjs';
import {par} from './pastilhas-soltas.mjs';
export {grava,listaPastilhas};
const S='Suplemento Honda CG 160 2018 a 2019, página ',B='Manual de Serviços Básico Honda (2017), página ',MP='Manual do proprietário Honda CG 160 ',P16=MP+'Fan e Titan 2016, página ',P18=MP+'Fan e Titan 2018, página ',P19=MP+'Fan e Titan 2019, página ',P22F=MP+'Fan e Titan 2022, página ',P22S=MP+'Start 2022',P25F=MP+'Fan e Titan 2025 e 2026, página ',P25S=MP+'Start 2025 e 2026, página ';
const de=a=>`. Valor do manual de ${a}; confira o do ano da moto.`,MC='Código: loja Moto Clube Honda',GR='O mínimo vem gravado no disco (MIN. TH.).',SETA='Seta do braço na marca do espelho, com o freio apertado',DENTE='Dente gasto ou quebrado',TWI='Indicador de desgaste aparecendo';
const FD='freio_dianteiro',FT='freio_traseiro',SD='suspensao_dianteira',ST='suspensao_traseira',RD='roda_dianteira',RT='roda_traseira',RL='relacao',DI='direcao',BAS=/Básico Honda/,R=l=>l.split(' ').map(x=>'r_'+x),copia=x=>JSON.parse(JSON.stringify(x));
const KIT='H0640-KVS-P00 (kit)',JOGO='H5321-KRM-900 (jogo)';
/* g: geração (2016, 2018, 2022, 2025). start: é a Start. Freio da frente: 'dois' (pinça de dois êmbolos), 'tres' (a da Titan), 'um' (pinça de um êmbolo, 2025) ou 'tambor' */
function acerta(partes,{p,v,z,X,Y,f},{g,start,freio},titan){
  const q=k=>partes.find(x=>x.id===k),põe=(parte,id,o)=>{const x=q(parte).pecas.find(y=>y.id===id);if(!x)throw new Error(parte+' '+id);Object.assign(x,o)},tira=(parte,...ids)=>{q(parte).pecas=q(parte).pecas.filter(x=>!ids.includes(x.id))},depois=(parte,id,...l)=>{const L=q(parte).pecas,i=L.findIndex(x=>x.id===id);if(i<0)throw new Error(parte+' '+id);L.splice(i+1,0,...l)};
  const tambor=freio==='tambor',cabo=tambor&&g>=2018,tres=freio==='tres',um=freio==='um',a18=g===2018?'':de(2018);
  /* fonte por geração: [2016, 2018, 2022, 2025] */
  const G=(a,b,c,d)=>({2016:a,2018:b,2022:c,2025:d})[g];
  /* bengala: a da Titan de 2018 (mola num lado só). Na Start ela é espelhada: mola na direita */
  if(tambor&&cabo){const vira=k=>k.replace(/_([de])$/,(_,l)=>l==='d'?'_e':'_d'),l=copia(titan);
   for(const x of l){x.id=/_e$/.test(x.id)?x.id.slice(0,-2):l.some(y=>y.id===x.id+'_e')?x.id+'_e':x.id;x.malhas=x.malhas.map(vira);if(!Array.isArray(x.sai))x.sai=Object.fromEntries(Object.entries(x.sai).map(([k,s])=>[vira(k),s]));x.grupo=x.grupo==='Direita'?'Esquerda':'Direita'}
   q(SD).pecas=[...l.filter(x=>x.grupo==='Direita'),...l.filter(x=>x.grupo==='Esquerda')];l.length=0;q(SD).pecas.forEach((x,i)=>{x.ordem=i+1})}
  /* apaga tudo o que é número, código ou fonte de outra moto */
  for(const y of partes)for(const x of y.pecas){delete x.codigo;for(const k of ['medida','aperto','dado'])delete x[k];if(!x.fonte||!BAS.test(x.fonte)){delete x.limite;delete x.fonte}else x.fonte=x.fonte.split('; ').filter(s=>BAS.test(s)).join('; ')}

  /* ---------- freio da frente ---------- */
  if(!tambor){const DOT=G(P16+46,P19+'63',P22F+'63',P25S+47);
   põe(FD,'mestre',{dado:'DOT 4',medida:(tres?'Cilindro de 11,000 a 11,043 mm; fluido':'Fluido')+' DOT 4',fonte:(tres?S+'7-7; ':'')+DOT+(tres?a18:''),texto:'O manete empurra o êmbolo aqui dentro e o fluido vai para a pinça. O visor mostra o nível.'+(um?' O pedal também empurra este êmbolo, por um cabo. Só há este reservatório na moto.':'')});
   if(tres){põe(FD,'embolo_mestre',{medida:'De 10,957 a 10,984 mm',fonte:S+'7-7'+a18});põe(FD,'embolo',{medida:'De 22,585 a 22,618 mm',fonte:S+'7-7; '+B+'4-52'+a18});põe(FD,'pinca',{medida:'Cilindros de 22,650 a 22,700 mm',fonte:S+'7-7'+a18})}
   põe(FD,'disco',{...(freio==='dois'?{}:{dado:'240 mm',medida:'240 mm de diâmetro'}),limite:GR,fonte:'Gravação na própria peça; '+B+'4-43',texto:'Gira junto com a roda. As pastilhas apertam as duas faces dele para parar a moto.'});
   const cod=tres?'06455-K67-951':um?'06455-KWB-601':'H0645-KPP-902';
   for(const k of ['pastilha_dentro','pastilha_fora'])põe(FD,k,{codigo:cod,limite:'Indicador de desgaste',fonte:G(B+'2-24',P19+63,P22F+63,start?P25S+58:P25F+70),texto:k==='pastilha_dentro'?'Termina em garfo, que encaixa no pino do suporte. Quem aperta esta é o corpo da pinça. O código é do jogo com as duas.':`Termina em ponta, sem garfo. Fica do lado ${um?'do êmbolo, que empurra':'dos êmbolos, que empurram'} ela direto. O código é do jogo com as duas.`});
   if(um){põe(FD,'manete',{codigo:'53175-K2G-901 (2025)',texto:'Aciona só o freio da frente. Gira no pivô e empurra o êmbolo do cilindro mestre. Com o pedal apertado, a folga dele aumenta: isso é normal nesta moto.',fonte:(start?P25S:P25F)+21});
    põe(FD,'embolo',{nome:'Êmbolo da pinça',malhas:R('embolo_pinca1'),qtd:1,outros:'pistão',texto:'O fluido empurra ele, e ele aperta a pastilha de fora. Trabalha tanto com o manete quanto com o pedal.'});
    põe(FD,'guarda_po',{nome:'Retentor de pó',malhas:R('guarda_po_embolo1'),qtd:1});põe(FD,'vedador',{nome:'Retentor do êmbolo',malhas:R('vedador_embolo1'),qtd:1,texto:'O anel de dentro do cilindro. Segura a pressão do fluido e puxa o êmbolo de volta quando você solta o freio. Desmontou, monte novo.'});
    põe(FD,'pinca',{texto:'Corpo preto com um cilindro só. É deslizante: o êmbolo fica de um lado e ela corre para apertar a outra pastilha.'});põe(FD,'suporte_pinca',{texto:'Chapa preta presa na bengala direita. Tem dois pinos, e a pinça corre neles.'});
    depois(FD,'mestre',...[p('acionador_mestre','Acionador do cabo do pedal','acionador_mestre',v([[400,-420,130],1],[Y,-50]),20.4,{qtd:1,texto:'Fica junto do pivô do manete. O cabo do pedal puxa ele, e ele empurra o êmbolo do cilindro mestre. Forma aproximada.'}),
     p('entrada_cabo_mestre','Entrada do cabo do pedal','entrada_cabo_mestre',v([[400,-420,130],1],[z(1),-70]),20.6,{qtd:1,texto:'O tubo do cilindro mestre onde entra o cabo que vem do pedal. Forma aproximada.'})].map(x=>({...x,grupo:'No guidão'})));
    q(FD).resumo='Disco, pastilhas, pinça de um êmbolo e cilindro mestre'}}
  else{const FG=S+'7-29'+a18,F=g===2022?P22S:FG;q(FD).pecas=q(FD).pecas.filter(x=>(x.malhas=x.malhas.filter(k=>!/^r_(engrenagem|arruela)_veloc$/.test(k))).length);q(FD).resumo=cabo?'Tambor, sapatas, came e os dois cabos':'Tambor, sapatas, came e cabo';
   põe(FD,'manete',{codigo:cabo?'53175-KVS-M00'+(g===2022?' (2022 e 2023)':''):undefined,dado:'10 a 20 mm',medida:'Folga: de 10 a 20 mm na ponta do manete',fonte:F});
   põe(FD,'espelho',{texto:'Tampa que segura as sapatas e o came. Na montagem, encaixe a ranhura dele no ressalto da bengala esquerda: é isso que não deixa ele girar.'});põe(FD,'retentor_espelho',{texto:'Não deixa água e barro entrarem pelo meio do espelho. É novo na montagem, com graxa no lábio.'});
   põe(FD,'cabo',{texto:'Vai do manete até o braço do freio. Leva lubrificação. Cabo desfiado, dobrado ou duro para correr tem de ser trocado.',...(cabo?{nome:'Cabo do manete'}:{})});
   põe(FD,'sapatas',{codigo:'H0643-GBJ-K20',limite:SETA,fonte:B+'2-25 e 4-33',texto:'Abrem e encostam a lona na parede do tambor para frear a roda. Troque sempre as duas. A de trás tem outro código.'});
   põe(FD,'placa_indicadora',{fonte:B+'2-25'});põe(FD,'braco',{fonte:B+'4-33'});põe(FD,'tambor',{dado:'130 mm',medida:'130 mm por dentro',limite:'Risco fundo ou degrau na parede',fonte:B+'2-25'});põe(FD,'porca_regulagem',{fonte:F});
   if(cabo){põe(FD,'porca_regulagem',{nome:'Porca de regulagem do manete',medida:'Sem folga entre o braço e a articulação do cabo do manete',texto:'Regula a folga do manete. Apertar diminui a folga. O rebaixo dela tem de ficar assentado no pino do braço.'});
    põe(FD,'pino_conexao',{nome:'Pino do cabo do manete',texto:'Fica no furo de cima do braço. A ponta do cabo passa por dentro dele.'});põe(FD,'mola_cabo',{nome:'Mola do cabo do manete'});põe(FD,'braco',{texto:'Os dois cabos puxam a ponta dele, e ele gira o came. Encaixa no came pelas marcas de punção: montado fora, o freio fica fraco.'});
    const W=-440;depois(FD,'mola_cabo',...[p('cabo_cbs','Cabo do pedal','cabo_cbs_diant terminal_cabo_cbs_diant',z(0),2,{qtd:1,mostra:'montado',outros:'cabo do freio combinado',fonte:S+'7-15 e 7-16'+a18,texto:'Vem do equalizador do pedal até o braço do freio da frente. Só puxa quando você pisa mais forte.'}),
     p('ponta_cabo_cbs','Ponta do cabo do pedal','ponta_cabo_cbs_diant',v([X,-60],[Y,-90],[z(1),W]),2.5,{qtd:1,texto:'Parte com rosca, na ponta do cabo. A porca de regulagem vai nela.'}),
     p('porca_regulagem_cbs','Porca de regulagem do pedal','porca_regulagem_cbs_diant',v([X,70],[Y,-85],[z(1),W]),3.5,{qtd:1,dado:'até 1 mm',medida:'Folga de até 1 mm entre o braço e a articulação do cabo do pedal',fonte:F,texto:'Regula o cabo que vem do pedal.'}),
     p('pino_conexao_cbs','Pino do cabo do pedal','pino_conexao_cbs_diant',v([Y,-110],[z(1),W]),4.5,{qtd:1,texto:'Fica no furo de baixo do braço. A ponta do cabo passa por dentro dele.'}),
     p('mola_cabo_cbs','Mola do cabo do pedal','mola_cabo_cbs_diant',v([Y,-105],[z(1),W]),5.5,{qtd:1,texto:'Deixa o cabo do pedal sempre esticado.'})].map(x=>({...x,grupo:'Na roda'})))}}

  /* ---------- freio de trás ---------- */
  const TAMBOR='Depois de mexer no freio, regule a folga, gire a roda para ver se ela roda livre e teste antes de sair.';if(tambor)q(FD).aviso=TAMBOR;if(tambor||freio==='dois')q(FT).aviso=TAMBOR;
  const FP=G(S+'7-29'+de(2018),S+'7-29',start?P22S:P22F+64,start?P25S+59:P25F+71),comb=cabo||tres||um;
  põe(FT,'pedal',{codigo:tres?'46500-KVS-J20':um?'46500-K2G-900':undefined,dado:'20 a 30 mm',medida:'Folga: de 20 a 30 mm na ponta do pedal',fonte:FP,
   texto:um?'Freia a roda de trás. O pedal aciona também o freio da frente, por um cabo ligado ao cilindro mestre.':comb?'Pisando de leve, freia só a roda de trás. Pisando mais forte, ele também aciona o freio da frente.':'Aciona só o freio de trás. Esta moto não tem freio combinado.'});
  põe(FT,'porca_regulagem',{fonte:FP});põe(FT,'placa_indicadora',{fonte:B+'2-25'});põe(FT,'braco',{fonte:B+'4-33'});
  põe(FT,'sapatas',{codigo:um?'06430-K44-V80':'H0643-KGA-900',limite:SETA,fonte:G(B+'2-25 e 4-33',start?B+'2-25 e 4-33':P19+65,start?B+'2-25 e 4-33':P22F+65,start?P25S+60:B+'2-25 e 4-33'),texto:'Abrem e encostam a lona na parede do tambor para frear a roda. Troque sempre as duas.'+(um?' A das CG 160 até 2024 tem outro código.':tambor?' A da frente tem outro código.':'')});
  põe(FT,'tambor',{dado:'130 mm',medida:'130 mm por dentro',limite:'Risco fundo ou degrau na parede',fonte:B+'2-25',texto:'O anel de ferro onde a lona encosta. Faz parte '+(tambor?'do cubo e não sai dele':'da roda e não sai dela')+': aqui aparece separado só para você ver.'});
  if(cabo){const PZ=520;q(FT).resumo='Tambor, sapatas, vareta e o freio combinado do pedal';põe(FT,'vareta',{texto:'Liga o equalizador ao braço do freio de trás. Uma ponta tem rosca, para regular.'});põe(FT,'cupilha_vareta',{texto:'Prende a vareta no equalizador. É nova a cada montagem.'});
   const eq=S+'7-15, 7-16 e 7-28'+a18;depois(FT,'eixo_pedal',...[p('equalizador','Equalizador','equalizador',v([z(PZ),1],[Y,60]),22,{qtd:1,outros:'balancim do freio combinado',fonte:eq,texto:'Divide a força do pedal. A ponta de baixo puxa a vareta do freio de trás. A de cima puxa o cabo que vai para o freio da frente.'}),
    p('cupilha_equalizador','Cupilha do equalizador','cupilha_equalizador',v([z(PZ+45),1],[Y,60]),21,{qtd:1,texto:'Prende o equalizador no pedal. É nova a cada montagem.'}),
    p('mola_retardo','Mola de retardo','mola_retardo',v([z(PZ),1],[X,-60],[Y,60]),20,{qtd:1,outros:'mola de atraso',fonte:eq,texto:'Segura o equalizador, para o freio da frente entrar só depois do de trás.'}),
    p('ponta_cabo_cbs','Ponta do cabo da frente','ponta_cabo_cbs_pedal',v([z(PZ),1],[X,-90],[Y,110]),19,{qtd:1,fonte:eq,texto:'O olhal encaixa no pino de cima do equalizador, que puxa ela para trás.'}),
    p('cupilha_cabo_cbs','Cupilha do cabo','cupilha_cabo_cbs',v([z(PZ+45),1],[X,-90],[Y,110]),18,{qtd:1,texto:'Prende a ponta do cabo no equalizador. É nova a cada montagem.'}),
    p('apoio_cabo_cbs','Apoio do cabo','apoio_cabo_cbs',z(0),25,{qtd:1,mostra:'montado',texto:'Aba do suporte do pedal onde a capa do cabo encosta. Forma aproximada.'}),
    p('terminal_cabo_cbs','Ponta da capa do cabo','terminal_cabo_cbs_pedal',z(0),26,{qtd:1,mostra:'montado',texto:'Encaixa no apoio. Capa solta deixa o freio da frente sem o reforço do pedal.'})].map(x=>({...x,grupo:'No pedal'})))}
  if(um){q(FT).resumo='Tambor, sapatas, vareta e o pedal com o cabo da frente';depois(FT,'eixo_pedal',{...p('cabo_cbs','Cabo do freio combinado','cabo_cbs terminal_cabo_cbs',z(0),10,{qtd:1,mostra:'montado',outros:'cabo do pedal',fonte:(start?P25S:P25F)+21,texto:'Liga o pedal ao cilindro mestre do guidão. É assim que o pedal freia também a roda da frente. O encaixe dele no pedal não aparece no desenho.'}),grupo:'No pedal'})}
  if(tres){const F2=G('',P19+63,P22F+63);põe(FT,'mestre_cbs',{limite:undefined,dado:'DOT 4',fonte:B+'4-52; '+F2});põe(FT,'reservatorio_cbs',{dado:'DOT 4',fonte:F2,...(g===2022?{medida:'Nível entre LOWER e UPPER'}:{})})}

  /* ---------- relação ---------- */
  const FC=G(P18+66+de(2018),(start?P18:P19)+(start?66:68)+(start?de(2018):''),start?P22S:P22F+'68 e 70',start?P25S+62:P25F+75);q(RL).resumo='Corrente, coroa de 44 e pinhão de 15 dentes';
  põe(RL,'corrente',{codigo:KIT,dado:'428, 118 elos',medida:'Passo 428, 118 elos'+(g>=2022?', DID 428DH ou RK 428HSB':'')+'; folga de 15 a 25 mm',limite:'Não rode com folga acima de 50 mm',fonte:FC,texto:'Leva a força do motor para a roda. O código é do kit com corrente, coroa e pinhão.'});
  const FK=G(MC,S+'7-5',MC,MC)+(g===2018?'':', kit de 2016 a 2026');põe(RL,'pinhao',{codigo:KIT,dado:'15 dentes',medida:'15 dentes',limite:DENTE,fonte:FK});põe(RL,'coroa',{codigo:KIT,dado:'44 dentes',medida:'44 dentes; relação final 2,933',limite:DENTE,fonte:FK,texto:'Troque junto com a corrente e o pinhão.'});
  põe(RL,'coxim',{limite:'Folga entre a coroa e a roda'});
  /* ---------- direção: 18 e 18 esferas no desenho, sem número na tela ---------- */
  for(const k of ['pista_coluna_cima','esferas_cima','pista_quadro_cima','pista_quadro_baixo','esferas_baixo','pista_coluna_baixo'])põe(DI,k,{codigo:JOGO});for(const k of ['cima','baixo'])delete q(DI).pecas.find(x=>x.id==='esferas_'+k).qtd;

  /* ---------- suspensão da frente ---------- */
  if(cabo||tres){const F4=S+'7-24 e 7-25'+de(2018),FG=S+'7-7 e 7-17'+de(2018),lm=cabo?'direita':'esquerda',lo=cabo?'esquerda':'direita',cM=cabo?'canela':'canela_e',cO=cabo?'canela_e':'canela',tM=cabo?'tubo':'tubo_e',tO=cabo?'tubo_e':'tubo';
   q(SD).resumo=`Bengala ${lm} com mola, ${lo} só com óleo e ar`;
   for(const k of ['bujao','bujao_e'])põe(SD,k,{aperto:'22 N.m',fonte:F4});põe(SD,'paraf_fundo',{aperto:'20 N.m',fonte:F4});
   põe(SD,'mola',{dado:'466,0 mm',medida:'Comprimento livre de 466,0 mm',limite:'456,7 mm',fonte:S+'7-7 e 7-24'+de(2018),texto:`Segura o peso e devolve a frente. Só existe na bengala ${lm}. As espiras mais juntas ficam para baixo.`});
   põe(SD,cM,{dado:'133 ± 2,5 cm³',medida:'Óleo: 133 ± 2,5 cm³, nível de 195 mm; curso da roda de 135 mm',fonte:FG,texto:`A parte de baixo, onde vai o eixo da roda. ${cabo?'':'Fica do lado contrário da pinça. '}Leva quase a metade do óleo da ${lo}: não troque as medidas.`});
   põe(SD,cO,{dado:'250 ± 2,5 cm³',medida:'Óleo: 250 ± 2,5 cm³, nível de 65 mm; curso da roda de 135 mm',fonte:FG,texto:`A parte de baixo, onde vai o eixo da roda. ${cabo?'O espelho do freio encaixa num ressalto desta':'A pinça do freio prende nesta'}. Leva quase o dobro do óleo da ${lm}: não troque as medidas.`});
   põe(SD,tO,{texto:'Deste lado o tubo não tem mola: só óleo e ar. Risco no cromado corta o retentor, e batida entorta ele.'});põe(SD,tM,{texto:'A barra cromada que corre dentro da canela. Deste lado ela leva a mola e a haste com pistão.'});
   for(const k of ['guarda_po','guarda_po_e'])põe(SD,k,{texto:'Não deixa a poeira chegar no retentor da bengala. É igual dos dois lados.'})}
  else{q(SD).resumo='Bengalas por dentro, molas e retentores';põe(SD,'mola',{texto:g===2025?'Segura o peso e devolve a frente. Troque as peças dos dois lados juntas.':'Segura o peso e devolve a frente. Vai uma em cada bengala. As espiras mais juntas ficam para baixo. Troque as duas.'});
   põe(SD,'guarda_po',{texto:'Não deixa a poeira chegar no retentor da bengala.'});
   põe(SD,'canela',{texto:'A parte de baixo, onde vai o eixo da roda. '+(um?'Nesta moto é preta. ':'')+(tambor?'O espelho do freio encaixa num ressalto da esquerda':'A pinça do freio prende na da direita')+', então os dois lados são diferentes.'})}

  /* ---------- suspensão de trás ---------- */
  const F34=g===2016?P16+12:g===2025?P25S+16:P16+12+de(2016),am='É vendido montado, com a mola'+(g>=2022?', que tem cinco regulagens: a padrão é a segunda. Deixe os dois lados iguais.':'.')+' Aqui um está aberto só para você ver por dentro. Se vazar óleo ou a traseira ficar balançando, troque os dois.';
  põe(ST,'amortecedor',{...(g===2018||g===2022?{dado:'106 mm na roda',medida:'Curso da roda de 106 mm',fonte:S+'7-5'+a18}:{}),...(g===2025?{fonte:P25S+66}:{}),texto:am});
  if(g===2022)põe(ST,'amortecedor',{fonte:S+'7-5 (curso, manual de 2018); '+(start?P22S:P22F+75)+' (regulagem)'});
  põe(ST,'paraf_cima',{nome:'Parafuso de cima',aperto:'34 N.m',fonte:F34,texto:'Prende o amortecedor no quadro.'});põe(ST,'paraf_baixo',{nome:'Porca de baixo',aperto:'34 N.m',fonte:F34,texto:'Prende o amortecedor na balança.'});for(const k of ['paraf_cima','paraf_baixo'])delete q(ST).pecas.find(x=>x.id===k).outros;
  if(um){const et=[-1,0,0],i=q(ST).pecas.findIndex(x=>x.id==='esticador');q(ST).pecas.splice(i,1,p('esticador','Reguladores da corrente','esticador_d esticador_e',{esticador_d:v([et,210],[z(1),90]),esticador_e:v([et,210],[z(1),-90])},10,{qtd:2,outros:'caracol, ajustador',fonte:FC,texto:'Chapa redonda com dentes, que apoia num pino da balança. Girando, ela empurra o eixo para trás e regula a folga da corrente. Deixe os dois lados no mesmo número.'}),
    p('pino_esticador','Pinos dos reguladores','pino_esticador_d pino_esticador_e',{pino_esticador_d:v([et,150],[z(1),110]),pino_esticador_e:v([et,150],[z(1),-110])},11,{qtd:2,texto:'Os dentes do regulador apoiam neles.'}))}
  else põe(ST,'esticador',{fonte:FC});
  põe(ST,'balanca',{texto:'O braço que segura a roda de trás. A orelha do lado direito não deixa o espelho do freio girar. Em batida, confira se a roda ficou alinhada.'});

  /* ---------- rodas ---------- */
  const liga=!tambor,FE=G(S+'7-23'+de(2018),S+'7-23',start?P22S:S+'7-23'+de(2018)),FTr=G(P19+69+de(2019),start?P22S+de(2022):P19+69,start?P22S:P22F+69);
  if(g<2025){põe(RD,'porca',{dado:'59 N.m',aperto:'59 N.m',fonte:FE});põe(RT,'porca',{dado:'88 N.m',aperto:'88 N.m',fonte:FTr})}
  const sc=liga?', sem câmara':'',tx='Olhe o indicador no fundo dos sulcos, no meio da banda. '+(liga?'Não leva câmara: o próprio pneu segura o ar.':'Nesta roda ele leva câmara. Trocou o pneu, troque a câmara.'),pn=(r,d,m,fonte)=>põe(r,'pneu',{...(d?{dado:d}:{}),medida:m,limite:TWI,...(fonte?{fonte}:{}),texto:tx});
  const CAR='Ficha técnica no car.blog.br, ';
  if(g===2025){if(start){pn(RD,null,'Confira a medida gravada no pneu');pn(RT,null,'Confira a medida gravada no pneu')}else{pn(RD,'80/100-18','80/100-18'+sc,CAR+'outubro de 2024');pn(RT,'100/80-18','100/80-18'+sc,CAR+'outubro de 2024')}}
  else{pn(RD,'80/100-18','80/100-18M/C 47P'+sc,S+'7-5'+a18);pn(RT,'90/90-18','90/90-18M/C REINF 57P'+sc,g===2022?S+'7-5; '+CAR+'2022':S+'7-5'+a18);if(liga)q(RT).pecas.find(x=>x.id==='pneu').texto+=' É mais fino que o da Titan, que usa 100/80-18.'}
  if(liga){tira(RD,'caixa_veloc','retentor_veloc','cabo_veloc');põe(RD,'bucha',{nome:'Espaçadores laterais',malhas:R('bucha_diant_d bucha_diant_e'),qtd:2,sai:{r_bucha_diant_d:z(200),r_bucha_diant_e:z(-200)},texto:'Ficam no eixo, um de cada lado, e mantêm a roda no meio.'});põe(RD,'retentor',{sai:{r_retentor_diant_d:z(150),r_retentor_diant_e:z(-150)},texto:'Um de cada lado. Não deixa água e barro entrarem no rolamento. São novos na montagem.'});
   const cinco=' São cinco pares de raios.',d=' O disco de freio prende no lado direito.',t=' O tambor de freio vem dentro dela, no lado direito.',u='Uma peça só: aro, braços e cubo juntos, sem raios soltos.',k=g===2016?cinco:'';
   põe(RD,'roda',{limite:'Trinca, amassado ou empeno',texto:u+d+k});põe(RT,'roda',{nome:'Roda de liga leve com tambor',limite:'Trinca, amassado ou empeno',texto:u+t+k})}
  else{tira(RD,'cabo_veloc');const L='Trinca, amassado ou empeno',A={dado:'18 pol.',limite:L,fonte:MC};põe(RD,'aro',{...A,codigo:'H4470-KRM-850'});põe(RT,'aro',{...A,codigo:'H4270-KRM-860'});for(const r of [RD,RT]){põe(r,'raios',{texto:'Raio solto ou torto deixa a roda balançando.'});põe(r,'camara',{texto:'Segura o ar. Câmara velha não deve ir em pneu novo.'})}
   põe(RT,'cubo',{codigo:'H4260-KRM-860'+(g===2022?' (2022 e 2023)':''),limite:'Trinca'});põe(RD,'cubo',{limite:'Trinca'});
   põe(RT,'eixo',{texto:'Atravessa a balança, os esticadores e a roda. Entra pelo lado esquerdo.'})}
  põe(RT,'coxim',{limite:'Folga entre a coroa e a roda'});
  for(const y of partes)for(const x of y.pecas)for(const k in x)if(x[k]===undefined)delete x[k]}

/* ---------- Quando trocar ---------- */
function acertaTroca(l,{g,start,freio}){const tambor=freio==='tambor',sff=g===2018||g===2022,G=(a,b,c,d)=>({2016:a,2018:b,2022:c,2025:d})[g],SET=G(B+'2-25 e 4-33',start?B+'2-25 e 4-33':P19+65,start?B+'2-25 e 4-33':P22F+65,start?P25S+60:B+'2-25 e 4-33');
  for(const t of l){const o={Pastilhas:{fonte:G(B+'2-24',P19+63,P22F+63,start?P25S+58:P25F+70),limite:'Indicador de desgaste: chegou nele, troque.',medir:'Olhe o indicador pela pinça. Se uma pastilha chegou, troque as duas.',junto:['As duas pastilhas','Anel do pino das pastilhas']},
   'Disco de freio':{limite:GR+' Também com trinca, risco fundo ou empeno.',fonte:B+'4-43'},'Sapatas de freio':{limite:'Seta do braço na marca do espelho. O manual não dá espessura em milímetros.',medir:`Aperte o ${t.parte===FD?'manete':'pedal'} até o fim e olhe a seta por fora. Chegou na marca, abra o freio e olhe também o tambor.`,fonte:t.parte===FD?B+'2-25 e 4-33':SET},'Seta do desgaste':{fonte:t.parte===FD?B+'2-25':SET},
   'Tambor de freio':{limite:'Risco fundo ou degrau onde a lona encosta.',medir:'Passe o dedo na parede e meça por dentro com paquímetro, em mais de um lugar.',junto:['Sapatas de freio',tambor?'Cubo da roda, porque o tambor não sai dele':'Roda de trás, porque o tambor não sai dela'],fonte:B+'2-25'},
   Corrente:{limite:'Folga certa de 15 a 25 mm. Não rode acima de 50 mm. Se o '+(g===2025?'regulador':'esticador')+' chegou no fim e ainda tem folga, troque.',medir:'A folga se mede no meio do trecho de baixo, em neutro, em vários pontos da corrente.',fonte:G(P18+66+de(2018),start?P18+66+de(2018):P19+68,start?P22S:P22F+68,start?P25S+62:P25F+75)},
   Pneu:{limite:'Indicador de desgaste (TWI) aparecendo.',medir:'Olhe no meio da banda, no fundo dos sulcos. Se a barrinha do indicador apareceu na altura da borracha, troque.',junto:[tambor?'Câmara de ar':'Válvula do pneu'],fonte:B+'2-32'},
   Bengala:sff?{boa:R('mola_bengala_'+(tambor?'d':'e')),limite:`Mola da ${tambor?'direita':'esquerda'}: 456,7 mm de comprimento livre (nova, 466,0 mm).`,medir:'Meça a mola fora da bengala, deitada e sem carga.',junto:['Retentor de óleo','Guarda-pó','Anéis de vedação','Óleo, com a medida certa de cada lado'],fonte:S+'7-7 e 7-24'+de(2018)}:
    {boa:R('mola_bengala_d'),limite:'Vazamento de óleo, tubo riscado ou torto, ou folga entre o tubo e a canela.',medir:'Aperte o freio da frente e force o guidão para baixo algumas vezes: a frente tem de descer e voltar macia, sem barulho.',junto:['Retentor de óleo','Guarda-pó','Anéis de vedação',g===2025?'Óleo, na medida do manual da moto':'Óleo, com a mesma quantidade nos dois lados'],fonte:B+'2-31'}}[t.nome];
   if(o)Object.assign(t,o);else if(!BAS.test(t.fonte))console.log('CONFERIR troca:',t.parte,t.nome,'|',t.limite,'|',t.fonte);if(!BAS.test(t.fonte)&&/150|125/.test(t.fonte))console.log('CONFERIR fonte',t.nome,t.fonte)}}

/* ---------- as pastilhas de cada caixa ---------- */
const HV='Desenho com medidas da loja Havanna Moto Parts. Código: loja Endomoto',esp=(m,s=true)=>({...m,malhas:Object.fromEntries(Object.entries(m.malhas).map(([k,q])=>[k,{...q,...(Array.isArray(q.forma)?{forma:q.forma[0],espelha:s}:{})}]))});
const PAD={k67:esp({id:'k67',parte:FD,nome:'Dianteira, 2018 a 2024',versao:'Fan de 2018 a 2024, pinça de três êmbolos',anos:'2018 a 2024',codigos:[{codigo:'06455-K67-951',anos:'2018 a 2024'}],medida:'Com garfo: 101,7 x 43,6 mm. Com ponta: 98,7 x 43,6 mm. Espessura nova de 7,6 mm',diferenca:'Os sulcos dividem a lona em blocos quase iguais. É a mesma da Titan destes anos. As duas do jogo são diferentes: uma termina em garfo e a outra em ponta.',paralelas:'Cobreq N-1882, Diafrag DFP-20906',fonte:HV,malhas:par('k67',['cbs_garfo',1],['cbs_ponta',1])}),
 kpp:{id:'kpp',parte:FD,nome:'Dianteira, 2016 e 2017',versao:'Fan de 2016 e 2017, pinça de dois êmbolos',anos:'2016 e 2017',codigos:[{codigo:'H0645-KPP-902',anos:'2016 e 2017'}],medida:'',diferenca:'É comprida e tem três sulcos. As duas do jogo são diferentes: uma termina em garfo e a outra em ponta reta. A Titan de 2016 e 2017 usa outra, da pinça de três êmbolos.',fonte:'Código: loja Moto Clube Honda. Forma: fotos da peça',malhas:par('kpp','kpp_garfo','kpp_ponta')},
 kwb:{id:'kwb',parte:FD,nome:'Dianteira, 2025 e 2026',versao:'Fan e Start de 2025 e 2026, pinça de um êmbolo',anos:'2025 e 2026',codigos:[{codigo:'06455-KWB-601',anos:'2025 e 2026'}],medida:'Com garfo: 85,2 mm. Com ponta: 74,0 mm. Altura de 41,2 mm e espessura nova de 7,0 mm',diferenca:'É mais curta que a da pinça de três êmbolos e tem dois sulcos. As duas do jogo são diferentes: uma termina em garfo e a outra em ponta. A da Titan destes anos, com ABS, é outra.',fonte:'Código: loja Moto Clube Honda. Forma: fotos da peça original',malhas:par('kwb','kvb_garfo','kvb_ponta')}};
const pads=(...l)=>l.map((m,i)=>({...m,montada:!i}));

/* ---------- movimento do freio combinado por cabo ---------- */
const DOIS={manete:['dianteiro'],pedal:['traseiro','dianteiro'],pedal_leve:['traseiro']};
let ult;const poeCaminho=(parte,caminho,liga)=>Object.assign(ult.find(x=>x.id===parte).pecas.find(x=>x.id==='cabo_cbs'),{caminho:caminho.map(p=>p.map(x=>Math.round(x*10)/10)),raio:4.2,liga});
const comum=(o)=>({disco:GR,n21:'',sff:'',de:'',dc:44,dp:15});

/* Fan de 2018 a 2024: as peças da Titan */
const fanTres=(g,o)=>{const k={g,freio:'tres'};return {...comum(),...o,pastilhas:pads(...(g===2018?[PAD.k67,PAD.kpp]:[PAD.k67])),partes(partes,a){acerta(partes,a,k);if(g===2018)DUAS(partes,['2019 a 2021','2018','É a de 2019 a 2021, igual à da Titan.','É a de 2018, com cinco pares de raios, como a de 2016 e 2017.'])},
 troca(l){acertaTroca(l,k);if(g===2018)for(const t of l.filter(t=>t.nome==='Pneu'))l.push({...t,parte:t.parte+'_raios'})},
 movimento(m){if(g===2018)for(const [s,...L] of [['diant',m.grupos.gira_diant,m.grupos.sobe_diant,m.direcao.gira],['tras',m.grupos.gira_tras,m.grupos.sobe_tras]])for(const l of L)for(const k of ['roda','valvula']){const n=`r_${k}_${s}_raios`;if(!l.includes(n))l.push(n)}}}};
inclui('cg160-fan-2016',fanTres(2018,{moto:'CG 160 Fan, de 2018 a 2021',anos:[2018,2021],aviso:'A roda mudou dentro destes anos: a de 2018 tem cinco pares de raios, e a de 2019 em diante é igual à da Titan. Escolha na roda. O freio da frente mudou em 2018: para a de 2016 e 2017, veja a outra caixa.'}));
inclui('cg160-fan-2022',fanTres(2022,{moto:'CG 160 Fan, de 2022 a 2024',anos:[2022,2024]}));
/* Fan de 2016 e 2017: pinça de dois êmbolos, sem freio combinado */
{const k={g:2016,freio:'dois'};inclui('cg160-fan-2016-semcbs',{...de2011,...comum(),aro:undefined,raios:undefined,moto:'CG 160 Fan, de 2016 e 2017',anos:[2016,2017],aviso:'A Fan de 2016 e 2017 não tem freio combinado: a pinça da frente tem dois êmbolos e o pedal só freia a roda de trás. De 2018 em diante o freio da frente é outro: veja a outra caixa.',pastilhas:pads(PAD.kpp,PAD.k67),
 partes(partes,a){de2011.partes(partes,a);acerta(partes,a,k)},troca(l,r){de2011.troca(l,r);acertaTroca(l,k)}})}
/* Fan e Start de 2025 e 2026 */
for(const start of [false,true]){const k={g:2025,freio:'um',start};inclui(start?'cg160-start-2025':'cg160-fan-2025',{...de2011,...comum(),moto:`CG 160 ${start?'Start':'Fan'}, 2025 e 2026`,anos:[2025,2026],aviso:'A Fan e a Start destes anos têm os mesmos freios: disco na frente, tambor atrás e o pedal ligado por cabo ao freio da frente. A Titan é outra: tem ABS na frente e disco atrás.',pastilhas:pads(PAD.kwb),
 partes(partes,a){de2011.partes(partes,a);acerta(partes,a,k);ult=partes},troca(l,r,x){de2011.troca(l,r);acertaTroca(l,k);poeCaminho(FT,x.fr.caminhoCbs,[null,null])},
 movimento(m,{L}){const f=m.freio,e=L(/^r_embolo_pinca\d$/);f.aciona=DOIS;f.dianteiro.empurra={manete:e,pedal:e};if(f.fluido)f.fluido.pedal=f.fluido.manete;m.nota=m.nota.replace(/Sem freio combinado:.*$/,'Pedal de leve: só a vareta do tambor. Pedal forte: também o cabo (cabo_cbs), que aperta o MESMO cilindro mestre do manete e o único êmbolo da pinça. Não há segundo reservatório, e o encaixe do cabo no pedal não foi desenhado: na tela, só dizer que o pedal aciona também a frente por um cabo.');
  m.direcao.gira=[...new Set([...m.direcao.gira,'r_entrada_cabo_mestre','r_acionador_mestre'])]}})}
/* Start de 2016 a 2024: tambor na frente e rodas de raio */
const semNum={folga:'',seta:'',monta:'',instala:'',aperto:'',tambor:['',''],limTambor:'',placa:'',pedaleira:''};
const start=(g,o)=>{const k={g,start:true,freio:'tambor'};let titan;const M=deKS({...de2004,aro:undefined,raios:undefined},{...o,pg:semNum,semChapas:true});return {...comum(),...comRaios({...M,...comum(),
  partes(partes,a){titan=copia(partes.find(x=>x.id===SD).pecas);M.partes(partes,a)},depois(partes,a){M.depois(partes,a);acerta(partes,a,k,titan);ult=partes},
  troca(l,r,x){M.troca(l,r,x);acertaTroca(l,k);if(g>=2018)poeCaminho(FD,x.fr.cabo2.caminho,[null,'braco'])},
  movimento(m,x){M.movimento(m,x);const {fr,L}=x;for(const l of [m.grupos.gira_diant,m.grupos.sobe_diant,m.direcao.gira])for(let i=l.length;i--;)if(l[i]==='r_engrenagem_veloc')l.splice(i,1);
   if(g>=2018){const cb=L(/^r_(ponta_cabo|porca_regulagem|pino_conexao|mola_cabo|terminal_cabo)_cbs_diant$/);m.grupos.sobe_diant.push(...cb);m.direcao.gira=[...new Set([...m.direcao.gira,...cb])];m.freio.aciona=DOIS;m.freio.pedal={...m.freio.pedal,frente:{malhas:fr.cabo2.malhas,anda:fr.cabo2.anda}};
    m.nota+=' FREIO COMBINADO POR CABO: pedal de leve, só o tambor de trás (vareta, equalizador). Pedal forte: freio.pedal.cabo anda junto do pedal e freio.pedal.frente (ponta, porca e pino do segundo cabo) anda com o braço da frente. Manete: só o tambor da frente. Os pinos dos dois cabos acompanham o braço nos dois casos.'}}},undefined,true)}};
inclui('cg160-start-2016-semcbs',start(2016,{moto:'CG 160 Start, de 2016 e 2017',anos:[2016,2017],aviso:'A Start de 2016 e 2017 não tem freio combinado: a frente tem um cabo só e o pedal freia apenas a roda de trás. De 2018 em diante são dois cabos na frente: veja a outra caixa.'}));
inclui('cg160-start-2016',start(2018,{moto:'CG 160 Start, de 2018 a 2021',anos:[2018,2021],aviso:'De 2018 em diante a Start tem freio combinado por cabo: chegam dois cabos no freio da frente, um do manete e outro do pedal. A de 2016 e 2017 tem um cabo só: veja a outra caixa.'}));
inclui('cg160-start-2022',start(2022,{moto:'CG 160 Start, de 2022 a 2024',anos:[2022,2024],aviso:'A Start até 2024 tem tambor na frente e roda de raios. Se a moto tem disco na frente, é kit adaptado: confira as peças nela. A de 2025 em diante sai de fábrica com disco.'}));
