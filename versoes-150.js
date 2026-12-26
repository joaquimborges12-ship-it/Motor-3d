/* As duas versões da Bros 150: ES e ESD, com partida elétrica, e KS, só com pedal (?moto=150&versao=ks).
   As peças que só existem em uma delas têm v:'es' ou v:'ks' em motor-modelo.js. Aqui ficam os nomes, os códigos,
   os apertos e os passos que mudam na KS. Pode editar os textos à vontade.
   Carrega depois do modelo e dos textos da 150 e antes das telas. Medidas e passos: manual da NXR 150, p. 1-8, 1-14, 10-6 e 10-19 a 10-22.
   Códigos: catálogo da NXR150KSA de 2010. */
(function(){
'use strict';
const M=window.MOTOR,ks=window.MOTO.versao==='ks';
const SO_ES=new Set(M.pecas.filter(p=>p.v==='es'&&!M.pecas.some(q=>q.id===p.id&&q.v==='ks')).map(p=>p.id));
M.pecas=M.pecas.filter(p=>!p.v||p.v===(ks?'ks':'es'));
if(!ks)return;

/* ---------- Fotos que mudam: ficam em fotos/ com ks- na frente ---------- */
const FOTOS=new Set('campana eixo_secundario tampa_dir carcaca_dir carcaca_esq placa_rol1 conjunto-4 conjunto-6 conjunto-7 conjunto-8 inicio-func'.split(' '));
window.MOTO.nomeFoto=n=>FOTOS.has(n)?'ks-'+n:n;

/* ---------- Aba Peças ---------- */
const TEXTO={
 tampa_dir:'Cobre a embreagem e o filtro de óleo. A vareta do óleo é rosqueada nela, e o eixo do pedal de partida sai por ela.',
 tampa_esq:'Cobre o alternador.',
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
 {n:'Arruela de encosto do eixo de partida',ids:'arruela_kick6',outras:'arruela_kick4 arruela_kick5',t:'16 mm. Uma fica por fora da engrenagem motora e as outras por dentro. Até o motor KD04E39004495 vai 1 por dentro. A partir do KD04E39004496 vão 2, como neste desenho.'},
 {n:'Anel elástico do eixo de partida',ids:'aneltrava_kick2',t:'Prende a engrenagem motora no eixo.'},
 {n:'Arruela da mola da catraca',ids:'arruela_kick3',t:'14 mm. Fica no fundo da carcaça e serve de apoio para a mola da catraca.'},
 {n:'Engrenagem intermediária de partida (29 dentes)',ids:'engrenagem_kick',t:'Gira solta na ponta do eixo secundário. Leva a força do pedal para a engrenagem de trás da campana. Funciona com qualquer marcha, se a embreagem estiver apertada.'},
 {n:'Bucha da engrenagem intermediária',ids:'bucha_kick',t:'Fica entre a engrenagem intermediária e o eixo secundário. Medida: 17 x 20,5 x 8 mm. O manual manda passar óleo com molibdênio.'},
 {n:'Arruela da engrenagem intermediária',ids:'arruela_kick1',outras:'arruela_kick2',t:'17 mm. Uma de cada lado da engrenagem intermediária.'},
 {n:'Anel elástico da engrenagem intermediária',ids:'aneltrava_kick',t:'Fica na ponta do eixo secundário e segura a engrenagem intermediária.'}];
for(const c of window.PECAS){c.itens=c.itens.filter(x=>!SO_ES.has(x.ids));for(const x of c.itens){const t=TEXTO[x.ids];if(t)x.t=t}
  if(c.conjunto==='Partida e parte elétrica'){c.conjunto='Partida a pedal e parte elétrica';c.itens.unshift(...PARTIDA)}}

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

/* ---------- Passo a passo ---------- */
const D=window.PASSOS,S=id=>D.servicos.find(s=>s.id===id),PEDAL='D>@parafuso_pedal_partida | D>pedal_partida borracha_pedal_partida junta_pedal_partida arruela_pedal_partida trava_pedal_partida',
  CONJ='retentor_mola_kick mola_kick aneltrava_kick2 arruela_kick6 pinhao_kick arruela_kick4 arruela_kick5 catraca_kick eixo_kick';
D.conjuntos.tampaDir+=' retentor_kick';
const e=S('embreagem').passos,muda=(p,o,m)=>{Object.assign(p,o);if(m)Object.assign(p.m,m)};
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
  m:{t:'Monte o conjunto na bancada',x:'Óleo com molibdênio por dentro da engrenagem motora. Encaixe a catraca com o dente largo na ranhura larga do eixo. Enganche a mola no furo do eixo e alinhe o recorte da bucha com a ponta da mola.',c:'Até o motor KD04E39004495 vai 1 arruela por dentro da engrenagem motora. A partir do KD04E39004496 vão 2.',f:['Óleo com molibdênio','Alicate para anel elástico'],p:'10-21 e 10-22'}},
 'embreagem 4-8','embreagem 10',
 {t:'Tire a engrenagem intermediária',x:'Tire o anel elástico, a arruela e a engrenagem da ponta do eixo secundário. Depois a bucha e a outra arruela.',s:'D>aneltrava_kick | D>arruela_kick2 | D>engrenagem_kick | D>bucha_kick | D>arruela_kick1',v:'D carcaca_dir engrenagem_kick',f:['Alicate para anel elástico'],p:'10-19',
  m:{t:'Ponha a engrenagem intermediária',x:'Ponha a arruela e a bucha, com óleo de molibdênio. Óleo de motor nos dentes, depois a engrenagem, a arruela e o anel elástico.',f:['Óleo com molibdênio','Alicate para anel elástico'],p:'10-20'}},
 {t:'Confira o desgaste',x:'Passou do limite, troque. Olhe também os dentes da catraca, da engrenagem motora e da intermediária.',acende:'eixo_secundario',v:'D eixo_secundario carcaca_dir',z:.8,tab:[['Furo da engrenagem intermediária, máximo','20,58 mm'],['Bucha por fora, mínimo','20,43 mm'],['Bucha por dentro, máximo','17,04 mm'],['Eixo secundário na intermediária, mínimo','16,94 mm']],f:['Paquímetro','Micrômetro'],p:'10-19 e 10-21'}]};
})();
