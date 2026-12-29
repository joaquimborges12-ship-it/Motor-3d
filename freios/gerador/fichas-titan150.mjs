// Fichas da CG 150 Titan 2015, com freio combinado. As peças do freio são as mesmas da CG 160 de 2016; os números, não: aqui só entra o que tem fonte para a 150 (dados-titan.md).
import {grava,listaPastilhas,inclui} from './fichas-titan.mjs';
import {par} from './pastilhas-soltas.mjs';
export {grava,listaPastilhas};
const B='Manual de Serviços Básico Honda (2017), página ',NO='Honda, linha 2015 (Motonline)',P13='Manual do proprietário Honda CG 150 Titan 2013, página ',N13='. Valor do manual de 2013; confira o do ano da moto.',GR='O mínimo vem gravado no disco (MIN. TH.).',KIT='Loja Moto Clube Honda, kit de 2009 a 2015';
const TIRA=/Suplemento Honda CG 160|proprietário Honda CG 160/;
/* apaga número e fonte que vieram do manual da CG 160 */
const limpa=x=>{if(!TIRA.test(x.fonte||''))return;for(const k of ['medida','aperto','limite','fonte','dado'])delete x[k]};
const de2015={moto:'CG 150 Titan ESD e EX, de 2015',anos:[2015,2015],disco:'3,5 mm de espessura, gravado no disco (MIN. TH.).',n21:'',sff:'',de:'',dc:43,dp:16,
 aviso:'Só a Titan de 2015 tem freio combinado: a de 2014 é outra no freio. A EX tem roda de liga e a ESD tem roda de raios: escolha na roda.',
 pastilhas:[{id:'f15',parte:'freio_dianteiro',nome:'Dianteira, freio combinado',versao:'Titan 150 de 2015, pinça de três êmbolos',anos:'2015',codigos:[],medida:'',diferenca:'A chapa parece a da CG 160 de 2016. Na foto de reposição a lona é inteira, sem sulcos. Uma termina em garfo e a outra em ponta. A de 2014, da pinça de dois êmbolos, não serve. Confira pelo chassi antes de vender.',fonte:'Forma: foto da peça de reposição Fabreck 787',montada:true,malhas:par('f15',['f15_garfo',1],['f15_ponta',1])}].map(m=>({...m,malhas:Object.fromEntries(Object.entries(m.malhas).map(([k,q])=>[k,{...q,forma:q.forma[0],espelha:true}]))})),
 partes(partes,{p,v,z,X,Y,f,C}){
  for(const q of partes)for(const x of q.pecas)limpa(x);
  const P=Object.fromEntries(partes.map(q=>[q.id,Object.fromEntries(q.pecas.map(x=>[x.id,x]))])),põe=(parte,id,o)=>{const x=P[parte][id];if(!x)throw new Error(parte+' '+id);Object.assign(x,o)};
  const FD='freio_dianteiro',FT='freio_traseiro',IND={limite:'Indicador de desgaste',fonte:B+'2-24'};
  põe(FD,'mestre',{texto:'O manete empurra o êmbolo aqui dentro e o fluido vai para a pinça. O visor mostra o nível. Use o fluido escrito na tampa.'});
  põe(FD,'disco',{fonte:'Gravação na própria peça; '+NO});põe(FD,'pastilha_dentro',{...IND,texto:'Termina em garfo, que encaixa no pino do suporte. Quem aperta esta é o corpo da pinça. Vem no jogo com a de fora.'});põe(FD,'pastilha_fora',{...IND,texto:'Termina em ponta, sem garfo. Fica do lado dos êmbolos, que empurram ela direto. Vem no jogo com a de dentro.'});
  põe(FD,'embolo',{fonte:B+'4-52',texto:'O manete empurra os dois das pontas. O pedal, quando você pisa mais forte, empurra o do meio, que é menor.'});
  põe(FT,'pedal',{fonte:B+'4-52 e 4-53'});põe(FT,'mestre_cbs',{fonte:B+'4-52',texto:'Manda fluido para o êmbolo do meio da pinça da frente. É separado do cilindro do manete e tem reservatório próprio.'});
  põe(FT,'reservatorio_cbs',{fonte:B+'4-52',texto:'Guarda o fluido do pedal. A moto tem dois reservatórios: confira o nível deste e o do guidão. Use o fluido escrito na tampa.'});
  põe(FT,'sapatas',{limite:'Seta do braço na marca do espelho, com o freio apertado',fonte:B+'2-25 e 4-33'});põe(FT,'placa_indicadora',{fonte:B+'2-25'});põe(FT,'tambor',{fonte:NO});
  põe('relacao','corrente',{dado:'428, 118 elos',medida:'Passo 428; folga de 15 a 25 mm',limite:'Com 50 mm ou mais ela pode soltar',fonte:P13+'6-13'+N13});
  põe('relacao','pinhao',{dado:'16 dentes',medida:'16 dentes',limite:'Dente gasto ou quebrado',fonte:KIT});põe('relacao','coroa',{dado:'43 dentes',medida:'43 dentes; relação final 2,687',limite:'Dente gasto ou quebrado',fonte:P13+'10-3'+N13});
  partes.find(q=>q.id==='relacao').resumo='Corrente, coroa de 43 e pinhão de 16 dentes';
  for(const k of ['cima','baixo'])põe('direcao','esferas_'+k,{qtd:18,dado:'18 esferas',fonte:'Manual de serviços Honda CG 150 2009 a 2010, página 13-35. O jogo da caixa de direção é o mesmo de 2004 a 2015.'});
  const S=partes.find(q=>q.id==='suspensao_dianteira');S.resumo='Bengalas por dentro, molas e retentores';S.pecas=[
   p('bujao','Parafuso de cima','bujao_bengala_d anel_bujao_d',{bujao_bengala_d:f(90,75),anel_bujao_d:f(90,48)},1,{qtd:2,outros:'bujão da bengala',texto:'Fecha o tubo em cima e aperta a mola. Leva um anel de vedação, que é novo na montagem.'}),
   p('mola','Mola','mola_bengala_d',f(250),2,{qtd:2,texto:'Segura o peso e devolve a frente. Vai uma em cada bengala. As espiras mais juntas ficam para baixo. Troque as duas.'}),
   p('tubo','Tubo interno','tubo_bengala_d',f(90),7,{qtd:2,codigo:C.tubo,outros:'cilindro interno, cromado',texto:'A barra cromada que corre dentro da canela. Risco no cromado corta o retentor, e batida entorta ele.'}),
   p('pistao','Haste com pistão','pistao_bengala_d anel_pistao_bengala_d',{pistao_bengala_d:f(170),anel_pistao_bengala_d:f(170,28)},6,{qtd:2,texto:'Fica presa no fundo da canela. O óleo passa pelos furos dela e freia o sobe e desce da mola.'}),
   p('mola_retorno','Mola de retorno','mola_retorno_d',f(170,-185),5,{qtd:2,texto:'Amortece o fim do curso quando a roda desce de uma vez.'}),
   p('trava_oleo','Trava do óleo','trava_oleo_d',f(170,-110),12,{qtd:2,texto:'No fim do curso ela prende um pouco de óleo, e a bengala não bate seco.'}),
   p('guarda_po','Guarda-pó da bengala','guarda_po_d',f(0,185),3,{qtd:2,outros:'retentor de pó',texto:'Não deixa a poeira chegar no retentor da bengala.'}),
   p('trava','Anel trava','trava_retentor_d',f(0,156),4,{qtd:2,texto:'Prende o retentor no lugar.'}),
   p('retentor','Retentor de óleo','retentor_d',f(0,128),8,{qtd:2,texto:'Segura o óleo dentro da bengala. Óleo escorrendo no tubo é sinal de retentor vazando. Desmontou, monte novo.'}),
   p('arruela','Arruela de apoio','arruela_retentor_d',f(0,98),9,{qtd:2,texto:'Fica embaixo do retentor e apoia ele por igual.'}),
   p('bucha','Bucha guia','bucha_guia_d',f(0,58),10,{qtd:2,texto:'Luva onde o tubo corre. Com folga, a frente bate.'}),
   p('canela','Canela','canela_d',f(0),13,{qtd:2,dado:'135 mm na roda',medida:'Curso da roda de 135 mm',fonte:NO,outros:'cilindro externo, copo',texto:'A parte de baixo, onde vai o eixo da roda. A pinça do freio prende na da direita, então os dois lados são diferentes.'}),
   p('paraf_fundo','Parafuso do fundo','paraf_fundo_bengala_d arruela_fundo_bengala_d',{paraf_fundo_bengala_d:f(0,-80),arruela_fundo_bengala_d:f(0,-42)},11,{qtd:2,texto:'Parafuso Allen que prende a haste por baixo. A arruela de vedação é nova na montagem.'})];
  põe('suspensao_traseira','amortecedor',{dado:'106 mm na roda',medida:'Curso da roda de 106 mm',fonte:NO,texto:'É vendido montado, com a mola. Aqui um está aberto só para você ver por dentro. Se vazar óleo ou a traseira ficar balançando, troque os dois.'});
  põe('roda_dianteira','pneu',{dado:'80/100-18',medida:'80/100-18',limite:'Indicador de desgaste aparecendo',fonte:P13+'10-3'+N13});põe('roda_traseira','pneu',{dado:'90/90-18',medida:'90/90-18',limite:'Indicador de desgaste aparecendo',fonte:P13+'10-3'+N13});
  for(const r of ['roda_dianteira','roda_traseira'])P[r].roda.texto+=' Os cinco braços são duplos. É a da versão EX; a ESD tem raios.'},
 troca(troca,R){for(const t of troca){const k=t.nome,b={Pastilhas:'2-24','Sapatas de freio':'2-25 e 4-33','Seta do desgaste':'2-25',Pneu:'2-32'}[k];if(b)t.fonte=B+b;
   if(k==='Corrente'){t.limite='Folga certa de 15 a 25 mm. Com 50 mm ou mais ela pode soltar. Se o esticador chegou no fim e ainda tem folga, troque.';t.fonte=P13+'6-13'+N13}
   if(k==='Bengala')Object.assign(t,{boa:R('mola_bengala_d'),limite:'Vazamento de óleo, tubo riscado ou torto, ou folga entre o tubo e a canela.',medir:'Aperte o freio da frente e force o guidão para baixo algumas vezes: a frente tem de descer e voltar macia, sem barulho.',junto:['Retentor de óleo','Guarda-pó','Anéis de vedação','Óleo, com a mesma quantidade nos dois lados'],fonte:B+'2-31'});
   if(TIRA.test(t.fonte))throw new Error('fonte da 160 em '+k)}}};
