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
  põe('suspensao_traseira','paraf_cima',{nome:'Fixação de cima'});põe('suspensao_traseira','paraf_baixo',{nome:'Fixação de baixo'});
  põe('roda_dianteira','pneu',{dado:'80/100-18',medida:'80/100-18',limite:'Indicador de desgaste aparecendo',fonte:P13+'10-3'+N13});põe('roda_traseira','pneu',{dado:'90/90-18',medida:'90/90-18',limite:'Indicador de desgaste aparecendo',fonte:P13+'10-3'+N13});
  for(const r of ['roda_dianteira','roda_traseira'])P[r].roda.texto+=' Os cinco braços são duplos. É a da versão EX; a ESD tem raios.'},
 troca(troca,R){for(const t of troca){const k=t.nome,b={Pastilhas:'2-24','Sapatas de freio':'2-25 e 4-33','Seta do desgaste':'2-25',Pneu:'2-32'}[k];if(b)t.fonte=B+b;
   if(k==='Corrente'){t.limite='Folga certa de 15 a 25 mm. Com 50 mm ou mais ela pode soltar. Se o esticador chegou no fim e ainda tem folga, troque.';t.fonte=P13+'6-13'+N13}
   if(k==='Bengala')Object.assign(t,{boa:R('mola_bengala_d'),limite:'Vazamento de óleo, tubo riscado ou torto, ou folga entre o tubo e a canela.',medir:'Aperte o freio da frente e force o guidão para baixo algumas vezes: a frente tem de descer e voltar macia, sem barulho.',junto:['Retentor de óleo','Guarda-pó','Anéis de vedação','Óleo, com a mesma quantidade nos dois lados'],fonte:B+'2-31'});
   if(TIRA.test(t.fonte))throw new Error('fonte da 160 em '+k)}}};
/* Rodas de raio da ESD: a lista completa de cada roda, com o que é igual ao da roda de liga repetido. cubo: código do cubo da frente */
/* so: a caixa só tem roda de raios, então ela fica no lugar da de liga e com os nomes comuns */
export const comRaios=(M,cubo,so)=>({...M,partes(partes,a){M.partes(partes,a);const {p,z}=a;
  for(const eh of [true,false]){const s=eh?'diant':'tras',k=eh?-1:-1,L=partes.find(x=>x.id==='roda_'+(eh?'dianteira':'traseira')),n=x=>so?`${x}_${s}`:`${x}_${s}_raios`,q=x=>z(x*k),N=JSON.parse(JSON.stringify(L));
   if(!so){N.id+='_raios';N.versao='Raios (ESD)';L.versao='Liga leve (EX)'}N.resumo=eh?'Pneu, câmara, aro, raios, cubo e rolamentos':'Pneu, câmara, aro, raios, cubo, coroa e rolamentos';
   N.pecas=N.pecas.filter(x=>x.id!=='roda'&&x.id!=='valvula');const pn=N.pecas.find(x=>x.id==='pneu'),i=N.pecas.indexOf(pn);pn.sai=q(1150);pn.texto='Olhe o indicador no fundo dos sulcos, no meio da banda. Nesta roda ele leva câmara. Trocou o pneu, troque a câmara.';
   N.pecas.splice(i+1,0,p('camara','Câmara de ar',n('camara')+' '+n('valvula'),q(860),20,{qtd:1,texto:'Segura o ar. Câmara velha não deve ir em pneu novo.'}),
    p('fita','Fita do aro',n('fita'),q(690),21,{qtd:1,texto:'Protege a câmara das pontas dos raios.'}),
    p('aro','Aro',n('aro'),q(530),22,{qtd:1,codigo:eh?'H4470-KRM-850':'H4270-KRM-860',dado:'18 pol.',limite:'Trinca, amassado ou empeno',texto:'Só o aro, sem raios e sem cubo.',...M.aro}),
    p('raios','Raios e niples',['raios_fora','raios_dentro','niples'].map(n).join(' '),q(380),23,{qtd:36,texto:'Raio solto ou torto deixa a roda balançando.',...M.raios}));
   N.pecas.push(eh?p('cubo','Cubo da roda',n('cubo'),z(0),24,{qtd:1,codigo:cubo,texto:'No meio da roda. Os raios prendem nele, e o disco de freio no lado direito.'})
    :p('cubo','Cubo com tambor',n('cubo')+' tambor_tras',z(0),24,{qtd:1,codigo:'H4260-KRM-860',limite:'Trinca',texto:'No meio da roda. O tambor de freio fica no lado direito. No esquerdo entram os coxins e o suporte da coroa.'}));
   if(so){partes[partes.indexOf(L)]=N}else partes.push(N)}
  M.depois?.(partes,a);
  for(const y of partes)for(const x of y.pecas)for(const k in x)if(x[k]===undefined)delete x[k]},
 troca(l,R,x){M.troca?.(l,R,x);for(const t of l.filter(t=>t.nome==='Pneu'))if(so)t.junto=['Câmara de ar'];else l.push({...t,parte:t.parte+'_raios',junto:['Câmara de ar']})}});
