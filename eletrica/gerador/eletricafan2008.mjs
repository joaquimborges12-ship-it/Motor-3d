// Parte elétrica da CG 125 Fan 2008: componentes (c_), conectores (x_) e o caminho de cada fio (fios.json).
// Lugares: figuras do suplemento da Honda KGAZ-002, p. 25-11 a 25-16, e do KGAZ-001, p. 24-14. Medidas a olho por essas figuras. Quem liga em quem vem do dados.json do eletricista.
import {readFileSync} from 'fs';
import {tubo,cil,torno,placa,caixa,soma,uni,parafuso,Malha} from '../../carenagens/gerador/geo.mjs';
import {J,LD} from './comum.mjs';
import {ARQ,motor} from './fundofan2008.mjs';
import {abreMoto,leve} from './pronta.mjs';
import {abreKit,eixos,leva,Yc,Zc} from './kit.mjs';
const dados=JSON.parse(readFileSync(new URL('../fan2008/dados.json',import.meta.url),'utf8')),Xc=[1,0,0],Yb=[0,-1,0];
/* Peças soltas de uma malha, de cima para baixo */
const soltas=m=>{const pai=m.v.map((_,i)=>i),r=i=>{while(pai[i]!==i)i=pai[i]=pai[pai[i]];return i};for(const [a,b,c] of m.t){pai[r(a)]=r(b);pai[r(b)]=r(c)}const g=new Map();for(const t of m.t){const k=r(t[0]);if(!g.has(k))g.set(k,{o:new Malha(),mp:new Map()});const {o,mp}=g.get(k);o.t.push(t.map(i=>{if(!mp.has(i))mp.set(i,o.ponto(m.v[i]));return mp.get(i)}))}
  const alto=o=>o.v.reduce((s,p)=>s+p[1],0)/o.v.length;return [...g.values()].map(x=>x.o).sort((a,b)=>alto(b)-alto(a))};
