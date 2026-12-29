// Fichas da Biz 125. Dados e códigos: dados-biz.md e codigos-biz.md, do mecânico. Parte das fichas da Pop (mesmo tipo de moto) e troca tudo o que é da Biz.
import {readFileSync} from 'fs';
import {grava,inclui} from './fichas-pop.mjs';
import {DADOS,TAM} from './rolamentos.mjs';
import {par,limpa} from './pastilhas-soltas.mjs';
export {grava};
const MS='Manual de serviços Honda Biz 125 KS, ES e + (2009), página ',P11='Manual do proprietário Honda Biz 125 2011, página ',P17='Manual do proprietário Honda Biz 125 2017, página ',NOTA='. Valor do manual de 2009; confira o do ano da moto.';
const LISTAS={};export const listaPastilhas=id=>LISTAS[id]||[];
const RL=l=>l.split(' ').map(x=>'r_'+x);
/* apaga número, código e fonte que vieram de outra moto */
const zera=x=>{for(const k of ['medida','aperto','limite','fonte','dado','codigo'])delete x[k];return x};
export const PAD={kss952:{id:'kss952',parte:'freio_dianteiro',nome:'Dianteira',versao:'Biz 125 com disco, pinça de dois êmbolos',anos:'2006 a 2017',codigos:[{codigo:'06455-KSS-952',anos:'2006 a 2017'}],medida:'94 x 34 mm. Espessura nova de 7,5 mm',diferenca:'As duas do jogo são espelhadas e a ponta é uma lingueta reta, sem garfo. A de 2018 em diante, do freio combinado, tem garfo e não serve.',paralelas:'Cobreq N-917',fonte:'Código: loja Endomoto. Forma e medida: desenho da loja Havanna e fotos da peça',malhas:par('kss952','sem_a','sem_b')},
 kssj31:{id:'kssj31',parte:'freio_dianteiro',nome:'Dianteira, freio combinado',versao:'Biz 125 com CBS, pinça de três êmbolos',anos:'2018 a 2024',codigos:[{codigo:'06455-KSS-J31',anos:'2018 a 2024'}],medida:'',diferenca:'As duas do jogo são diferentes: uma termina em garfo e a outra em ponta. A de 2006 a 2017 não tem garfo e não serve.',paralelas:'Cobreq N-1886, Diafrag DFP-20905',fonte:'Código: loja Moto Clube Honda. Forma: fotos da peça original',malhas:par('kssj31','cbs_garfo','cbs_ponta')}};
