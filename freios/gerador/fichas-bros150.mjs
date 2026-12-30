// Fichas da Bros 150, 2003 a 2014. Dados e códigos: dados-bros150.md e codigos-bros150.md, do mecânico; páginas conferidas no manual de 2009 a 2011.
// Parte das fichas da Bros 160 (mesmo tipo de moto) e, no freio a tambor, das da Titan 150; todo número, código e fonte dessas é apagado e entra só o da Bros 150.
import {readFileSync,writeFileSync} from 'fs';
import {CD,CT,linhaDoMeio} from './comum.mjs';
import {TAMBOR,MISTO} from './fichas.mjs';
import {par,limpa} from './pastilhas-soltas.mjs';
import {separaRodas,DADOS,TAM} from './rolamentos.mjs';
import {viraD} from './freios-bros150.mjs';
import {ANG} from './corte.mjs';
import {CZ,DC,DP,ELOS} from './traseira-bros150.mjs';
const TAU=Math.PI*2,R=l=>l.split(' ').map(x=>'r_'+x),z=k=>[0,0,k],r1=q=>q.map(x=>+(+x).toFixed(1));
const MOTOS={'bros150-2003':['Bros 150 ESD, disco na frente',2003,2008],'bros150-2003-ks':['Bros 150 KS e ES, tambor na frente',2006,2008],'bros150-2009':['Bros 150 ESD, disco na frente',2009,2012],'bros150-2009-ks':['Bros 150 KS e ES, tambor na frente',2009,2012],'bros150-2013':['Bros 150 ESD, disco na frente',2013,2014],'bros150-2013-es':['Bros 150 ES, tambor na frente',2013,2014]};
const MS='Manual de serviços Honda NXR150 Bros (2009 a 2011), página ',BAS='Manual de serviços Honda, parte Básico, ';
const PAD={id:'kha942',parte:'freio_dianteiro',nome:'Dianteira',versao:'Bros 150 ESD, pinça de dois êmbolos',anos:'2009 a 2014',codigos:[{codigo:'06455-KHA-942',anos:'2009 a 2014'}],medida:'94 x 34 mm. Espessura nova de 7,5 mm',diferenca:'É a mesma da Bros 160 sem CBS: não tem garfo e a ponta é uma lingueta reta. A da moto com CBS não serve.',paralelas:'Cobreq N-917, Diafrag DFP-20801',fonte:'Desenho com medidas da loja Havanna Moto Parts. Código: loja Moto Clube Honda',malhas:par('kha942','sem_b','sem_a')};
export const listaPastilhas=id=>{if(/-(ks|es)$/.test(id))return [];const v=MOTOS[id][1]===2003;return [{...PAD,montada:true,...(v?{anos:'2003 a 2008',codigos:[],fonte:'Desenho com medidas da loja Havanna Moto Parts'}:{})}]};
const le=id=>JSON.parse(readFileSync(new URL(`../${id}/pecas.json`,import.meta.url)));
const limpo=x=>{const y={};for(const k of ['id','nome','malhas','sai','ordem','grupo','qtd','outros','mostra','texto'])if(x[k]!==undefined)y[k]=x[k];return y};
export async function grava(id,tem,{fr,tr,dir,feitas}){
  const [nome,de,ate]=MOTOS[id],tambor=/-(ks|es)$/.test(id),a03=de<2009,a13=de===2013,nota=a03||a13?'. Valor do manual de 2009 a 2011; confira o do ano da moto.':'';
  const m=p=>MS+p+nota,fato=p=>MS+p,/* fato: montagem, sem número */prop=(ms,p06,p14)=>a03?'Manual do proprietário Honda NXR150 Bros 2006, página '+p06:a13?'Manual do proprietário Honda NXR150 Bros 2014, página '+p14:MS+ms;
  /* código só nos anos confirmados; se vale em parte dos anos da caixa, os anos vão junto */
  const cod=(...l)=>{const o=l.map(([c,a,b,q])=>{const i=Math.max(a,de),f=Math.min(b,ate);if(i>f)return '';const an=i===de&&f===ate?'':i===f?''+i:f-i===1?`${i} e ${f}`:`${i} a ${f}`,t=[q,an].filter(Boolean).join(', ');return c+(t?` (${t})`:'')}).filter(Boolean);return o.length?o.join('; '):undefined};
  const B=le('bros160'),K=le('cg150-titan-2004-ks'),D4=le('cg150-titan-2004'),P=(J,q)=>{const x=J.partes.find(y=>y.id===q);return {id:x.id,nome:x.nome,resumo:x.resumo,olha:x.olha,...(x.aviso?{aviso:x.aviso}:{}),pecas:x.pecas.map(limpo)}};
  const freioD=P(tambor?K:B,'freio_dianteiro'),freioT=P(K,'freio_traseiro'),relacao=P(B,'relacao'),direcao=P(B,'direcao'),suspD=P(B,'suspensao_dianteira'),suspT=P(B,'suspensao_traseira'),rodaD=P(B,'roda_dianteira'),rodaT=P(B,'roda_traseira'),partes=[freioD,freioT,relacao,direcao,suspD,suspT,rodaD,rodaT];
  const q=(Q,i)=>{const x=Q.pecas.find(e=>e.id===i);if(!x)throw new Error(Q.id+' '+i);return x},põe=(Q,i,y)=>{const x=q(Q,i);Object.assign(x,y);for(const k in x)if(x[k]===undefined)delete x[k];return x},tira=(Q,...i)=>{Q.pecas=Q.pecas.filter(x=>!i.includes(x.id))},depois=(Q,i,...n)=>Q.pecas.splice(Q.pecas.findIndex(x=>x.id===i)+1,0,...n),p=(id,nome,malhas,sai,ordem,o)=>({id,nome,malhas:R(malhas),sai:Array.isArray(sai)?sai:Object.fromEntries(Object.entries(sai).map(([k,v])=>['r_'+k,v])),ordem,qtd:1,...o});
  freioD.aviso=freioT.aviso=tambor?TAMBOR:MISTO;
  const psi=[m('4-24'),prop('4-24',27,'6-22')],fEixo=e=>prop(e?'13-19':'14-11',27,'6-22');
  /* ---------- Freio da frente ---------- */
  if(tambor){
    põe(freioD,'manete',{malhas:R('manete_d pivo_manete_d'),dado:'20 a 30 mm',medida:'Folga: de 20 a 30 mm na ponta do manete',fonte:prop('4-19 e 13-4',19,'6-18'),codigo:cod(['53175-KB7-000',2006,2014])});
    põe(freioD,'suporte_manete',{malhas:R('suporte_manete_d regulagem_cabo_d'),fonte:fato('4-20'),texto:'Abraça o guidão. O manete gira num parafuso preso nele. O regulador da ponta serve para os ajustes pequenos da folga: solte a contraporca, gire e aperte de novo.'});
    põe(freioD,'cabo',{codigo:cod(['45450-KRE-A80',2009,2013]),fonte:fato('4-19')});
    const v=(a,b)=>{const u=viraD([a,b,0]);return r1([u[0],u[1],-440])};
    põe(freioD,'porca_regulagem',{sai:v(70,-20),fonte:fato('4-20'),texto:'Fica no espelho e serve para os ajustes maiores da folga do manete. Apertar diminui a folga. Depois, confira a folga de novo.'});põe(freioD,'pino_conexao',{sai:v(0,-45)});põe(freioD,'mola_cabo',{sai:v(0,-40)});
    põe(freioD,'sapatas',{limite:'Seta do braço na marca do espelho, com o freio apertado',fonte:(a13?prop('',0,'6-21'):m('4-18')),codigo:cod(['H0643-GBJ-K20',2006,2014])});
    põe(freioD,'engrenagem_veloc',{fonte:fato('13-27')});põe(freioD,'espelho',{fonte:fato('13-27')});
    põe(freioD,'paraf_braco',{aperto:'10 N.m na porca',fonte:m('13-5')});
    põe(freioD,'tambor',{dado:'130 mm',medida:'De 130,0 a 130,3 mm por dentro',limite:'131,0 mm por dentro',fonte:m('13-4')});
  }else{
    freioD.resumo='Disco, pastilhas, pinça de dois êmbolos e cilindro mestre';tira(freioD,'flexivel_cbs');
    põe(freioD,'paraf_disco',{aperto:'20 N.m',fonte:m('13-5'),texto:'Prendem o disco no cubo, no lado esquerdo.'});
    põe(freioD,'disco',{medida:'Espessura de 3,8 a 4,2 mm',limite:'3,5 mm de espessura; empeno de 0,10 mm',fonte:m('15-3')});
    const pd={limite:'Ranhura de desgaste',fonte:(a13?prop('',0,'6-21'):m('4-19')),codigo:cod(['06455-KHA-942',2009,2014])},doJogo=pd.codigo?' O código é do jogo com as duas.':'';
    põe(freioD,'pastilha_dentro',{...pd,texto:'Fica do lado da roda. Quem aperta esta é o corpo da pinça, que corre nos pinos. Gastou até a ranhura, troque as duas.'+doJogo});
    põe(freioD,'pastilha_fora',{...pd,texto:'Fica do lado dos êmbolos, que empurram ela direto. Gastou até a ranhura, troque as duas.'+doJogo});
    põe(freioD,'paraf_pinca',{aperto:'30 N.m, parafuso novo',fonte:m('15-3'),texto:'Prendem a pinça na bengala esquerda. O manual manda montar com parafusos novos.'});
    põe(freioD,'suporte_pinca',{aperto:'Pinos: 22 N.m no principal e 12,3 N.m no secundário, com trava química',fonte:m('15-3')});
    põe(freioD,'embolo',{malhas:R('embolo_pinca1 embolo_pinca2'),qtd:2,dado:'27 mm',medida:'De 26,918 a 26,968 mm de diâmetro',limite:'26,91 mm',fonte:m('15-3'),texto:'Dois, lado a lado e do mesmo tamanho. O manete empurra os dois juntos contra a pastilha de fora. Com risco ou ferrugem, o fluido vaza.'});
    põe(freioD,'guarda_po',{malhas:R('guarda_po_embolo1 guarda_po_embolo2'),qtd:2,fonte:fato('15-15'),texto:'O anel da boca do cilindro. Não deixa barro e água chegarem no êmbolo. É novo na montagem.'});
    põe(freioD,'vedador',{malhas:R('vedador_embolo1 vedador_embolo2'),qtd:2,fonte:fato('15-15')});
    põe(freioD,'pinca',{medida:'Cilindros de 27,000 a 27,050 mm',limite:'27,06 mm',fonte:m('15-3'),texto:'O corpo com os dois cilindros. É deslizante: os êmbolos ficam de um lado só e ela corre para apertar a outra pastilha.'});
    põe(freioD,'coifa_pinca',{fonte:fato('15-15'),texto:'Borrachas que guardam a graxa dos pinos. São novas na montagem. Rasgou, entra barro e a pinça trava.'});
    põe(freioD,'pino_pastilha',{aperto:'17,2 N.m',fonte:m('15-3'),texto:'Atravessa a pinça e segura as duas pastilhas. Por fora vai um bujão: na troca das pastilhas, tire o bujão e depois o pino.'});
    põe(freioD,'sangrador',{nome:'Sangrador',malhas:R('sangrador'),sai:q(freioD,'sangrador').sai.r_sangrador,qtd:1,aperto:'5,4 N.m',fonte:m('15-3'),texto:'Por ele sai o ar do sistema.'});
    põe(freioD,'tampa_sangrador',{nome:'Tampa do sangrador',malhas:R('tampa_sangrador'),sai:q(freioD,'tampa_sangrador').sai.r_tampa_sangrador,qtd:1,texto:'Não deixa o barro entupir o sangrador.'});
    põe(freioD,'paraf_oco',{nome:'Parafuso de óleo da pinça',qtd:1,aperto:'34 N.m',fonte:m('15-3'),texto:'É furado por dentro: segura a mangueira e o fluido passa por ele.'});
    põe(freioD,'arruela_oco',{qtd:2,texto:'Uma de cada lado da ponta da mangueira. São novas na montagem.'});
    põe(freioD,'flexivel',{nome:'Mangueira do freio',fonte:fato('4-20'),texto:'Leva o fluido do cilindro mestre até a pinça. Rachada, inchada ou úmida nas pontas, troque. Depois, faça a sangria.'});
    depois(freioD,'flexivel',p('presilha_mangueira','Guia da mangueira','presilha_mangueira',z(0),6,{mostra:'montado',texto:'Prende a mangueira na bengala esquerda, para ela não pegar na roda.'}));
    põe(freioD,'tampa_mestre',{aperto:'1,5 N.m nos dois parafusos',fonte:m('15-3')});
    põe(freioD,'mestre',{dado:a03||!a13?'DOT 3 ou DOT 4':'DOT 4',medida:'Cilindro de 12,700 a 12,743 mm; fluido '+(a13?'DOT 4':'DOT 3 ou DOT 4'),limite:'12,755 mm por dentro',fonte:m('15-3'),codigo:cod(['45510-KRE-A71',2013,2014]),texto:'O manete empurra o êmbolo aqui dentro e o fluido vai para a pinça. O visor mostra o nível: perto da marca de baixo, veja primeiro se as pastilhas gastaram.'});
    põe(freioD,'suporte_mestre',{aperto:'12 N.m',fonte:m('15-3')});põe(freioD,'embolo_mestre',{medida:'De 12,657 a 12,684 mm',limite:'12,645 mm',fonte:m('15-3')});põe(freioD,'paraf_oco_mestre',{aperto:'34 N.m',fonte:m('15-3')});
  }
  /* ---------- Freio de trás ---------- */
  põe(freioT,'pedal',{dado:'15 a 25 mm',medida:'Folga: de 15 a 25 mm na ponta do pedal',fonte:prop('4-21 e 14-3',20,'6-19')});põe(freioT,'cupilha_vareta',{fonte:fato('14-15')});
  põe(freioT,'porca_regulagem',{fonte:fato('4-21'),texto:'Regula a folga do pedal. Apertar diminui a folga. O recorte dela tem de ficar bem assentado no pino do braço. Depois, confira a luz do freio.'});
  põe(freioT,'sapatas',{limite:'Seta do braço na marca do espelho, com o freio apertado',fonte:(a13?prop('',0,'6-21'):m('4-19')),codigo:cod(['H0643-GCE-900',2006,2014])});
  põe(freioT,'espelho',{fonte:fato('14-11'),texto:'Tampa que segura as sapatas e o came. Não gira: a ranhura dele encaixa no ressalto da balança. Na montagem, confira esse encaixe.'});
  põe(freioT,'placa_indicadora',{fonte:fato('14-14'),texto:'Gira junto com o came. A seta dela mostra por fora quanto a lona já gastou. Na montagem, o dente mais largo entra na ranhura mais larga do came.'});
  põe(freioT,'braco',{fonte:fato('14-14')});põe(freioT,'paraf_braco',{aperto:'10 N.m na porca',fonte:m('14-3')});
  põe(freioT,'tambor',{dado:'110 mm',medida:'De 110,0 a 110,2 mm por dentro',limite:'111,0 mm por dentro',fonte:m('14-3'),texto:'O anel de ferro onde a lona encosta. Faz parte do cubo e não sai dele: aqui aparece separado só para você ver.'});
  /* ---------- Relação ---------- */
  const kit=cod(['H0640-KRE-900',2003,2005,'kit'],['H0640-KRE-851',2006,2014,'kit']),so=id==='bros150-2003'?'De 2006 a 2008, ':'',c0=so?s=>so+s:s=>s[0].toUpperCase()+s.slice(1),fDen=m('1-6');
  relacao.resumo=so?'Corrente, coroa e pinhão':'Corrente, coroa de 49 e pinhão de 17 dentes';
  põe(relacao,'corrente',{dado:so?'428H':'428H, 128 elos',medida:so?'De 2006 a 2008, 428H de 128 elos. Folga de 20 a 30 mm':'Passo 428H, 128 elos; folga de 20 a 30 mm',limite:'511 mm em 41 pinos, com a corrente esticada (nova, 508 mm). Com 60 mm de folga ou mais, ela pode sair da coroa',fonte:prop('4-16 e 14-3','53 e 54','6-12')+(a03||a13?'; '+m('4-16'):''),codigo:kit,texto:'Leva a força do motor para a roda. Lubrifique a cada 1.000 km.'});
  põe(relacao,'emenda',{sai:[0,-55,-55],outros:'elo mestre, engate',fonte:fato('4-17'),texto:'O elo que abre a corrente. A trava fica com a abertura virada para trás, contra o sentido em que a corrente anda. Ao contrário, ela pode soltar.'});
  põe(relacao,'pinhao',{dado:so?undefined:'17 dentes',medida:c0('17 dentes'),limite:'Dente gasto ou quebrado',fonte:fDen,codigo:kit,texto:'Gira no eixo do câmbio e puxa a corrente. Não ponha corrente nova em pinhão gasto.'});
  põe(relacao,'paraf_placa',{aperto:'12 N.m',fonte:m('4-17')});
  põe(relacao,'coroa',{dado:so?undefined:'49 dentes',medida:c0('49 dentes; relação final 2,882'),limite:'Dente gasto ou quebrado',fonte:fDen,codigo:kit,texto:'Presa direto no cubo da roda de trás, sem borrachas. Troque sempre junto com a corrente e o pinhão.'});
  põe(relacao,'paraf_coroa',{aperto:'32 N.m nas porcas',fonte:m('4-17')});põe(relacao,'deslizador',{limite:'Marca de limite',fonte:fato('4-17 e 14-20'),texto:'A corrente raspa nele, e não na balança. Gastou até a marca, troque.'});
  /* ---------- Direção ---------- */
  const jogo=cod(['H5321-KRE-B00',2003,2014,'jogo']);
  põe(direcao,'porca',{aperto:'103 N.m',fonte:m('13-43')});põe(direcao,'mesa_cima',{aperto:'22 N.m nos parafusos das bengalas; 26 N.m no suporte do guidão',fonte:m('13-5'),codigo:cod(['53300-KRE-850',2006,2008],['53300-KRE-B00',2009,2014])});
  põe(direcao,'porca_ajuste',{aperto:'5,0 N.m, girar o guidão, soltar toda e apertar com 1,5 N.m',fonte:m('13-43 e 13-44'),texto:'Regula a folga da caixa de direção. Entre um aperto e outro, vire a coluna para os dois lados várias vezes para assentar as esferas. Não pode ficar folga, e a direção tem de girar macia.'});
  for(const k of ['pista_coluna_cima','esferas_cima','pista_quadro_cima','pista_quadro_baixo','esferas_baixo','pista_coluna_baixo'])põe(direcao,k,{codigo:jogo,fonte:fato(/pista_(quadro_baixo|coluna_baixo)/.test(k)?'13-42':'13-43')});
  põe(direcao,'guarda_po_cima',{fonte:fato('13-43')});põe(direcao,'guarda_po_baixo',{fonte:fato('13-42 e 13-43'),codigo:cod(['53214-KA4-701',2009,2014])});põe(direcao,'mesa_baixo',{aperto:'32 N.m nos parafusos das bengalas',fonte:m('13-5')});
  /* ---------- Suspensões ---------- */
  põe(suspD,'bujao',{aperto:'22 N.m',fonte:m('13-5')});põe(suspD,'mola',{dado:'608,9 mm',medida:'Comprimento livre de 608,9 mm',limite:'596,7 mm',fonte:m('13-4')});põe(suspD,'tubo',{limite:'Empeno de 0,20 mm',fonte:m('13-4')});
  põe(suspD,'canela',{dado:'176 ± 2,5 cm³',medida:'Óleo: 176 ± 2,5 cm³ em cada lado, nível de 184 mm',fonte:m('13-4'),codigo:cod(['51430-KRE-B01',2009,2014]),texto:'A parte de baixo, onde vai o eixo da roda.'+(a03?'':' O código é da direita.')+(tambor?' A esquerda tem o ressalto que segura o espelho do freio.':' A esquerda tem as orelhas da pinça.')+' Aqui a direita está aberta, e a outra fica montada para comparar.'});
  põe(suspD,'paraf_fundo',{aperto:'20 N.m, com trava química',fonte:m('13-5')});const cr=cod(['51490-KRM-852',2003,2014]);põe(suspD,'retentor',{codigo:cr});põe(suspD,'guarda_po',{texto:'Não deixa a poeira chegar no retentor da bengala. Nesta moto ele é curto, sem sanfona.'});
  põe(suspT,'amortecedor',{malhas:R('amortecedor capa_mola haste_amortecedor batente_amortecedor embolo_amortecedor amortecedor_corpo mola coxim_amortecedor'),codigo:cod(['52490-KRE-851',2006,2008],['52490-KRE-M01',2009,2014,'confira pelo chassi']),...(de===2009?{dado:'148,6 mm na roda',medida:'Curso da roda de 148,6 mm, de 2009 a 2011',fonte:MS+'1-5'}:{}),texto:'Um só, no meio. A mola segura o peso, e o óleo de dentro freia o movimento. É vendido montado. Se vazar óleo ou a traseira ficar balançando, troque.'});
  if(de===2009)põe(suspD,'tubo',{medida:'Curso da roda de 161,3 mm, de 2009 a 2011',fonte:MS+'1-5 e 13-4'});
  põe(suspT,'paraf_cima',{aperto:'44 N.m',fonte:m('14-19'),texto:'Prende o amortecedor no chassi. Entra pela esquerda.'});põe(suspT,'paraf_baixo',{nome:'Parafuso e porca de baixo',aperto:'44 N.m na porca',fonte:m('14-19'),texto:'Prende o amortecedor na balança. Entra pela esquerda.'});
  põe(suspT,'porca_balanca',{aperto:'88 N.m',fonte:m('1-15')});põe(suspT,'rolamento_balanca',{fonte:fato('14-21')});põe(suspT,'balanca',{codigo:cod(['52200-KRE-A70',2003,2014])});
  /* ---------- Rodas ---------- */
  const eD='Entra pelo lado direito e atravessa as duas bengalas.',psiT='Segura o ar. Câmara velha não deve ir em pneu novo.',limP='Sulco de 3,0 mm';
  põe(rodaD,'porca',{dado:'44 N.m',aperto:'44 N.m',fonte:m('13-19')});põe(rodaD,'eixo',{limite:'Empeno de 0,2 mm',fonte:m('13-4'),texto:eD});
  põe(rodaD,'pneu',{dado:'90/90-19',medida:'90/90-19',limite:limP,fonte:prop('4-24 e 4-25','27 e 28','6-22'),texto:'Meça no meio da banda. Trocou o pneu, troque a câmara.'});põe(rodaD,'camara',{medida:'Pressão, pneu frio: 150 kPa (22 psi)',fonte:prop('4-24',27,'6-22'),texto:psiT});
  põe(rodaD,'aro',{dado:'19 pol.',limite:'Empeno de 1,0 mm, para o lado e para cima',fonte:m('13-4'),codigo:cod(['H4470-KRM-850',2003,2014,'confira pelo chassi'])});
  for(const Q of [rodaD,rodaT])põe(Q,'raios',{aperto:'3,7 N.m',fonte:m('4-25'),texto:'Raio solto ou torto deixa a roda balançando. Reaperte de tempos em tempos.'});
  if(tambor){
    põe(rodaD,'bucha',{nome:'Espaçador lateral',malhas:R('bucha_diant_d'),sai:z(200),qtd:1,texto:'Fica no eixo, só no lado direito. No esquerdo, o próprio espelho do freio encosta na bengala.'});
    põe(rodaD,'retentor',{nome:'Retentor de pó',malhas:R('retentor_diant_d'),sai:z(155),qtd:1,fonte:fato('13-16'),texto:'No lado direito. Não deixa água e barro entrarem no rolamento.'});
    põe(rodaD,'cubo',{nome:'Cubo com tambor',malhas:R('cubo_diant tambor_diant'),texto:'No meio da roda. O tambor de freio vem dentro dele, no lado esquerdo.'});
    depois(rodaD,'bucha',p('cabo_veloc','Cabo do velocímetro','cabo_veloc',z(0),11.5,{mostra:'montado',fonte:fato('13-19'),texto:'Sai do espelho do freio e sobe até o painel. Cabo partido ou solto deixa o velocímetro parado.'}));
  }else{
    põe(rodaD,'bucha',{nome:'Espaçador lateral',malhas:R('bucha_diant_e'),sai:z(-240),qtd:1,texto:'Fica no eixo, só no lado esquerdo. No direito, o lugar dele é da caixa do velocímetro.'});
    põe(rodaD,'retentor',{nome:'Retentor de pó',malhas:R('retentor_diant_e'),sai:z(-175),qtd:1,texto:'No lado esquerdo. Não deixa água e barro entrarem no rolamento.'});
    põe(rodaD,'cubo',{texto:'No meio da roda. Os raios e o disco prendem nele, e os rolamentos entram um de cada lado.'});
    depois(rodaD,'bucha',p('caixa_veloc','Caixa da engrenagem do velocímetro','caixa_veloc',z(212),3.4,{outros:'engrenagem do velocímetro',fonte:fato('13-19'),texto:'No lado direito. O cubo gira a engrenagem, e ela gira o cabo do velocímetro.'}),
      p('retentor_veloc','Retentor da engrenagem','retentor_veloc',z(165),4.5,{texto:'As linguetas dele entram no cubo. É por elas que a roda gira a engrenagem.'}),
      p('cabo_veloc','Cabo do velocímetro','cabo_veloc presilha_veloc',z(0),11.5,{mostra:'montado',fonte:fato('13-19'),texto:'Sobe da caixa até o painel, pelo lado direito, preso na bengala por uma cinta de borracha. Cabo partido ou solto deixa o velocímetro parado.'}));
  }
  põe(rodaT,'porca',{dado:'93 N.m',aperto:'93 N.m',fonte:m('14-11'),texto:'No lado direito, com a arruela. Solte ela antes de regular a corrente.'});põe(rodaT,'eixo',{limite:'Empeno de 0,2 mm',fonte:m('14-3 e 14-11'),texto:'Entra pelo lado esquerdo e atravessa a balança, os esticadores e o cubo.'});
  põe(rodaT,'retentor',{nome:'Retentor de pó',malhas:R('retentor_tras_e'),sai:z(-115),qtd:1,texto:'No lado da coroa. Não deixa água e barro entrarem no rolamento.'});
  põe(rodaT,'pneu',{dado:'110/90-17',medida:'110/90-17',limite:limP,fonte:prop('4-24 e 4-25','27 e 28','6-22'),texto:'Meça no meio da banda. Trocou o pneu, troque a câmara.'});põe(rodaT,'camara',{medida:'Pressão, pneu frio: 150 kPa (22 psi) sozinho e 200 kPa (29 psi) com garupa',fonte:prop('4-24',27,'6-22'),texto:psiT});
  põe(rodaT,'aro',{dado:'17 pol.',limite:'Empeno de 1,0 mm, para o lado e para cima',fonte:m('14-3'),codigo:cod(['H4270-KRE-A70',2003,2014])});
  põe(rodaT,'cubo',{nome:'Cubo com tambor',malhas:R('cubo_tras tambor_tras'),codigo:cod(['H4260-KPS-900',2006,2014]),texto:'No meio da roda. A coroa prende no lado esquerdo, e o tambor de freio fica no direito.'});
  const rl=(n,fonte)=>({dado:''+n,medida:`${n}, ${TAM[n][0]*2} x ${TAM[n][1]*2} x ${TAM[n][2]} mm (furo, fora, largura)`,fonte,limite:'Qualquer folga'}),RF='Medida: catálogo Riffel, Bros 150 de 2003 a 2015';
  DADOS[id]={dianteira:{d:rl(6301,RF),e:rl(6301,RF)},traseira:{d:{...rl(6203,RF),texto:'No lado direito do cubo, perto do tambor de freio. Confira a medida gravada no rolamento velho antes de comprar. Com a roda no ar, force para os lados. Se tiver folga, troque o par, nunca um só.'},e:rl(6303,RF)}};
  /* a ficha única some e entram as separadas; o texto e o formato são os das outras motos */
  for(const Q of [rodaD,rodaT]){const l=Q.pecas,i=l.findIndex(x=>x.id==='rolamento_d');l[i]={...l[i],id:'rolamento',sai:{}};for(const k of ['e'])l.splice(l.findIndex(x=>x.id==='rolamento_'+k),1)}
  separaRodas(id,partes,'bros');
  /* 2003 a 2005: suplemento da ESD (00X6B-KRE-001), dados-bros150.md, seção 6. Os dois períodos na mesma linha */
  const v3=id==='bros150-2003',S3='Suplemento de serviço Honda NXR150 Bros ESD de 2003, páginas 21-3, 21-8 e 21-12',dois=(x,a,b)=>`De 2003 a 2005, ${a}; de 2006 a 2008, ${b}`,com=x=>S3+'. '+x.fonte;
  if(v3){let x;
    x=q(relacao,'pinhao');põe(relacao,'pinhao',{dado:'17 dentes',medida:'17 dentes',fonte:com(x)});
    x=q(relacao,'coroa');põe(relacao,'coroa',{dado:'50 ou 49 dentes',medida:dois(x,'50 dentes, relação final 2,941','49 dentes, relação final 2,882'),fonte:com(x)});
    x=q(relacao,'corrente');põe(relacao,'corrente',{dado:'130 ou 128 elos',medida:dois(x,'428 de 130 elos','428H de 128 elos')+'. Folga de 20 a 30 mm',fonte:com(x)});
    x=q(suspD,'mola');põe(suspD,'mola',{dado:undefined,medida:'Comprimento livre. '+dois(x,'602 mm','608,9 mm'),limite:dois(x,'588,5 mm','596,7 mm'),fonte:com(x)});
    x=q(suspD,'canela');põe(suspD,'canela',{dado:undefined,medida:'Óleo em cada lado. '+dois(x,'171,0 ± 2,5 cm³ e nível de 186 mm','176 ± 2,5 cm³ e nível de 184 mm'),fonte:com(x)});
    x=q(freioD,'disco');põe(freioD,'disco',{limite:'3,5 mm de espessura. Empeno: '+dois(x,'0,15 mm','0,10 mm').replace('De','de'),fonte:com(x)});
    x=q(freioD,'paraf_disco');põe(freioD,'paraf_disco',{aperto:dois(x,'15 N.m nas porcas','20 N.m nos parafusos'),fonte:com(x)});
    x=q(freioD,'embolo');põe(freioD,'embolo',{medida:dois(x,'de 26,900 a 26,950 mm','de 26,918 a 26,968 mm'),limite:dois(x,'26,89 mm','26,91 mm'),fonte:com(x)});
    for(const Q of [rodaD,rodaT]){x=q(Q,'aro');põe(Q,'aro',{limite:'Empeno para o lado e para cima. '+dois(x,'2,0 mm','1,0 mm'),fonte:com(x)})}}
  /* ---------- Quando trocar ---------- */
  const T=(J,parte,nome)=>{const x=J.troca.find(t=>t.parte===parte&&t.nome===nome);if(!x)throw new Error('troca '+parte+' '+nome);return JSON.parse(JSON.stringify(x))},meio=k=>{const f=feitas.find(x=>x.id==='r_'+k),c=[0,1,2].map(i=>{let a=1e9,b=-1e9;for(let j=i;j<f.pos.length;j+=3){a=Math.min(a,f.pos[j]);b=Math.max(b,f.pos[j])}return (a+b)/2});return c};
  const dt=parte=>{const fS=q(parte===freioD?freioD:freioT,'sapatas').fonte,s=parte===freioD?'diant':'tras';const l1=meio('lona1_'+s),pi=meio('placa_indicadora_'+s);return [
    {...T(K,parte.id,'Sapatas de freio'),aponta:r1(l1),fonte:fS},{...T(K,parte.id,'Seta do desgaste'),aponta:r1(pi),fonte:fS},{...T(K,parte.id,'Tambor de freio'),aponta:null,limite:s==='diant'?'131,0 mm por dentro (novo, de 130,0 a 130,3 mm).':'111,0 mm por dentro (novo, de 110,0 a 110,2 mm).',junto:['Sapatas de freio','Cubo da roda, porque o tambor não sai dele'],fonte:m(s==='diant'?'13-4 e 13-26':'14-3 e 14-12')}]};
  const rc=DC*12.7/TAU,rp=DP*12.7/TAU,g=1.9,PIN=tr.PIN,fCor=q(relacao,'corrente').fonte,pn=e=>({...T(B,e?'roda_dianteira':'roda_traseira','Pneu'),limite:'3,0 mm de sulco, no meio da banda.',medir:'Meça a fundura do sulco no meio da banda, com paquímetro ou medidor de sulco. Com 3,0 mm ou menos, troque.',fonte:prop('4-25',28,'6-22')});
  const troca=[...(tambor?dt(freioD):[{...T(B,'freio_dianteiro','Pastilhas'),aponta:r1(meio('pastilha_massa1__gasta')),fonte:q(freioD,'pastilha_fora').fonte},{...T(B,'freio_dianteiro','Disco de freio'),limite:'3,5 mm de espessura (novo, de 3,8 a 4,2 mm) e 0,10 mm de empeno.',fonte:m('15-3 e 15-8'),junto:['Parafusos do disco','As duas pastilhas']}]),...dt(freioT),
   {...T(B,'relacao','Coroa'),aponta:r1([CT[0]+(rc+4)*Math.cos(g),CT[1]+(rc+4)*Math.sin(g),CZ-3]),fonte:fato('4-17')},{...T(B,'relacao','Pinhão'),aponta:r1([PIN[0]+(rp+4)*Math.cos(g),PIN[1]+(rp+4)*Math.sin(g),CZ-3]),fonte:fato('4-17')},
   {...T(B,'relacao','Corrente'),limite:'511 mm em 41 pinos, com a corrente esticada (nova, 508 mm). Folga certa de 20 a 30 mm. Com 60 mm ou mais, ela pode sair da coroa.',medir:'Tire a corrente, estique e meça 41 pinos, que são 40 elos. A folga se mede no meio do trecho de baixo, em neutro, em vários pontos da corrente.',fonte:fCor},pn(true),pn(false),
   {...T(B,'direcao','Caixa de direção'),fonte:MS+'4-25 e 13-39'},{...T(B,'direcao','Guarda-pó da direção'),fonte:MS+'13-42 e 13-43'},
   {...T(B,'suspensao_dianteira','Bengala'),limite:'Mola: 596,7 mm de comprimento livre (nova, 608,9 mm). Tubo: empeno de 0,20 mm.',fonte:m('13-4')},{...T(B,'suspensao_traseira','Amortecedor'),boa:q(suspT,'amortecedor').malhas,junto:[],fonte:BAS+'página 2-30 e 4-33'}];
  if(v3){Object.assign(troca.find(x=>x.nome==='Bengala'),{limite:'Comprimento livre da mola: de 2003 a 2005, 588,5 mm (nova, 602 mm); de 2006 a 2008, 596,7 mm (nova, 608,9 mm). Tubo: empeno de 0,20 mm.',fonte:S3+'. '+m('13-4')});
    Object.assign(troca.find(x=>x.nome==='Disco de freio'),{limite:'3,5 mm de espessura (novo, de 3,8 a 4,2 mm). Empeno: de 2003 a 2005, 0,15 mm; de 2006 a 2008, 0,10 mm.',fonte:S3+'. '+m('15-3 e 15-8')})}
  /* ---------- Conferência ---------- */
  const falta=[],usadas=new Set();for(const Q of partes)for(const x of Q.pecas)for(const k of x.malhas){usadas.add(k);if(!tem.has(k))falta.push(Q.id+': '+k);if(!Array.isArray(x.sai)&&!x.sai[k])falta.push(Q.id+': sai de '+k)}
  for(const x of troca)for(const k of [...x.boa,...(x.gasta||[])])if(!tem.has(k))falta.push('troca: '+k);for(const k of tem)if(!usadas.has(k)&&!/__|_(bengala|bujao|retorno|oleo|retentor|po|canela)_e$|^r_(canela|retentor|guarda_po|trava_retentor)_e$/.test(k)&&!/^base/.test(k))falta.push('sem ficha: '+k);
  const tx=JSON.stringify([partes,troca]);for(const w of ['NXR 160','NXR160','Bros 160','CG 1','Titan','CBS','sem informação','undefined','NaN',...(v3?[]:['suplemento'])])if(tx.toLowerCase().includes(w.toLowerCase()))falta.push('texto com "'+w+'": '+tx.slice(Math.max(0,tx.toLowerCase().indexOf(w.toLowerCase())-60),tx.toLowerCase().indexOf(w.toLowerCase())+30));
  if(falta.length)console.log('CONFERIR',falta.join(' | '));
  /* ---------- Movimento: o da Bros 160, com o tambor de trás (e o da frente na KS e ES) ---------- */
  const L=re=>[...tem].filter(k=>re.test(k)&&!/__/.test(k)),r2=l=>l.map(r1),f=c=>linhaDoMeio(c),mv=JSON.parse(JSON.stringify(B.movimento)),u=l=>[...new Set(l)];
  const girD=L(/^r_((aro|cubo|camara|fita|pneu|faixa_pneu|disco|miolo_disco|paraf_disco|retentor|rolamento|espacador|tambor)_diant|(raios|niples)_(fora|dentro)|rolamento_tampa_|valvula_tampa$|engrenagem_veloc|retentor_veloc)/),girT=L(/^r_((aro|raios|niples|cubo|camara|fita|pneu|faixa_pneu|retentor|rolamento|espacador|tambor)_tras|valvula_tampa_tras|(paraf_|porca_)?coroa)/);
  const corpo=/^r_(pinca_diant|sangrador$|tampa_sangrador$|coifa_pinca|pino_pastilha$|anel_pino|mola_pastilha$|vedador_embolo\d|guarda_po_embolo\d|paraf_oco_diant|arruela_oco_diant)/,pinF=[...L(corpo),...L(/^r_(suporte_pinca$|paraf_pinca_diant|embolo_pinca\d|pastilha_(chapa|massa))/)];
  const noEsp=s=>L(new RegExp(`^r_((sapata|lona)\\d|molas_sapata|came|espelho_freio|feltro|mola_retorno|placa_indicadora|braco_freio|paraf_braco_freio)_${s}$`)),fD=tambor?[...noEsp('diant'),...L(/^r_(pino_conexao_diant|engrenagem_veloc|arruela_veloc|retentor_espelho|ponta_cabo_diant|mola_cabo_diant|porca_regulagem_diant|terminal_cabo_diant)$/)]:pinF;
  const baixoD=L(/^r_(canela|guarda_po_[de]$|retentor_[de]$|trava_retentor|arruela_retentor|pistao_bengala|anel_pistao|mola_retorno_[de]$|trava_oleo|paraf_fundo|arruela_fundo|eixo_diant|porca_eixo$|bucha_diant|caixa_veloc)/);
  mv.nota='Medidas em mm da moto: x para a frente, y para cima, z para a direita. Os cursos do manete, do pedal, do cabo, dos êmbolos, da vareta e do amortecedor são aproximados: não escrever número na tela. curso_tela = quanto mexer sem uma peça entrar na outra (mm na bengala, graus na balança). sentido -1 = em volta de z, no sentido do relógio visto do lado direito. A vareta e as peças do freio de trás vão junto com a balança. '+(tambor?'Freio da frente a tambor, puxado por cabo: o formato de freio.dianteiro e de freio.manete é o mesmo das Pop e da Titan 150 KS.':'Freio da frente a disco, uma mangueira só. Sem freio combinado: o pedal só puxa a vareta do tambor.');
  Object.assign(mv,{pinhao:{centro:r1(PIN),dentes:DP},coroa:{centro:CT.slice(0,2),dentes:DC},corrente:{passo:12.7,elos:ELOS,z:CZ}});
  mv.grupos={gira_diant:girD,gira_tras:girT,gira_pinhao:L(/^r_(paraf_placa_|placa_)?pinhao/),sobe_diant:u([...girD,...baixoD,...fD]),sobe_tras:u([...girT,...noEsp('tras'),...L(/^r_(balanca|esticador|tampa_balanca|porca_esticador|bucha_balanca|rolamento_balanca|vedador_balanca|eixo_tras|porca_eixo_tras|arruela_eixo|colar_tras|capa_corrente|paraf_capa|guia_corrente|paraf_guia|deslizador|paraf_deslizador|paraf_amort_baixo|rolamento_amort|vedador_amort)/)]),
    amortecedor_baixo:R('amortecedor capa_mola'),amortecedor_cima:R('haste_amortecedor embolo_amortecedor batente_amortecedor amortecedor_corpo coxim_amortecedor'),...(tambor?{}:{pastilha_dentro:R('pastilha_chapa2 pastilha_massa2'),pastilha_fora:R('pastilha_chapa1 pastilha_massa1'),embolos:L(/^r_embolo_pinca\d/),corpo_pinca:L(corpo)})};
  {const a=mv.amortecedor,Lm=Math.hypot(a.cima[0]-a.baixo[0],a.cima[1]-a.baixo[1]);a.mola={malha:'r_mola',de:48,ate:+(Lm-40).toFixed(1)}}
  const o=mv.freio;mv.freio={dianteiro:tambor?fr.freioD:{...o.dianteiro,empurra:{manete:R('embolo_pinca1 embolo_pinca2')},banho:fr.dentroPinca},traseiro:tr.mov,exagero:4,manete:tambor?{...fr.manete,malhas:R('manete_d')}:o.manete,pedal:tr.pedal,aciona:{manete:['dianteiro'],pedal:['traseiro']},vidro:R(tambor?'espelho_freio_diant espelho_freio_tras':'pinca_diant cilindro_mestre espelho_freio_tras'),...(tambor?{}:{fluido:{manete:[r2(f(fr.linhas.c1))]}})};
  if(tambor)Object.assign(q(freioD,'cabo'),{caminho:r2(fr.caminho),raio:4.2,liga:['manete','braco']});else Object.assign(q(freioD,'flexivel'),{caminho:f(fr.linhas.c1),raio:5.2,liga:['mestre','pinca']});
  mv.direcao={eixo:dir.eixo,graus:dir.graus,esferas:B.movimento.direcao.esferas,corte:[...tem].filter(k=>/^r_(caixa_quadro|pista_quadro_|guarda_po_direcao_|chapa_po_direcao_).*__corte$/.test(k)),
    gira:u(['base_gira',...L(/^r_(mesa|paraf_mesa|coluna_direcao|porca_ajuste|porca_coluna|arruela_coluna|bujao_coluna|pista_coluna|guarda_po_direcao|chapa_po_direcao|tubo_bengala|bujao_bengala|anel_bujao|mola_bengala)/),...girD,...baixoD,...fD,...freioD.pecas.filter(x=>x.mostra!=='montado').flatMap(x=>x.malhas),...L(/^r_(cabo_veloc|presilha_veloc|presilha_mangueira)$/)])};
  mv.corte={angulos:ANG,corta:L(/^r_((pneu|faixa_pneu|aro|camara|fita|cubo|rolamento|retentor|espacador|tambor)_(diant|tras)|rolamento_tampa)/),faces:[...tem].filter(k=>/_(diant|tras)__corte$/.test(k))};
  const anos={2003:tambor?'de 2006 a 2008':'de 2003 a 2008',2009:'de 2009 a 2012',2013:'2013 e 2014'}[+id.slice(8,12)];
  const aviso=(id==='bros150-2003'?'De 2003 a 2005 a coroa e a corrente são outras: veja os dois números na relação. ':'')+(a03||a13?'Quase todas as medidas são do manual de serviços de 2009 a 2011. ':'')+(tambor?'A versão ESD tem disco na frente.':a13?'A versão ES tem tambor na frente.':a03?'De 2006 em diante, as versões KS e ES têm tambor na frente.':'As versões KS e ES têm tambor na frente.')+' Confira sempre no balcão.';
  writeFileSync(new URL(`../${id}/pecas.json`,import.meta.url),JSON.stringify({moto:nome+', '+anos,aviso_anos:aviso,partes,movimento:mv,troca,pastilhas:limpa(listaPastilhas(id))},null,1));
  console.log('fichas',partes.map(x=>x.id+' '+x.pecas.length).join(', '));
}
