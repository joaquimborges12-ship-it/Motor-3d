// Fichas da CG 125 Fan. A de 2008 (2005 a 2008) usa as peças da Titan 125 KS; a de 2009 (2009 a 2013) tem cubo de trás, balança e coroa próprios.
// Todo número, código e fonte da Titan é apagado e escrito de novo. Dados: dados-fan125.md, codigos-fan125.md, suplemento de 2006 e manual de 2009.
import {grava,listaPastilhas,inclui} from './fichas-titan.mjs';
import {ksFeito} from './fichas-titan125.mjs';
export {grava,listaPastilhas};
const T='Manual de serviços Honda CG 125 Titan 2000 a 2004, página ',S='Suplemento Honda CG 125 Fan 2006, página ',F='Manual de serviços Honda CG 125 Fan 2009 a 2011, página ',BAS=/Básico Honda/,LOJA='Código: loja Moto Clube Honda';
const FD='freio_dianteiro',FT='freio_traseiro',SD='suspensao_dianteira',ST='suspensao_traseira',RD='roda_dianteira',RT='roda_traseira',RL='relacao',DI='direcao',SETA='Seta do braço na marca do espelho, com o freio apertado',JOGO='H5321-KRM-900 (jogo)',DENTE='Dente gasto ou quebrado';
const psi=['Pressão, pneu frio: 175 kPa (25 psi)','Pressão, pneu frio: 200 kPa (29 psi) sozinho e 225 kPa (33 psi) com garupa'];
/* g(página no suplemento da 2008, página no manual da 2009): cada caixa só mostra a sua fonte */
const fan=n9=>{const g=(a,b)=>n9?F+b:a,s=n=>S+n,t=n=>T+n,KIT=n9?'H0640-KWG-901 (kit)':'H0640-KGA-901 (kit)',DC=n9?43:44;
 return {...ksFeito,moto:n9?'CG 125 Fan, de 2009 a 2013':'CG 125 Fan, de 2005 a 2008',anos:n9?[2009,2013]:[2005,2008],dc:DC,dp:14,
 aviso:n9?'A coroa, o cubo da roda de trás e o pneu da frente mudaram em 2009. Os da Fan de 2005 a 2008 não servem aqui. KS e ES têm os mesmos freios e rodas.':'A coroa, o cubo da roda de trás e o pneu da frente mudaram em 2009. Antes de pedir peça, confira o ano da moto. Os números são do suplemento de 2006.',
 partes(partes,a){ksFeito.partes(partes,a);const {p,v,z,X,Y}=a,q=k=>partes.find(x=>x.id===k),põe=(parte,id,o)=>{const x=q(parte).pecas.find(y=>y.id===id);if(!x)throw new Error(parte+' '+id);Object.assign(x,o)},tira=(parte,...ids)=>{for(const i of ids)if(!q(parte).pecas.some(x=>x.id===i))throw new Error('tira '+i);q(parte).pecas=q(parte).pecas.filter(x=>!ids.includes(x.id))};
  for(const y of partes)for(const x of y.pecas){for(const k of ['codigo','medida','aperto','dado','limite'])delete x[k];if(x.fonte&&!BAS.test(x.fonte))delete x.fonte}
  /* freio da frente */
  põe(FD,'manete',{dado:'10 a 20 mm',medida:'Folga: de 10 a 20 mm na ponta do manete',aperto:'5,9 N.m na porca do pivô e 1,0 N.m no parafuso',fonte:g(s('25-7 e 25-10'),'3-19 e 12-3')});
  for(const k of ['cabo','porca_regulagem'])põe(FD,k,{fonte:g(t('3-17'),k==='cabo'?'3-19':'3-20')});
  põe(FD,'sapatas',{codigo:'H0643-GBJ-K20',limite:SETA,fonte:g(s('25-7'),'3-19 e 12-17')});põe(FD,'placa_indicadora',{fonte:g(t('3-16'),'3-19 e 12-19')});
  põe(FD,'paraf_braco',{aperto:'10 N.m',fonte:g(s('25-10'),'12-3 e 12-19')});põe(FD,'espelho',{fonte:g(t('12-15'),'12-14 e 12-18')});
  põe(FD,'tambor',{dado:'130 mm',medida:n9?'De 130,0 a 130,3 mm por dentro':'130,0 mm por dentro',limite:'131,0 mm por dentro',fonte:g(s('25-7'),'12-3 e 12-16')});
  if(n9)for(const k of ['engrenagem_veloc','retentor_espelho'])põe(FD,k,{fonte:F+'12-18'});
  if(!n9)põe(FD,'cubo',{codigo:'44635-KGA-K00',fonte:LOJA+', Fan de 2005 a 2008'});
  /* freio de trás */
  põe(FT,'pedal',{...(n9?{}:{codigo:'46500-KGA-900'}),dado:n9?'15 a 25 mm':'20 a 30 mm',medida:'Folga: de '+(n9?'15 a 25':'20 a 30')+' mm na ponta do pedal',fonte:g(s('25-7'),'3-20 e 13-3')});
  põe(FT,'sapatas',{codigo:'H0643-KGA-900',limite:SETA,fonte:g(s('25-7'),'3-19 e 13-12')});põe(FT,'espelho',{fonte:g(t('13-8 a 13-10'),'13-13')});
  põe(FT,'paraf_braco',{aperto:'10 N.m',fonte:g(s('25-10'),'13-3 e 13-14')});põe(FT,'tambor',{dado:'130 mm',medida:n9?'De 130,0 a 130,3 mm por dentro':'130,0 mm por dentro',limite:'131,0 mm por dentro',fonte:g(s('25-7'),'13-3 e 13-12')});
  põe(FT,'braco_limitador',{fonte:g(t('13-3 e 13-8'),'13-2 e 13-20')});for(const k of ['paraf_limitador','paraf_limitador_frente'])põe(FT,k,{aperto:'22 N.m na porca',fonte:g(s('25-10'),k==='paraf_limitador'?'13-2 e 13-3':'13-22')});
  põe(FT,'cupilha_limitador',{fonte:g(t('13-3 e 13-12'),'13-5 e 13-22')});
  /* relação */
  q(RL).resumo='Corrente, coroa de '+DC+' e pinhão de 14 dentes';
  põe(RL,'corrente',{codigo:KIT,dado:'428, 116 elos',medida:'Passo 428, 116 elos; folga de 10 a 20 mm',...(n9?{limite:'1.023,3 mm em 80 pinos esticados (nova, 1.003,3 mm)'}:{limite:'Rolete solto, elo duro ou enferrujado'}),fonte:g(s('25-7'),'3-16 a 3-18')});
  põe(RL,'pinhao',{codigo:KIT,dado:'14 dentes',medida:'14 dentes',limite:DENTE,fonte:g(LOJA+', kit de 2005 a 2008','1-4')});
  põe(RL,'coroa',{codigo:KIT,dado:DC+' dentes',medida:DC+' dentes; relação final '+(n9?'3,071':'3,142'),limite:DENTE,fonte:g(LOJA+', kit de 2005 a 2008. Relação: suplemento Honda CG 125 Fan 2005','1-4 e 13-8'),texto:'Troque junto com a corrente e o pinhão. A Fan '+(n9?'de 2005 a 2008 usa outra, de 44 dentes.':'de 2009 em diante usa outra, de 43 dentes.')});
  põe(RL,'porca_coroa',{aperto:'64 N.m',fonte:g(s('25-10'),'13-3 e 13-10')});
  if(n9){tira(RL,'trava_coroa','arruela_coroa','bucha_coxim','coxim');
   põe(RL,'porca_coroa',{texto:'Prendem a coroa direto no cubo. São porcas autotravantes.'});
   põe(RL,'prisioneiro',{aperto:'28 N.m, com trava química',fonte:F+'13-3',texto:'Quatro pinos com rosca, presos no cubo da roda. Aqui não há borrachas entre a coroa e o cubo.'});}
  else for(const k of ['prisioneiro','trava_coroa','arruela_coroa','coxim'])põe(RL,k,{fonte:t('13-5 e 13-6'),...(k==='coxim'?{limite:'Gastas ou com folga'}:{})});
  /* direção */
  for(const k of ['pista_coluna_cima','esferas_cima','pista_quadro_cima','pista_quadro_baixo','esferas_baixo','pista_coluna_baixo'])põe(DI,k,{codigo:JOGO,...(n9?{fonte:F+'12-31'}:{})});
  for(const k of ['cima','baixo'])põe(DI,'esferas_'+k,{dado:'18 esferas',fonte:g(t('12-23 a 12-26'),'12-31 e 12-32')});
  põe(DI,'mesa_cima',{aperto:(n9?'44':'27')+' N.m nos parafusos das bengalas',fonte:g(s('25-10'),'12-3')});põe(DI,'mesa_baixo',{aperto:'32 N.m nos parafusos das bengalas',fonte:g(s('25-10'),'12-3')});
  if(n9){põe(DI,'porca',{aperto:'74 N.m',fonte:F+'12-3 e 12-33'});põe(DI,'porca_ajuste',{aperto:'27 N.m, soltar toda e depois 2,5 N.m',medida:'A direção tem de girar com 13,2 a 19,9 N',fonte:F+'12-32 e 12-34',texto:'Regula a folga da caixa de direção. Aperte, vire o guidão cinco vezes de batente a batente, solte e dê o aperto final. Apertada demais, a direção fica dura.'})}
  /* suspensão */
  põe(SD,'bujao',{aperto:'22 N.m',fonte:g(s('25-10'),'12-3')});põe(SD,'paraf_fundo',{aperto:'20 N.m, com trava química',fonte:g(s('25-10'),'12-3 e 12-25')});põe(SD,'tubo',{limite:'Empeno de 0,20 mm',fonte:g(s('25-7'),'12-3 e 12-23')});
  põe(SD,'mola',{dado:'462 mm',medida:'Comprimento livre de 462 mm',limite:n9?'452,8 mm':'453 mm',fonte:g(s('25-7'),'12-3 e 12-23')});
  põe(SD,'canela',{dado:n9?'72,0 ± 1,0 cm³':'74,5 cm³',medida:'Óleo 10W, '+(n9?'72,0 ± 1,0 cm³ em cada lado, nível de 178 mm':'74,5 cm³ em cada lado, nível de 168 mm'),fonte:g(s('25-7'),'12-3 e 12-26')});
  if(n9)põe(SD,'retentor',{codigo:'51490-149-840',fonte:LOJA+', Fan de 2009 a 2013'});
  for(const k of ['paraf_cima','paraf_baixo'])põe(ST,k,{aperto:'34 N.m',fonte:g(s('25-10'),'13-3 e 13-18')});
  põe(ST,'porca_balanca',{aperto:(n9?'55':'88')+' N.m',fonte:g(s('25-10'),'13-3 e 13-17')});
  for(const k of ['bucha_balanca','capa_balanca','guia_corrente','deslizador'])põe(ST,k,{fonte:g(t('13-12 e 13-13'),k==='deslizador'?'13-20 e 13-22':'13-20 e 13-21'),...(/bucha|desliz/.test(k)?{limite:'Gasto ou danificado'}:{})});
  if(n9){tira(ST,'paraf_deslizador');põe(ST,'deslizador',{texto:'Borracha encaixada na balança por linguetas, sem parafuso. Não deixa a corrente roer o metal.'});põe(ST,'eixo_balanca',{fonte:F+'13-19 e 13-23',texto:'Entra pelo lado esquerdo e atravessa o quadro e a balança, que sobe e desce girando nele.'});
   q(ST).pecas.push(p('pedaleira_garupa','Pedaleiras do garupa','pedaleira_garupa borracha_garupa',{pedaleira_garupa:v([Y,60]),borracha_garupa:v([Y,110])},30,{qtd:2,fonte:F+'13-2 e 13-21',texto:'Ficam presas na balança e dobram para cima.'}))}
  else põe(ST,'paraf_deslizador',{aperto:'6 N.m',fonte:s('25-10')});
  /* rodas */
  [[RD,'62 N.m',n9?'80/100-18':'2.75-18',n9?'80/100-18 47P':'2.75-18 42P','H4470-KRM-850','12-3','12-13'],[RT,'88 N.m','90/90-18','90/90-18 57P','H4270-KRM-860','13-3','13-7']].forEach(([r,ap,pn,md,cod,m,e],i)=>{
   põe(r,'porca',{dado:ap,aperto:ap,fonte:g(s('25-10'),m)});põe(r,'eixo',{limite:'Empeno de 0,20 mm',fonte:g(s('25-7'),m+' e '+e),...(i?{codigo:'42301-KGA-900'}:{})});
   põe(r,'aro',{codigo:cod,dado:'18 pol.',limite:'Empeno de '+(n9?'1,0':'2,0')+' mm, para o lado e para cima',fonte:g(s('25-7'),m+' e '+(i?'13-8':e))});põe(r,'raios',{aperto:'3,7 N.m',fonte:g(s('25-10'),m)});
   põe(r,'pneu',{dado:pn,medida:md,limite:n9?(i?'2,0':'1,5')+' mm de sulco':'Indicador de desgaste aparecendo',fonte:g(s('25-2 e 25-7'),'3-2 e '+m),texto:n9?'Meça o sulco no meio da banda. '+(i?'':'A Fan até 2008 usa outra medida, 2.75-18. ')+'Trocou o pneu, troque a câmara.':'Olhe o indicador no fundo dos sulcos, no meio da banda. '+(i?'':'A Fan de 2009 em diante usa outra medida, 80/100-18. ')+'Trocou o pneu, troque a câmara.'});
   põe(r,'camara',{medida:psi[i],fonte:g(s('25-7'),m)})});
  for(const k of ['bucha','retentor'])põe(RD,k,{fonte:g(t('12-15'),'12-14 e 12-15')});põe(RD,'cabo_veloc',{fonte:g(t('12-15'),'12-12')});põe(RT,'espacador',{fonte:g(t('13-5'),'13-9')});
  if(!n9)põe(RD,'cubo',{codigo:'44635-KGA-K00',fonte:LOJA+', Fan de 2005 a 2008'});
  if(n9){tira(RT,'coxim');põe(RT,'coroa',{nome:'Coroa',malhas:['r_coroa','r_prisioneiro_coroa','r_porca_coroa'],limite:DENTE,fonte:F+'13-8 a 13-10',texto:'Presa direto no cubo por quatro prisioneiros e quatro porcas.'});
   põe(RT,'cubo',{limite:'Trinca',texto:'No meio da roda. O tambor de freio fica no lado direito, e a coroa parafusa nas quatro orelhas do esquerdo. Não é igual ao da Fan até 2008.'});põe(RT,'retentor',{fonte:F+'13-9 e 13-10'})}
  else {for(const k of ['coroa','coxim'])põe(RT,k,{fonte:t('13-5 e 13-6'),...(k==='coxim'?{limite:'Gastas ou com folga'}:{})});põe(RT,'cubo',{limite:'Trinca',texto:'No meio da roda. O tambor de freio fica no lado direito. No esquerdo entram as borrachas e a coroa. Não é igual ao da Fan de 2009 em diante.'})}
  for(const y of partes)for(const x of y.pecas)for(const k in x)if(x[k]===undefined)delete x[k]},
 troca(l,r,x){ksFeito.troca(l,r,x);const D=[FD],o=t=>{const fr=t.parte===FD;return {'Sapatas de freio':{fonte:g(s('25-7'),fr?'3-19 e 12-16':'3-19 e 13-12')},'Seta do desgaste':{fonte:g(s('25-7'),'3-19')},
   'Tambor de freio':{limite:'131,0 mm por dentro (novo, '+(n9?'de 130,0 a 130,3':'130,0')+' mm).',fonte:g(s('25-7'),fr?'12-3 e 12-16':'13-3 e 13-12')},
   Corrente:n9?{limite:'1.023,3 mm em 80 pinos (79 elos), com a corrente esticada (nova, 1.003,3 mm). Folga certa de 10 a 20 mm. Com 50 mm ou mais, ela pode estragar o quadro.',medir:'Tire a corrente, estique e meça 80 pinos, que são 79 elos. A folga se mede no meio do trecho de baixo, em neutro, em vários pontos da corrente.',fonte:F+'3-16 a 3-18'}:{limite:'Rolete solto, elo duro ou enferrujado. Folga certa de 10 a 20 mm.',medir:'Gire a roda no ar e olhe a corrente inteira: rolete solto, elo duro ou ferrugem. A folga se mede no meio do trecho de baixo, em neutro, em vários pontos da corrente.',fonte:s('25-7')},
   Bengala:{limite:'Mola: '+(n9?'452,8':'453')+' mm de comprimento livre (nova, 462 mm).',fonte:g(s('25-7'),'12-3 e 12-23')},
   Pneu:{limite:n9?(t.parte===RD?'1,5':'2,0')+' mm de sulco, no meio da banda.':'Indicador de desgaste aparecendo.',...(n9?{medir:'Meça a fundura do sulco no meio da banda, com paquímetro ou medidor de sulco. Com '+(t.parte===RD?'1,5':'2,0')+' mm ou menos, troque.'}:{}),fonte:g(s('25-7'),t.parte===RD?'12-3':'13-3')}}[t.nome]};
  for(const t of l){const q=o(t);if(q)Object.assign(t,q);else if(!BAS.test(t.fonte))console.log('CONFERIR troca:',t.parte,t.nome,'|',t.limite,'|',t.fonte)}}}};
inclui('cg125-fan-2008',fan(false));inclui('cg125-fan-2009',fan(true));