const lista=(id,...l)=>{LISTAS[id]=l.map((m,i)=>({...m,montada:!i}));return ()=>limpa(LISTAS[id])};
/* o: moto, aviso, cod, nota (texto que vai depois da fonte do manual de 2009), disco, ligaTxt, soAte2010 */
export function biz(o){const S=o.nota||'',m=p=>MS+p+S,C=o.cod,folgaP=o.folgaP||m('4-23'),folgaM=o.folgaM||m('4-22'),X10=!S;
 return {moto:o.moto,aviso:o.aviso,cod:C,tipo:'titan',raioD:61.4,dc:34,dp:14,elos:106,relacao:'2,428',coroaN:'27 N.m nas porcas; prisioneiros 20 N.m',folga:o.folga||'25 a 35 mm',folgaMax:'50 mm ou mais pode soltar a corrente.',corrente41:true,fCor:o.fCor||m('4-16 e 4-18'),
  mola:X10?['326,5 mm','320,0 mm']:['',''],oleo:X10?'55 ± 1 cm³':'',nivel:'106 mm',fGarfo:m('13-4 e 13-28 a 13-32'),ajuste:'25 N.m, soltar, 2,5 N.m e voltar 15°',fDir:m('13-33 a 13-36'),raiosN:'2,5 N.m',raiosT:'3,7 N.m',sulco:X10?'0,8 mm de sulco':undefined,fPneu:o.fPneu||m('4-26 e 13-4'),fRodaD:m('13-4 e 13-19'),fRodaT:m('14-4 e 14-9'),fBal:m('14-4'),fAm:m('14-2'),capa:'Capa da corrente',arruelaTxt:'',corMola:'',
  folgaManete:'De 10 a 20 mm na ponta do manete',folgaPedal:'De 20 a 30 mm na ponta do pedal',fFolga:[folgaM,folgaP],pg:{seta:[m('4-21'),m('4-21')],tambor:[m('15-4'),m('15-4')],feltro:[m('15-9'),m('15-12')],fraco:[m('15-9'),m('15-12')],pedal:m('15-13')},bracoLim:o.lim?'22 N.m':undefined,fLim:o.lim,espec:m('4-19, 13-4, 14-4 e 15-5'),txtFeltro:'Leva óleo na montagem, é novo, e não deixa a poeira entrar no came.',
  ajusta(partes,c){const {p,v,z,X,Y,cima}=c,q=k=>partes.find(x=>x.id===k),põe=(a,id,y)=>{const x=q(a).pecas.find(e=>e.id===id);if(!x)throw new Error(a+' '+id);Object.assign(x,y);for(const k in x)if(x[k]===undefined)delete x[k];return x},põeDepois=(a,id,...n)=>{const l=q(a).pecas;l.splice(l.findIndex(x=>x.id===id)+1,0,...n)},tira=(a,...ids)=>{const Q=q(a);Q.pecas=Q.pecas.filter(x=>!ids.includes(x.id))};
   const FD='freio_dianteiro',FT='freio_traseiro',SD='suspensao_dianteira',ST='suspensao_traseira',RD='roda_dianteira',RT='roda_traseira';
   põe(FT,'sapatas',{codigo:C.sapataT,texto:'Abrem e encostam a lona na parede do tambor para frear a roda. Troque sempre as duas.'});põe(FT,'tambor',{fonte:m('15-4')});põe(FT,'pedal',{codigo:C.pedal});
   /* relação */
   põe('relacao','paraf_placa',{aperto:'10 N.m'});põe('relacao','coroa',{texto:'Presa no suporte, que encaixa nos coxins do cubo. Troque junto com a corrente e o pinhão.'});põe('relacao','porca_coroa',{texto:'Prendem a coroa nos quatro prisioneiros do suporte.'});põe('relacao','prisioneiro',{texto:'Pinos com rosca, presos no suporte da coroa.'});
   põe('relacao','capa',{texto:'Cobre a corrente por cima. Não deixa ela pegar na perna nem jogar graxa.'});
   /* direção */
   põe('direcao','mesa_baixo',{texto:'Uma peça só. Esta moto não tem mesa superior: as bengalas ficam presas só aqui, e o guidão prende no alto da coluna. Em batida de frente, confira se entortou.'});
   for(const k of ['cima','baixo'])põe('direcao','esferas_'+k,{texto:q('direcao').pecas.find(x=>x.id==='esferas_'+k).texto.replace('3 g de graxa','3 g de graxa em cada pista')});
   if(!C.arruela)põe('direcao','porca',{texto:'Prende a coluna, com uma arruela embaixo.'});
   if(o.disco){const w=q(SD).pecas.find(y=>y.id==='canela');w.texto=w.texto.replace('o encaixe do espelho do freio','as orelhas da pinça do freio')}
   if(o.liga!==undefined)tira(FT,'cubo');
   /* bengala: tampa sem rosca, presa por um anel */
   const e=k=>v([cima,k]),bj=q(SD).pecas.find(x=>x.id==='bujao');
   Object.assign(bj,{nome:'Tampa de cima',outros:'bujão da bengala',aperto:undefined,fonte:m('13-28 a 13-32'),texto:'Fecha o tubo em cima e aperta a mola. Não tem rosca: para tirar, empurre para baixo e solte o anel trava. Leva um anel de vedação, que é novo na montagem.'});delete bj.aperto;
   põeDepois(SD,'bujao',p('trava_bujao','Anel trava da tampa','trava_bujao_d',v([bj.sai.r_bujao_bengala_d||[0,0,0],1],[cima,45]),.5,{qtd:2,fonte:m('13-28 a 13-32'),texto:'Entra na ranhura do tubo e segura a tampa. A mola empurra a tampa contra ele: na desmontagem, segure a tampa para ela não pular.'}));
   if(!X10){põe(SD,'mola',{dado:undefined,medida:undefined,limite:undefined,fonte:undefined});põe(SD,'canela',{dado:undefined,medida:undefined,fonte:undefined})}
   põe(SD,'mola',{texto:'Segura o peso e devolve a frente. A ponta cônica fica para baixo. Troque as duas.'});põe(SD,'tubo',{codigo:C.tubo});
   /* suspensão de trás */
   põe(ST,'paraf_cima',{aperto:'24 N.m'});põe(ST,'paraf_baixo',{aperto:'24 N.m'});põe(ST,'porca_balanca',{aperto:'39 N.m',texto:'Aperta o eixo onde a balança gira.'});põe(ST,'amortecedor',{texto:'É vendido montado, com a mola. Aqui um está aberto só para você ver por dentro, e o outro fica montado. Se vazar óleo ou a traseira ficar balançando, troque os dois.',...(X10?{dado:'86 mm na roda',medida:'Curso da roda de 86 mm',fonte:MS+'1-5'}:{})});
   if(C.borrachaAm)põe(ST,'bucha_amortecedor',{codigo:C.borrachaAm,texto:'Borrachas dos dois olhais. Com folga, a traseira bate. O código é o da borracha de cima.'});
   /* rodas */
   const disco=o.disco;
   for(const r of [RD,RT])põe(r,'porca',{dado:'49 N.m',aperto:'49 N.m',fonte:o.fEixo||m('4-19')});
   põe(RD,'bucha',disco?{nome:'Espaçadores laterais',malhas:RL('bucha_diant_d bucha_diant_e'),sai:{r_bucha_diant_d:z(200),r_bucha_diant_e:z(-200)},qtd:2,texto:'Ficam no eixo, um de cada lado do cubo.'}:{malhas:RL('bucha_diant_d'),texto:'Fica no eixo, só no lado direito. No esquerdo, o próprio espelho do freio encosta na bengala.'});
   põe(RD,'retentor',disco?{nome:'Retentores de pó',malhas:RL('retentor_diant_d retentor_diant_e'),sai:{r_retentor_diant_d:z(155),r_retentor_diant_e:z(-155)},qtd:2,texto:'Um de cada lado. Não deixam água e barro entrarem no rolamento. São novos na montagem, com graxa no lábio.'}:{malhas:RL('retentor_diant_d'),sai:z(155)});
   {const x=q(RT).pecas.find(y=>y.id==='bucha');x.sai={r_colar_tras_d:z(230),r_colar_tras_e:z(-330)}}
   põe(RT,'retentor',{sai:z(-290),texto:'No lado da coroa, na boca do suporte. Não deixa água e barro entrarem no rolamento. É novo na montagem, com graxa no lábio.'});
   põe(RT,'espacador',{nome:'Espaçadores internos',malhas:RL('espacador_tras bucha_suporte_coroa'),sai:{r_espacador_tras:v([Y,130]),r_bucha_suporte_coroa:v([Y,130],[z(1),-70])},qtd:2,texto:'O comprido fica entre os rolamentos do cubo, e o curto entra no suporte da coroa. Sem eles, o aperto do eixo trava a roda.'});
   põeDepois(RT,'espacador',p('suporte_coroa','Suporte da coroa com a coroa','suporte_coroa coroa prisioneiro_coroa porca_coroa',z(-420),6.4,{qtd:1,outros:'flange da coroa',fonte:m('14-9'),texto:'Encaixa nos coxins do cubo e leva a força da coroa para a roda. Tem um rolamento só dele.'}),
    p('coxim','Coxins da coroa','coxim_coroa',z(-105),6.6,{qtd:4,codigo:C.coxim,outros:'borrachas do cubo, amortecedor de transmissão',fonte:m('14-9'),texto:'Borrachas que tiram o tranco da corrente. Com folga, a moto dá soco ao acelerar.'}),
    p('anel_cubo','Anel de vedação do cubo','anel_cubo_tras',z(-190),6.5,{qtd:1,fonte:m('14-9'),texto:'Anel de borracha entre o cubo e o suporte da coroa. Não deixa água chegar nos coxins. É novo na montagem, com graxa.'}));
   {const rl=q(RT).pecas.find(y=>y.id==='rolamento');rl.sai={r_rolamento_tras_d:z(160),r_rolamento_tampa_tras_d:z(160),r_rolamento_tras_d2:z(-140),r_rolamento_tampa_tras_d2:z(-140),r_rolamento_tras_e:z(-240),r_rolamento_tampa_tras_e:z(-240)}}
   const psi={d:'Pressão, pneu frio: 175 kPa (25 psi)',t:'Pressão, pneu frio: 225 kPa (33 psi) sozinho e 280 kPa (41 psi) com garupa'};
   for(const [r,s] of [[RD,'d'],[RT,'t']]){põe(r,'camara',o.psi===false?{medida:undefined,fonte:undefined,texto:'Segura o ar. Câmara velha não deve ir em pneu novo. A pressão certa está na etiqueta da moto.'}:{medida:psi[s],fonte:o.fPsi||MS+'4-26'})}
   if(o.liga!==undefined)for(const [r,s,k] of [[RD,'diant',-1],[RT,'tras',-1]]){tira(r,'fita','aro','raios');const Q=q(r);Q.resumo='Roda de liga, pneu, câmara e rolamentos';
     const x=Q.pecas.find(y=>y.id==='cubo');Object.assign(x,{id:'roda',nome:r===RT?'Roda de liga leve com tambor':'Roda de liga leve',malhas:RL(r===RT?'roda_tras tambor_tras':'roda_diant'),limite:'Trinca, amassado ou empeno de 2,0 mm',fonte:m(r===RT?'14-4':'13-4'),texto:('Uma peça só: aro, braços e cubo juntos, sem raios. '+(r===RT?'O tambor de freio vem dentro dela, no lado direito.':'O disco de freio prende no lado esquerdo.')+' '+o.liga).trim()});if(r===RD&&C.rodaD)x.codigo=C.rodaD;
     const g=Q.pecas.find(y=>y.id==='camara');g.sai=z(-820);Q.pecas.find(y=>y.id==='pneu').sai=z(-560);g.sai={[`r_camara_${s}`]:z(-300),[`r_valvula_${s}`]:v([Y,-90])}}
   else põe(RT,'cubo',{texto:'No meio da roda. O tambor de freio fica no lado direito. No esquerdo entram os coxins e o suporte da coroa.'});
   põe(RD,'pneu',{medida:'60/100-17M/C 33L'});põe(RT,'pneu',{medida:'80/100-14M/C 49L'});
   if(disco)discoNaFrente(q(FD),o,c);else{põe(FD,'suporte_manete',{texto:'Prende no guidão. O manete gira num parafuso preso nele.'});if(!c.tem.has('r_suporte_manete_d'))tira(FD,'suporte_manete');
     põe(FD,'manete',{codigo:C.manete});põe(FD,'cabo',{codigo:C.cabo});põe(FD,'engrenagem_veloc',{codigo:C.veloc});
     põe(FD,'sapatas',{codigo:C.sapataD,texto:'Abrem e encostam a lona na parede do tambor para frear a roda. A da frente é maior que a de trás: não troque uma pela outra. Troque sempre as duas.'});põe(FD,'tambor',{dado:'130 mm',medida:'De 130,0 a 130,3 mm por dentro',limite:'131,0 mm por dentro'});
     põeDepois(RD,'retentor',p('cabo_veloc','Cabo do velocímetro','cabo_veloc',z(0),4.5,{qtd:1,mostra:'montado',texto:'Sai do espelho do freio e sobe até o painel. Cabo partido ou solto deixa o velocímetro parado.'}))}
   if(o.sapataSoTras&&!C.sapataT)põe(FT,'sapatas',{codigo:undefined});
   o.depois?.(partes,{...c,põe,q,tira,põeDepois,m});
   if(S)for(const a of partes)for(const x of a.pecas)if(x.fonte&&!x.medida&&!x.aperto&&!x.dado&&(!x.limite||/^(Seta|Ranhura|Dente)/.test(x.limite)))x.fonte=x.fonte.replace(S,'');
   for(const a of partes)for(const x of a.pecas)for(const k in x)if(x[k]===undefined||x[k]==='')delete x[k]},
  troca(l,c){const {R,r1,D,re}=c;
   for(const t of l){if(t.parte==='freio_dianteiro'&&t.nome==='Tambor de freio')t.limite='131,0 mm por dentro (novo, de 130,0 a 130,3 mm).';
    if(t.nome==='Coroa'||t.nome==='Pinhão')t.fonte=m('4-16 a 4-18');if(t.parte==='direcao')t.fonte=m('13-33 a 13-36');if(t.nome==='Pneu'&&!X10)t.fonte=P17+'6-19';
    if(t.nome==='Amortecedor')t.fonte=m('14-2');if(t.nome==='Bengala'&&!X10)Object.assign(t,{limite:'Vazamento de óleo, tubo riscado ou torto, ou folga entre o tubo e a canela.',medir:'Aperte o freio da frente e force o guidão para baixo algumas vezes: a frente tem de descer e voltar macia, sem barulho.',fonte:undefined});for(const k in t)if(t[k]===undefined)delete t[k]}
   if(o.disco){for(let i=l.length;i--;)if(l[i].parte==='freio_dianteiro')l.splice(i,1);const zd=-39;
    l.unshift({parte:'freio_dianteiro',nome:'Pastilhas',boa:R('pastilha_chapa1 pastilha_massa1'),gasta:R('pastilha_chapa1 pastilha_massa1__gasta'),aponta:(()=>{const p=c.fr.K(104,0,-54-5);return r1(p)})(),olha:[.25,.25,1],limite:'Ranhura de desgaste: gastou até ela, troque.',medir:'Olhe a ranhura na lona, pela pinça. Se uma pastilha chegou nela, troque as duas.',cliente:'O fluido baixa no reservatório, ou o freio chia.',junto:['As duas pastilhas','Parafusos da pinça, que são novos na montagem'],fonte:o.fPast||m('4-21')},
     {parte:'freio_dianteiro',nome:'Disco de freio',boa:R('disco_diant miolo_disco_diant'),gasta:R('disco_diant__gasta miolo_disco_diant'),aponta:r1([D[0]+107*Math.cos(.6),D[1]+107*Math.sin(.6),zd-2]),olha:[.6,.2,-.75],limite:o.limDisco||'3,5 mm de espessura (novo, de 3,8 a 4,2 mm) e 0,10 mm de empeno. Também com trinca ou risco fundo.',medir:'Micrômetro em vários pontos. O empeno se mede com relógio comparador, depois de ver a folga dos rolamentos da roda.',cliente:'O manete pulsa, ou a roda fica pesada com o freio solto.',junto:['Parafusos do disco, que são novos na montagem'],fonte:o.limDisco?undefined:m('15-4')});
    for(const t of l)for(const k in t)if(t[k]===undefined)delete t[k]}
   if(S)for(const t of l)if(t.fonte?.includes(S)){const k=t.fonte.split(S).join('');t.fonte=/\d mm|\d N/.test(t.limite)?k+S:k}
   o.troca?.(l,c)},
  movimento(x,c){const {R,L,fr,z}=c;x.nota=x.nota.replace('mm na bengala','mm na bengala');if(!o.capaPara)x.coroa.dentes=o.semDentes?undefined:34;
   if(o.disco){const s=.3,P=/^r_(pinca_diant|vedador_embolo\d|guarda_po_embolo\d|mola_pastilha|pino_pastilha|anel_pino_pastilha|coifa_pinca|sangrador2?|tampa_sangrador2?|paraf_oco_diant|arruela_oco_diant)$/,corpo=L(P),pd=R('pastilha_chapa2 pastilha_massa2'),pf=R('pastilha_chapa1 pastilha_massa1'),em=L(/^r_embolo_pinca\d$/);
    Object.assign(x.grupos,{pastilha_dentro:pd,pastilha_fora:pf,embolos:em,corpo_pinca:corpo});const sobe=[...corpo,...pd,...pf,...em,...R('suporte_pinca paraf_pinca_diant')];x.grupos.sobe_diant.push(...sobe);
    x.direcao.gira=[...new Set([...x.direcao.gira,...sobe,...L(/_mestre$|^r_(manete_freio|pivo_manete_d|flexivel_|presilha_mangueira)/)])];
    x.nota=x.nota.replace('do cabo, da vareta','dos êmbolos, da vareta')+' Disco e pinça no lado ESQUERDO: os sinais de z dos êmbolos e pastilhas são o contrário da Titan.';
    x.freio={dianteiro:{embolo:z(s),pastilha_fora:z(s),corpo_pinca:z(-s),pastilha_dentro:z(-s),empurra:{manete:em},banho:fr.dentroPinca},traseiro:fr.freioT,exagero:4,
     manete:{malhas:R('manete_freio'),pivo:fr.pinosG.pivo,eixo:[0,1,0],graus:-9,embolo:{malhas:R('embolo_mestre copo_mestre coifa_mestre'),anda:fr.pinosG.dg.map(a=>+(a*-8).toFixed(2))}},pedal:fr.pedal,aciona:{manete:['dianteiro'],pedal:['traseiro']},vidro:R('pinca_diant cilindro_mestre espelho_freio_tras'),fluido:{manete:[fr.linhas.c1.map(c.r1)]}}}
   o.movimento?.(x,c)}}}