/* Rodas de raio da ESD: a lista completa de cada roda, com o que é igual ao da roda de liga repetido. cubo: código do cubo da frente */
const comRaios=(M,cubo)=>({...M,partes(partes,a){M.partes(partes,a);const {p,z}=a;
  for(const eh of [true,false]){const s=eh?'diant':'tras',k=eh?-1:-1,L=partes.find(x=>x.id==='roda_'+(eh?'dianteira':'traseira')),n=x=>`${x}_${s}_raios`,q=x=>z(x*k),N=JSON.parse(JSON.stringify(L));
   N.id+='_raios';N.versao='Raios (ESD)';N.resumo=eh?'Pneu, câmara, aro, raios, cubo e rolamentos':'Pneu, câmara, aro, raios, cubo, coroa e rolamentos';L.versao='Liga leve (EX)';
   N.pecas=N.pecas.filter(x=>x.id!=='roda'&&x.id!=='valvula');const pn=N.pecas.find(x=>x.id==='pneu'),i=N.pecas.indexOf(pn);pn.sai=q(1150);pn.texto='Olhe o indicador no fundo dos sulcos, no meio da banda. Nesta roda ele leva câmara. Trocou o pneu, troque a câmara.';
   N.pecas.splice(i+1,0,p('camara','Câmara de ar',n('camara')+' '+n('valvula'),q(860),20,{qtd:1,texto:'Segura o ar. Câmara velha não deve ir em pneu novo.'}),
    p('fita','Fita do aro',n('fita'),q(690),21,{qtd:1,texto:'Protege a câmara das pontas dos raios.'}),
    p('aro','Aro',n('aro'),q(530),22,{qtd:1,codigo:eh?'H4470-KRM-850':'H4270-KRM-860',dado:'18 pol.',limite:'Trinca, amassado ou empeno',texto:'Só o aro, sem raios e sem cubo.',...M.aro}),
    p('raios','Raios e niples',['raios_fora','raios_dentro','niples'].map(n).join(' '),q(380),23,{qtd:36,texto:'Raio solto ou torto deixa a roda balançando.',...M.raios}));
   N.pecas.push(eh?p('cubo','Cubo da roda',n('cubo'),z(0),24,{qtd:1,codigo:cubo,texto:'No meio da roda. Os raios prendem nele, e o disco de freio no lado direito.'})
    :p('cubo','Cubo com tambor',n('cubo')+' tambor_tras',z(0),24,{qtd:1,codigo:'H4260-KRM-860',limite:'Trinca',texto:'No meio da roda. O tambor de freio fica no lado direito. No esquerdo entram os coxins e o suporte da coroa.'}));
   partes.push(N)}
  for(const y of partes)for(const x of y.pecas)for(const k in x)if(x[k]===undefined)delete x[k]},
 troca(l,R){M.troca?.(l,R);for(const t of l.filter(t=>t.nome==='Pneu'))l.push({...t,parte:t.parte+'_raios',junto:['Câmara de ar']})}});
