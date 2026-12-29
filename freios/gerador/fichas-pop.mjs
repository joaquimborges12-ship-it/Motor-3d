// Fichas das Pop: nomes, para onde cada peça sai, medidas, apertos e códigos. Dados: dados-pop.md e codigos-pop-e-titan.md, do mecânico.
import {writeFileSync} from 'fs';
import {SEGURO} from './fichas.mjs';
const v=(...l)=>l.reduce((a,[d,k])=>a.map((x,i)=>x+d[i]*k),[0,0,0]).map(x=>Math.round(x*10)/10),z=k=>[0,0,k],X=[1,0,0],Y=[0,1,0],r1=l=>l.map(x=>Math.round(x*10)/10),R=l=>l.split(' ').map(x=>'r_'+x);
const p=(id,nome,malhas,sai,ordem,o={})=>{for(const k in o)if(o[k]===undefined)delete o[k];return {id,nome,malhas:R(malhas),sai:Array.isArray(sai)?sai:Object.fromEntries(Object.entries(sai).map(([k,x])=>['r_'+k,x])),ordem,...o}};
const MS='Manual de serviços Honda Pop 100 2007 a 2011, página ',MP='Manual do proprietário Honda Pop 100 2015, página ';
const MOTOS={'pop100-2007':{
  moto:'Pop 100, de 2007 a 2012',aviso:'A balança e o pedal do freio mudaram em 2009: aqui estão os de 2009 em diante. Na moto de 2007 ou 2008, confira a peça no balcão.',
  cod:{sapatas:'H0643-GCE-900',pedal:'46500-GFP-B20 (2011 e 2012)'},
  folgaManete:'De 10 a 30 mm na ponta do manete',folgaPedal:'De 10 a 30 mm na ponta do pedal',fFolga:[MS+'3-20',MS+'3-21'],bracoLim:'22 N.m',fLim:MP+'6-26',espec:MS+'1-9 a 1-13'}};
