// Parte elétrica da Bros 160 ESD e ESDD de 2015 a 2017: componentes (c_), conectores (x_) e o caminho de cada fio (fios.json).
// Lugares: suplemento da Bros 160 ESDD 2018-2019, da mesma geração (p. 22-8 a 22-24), medidos a olho nas figuras. Quem liga em quem vem do dados.json do eletricista.
import {readFileSync} from 'fs';
import {tubo,cil,torno,placa,caixa,parafuso,soma,uni} from '../../carenagens/gerador/geo.mjs';
import {J,LD} from './comum.mjs';
import {motor} from './fundo160_2015.mjs';
import {abreMoto,leve} from './pronta.mjs';
import {abreKit,eixos,leva,Yc,Zc} from './kit.mjs';
const dados=JSON.parse(readFileSync(new URL('../bros160_2015/dados.json',import.meta.url),'utf8')),Xc=[1,0,0];
const DA_PECA=/^(interruptor_|comutador_|sensor_(oxigenio|nivel)|bomba_)/,meio=k=>dados.conectores.some(c=>c.id===k&&!c.componente);
export function eletrica160_2015(){
  const {add,ch,con,pn,sem,emenda,tronco,bateria,terra,rele,regulador,modulo,bobina,inclinacao,buzina,freioTras,fecha,cons}=abreKit(dados,dados.fios.filter(f=>[[f.de,f.para],[f.para,f.de]].some(([a,b])=>meio(a.split('.')[0])&&DA_PECA.test(b))).map(f=>f.id));
  /* Peças que a moto das Carenagens já tem */
  const moto=abreMoto('carenagens/bros160-2015.js'),pega=(de,id,mat,erro=.3)=>{const p=moto.find(p=>p.id===de);if(!p)throw new Error('sem peça '+de);add(/^f_/.test(id)?id:'c_'+id,mat,leve(p.m,erro),36)};
  const mix2=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
  const nos=N=>{for(const k in N)ch.no(k,N[k])};
  /* ================= Tronco: de trás do farol, pelo lado esquerdo da viga, por dentro do trilho do banco, até a rabeta (p. 22-9, 22-12 e 22-15) ================= */
  nos({F0:[1066,936,-16],F1:[1012,916,-56],F2:[966,811,-47],F3:[900,832,-38],F4:[850,824,-36],F5:[800,798,-36],F6:[750,772,-36],F7:[700,775,-42],F8:[650,776,-52],F9:[594,760,-55],A0:[528,717,-49],A1:[450,713,-50],A2:[350,733,-50],A3:[250,775,-52],A4:[150,804,-54],A5:[80,840,-50],A6:[0,884,-44],T1:[-55,908,-28],T2:[-98,904,-6]});
  /* desce entre a mesa do garfo e o tanque e passa por baixo da beira da frente dele */ch.liga('F0','F1',[[1040,930,-36]]);ch.liga('F1','F2',[[1005,898,-70],[1003,878,-70],[1003,854,-62],[1001,836,-54],[988,816,-48]]);tronco('F2','F3','F4','F5','F6','F7','F8','F9');ch.liga('F9','A0',[[568,742,-50],[548,733,-48]]);tronco('A0','A1','A2');/* passa por cima da lingueta que prende a caixa do filtro no quadro (x 283 a 317, y até 745) */ch.liga('A2','A3',[[328,752,-51],[300,761,-52],[277,768,-52]]);tronco('A3','A4','A5','A6','T1','T2');
  sem('F0','F1',['e_ac','e_lr']);sem('F1','F2',['e_vd_frente','e_vdam']);sem('F2','F3',['e_ptlr_4','e_ptlr_3']);sem('F4','F5',['e_vd_carga','e_am']);sem('F5','F6',['e_vdbr_2','e_amvm']);sem('F6','F7',['e_ptaz_1']);sem('F7','F8',['e_vdbr_1']);
  sem('A0','A1',['e_vd_ecm','e_ptaz_2']);sem('A1','A2',['e_vdvm_1','e_pt','e_vdvm_2']);sem('A6','T1',['e_am_tras','e_vd_tras']);sem('T1','T2',['e_vd_setas']);
  /* ================= Atrás da tampa lateral esquerda (p. 22-15): bateria à esquerda do amortecedor, tudo por fora de z -35, que é o lugar da caixa do filtro de ar ================= */
  const B=bateria([417,610,-77],[70,85,113],1,-1,true);
  add('c_bateria__cinta','borracha',J(caixa([417,612,-113.4],[16,80,1.6],.4)),36);
  /* módulo em cima da frente da bateria, com o conector para a frente */
  {const f=modulo('ecm',[436,665.5,-65],Xc,Yc);con('con_ecm',f([61,0,0]),[-1,0,0],{cima:Yc,passo:3.7,L:24,h:f([84,16,12])});ch.liga('con_ecm.h','A0')}
  const RP=[334,644,-62],rp=rele('rele_partida',RP,Yc,Xc,[40,32,40]);
  add('c_rele_partida__terminais','metal',J([-10,10].map(s=>J(cil(rp([-20,4,s]),rp([-31,4,s]),4,14),torno(rp([-26,4,s]),Yc,[[3,0],[7,0],[7,3],[3,3]],16)))));
  con('con_rele_partida',rp([30,0,0]),[0,-1,0],{cima:Xc,mat:'vermelho',L:20,h:[332,706,-66],c:rp([12,0,0])});tronco('con_rele_partida.h','A2');
  add('c_fusivel_principal','vermelho',J(caixa(rp([8,0,-22]),[17,15,8],1),caixa(rp([8,0,-25]),[19,18,5],.6)),36);
  pn('fusivel_principal.entrada',rp([4,-4,-17]),'con_rele_partida.c');pn('fusivel_principal.saida_painel',rp([12,4,-17]),'con_rele_partida.c');pn('fusivel_principal.saida',rp([12,-4,-17]),'con_rele_partida.c');
  pn('rele_partida.bobina_mais',rp([14,-4,4]),'con_rele_partida.c');pn('rele_partida.bobina_comando',rp([14,4,4]),'con_rele_partida.c');
  /* chapa plástica que segura módulo, fusíveis, tomada e relés, presa nos dois trilhos (forma aproximada, p. 22-15) */
  add('c_ecm__suporte','preto_fosco',J(caixa([489,691,-54],[7,13,44],.8),caixa([385,687,-54],[6,9,44],.8),caixa([376,704,-39],[12,12,13],.6),caixa([326,702,-35.5],[10,8,7],.6)),36);
  /* compartimento da bateria: uma peça de plástico só, que leva a bateria numa prateleira e o módulo, os fusíveis e os relés na parede de trás (forma do manual de 2025, p. 3-11, sem a caixinha do EVAP, que esta moto não tem; medidas tiradas das peças que ela segura) */
  {const l=[[495,707],[490,600],[478,585],[470,580],[438,580],[432,564],[374,564],[352,581],[318,604],[288,625],[268,642],[268,664],[272,683],[282,690],[288,711],[320,712.5],[410,712.5],[440,707]],b=[[352,581],[318,604],[288,625],[268,642],[268,664],[272,683]];
    add('f_compartimento_bateria','preto_fosco',J(placa(l,-31.8,-30.5,{ch:.3}),
      /* aba da borda */...b.slice(1).map((q,i)=>{const a=b[i],c=mix2(a,q),L=Math.hypot(q[0]-a[0],q[1]-a[1]);return caixa([0,0,0],[L+2,2.2,7],.5).move(leva([...c,-34.5],eixos([q[0]-a[0],q[1]-a[1],0],Yc)))}),
      /* prateleira, com a beirada da frente do lado de fora */caixa([424.5,565.3,-76.8],[106,2.4,81.6],.6),caixa([403,565.3,-33.5],[56,2.4,7],.4),caixa([424.5,571,-116.5],[106,14,2.2],.6),caixa([476.8,584,-75],[2,40,84],.6),
      /* nervuras */...[384,418,456].map(x=>caixa([x,562.5,-77],[2,4,78],.4)),caixa([400,634,-32.6],[3,110,2.6],.4),caixa([440,634,-32.6],[3,110,2.6],.4)),36);
    add('f_compartimento_bateria__parafusos','zinco',J(...[[487,640],[276,670],[470,704]].map(([x,y])=>torno([x,y,-31.8],[0,0,-1],[[0,-1],[3,-1],[3,0],[7,0],[7,1.4],[5,1.8],[5,5.4],[0,5.4]],18))),36)}
  add('c_rele_partida__suporte','preto_fosco',caixa([334,650,-37.5],[24,14,10],.8),36);add('c_rele_setas__suporte','preto_fosco',J(caixa([305,676,-34],[34,12,3],.6),caixa([294,676,-37],[12,10,4],.6)),36);
  /* caixa com os dois fusíveis de 10 A, atrás do módulo; a tomada de diagnóstico logo atrás dela */
  add('c_fusivel_secundario__caixa','preto_fosco',J(caixa([366,704,-54],[40,22,18],2),caixa([366,704,-64],[34,18,4],1.2),caixa([341,695,-46],[14,3,14],.6)),36);
  [['fusivel_secundario',375],['fusivel_painel',357]].forEach(([id,x])=>{add('c_'+id,'vermelho',J(caixa([x,704,-67],[8,17,7],.8),caixa([x,704,-71],[7,18,3],.6)),36);pn(id+'.entrada',[x+2,694,-52],'con_fusiveis.c');pn(id+'.saida',[x-2,694,-48],'con_fusiveis.c')});
  con('con_fusiveis',[364,680,-47],[.05,1,-.05],{cima:Xc,filas:[2,2],L:14,h:[354,664,-40],c:[364,690,-49]});ch.liga('con_fusiveis.h','A2',[[353,682,-39],[355,716,-39],[352,730,-48]]);
  add('c_dlc','vermelho',J(caixa([326,706,-48],[20,18,20],2.5),caixa([314,706,-48],[8,14,15],2)),36);con('con_dlc',[342,706,-46],[-1,0,0],{L:8,h:[350,722,-46]});ch.liga('con_dlc.h','A2');
  rele('rele_setas',[294,674,-52],Yc,Xc,[28,22,28]);con('con_rele_setas',[294,650,-52],Yc,{cima:Xc,L:14,h:[294,630,-52]});
  {const R=regulador('regulador_retificador',[232,706,-52],[0,0,-1],Yc);add('c_regulador_retificador__suporte','preto',J(caixa([232,722,-34],[92,62,2.4],.6),...LD.map(s=>cil([232+38*s,706,-34],[232+38*s,706,-49],6,14))),36);con('con_regulador',R([-4,-38,16]),Yc,{cima:Zc,h:[250,642,-53]})}
  ch.no('KR',[270,650,-60]);ch.liga('con_regulador.h','KR',[[256,634,-55],[264,638,-57]]);ch.liga('con_rele_setas.h','KR',[[282,628,-56]]);ch.liga('KR','A3',[[262,684,-62],[274,708,-66],[292,722,-73],[298,738,-75],[296,754,-72],[284,768,-62]]);
  /* cabos grossos: o do motor de partida sobe e segue junto do tronco; o negativo desce na frente da bateria */
  const grosso=(a,b,via)=>{ch.no(a,via[0]).no(b,via[via.length-1]).liga(a,b,via.slice(1,-1))},bm=B(1),bn=B(-1);
  grosso('G1','G2',[soma(bm,[-8,-1,-1]),[356,644,-98],[349,616,-76],[340,596,-70],rp([-42,4,10])]);pn('bateria.mais',bm,'G1');pn('rele_partida.bateria',rp([-31,4,10]),'G2');
  grosso('G3','G4',[rp([-42,4,-10]),[326,592,-58],[312,602,-72],[308,650,-76],[306,700,-75],[311,734,-76],[322,752,-66],[350,752,-51],[400,732,-52],[480,724,-54],[520,723,-58],[545,733,-59],[566,749,-60],[590,768,-61],[606,763,-64],[619,743,-69],[624,722,-76],[624,690,-86],[620,620,-78],[626,580,-56],[642,545,-24]]);pn('rele_partida.motor',rp([-31,4,-10]),'G3');pn('motor_partida.mais',[663.5,523,-10],'G4');add('c_motor_partida__terminal','metal',J(torno([669,508,-10],uni([-.35,1,0]),[[7,0],[7,5],[3,5],[3,16],[0,16]],18)));
  grosso('G5','G6',[soma(bn,[8,-1,-1]),[476,652,-110],[482,606,-104],[488,562,-84],[530,546,-36],[600,556,-14],[650,552,20],[686,540,44]]);pn('bateria.menos',bn,'G5');
  {const f=terra('terra_motor',[700,500,52],Zc,Yc,1,[.5],placa([[688,488],[712,488],[712,512],[688,512]],46,51,{ch:2}));pn('terra_motor.cabo',f(0),'G6',[f(0,10)])}
  /* ================= Debaixo do tanque (p. 22-9, 22-10 e 22-24) ================= */
  {const f=bobina([866,752,-46],[-1,0,0],Zc);add('c_bobina__suporte','preto',J(caixa([872,772,-30],[36,16,18],1.5),caixa([872,808,-22],[22,80,3],.6),parafuso([872,840,-23],[0,0,-1],5,5)),36);
    ch.no('BO',[914,790,-56]);ch.liga('BO','F3',[[916,824,-50]]);pn('bobina.mais',f([-30,0,8]),'BO',[f([-42,4,8])]);pn('bobina.comando',f([-30,0,-8]),'BO',[f([-42,4,-8])]);
    ch.no('V0',f([64,0,0]));ch.no('V1',[738,692,66]);ch.liga('V0','V1',[[778,740,-4],[752,724,38]]);pn('bobina.alta',f([44,0,0]),'V0');pn('vela.terminal',[754,642,68],'V1',[[742,666,68]])}
  inclinacao([884,798,36],Zc,Yc);add('c_sensor_inclinacao__suporte','zinco',caixa([884,806,24],[62,40,3],.6),36);con('con_inclinacao',[884,834,36],[0,-1,0],{cima:Zc,L:18,h:[880,858,38]});ch.liga('con_inclinacao.h','F4',[[862,854,50],[844,800,40],[842,790,10],[842,800,-22]]);
  {const f=terra('terra_chassi',[846,864,-26],[0,0,-1],Yc,5,[-.9,-.45,0,.45,.9].map(a=>a+Math.PI),placa([[832,850],[860,850],[860,878],[832,878]],-25,-10,{ch:2}));ch.no('TC',[838,834,-50]);tronco('TC','F4');tronco('TC','F5');[0,1,2,3,4].forEach(i=>pn('terra_chassi.t'+(i+1),f(i),'TC',[f(i,8)]))}
  /* buzina logo atrás do tubo da frente, à esquerda dele, virada para a frente e no mesmo caimento do tubo (p. 22-12); aparece no vão entre o tubo e a aba (foto de 2015, medida com a posição da câmera, erro de uns 15 mm) */
  {const f=buzina([908,695,-62],uni([.875,-.26,-.41]),.85,'preto');add('c_buzina__suporte','preto',tubo([f([-19,0,0]),[897,701,-34],[912,702,-22],[934,702,-14]],4,{lados:8}),36);ch.no('BZ',[902,778,-50]);tronco('BZ','F3');pn('buzina.mais',f([-14,31,9]),'BZ',[f([-18,42,6])]);pn('buzina.menos',f([-14,31,-9]),'BZ',[f([-18,42,-4])])}
  con('con_o2',[858,790,-55],Xc,{cima:Yc,L:20,h:[828,792,-52],c:[882,787,-57]});ch.liga('con_o2.h','F5');ch.no('O2',[892,606,-44]);ch.liga('con_o2.c','O2',[[880,770,-61],[872,744,-70],[866,704,-84],[863,676,-86],[878,652,-82],[893,632,-72],[899,612,-54]]);[['terra',0,-3],['sinal',0,3],['aquecedor_a',-4,0],['aquecedor_b',4,0]].forEach(([n,x,z])=>pn('sensor_oxigenio.'+n,[866+x,594,-37+z],'O2',[[889+x*.5,601,-42+z]]));
  /* bomba e nível dentro do tanque, em cima do prato (p. 22-17, 22-28 e 22-29; medidas estimadas pela foto). A tomada de 5 vias faz parte do prato */
  {const f=leva([636,807,0],eixos([.987,.16,0],[-.16,.987,0])),q=g=>g.move(f);
    add('c_bomba_combustivel','leitoso',q(J(torno([0,0,0],Yc,[[0,1],[47,1],[47,4.5],[31,4.5],[31,12],[27,14],[27,54],[24,58],[0,58]],40),...Array.from({length:7},(_,i)=>{const w=-.9+i*.3;return caixa([28*Math.cos(w),28,28*Math.sin(w)],[4,34,3],.6)}),caixa([-4,66,0],[26,20,20],3),caixa([-8,36,-27],[18,44,8],2))),36);
    add('c_bomba_combustivel__anel','borracha',q(torno([0,0,0],Yc,[[48,1],[48,5],[53,5],[53,1],[48,1]],40)),36);
    add('c_sensor_nivel','preto_fosco',q(J(caixa([10,66,4],[8,16,17],1.5),cil([44,38,24],[44,38,46],8,18))),36);
    add('c_sensor_nivel__haste','zinco',q(tubo([[14,66,9],[17,66,15],[32,51,24],[44,38,26]],1.1,{lados:6})),36);
    nos({BB:[654.5,797,24]});con('con_bomba',[655,785,24],[-.16,.987,0],{cima:Zc,L:18,filas:[3,2],h:[656,764,32],c:[654,795,24]});ch.liga('con_bomba.c','BB');
    [['bomba_combustivel.mais',3,22],['bomba_combustivel.comando',3,26],['sensor_nivel.terra',-3,22],['sensor_nivel.sinal',-3,26]].forEach(([n,x,z])=>pn(n,[653+x,803,z],'BB'))}
  /* ---------- Capa de borracha entre o tubo do quadro e a bateria: rotação, alternador, freio de trás e ponto morto ---------- */
  ch.no('CB',[505,676,-53]);tronco('CB','A0');
  {const p=[['con_alternador',506,-56],['con_ckp',492,-62],['con_neutro',482,-54],['con_freio_tras',494,-42]];for(const [k,x,z] of p)con(k,[x,618,z],[-.05,-1,0],{cima:Zc,L:20,...(k==='con_neutro'?{forma:0}:{}),h:[x+2,648,z],c:[x-2,588,z]});for(const [k] of p)tronco(k+'.h','CB')}
  add('f_capa_conectores','borracha',tubo([[496,648,-53],[494,618,-53],[492,588,-53]],27,{lados:18,aberto:true}),36);
  /* p. 22-13: um cabo só cruza por trás do motor de partida e entra por cima e por trás da tampa esquerda; nada passa na face dela */
  nos({MO:[540,566,-52],MP:[618,552,-50],AL:[664,520,-62]});ch.liga('con_alternador.c','MO',[[512,572,-56]]);ch.liga('con_ckp.c','MO',[[504,566,-60]]);tronco('MO','MP');ch.liga('MP','AL',[[642,535,-54]]);
  {const v=(a,b)=>[[677,513-b,-68+a],[685,503-b,-72+a],[692,489-b,-73+a],[701,466-b,-74+a]];pn('alternador.carga',[707,446,-86],'AL',v(0,0).reverse());pn('alternador.terra',[704,443,-84],'AL',v(2.6,1).reverse());pn('sensor_ckp.sinal_a',[717,466,-90],'AL',v(0,-2.6).slice(0,3).concat([[706,466,-76]]).reverse());pn('sensor_ckp.sinal_b',[717,463,-88],'AL',v(2.6,-1.6).slice(0,3).concat([[706,463,-74]]).reverse())}
  /* o do ponto morto desce sozinho, rente à beira da tampa do pinhão */ch.no('NE',[659,384,-78]);ch.liga('con_neutro.c','MO',[[502,562,-58]]);ch.liga('MP','NE',[[628,532,-60],[638,506,-74],[646,490,-78],[654,474,-79],[658,455,-80],[661,435,-82],[664,418,-83],[662,400,-82]]);pn('interruptor_neutro.sinal',[656,354,-62],'NE',[[657,366,-70]]);
  con('con_eot',[678,590,-68],[1,0,.1],{cima:Yc,L:20,h:[654,592,-84]});ch.liga('con_eot.h','F8',[[630,612,-86],[622,660,-84],[632,704,-82],[635,726,-74],[640,745,-69],[645,760,-63]]);
  con('con_vs',[592,497,38],[0,-1,0],{cima:Xc,L:18,h:[600,530,24]});ch.liga('con_vs.h','F8',[[614,560,-12],[616,590,-60],[616,650,-82],[632,704,-82],[635,726,-74],[640,745,-69],[645,760,-63]]);
  /* ---------- Corpo do acelerador: unidade de sensores na esquerda, válvula da marcha lenta na direita ---------- */
  for(const k of ['tb_corpo','tb_borboleta','tb_borboleta1','tb_borboleta2','tb_suporte_cabo','tb_conexao'])pega('r_motor_'+k,'f_'+k,'fundido');
  pega('r_motor_tb_sensores','unidade_sensores','preto_fosco');pega('r_motor_tb_iat','unidade_sensores__iat','preto');pega('r_motor_tb_iacv','iacv','preto_fosco');pega('r_motor_tb_iacv_placa1','iacv__placa','preto_fosco');pega('r_motor_bi_corpo1','injetor','preto_fosco');
  con('con_sensores',[646,582,-62],Zc,{cima:Yc,L:20,h:[634,590,-88]});ch.liga('con_sensores.h','F8',[[624,612,-88],[620,662,-85],[632,704,-82],[635,726,-74],[640,745,-69],[645,760,-63]]);
  ch.no('CR',[606,698,14]);ch.liga('CR','A0',[[572,694,2],[544,698,-14],[532,716,-34]]);/* sai para a direita do tubo do quadro, passa por cima dele, atrás do prato, e entra no tronco */ch.liga('con_bomba.h','F8',[[652,761,38],[638,765,38],[621,774,26],[616,776,0],[618,776,-28],[630,776,-46]]);
  con('con_injetor',[668,664,0],[.2,-1,0],{cima:Zc,L:18,h:[656,692,6]});tronco('con_injetor.h','CR');
  con('con_iacv',[655,688,32],[.05,-1,0],{cima:Zc,L:16,h:[648,708,30]});tronco('con_iacv.h','CR');
  /* freio de trás: o fio passa por baixo da curva do escapamento até o lado direito (p. 22-12 e 22-16) */
  ch.no('FT',[562,488,112]);ch.liga('con_freio_tras.c','FT',[[504,556,-24],[508,516,8],[518,482,34],[538,474,72]]);freioTras([556,476,116],[551,378,112]);pn('interruptor_freio_tras.entrada',[554.6,476,116],'FT');pn('interruptor_freio_tras.saida',[557.6,476,116],'FT');
  /* ================= Atrás do farol (p. 22-8): chave e farol no meio; o resto dentro da capa de borracha, na esquerda ================= */
  con('con_ignicao',[1078,988,24],Yc,{cima:Xc,h:[1078,962,20],c:[1070,1014,22]});ch.liga('con_ignicao.h','F0',[[1074,946,6]]);
  con('con_farol',[1098,950,14],Xc,{cima:Yc,filas:[3],L:18,h:[1078,944,8],c:[1118,952,10]});tronco('con_farol.h','F0');
  nos({S1:[1072,976,-14],S2:[1078,1010,-34]});tronco('F0','S1','S2');
  {const p=[['con_guidao_esq',1094,-62,1],['con_guidao_dir',1076,-58,1],['con_seta_diant_dir',1061,-48,0],['con_seta_diant_esq',1061,-64,0],['con_buzina_punho',1076,-77,0]];
    for(const [k,x,z,g] of p){con(k,[x,966,z],[0,-1,0],{cima:Xc,...(g?{}:{forma:0,L:16}),h:[x-1,996,z+3],c:[x-3,930,z]});tronco(k+'.h','S2')}}
  add('f_capa_guidao','borracha',tubo([[1080,998,-60],[1080,966,-61],[1080,936,-62]],32,{lados:20,aberto:true}),36);
  nos({P0:[1062,916,-50],P1:[1062,912,48]});tronco('P0','P1');for(const k of ['con_guidao_dir','con_seta_diant_dir'])tronco(k+'.c','P0');
  /* painel digital, com o conector de 16 vias nas costas, no lado direito */
  pega('r_painel','painel','preto_fosco');pega('r_visor_painel','painel__visor','visor');pega('r_painel_botoes','painel__botoes','borracha');
  {const f=leva([1065,1066,0],eixos(uni([-.622,.783,0]),[.783,.622,0]));con('con_painel',f([-46,0,34]),[-.622,.783,0],{cima:[.783,.622,0],filas:[8,8],passo:3.6,L:22,mat:'cinza',h:f([-74,-6,28])});ch.liga('con_painel.h','S1',[[1082,1022,8]])}
  /* chave, 24 mm à direita do meio, no recorte de baixo do painel */
  {const d=uni([.4,-.92,0]),f=leva([1003.3,1042.4,24],eixos(d,Zc));add('c_interruptor_ignicao','preto_fosco',torno(f([0,0,0]),d,[[0,0],[13.8,0],[13.8,24],[11.2,26],[11.2,38],[0,38]],28),36);pega('r_chave_corpo','interruptor_ignicao__capa','preto_fosco');pega('r_chave_miolo','interruptor_ignicao__miolo','zinco');pega('r_chave','interruptor_ignicao__chave','zinco');
    ch.no('CH',[1050,998,26]);ch.liga('CH','con_ignicao.c');[['bat1',4,4],['vo1',4,-4],['bat2',-4,4],['vo2',-4,-4]].forEach(([n,u,s])=>pn('interruptor_ignicao.'+n,f([26+u,14,s]),'CH',[f([26+u,22,s+2])]))}
  /* sobe de cada lado e vai por baixo do guidão até os punhos */
  for(const s of LD){const l=s>0?'D':'E',z=p=>[p[0],p[1],p[2]*s];nos({['H1'+l]:z([1064,976,102]),['H2'+l]:z([1040,1010,126]),['H3'+l]:z([885,1094,186]),['H4'+l]:z([846,1086,226])});
    ch.liga('H2'+l,'H3'+l,[[1006,1028,136],[976,1048,140],[946,1064,146],[920,1077,156],[902,1086,168]].map(z));tronco('H1'+l,'H2'+l);tronco('H3'+l,'H4'+l)}
  ch.liga('P1','H1D',[[1064,934,84]]);for(const k of ['con_guidao_esq','con_buzina_punho'])ch.liga(k+'.c','H1E',[[1070,924,-90]]);
  /* punhos */
  pega('r_interruptor_d','interruptor_partida__corpo','preto_fosco');pega('r_interruptor_botao1_d','interruptor_partida','ambar');pega('r_interruptor_botao0_d','interruptor_motor','vermelho');
  pega('r_interruptor_e','interruptor_setas__corpo','preto_fosco');pega('r_interruptor_botao0_e','comutador_farol','prata');pega('r_interruptor_botao1_e','interruptor_setas','prata');pega('r_interruptor_botao2_e','interruptor_buzina','ambar');
  const punho=(id,p,l,via)=>pn(id,p,'H4'+l,[via]);
  punho('interruptor_partida.st',[836,1094,250],'D',[840,1080,240]);punho('interruptor_partida.ig',[842,1094,250],'D',[846,1080,240]);punho('interruptor_motor.batt1',[850,1094,250],'D',[852,1080,240]);punho('interruptor_motor.ig',[856,1094,250],'D',[857,1080,240]);
  emenda('H4D',[['e_ptaz_p',[848,1077,234]]]);
  [['comutador_farol.lo',830],['comutador_farol.hi',835],['comutador_farol.hl',840],['interruptor_setas.l',845],['interruptor_setas.w',850],['interruptor_setas.r',855],['interruptor_buzina.ho',860],['interruptor_buzina.bat',865]].forEach(([id,x],i)=>punho(id,[853+(x-847.5)*.75,1094,-250+(i%2)*5],'E',[x*.5+850*.5,1080,-240]));
  add('c_interruptor_embreagem','preto_fosco',J(caixa([892,1098,-206],[26,10,14],1.6),cil([905,1098,-206],[911,1098,-207],2.4,8)),36);pn('interruptor_embreagem.terra',[878,1097,-203],'H3E',[[872,1092,-198]]);pn('interruptor_embreagem.sinal',[878,1097,-209],'H3E',[[872,1090,-202]]);
  add('c_interruptor_freio_diant','preto_fosco',J(caixa([892,1096,206],[26,10,14],1.6),cil([905,1096,206],[911,1096,207],2.4,8)),36);pn('interruptor_freio_diant.entrada',[878,1095,203],'H3D',[[872,1090,198]]);pn('interruptor_freio_diant.saida',[878,1095,209],'H3D',[[872,1088,202]]);
  /* farol de lâmpada e setas da frente */
  pega('farol_lente','farol__lente','vidro',.15);pega('farol_refletor','farol__refletor','cromado',.15);pega('farol_lampada','farol__lampada','vidro');add('c_farol','preto_fosco',torno([1132,955,0],Xc,[[0,0],[13,0],[13,8],[20,10],[20,22],[9,24],[9,32],[0,32]],26),36);
  ch.no('FA',[1123,953,3]);tronco('con_farol.c','FA');[['alto',5,5],['baixo',5,-5],['terra',-5,0]].forEach(([n,y,z])=>pn('farol.'+n,[1131,955+y,z],'FA'));
  for(const s of LD){const l=s>0?'dir':'esq',a=s>0?'f_d':'f_e',b=s>0?'t1':'t-1';
    for(const [q,m] of [[a,'diant'],[b,'tras']]){pega(`r_pisca_lente_${q}`,`seta_${m}_${l}`,'vidro');pega(`r_pisca_fundo_${q}`,`seta_${m}_${l}__refletor`,'cromado');pega(`r_pisca_haste_${q}`,`seta_${m}_${l}__haste`,'preto_fosco');pega(`r_pisca_lampada_${q}`,`seta_${m}_${l}__lampada`,'ambar')}
    ch.no('SD'+l,[1037,1061,114*s]);if(s>0)ch.liga('P1','SD'+l,[[1066,944,60],[1062,990,82],[1046,1036,98]]);else ch.liga('con_seta_diant_esq.c','SD'+l,[[1064,934,-84],[1066,968,-97],[1056,1010,-101],[1042,1044,-104]]);
    for(const [n,v] of [['mais',2.4],['terra',-2.4]])pn(`seta_diant_${l}.${n}`,[1046,1061+v,212*s],'SD'+l,[[1044,1061+v,190*s],[1041,1061+v,150*s]])}
  /* ================= Debaixo do assento, atrás, e rabeta (p. 22-22) ================= */
  add('c_diodo','preto_fosco',J(caixa([-44,922,14],[18,12,14],1.5)),36);con('con_diodo',[-26,922,14],[-1,0,0],{cima:Yc,L:14,h:[-4,906,2]});ch.liga('con_diodo.h','A6',[[14,890,-18]]);[['entrada',1],['saida',2]].forEach(([n,i])=>pn('diodo.'+n,cons.con_diodo.ponto(i),'con_diodo.h',[cons.con_diodo.pino_(i,-8)]));
  con('con_lanterna',[-130,886,-12],[-1,0,0],{cima:Yc,L:20,h:[-108,890,-12],c:[-156,884,-8]});tronco('con_lanterna.h','T2');con('con_setas_tras',[-128,900,18],[-1,0,.1],{cima:Yc,forma:0,L:16,h:[-106,902,10],c:[-150,902,22]});tronco('con_setas_tras.h','T2');con('con_placa',[-128,862,-22],[-1,-.1,0],{cima:Yc,L:18,h:[-106,870,-20],c:[-152,854,-20]});tronco('con_placa.h','T2');
  pega('lanterna_lente','lanterna','lente');pega('lanterna_fundo','lanterna__fundo','preto_fosco',.4);add('c_lanterna__soquete','preto_fosco',torno([-182,880,0],[-1,0,0],[[0,0],[9,0],[11,6],[11,30],[0,30]],20),36);add('c_lanterna__lampada','vidro',torno([-212,880,0],[-1,0,0],[[6,0],[9,6],[9,16],[5,23],[0,25]],18),40);ch.no('LA',[-170,882,-4]);tronco('con_lanterna.c','LA');[['lanterna',5],['terra',0],['freio',-5]].forEach(([n,z])=>pn('lanterna.'+n,[-181,880,z],'LA'));
  pega('luz_placa','luz_placa','vidro');add('c_luz_placa__corpo','preto_fosco',caixa([-286,783,0],[24,9,44],2),36);/* o fio passa pela chapa do para-lama e corre por baixo dela, escondido, até a caixa da luz */ch.no('PL',[-262,796,-2]);ch.liga('con_placa.c','PL',[[-164,838,-14],[-178,814,-6],[-200,801,-3],[-230,798,-2]]);pn('luz_placa.mais',[-280,788,2],'PL',[[-272,792,2]]);pn('luz_placa.terra',[-280,788,-2],'PL',[[-272,792,-2]]);
  for(const s of LD){const l=s>0?'dir':'esq';ch.no('ST'+l,[-158,906,66*s]);ch.liga('con_setas_tras.c','ST'+l,s>0?[]:[[-158,902,10]]);for(const [n,v] of [['mais',2.4],['terra',-2.4]])pn(`seta_tras_${l}.${n}`,[-164,905+v,166*s],'ST'+l,[[-163,905+v,135*s],[-159,905+v,100*s]])}
  /* ================= Peças que já existem no modelo do motor ================= */
  const mot=motor({estator:['c_alternador','cobre'],sensor_pulso:['c_sensor_ckp','preto'],motor_partida:['c_motor_partida','fundido'],vela:['c_vela','leitoso'],cachimbo:['c_vela__cachimbo','borracha'],sensor_oxigenio:['c_sensor_oxigenio','aco'],sensor_temperatura:['c_sensor_eot','aco'],interruptor_marcha:['c_interruptor_neutro','preto'],sensor_velocidade:['c_sensor_vs','preto']});
  /* o estator do 3D traz os fios colados, saindo por outro lugar: fica só o que está em volta do virabrequim */
  for(const p of mot)if(p.id==='c_alternador'){const longe=i=>Math.hypot(p.pos[3*i]-735,p.pos[3*i+1]-408)>49||p.pos[3*i+2]<-106,ix=[];for(let i=0;i<p.idx.length;i+=3)if(![0,1,2].some(k=>longe(p.idx[i+k])))ix.push(p.idx[i],p.idx[i+1],p.idx[i+2]);p.idx=ix}
  const gr=new Set(dados.fios.filter(f=>f.grosso).map(f=>f.id));
  return fecha(mot,f=>f.id==='f_cabo_vela'?3.5:gr.has(f.id)?3.1:1.1,2.2);
}
