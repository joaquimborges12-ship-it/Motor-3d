// Parte elétrica das CG 160 de 2018 a 2021 (Titan e Fan: tipo EX/ESD; Start: tipo ES): componentes (c_), conectores (x_) e o caminho de cada fio (fios.json).
// Lugares: manual CG160 Fan ESDi/Titan EX (passagem dos fios, p. 1-15 a 1-24; vistas gerais, p. 4-3, 4-28 e 4-32), suplemento ES/ESD/EX de 2018 (p. 7-8 a 7-14) e medidas nas fotos da moto sem tanque. Quem liga em quem vem do dados.json do eletricista.
import {readFileSync} from 'fs';
import {tubo,cil,torno,placa,caixa,soma,sub,uni} from '../../carenagens/gerador/geo.mjs';
import {J,LD} from './comum.mjs';
import {motor} from './fundocg160.mjs';
import {abreMoto,leve} from './pronta.mjs';
import {abreKit,eixos,leva,Yc,Zc} from './kit.mjs';
const Xc=[1,0,0],DA_PECA=/^(interruptor_|comutador_|sensor_(oxigenio|nivel)|bomba_|e_pt_p|luz_placa|lanterna|seta_)/;
/* Medidas do motor da 160 foram tiradas na Bros; aqui ele fica 76 mm mais atrás e 38 mm mais baixo */
const M=p=>[p[0]-76,p[1]-38,p[2]];
export function eletricacg160(moto,corpo){
  const dados=JSON.parse(readFileSync(new URL(`../${moto}/dados.json`,import.meta.url),'utf8')),meio=k=>dados.conectores.some(c=>c.id===k&&!c.componente);
  const tem=id=>dados.componentes.some(c=>c.id===id)||dados.conectores.some(c=>c.id===id);
  const ladoPeca=dados.fios.filter(f=>[[f.de,f.para],[f.para,f.de]].some(([a,b])=>meio(a.split('.')[0])&&DA_PECA.test(b))).map(f=>f.id);
  const {add,ch,con,pn,sem,emenda,tronco,bateria,terra,rele,regulador,modulo,bobina,inclinacao,buzina,freioTras,fecha,cons}=abreKit(dados,ladoPeca);
  const pecas=abreMoto(`carenagens/${corpo}.js`),acha=re=>{const p=pecas.filter(p=>re.test(p.id));if(!p.length)throw new Error('sem peça '+re);return p};
  const pega=(re,id,mat,erro=.3)=>{re=typeof re==='string'?new RegExp(`^${re}$`):re;add('c_'+id,mat,leve(J(acha(re).map(p=>p.m)),erro),36)};
  const caixaDe=re=>{const a=[1e9,1e9,1e9],b=[-1e9,-1e9,-1e9];for(const p of acha(re))for(const v of p.m.v)for(let i=0;i<3;i++){a[i]=Math.min(a[i],v[i]);b[i]=Math.max(b[i],v[i])}return {a,b,c:a.map((x,i)=>(x+b[i])/2)}};
  const ES=tem('sensor_tp'),so=(...l)=>l.filter(id=>dados.emendas.some(e=>e.id===id));
  const nos=N=>{for(const k in N)ch.no(k,N[k])};
  /* ================= Tronco: de trás do farol, pelo lado esquerdo da viga do quadro e, debaixo do banco, pelo lado esquerdo até a rabeta ================= */
  nos({F0:[1064,866,-6],F1:[1010,838,-52],F2:[950,838,-59],F3:[885,822,-58],F4:[815,802,-50],F5:[760,790,-40],F6:[705,778,-38],F7:[640,764,-46],F8:[580,738,-46],F9:[530,712,-44],A0:[475,694,-46],A1:[420,692,-56],A2:[350,700,-64],A3:[285,706,-66],A4:[215,714,-66],A5:[120,726,-64],A6:[66,740,-52],T1:[40,754,6]});
  tronco('F0','F1','F2','F3','F4','F5','F6','F7','F8','F9','A0','A1','A2','A3','A4','A5','A6','T1');
  sem('F1','F2',['e_ac','e_lr','e_vd_frente']);sem('F2','F3',['e_am']);sem('F3','F4',so('e_vd_carga'));sem('F4','F5',['e_vd_ecm','e_vdpt']);
  sem('F5','F6',['e_vd_painel']);sem('F6','F7',so('e_vdbr_1','e_amvm'));sem('F7','F8',so('e_vdbr_2'));sem('F8','F9',['e_ptaz_3']);sem('F9','A0',['e_ptaz_1']);sem('A0','A1',so('e_pt','e_vdam','e_pt_tras'));sem('A5','A6',['e_vd_tras']);
  /* ================= Atrás da tampa lateral esquerda ================= */
  const B=bateria([430,572,-96],[62,100,106],1,-1,true);
  add('c_bateria__cinta','borracha',J(caixa([434,572,-128.2],[15,98,1.6],.4),caixa([434,623,-100],[15,1.6,56],.4)),36);
  const RP=[329,622,-112],rp=rele('rele_partida',RP,Yc,Xc,[40,38,36]);
  add('c_rele_partida__terminais','metal',J([-10,10].map(x=>J(cil(rp([-20,x,0]),rp([-31,x,0]),4,14),torno(rp([-26,x,0]),Yc,[[3,0],[7,0],[7,3],[3,3]],16)))));
  con('con_rele_partida',rp([30,0,-4]),[0,-1,0],{cima:Xc,mat:'vermelho',L:20,h:[330,684,-102],c:rp([12,0,-4])});ch.liga('con_rele_partida.h','A2',[[336,697,-98]]);
  add('c_fusivel_principal','vermelho',J(caixa(rp([8,0,-20]),[17,15,8],1),caixa(rp([8,0,-23]),[19,18,5],.6)),36);
  pn('fusivel_principal.entrada',rp([2,0,-15]),'con_rele_partida.c');pn('fusivel_principal.saida',rp([8,-4,-15]),'con_rele_partida.c');pn('fusivel_principal.saida_painel',rp([8,4,-15]),'con_rele_partida.c');pn('rele_partida.bobina_mais',rp([14,-4,4]),'con_rele_partida.c');pn('rele_partida.bobina_comando',rp([14,4,4]),'con_rele_partida.c');
  /* caixa com os dois fusíveis de 10 A; o diodo fica em cima e a tomada de diagnóstico na frente dela */
  add('c_fusivel_secundario__caixa','preto_fosco',J(caixa([388,664,-122],[62,24,24],2),caixa([388,678,-122],[56,6,20],1.5)),36);
  [['fusivel_painel',402,1],['fusivel_secundario',374,-1]].forEach(([id,x,s])=>{add('c_'+id,'vermelho',J(caixa([x,685,-122],[17,9,8],.8),caixa([x,690,-122],[19,3,7],.6)),36);pn(id+'.entrada',[x+5*s,680,-122],'con_fusiveis.c',[[x+4*s,666,-122]]);pn(id+'.saida',[x-5*s,680,-122],'con_fusiveis.c',[[x-4*s,666,-122]])});
  con('con_fusiveis',[388,646,-120],Yc,{cima:Xc,filas:[1,1,1,1],passo:7,L:18,h:[368,634,-112],c:[388,656,-122]});ch.liga('con_fusiveis.h','A2',[[352,640,-94],[346,664,-88],[346,690,-88]]);
  add('c_diodo','preto_fosco',J(caixa([424,716,-104],[18,14,12],1.5)),36);con('con_diodo',[408,716,-104],Xc,{cima:Yc,L:14,h:[386,714,-98]});ch.liga('con_diodo.h','A1',[[384,706,-90]]);
  [['saida',1],['entrada',2]].forEach(([n,i])=>pn('diodo.'+n,cons.con_diodo.ponto(i),'con_diodo.h',[cons.con_diodo.pino_(i,-8)]));
  add('c_dlc','vermelho',J(caixa([398,658,-146],[24,17,18],2.5),caixa([413,658,-146],[8,13,13],2)),36);con('con_dlc',[380,658,-146],Xc,{L:18,filas:[2,2],h:[358,656,-140]});ch.liga('con_dlc.h','A2',[[348,668,-126],[346,692,-108]]);
  /* cabos grossos: cada um no seu caminho */
  const grosso=(a,b,via)=>{ch.no(a,via[0]).no(b,via[via.length-1]).liga(a,b,via.slice(1,-1))},bm=B(1),bn=B(-1);
  grosso('G1','G2',[soma(bm,[-8,-2,-2]),[368,604,-134],[362,566,-134],[348,552,-126],[330,560,-116],[320,574,-112]]);pn('bateria.mais',bm,'G1');pn('rele_partida.bateria',rp([-31,10,0]),'G2');
  grosso('G3','G4',[[340,578,-112],[346,552,-106],[366,524,-98],[400,510,-94],[450,506,-94],[500,508,-88],[534,512,-70],[556,506,-46],M([640,540,-22])]);pn('rele_partida.motor',rp([-31,-10,0]),'G3');pn('motor_partida.mais',M([663.5,523,-10]),'G4');add('c_motor_partida__terminal','metal',J(torno(M([669,508,-10]),uni([-.35,1,0]),[[7,0],[7,5],[3,5],[3,16],[0,16]],18)));
  grosso('G5','G6',[soma(bn,[8,-2,-2]),[498,600,-126],[500,560,-118],[504,530,-106],[522,524,-78],[546,530,-40],[568,524,4],[594,512,36],M([686,540,44])]);pn('bateria.menos',bn,'G5');
  {const f=terra('terra_motor',M([700,500,52]),Zc,Yc,1,[.5],placa([[688,488],[712,488],[712,512],[688,512]].map(q=>[q[0]-76,q[1]-38]),46,51,{ch:2}));pn('terra_motor.cabo',f(0),'G6',[f(0,10)])}
  /* ================= Em cima e dos lados da viga do quadro ================= */
  const inc=uni([.955,.297,0]);
  {const f=bobina([722,752,42],inc,Zc);add('c_bobina__suporte','preto',caixa([722,752,24],[42,16,6],1.5),36);ch.no('BO',f([-54,2,0]));
    ch.no('V0',f([64,0,0]));ch.no('V1',[752,672,96]);ch.liga('V0','V1',[[812,790,44],[838,782,52],[842,756,62],[820,722,78],[786,694,92]]);pn('bobina.mais',f([-30,0,8]),'BO',[f([-42,4,8])]);pn('bobina.comando',f([-30,0,-8]),'BO',[f([-42,4,-8])]);pn('bobina.alta',f([44,0,0]),'V0');pn('vela.terminal',M([754,642,68]),'V1',[M([780,672,84])])}
  inclinacao([686,720,-32],[0,0,-1],Yc);add('c_sensor_inclinacao__suporte','zinco',caixa([686,732,-21.5],[62,54,3],.6),36);con('con_inclinacao',[686,756,-32],[0,-1,0],{cima:[0,0,-1],L:18,h:[692,778,-50]});ch.liga('con_inclinacao.h','F6',[[700,784,-46]]);
  {const f=terra('terra_chassi',[742,732,-30],[0,0,-1],Yc,ES?3:4,(ES?[-.4,0,.4]:[-.6,-.2,.2,.6]).map(a=>a+.2),placa([[728,718],[756,718],[756,776],[728,776]],-29,-20,{ch:2}));ch.no('TC',[752,768,-44]);tronco('TC','F4');tronco('TC','F5');(ES?[0,1,2]:[0,1,2,3]).forEach(i=>pn('terra_chassi.t'+(i+1),f(i),'TC',[f(i,8)]))}
  {const f=buzina([924,664,-78],uni([.55,0,-.84]));add('c_buzina__suporte','preto',tubo([f([-18,0,0]),f([-26,16,0]),[896,716,-46]],4,{lados:8}),36);ch.no('BZ',[896,716,-66]);ch.liga('BZ','F3',[[888,764,-60]]);pn('buzina.mais',f([-14,31,9]),'BZ',[f([-18,40,6])]);pn('buzina.menos',f([-14,31,-9]),'BZ',[f([-18,40,-4])])}
  con('con_o2',[860,726,-66],[.96,-.2,0],{cima:Yc,L:20,...(ES?{forma:0}:{}),h:[832,736,-62],c:[888,716,-68]});ch.liga('con_o2.h','F4',[[818,764,-58]]);{const p=M([866,594,-37]);ch.no('O2',M([880,626,-44]));ch.liga('con_o2.c','O2',[[894,690,-66],[878,640,-62],[838,602,-54]]);
    (ES?[['sinal',0,0]]:[['terra',0,-3],['sinal',0,3],['aquecedor_a',-4,0],['aquecedor_b',4,0]]).forEach(([n,x,z])=>pn('sensor_oxigenio.'+n,[p[0]+x,p[1],p[2]+z],'O2',[[p[0]+x+2,p[1]+10,p[2]-1+z]]))}
  /* bomba e nível dentro do tanque, atrás do módulo */
  const P0=[585,752,0];add('c_bomba_combustivel','leitoso',J(torno(P0,Yc,[[0,0],[44,0],[44,5],[24,8],[21,12],[21,78],[14,82],[0,82]],36),caixa(soma(P0,[26,40,0]),[14,54,24],2.5)),36);add('c_bomba_combustivel__anel','zinco',torno(P0,Yc,[[36,5],[36,8],[48,8],[48,2]],36),36);
  add('c_sensor_nivel','cobre',J(caixa(soma(P0,[26,36,18]),[20,26,4],.8),tubo([[26,42,18],[34,38,40],[40,60,58]].map(q=>soma(P0,q)),1.4,{lados:6}),caixa(soma(P0,[42,64,62]),[24,13,18],4)),36);
  nos({BB:soma(P0,[-6,-16,26])});con('con_bomba',[560,686,44],[-1,.1,0],{cima:Yc,mat:'leitoso',L:20,h:[588,690,44],c:[534,690,42]});ch.liga('con_bomba.c','BB',[[538,712,42],[560,728,34]]);
  [['bomba_combustivel.mais',-12,8],['bomba_combustivel.comando',-8,14],['sensor_nivel.terra',-16,2],['sensor_nivel.sinal',-20,-4]].forEach(([n,x,z])=>pn(n,soma(P0,[x,-1,z]),'BB',[soma(P0,[x-1,-8,z+6])]));
  /* ---------- Capa de borracha na frente da bateria, com os conectores do motor ---------- */
  ch.no('CB',[524,652,-78]);ch.liga('CB','F9',[[526,682,-62]]);
  {const p=[[ 'con_alternador',540,-88],['con_ckp',524,-94],['con_neutro',510,-86],['con_freio_tras',528,-68]];for(const [k,x,z] of p)con(k,[x,600,z],[.05,-1,0],{cima:Zc,L:20,...(k==='con_neutro'?{forma:0}:{}),h:[x-2,630,z],c:[x+2,572,z]});for(const [k] of p)tronco(k+'.h','CB')}
  add('f_capa_conectores','borracha',tubo([[522,634,-80],[524,600,-82],[526,570,-82]],30,{lados:18,aberto:true}),36);
  ch.no('AL',M([646,512,-104]));ch.liga('con_alternador.c','AL',[[556,530,-94]]);ch.liga('con_ckp.c','AL',[[544,532,-100]]);
  pn('alternador.carga',M([703,442,-96]),'AL',[M([686,460,-103]),M([664,488,-107])]);pn('alternador.terra',M([700,439,-93]),'AL',[M([683,456,-100]),M([661,484,-104])]);pn('sensor_ckp.sinal_a',M([716,466,-98]),'AL',[M([694,484,-101]),M([668,499,-103])]);pn('sensor_ckp.sinal_b',M([716,463,-95]),'AL',[M([694,481,-98]),M([668,496,-100])]);
  ch.no('NE',M([673,376,-71]));ch.liga('con_neutro.c','NE',[[512,540,-92],[530,512,-96],M([632,520,-92]),M([656,500,-93]),M([673,476,-82]),M([673,420,-72])]);pn('interruptor_neutro.sinal',M([656,354,-62]),'NE',[M([665,362,-68])]);
  con('con_eot',M([678,590,-68]),[1,0,.1],{cima:Yc,L:20,h:[576,556,-82]});ch.liga('con_eot.h','CB',[[556,570,-86],[552,618,-76]]);
  con('con_vs',M([592,506,38]),[0,-1,0],{cima:Xc,L:18,h:[514,494,24]});ch.liga('con_vs.h','CB',[[516,520,-6],[514,546,-44],[504,590,-62],[506,630,-66]]);
  /* ---------- Corpo do acelerador, pelo lado direito da viga ---------- */
  ch.no('CR',[600,722,34]);ch.no('CQ',[570,706,34]);tronco('CR','CQ');ch.liga('CQ','F9',[[552,722,26],[540,724,0],[532,720,-26]]);ch.liga('BO','CR',[[640,734,40]]);tronco('con_bomba.h','CQ');ch.no('CD',M([660,696,40]));ch.liga('CR','CD',[[598,700,44]]);
  add('f_corpo_acelerador_duto','fundido',torno(M([612,632,18]),Xc,[[24,0],[27,0],[27,8],[25,12],[25,30],[22,34]],30),36);
  if(ES){add('c_sensor_tp','preto_fosco',J(caixa(M([670,614,45]),[26,26,12],2.5),cil(M([670,614,50]),M([670,614,56]),9,20)),36);con('con_tp',M([668,588,46]),Yc,{cima:Zc,L:18,h:M([656,562,56])});ch.liga('con_tp.h','CD',[[636,572,74],[626,620,76],[632,664,60]].map(M))}
  else{add('c_unidade_sensores','preto_fosco',J(caixa(M([670,620,46]),[36,40,14],2.5),cil(M([670,622,52]),M([670,622,58]),11,20)),36);con('con_sensores',M([668,586,48]),Yc,{cima:Zc,L:20,h:M([656,560,58])});ch.liga('con_sensores.h','CD',[[636,572,74],[626,620,76],[632,664,60]].map(M));}
  {const b=M([692,624,8]),d=uni([-10,36,2]);add('c_injetor','preto_fosco',torno(b,d,[[0,-8],[5,-8],[5,2],[10,4],[10,24],[8,26],[8,40],[0,40]],20),36);con('con_injetor',soma(b,d,52),[10,-36,-2],{cima:Zc,L:18,h:M([664,698,20])});tronco('con_injetor.h','CD')}
  if(!ES){add('c_iacv','preto_fosco',J(torno(M([654,648,22]),Yc,[[0,0],[13,0],[13,14],[9,16],[9,22],[0,22]],24),caixa(M([654,650,22]),[38,5,18],1.5)),36);con('con_iacv',M([650,682,26]),[.1,-1,0],{cima:Zc,L:16,h:M([644,700,28])});tronco('con_iacv.h','CD');}
  /* freio de trás: no quadro, do lado direito, puxado pelo pedal */
  {const a=[500,456,104];ch.no('FT',soma(a,[2,14,-3]));ch.liga('con_freio_tras.c','FT',[[522,556,-40],[514,540,10],[504,524,56],[500,498,86]]);freioTras(a,[492,316,128]);pn('interruptor_freio_tras.entrada',soma(a,[-1.5,0,0]),'FT');pn('interruptor_freio_tras.saida',soma(a,[1.5,0,0]),'FT')}
  /* ================= Debaixo do banco e na rabeta ================= */
  /* da frente para trás (p. 1-22): relé das setas, módulo com o conector na frente, conectores da traseira e regulador */
  add('f_bandeja_banco','preto_fosco',placa([[344,682],[344,686],[72,716],[-58,757],[-58,753],[72,712]],-60,84,{ch:1}),36);
  {const D=uni([.99,-.12,0]),f=modulo('ecm',[180,714,22],D,Yc);con('con_ecm',f([61,0,0]),D.map(x=>-x),{cima:Yc,passo:3.7,L:24,h:f([90,4,-14])});ch.liga('con_ecm.h','A4',[[266,712,-22],[244,716,-50]])}
  {const f=rele('rele_setas',[318,703,42],Xc,Yc,[30,24,30]);con('con_rele_setas',f([-24,0,0]),Xc,{cima:Yc,L:16,h:[270,712,30]});ch.liga('con_rele_setas.h','con_ecm.h')}
  {const N=uni([.29,.957,0]),U=uni([.957,-.29,0]),R=regulador('regulador_retificador',[-18,756,-4],N,U);con('con_regulador',R([-3,42,0]),[-1,.2,0],{cima:Yc,h:[60,738,-18]});tronco('con_regulador.h','A6')}
  const LT=caixaDe(/^r_lanterna_lente/),PT=caixaDe(/^r_pisca_lente_tras1/);
  /* os quatro conectores da traseira ficam juntos, de costas para a rabeta; os fios das lâmpadas dão a volta e seguem pela direita */
  {const c=(k,y,z,o)=>{con(k,[88,y,z],Xc,{cima:Yc,...o,h:[62,y+6,z-4],c:[112,y,z+3]});ch.liga(k+'.h','T1',[[50,752,z-10]])};
    c('con_lanterna',724,30,{mat:'leitoso',L:20});c('con_placa',740,32,{L:18});c('con_seta_tras_dir',724,52,{L:16});c('con_seta_tras_esq',740,50,{L:16});
    ch.no('W0',[110,734,70]);for(const k of ['con_lanterna','con_placa','con_seta_tras_dir','con_seta_tras_esq'])ch.liga(k+'.c','W0');nos({W1:[60,748,72],W2:[0,776,66],W3:[-70,804,52]});tronco('W0','W1','W2','W3')}
  pega(/^r_lanterna_lente/,'lanterna','lente');pega(/^r_lanterna_fundo/,'lanterna__fundo','preto_fosco',.4);
  {const x=caixaDe(/^r_lanterna_fundo/).b[0]+4;add('c_lanterna__soquete','preto_fosco',torno([x,LT.c[1],0],[-1,0,0],[[0,-14],[9,-14],[11,-8],[11,14],[7,16],[0,16]],20),36);add('c_lanterna__lampada','vidro',torno([x,LT.c[1],0],[-1,0,0],[[6,16],[9,22],[9,32],[5,39],[0,41]],18),40);ch.no('LA',[x+36,LT.c[1]-2,-2]);ch.liga('W3','LA',[[-140,812,24]]);[['terra',0],['freio',-5],['lanterna',5]].forEach(([n,z])=>pn('lanterna.'+n,[x+14,LT.c[1],z],'LA'))}
  {const p=ES?[-282,715,0]:[-270,682,0];add('c_luz_placa','vidro',J(caixa(soma(p,[0,-9,0]),[22,8,34],2.5)),36);add('c_luz_placa__corpo','preto_fosco',J(caixa(p,[28,11,42],2.5)),36);ch.no('PL',soma(p,[14,22,0]));ch.liga('W3','PL',ES?[[-130,780,30],[-210,756,8]]:[[-140,776,26],[-210,744,6]]);pn('luz_placa.mais',soma(p,[4,5,3]),'PL');pn('luz_placa.terra',soma(p,[4,5,-3]),'PL')}
  /* ================= Atrás do farol ================= */
  nos({S1:[1064,872,38],S2:[1064,872,-40]});tronco('F0','S1');tronco('F0','S2');
  con('con_ignicao',[1058,908,38],Yc,{cima:Xc,h:[1062,884,34],c:[1052,934,34]});tronco('con_ignicao.h','S1');con('con_guidao_dir',[1058,904,66],Yc,{cima:Xc,h:[1062,882,56],c:[1050,932,68]});tronco('con_guidao_dir.h','S1');
  con('con_guidao_esq',[1058,906,-62],Yc,{cima:Xc,h:[1062,882,-54],c:[1050,934,-66]});tronco('con_guidao_esq.h','S2');con('con_buzina_punho',[1058,904,-34],Yc,{cima:Xc,forma:0,L:16,h:[1062,884,-34],c:[1050,926,-38]});tronco('con_buzina_punho.h','S2');
  con('con_seta_diant_dir',[1062,902,14],[0,1,.15],{cima:Xc,L:16,h:[1064,882,8],c:[1058,924,22]});tronco('con_seta_diant_dir.h','F0');con('con_seta_diant_esq',[1062,902,-10],[0,1,-.15],{cima:Xc,L:16,h:[1064,882,-8],c:[1058,924,-18]});tronco('con_seta_diant_esq.h','F0');
  {const s=caixaDe(/^r_farol_soquete/),p=[s.a[0]-8,s.c[1],0];con('con_farol',p,Xc,{cima:Yc,filas:[3],passo:6,L:16,h:soma(p,[-32,-2,0]),c:soma(p,[4,0,0])});[['terra',-6],['baixo',0],['alto',6]].forEach(([n,z])=>pn('farol.'+n,soma(p,[9,0,z]),'con_farol.c'));ch.liga('con_farol.h','F0',[[1084,858,0]])}
  /* o painel leva o conector de 20 vias nas costas; os números e a tela vêm da moto */
  pega(/^r_painel(_a1617)?$/,'painel','preto_fosco');pega(/^r_visor_painel(_a1617)?$/,'painel__visor','visor');pega(/^r_placa_painel(_a1617)?$/,'painel__placa','preto_brilho');
  {const D=uni([-.75,.66,0]),U=uni([.66,.75,0]),f=leva([1024,1006,0],[D,U,[0,0,1]]);con('con_painel',f([-34,-6,0]),D,{cima:U,filas:[10,10],passo:3.7,L:22,h:f([-62,-16,-4])});ch.liga('con_painel.h','F0',[[1078,952,-4],[1080,910,0]])}
  /* chave, no centro da mesa */
  {const d=uni([.4,-.92,0]),f=leva([976,938,0],eixos(d,Zc));add('c_interruptor_ignicao','preto_fosco',torno(f([0,0,0]),d,[[0,0],[16,0],[16,20],[13,22],[13,34],[0,34]],28),36);pega('r_chave','interruptor_ignicao__capa','preto_fosco');pega(/^r_(miolo|fenda)_chave$/,'interruptor_ignicao__miolo','zinco');
    ch.no('CH',[1006,908,28]);ch.liga('CH','con_ignicao.c',[[1022,926,34],[1038,942,36]]);[['bat1',5,0],['vo1',-4,4],['imov',-4,-4]].forEach(([n,u,s])=>pn('interruptor_ignicao.'+n,f([24+u,13,s]),'CH',[f([25+u,22,s])]))}
  /* sobe de cada lado, encostado no guidão, até os punhos */
  for(const s of LD){const l=s>0?'D':'E',z=p=>[p[0],p[1],p[2]*s];nos({['H1'+l]:z([1036,950,78]),['H2'+l]:z([972,964,100]),['H3'+l]:z([916,1032,172]),['H4'+l]:z([860,1036,206])});
    tronco('H1'+l,'H2'+l);ch.liga('H2'+l,'H3'+l,[[954,976,114],[942,996,130],[930,1016,150]].map(z));tronco('H3'+l,'H4'+l);tronco(s>0?'con_guidao_dir.c':'con_guidao_esq.c','H1'+l)}
  tronco('con_buzina_punho.c','H1E');
  /* na Start o interruptor do freio da frente tem um par de terminais só dele, junto dos conectores da direita */
  if(ES){con('con_freio_diant',[1040,926,52],[-.1,1,0],{cima:Xc,forma:0,L:16,h:[1044,908,56],c:[1038,944,58]});ch.no('JD',[1052,922,62]);emenda('JD',[['e_pt_p',[1048,914,64]]]);tronco('con_guidao_dir.c','JD');ch.liga('JD','con_freio_diant.h',[[1048,910,60]]);tronco('con_freio_diant.c','H1D')}
  pega('r_comando1','interruptor_partida__corpo','preto_fosco');pega('r_botoes21','interruptor_partida','ambar');pega('r_comando-1','interruptor_setas__corpo','preto_fosco');pega('r_botoes-1','comutador_farol','prata');
  {const p=acha(/^r_botoes2-1$/)[0].m;pega('r_botoes2-1','interruptor_setas','prata');const y=Math.min(...p.v.map(v=>v[1]));add('c_interruptor_buzina','ambar',J(cil([817,y-6,-224],[828,y-6,-224],6,20)),36)}
  const punho=(id,p,l,via)=>pn(id,p,'H4'+l,[via]);
  punho('interruptor_partida.bat',[832,1046,220],'D',[844,1040,216]);punho('interruptor_partida.st',[832,1041,220],'D',[844,1036,216]);if(!ES)emenda('H4D',[['e_pt_p',[862,1034,212]]]);
  [['comutador_farol.lo',1070],['comutador_farol.hl',1067],['comutador_farol.hi',1064],['interruptor_setas.l',1052],['interruptor_setas.w',1049],['interruptor_setas.r',1046],['interruptor_buzina.ho',1033],['interruptor_buzina.bat',1029]].forEach(([id,y],i)=>punho(id,[831,y,-222+(i%2)*5],'E',[844,1040+(y-1048)*.5,-215]));
  for(const s of LD){const id=s>0?'interruptor_freio_diant':'interruptor_embreagem',[a,b]=s>0?['entrada','saida']:['terra','sinal'],S=caixaDe(s>0?/^r_suporte_manete1$/:/^r_suporte_manete-1$/),p=[S.b[0]-24,1058,182*s];
    add('c_'+id,'preto_fosco',J(caixa(p,[22,10,14],1.6),cil(soma(p,[11,0,0]),soma(p,[17,0,0]),2.4,8)),36);pn(id+'.'+a,soma(p,[-13,0,-3]),'H3'+l_(s),[soma(p,[-19,-6,-6*s])]);pn(id+'.'+b,soma(p,[-13,0,3]),'H3'+l_(s),[soma(p,[-19,-8,-2*s])])}
  function l_(s){return s>0?'D':'E'}
  /* farol de bulbo e as quatro setas */
  pega(/^r_farol_lente/,'farol__lente','vidro',.15);pega(/^r_farol_refletor/,'farol__refletor','cromado',.15);pega(/^r_farol_soquete/,'farol','preto_fosco',.12);pega(/^r_farol_(lampada|capuz)/,'farol__lampada','vidro');pega(/^r_farol_filamento/,'farol__filamento','ambar');
  const da='(_a1618)?$';for(const s of LD){const l=s>0?'dir':'esq',k=s>0?'1':'-1';
    for(const m of ['diant','tras']){pega(new RegExp(`^r_pisca_lente_${m}${k}${da}`),`seta_${m}_${l}`,'vidro');pega(`r_pisca_fundo_${m}${k}`,`seta_${m}_${l}__refletor`,'cromado');pega(`r_pisca_${m}${k}`,`seta_${m}_${l}__haste`,'preto_fosco');pega(`r_pisca_lamp_${m}${k}`,`seta_${m}_${l}__lampada`,'ambar')}
    const d=caixaDe(new RegExp(`^r_pisca_lamp_diant${k}$`)),t=caixaDe(new RegExp(`^r_pisca_lamp_tras${k}$`));
    ch.no('SD'+l,[d.a[0]-8,d.c[1]-10,122*s]);ch.liga(`con_seta_diant_${l}.c`,'SD'+l,[[1058,936,60*s]]);ch.no('ST'+l,[t.c[0]+20,t.c[1]+2,60*s]);ch.liga('W3','ST'+l,ES?[[-112,784,s>0?56:0]]:[[-140,776,s>0?46:8],[-220,744,44*s]]);
    for(const [n,v] of [['mais',2.4],['terra',-2.4]]){pn(`seta_diant_${l}.${n}`,[d.a[0],d.c[1]+v,d.c[2]],'SD'+l,[[d.a[0]-6,d.c[1]+v-4,d.c[2]-24*s]]);pn(`seta_tras_${l}.${n}`,[t.b[0],t.c[1]+v,t.c[2]],'ST'+l,[[t.b[0]+6,t.c[1]+v,t.c[2]-24*s]])}}
  /* ================= Peças que já existem no modelo do motor ================= */
  const mot=motor({estator:['c_alternador','cobre'],sensor_pulso:['c_sensor_ckp','preto'],motor_partida:['c_motor_partida','fundido'],vela:['c_vela','leitoso'],cachimbo:['c_vela__cachimbo','borracha'],sensor_oxigenio:['c_sensor_oxigenio','aco'],sensor_temperatura:['c_sensor_eot','aco'],interruptor_marcha:['c_interruptor_neutro','preto'],sensor_velocidade:['c_sensor_vs','preto'],corpo_acelerador:['f_corpo_acelerador','fundido']});
  /* o estator do 3D traz os fios colados, saindo por outro lugar: fica só o que está em volta do virabrequim */
  for(const p of mot)if(p.id==='c_alternador'){const longe=i=>Math.hypot(p.pos[3*i]-659,p.pos[3*i+1]-370)>49||p.pos[3*i+2]<-106,ix=[];for(let i=0;i<p.idx.length;i+=3)if(![0,1,2].some(k=>longe(p.idx[i+k])))ix.push(p.idx[i],p.idx[i+1],p.idx[i+2]);p.idx=ix}
  const gr=new Set(dados.fios.filter(f=>f.grosso).map(f=>f.id));
  return fecha(mot,f=>f.id==='f_cabo_vela'?3.5:gr.has(f.id)?3.1:1.1);
}