/* a lista do disco vem da Titan 150 de 2011 (mesma pinça de dois êmbolos), virada para o lado esquerdo e sem nenhum número dela */
function discoNaFrente(FD,o,{p,z,v,R}){const T=JSON.parse(readFileSync(new URL('../cg150-titan-2011/pecas.json',import.meta.url))).partes.find(q=>q.id==='freio_dianteiro'),C=o.cod,m=s=>MS+s+(o.nota||''),vira=s=>Array.isArray(s)?[s[0],s[1],-s[2]||0]:Object.fromEntries(Object.entries(s).map(([k,x])=>[k,vira(x)]));
 FD.resumo='Disco, pastilhas, pinça de dois êmbolos e cilindro mestre';FD.olha=[.55,.28,-.75];
 FD.pecas=T.pecas.map(x=>{zera(x);delete x.caminho;if(x.grupo==='Na roda')x.sai=vira(x.sai);return x});
 const q=(id,y)=>{const x=FD.pecas.find(e=>e.id===id);if(!x)throw new Error('disco '+id);Object.assign(x,y)},AP=m('15-5'),lim=o.limDisco;
 q('manete',{codigo:C.manete,texto:'Aciona só o freio da frente. Gira no pivô e empurra o êmbolo do cilindro mestre.'});
 q('mestre',{codigo:C.mestre,medida:o.fluido[0],limite:'Trocar o fluido a cada 2 anos',fonte:o.fluido[1],texto:'O manete empurra o êmbolo aqui dentro, e o fluido vai para a pinça. O reservatório sai pela capa do guidão, ao lado do espelho, e o visor mostra o nível.'});
 q('suporte_mestre',{aperto:'12 N.m',fonte:AP});q('paraf_oco_mestre',{aperto:'34 N.m',fonte:AP});q('paraf_oco',{aperto:'34 N.m',fonte:AP});q('flexivel',{codigo:C.mangueira});
 {const g=FD.pecas.find(e=>e.id==='paraf_oco_mestre'),s=FD.pecas.find(e=>e.id==='mestre').sai;g.sai={r_paraf_oco_mestre:v([s,1],[z(1),-75]),r_arruela_oco_mestre:v([s,1],[z(1),-40])}}
 q('paraf_disco',{aperto:'20 N.m',fonte:AP,texto:'Prendem o disco na roda. São novos a cada montagem.'});q('disco',{codigo:C.disco,...(o.d220?{dado:'220 mm'}:{}),medida:o.d220?'220 mm de diâmetro':'De 3,8 a 4,2 mm de espessura',limite:lim||'3,5 mm de espessura; empeno de 0,10 mm',fonte:lim?o.fDisco:m('15-4'),texto:'Fica no lado esquerdo e gira junto com a roda. As pastilhas apertam as duas faces dele para parar a moto.'});
 q('pastilha_dentro',{codigo:C.pastilha,limite:'Ranhura de desgaste',fonte:m('4-21'),texto:'Fica do lado da roda. Quem aperta esta é o corpo da pinça. O código é do jogo com as duas: gastou uma, troque as duas.'});q('pastilha_fora',{codigo:C.pastilha,limite:'Ranhura de desgaste',fonte:m('4-21'),texto:'Fica do lado dos êmbolos, que empurram ela direto. O código é do jogo com as duas.'});
 q('suporte_pinca',{texto:'Fica preso na bengala esquerda. Tem dois pinos, e a pinça corre neles, com graxa.'});q('paraf_pinca',{aperto:'30 N.m',fonte:AP,texto:'Prendem a pinça na bengala esquerda. São novos a cada montagem.'});q('embolo',o.nota?{}:{medida:'De 26,918 a 26,968 mm',limite:'26,91 mm',fonte:m('15-4')});q('pino_pastilha',{aperto:'17,2 N.m',fonte:AP});q('sangrador',{aperto:'5,4 N.m',fonte:AP})}
