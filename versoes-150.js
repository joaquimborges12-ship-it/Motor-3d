/* As duas versões da Bros 150: ES e ESD de 2009 a 2011, com injeção e partida elétrica, e KS de 2006 a 2008, com carburador e partida a pedal (?moto=150&versao=ks).
   As peças que só existem em uma delas têm v:'es' ou v:'ks' em motor-modelo.js. Aqui ficam os nomes, os códigos,
   os apertos e os passos que mudam na KS. Pode editar os textos à vontade. Os da aba do carburador ficam em textos-injecao-ks.js.
   Carrega depois do modelo e dos textos da 150 e antes das telas.
   Partida a pedal: manual da NXR 150, p. 1-8, 1-14, 10-6 e 10-19 a 10-22, e catálogo da NXR150KSA de 2010.
   Carburador, comando e ignição: manual da CG 150 Titan com carburador, motor de mesma medida. Potência, torque, vela e óleo: manual do proprietário da Bros de 2008. */
(function(){
'use strict';
const M=window.MOTOR,ks=window.MOTO.versao==='ks';
const SO_ES=new Set(M.pecas.filter(p=>p.v==='es'&&!M.pecas.some(q=>q.id===p.id&&q.v==='ks')).map(p=>p.id)),INJECAO=/^(tb_|bi_|sensor_o2)/;
M.pecas=M.pecas.filter(p=>!p.v||p.v===(ks?'ks':'es'));
if(!ks)return;

/* ---------- Fotos que mudam: ficam em fotos/ com ks- na frente ---------- */
const FOTOS=new Set('campana eixo_secundario tampa_dir junta_dir carcaca_dir carcaca_esq placa_rol1 conjunto-4 conjunto-6 conjunto-7 conjunto-8 conjunto-0 conjunto-9 cabecote isolador bracadeira'.split(' ').concat(window.MOTO.fotosMudam.split(' ')));
window.MOTO.nomeFoto=n=>FOTOS.has(n)?'ks-'+n:n;

/* ---------- Aba Peças ---------- */
const TEXTO={
 tampa_dir:'Cobre a embreagem e o filtro de óleo. A vareta do óleo é rosqueada nela, e o eixo do pedal de partida sai por ela.',
 tampa_esq:'Cobre o alternador.',
 sensor_pulso:'Também chamado de gerador de pulsos. Informa a posição do virabrequim para o CDI soltar a faísca na hora certa.',
 isolador:'Liga o carburador ao cabeçote e segura o calor do motor.',
 bracadeira:'Aperta o isolador em volta do carburador para não entrar ar pela emenda.',
 campana:'Gira sempre com o motor e leva junto os discos de fricção. Na KS tem mais uma engrenagem, pequena, atrás: é por ela que o pedal de partida gira o motor.',
 eixo_secundario:'Recebe a força da marcha engatada e gira o pinhão da corrente. Na KS a ponta direita é mais comprida: a engrenagem intermediária da partida gira nela.'};
const PARTIDA=[
 {n:'Pedal de partida',ids:'pedal_partida',t:'O pé empurra este pedal para dar a primeira volta no motor. A ponta dobra para não atrapalhar a perna.'},
 {n:'Borracha do pedal de partida',ids:'borracha_pedal_partida',t:'Não deixa o pé escorregar.'},
 {n:'Articulação do pedal de partida',ids:'junta_pedal_partida',t:'Prende o pedal nas estrias do eixo e deixa ele dobrar. Uma mola e uma esfera, que ficam por dentro, seguram o pedal aberto ou fechado. O manual manda passar graxa.'},
 {n:'Parafuso do pedal de partida',ids:'parafuso_pedal_partida',t:'Aperta a articulação no eixo. Aperto do manual: 26 N.m.'},
 {n:'Arruela da articulação',ids:'arruela_pedal_partida',t:'Fica embaixo da articulação, entre ela e a trava.'},
 {n:'Trava da articulação',ids:'trava_pedal_partida',t:'Não deixa o pedal sair da articulação.'},
 {n:'Retentor do eixo de partida',ids:'retentor_kick',t:'Não deixa o óleo sair pelo eixo do pedal. Medida: 16 x 28 x 7 mm.'},
 {n:'Eixo de partida',ids:'eixo_kick',t:'Gira com o pedal e leva a força para a catraca.'},
 {n:'Mola de retorno do pedal',ids:'mola_kick',t:'Traz o pedal de volta para cima. Uma ponta prende no eixo e a outra na carcaça.'},
 {n:'Bucha da mola de retorno',ids:'retentor_mola_kick',t:'Guia a mola por dentro. O recorte dela fica alinhado com a ponta da mola.'},
 {n:'Catraca de partida',ids:'catraca_kick',t:'Encaixa na engrenagem motora só quando o pedal desce. Assim o motor não devolve o golpe para o pé.'},
 {n:'Mola da catraca',ids:'mola_catraca',t:'Empurra a catraca contra a engrenagem motora quando o pedal desce.'},
 {n:'Placa limitadora da catraca',ids:'placa_kick',t:'Com o pedal em cima, segura a catraca longe da engrenagem motora.'},
 {n:'Parafusos da placa limitadora',ids:'parafusos_placa_kick',q:2,t:'Prendem a placa limitadora na carcaça direita.'},
 {n:'Engrenagem motora de partida (24 dentes)',ids:'pinhao_kick',t:'Gira solta no eixo do pedal até a catraca encaixar nela. Aí empurra a engrenagem intermediária.'},
 {n:'Arruela de encosto do eixo de partida',ids:'arruela_kick6',outras:'arruela_kick4 arruela_kick5',t:'16 mm. Uma fica por fora da engrenagem motora e as outras por dentro.'},
 {n:'Anel elástico do eixo de partida',ids:'aneltrava_kick2',t:'Prende a engrenagem motora no eixo.'},
 {n:'Arruela da mola da catraca',ids:'arruela_kick3',t:'14 mm. Fica no fundo da carcaça e serve de apoio para a mola da catraca.'},
 {n:'Engrenagem intermediária de partida (29 dentes)',ids:'engrenagem_kick',t:'Gira solta na ponta do eixo secundário. Leva a força do pedal para a engrenagem de trás da campana. Funciona com qualquer marcha, se a embreagem estiver apertada.'},
 {n:'Bucha da engrenagem intermediária',ids:'bucha_kick',t:'Fica entre a engrenagem intermediária e o eixo secundário. Medida: 17 x 20,5 x 8 mm. O manual manda passar óleo com molibdênio.'},
 {n:'Arruela da engrenagem intermediária',ids:'arruela_kick1',outras:'arruela_kick2',t:'17 mm. Uma de cada lado da engrenagem intermediária.'},
 {n:'Anel elástico da engrenagem intermediária',ids:'aneltrava_kick',t:'Fica na ponta do eixo secundário e segura a engrenagem intermediária.'}];
// Peças do carburador, na ordem de montagem do manual da CG 150 Titan (p. 5-4 a 5-13).
const CARBURADOR=[
 {n:'Carburador',ids:'carburador',t:'Mistura a gasolina com o ar que entra no motor. Veja a aba Ver o carburador para conhecer cada parte. O tamanho por fora é aproximado.'},
 {n:'Tampa do carburador',ids:'tampa_carb',t:'Fecha a parte de cima e é rosqueada no corpo. O cabo do acelerador entra por ela.'},
 {n:'Anel de vedação da tampa',ids:'anel_tampa',t:'Veda a tampa no corpo do carburador.'},
 {n:'Mola do pistão de aceleração',ids:'mola_carb',t:'Fecha o carburador quando você solta o acelerador.'},
 {n:'Retentor da agulha',ids:'retentor_agulha',t:'Trava a agulha dentro do pistão. Gire no sentido anti-horário para soltar.'},
 {n:'Agulha do carburador',ids:'agulha_carb',t:'Presa ao pistão de aceleração. Quando sobe, libera mais gasolina.'},
 {n:'Arruela da agulha',ids:'arruela_agulha',t:'Vai na agulha antes de ela entrar no pistão de aceleração.'},
 {n:'Pistão de aceleração',ids:'pistonete',t:'Também chamado de pistonete. É o cilindro que o cabo do acelerador levanta. Quanto mais alto, mais ar passa.'},
 {n:'Giclê de agulha',ids:'gicleur_agulha',t:'Guia por onde a agulha sobe e desce. O espaço entre os dois mede a gasolina em aceleração média.'},
 {n:'Pulverizador',ids:'pulverizador',t:'Tubo que mistura ar com a gasolina que vem do giclê principal, antes de ela subir para a agulha.'},
 {n:'Giclê principal',ids:'gicleur_principal',t:'Furo calibrado que mede a gasolina em aceleração média e alta. Fica rosqueado embaixo do pulverizador.'},
 {n:'Giclê de marcha lenta',ids:'gicleur_lenta',t:'Furo calibrado que mede a gasolina em marcha lenta.'},
 {n:'Válvula da boia',ids:'valvula_boia',t:'Agulha que fecha a entrada de gasolina quando a cuba está cheia.'},
 {n:'Boia',ids:'boia',t:'Sobe e desce com a gasolina e controla o nível dentro da cuba. Não tem regulagem: fora da medida, troca o conjunto.'},
 {n:'Pino da boia',ids:'pino_boia',t:'É nele que a boia sobe e desce.'},
 {n:'Anel de vedação da cuba',ids:'junta_cuba',t:'Não deixa a gasolina vazar pela cuba. Entra novo na montagem.'},
 {n:'Cuba da boia',ids:'cuba',t:'Reservatório de gasolina embaixo do carburador.'},
 {n:'Parafusos da cuba',ids:'parafusos_cuba',q:3,t:'Prendem a cuba no corpo do carburador.'},
 {n:'Parafuso de dreno da cuba',ids:'parafuso_dreno_cuba',t:'Solte para esvaziar a cuba antes de guardar a moto ou de tirar o carburador.'},
 {n:'Anel do dreno da cuba',ids:'oring_dreno_cuba',t:'Veda o parafuso de dreno.'},
 {n:'Parafuso de mistura',ids:'parafuso_mistura',t:'Acerta a gasolina e o ar da marcha lenta. Antes de tirar, conte as voltas até ele encostar de leve. A posição dele no desenho é aproximada.'},
 {n:'Mola do parafuso de mistura',ids:'mola_mistura',t:'Não deixa o parafuso girar sozinho com a vibração.'},
 {n:'Arruela do parafuso de mistura',ids:'arruela_mistura',t:'Fica entre a mola e o anel de vedação.'},
 {n:'Anel do parafuso de mistura',ids:'oring_mistura',t:'Veda o parafuso para não entrar ar falso. Entra novo na montagem.'},
 {n:'Parafuso de aceleração',ids:'parafuso_lenta',t:'Segura o pistão de aceleração um pouco aberto e acerta a rotação da marcha lenta: 1.400 rpm, com 100 para mais ou para menos. Vai com a mola. A posição dele no desenho é aproximada.'},
 {n:'Anel do parafuso de aceleração',ids:'oring_lenta',t:'Veda o parafuso de aceleração. Entra novo na montagem.'},
 {n:'Borboleta do afogador',ids:'afogador',t:'Fecha a entrada de ar para o motor pegar frio.'},
 {n:'Alavanca do afogador',ids:'alavanca_afogador',t:'Fica do lado esquerdo do carburador. Uma esfera nela encaixa no furo da placa e segura a posição.'},
 {n:'Placa de ajuste do afogador',ids:'placa_afogador',t:'Segura a alavanca na posição aberta ou fechada.'},
 {n:'Parafuso da alavanca do afogador',ids:'parafuso_afogador',t:'Prende a placa e a alavanca no carburador.'},
 {n:'Válvula de corte de ar',ids:'diafragma_ar',t:'Quando você solta o acelerador, ela fecha uma passagem de ar e evita estouros no escape. A lista das peças dela vem do catálogo da CG 150 de 2008.'},
 {n:'Mola da válvula de corte de ar',ids:'mola_ar',t:'Empurra o diafragma de volta para o lugar.'},
 {n:'Tampa da válvula de corte de ar',ids:'tampa_ar',t:'Fecha a válvula de corte de ar, do lado esquerdo do carburador.'},
 {n:'Parafusos da válvula de corte de ar',ids:'parafusos_ar',q:2,t:'Prendem a tampa da válvula no carburador.'}];
for(const c of window.PECAS){c.itens=c.itens.filter(x=>!SO_ES.has(x.ids)&&!INJECAO.test(x.ids));for(const x of c.itens){const t=TEXTO[x.ids];if(t)x.t=t}
  if(c.conjunto==='Partida e parte elétrica'){c.conjunto='Partida a pedal e parte elétrica';c.itens.unshift(...PARTIDA)}
  if(c.conjunto==='Alimentação'){c.conjunto='Carburador';c.itens.unshift(...CARBURADOR)}}

/* ---------- Ficha técnica ---------- */
const F=window.FICHA.pecas,cod=(id,...l)=>{F[id]={...F[id],c:l.map(([c,n=''])=>[c,n,['Bros 150']]),s:[150]}};
cod('campana',['22100-KVS-600']);cod('eixo_secundario',['23220-KRE-B20']);cod('carcaca_esq',['11200-KRE-B20']);cod('tampa_dir',['11330-KRM-841']);cod('rotor',['31110-KVS-601']);
cod('pedal_partida',['28300-KRM-860','braço completo, com a borracha e a articulação']);cod('borracha_pedal_partida',['28311-KC5-000']);cod('junta_pedal_partida',['28241-KRM-860','articulação'],['28333-KK0-000','mola'],['90901-KSS-900','esfera de 8 mm']);
cod('parafuso_pedal_partida',['90033-GHR-730','8 x 32 mm']);cod('arruela_pedal_partida',['90505-KRM-860','15,5 x 22 mm']);cod('trava_pedal_partida',['28293-KRM-860']);
cod('retentor_kick',['91204-KRM-841','16 x 28 x 7 mm']);cod('eixo_kick',['28251-KWG-600']);cod('mola_kick',['28261-KRM-840']);cod('retentor_mola_kick',['28282-KRM-840']);cod('catraca_kick',['28221-KRM-840']);cod('mola_catraca',['28223-KRM-840']);
cod('placa_kick',['28215-KRM-840']);cod('parafusos_placa_kick',['90032-GHR-660','6 x 16 mm']);cod('pinhao_kick',['28211-KVS-600','24 dentes'],['28211-KWG-600','24 dentes']);
cod('arruela_kick6',['90451-KRM-840','16 mm']);cod('aneltrava_kick2',['94510-16000','16 mm']);cod('arruela_kick3',['90455-KRM-840','14 mm']);
cod('engrenagem_kick',['28231-KRM-B10','29 dentes']);cod('bucha_kick',['23427-KRM-840','17 x 20,5 x 8 mm']);cod('arruela_kick1',['90458-KVS-900','17 mm']);cod('aneltrava_kick',['90602-KRM-840','17 mm']);
F.engrenagem_kick.m=[['Diâmetro interno','20,500 a 20,521 mm','20,58 mm']];
F.bucha_kick.m=[['Diâmetro externo','20,459 a 20,480 mm','20,43 mm'],['Diâmetro interno','17,000 a 17,018 mm','17,04 mm']];F.bucha_kick.o=['Passe óleo com molibdênio na bucha.'];
F.eixo_secundario.m=[...F.eixo_secundario.m,['Diâmetro na engrenagem intermediária de partida','16,966 a 16,984 mm','16,94 mm']];
F.parafuso_pedal_partida.a=[['Parafuso do pedal de partida','26 N.m (2,7 kgf.m)']];
F.pinhao_kick.o=['O catálogo da KS lista estes dois códigos, sem dizer a diferença. Compare com a peça antiga antes de vender.'];
F.junta_pedal_partida.o=['Passe graxa na articulação.'];

// O que vem do manual da CG 150 Titan leva esta frase. Número de giclê, nível da boia, voltas da mistura e códigos do carburador e do CDI não estão confirmados para esta moto: ficam de fora.
const CG='Valor da CG 150 Titan, motor de mesma medida.',cg=(id,a)=>{F[id]={a,o:[CG]}};
cg('gicleur_principal',[['Giclê principal','2,1 N.m (0,21 kgf.m)']]);cg('gicleur_lenta',[['Giclê de marcha lenta','1,8 N.m (0,18 kgf.m)']]);cg('pulverizador',[['Pulverizador','2,5 N.m (0,25 kgf.m)']]);
cg('cuba',[['Parafusos da cuba (3)','2,1 N.m (0,21 kgf.m)']]);cg('parafusos_cuba',[['Parafusos da cuba (3)','2,1 N.m (0,21 kgf.m)']]);cg('parafuso_dreno_cuba',[['Parafuso de dreno da cuba','1,5 N.m (0,15 kgf.m)']]);
cg('parafuso_afogador',[['Parafuso da alavanca do afogador','3,4 N.m (0,35 kgf.m)']]);cg('isolador',[['Parafusos do isolador (2)','12 N.m (1,2 kgf.m)']]);cg('bracadeira',[['Parafuso da braçadeira','1 N.m (0,1 kgf.m), com 8 a 10 mm de abertura']]);
const GRAVADO='Giclês, nível da boia e abertura da mistura: não confirmados para a Bros. Veja a gravação no lado do carburador.';
for(const id of ['carburador','boia','parafuso_mistura','gicleur_principal','gicleur_lenta'])F[id]={...F[id],o:[...(F[id]&&F[id].o||[]),GRAVADO]};
F.carburador.m=[['Marcha lenta','1.400 ± 100 rpm','']];F.parafuso_lenta={m:F.carburador.m};
F.parafuso_mistura.o.push('Não aperte contra o fundo: danifica o assento. Conte as voltas antes de tirar.');
// O ressalto é outro: o código de 2009 não serve de referência aqui.
F.comando={m:[['Altura do ressalto de admissão','32,994 a 33,234 mm','32,96 mm'],['Altura do ressalto de escape','32,880 a 33,120 mm','32,85 mm'],['Admissão, com 1 mm de abertura','Abre 5° antes do PMS e fecha 30° depois do PMI',''],['Escape, com 1 mm de abertura','Abre 30° antes do PMI e fecha no PMS','']],o:['Valores da CG 150 Titan, motor de mesma medida.']};
const ficha=window.FICHA;ficha.fonte='Medidas e apertos do manual da Bros 150 de 2009 a 2011, motor de mesma medida. O que vem da CG 150 Titan está marcado.';
ficha.avisoCodigo='Código da Bros 2009 a 2011, confira pelo chassi.';
ficha.geral=[['Potência','14,0 cv a 8.000 rpm'],['Torque','1,36 kgf.m a 6.000 rpm'],...ficha.geral.filter(x=>x[0]!=='Pressão da gasolina').map(x=>x[0]==='Ponto de ignição'?[x[0],x[1]+'. '+CG]:x),['Carburador',GRAVADO]];

/* ---------- Passo a passo ---------- */
const D=window.PASSOS,S=id=>D.servicos.find(s=>s.id===id),PEDAL='D>@parafuso_pedal_partida | D>pedal_partida borracha_pedal_partida junta_pedal_partida arruela_pedal_partida trava_pedal_partida',
  CONJ='retentor_mola_kick mola_kick aneltrava_kick2 arruela_kick6 pinhao_kick arruela_kick4 arruela_kick5 catraca_kick eixo_kick';
D.conjuntos.tampaDir+=' retentor_kick';
// Carburador no lugar do corpo do acelerador
D.fonte='Ordem, medidas e apertos do manual de serviço da NXR 150 Bros de 2009 a 2011, motor de mesma medida. O carburador segue o manual da CG 150 Titan. O que os manuais não mostram está marcado em cada passo. Este guia ajuda a estudar e a lembrar a ordem. Na dúvida, siga o manual da Honda.';
D.conjuntos.carb=CARBURADOR.map(x=>x.ids).join(' ');
D.conjuntos.cabecote=D.conjuntos.cabecote.replace(' sensor_temperatura arruela_eot','');
S('valvulas').esconde='$carb';
const muda=(p,o,m)=>{Object.assign(p,o);if(m)Object.assign(p.m,m)};
const cab=S('corrente').passos,DA_CG='a ordem na Bros. A saída do carburador vem do manual da CG 150 Titan (p. 5-4 a 5-13), motor de mesma medida.';
cab.find(p=>p.t==='Recolha o tensor').fraco='$carb isolador bracadeira oring_isolador';
muda(cab.find(p=>p.t.startsWith('Solte escape')),{t:'Solte o escape e o carburador',x:'Feche a torneira do tanque (OFF), solte a mangueira de gasolina e esvazie a cuba. Tire a tampa de cima com o pistão de aceleração e o cabo. Afrouxe a braçadeira do isolador e a do filtro de ar e puxe o carburador. Tire o escapamento.',s:'T>$carb',c:'Gasolina pega fogo fácil: lugar ventilado, longe de chama e de faísca.',f:['Vasilha para a gasolina'],n:DA_CG},
  {t:'Ponha o carburador e o escape',x:'Encaixe o carburador no isolador e no tubo do filtro de ar e aperte as braçadeiras. Ponha o pistão com o rebaixo alinhado com o parafuso de aceleração, feche a tampa e veja se ele sobe e desce livre. Ligue a mangueira de gasolina. Ponha o escapamento com junta nova.',q:[['12 N.m','2 parafusos do isolador, se ele saiu, valor da CG 150'],['1 N.m','Braçadeira do isolador, com 8 a 10 mm de abertura, valor da CG 150','bracadeira'],['1,5 N.m','Parafuso de dreno da cuba, valor da CG 150','parafuso_dreno_cuba']],n:DA_CG});
const e=S('embreagem').passos;
muda(e[1],{t:'Solte o pedal do freio, o cabo e o pedal de partida',x:'Tire o pedal do freio. Afrouxe a contraporca e a porca do cabo, solte o cabo do suporte e depois do braço. Marque a posição do pedal de partida no eixo, solte o parafuso e puxe o pedal.',s:PEDAL,d:'D',a:70},
  {t:'Ligue o cabo, o pedal do freio e o pedal de partida',x:'Prenda o cabo no braço e no suporte. Ponha o pedal do freio e regule a folga dele. Volte o pedal de partida na marca e aperte o parafuso.',q:[['10 a 20 mm','Folga na ponta da alavanca'],['26 N.m','Parafuso do pedal de partida','parafuso_pedal_partida']],f:['Torquímetro']});
e[2].m.c='Limpe todo o resto de junta velha das duas faces. Cuidado para as estrias do eixo de partida não cortarem o retentor.';
const c=S('corrente').passos;c.find(p=>p.t==='Tire a engrenagem da partida').fora=true;
const rot=c.find(p=>p.t==='Tire o rotor do alternador');muda(rot,{x:'Segure o rotor com o fixador e solte a porca e a arruela. Rosqueie o extrator e puxe o rotor. Guarde a chaveta meia-lua.'},{x:'Limpe todo o óleo do cone do virabrequim. Ponha a chaveta, alinhe o rasgo do rotor e aperte a porca com óleo na rosca.'});
const cam=S('cambio');cam.precisa=['partida_pedal','pistao','corrente'];cam.antes=cam.antes.replace('dos três serviços abaixo','dos serviços abaixo');
muda(cam.passos.find(p=>p.t.startsWith('Tire o motor de partida')),{t:'Tire o pino de encosto',x:'Solte o bujão do pino de encosto do virabrequim e tire a placa, a mola e o pino.',s:'E>pressao_rolamento | E>placa_empuxo | E>mola_empuxo | E>pino_empuxo',v:'E carcaca_esq'},{t:'Ponha o pino de encosto',x:'Ponha o pino, a mola, a placa e o bujão com trava química.'});
S('retentores').linha.splice(2,0,{t:'Eixo do pedal de partida',x:'Fica na tampa direita, em volta do eixo do pedal de partida. Tire o pedal e a tampa direita, troque o retentor e passe graxa no lábio.',sem:'parafuso_pedal_partida pedal_partida borracha_pedal_partida junta_pedal_partida arruela_pedal_partida trava_pedal_partida',tira:'retentor_kick',d:'D',v:'D retentor_kick tampa_dir',z:.85,a:32,f:['Graxa','Junta nova da tampa direita'],c:'Ao fechar a tampa, cuidado para as estrias do eixo não cortarem o lábio.',p:'10-7 e 10-8'});
D.servicos[D.servicos.indexOf(S('partida'))]={id:'partida_pedal',nome:'Partida a pedal',foto:'catraca_kick',
 antes:'Serve para pedal que pisa em falso, que estala ou que não volta. Dá para fazer com o motor na moto. Catraca e engrenagem motora saem só com a tampa direita fora. Para chegar na engrenagem intermediária é preciso tirar a embreagem também.',
 antesMontar:'Limpe as peças e confira os dentes da catraca, da engrenagem motora e da intermediária.',
 trocar:'Junta da tampa direita, retentor do eixo se estiver vazando e o que passou do limite de uso.',
 fim:'Confira a catraca, as molas e a bucha antes de montar.',fimMontar:'Pise no pedal com a mão antes de dar partida: ele tem que descer firme e voltar sozinho.',
 passos:['embreagem 1-3',
 {t:'Tire o conjunto do pedal de partida',x:'Com um alicate, desenganche a mola de retorno da carcaça. Puxe o eixo com tudo o que está nele. Depois saem a mola da catraca e a arruela do fundo.',s:'D>'+CONJ+' | D>mola_catraca | D>arruela_kick3',v:'D carcaca_dir eixo_kick',a:80,c:'A mola volta com força. Fique com o rosto longe.',f:['Alicate de bico'],p:'10-20',
  m:{t:'Ponha o conjunto do pedal de partida',x:'Óleo de motor nos dentes da engrenagem motora. Ponha a arruela e a mola da catraca no eixo, encaixe o conjunto na carcaça, com o ressalto da catraca atrás da placa limitadora, e enganche a mola de retorno.',f:['Óleo de motor novo','Alicate de bico'],p:'10-22'}},
 {t:'Desmonte o conjunto na bancada',x:'De um lado saem a bucha e a mola de retorno. Do outro, a catraca. Depois o anel elástico, a arruela, a engrenagem motora e as arruelas de dentro.',banca:CONJ,s:'D>retentor_mola_kick | D>mola_kick | D>aneltrava_kick2 | D>arruela_kick6 | D>pinhao_kick | D>arruela_kick4 arruela_kick5 | E>catraca_kick',v:'D eixo_kick pinhao_kick',z:.8,f:['Alicate para anel elástico'],p:'10-21',
  m:{t:'Monte o conjunto na bancada',x:'Óleo com molibdênio por dentro da engrenagem motora. Encaixe a catraca com o dente largo na ranhura larga do eixo. Enganche a mola no furo do eixo e alinhe o recorte da bucha com a ponta da mola.',f:['Óleo com molibdênio','Alicate para anel elástico'],p:'10-21 e 10-22'}},
 'embreagem 4-8','embreagem 10',
 {t:'Tire a engrenagem intermediária',x:'Tire o anel elástico, a arruela e a engrenagem da ponta do eixo secundário. Depois a bucha e a outra arruela.',s:'D>aneltrava_kick | D>arruela_kick2 | D>engrenagem_kick | D>bucha_kick | D>arruela_kick1',v:'D carcaca_dir engrenagem_kick',f:['Alicate para anel elástico'],p:'10-19',
  m:{t:'Ponha a engrenagem intermediária',x:'Ponha a arruela e a bucha, com óleo de molibdênio. Óleo de motor nos dentes, depois a engrenagem, a arruela e o anel elástico.',f:['Óleo com molibdênio','Alicate para anel elástico'],p:'10-20'}},
 {t:'Confira o desgaste',x:'Passou do limite, troque. Olhe também os dentes da catraca, da engrenagem motora e da intermediária.',acende:'eixo_secundario',v:'D eixo_secundario carcaca_dir',z:.8,tab:[['Furo da engrenagem intermediária, máximo','20,58 mm'],['Bucha por fora, mínimo','20,43 mm'],['Bucha por dentro, máximo','17,04 mm'],['Eixo secundário na intermediária, mínimo','16,94 mm']],f:['Paquímetro','Micrômetro'],p:'10-19 e 10-21'}]};
})();