inclui('cg150-titan-2015',comRaios(de2015));
/* ================= 2011 a 2014: sem freio combinado, pinça de alumínio de dois êmbolos, roda EX de seis raios ================= */
const P0='Manual do proprietário Honda CG 150 Titan 2013',N0=', de 2013. Confira o do ano da moto.',RECUSA=/cbs|equalizador|mola_retardo/;
const espelhada=m=>({...m,malhas:Object.fromEntries(Object.entries(m.malhas).map(([k,q])=>[k,{...q,forma:q.forma[0],espelha:true}]))});
export const de2011={...de2015,moto:'CG 150 Titan ESD e EX, de 2011 a 2014',anos:[2011,2014],disco:GR,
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
   põe(RD,'retentor',{sai:{r_retentor_diant_d:z(150),r_retentor_diant_e:z(-195)},texto:'Um de cada lado. Não deixa água e barro entrarem no rolamento. O esquerdo é maior e abraça a ponta da caixa do velocímetro. São novos na montagem.'});
   L.splice(i+1,0,p('caixa_veloc','Caixa da engrenagem do velocímetro','caixa_veloc',z(-250),9,{qtd:1,outros:'engrenagem do velocímetro',fonte:MI,texto:'O cubo gira a engrenagem, e ela gira o cabo do velocímetro. Na montagem, encaixe a fenda na lingueta da canela.'}),
    p('retentor_veloc','Retentor da engrenagem','retentor_veloc',z(-150),10,{qtd:1,fonte:MI,texto:'As linguetas dele entram no cubo. É por elas que a roda gira a engrenagem.'}),
    p('cabo_veloc','Cabo do velocímetro','cabo_veloc',z(0),11,{qtd:1,mostra:'montado',fonte:MI,texto:'Sobe da caixa até o painel. Cabo partido ou solto deixa o velocímetro parado.'}))}
  for(const r of ['roda_dianteira','roda_traseira']){const x=q(r).pecas.find(y=>y.id==='roda');x.texto=x.texto.replace(/ Os cinco braços.*$/,' Os seis raios são largos, e é a roda da versão EX de 2009 a 2013. A EX de 2014 tem cinco raios duplos, e a ESD tem roda de raios finos.')}
  for(const y of partes)for(const x of y.pecas)for(const k in x)if(x[k]===undefined)delete x[k]}};
