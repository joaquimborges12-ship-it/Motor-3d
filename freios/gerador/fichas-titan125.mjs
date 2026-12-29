// Fichas da CG 125 Titan de 2000 a 2004: ES com disco e KS com tambor na frente. Parte das fichas da 150 de 2004, mas nenhum número dela passa para cá: tudo o que tem fonte da 150 é apagado e escrito de novo com o manual da 125.
import {grava,listaPastilhas,inclui} from './fichas-titan.mjs';
import {de2004,deKS,comRaios} from './fichas-titan150.mjs';
export {grava,listaPastilhas};
const M='Manual de serviços Honda CG 125 Titan 2000 a 2004, página ',BAS=/Básico Honda/,R=l=>l.split(' ').map(x=>'r_'+x);
const KIT='H0640-KGA-901 (kit, 2000 a 2008)',FD='freio_dianteiro',FT='freio_traseiro',SD='suspensao_dianteira',ST='suspensao_traseira',RD='roda_dianteira',RT='roda_traseira',RL='relacao',DI='direcao';
const JOGO='H5321-KRM-900 (jogo)',ARO='Empeno de 2,0 mm, para o lado e para cima',TWI='Indicador de desgaste aparecendo';
const n906={...de2004.pastilhas[0],versao:'Titan 125 ES de 2000 a 2004',anos:'2000 a 2004',codigos:[{codigo:'06455-KGA-940',anos:'2000 a 2004'}],diferenca:'É quadrada, com dois furos em cima e um sulco no meio da lona. As duas do jogo são iguais.',fonte:'Código: loja Moto Clube Honda. Forma: fotos da Cobreq N-906'};
const mov=(m,{L})=>{const hub=L(/^r_(bucha_coxim_coroa|arruela_coroa|trava_coroa)$/),lim=L(/^r_(braco|paraf|borracha|cupilha)_limitador(_frente)?$|^r_(capa_balanca_[de]|guia_corrente|deslizador_corrente|paraf_deslizador)$/);m.grupos.gira_tras.push(...hub);m.grupos.sobe_tras.push(...hub,...lim)};
const de125={...de2004,moto:'CG 125 Titan ES, de 2000 a 2004',anos:[2000,2004],dc:44,dp:14,disco:'3,0 mm de espessura; empeno de 0,30 mm',aro:{limite:ARO},raios:{},
 aviso:'O desenho mostra a ES, com partida elétrica e disco na frente. A KS, com partida no pedal, tem tambor na frente.',pastilhas:[n906],
 depois(partes,a){de2004.depois(partes,a);const {p,v,z}=a,q=k=>partes.find(x=>x.id===k),põe=(parte,id,o)=>{const x=q(parte).pecas.find(y=>y.id===id);if(!x)throw new Error(parte+' '+id);Object.assign(x,o)},tira=(parte,...ids)=>{q(parte).pecas=q(parte).pecas.filter(x=>!ids.includes(x.id))};
  /* nenhum número da 150 fica */
  for(const y of partes)for(const x of y.pecas){delete x.codigo;for(const k of ['medida','aperto','dado'])delete x[k];if(!x.fonte||!BAS.test(x.fonte)){delete x.limite;delete x.fonte}}
  /* freio da frente */
  põe(FD,'mestre',{dado:'DOT 4',medida:'Cilindro de 11,000 a 11,043 mm; fluido DOT 4',limite:'11,055 mm',fonte:M+'14-1'});
  põe(FD,'embolo_mestre',{medida:'De 10,957 a 10,984 mm',limite:'10,945 mm',fonte:M+'14-1'});
  põe(FD,'manete',{aperto:'6 N.m no pivô',fonte:M+'14-2'});põe(FD,'tampa_mestre',{aperto:'2 N.m',fonte:M+'14-2'});
  for(const k of ['paraf_oco_mestre','paraf_oco'])põe(FD,k,{aperto:'34 N.m',fonte:M+'14-2'});
  põe(FD,'paraf_disco',{nome:'Porcas do disco',outros:'com os prisioneiros',fonte:M+'12-11 e 12-13',texto:'Prendem o disco no cubo. São novas na montagem. Aperte em cruz, em 2 ou 3 vezes.'});
  põe(FD,'disco',{medida:'4,0 mm de espessura',limite:'3,0 mm de espessura; empeno de 0,30 mm',fonte:M+'14-1 e 14-7',texto:'Gira junto com a roda. As pastilhas apertam as duas faces dele para parar a moto.'});
  for(const k of ['pastilha_fora','pastilha_dentro'])põe(FD,k,{codigo:'06455-KGA-940',limite:'Ranhura de desgaste',fonte:M+'3-16 e 14-1'});
  põe(FD,'embolo',{medida:'De 30,148 a 30,198 mm',limite:'30,14 mm',fonte:M+'14-1'});põe(FD,'pinca',{medida:'Cilindro de 30,23 a 30,28 mm',limite:'30,29 mm',fonte:M+'14-1'});
  põe(FD,'paraf_pinca',{aperto:'26 N.m',fonte:M+'14-2'});põe(FD,'pino_pastilha',{aperto:'17 N.m',fonte:M+'14-2'});põe(FD,'sangrador',{aperto:'5 N.m',fonte:M+'14-2'});
  põe(FD,'pino_deslizante',{texto:'Atravessam a pinça e são rosqueados no suporte. A pinça corre neles, com graxa de silicone. O anel de vedação é novo na montagem.'});
  /* freio de trás */
  põe(FT,'pedal',{dado:'20 a 30 mm',medida:'Folga: de 20 a 30 mm na ponta do pedal',fonte:M+'3-17'});
  põe(FT,'sapatas',{codigo:'H0643-KGA-900',limite:'Seta do braço na marca do espelho, com o freio apertado',fonte:M+'13-1'});
  põe(FT,'espelho',{fonte:M+'13-8 a 13-10',texto:'Tampa que segura as sapatas e o came. Não gira: o braço limitador prende ele na balança.'});
  põe(FT,'paraf_braco',{aperto:'10 N.m',fonte:M+'13-1'});põe(FT,'tambor',{dado:'130 mm',medida:'130,0 mm por dentro',limite:'131,0 mm por dentro',fonte:M+'13-1'});
  q(FT).resumo='Tambor, sapatas, vareta, pedal e braço limitador';
  q(FT).pecas.push(p('braco_limitador','Braço limitador','braco_limitador',z(420),10,{qtd:1,outros:'tirante do espelho',fonte:M+'13-3 e 13-8',texto:'Vai do espelho do freio até a balança. É ele que não deixa o espelho girar quando você freia.'}),
   p('paraf_limitador','Parafuso de trás do limitador','paraf_limitador',z(500),5,{qtd:1,aperto:'22 N.m',fonte:M+'13-1',texto:'Prende o limitador no espelho, com porca e arruela. Entra por dentro.'}),
   p('borracha_limitador','Borracha do limitador','borracha_limitador',z(385),12,{qtd:1,texto:'Fica entre o limitador e o espelho.'}),
   p('cupilha_limitador','Cupilhas do limitador','cupilha_limitador',z(560),1,{qtd:2,fonte:M+'13-3 e 13-12',texto:'Travam as duas porcas do limitador. São novas a cada montagem.'}),
   p('paraf_limitador_frente','Parafuso da frente do limitador','paraf_limitador_frente',z(520),6,{qtd:1,aperto:'22 N.m',fonte:M+'13-1',texto:'Prende o limitador na balança, com porca e arruela.'}));
  /* relação */
  q(RL).resumo='Corrente, coroa de 44 e pinhão de 14 dentes';
  põe(RL,'corrente',{codigo:KIT,dado:'428, 116 elos',medida:'Passo 428, 116 elos; folga de 10 a 20 mm',limite:'511 mm em 41 pinos esticados (nova, 508 mm)',fonte:M+'3-13 e 3-14'});
  põe(RL,'pinhao',{codigo:KIT,dado:'14 dentes',medida:'14 dentes',limite:'Dente gasto ou quebrado',fonte:'Loja Moto Clube Honda, kit de 2000 a 2008'});põe(RL,'coroa',{codigo:KIT,dado:'44 dentes',medida:'44 dentes; relação final 3,142',limite:'Dente gasto ou quebrado',fonte:'Loja Moto Clube Honda, kit de 2000 a 2008'});
  tira(RL,'suporte_coroa');const D5=M+'13-5 e 13-6';
  põe(RL,'porca_coroa',{texto:'Prendem a coroa nos quatro prisioneiros.'});põe(RL,'prisioneiro',{fonte:D5,texto:'Pinos com rosca, presos na coroa. A outra ponta deles entra nas borrachas do cubo.'});
  põe(RL,'coxim',{nome:'Borrachas da coroa',outros:'coxins da coroa, borrachas amortecedoras',limite:'Gastas ou com folga',fonte:D5,texto:'Quatro borrachas redondas dentro do cubo. Os prisioneiros da coroa entram nelas. Tiram o tranco da corrente. Gastas, a coroa balança e a moto dá soco ao acelerar.'});
  q(RL).pecas.push(p('trava_coroa','Anel elástico da coroa','trava_coroa',z(-430),2.4,{qtd:1,fonte:D5,texto:'Entra num canal do cubo e não deixa a coroa sair. Tire ele com alicate de anel.'}),
   p('arruela_coroa','Arruela da coroa','arruela_coroa',z(-385),2.6,{qtd:1,fonte:D5,texto:'Fica entre o anel elástico e a coroa.'}),
   p('bucha_coxim','Buchas das borrachas','bucha_coxim_coroa',z(-150),12,{qtd:4,texto:'Tubos de aço no meio das borrachas. O prisioneiro entra neles.'}));
  /* direção */
  for(const k of ['pista_coluna_cima','esferas_cima','pista_quadro_cima','pista_quadro_baixo','esferas_baixo','pista_coluna_baixo'])põe(DI,k,{codigo:JOGO});
  for(const k of ['cima','baixo'])põe(DI,'esferas_'+k,{dado:'18 esferas',fonte:M+'12-23 a 12-26'});
  põe(DI,'porca',{aperto:'74 N.m',fonte:M+'12-1'});põe(DI,'porca_ajuste',{aperto:'1 N.m, duas vezes',fonte:M+'12-1 e 12-26'});
  põe(DI,'mesa_cima',{aperto:'27 N.m nos parafusos das bengalas',fonte:M+'12-1'});põe(DI,'mesa_baixo',{aperto:'32 N.m nos parafusos das bengalas',fonte:M+'12-1'});
  /* suspensão */
  põe(SD,'bujao',{aperto:'44 N.m',fonte:M+'12-1'});põe(SD,'paraf_fundo',{aperto:'20 N.m',fonte:M+'12-1'});põe(SD,'tubo',{limite:'Empeno de 0,20 mm',fonte:M+'12-1'});
  põe(SD,'mola',{dado:'461 mm',medida:'Comprimento livre de 461 mm',limite:'457,2 mm',fonte:M+'12-1 e 12-22',texto:'Segura o peso e devolve a frente. Vai uma em cada bengala. A ponta cônica fica para baixo. Troque as duas.'});
  põe(SD,'canela',{dado:'75,0 ± 2,5 cm³',medida:'Óleo ATF, 75,0 ± 2,5 cm³ em cada lado, nível de 166 mm',fonte:M+'12-1'});
  põe(ST,'paraf_cima',{nome:'Porca de cima',outros:'porca-cega',aperto:'34 N.m',fonte:M+'13-1 e 13-11',texto:'Prende o amortecedor no quadro, com arruela.'});põe(ST,'paraf_baixo',{nome:'Porca de baixo',outros:'porca-cega',aperto:'34 N.m',fonte:M+'13-1 e 13-11',texto:'Prende o amortecedor na balança, com arruela.'});
  põe(ST,'porca_balanca',{aperto:'88 N.m',fonte:M+'13-1'});põe(ST,'eixo_balanca',{codigo:'90121-KGA-940'});
  põe(ST,'balanca',{texto:'O braço que segura a roda de trás. As duas abas embaixo do lado direito prendem o braço limitador do freio. Em batida, confira se a roda ficou alinhada.'});
  {const D12=M+'13-12 e 13-13',L=q(ST).pecas;
   põe(ST,'bucha_balanca',{nome:'Espaçadores da balança',malhas:R('tubo_bucha_balanca_d tubo_bucha_balanca_e'),qtd:2,sai:{r_tubo_bucha_balanca_d:z(140),r_tubo_bucha_balanca_e:z(-160)},outros:'buchas da balança',limite:'Gasto ou danificado',fonte:D12,texto:'Tubos de aço onde a balança gira. Levam graxa. Com folga, a traseira balança nas curvas.'});
   L.push(p('capa_balanca','Capas de pó da balança','capa_balanca_d capa_balanca_e',{capa_balanca_d:z(75),capa_balanca_e:z(-75)},9.2,{qtd:3,outros:'capas dos retentores de pó',fonte:D12,texto:'Fecham as pontas da articulação e seguram a graxa. São duas na direita e uma na esquerda, por fora.'}),
    p('guia_corrente','Guia da corrente','guia_corrente',z(110),9.4,{qtd:1,fonte:D12,texto:'Anel de borracha na ponta de dentro, do lado esquerdo. A corrente passa por cima dele.'}),
    p('deslizador','Deslizador da corrente','deslizador_corrente',v([a.X,150]),9.6,{qtd:1,limite:'Gasto ou danificado',fonte:D12,texto:'Borracha presa na balança. Não deixa a corrente roer o metal.'}),
    p('paraf_deslizador','Parafusos do deslizador','paraf_deslizador',v([a.X,-60],[a.Y,70]),9.5,{qtd:2,aperto:'6 N.m',fonte:M+'13-13',texto:'Um em cima e um embaixo da chapa da balança.'}))}
  /* rodas */
  for(const [r,ap,pg,pn,cod,pr] of [[RD,'62 N.m','12-1','2.75-18','H4470-KRM-850','175 kPa (25 psi)'],[RT,'88 N.m','13-1','90/90-18','H4270-KRM-860','200 kPa (28 psi) sozinho e 225 kPa (33 psi) com garupa']]){
   põe(r,'porca',{dado:ap,aperto:ap,fonte:M+pg});põe(r,'eixo',{limite:'Empeno de 0,20 mm',fonte:M+pg});põe(r,'aro',{codigo:cod,dado:'18 pol.',limite:ARO,fonte:M+pg});põe(r,'raios',{aperto:'4 N.m',fonte:M+pg});
   põe(r,'pneu',{dado:pn,medida:pn+(r===RD?' 42P':' 57P'),limite:TWI,fonte:M+'3-20 e '+pg,texto:'Olhe o indicador no fundo dos sulcos, no meio da banda. Trocou o pneu, troque a câmara.'});põe(r,'camara',{medida:'Pressão, pneu frio: '+pr,fonte:M+'3-20'})}
  põe(RD,'rolamento',{dado:'6301',medida:'6301',fonte:M+'12-13'});põe(RT,'rolamento',{dado:'6302',medida:'6302',limite:'Qualquer folga',fonte:M+'13-4 e 13-5',texto:'Dois no lado direito do cubo e um no esquerdo. Com a roda no ar, force para os lados. Se tiver folga, troque todos.'});
  põe(RD,'cubo',{texto:'No meio da roda. Os raios prendem nele, e o disco de freio no lado direito.'});
  for(const [k,g] of [['caixa_veloc','12-9 a 12-15'],['retentor_veloc','12-9 a 12-15'],['cabo_veloc','12-9']])põe(RD,k,{fonte:M+g});
  tira(RT,'suporte_coroa');põe(RT,'espacador',{nome:'Espaçador interno',malhas:R('espacador_tras'),qtd:1,sai:v([a.Y,130]),fonte:M+'13-5'});
  põe(RT,'coxim',{nome:'Borrachas da coroa',malhas:R('coxim_coroa bucha_coxim_coroa'),outros:'coxins da coroa, borrachas amortecedoras',limite:'Gastas ou com folga',fonte:D5,texto:'Quatro borrachas redondas dentro do cubo. Tiram o tranco da corrente.'});
  q(RT).pecas.push(p('coroa','Coroa com os prisioneiros','coroa prisioneiro_coroa porca_coroa arruela_coroa trava_coroa',z(-330),9,{qtd:1,fonte:D5,texto:'Sai do cubo depois do anel elástico e da arruela. Os quatro prisioneiros saem das borrachas junto com ela.'}));
  põe(RT,'cubo',{limite:'Trinca',texto:'No meio da roda. O tambor de freio fica no lado direito. No esquerdo entram as borrachas e a coroa.'});
  for(const y of partes)y.pecas.sort((b,c)=>b.ordem-c.ordem).forEach((x,i)=>{if(y.id===RL||y.id===FT||y.id===ST)x.ordem=i+1})},
 troca(l,r,x){de2004.troca(l,r,x);const o={Pastilhas:{fonte:M+'3-16 e 14-1'},'Disco de freio':{limite:'3,0 mm de espessura (novo, 4,0 mm). Também com trinca, risco fundo ou empeno acima de 0,30 mm.',junto:['Porcas do disco, que são novas na montagem','As duas pastilhas'],fonte:M+'14-1 e 14-7'},
   'Sapatas de freio':{fonte:M+'13-1'},'Seta do desgaste':{fonte:M+'13-1 e 13-8 a 13-10'},'Tambor de freio':{limite:'131,0 mm por dentro (novo, 130,0 mm).',fonte:M+'13-1'},
   Corrente:{limite:'511 mm em 41 pinos, com a corrente esticada (nova, 508 mm). Folga certa de 10 a 20 mm.',fonte:M+'3-13 e 3-14'},Bengala:{limite:'Mola: 457,2 mm de comprimento livre (nova, 461 mm).',fonte:M+'12-1'}};
  for(const t of l){if(o[t.nome])Object.assign(t,o[t.nome]);if(t.nome==='Pneu')Object.assign(t,{limite:TWI+'.',medir:'Olhe no meio da banda, no fundo dos sulcos. Se a barrinha do indicador apareceu na altura da borracha, troque.',fonte:M+'3-20 e '+(t.parte===RD?'12-1':'13-1')});if(/CG 150|CG 160|carburada/.test(t.fonte))throw new Error('fonte da 150 em '+t.nome)}},
 movimento:mov};
inclui('cg125-titan-2000',comRaios(de125,undefined,true));
/* ================= KS: tambor na frente, puxado por cabo ================= */
const ks=deKS(de125,{moto:'CG 125 Titan KS, de 2000 a 2004',anos:[2000,2004],MC:M,semChapas:true,sapata:'H0643-GBJ-K20',
 aviso:'O desenho mostra a KS, com partida no pedal e tambor na frente. A ES, com partida elétrica, tem disco na frente.',
 pg:{folga:M+'3-17',seta:M+'3-16',monta:undefined,instala:M+'12-15',aperto:M+'12-1',tambor:['130,0 mm por dentro',M+'12-1'],limTambor:'131,0 mm por dentro (novo, 130,0 mm).'}});
export const ksFeito=comRaios({...ks,movimento(m,o){ks.movimento(m,o);mov(m,o)}},undefined,true);
inclui('cg125-titan-2000-ks',ksFeito);