export function grava(id,tem,{fr,D,T,feitas}){
  const M=MOTOS[id],C=M.cod,falta=[],usadas=new Set();
  const comuns=(s,q)=>{const d=s==='diant',k=x=>z(x*q),onde=d?'da frente':'de trás';return [
   p('sapatas','Sapatas de freio',`sapata1_${s} lona1_${s} sapata2_${s} lona2_${s}`,k(170),20,{qtd:2,codigo:C.sapatas,outros:'patins, lonas de freio',limite:'Seta do braço na marca do espelho, com o freio apertado',fonte:MS+(d?'3-20':'3-21'),texto:'Abrem e encostam a lona na parede do tambor para frear a roda. A mesma sapata serve na frente e atrás. Troque sempre as duas da mesma roda.'}),
   p('molas_sapata','Molas das sapatas',`molas_sapata_${s}`,k(215),19,{qtd:2,texto:'Fecham as sapatas quando você solta o freio. Mola fraca deixa a lona raspando no tambor.'}),
   p('came','Came do freio',`came_${s}`,k(265),18,{qtd:1,outros:'excêntrico, eixo do came',texto:'Eixo de ponta achatada. Quando o braço gira, ele abre as duas sapatas. Leva pouca graxa: se sobrar, ela suja a lona.'}),
   p('espelho','Espelho do freio',`espelho_freio_${s}`,k(330),17,{qtd:1,outros:'flange, prato do freio',texto:d?'Tampa que segura as sapatas, o came e a engrenagem do velocímetro. Não gira: o encaixe dele prende na bengala.':'Tampa que segura as sapatas e o came. Não gira: o braço limitador prende ela na balança.'}),
   p('feltro','Vedação de feltro',`feltro_${s}`,k(372),16,{qtd:1,texto:'Anel que guarda a graxa do came e não deixa a poeira entrar.'}),
   ...(d?[p('mola_retorno','Mola de retorno do braço',`mola_retorno_${s}`,k(392),15,{qtd:1,texto:'Puxa o braço de volta quando você solta o manete.'})]:[]),
   p('placa_indicadora','Placa indicadora de desgaste',`placa_indicadora_${s}`,k(414),14,{qtd:1,outros:'seta do desgaste',fonte:MS+(d?'3-20':'3-21'),texto:'Gira junto com o came. A seta dela mostra por fora quanto a lona já gastou, sem abrir o freio.'}),
   p('braco','Braço do freio',`braco_freio_${s}`,k(440),13,{qtd:1,texto:d?'O cabo puxa a ponta dele, e ele gira o came. Encaixa no came pelas marcas: montado fora, o freio fica fraco.':'A vareta puxa a ponta dele, e ele gira o came. Encaixa no came pelas marcas: montado fora, o freio fica fraco.',fonte:MS+(d?'12-6':'13-5')}),
   p('paraf_braco','Parafuso do braço',`paraf_braco_freio_${s}`,k(478),1,{qtd:1,aperto:'10 N.m',fonte:M.espec,texto:'Aperta o braço no came, com uma porca do outro lado.'}),
   p('tambor','Tambor de freio',`tambor_${s}`,k(85),21,{qtd:1,dado:'110 mm',medida:'De 110,0 a 110,2 mm por dentro',limite:'111,0 mm por dentro',fonte:MS+(d?'1-9':'1-10'),texto:'O anel de ferro onde a lona encosta. Faz parte do cubo e não sai dele: aqui aparece separado só para você ver.'}),
   p('cubo','Cubo da roda',`cubo_${s}`,z(0),22,{qtd:1,texto:`O meio da roda ${onde}. O tambor vem preso dentro dele, e os raios prendem nas duas abas.`})]};
  const MD=[430,-560,-500],m=(...l)=>v([MD,1],...l),PZ=560;
  const freioD={id:'freio_dianteiro',nome:'Freio dianteiro',resumo:'Tambor, sapatas, came e cabo',olha:[.75,.28,-.65],aviso:SEGURO,pecas:[
   ...[p('manete','Manete do freio','manete_d',m([X,75]),23,{qtd:1,dado:'10 a 30 mm',medida:'Folga: '+M.folgaManete.replace(/^D/,'d'),fonte:M.fFolga[0],texto:'Puxa o cabo do freio da frente. Não freia a roda de trás.'}),
    p('suporte_manete','Suporte do manete','suporte_manete_d',m(),24,{qtd:1,texto:'Abraça o guidão. O manete gira num parafuso preso nele.'}),
    p('cabo','Cabo do freio','cabo_diant terminal_cabo_diant terminal_cabo_manete ponta_cabo_diant',z(0),2,{qtd:1,mostra:'montado',texto:'Vai do manete até o braço do freio. Cabo desfiado, dobrado ou duro para correr tem de ser trocado.'})].map(q=>({...q,grupo:'No guidão'})),
   ...[p('porca_regulagem','Porca de regulagem','porca_regulagem_diant',v([X,70],[Y,-20],[z(1),-440]),3,{qtd:1,fonte:M.fFolga[0],texto:'Regula a folga do manete. Apertar diminui a folga. Depois, gire a roda: ela tem de rodar livre.'}),
    p('pino_conexao','Pino do braço','pino_conexao_diant',v([Y,-45],[z(1),-440]),4,{qtd:1,texto:'Fica na ponta do braço. O cabo passa por dentro dele.'}),
    p('mola_cabo','Mola do cabo','mola_cabo_diant',v([Y,-40],[z(1),-440]),5,{qtd:1,texto:'Empurra o braço de volta e deixa o cabo sempre esticado.'}),
    ...comuns('diant',-1),
    p('engrenagem_veloc','Engrenagem do velocímetro','engrenagem_veloc arruela_veloc',{engrenagem_veloc:z(-275),arruela_veloc:z(-250)},11,{qtd:1,texto:'O cubo gira ela, e ela gira o cabo do velocímetro. Leva graxa na montagem.'}),
    p('retentor_espelho','Retentor de pó do espelho','retentor_espelho',z(-225),10,{qtd:1,texto:'Não deixa água e barro entrarem na engrenagem.'})].map(q=>({...q,grupo:'Na roda'}))]};
  const freioT={id:'freio_traseiro',nome:'Freio traseiro',resumo:'Tambor, sapatas, came e vareta',olha:[-.75,.28,.65],aviso:SEGURO,pecas:[
   ...[p('pedal','Pedal do freio','pedal_freio',z(PZ),23,{qtd:1,codigo:C.pedal,dado:'10 a 30 mm',medida:'Folga: '+M.folgaPedal.replace(/^D/,'d'),fonte:M.fFolga[1],texto:'Puxa a vareta do freio de trás. Não freia a roda da frente.'}),
    p('trava_pedal','Arruela e cupilha do pedal','trava_pedal',z(PZ+60),1,{qtd:1,fonte:MS+'13-22',texto:'Prendem o pedal no eixo. A cupilha é nova a cada montagem.'}),
    p('mola_pedal','Mola do pedal','mola_pedal',z(0),9,{qtd:1,mostra:'montado',texto:'Puxa o pedal de volta para cima.'}),
    p('eixo_pedal','Eixo do pedal','eixo_pedal',z(0),24,{qtd:1,mostra:'montado',texto:'Faz parte do suporte do pedal. Leva graxa antes de montar.',fonte:MS+'13-22'}),
    p('vareta','Vareta do freio','vareta',z(PZ),8,{qtd:1,outros:'tirante do freio',texto:'Liga o pedal ao braço do freio de trás. Uma ponta tem rosca, para regular.'}),
    p('cupilha_vareta','Cupilha da vareta','cupilha_vareta',z(PZ+40),2,{qtd:1,fonte:MS+'13-22',texto:'Prende a vareta no pedal. É nova a cada montagem.'}),
    p('mola_vareta','Mola da vareta','mola_vareta',z(PZ),7,{qtd:1,texto:'Empurra o braço de volta quando você solta o pedal.'})].map(q=>({...q,grupo:'No pedal'})),
   ...[p('porca_regulagem','Porca de regulagem','porca_regulagem_tras',v([X,-55],[z(1),PZ]),3,{qtd:1,fonte:M.fFolga[1],texto:'Regula a folga do pedal. Apertar diminui a folga. Depois, gire a roda: ela tem de rodar livre.'}),
    p('pino_conexao','Pino do braço','pino_conexao_tras',z(PZ),4,{qtd:1,texto:'Fica na ponta do braço. A vareta passa por dentro dele.'}),
    ...comuns('tras',1),
    p('braco_limitador','Braço limitador','braco_limitador borracha_limitador',{braco_limitador:v([Y,-45],[z(1),410]),borracha_limitador:v([Y,-45],[z(1),372])},12,{qtd:1,texto:'Prende o espelho na balança e não deixa ele girar junto com a roda.'}),
    p('paraf_limitador','Parafuso do braço limitador','paraf_limitador cupilha_limitador',{paraf_limitador:v([Y,-45],[z(1),470]),cupilha_limitador:v([Y,-45],[z(1),510])},6,{qtd:1,aperto:M.bracoLim,fonte:M.fLim,texto:'A porca leva uma cupilha, que é nova a cada montagem. Sem ela, a porca pode soltar.'})].map(q=>({...q,grupo:'Na roda'}))]};
  const partes=[freioD,freioT];
  /* setas de "Quando trocar" */
  const malha=k=>feitas.find(f=>f.id===k).pos,sap=(s,C,q)=>{const P=malha(`r_lona1_${s}__gasta`);let n=0,x=0,y=0,f=0;for(let i=0;i<P.length;i+=3){x+=P[i];y+=P[i+1];n++;f=Math.max(f,q*P[i+2])}const a=Math.atan2(y/n-C[1],x/n-C[0]);return r1([C[0]+52*Math.cos(a),C[1]+52*Math.sin(a),q*f])};
  const ind=(s,mov)=>{const P=malha(`r_placa_indicadora_${s}__gasta`),[a,b]=mov.came.pivo;let m=0,o;for(let i=0;i<P.length;i+=3){const d=Math.hypot(P[i]-a,P[i+1]-b);if(d>m){m=d;o=[P[i],P[i+1],P[i+2]]}}return r1(o)};
  const troca=[['freio_dianteiro','diant',D,-1,fr.freio.dianteiro,'3-20','manete','1-9','12-6'],['freio_traseiro','tras',T,1,fr.freio.traseiro,'3-21','pedal','1-10','13-5']].flatMap(([parte,s,C0,q,mov,pg,quem,pt,pf])=>[
   {parte,nome:'Sapatas de freio',boa:R(`sapata1_${s} lona1_${s}`),gasta:R(`sapata1_${s} lona1_${s}__gasta`),aponta:sap(s,C0,q),olha:[.3,.45,q],limite:'Seta do braço na marca do espelho. O manual não dá espessura em milímetros.',medir:`Aperte o ${quem} até o fim e olhe a seta por fora. Chegou na marca, abra o freio e troque as duas sapatas.`,cliente:'Freio fraco, folga que volta logo depois de regular, ou barulho de ferro raspando.',junto:['As duas sapatas da mesma roda','Molas das sapatas, se estiverem fracas'],fonte:MS+pg+' e '+pf},
   {parte,nome:'Seta do desgaste',boa:R(`espelho_freio_${s} braco_freio_${s} paraf_braco_freio_${s} placa_indicadora_${s}`),gasta:R(`espelho_freio_${s} braco_freio_${s}__gasta paraf_braco_freio_${s}__gasta placa_indicadora_${s}__gasta`),aponta:ind(s,mov),olha:[s==='diant'?.15:-.15,.25,q],limite:'Seta alinhada com a marca do espelho, com o freio apertado.',medir:`Peça para alguém segurar o ${quem} apertado e compare a seta com a marca em relevo.`,cliente:`O ${quem} fica cada vez mais longo.`,junto:['Sapatas de freio'],fonte:MS+pg},
   {parte,nome:'Tambor de freio',boa:R(`tambor_${s}`),gasta:R(`tambor_${s}__gasta`),aponta:null,olha:[.35,.25,q],limite:'111,0 mm por dentro (novo, 110,0 mm).',medir:'Paquímetro por dentro, em mais de um lugar. Se ainda está no limite, troque só as sapatas.',cliente:'Freio fraco mesmo com sapata nova, ou o '+quem+' pulsando.',junto:['Sapatas de freio'],fonte:MS+pt+' e 3-20'}]);
  Object.assign(freioD.pecas.find(x=>x.id==='cabo'),{caminho:fr.caminho.map(r1),raio:4.2,liga:['manete','braco']});
  for(const q of partes)for(const x of q.pecas)for(const k of x.malhas){usadas.add(k);if(!tem.has(k))falta.push(q.id+': '+k);if(!Array.isArray(x.sai)&&!x.sai[k])falta.push(q.id+': sai de '+k)}
  for(const x of troca)for(const k of [...x.boa,...x.gasta])if(!tem.has(k))falta.push('troca: '+k);
  for(const k of tem)if(!usadas.has(k)&&!/__/.test(k))falta.push('sem ficha: '+k);
  if(falta.length)console.log('CONFERIR',falta.join(' | '));
  const movimento={nota:'Medidas em mm da moto: x para a frente, y para cima, z para a direita. Os cursos do manete, do pedal, do cabo e da vareta são aproximados: não escrever número na tela.',rodas:{d:D.slice(0,2),t:T.slice(0,2)},
   freio:{...fr.freio,aciona:{manete:['dianteiro'],pedal:['traseiro']},vidro:R('espelho_freio_diant espelho_freio_tras')}};
  writeFileSync(new URL(`../${id}/pecas.json`,import.meta.url),JSON.stringify({moto:M.moto,aviso_anos:M.aviso,partes,movimento,troca},null,1));
  console.log('fichas',partes.map(q=>q.id+' '+q.pecas.length).join(', '));
}