export function eletricafan2008(){
  const {add,ch,con,pn,sem,emenda,tronco,fusivel,bateria,rele,regulador,bobina,buzina,freioTras,fecha}=abreKit(dados,['f_pulso_a','f_luzes_punho_b','f_luzes_painel_b','f_luzes_lanterna_b','f_freio_tras_a']);
  const moto=abreMoto(ARQ),acha=de=>{const p=moto.find(p=>p.id===de);if(!p)throw new Error('sem peça '+de);return p.m},pega=(de,id,mat,erro=.3,a=36)=>add('c_'+id,mat,leve(acha(de),erro),a);
  const nos=N=>{for(const k in N)ch.no(k,N[k])};
  /* ================= Tronco: da carcaça do farol, pelo lado esquerdo do quadro, até a rabeta ================= */
  nos({F0:[1086,826,-4],F1:[1040,796,-50],F2:[985,738,-56],F3:[935,690,-54],F4:[880,668,-53],F5:[818,671,-54],F6:[700,680,-34],F7:[620,674,-40],F8:[560,668,-48],F9:[488,668,-70],A1:[440,650,-86],A2:[370,645,-88],A3:[300,640,-74],A4:[250,636,-66],A5:[180,664,-70],A6:[60,694,-70],A7:[-40,722,-65],T1:[-120,764,-56],T2:[-160,786,-24]});
  tronco('F0','F1','F2','F3','F4','F5','F6','F7','F8','F9','A1','A2','A3','A4','A5','A6','A7','T1','T2');
  sem('F1','F2',['e_lr_2','e_ac_2','e_vd_10','e_az']);sem('F2','F3',['e_vd_1','e_ac_1','e_lr_1']);sem('F3','F4',['e_vd_2','e_am_1']);sem('F4','F5',['e_pt_4']);
  sem('F6','F7',['e_vmpt','e_vdam']);sem('F7','F8',['e_vd_3','e_pt_2']);sem('F8','F9',['e_vd_4','e_pt_1']);sem('F9','A1',['e_vd_6','e_pt_3']);sem('A1','A2',['e_vd_5','e_am_2']);sem('A2','A3',['e_vm','e_vd_7']);sem('A5','A6',['e_vd_8']);sem('A7','T1',['e_vd_9','e_vd_11']);
  /* ================= Atrás da tampa lateral esquerda ================= */
  /* bateria deitada: os polos ficam na face de fora, o negativo na frente e o positivo atrás */
  const O=[378,600,-31],B=bateria([0,0,0],[70,85,113],-1,-1,q=>[O[0]+q[2],O[1]-q[0],O[2]-q[1]]),bm=B(1),bn=B(-1);
  ch.no('BN',[430,640,-90]);tronco('BN','A1');pn('bateria.menos',bn,'BN');
  {const g=fusivel('fusivel_principal',[302,612,-60],'fusivel2',Yb,Xc);ch.no('FM',[304,638,-72]);tronco('FM','A3');ch.no('BM',[322,634,-92]);tronco('BM','FM');pn('bateria.mais',bm,'BM');pn('fusivel_principal.entrada',g(1),'FM');pn('fusivel_principal.saida',g(-1),'FM')}
  /* conectores que ficam no protetor de borracha, na frente da bateria */
  ch.no('CB',[468,628,-90]);tronco('CB','F9');
  con('con_freio_tras',[455,582,-101],Yb,{cima:Zc,mat:'leitoso',L:20,h:[458,608,-96],c:[455,556,-98]});con('con_motor',[473,582,-101],Yb,{cima:Zc,mat:'leitoso',L:20,h:[472,608,-96],c:[474,554,-101]});con('con_pulso',[488,582,-100],Yb,{cima:Zc,L:20,h:[484,608,-95],c:[487,554,-101]});
  for(const k of ['con_freio_tras','con_motor','con_pulso'])tronco(k+'.h','CB');
  {const g=fusivel('fusivel_secundario',[436,578,-98],'ambar',Yb,Xc);ch.no('FS',[440,608,-94]);tronco('FS','CB');pn('fusivel_secundario.entrada',g(1),'FS');pn('fusivel_secundario.saida',g(-1),'FS')}
  rele('rele_setas',[410,560,-100],Yb,Xc,[28,30,22]);con('con_rele_setas',[410,586,-100],Yb,{cima:Xc,L:16,h:[416,606,-98]});tronco('con_rele_setas.h','FS');
  /* ================= Debaixo do tanque ================= */
  /* módulo em pé em cima do quadro, com o conector para baixo */
  add('c_icm','preto_fosco',J(caixa([520,760,0],[50,34,26],2.5),caixa([520,778,0],[42,4,20],1.2),caixa([520,740,0],[30,8,20],1.5)),36);
  con('con_icm',[520,729,0],Yc,{cima:Xc,L:18,h:[518,714,-18]});ch.liga('con_icm.h','F8',[[520,700,-34],[530,680,-46]]);
  {const f=bobina([512,626,-88],Xc,Yc);add('c_bobina__suporte','preto',J(caixa([512,626,-64],[40,26,6],1.5)),36);
    con('con_bobina',[588,648,-62],[-1,-.1,-.1],{cima:Yc,L:22,h:[612,654,-48],c:[570,646,-68]});ch.liga('con_bobina.h','F7',[[626,660,-44]]);pn('bobina.comando',f([-30,0,8]),'con_bobina.c',[f([-38,8,6]),f([-24,20,4]),f([20,20,4])]);
    ch.no('BT',[474,644,-86]);tronco('BT','F9');pn('bobina.terra',f([-30,0,-8]),'BT',[f([-39,2,-7])]);
    ch.no('V0',f([66,2,2]));ch.no('V1',[678,606,71]);ch.liga('V0','V1',[[598,652,-76],[612,694,-52],[617,738,-34],[622,758,-12],[628,758,12],[634,738,34],[648,692,54],[660,652,63]]);pn('bobina.alta',f([44,0,0]),'V0');pn('vela.terminal',[723,560,62],'V1',[[700,585,72]])}
  /* terra do chassi: um olhal pequeno no parafuso da ponta do suporte da bobina */
  {const q=[546,606,-68],Zb=[0,0,-1];add('c_terra_chassi','preto',J(placa([[536,597],[555,597],[555,634],[536,634]],-67,-63,{ch:.6})),36);add('c_terra_chassi__parafuso','zinco',parafuso([546,606,-69.4],Zb,4,4));
    add('c_terra_chassi__terminais','metal',J(torno(q,Zb,[[3,0],[6,0],[6,1.3],[3,1.3],[3,0]],20),cil([541,605,-68.8],[532,603.5,-69.5],1.8,8)),36);pn('terra_chassi.t1',[533,603.7,-69.5],'CB',[[526,602,-72],[490,600,-84],[467,612,-91]])}
  /* ================= Motor e freio de trás ================= */
  /* p. 25-15: os fios do alternador e do gerador de pulsos saem atrás da tampa do alternador, passam por baixo da tampa do pinhão
     e sobem até o protetor de borracha; o do ponto morto sobe reto na junta das duas tampas e segue junto com eles */
  ch.no('AL',[596,392,-74]);ch.no('AS',[511,478,-86]);ch.liga('AS','AL',[[540,444,-76],[556,422,-74],[582,409,-74]]);
  ch.liga('con_motor.c','AS',[[482,530,-103],[492,504,-98]]);ch.liga('con_pulso.c','AS',[[494,530,-103],[498,504,-98]]);
  pn('alternador.carga',[600,369,-79],'AL');pn('alternador.luzes',[602,370,-83],'AL');pn('alternador.terra',[599,366,-83],'AL');
  pn('sensor_pulso.sinal',[682,417,-100],'AL',[[660,419,-100],[636,407,-100],[618,388,-94],[604,378,-80]]);
  ch.no('NE',[594,352,-74]);ch.liga('AL','NE');pn('interruptor_neutro.sinal',[593,314,-61],'NE',[[594,324,-70]]);
  ch.no('FT',[510,462,106]);ch.liga('con_freio_tras.c','FT',[[470,538,-98],[516,524,-96],[530,512,-52],[530,508,0],[518,504,60],[514,488,92]]);freioTras([506,448,108],[530,268,108]);pn('interruptor_freio_tras.entrada',[504.6,448,108],'FT');pn('interruptor_freio_tras.saida',[507.6,448,108],'FT');
  /* ================= Rabeta ================= */
  {const R=regulador('regulador_retificador',[-20,792,-72],[0,.1,-1],Yc);add('c_regulador_retificador__suporte','preto',J(caixa([-20,796,-56],[20,30,8],1.5)),36);con('con_regulador',R([-4,-44,0]),Yc,{cima:Zc,L:20,h:R([-4,-68,0])});ch.liga('con_regulador.h','A7',[]);}
  con('con_lanterna',[-196,800,-14],[-1,.1,0],{cima:Yc,mat:'leitoso',L:20,h:[-174,796,-18],c:[-222,804,-8]});con('con_setas_tras',[-192,786,16],[-1,0,0],{cima:Yc,forma:0,L:16,h:[-172,786,6],c:[-212,784,18]});tronco('con_lanterna.h','T2');tronco('con_setas_tras.h','T2');
  pega('r_lanterna','lanterna','lente');pega('r_lanterna_refletor','lanterna__fundo','preto_fosco');pega('r_lanterna_lampada','lanterna__lampada','vidro');ch.no('LA',[-240,808,-2]);tronco('con_lanterna.c','LA');[['lanterna',5],['terra',0],['freio',-5]].forEach(([n,z])=>pn('lanterna.'+n,[-262,810,z],'LA'));
  for(const s of LD){const l=s>0?'dir':'esq';ch.no('ST'+l,[-214,740,64*s]);ch.liga('con_setas_tras.c','ST'+l,[[-220,772,s>0?46:-30]]);for(const [n,v] of [['mais',2.4],['terra',-2.4]])pn(`seta_tras_${l}.${n}`,[-210,703+v,118*s],'ST'+l,[[-208,706+v,78*s]])}
  /* ================= Dentro da carcaça do farol ================= */
  nos({S1:[1092,850,34],S2:[1100,900,38],EX:[1058,892,-26]});ch.liga('F0','S1',[[1090,832,22]]);tronco('S1','S2');
  con('con_guidao_esq',[1112,927,4],[0,0,-1],{cima:Yc,passo:3.8,L:20,h:[1108,926,26],c:[1106,922,-20]});con('con_painel',[1106,909,4],[0,0,-1],{cima:Yc,passo:3.8,mat:'leitoso',L:20,h:[1104,908,26],c:[1096,908,-20]});con('con_ignicao',[1098,894,4],[0,0,-1],{cima:Yc,passo:3.8,mat:'leitoso',L:20,h:[1096,892,24],c:[1086,896,-20]});
  tronco('con_guidao_esq.h','S2');tronco('con_painel.h','S2');tronco('con_ignicao.h','S1');for(const k of ['con_guidao_esq','con_painel','con_ignicao'])tronco(k+'.c','EX');
  con('con_setas_diant',[1094,850,-30],[0,0,-1],{cima:Yc,forma:0,L:16,h:[1092,844,-12],c:[1090,852,-46]});tronco('con_setas_diant.h','F0');
  con('con_freio_diant',[1078,852,54],[-.6,.3,.7],{cima:Yc,forma:0,L:16,h:[1090,846,40],c:[1068,858,66]});tronco('con_freio_diant.h','S1');
  con('con_farol',[1100,873,0],Xc,{cima:Yc,passo:3.8,L:18,h:[1082,862,4],c:[1112,873,0]});ch.liga('con_farol.h','F0',[[1080,842,0]]);[['alto',3,4],['baixo',3,-4],['terra',-4,0]].forEach(([n,y,z])=>pn('farol.'+n,[1113,873+y,z],'con_farol.c'));
  pega('r_farol_refletor','farol','cromado',.6);pega('r_farol_lampada','farol__lampada','vidro');pega('r_farol_lente','farol__lente','vidro',.4);
  /* buzina logo abaixo do farol */
  {const f=buzina([1144,742,0],Xc);add('c_buzina__suporte','preto',J(caixa([1118,742,0],[18,16,4],1),caixa([1110,728,0],[4,30,24],1)),36);con('con_buzina',[1112,790,20],[.3,-1,-.2],{cima:Zc,L:16,h:[1100,808,18],c:[1120,775,16]});ch.liga('con_buzina.h','F0',[[1090,816,10]]);pn('buzina.mais',f([-14,31,9]),'con_buzina.c',[f([-17,37,8])]);
    ch.no('BZ',[1116,784,-14]);ch.liga('BZ','F0',[[1098,808,-12]]);pn('buzina.terra',f([-14,31,-9]),'BZ',[f([-17,37,-9])])}
  /* ================= Guidão ================= */
  nos({H1:[1036,900,-80],H2:[1006,934,-124],H3:[946,984,-162],H4:[884,994,-212],H5:[853,968,-244],D1:[1036,902,82],D2:[1006,934,124],D3:[946,984,162],D4:[898,992,206]});
  tronco('EX','H1','H2','H3','H4','H5');tronco('con_freio_diant.c','D1','D2','D3','D4');
  pega('r_punho_e','comutador_farol__corpo','preto_fosco');{const b=soltas(acha('r_botoes_e'));if(b.length!==3)throw new Error('botões: '+b.length);['comutador_farol','interruptor_setas','interruptor_buzina'].forEach((id,i)=>add('c_'+id,i===2?'ambar':'prata',b[i],36))}
  [['comutador_farol.lo',835],['comutador_farol.hi',839.6],['comutador_farol.hl',844.2],['interruptor_setas.l',848.8],['interruptor_setas.w',853.4],['interruptor_setas.r',858],['interruptor_buzina.ho',862.6],['interruptor_buzina.bat3',867.2]].forEach(([id,x],i)=>pn(id,[853+(x-851)*.7,983,-254+(i%2)*5],'H5',[[853+(x-851)*.55,971,-250]]));
  add('c_interruptor_freio_diant','preto_fosco',J(caixa([886,1000,222],[26,10,14],1.6),cil([898,1000,222],[905,1002,223],2.4,8)),36);pn('interruptor_freio_diant.entrada',[873,999,219],'D4',[[868,995,214]]);pn('interruptor_freio_diant.saida',[873,999,225],'D4',[[866,993,220]]);
  /* chave, no meio do painel */
  pega('r_chave_copo','interruptor_ignicao','preto_fosco');pega('r_chave_miolo','interruptor_ignicao__miolo','zinco');ch.no('CH',[1042,912,-10]);tronco('CH','EX');{const c=[1000,961,0],d=uni([.47,-.88,0]),e=soma(c,d,36);add('c_interruptor_ignicao__corpo','preto_fosco',torno(c,d,[[0,4],[13,4],[13,24],[10,26],[10,36],[0,36]],28),36);add('c_interruptor_ignicao__suporte','preto',caixa([c[0]-3,c[1]-54,0],[3,76,28],1),36);[['bat1',4],['bat2',-4]].forEach(([n,z])=>pn('interruptor_ignicao.'+n,[e[0],e[1],z],'CH',[[e[0]+6,e[1]-10,z-2]]))}
  /* painel: a chapa e os dois copos, com as lâmpadas por dentro */
  add('c_painel','preto_fosco',J(leve(acha('r_painel_copo_d'),.3),leve(acha('r_painel_copo_e'),.3)),36);add('c_painel__mostrador','leitoso',J(leve(acha('r_mostrador_d'),.3),leve(acha('r_mostrador_e'),.3)),36);
  {const e=eixos([-.707,.707,0],[.707,.707,0]),f=leva([1044,1016,0],e),k=Math.sign(e[2][2]);ch.no('PI',[1084,932,-24]);tronco('con_painel.c','PI');
    for(const [id,u,z,cor,l] of [['luz_neutro',-26,59,'verde',['comando','mais']],['luz_setas',0,59,'verde',['esquerda','direita']],['luz_farol_alto',26,59,'azul',['mais','terra']],['luz_painel',18,-59,'vidro',['mais','terra']]]){
      const g=q=>f([q[0],q[1],q[2]*k]);add('c_'+id,cor,torno(g([0,u,z]),e[0],[[0,5],[3,4.6],[4,3],[4,-4],[3,-6],[3,-14],[0,-14]],16),40);add('c_'+id+'__soquete','borracha',torno(g([-28,u,z]),e[0],[[0,0],[5.5,0],[5.5,12],[4,14]],16),40);
      l.forEach((n,i)=>pn(id+'.'+n,g([-28,u+(i?-2:2),z]),'PI',[g([-38,u*.8+(i?-2:2),z*.8])]))}
    emenda('PI',[['e_painel_vd',[1086,944,-16]]])}
  /* setas */
  for(const s of LD){const l=s>0?'dir':'esq',k=s>0?'d':'e';for(const q of ['diant','tras']){pega(`r_pisca_lente_${q}_${k}`,`seta_${q}_${l}`,'ambar');pega(`r_pisca_corpo_${q}_${k}`,`seta_${q}_${l}__corpo`,'preto_fosco');pega(`r_pisca_haste_${q}_${k}`,`seta_${q}_${l}__haste`,'preto_fosco');pega(`r_pisca_lampada_${q}_${k}`,`seta_${q}_${l}__lampada`,'vidro')}
    ch.no('SD'+l,[1072,858,76*s]);ch.liga('con_setas_diant.c','SD'+l,s>0?[[1074,840,-44],[1070,836,0],[1072,842,50]]:[]);for(const [n,v] of [['mais',2.4],['terra',-2.4]])pn(`seta_diant_${l}.${n}`,[1068,857+v,150*s],'SD'+l,[[1067,857+v,100*s]])}
  /* capa dos fios do estator até a saída atrás da tampa (a do 3D do motor ainda sobe atrás do cilindro) */
  add('c_alternador__saida','borracha',tubo([[634,372,-112],[620,373,-110],[609,371,-95],[601,369,-82]],4.2,{seg:8,passo:3}),45);
  /* ================= Peças do motor de vareta ================= */
  const mot=motor({estator:['c_alternador','cobre'],sensor_pulso:['c_sensor_pulso','preto'],vela:['c_vela','leitoso'],cachimbo:['c_vela__cachimbo','borracha'],interruptor_neutro:['c_interruptor_neutro','preto']});
  return fecha(mot,f=>f.id==='f_cabo_vela'?3.5:1.1);
}