/* rolamentos: só lado e medida */
export const rol=(id,nota='')=>{const r=(n,f)=>({dado:String(n),medida:`${n}, ${TAM[n][0]*2} x ${TAM[n][1]*2} x ${TAM[n][2]} mm (furo, fora, largura)`,limite:'Qualquer folga',fonte:MS+f+nota});DADOS[id]={dianteira:{d:r(6301,'13-19'),e:r(6301,'13-19')},traseira:{d:r(6301,'14-9'),d2:r(6301,'14-9'),e:r(6203,'14-9')}}};
const COMUM={kit:'H0640-KSS-901 (kit)',coxim:'41241-KSS-900 (jogo)',caixa:'H5321-KSS-900 (jogo)',borrachaAm:'52489-399-601'},P10='Manual do proprietário Honda Biz 125 2010';
const T06='H0645-GCE-900',RKS={aroD:'44701-GCE-900',aroT:'42701-GCE-900'};
inclui('biz125-2006-ks',biz({moto:'Biz 125 KS e ES, de 2006 a 2010',aviso:'A KS e a ES têm tambor na frente e roda de raios. A Biz 125 + tem disco na frente e roda de liga: veja a outra caixa.',lim:P10+'. Valor do manual de 2010; confira o do ano da moto.',
 cod:{...COMUM,...RKS,sapataD:T06,manete:'53175-KSS-900',cabo:'45450-KSS-B30 (2006 a 2009)',veloc:'44806-KFM-901',retentor:'51490-GCE-901 (jogo)'}}));rol('biz125-2006-ks');