inclui('cg150-titan-2011',comRaios({...de2011,raios:{texto:'Raio solto ou torto deixa a roda balançando. Em roda nova eles afrouxam nos primeiros 1.000 km: confira o aperto.',fonte:P0+', página 6-20. Confira o do ano da moto.'}},'H4460-KRM-860 (2011 a 2013)'));
/* ================= 2004 a 2010, ESD: disco com pinça de um êmbolo e só roda de raios. O desenho é a de 2004 a 2008 ================= */
const MC='Manual de serviços Honda CG 150 Titan carburada, página ',S4=' de 2004 a 2008',SO4='Valor'+S4+'. ';
const kpp=de2011.pastilhas[0];
export const de2004={...de2011,moto:'CG 150 Titan ESD, de 2004 a 2010',anos:[2004,2010],disco:'3,5 mm de espessura; empeno de 0,10 mm',aro:{limite:'Empeno de 1,0 mm, para o lado e para cima',fonte:MC+'1-9'},raios:{aperto:'3,7 N.m',fonte:MC+'1-14'},
 aviso:'O desenho mostra a moto de 2004 a 2008. A de 2009 e 2010 tem outra frente, pinça de alumínio de dois êmbolos e centro do disco preto: para o freio da frente dela, veja a caixa de 2011 a 2014. A ESD tem disco na frente; a KS e a ES têm tambor.',
 pastilhas:[{id:'n906',parte:'freio_dianteiro',nome:'Dianteira, pinça de um êmbolo',versao:'Titan 150 ESD'+S4,anos:'2004 a 2008',codigos:[{codigo:'H0645-KRM-861',anos:'2004 a 2008'}],medida:'',diferenca:'É quadrada, com dois furos em cima e um sulco no meio da lona. As duas do jogo são iguais. A de 2009 em diante é comprida e não serve.',paralelas:'Cobreq N-906',fonte:'Código: lojas Endomoto e Moto Clube Honda. Forma: fotos da peça original e da Cobreq N-906',montada:true,malhas:par('n906','n906','n906')},
  {...kpp,versao:'Titan 150 ESD de 2009 e 2010, pinça de dois êmbolos',anos:'2009 e 2010',codigos:[{codigo:'H0645-KPP-902',anos:'2009 e 2010'}],montada:false}],
 depois(partes,a){const {p,v,z}=a,PC=430,q=k=>partes.find(x=>x.id===k),R=l=>l.split(' ').map(x=>'r_'+x),põe=(parte,id,o)=>{const x=q(parte).pecas.find(y=>y.id===id);if(!x)throw new Error(parte+' '+id);Object.assign(x,o)},FD='freio_dianteiro',FT='freio_traseiro',SD='suspensao_dianteira',ST='suspensao_traseira',RD='roda_dianteira',RT='roda_traseira';
  const C=a.C;q(FD).resumo='Disco, pastilhas, pinça de um êmbolo e cilindro mestre';
  põe(FD,'mestre',{dado:'DOT 3 ou DOT 4',medida:'De 2004 a 2008, cilindro de 11,000 a 11,043 mm; fluido DOT 3 ou DOT 4',limite:'11,055 mm; trocar o fluido a cada 2 anos',fonte:MC+'1-9 e 3-3'});
  põe(FD,'embolo_mestre',{medida:'De 2004 a 2008, de 10,957 a 10,984 mm',limite:'10,945 mm',fonte:MC+'1-9'});
  põe(FD,'paraf_oco_mestre',{aperto:'34 N.m',fonte:MC+'14-2'});põe(FD,'paraf_oco',{aperto:'34 N.m',fonte:MC+'14-2'});
  põe(FD,'paraf_disco',{aperto:'42 N.m',fonte:MC+'1-14'});
  põe(FD,'disco',{medida:'240 mm de diâmetro; de 3,8 a 4,2 mm de espessura',limite:'3,5 mm de espessura; empeno de 0,10 mm',fonte:MC+'1-9 e 14-6',texto:'Gira junto com a roda. As pastilhas apertam as duas faces dele para parar a moto. O centro é claro até 2008 e preto de 2009 em diante.'});
  for(const [id,t] of [['pastilha_fora','Fica do lado do êmbolo, que empurra ela direto.'],['pastilha_dentro','Fica do lado da roda. Quem aperta esta é o corpo da pinça.']])põe(FD,id,{codigo:'H0645-KRM-861 (2004 a 2008)',limite:'Ranhura de desgaste',fonte:MC+'3-18',texto:t+' As duas do jogo são iguais: quadradas, com dois furos para os pinos. Gastou até a ranhura, troque as duas.'});
  põe(FD,'embolo',{nome:'Êmbolo da pinça',malhas:R('embolo_pinca1'),qtd:1,medida:'De 2004 a 2008, de 31,948 a 31,998 mm',limite:'31,94 mm',fonte:MC+'1-9',outros:'pistão',texto:'O manete empurra ele com o fluido, e ele aperta a pastilha de fora.'});
  põe(FD,'guarda_po',{nome:'Retentor de pó',malhas:R('guarda_po_embolo1'),qtd:1});põe(FD,'vedador',{nome:'Retentor do êmbolo',malhas:R('vedador_embolo1'),qtd:1,texto:'O anel de dentro do cilindro. Segura a pressão do fluido e puxa o êmbolo de volta quando você solta o freio. Desmontou, monte novo.'});
  põe(FD,'pinca',{medida:'De 2004 a 2008, cilindro de 32,030 a 32,080 mm',limite:'32,090 mm',fonte:MC+'1-9',texto:'Corpo preto com um cilindro só. É deslizante: o êmbolo fica de um lado e ela corre nos dois pinos para apertar a outra pastilha.'});
  põe(FD,'paraf_pinca',{aperto:'26 N.m',fonte:MC+'14-2 e 14-6',texto:'Prendem a pinça na bengala direita. São novos na montagem.'});
  põe(FD,'pino_pastilha',{nome:'Pinos das pastilhas',qtd:2,aperto:'17,2 N.m',fonte:MC+'14-2 e 14-6',texto:'Passam pelos dois furos das pastilhas e seguram elas na pinça. Na montagem, empurre as pastilhas contra a mola para os furos alinharem.'});
  {const L=q(FD).pecas;L.splice(L.findIndex(x=>x.id==='anel_pino'),1);const g='Na roda',F15=MC+'14-15 e 14-16',i=L.findIndex(x=>x.id==='coifa_pinca');
   L.splice(i+1,0,...[p('pino_deslizante','Pinos deslizantes','pino_deslizante anel_pino_deslizante',{pino_deslizante:z(PC+130),anel_pino_deslizante:z(PC+158)},10,{qtd:2,aperto:'22 N.m',fonte:F15,texto:'Atravessam a pinça e são rosqueados no suporte. A pinça corre neles, com graxa de silicone. O pino "A" leva um anel de vedação, que é novo na montagem.'}),
    p('bujao_pino_deslizante','Bujões dos pinos','bujao_pino_deslizante',z(PC+190),1,{qtd:2,fonte:F15,texto:'Tampas de borracha. Tire elas para chegar nos pinos deslizantes.'}),
    p('arruela_pino_deslizante','Arruelas dos pinos','arruela_pino_deslizante',z(275),12,{qtd:2,fonte:F15,texto:'Ficam entre a pinça e o suporte, uma em cada pino.'})].map(x=>({...x,grupo:g})))}
  põe(FD,'suporte_pinca',{texto:'Fica preso na bengala direita. A pinça corre em dois pinos presos nele.'});põe(FD,'coifa_pinca',{nome:'Protetores dos pinos',texto:'Borrachas que guardam a graxa dos pinos deslizantes. São novas na montagem. Rasgou, entra barro e a pinça trava.',fonte:MC+'14-15'});
  põe(FD,'sangrador',{aperto:'5,4 N.m',fonte:MC+'14-2'});
  põe(FT,'pedal',{dado:'20 a 30 mm',medida:'Folga: de 20 a 30 mm na ponta do pedal',fonte:MC+'3-19'});
  põe(FT,'sapatas',{fonte:MC+'3-18'});põe(FT,'tambor',{medida:'De 130,0 a 130,3 mm por dentro',limite:'131,0 mm por dentro',fonte:MC+'1-9'});põe(FT,'paraf_braco',{aperto:'10 N.m',fonte:MC+'1-14'});
  põe('relacao','corrente',{medida:'Passo 428; de 2004 a 2008, folga de 20 a 30 mm',limite:'511 mm em 41 pinos esticados (nova, 508 mm). Folga de 50 mm ou mais pode danificar o quadro.',fonte:MC+'3-14 e 3-15'});
  põe('relacao','pinhao',{fonte:'Loja Endomoto, kit de 2004 a 2008; loja Moto Clube Honda, kit de 2009 a 2015'});põe('relacao','coroa',{fonte:'Loja Endomoto, kit de 2004 a 2008; loja Moto Clube Honda, kit de 2009 a 2015'});põe('relacao','porca_coroa',{aperto:'64 N.m',fonte:MC+'1-14'});
  for(const k of ['cima','baixo'])põe('direcao','esferas_'+k,{fonte:MC+'12-32 e 12-34'});
  põe('direcao','porca',{aperto:'74 N.m',fonte:MC+'1-14'});põe('direcao','mesa_cima',{aperto:'44 N.m nos parafusos das bengalas',fonte:MC+'1-14'});põe('direcao','mesa_baixo',{aperto:'32 N.m nos parafusos das bengalas',fonte:MC+'1-14'});
  põe(SD,'bujao',{aperto:'22 N.m',fonte:MC+'1-14'});põe(SD,'paraf_fundo',{aperto:'20 N.m',fonte:MC+'1-14'});põe(SD,'mola',{dado:'468 mm',medida:'Comprimento livre de 468 mm',limite:'458 mm',fonte:MC+'1-9'});põe(SD,'tubo',{limite:'Empeno de 0,20 mm',fonte:MC+'1-9'});
  for(const k of ['retentor','guarda_po'])põe(SD,k,{codigo:C.retentor});
  põe(SD,'canela',{dado:'141,5 ± 2,5 cm³',medida:'De 2004 a 2008, óleo de 141,5 ± 2,5 cm³ em cada lado, nível de 171,5 mm; curso da roda de 130 mm',fonte:MC+'1-4 e 1-9'});
  põe(ST,'amortecedor',{medida:'Curso da roda de 101 mm',fonte:MC+'1-4'});põe(ST,'paraf_cima',{nome:'Porca de cima',outros:'porca-cega',aperto:'34 N.m',fonte:MC+'1-14 e 13-18',texto:'Prende o amortecedor no quadro.'});põe(ST,'paraf_baixo',{nome:'Parafuso de baixo',aperto:'10 N.m',fonte:MC+'1-14 e 13-18',texto:'Prende o amortecedor na balança.'});põe(ST,'porca_balanca',{aperto:'De 2004 a 2008, 88 N.m',fonte:MC+'1-14'});
  for(const [r,t,e] of [[RD,'1,5','62 N.m'],[RT,'2,0','88 N.m']]){põe(r,'porca',{dado:e,aperto:e,fonte:MC+'1-14'});põe(r,'eixo',{limite:'Empeno de 0,2 mm',fonte:MC+'1-9'});põe(r,'pneu',{limite:'Sulco de '+t+' mm',fonte:MC+'1-9',texto:'Meça no meio da banda. Trocou o pneu, troque a câmara.'})}
  põe(RD,'eixo',{codigo:undefined});põe(RD,'camara',{medida:'Pressão, pneu frio: 175 kPa (25 psi)',fonte:MC+'1-9'});põe(RT,'camara',{medida:'Pressão, pneu frio: 200 kPa (29 psi) sozinho e 225 kPa (33 psi) com garupa',fonte:MC+'1-9'});
  põe(RD,'caixa_veloc',{fonte:MC+'12-9 a 12-14'});põe(RD,'retentor_veloc',{fonte:MC+'12-11 e 12-13'});põe(RD,'cabo_veloc',{fonte:MC+'12-9 a 12-14'})},
 troca(l,R){de2011.troca(l,R);const o={Pastilhas:{limite:'Ranhura de desgaste: gastou até ela, troque.',medir:'Olhe a ranhura no canto da lona. Se uma pastilha chegou nela, troque as duas.',junto:['As duas pastilhas','Parafusos da pinça, que são novos na montagem'],fonte:MC+'3-18 e 14-6'},
   'Disco de freio':{limite:'3,5 mm de espessura (novo, de 3,8 a 4,2 mm). Também com trinca, risco fundo ou empeno acima de 0,10 mm.',fonte:MC+'1-9 e 14-6'},'Sapatas de freio':{fonte:MC+'3-18 e 13-12'},'Seta do desgaste':{fonte:MC+'3-18'},'Tambor de freio':{limite:'131,0 mm por dentro (novo, de 130,0 a 130,3 mm).',fonte:MC+'1-9'},
   Corrente:{limite:'511 mm em 41 pinos, com a corrente esticada (nova, 508 mm). De 2004 a 2008, folga certa de 20 a 30 mm; 50 mm ou mais pode danificar o quadro.',medir:'Tire a corrente, estique e meça 41 pinos, que são 40 elos. A folga se mede no meio do trecho de baixo, em neutro, em vários pontos da corrente.',fonte:MC+'3-14 e 3-15'},
   Bengala:{limite:'Mola: 458 mm de comprimento livre (nova, 468 mm).',medir:'Meça a mola fora da bengala, deitada e sem carga. Óleo escorrendo no tubo é retentor vazando.',fonte:MC+'1-9'}};
  for(const t of l){if(o[t.nome])Object.assign(t,o[t.nome]);if(t.nome==='Pneu')Object.assign(t,{limite:(t.parte==='roda_dianteira'?'1,5':'2,0')+' mm de sulco, no meio da banda.',medir:'Meça a fundura do sulco no meio da banda, com paquímetro ou medidor de sulco. Com '+(t.parte==='roda_dianteira'?'1,5':'2,0')+' mm ou menos, troque.',fonte:MC+'1-9'})}}};