inclui('cg150-titan-2015',comRaios(de2015));
/* ================= 2011 a 2014: sem freio combinado, pinça de alumínio de dois êmbolos, roda EX de seis raios ================= */
const P0='Manual do proprietário Honda CG 150 Titan 2013',N0=', de 2013. Confira o do ano da moto.',RECUSA=/cbs|equalizador|mola_retardo/;
const espelhada=m=>({...m,malhas:Object.fromEntries(Object.entries(m.malhas).map(([k,q])=>[k,{...q,forma:q.forma[0],espelha:true}]))});
inclui('cg150-titan-2011',comRaios({...de2015,moto:'CG 150 Titan ESD e EX, de 2011 a 2014',anos:[2011,2014],disco:GR,
 aviso:'O desenho mostra a moto de 2011 a 2013. A de 2014 tem carenagem nova, painel digital sem cabo na roda, e a roda de liga dela tem cinco raios duplos. A EX tem roda de liga e a ESD tem roda de raios: escolha na roda. Até 2014 o pedal só freia a roda de trás: freio combinado é da 2015.',
 pastilhas:[{id:'kpp',parte:'freio_dianteiro',nome:'Dianteira',versao:'Titan 150 com disco, pinça de dois êmbolos',anos:'2009 a 2014',codigos:[{codigo:'H0645-KPP-902',anos:'2009 a 2014'}],medida:'',diferenca:'É comprida e tem três sulcos. As duas do jogo são diferentes: uma termina em garfo e a outra em ponta reta. A de 2004 a 2008 é quadrada, com dois furos. A de 2015, do freio combinado, também é outra.',fonte:'Código: Moto Clube Honda. Forma: fotos da peça',montada:true,malhas:par('kpp','kpp_garfo','kpp_ponta')}],
 partes(partes,a){de2015.partes(partes,a);const {p,v,z,X}=a;
  for(const q of partes)q.pecas=q.pecas.filter(x=>!RECUSA.test(x.id));
  const q=k=>partes.find(x=>x.id===k),põe=(parte,id,o)=>{const x=q(parte).pecas.find(y=>y.id===id);if(!x)throw new Error(parte+' '+id);Object.assign(x,o)},R=l=>l.split(' ').map(x=>'r_'+x),FD='freio_dianteiro',FT='freio_traseiro';
  q(FD).resumo='Disco, pastilhas, pinça de dois êmbolos e cilindro mestre';q(FT).resumo='Tambor, sapatas, vareta e pedal';
  põe(FD,'disco',{fonte:'Motonline, testes de 2011 e 2013'});
  põe(FD,'flexivel',{texto:'Leva o fluido do cilindro mestre até a pinça. Trocou, monte arruelas novas e faça a sangria.'});
  põe(FD,'presilha_mangueira',{nome:'Presilhas da mangueira',texto:'Seguram a mangueira longe da roda e do guidão.'});
  põe(FD,'pastilha_fora',{texto:'Termina em ponta reta, sem garfo. Fica do lado dos êmbolos, que empurram ela direto. O código é do jogo com as duas.'});
  põe(FD,'pastilha_dentro',{texto:'Termina em garfo, que encaixa no pino do suporte. Quem aperta esta é o corpo da pinça. O código é do jogo com as duas.'});
  põe(FD,'embolo',{malhas:R('embolo_pinca1 embolo_pinca2'),qtd:2,texto:'O manete empurra os dois ao mesmo tempo.',fonte:undefined});
  põe(FD,'guarda_po',{malhas:R('guarda_po_embolo1 guarda_po_embolo2'),qtd:2});põe(FD,'vedador',{malhas:R('vedador_embolo1 vedador_embolo2'),qtd:2});
  põe(FD,'pinca',{texto:'O corpo de alumínio com os dois cilindros. É deslizante: os êmbolos ficam de um lado só e ela corre para apertar a outra pastilha.'});
  const sd=[-.77,.6,.2];põe(FD,'sangrador',{nome:'Sangrador',malhas:R('sangrador'),qtd:1,sai:v([z(430),1],[sd,34]),texto:'Por ele sai o ar do sistema.'});põe(FD,'tampa_sangrador',{nome:'Tampa do sangrador',malhas:R('tampa_sangrador'),qtd:1,sai:v([z(430),1],[sd,62]),texto:'Não deixa o barro entupir o sangrador.'});
  põe(FD,'paraf_oco',{nome:'Parafuso de óleo da pinça',qtd:1,texto:'É furado por dentro: segura a mangueira e o fluido passa por ele.'});põe(FD,'arruela_oco',{qtd:2});
  põe(FT,'pedal',{dado:'15 a 25 mm',medida:'Folga: de 15 a 25 mm na ponta do pedal',fonte:P0+N13,texto:'Aciona só o freio de trás. Esta moto não tem freio combinado.'});
  põe(FT,'vareta',{texto:'Liga o pedal ao braço do freio de trás. Uma ponta tem rosca, para regular.'});põe(FT,'cupilha_vareta',{texto:'Prende a vareta no pedal. É nova a cada montagem.'});
  põe(FT,'tambor',{fonte:B+'2-25'});
  põe('suspensao_dianteira','canela',{dado:'130 mm na roda',medida:'De 2011 a 2013, curso da roda de 130 mm e 142 cm³ de óleo em cada bengala',fonte:P13+'10-1 e 10-3'+N13});
  põe('suspensao_traseira','amortecedor',{dado:'101 mm na roda',medida:'De 2011 a 2013, curso da roda de 101 mm',fonte:P13+'10-3'+N13});
  põe('roda_dianteira','porca',{dado:'62 N.m',aperto:'62 N.m',fonte:P0+N13});põe('roda_traseira','porca',{dado:'88 N.m',aperto:'88 N.m',fonte:P0+N13});
  {const RD='roda_dianteira',MI='Manual de serviços Honda CG 150 2009 a 2010, página 13-18 a 13-23; '+P0+', página 6-21 e 6-22',L=q(RD).pecas,i=L.findIndex(y=>y.id==='bucha');
   põe(RD,'bucha',{nome:'Espaçador lateral',malhas:R('bucha_diant_d'),qtd:1,sai:z(200),texto:'Fica no eixo, só no lado direito. No esquerdo, o lugar dele é da caixa do velocímetro.'});
   põe(RD,'retentor',{sai:{r_retentor_diant_d:z(150),r_retentor_diant_e:z(-195)},texto:'Um de cada lado. Não deixa água e barro entrarem no rolamento. O esquerdo é maior e abraça a ponta da caixa do velocímetro. É novo na montagem.'});
   L.splice(i+1,0,p('caixa_veloc','Caixa da engrenagem do velocímetro','caixa_veloc',z(-250),9,{qtd:1,outros:'engrenagem do velocímetro',fonte:MI,texto:'O cubo gira a engrenagem, e ela gira o cabo do velocímetro. Na montagem, encaixe a fenda na lingueta da canela.'}),
    p('retentor_veloc','Retentor da engrenagem','retentor_veloc',z(-150),10,{qtd:1,fonte:MI,texto:'As linguetas dele entram no cubo. É por elas que a roda gira a engrenagem.'}),
    p('cabo_veloc','Cabo do velocímetro','cabo_veloc',z(0),11,{qtd:1,mostra:'montado',fonte:MI,texto:'Sobe da caixa até o painel. Cabo partido ou solto deixa o velocímetro parado.'}))}
  for(const r of ['roda_dianteira','roda_traseira']){const x=q(r).pecas.find(y=>y.id==='roda');x.texto=x.texto.replace(/ Os cinco braços.*$/,' Os seis raios são largos, e é a roda da versão EX de 2009 a 2013. A EX de 2014 tem cinco raios duplos, e a ESD tem roda de raios finos.')}
  for(const y of partes)for(const x of y.pecas)for(const k in x)if(x[k]===undefined)delete x[k]}},'H4460-KRM-860 (2011 a 2013)'));