inclui('biz125-2006',{...biz({moto:'Biz 125 +, de 2006 a 2010',aviso:'A Biz 125 + tem disco na frente e roda de liga. A KS e a ES têm tambor na frente e roda de raios: veja a outra caixa.',disco:true,liga:'A roda era prata na moto de 2006 e preta na de 2010.',lim:P10+'. Valor do manual de 2010; confira o do ano da moto.',fluido:['Fluido DOT 3 ou DOT 4 até 2009; DOT 4 em 2010',MS+'15-4; '+P10],
 cod:{...COMUM,pastilha:'06455-KSS-952 (jogo)',mestre:'45510-KSS-951',manete:'53175-KET-921',retentor:'51490-GCE-901 (jogo)'}}),pastilhas:lista('biz125-2006',PAD.kss952,PAD.kssj31)});rol('biz125-2006');

/* ---------- 2011 a 2017: sem manual de serviços próprio. O que vem do de 2009 leva a nota ---------- */
const N11=o=>({nota:NOTA,fEixo:MS+'4-19; Manual do proprietário Honda Biz 125 2018',...o}),C11={...COMUM,amortecedor:'52400-KSS-C01',retentor:'51490-KVG-901 (jogo)',mesa:'53200-KSS-C00',eixoT:'42301-KSS-900'};
inclui('biz125-2011-ks',biz(N11({moto:'Biz 125 KS e ES, de 2011 a 2015',aviso:'A KS foi feita só até 2012. A KS e a ES têm tambor na frente e roda de raios. A EX tem disco na frente e roda de liga: veja a outra caixa.',lim:P11+'6-26',folgaM:P11+'6-16',folgaP:P11+'6-18',fCor:P11+'6-12; '+MS+'4-18'+NOTA,fPsi:P11+'6-21',fPneu:P11+'6-21',
 cod:{...C11,...RKS,sapataD:T06,manete:'53175-KSS-900',veloc:'44806-KFM-901 (2011 a 2013)'}})));rol('biz125-2011-ks',NOTA);
inclui('biz125-2011',{...biz(N11({moto:'Biz 125 EX, de 2011 a 2017',aviso:'Em 2016 e 2017 ela se chama só Biz 125. Tem disco na frente e roda de liga. A KS e a ES têm tambor na frente e roda de raios: veja a outra caixa.',disco:true,liga:'',lim:P11+'6-26; '+P17.replace('Manual do proprietário Honda ','')+'6-23',folgaP:P11+'6-18',fCor:P11+'6-12; '+P17+'6-11; '+MS+'4-18'+NOTA,fPsi:P11+'6-21; '+P17+'6-19',fPneu:P17+'6-19',fluido:['Fluido DOT 4 até 2015; DOT 3 ou DOT 4 em 2016 e 2017',P11.replace(', página ','')+'; '+P17+'6-15'],
 cod:{...C11,pastilha:'06455-KSS-952 (jogo)',mestre:'45510-KSS-951',manete:'53175-KET-921',disco:'45351-KSS-950 (2014 a 2016)'}})),pastilhas:lista('biz125-2011',PAD.kss952,PAD.kssj31)});rol('biz125-2011',NOTA);