inclui('cg150-titan-2004',comRaios(de2004,'H4460-KRM-860',true));
/* ================= 2004 a 2010, KS e ES: tambor na frente, puxado por cabo ================= */
export const deKS=(base,o)=>({...base,moto:o.moto,anos:o.anos,aviso:o.aviso,pastilhas:[],
 depois(partes,a){base.depois(partes,a);const {p,v,z,X,Y,C}=a,q=k=>partes.find(x=>x.id===k),k=x=>z(-x),MC=o.MC,P=o.pg,FD=q('freio_dianteiro'),FT=q('freio_traseiro'),RD=q('roda_dianteira'),ST=q('suspensao_traseira'),MD=[430,-560,-500],m=(...l)=>v([MD,1],...l),W=-440;
  {const x=q('suspensao_dianteira').pecas.find(x=>x.id==='canela');x.texto='A parte de baixo, onde vai o eixo da roda. O espelho do freio encaixa num ressalto da esquerda, então os dois lados são diferentes.'}
  FD.resumo='Tambor, sapatas, came e cabo';FD.olha=[.75,.28,-.65];FD.pecas=[
   ...[p('manete','Manete do freio','manete_d',m([X,75]),23,{qtd:1,dado:'10 a 20 mm',medida:'Folga: de 10 a 20 mm na ponta do manete',fonte:P.folga,texto:'Puxa o cabo do freio da frente. Não freia a roda de trás.'}),
    p('suporte_manete','Suporte do manete','suporte_manete_d',m(),24,{qtd:1,texto:'Abraça o guidão. O manete gira num parafuso preso nele.'}),
    p('cabo','Cabo do freio','cabo_diant terminal_cabo_diant terminal_cabo_manete ponta_cabo_diant',z(0),2,{qtd:1,mostra:'montado',fonte:P.folga,texto:'Vai do manete até o braço do freio. Leva lubrificação. Cabo desfiado, dobrado ou duro para correr tem de ser trocado.'})].map(x=>({...x,grupo:'No guidão'})),
   ...[p('porca_regulagem','Porca de regulagem','porca_regulagem_diant',v([X,70],[Y,-20],[z(1),W]),3,{qtd:1,fonte:P.folga,texto:'Regula a folga do manete. Apertar diminui a folga. O rebaixo dela tem de ficar assentado no pino do braço.'}),
    p('pino_conexao','Pino do braço','pino_conexao_diant',v([Y,-45],[z(1),W]),4,{qtd:1,texto:'Fica na ponta do braço. O cabo passa por dentro dele.'}),
    p('mola_cabo','Mola do cabo','mola_cabo_diant',v([Y,-40],[z(1),W]),5,{qtd:1,texto:'Empurra o braço de volta e deixa o cabo sempre esticado.'}),
    p('sapatas','Sapatas de freio','sapata1_diant lona1_diant sapata2_diant lona2_diant',k(170),20,{qtd:2,codigo:o.sapata,outros:'patins, lonas de freio',limite:'Seta do braço na marca do espelho, com o freio apertado',fonte:P.seta,texto:'Abrem e encostam a lona na parede do tambor para frear a roda. Troque sempre as duas.'}),
    p('molas_sapata','Molas das sapatas','molas_sapata_diant',k(215),19,{qtd:2,texto:'Fecham as sapatas quando você solta o freio. Mola fraca deixa a lona raspando no tambor.'}),
    p('came','Came do freio','came_diant',k(265),18,{qtd:1,outros:'excêntrico, eixo do came',fonte:P.monta,texto:'Eixo de ponta achatada. Quando o braço gira, ele abre as duas sapatas. Leva pouca graxa: se sobrar, ela suja a lona.'}),
    p('espelho','Espelho do freio','espelho_freio_diant',k(330),17,{qtd:1,outros:'flange, prato do freio',fonte:P.instala,texto:'Tampa que segura as sapatas, o came e a engrenagem do velocímetro. Na montagem, encaixe a ranhura dele no ressalto da bengala esquerda: é isso que não deixa ele girar.'}),
    p('engrenagem_veloc','Engrenagem do velocímetro','engrenagem_veloc arruela_veloc',{engrenagem_veloc:z(-275),arruela_veloc:z(-250)},11,{qtd:1,outros:'com o calço',fonte:P.monta,texto:'O cubo gira ela, e ela gira o cabo do velocímetro. Leva graxa na montagem. O calço fica entre ela e o espelho.'}),
    p('retentor_espelho','Retentor de pó do espelho','retentor_espelho',z(-225),10,{qtd:1,fonte:P.monta,texto:'Não deixa água e barro entrarem na engrenagem. É novo na montagem, com graxa no lábio.'}),
    p('feltro','Retentor de feltro','feltro_diant',k(372),16,{qtd:1,fonte:P.monta,texto:'É novo na montagem e leva óleo. Não deixa a poeira entrar no came.'}),
    p('mola_retorno','Mola de retorno do braço','mola_retorno_diant',k(392),15,{qtd:1,fonte:P.monta,texto:'Puxa o braço de volta quando você solta o manete.'}),
    p('placa_indicadora','Indicador de desgaste','placa_indicadora_diant',k(414),14,{qtd:1,outros:'seta do desgaste, placa indicadora',fonte:P.seta+(P.monta?'; '+P.monta:''),texto:'Gira junto com o came. A seta dela mostra por fora quanto a lona já gastou. Na montagem, o dente mais largo entra na ranhura mais larga do came.'}),
    p('braco','Braço do freio','braco_freio_diant',k(440),13,{qtd:1,fonte:P.monta,texto:'O cabo puxa a ponta dele, e ele gira o came. Encaixa no came pelas marcas de punção: montado fora, o freio fica fraco.'}),
    p('paraf_braco','Parafuso do braço','paraf_braco_freio_diant',k(478),1,{qtd:1,aperto:'10 N.m',fonte:P.aperto,texto:'Aperta o braço no came, com uma porca do outro lado.'}),
    p('tambor','Tambor de freio','tambor_diant',k(85),21,{qtd:1,dado:'130 mm',medida:P.tambor[0],limite:'131,0 mm por dentro',fonte:P.tambor[1],texto:'O anel de ferro onde a lona encosta. Faz parte do cubo e não sai dele: aqui aparece separado só para você ver.'}),
    p('cubo','Cubo da roda','cubo_diant',z(0),22,{qtd:1,texto:'O meio da roda da frente. O tambor vem preso dentro dele, e os raios prendem nas duas abas.'})].map(x=>({...x,grupo:'Na roda'}))];
  FT.pecas.find(x=>x.id==='sapatas').texto='Abrem e encostam a lona na parede do tambor para frear a roda. Troque sempre as duas.';
  RD.pecas=RD.pecas.filter(x=>!/^(caixa_veloc|retentor_veloc)$/.test(x.id));const r=(id,o)=>{const x=RD.pecas.find(y=>y.id===id);if(!x)throw new Error('roda '+id);Object.assign(x,o)};
  r('bucha',{nome:'Espaçador lateral',texto:'Fica no eixo, só no lado direito. No esquerdo, o próprio espelho do freio encosta na bengala.',fonte:P.instala});
  r('retentor',{nome:'Retentor de pó',malhas:['r_retentor_diant_d'],qtd:1,sai:z(150),texto:'No lado direito. Não deixa água e barro entrarem no rolamento. É novo na montagem, com graxa no lábio.',fonte:P.instala});
  r('cabo_veloc',{fonte:P.instala,texto:'Sai do espelho do freio e sobe até o painel. Cabo partido ou solto deixa o velocímetro parado.'});
  r('cubo',{nome:'Cubo com tambor',codigo:undefined,malhas:['r_cubo_diant','r_tambor_diant'],texto:'No meio da roda. O tambor de freio vem dentro dele, no lado esquerdo.'});
  if(o.semChapas)return;const s=ST.pecas,i=s.findIndex(x=>x.id==='bucha_balanca');s.splice(i,0,p('suporte_silencioso','Suporte do silencioso','suporte_silencioso paraf_suporte_silencioso',{suporte_silencioso:z(260),paraf_suporte_silencioso:z(300)},8.4,{qtd:1,aperto:o.t31,fonte:P.placa,texto:'Chapa do lado direito. Fica presa no eixo da balança e segura o silencioso.'}),
   p('placa_lateral','Placa lateral da balança','placa_lateral paraf_placa_lateral',{placa_lateral:z(-190),paraf_placa_lateral:z(-230)},8.6,{qtd:1,aperto:o.t31,fonte:P.placa,texto:'Chapa do lado esquerdo, por baixo da cabeça do eixo da balança.'}));
  s.push(p('pedaleira_garupa','Pedaleiras do garupa','pedaleira_garupa borracha_garupa',{pedaleira_garupa:v([Y,60]),borracha_garupa:v([Y,110])},13,{qtd:2,fonte:P.pedaleira,texto:'Na KS e na ES elas ficam presas na balança e dobram para cima.'}));
  s.sort((x,y)=>x.ordem-y.ordem).forEach((x,i)=>x.ordem=i+1)},
 troca(l,R,x){base.troca(l,R,x);const {D,malha,r1,fr}=x,P=o.pg;for(let i=l.length;i--;)if(l[i].parte==='freio_dianteiro')l.splice(i,1);
  const sap=(()=>{const V=malha('r_lona1_diant__gasta');let n=0,x=0,y=0,q=0;for(let i=0;i<V.length;i+=3){x+=V[i];y+=V[i+1];n++;q=Math.min(q,V[i+2])}const g=Math.atan2(y/n-D[1],x/n-D[0]);return r1([D[0]+61.4*Math.cos(g),D[1]+61.4*Math.sin(g),q])})(),
   seta=(()=>{const V=malha('r_placa_indicadora_diant__gasta'),[a,b]=fr.freioD.came.pivo;let m=0,o;for(let i=0;i<V.length;i+=3){const d=Math.hypot(V[i]-a,V[i+1]-b);if(d>m){m=d;o=[V[i],V[i+1],V[i+2]]}}return r1(o)})(),parte='freio_dianteiro';
  l.unshift({parte,nome:'Sapatas de freio',boa:R('sapata1_diant lona1_diant'),gasta:R('sapata1_diant lona1_diant__gasta'),aponta:sap,olha:[.3,.45,-1],limite:'Seta do braço na marca do espelho. O manual não dá espessura em milímetros.',medir:'Aperte o manete até o fim e olhe a seta por fora. Chegou na marca, abra o freio e meça o tambor. Se ele estiver dentro do limite, troque só as duas sapatas.',cliente:'Freio fraco, mesmo regulado.',junto:['As duas sapatas','Molas das sapatas, se estiverem fracas'],fonte:P.seta},
   {parte,nome:'Seta do desgaste',boa:R('espelho_freio_diant braco_freio_diant paraf_braco_freio_diant placa_indicadora_diant'),gasta:R('espelho_freio_diant braco_freio_diant__gasta paraf_braco_freio_diant__gasta placa_indicadora_diant__gasta'),aponta:seta,olha:[.15,.25,-1],limite:'Seta alinhada com a marca do espelho, com o freio apertado.',medir:'Peça para alguém segurar o manete apertado e compare a seta com a marca em relevo.',cliente:'O manete chega cada vez mais perto do punho.',junto:['Sapatas de freio'],fonte:P.seta},
   {parte,nome:'Tambor de freio',boa:R('tambor_diant'),gasta:R('tambor_diant__gasta'),aponta:null,olha:[.35,.25,-1],limite:P.limTambor,medir:'Paquímetro por dentro, em mais de um lugar.',cliente:'Freio fraco, mesmo com sapata nova.',junto:['Sapatas de freio','Cubo da roda, porque o tambor não sai dele'],fonte:P.tambor[1]})},
 movimento(m,{L,R,fr}){m.nota=m.nota.replace('dos êmbolos, da vareta','do cabo, da vareta').replace(/Sem freio combinado: .*$/,'Freio da frente a tambor, puxado por cabo: o formato de freio.dianteiro e de freio.manete é o mesmo das Pop.');
  const freD=L(/^r_(sapata\d|lona\d|molas_sapata|came|espelho_freio|feltro|mola_retorno|placa_indicadora|braco_freio|paraf_braco_freio|porca_regulagem|pino_conexao|mola_cabo|ponta_cabo|terminal_cabo)_diant$|^r_(arruela_veloc|retentor_espelho)$/);
  m.grupos.gira_diant.push('r_engrenagem_veloc');m.grupos.sobe_diant.push('r_engrenagem_veloc',...freD);for(const k of ['pastilha_dentro','pastilha_fora','embolos','corpo_pinca'])delete m.grupos[k];
  m.direcao.gira=[...new Set([...m.direcao.gira,'r_engrenagem_veloc',...freD])];
  m.freio={dianteiro:fr.freioD,traseiro:fr.mov,manete:fr.manete,pedal:fr.pedal,exagero:4,aciona:{manete:['dianteiro'],pedal:['traseiro']},vidro:R('espelho_freio_diant espelho_freio_tras')}}});
inclui('cg150-titan-2004-ks',comRaios(deKS(de2004,{moto:'CG 150 Titan KS e ES, de 2004 a 2010',anos:[2004,2010],MC,sapata:'H0643-GBJ-K20',t31:'De 2004 a 2008, 31 N.m',
 aviso:'O desenho mostra a moto de 2004 a 2008. A de 2009 e 2010 tem outra frente. A KS e a ES têm tambor na frente; a ESD tem disco.',
 pg:{folga:MC+'3-19',seta:MC+'3-17',monta:MC+'12-21 e 12-22',instala:MC+'12-17 e 12-18',aperto:MC+'1-14 e 12-22',tambor:['De 130,0 a 130,3 mm por dentro',MC+'1-9 e 12-19'],limTambor:'131,0 mm por dentro (novo, de 130,0 a 130,3 mm).',placa:MC+'1-14, 13-18 e 13-19',pedaleira:'Manual de serviços Honda CG 150 2009 a 2010, página 14-2'}}),undefined,true));
