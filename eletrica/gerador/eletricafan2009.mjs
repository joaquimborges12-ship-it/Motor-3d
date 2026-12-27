// Parte elétrica da CG 125 Fan ES 2009: componentes (c_), conectores (x_) e o caminho de cada fio (fios.json).
// Lugares: figuras do manual da Honda 00X6B-KWG-003, p. 1-16 a 1-24. Medidas a olho por essas figuras. Quem liga em quem vem do dados.json do eletricista.
import {readFileSync} from 'fs';
import {tubo,cil,torno,placa,caixa,soma,uni,parafuso,Malha} from '../../carenagens/gerador/geo.mjs';
import {J,LD} from './comum.mjs';
import {ARQ,motor} from './fundofan2009.mjs';
import {abreMoto,leve} from './pronta.mjs';
import {abreKit,eixos,leva,Yc,Zc} from './kit.mjs';
const dados=JSON.parse(readFileSync(new URL('../fan2009/dados.json',import.meta.url),'utf8')),Xc=[1,0,0],Yb=[0,-1,0];
/* Peças soltas de uma malha, de cima para baixo */
const soltas=m=>{const pai=m.v.map((_,i)=>i),r=i=>{while(pai[i]!==i)i=pai[i]=pai[pai[i]];return i};for(const [a,b,c] of m.t){pai[r(a)]=r(b);pai[r(b)]=r(c)}const g=new Map();for(const t of m.t){const k=r(t[0]);if(!g.has(k))g.set(k,{o:new Malha(),mp:new Map()});const {o,mp}=g.get(k);o.t.push(t.map(i=>{if(!mp.has(i))mp.set(i,o.ponto(m.v[i]));return mp.get(i)}))}
  const alto=o=>o.v.reduce((s,p)=>s+p[1],0)/o.v.length;return [...g.values()].map(x=>x.o).sort((a,b)=>alto(b)-alto(a))};
export function eletricafan2009(){
  const {add,ch,con,pn,sem,emenda,tronco,fusivel,bateria,rele,regulador,bobina,freioTras,fecha}=abreKit(dados,['f_luzes_painel_b','f_embreagem_b','f_freio_tras_a','f_buzina_a']);
  const moto=abreMoto(ARQ),acha=de=>{const p=moto.find(p=>p.id===de);if(!p)throw new Error('sem peça '+de);return p.m},pega=(de,id,mat,erro=.3,a=36)=>add('c_'+id,mat,leve(acha(de),erro),a);
  const nos=N=>{for(const k in N)ch.no(k,N[k])},grosso=(a,b,via)=>{ch.no(a,via[0]).no(b,via[via.length-1]).liga(a,b,via.slice(1,-1))};
  /* o quanto o farol, o painel e os punhos se mexeram desde a primeira montagem da carenagem, e o tamanho do painel: os fios vão junto */
  const lado=(id,k)=>{const y=acha(id).v.map(v=>v[k]);return [y.reduce((a,b)=>Math.min(a,b)),y.reduce((a,b)=>Math.max(a,b))]},alt=(id,k=1)=>{const l=lado(id,k);return (l[0]+l[1])/2},dF=alt('r_farol_lampada')-879,dP=alt('r_mostrador_d')-1022,dG=alt('r_punho_e')-1015,zP=alt('r_punho_d',2),Lp=lado('r_mostrador_d',1),kP=(Lp[1]-Lp[0])/72,cx=alt('r_chave_copo',0)-1010,cy=alt('r_chave_copo')-967;
  /* ================= Tronco: da carcaça do farol, pelo lado esquerdo do tubo de cima, até a rabeta ================= */
  nos({F0:[1092,834+dF,-4],F1:[1044,800,-50],F2:[985,770,-56],F3:[920,756,-55],F4:[850,748,-54],F5:[790,736,-36],F6:[740,724,-31],F7:[680,706,-31],F8:[620,692,-32],F9:[560,694,-32],A1:[500,706,-36],A2:[440,706,-52],A3:[370,702,-60],A4:[300,702,-62],A5:[230,706,-72],A6:[150,712,-94],A7:[80,698,-122],T1:[36,664,-126],T2:[-4,644,-114]});
  tronco('F0','F1','F2','F3','F4','F5','F6','F7','F8','F9','A1','A2','A3','A4','A5','A6','A7','T1','T2');
  sem('F1','F2',['e_lr_2','e_ac_2','e_vd_10','e_az']);sem('F2','F3',['e_vd_2','e_ac_1','e_lr_1']);sem('F3','F4',['e_vd_1','e_am_1']);
  sem('F7','F8',['e_vd_3']);sem('F8','F9',['e_vd_4','e_vmpt_2']);sem('F9','A1',['e_vd_6','e_am_2','e_vcvm']);sem('A1','A2',['e_vd_5','e_pt_2','e_vdam']);sem('A2','A3',['e_pt_1','e_vmpt_1']);sem('A3','A4',['e_vdvm']);sem('A6','A7',['e_vd_7']);sem('A7','T1',['e_vd_11']);
  /* ================= Atrás da tampa lateral esquerda (p. 1-23) ================= */
  /* bateria em pé: negativo na frente e positivo atrás, na borda de fora */
  const O=[349,552,-20],B=bateria([0,0,0],[70,105,113],1,-1,q=>[O[0]+q[2],O[1]+q[1],O[2]-q[0]]),bm=B(1),bn=B(-1);
  /* relé de partida atrás da bateria, com o fusível principal dentro e o conector em cima */
  const rp=rele('rele_partida',[258,636,-44],Yc,Xc,[40,32,40]);
  add('c_rele_partida__terminais','metal',J([-10,10].map(s=>J(cil(rp([-20,4,s]),rp([-31,4,s]),4,14),torno(rp([-26,4,s]),Yc,[[3,0],[7,0],[7,3],[3,3]],16)))));
  con('con_rele_partida',rp([30,0,0]),[0,-1,0],{cima:Xc,mat:'vermelho',L:20,h:[258,692,-52],c:rp([12,0,0])});tronco('con_rele_partida.h','A4');
  add('c_fusivel_principal','fusivel2',J(caixa(rp([14,-4,-17]),[13,7,5],.6)),36);
  pn('fusivel_principal.entrada',rp([4,-4,-17]),'con_rele_partida.c');pn('fusivel_principal.saida_chave',rp([12,4,-17]),'con_rele_partida.c');pn('fusivel_principal.saida_regulador',rp([12,-4,-17]),'con_rele_partida.c');
  pn('rele_partida.bobina_mais',rp([14,-4,4]),'con_rele_partida.c');pn('rele_partida.bobina_comando',rp([14,4,4]),'con_rele_partida.c');
  /* caixa com os dois fusíveis pequenos em cima da bateria e o diodo logo atrás */
  add('c_fusivel_secundario__caixa','preto_fosco',caixa([384,622,-46],[52,6,30],1.5),36);
  [['fusivel_secundario',396,'fusivel2'],['fusivel_setas',372,'ambar']].forEach(([id,x,cor])=>{const g=fusivel(id,[x,634,-46],cor,[0,0,-1],Xc),n='N_'+id;ch.no(n,[x+4,672,-46]);tronco(n,'A3');pn(id+'.entrada',g(1),n,[[x+3,646,-20]]);pn(id+'.saida',g(-1),n,[[x-3,646,-20]])});
  add('c_diodo','preto_fosco',caixa([314,646,-46],[18,20,14],2),36);con('con_diodo',[314,666,-46],[0,-1,0],{cima:Xc,L:16,h:[318,688,-52]});ch.liga('con_diodo.h','A3',[[336,696,-58]]);
  /* cabos grossos: positivo no relé; do relé por baixo da bateria até o motor de partida; negativo no parafuso do motor de partida */
  grosso('G1','G2',[[bm[0]-16,bm[1]+2,bm[2]],[286,592,-42],[272,584,-36]]);pn('bateria.mais',bm,'G1');pn('rele_partida.bateria',rp([-31,4,10]),'G2');
  grosso('G3','G4',[[256,584,-54],[262,540,-58],[282,496,-56],[318,484,-44],[380,484,-38],[430,488,-34],[480,488,-34],[540,480,-20],[588,480,6],[612,482,22]]);pn('rele_partida.motor',rp([-31,4,-10]),'G3');pn('motor_partida.mais',[626,475,29],'G4');
  grosso('G5','G6',[[bn[0]+16,bn[1]-2,bn[2]],[424,584,-40],[430,530,-32],[456,512,-20],[494,506,6],[540,490,36],[590,476,54],[630,462,60],[654,452,56]]);pn('bateria.menos',bn,'G5');
  {const q=[649,433,44];add('c_terra_bateria','zinco',parafuso([649,435.4,44],Yc,4.5,4.5),36);add('c_terra_bateria__terminais','metal',J(torno(q,Yc,[[3.4,0],[7,0],[7,1.6],[3.4,1.6],[3.4,0]],22),cil([651,434.4,48.5],[653,439,54],2.6,10)),36);pn('terra_bateria.cabo',[653,438,53.4],'G6',[[655,445,57]])}
  /* conectores do protetor de borracha, entre o motor e a bateria */
  ch.no('CB',[545,646,-62]);ch.liga('CB','F9',[[548,676,-46]]);
  con('con_freio_tras',[528,594,-74],Yb,{cima:Zc,mat:'leitoso',L:20,h:[532,622,-70],c:[528,566,-74]});con('con_motor',[546,594,-74],Yb,{cima:Zc,mat:'leitoso',L:20,h:[546,622,-70],c:[546,566,-75]});con('con_neutro',[562,594,-74],Yb,{cima:Zc,L:20,h:[558,622,-70],c:[561,566,-75]});
  for(const k of ['con_freio_tras','con_motor','con_neutro'])tronco(k+'.h','CB');
  /* ================= Em cima do quadro, debaixo do tanque: bobina, regulador e módulo (o conector do módulo sai para trás, p. 1-23) ================= */
  const Db=uni([-.92,-.38,0]);
  {const f=bobina([812,838,0],Db,Yc);add('c_bobina__suporte','preto',J(caixa([812,815,0],[34,16,8],1.2)),36);
    ch.no('BO',[866,846,-34]);ch.liga('BO','F4',[[874,812,-48],[866,776,-54]]);pn('bobina.comando',f([-30,0,-8]),'BO',[f([-39,1,-9])]);pn('bobina.terra',f([-30,0,8]),'BO',[f([-39,2,8]),f([-46,4,-4])]);
    ch.no('V0',f([62,-1,2]));ch.no('V1',[671,622,62]);ch.liga('V0','V1',[[736,784,26],[714,752,42],[694,712,52],[676,664,60]]);pn('bobina.alta',f([44,0,0]),'V0');pn('vela.terminal',[720,547,60],'V1',[[697,570,72]])}
  {const R=regulador('regulador_retificador',[700,802,10],Zc,uni([.85,.53,0]));add('c_regulador_retificador__suporte','preto',J(caixa([700,776,-6],[26,40,4],1.2)),36);con('con_regulador',R([-4,-44,0]),uni([.85,.53,0]),{cima:Zc,mat:'verde',L:20,h:R([-8,-66,0])});ch.liga('con_regulador.h','F8',[[630,744,-18],[622,718,-30]])}
  add('c_icm','preto_fosco',J(caixa([588,786,0],[36,46,30],2.5),caixa([588,810,0],[30,4,24],1.2),caixa([571,772,0],[8,20,24],1.5)),36);
  con('con_icm',[562,772,0],Xc,{cima:Yc,L:18,h:[540,766,-8]});ch.liga('con_icm.h','F9',[[530,744,-22],[540,712,-32]]);
  /* terra do chassi: dois olhais pequenos no mesmo parafuso, no tubo de cima do quadro (lugar estimado) */
  {const Zb=[0,0,-1],q=[724,746,-19];add('c_terra_chassi','preto',J(cil([724,746,-10],[724,746,-19],6.5,18)),36);add('c_terra_chassi__parafuso','zinco',parafuso([724,746,-22.6],Zb,4,4));
    add('c_terra_chassi__terminais','metal',J([[0,-1],[1.5,1]].map(([k,s])=>J(torno([q[0],q[1],q[2]-k],Zb,[[3,0],[6,0],[6,1.3],[3,1.3],[3,0]],20),cil([q[0]+s*4,q[1]-3.5,q[2]-k-.7],[q[0]+s*11,q[1]-9,q[2]-k-1.4],1.8,8)))),36);
    pn('terra_chassi.t1',[713,737,-20.4],'F7');pn('terra_chassi.t2',[735,737,-22],'F5',[[746,732,-27]])}
  /* ================= Motor e freio de trás ================= */
  /* p. 1-23: os fios do alternador saem no alto da tampa, na junta com a tampa do pinhão, e sobem até o protetor; o do ponto morto sobe reto nessa junta */
  ch.no('AL',[608,424,-84]);for(const k of ['con_motor','con_neutro'])ch.liga(k+'.c','AL',[[k==='con_motor'?546:556,524,-78],[562,480,-78],[584,446,-83]]);
  add('c_alternador__saida','borracha',tubo([[656,376,-105],[638,396,-108],[622,413,-98],[612,419,-84]],4.2,{seg:8,passo:3}),45);
  pn('alternador.carga',[611,419,-81],'AL');pn('alternador.luzes',[612,421,-85],'AL');pn('alternador.terra',[609,417,-84],'AL');
  pn('sensor_pulso.sinal',[694,411,-97],'AL',[[674,416,-98],[650,422,-96],[630,428,-88]]);
  ch.no('NE',[609,352,-85]);ch.liga('AL','NE');pn('interruptor_neutro.sinal',[612,286,-65],'NE',[[611,304,-80]]);
  ch.no('FT',[486,462,104]);ch.liga('con_freio_tras.c','FT',[[522,540,-72],[520,524,-50],[518,520,0],[506,512,60],[492,488,92]]);freioTras([482,448,106],[506,270,106]);pn('interruptor_freio_tras.entrada',[480.6,448,106],'FT');pn('interruptor_freio_tras.saida',[483.6,448,106],'FT');
  /* ================= Rabeta, lado esquerdo (p. 1-24) ================= */
  rele('rele_setas',[-22,680,-106],Yb,Xc,[34,30,22]);con('con_rele_setas',[-22,652,-106],Yc,{cima:Xc,L:18,h:[-16,632,-108]});tronco('con_rele_setas.h','T2');
  /* protetor dos conectores, em pé na frente do relé; os fios saem por cima e vão para trás */
  con('con_lanterna',[40,702,-124],Yc,{cima:Zc,mat:'leitoso',L:20,h:[38,680,-124],c:[34,726,-122]});con('con_setas_tras',[16,702,-122],Yc,{cima:Zc,forma:0,L:16,h:[18,680,-122],c:[12,724,-120]});tronco('con_lanterna.h','T1');tronco('con_setas_tras.h','T1');
  nos({R1:[-14,742,-112],R2:[-80,766,-104],R3:[-140,786,-88]});tronco('con_lanterna.c','R1');tronco('con_setas_tras.c','R1','R2','R3');
  /* lanterna: a lente vem da carenagem; o soquete e a lâmpada ficam na boca da rabeta */
  pega('r_lanterna','lanterna','lente');{const c=[-232,840,0],d=uni([-1,.1,0]);add('c_lanterna__soquete','borracha',torno(c,d,[[0,0],[11,0],[11,10],[13,11],[13,15],[0,15]],22),40);add('c_lanterna__lampada','vidro',torno([-247,841.5,0],d,[[0,0],[6,0],[9,8],[9.5,14],[7,20],[0,23]],22),50);ch.no('LA',[-208,834,-14]);ch.liga('R3','LA',[[-172,808,-48]]);[['lanterna',5],['terra',0],['freio',-5]].forEach(([n,z])=>pn('lanterna.'+n,[-232,840,z],'LA',[[-221,838,z]]))}
  for(const s of LD){const l=s>0?'dir':'esq';ch.no('ST'+l,[-194,756,66*s]);ch.liga('R3','ST'+l,s>0?[[-156,784,-50],[-168,790,0],[-184,782,44]]:[[-168,768,-68]]);for(const [n,v] of [['mais',2.4],['terra',-2.4]])pn(`seta_tras_${l}.${n}`,[-184,747+v,122*s],'ST'+l,[[-186,747+v,82*s]])}
  /* ================= Dentro da carcaça do farol (p. 1-16 e 1-17) ================= */
  nos({S1:[1098,856+dF,34],S2:[1104,906+dF,38],EX:[1066,898+dF,-26],GD:[1072,932+dF,8]});ch.liga('F0','S1',[[1096,838+dF,22]]);tronco('S1','S2');
  const cf=(id,x,y,o={})=>{con(id,[x,y+dF,4],[0,0,-1],{cima:Yc,passo:3.8,L:20,h:[x-2,y-1+dF,26],c:[x-10,y-3+dF,-20],...o});tronco(id+'.h','S2')};
  cf('con_guidao_dir',1106,939,{c:[1092,938+dF,-12],h:[1104,936+dF,26]});cf('con_painel',1108,923,{mat:'leitoso'});cf('con_guidao_esq',1108,907);cf('con_ignicao',1102,893,{mat:'leitoso'});for(const k of ['con_guidao_esq','con_painel','con_ignicao'])tronco(k+'.c','EX');
  /* o terra do interruptor da embreagem não passa por conector */
  ch.liga('EX','F0',[[1072,866+dF,-24]]);
  tronco('con_guidao_dir.c','GD');emenda('GD',[['e_pt_punho',[1066,936+dF,14]]]);
  con('con_setas_diant',[1100,856+dF,-30],[0,0,-1],{cima:Yc,forma:0,L:16,h:[1098,850+dF,-12],c:[1096,858+dF,-46]});tronco('con_setas_diant.h','F0');
  con('con_freio_diant',[1086,858+dF,54],[-.6,.3,.7],{cima:Yc,forma:0,L:16,h:[1096,852+dF,40],c:[1076,864+dF,66]});ch.liga('con_freio_diant.h','GD',[[1096,880+dF,40],[1084,912+dF,26]]);
  con('con_farol',[1108,877+dF,0],Xc,{cima:Yc,passo:3.8,L:18,h:[1088,868+dF,4],c:[1120,877+dF,0]});ch.liga('con_farol.h','F0',[[1086,848+dF,0]]);[['alto',3,4],['baixo',3,-4],['terra',-4,0]].forEach(([n,y,z])=>pn('farol.'+n,[1121,878+dF+y,z],'con_farol.c'));
  pega('r_farol_refletor','farol','cromado',.6);pega('r_farol_lampada','farol__lampada','vidro');pega('r_farol_lente','farol__lente','vidro',.4);
  /* a buzina já vem na moto das Carenagens, com o suporte: faltam os dois terminais, atrás */
  pega('r_buzina','buzina','preto_fosco');{const y=(alt('r_buzina')-748)+728;add('c_buzina__terminais','metal',J(LD.map(s=>caixa([1084,y,9*s],[14,6,.9],.2))),36);ch.no('BZ',[1074,y+48,8]);ch.liga('BZ','F0',[[1078,804+dF,4]]);pn('buzina.mais',[1078,y,9],'BZ',[[1070,y+3,9]]);pn('buzina.terra',[1078,y,-9],'BZ',[[1070,y+3,-8]])}
  /* ================= Guidão ================= */
  nos({H1:[1040,906,-82],H2:[1006,950,-106],H3:[981,1009,-131],H4:[930,1018,-156],H5:[868,992,-(zP-9)],D0:[1064,908,60],D1:[1040,908,84],D2:[1006,950,106],D3:[981,1009,131],D4:[930,1018,156],D5:[868,992,zP-9]});
  tronco('EX','H1','H2','H3','H4','H5');tronco('con_freio_diant.c','D0');ch.liga('GD','D0',[[1066,922,40]]);tronco('D0','D1','D2','D3','D4','D5');
  pega('r_punho_e','comutador_farol__corpo','preto_fosco');{const b=soltas(acha('r_botoes_e'));if(b.length!==3)throw new Error('botões: '+b.length);['comutador_farol','interruptor_setas','interruptor_buzina'].forEach((id,i)=>add('c_'+id,i===2?'ambar':'prata',b[i],36))}
  [['comutador_farol.lo',852],['comutador_farol.hi',856.2],['comutador_farol.hl',860.4],['interruptor_setas.l',864.6],['interruptor_setas.w',868.8],['interruptor_setas.r',873],['interruptor_buzina.ho',877.2],['interruptor_buzina.bat3',881.4]].forEach(([id,x],i)=>pn(id,[864+(x-867)*.8,990+dG,-zP+(i%2)*5],'H5',[[864+(x-867)*.6,981+dG,-zP+3]]));
  add('c_interruptor_partida__corpo','preto_fosco',leve(acha('r_punho_d'),.3),36);add('c_interruptor_partida','ambar',J(cil([838,1008+dG,zP],[830,1008+dG,zP],7,20)),36);pn('interruptor_partida.st',[860,985+dG,zP],'D5');pn('interruptor_partida.ig',[866,985+dG,zP-4],'D5');
  /* interruptores das alavancas: embreagem na esquerda, freio na direita */
  for(const [id,s,no,a,b] of [['interruptor_embreagem',-1,'H4','terra','sinal'],['interruptor_freio_diant',1,'D4','entrada','saida']]){add('c_'+id,'preto_fosco',J(caixa([920,1009+dG,(zP-29)*s],[26,10,14],1.6),cil([932,1009+dG,(zP-29)*s],[939,1011+dG,(zP-28)*s],2.4,8)),36);pn(id+'.'+a,[907,1008+dG,(zP-32)*s],no,[[908,1021+dG-20,(zP-42)*s]]);pn(id+'.'+b,[907,1008+dG,(zP-26)*s],no,[[904,1019+dG-20,(zP-35)*s]])}
  /* chave, no meio do painel */
  pega('r_chave_copo','interruptor_ignicao','preto_fosco');pega('r_chave_miolo','interruptor_ignicao__miolo','zinco');ch.no('CH',[1052,918+cy,-10]);tronco('CH','EX');{const c=[1010+cx,967+cy,0],d=uni([.47,-.88,0]),e=soma(c,d,36);add('c_interruptor_ignicao__corpo','preto_fosco',torno(c,d,[[0,4],[13,4],[13,24],[10,26],[10,36],[0,36]],28),36);add('c_interruptor_ignicao__suporte','preto',caixa([c[0]-3,c[1]-54,0],[3,76,28],1),36);[['bat1',4],['bat2',-4]].forEach(([n,z])=>pn('interruptor_ignicao.'+n,[e[0],e[1],z],'CH',[[e[0]+6,e[1]-10,z-2]]))}
  /* painel: os dois copos, com as lâmpadas por dentro */
  add('c_painel','preto_fosco',J(leve(acha('r_painel_copo_d'),.3),leve(acha('r_painel_copo_e'),.3)),36);add('c_painel__mostrador','leitoso',J(leve(acha('r_mostrador_d'),.3),leve(acha('r_mostrador_e'),.3)),36);
  {const e=eixos([-.707,.707,0],[.707,.707,0]),f=leva([1052,1020+dP,0],e),k=Math.sign(e[2][2]);ch.no('PI',[1086,940+(dF+dP)/2,-24]);tronco('con_painel.c','PI');
    for(const [id,u,z,cor,l] of [['luz_neutro',-26,65,'verde',['comando','mais']],['luz_setas',0,65,'verde',['esquerda','direita']],['luz_farol_alto',26,65,'azul',['mais','terra']],['luz_painel',18,-65,'vidro',['mais','terra']]]){
      const g=q=>f([q[0]*kP,q[1]*kP,q[2]*kP*k]);add('c_'+id,cor,torno(g([0,u,z]),e[0],[[0,5],[3,4.6],[4,3],[4,-4],[3,-6],[3,-14],[0,-14]],16),40);add('c_'+id+'__soquete','borracha',torno(g([-28,u,z]),e[0],[[0,0],[5.5,0],[5.5,12],[4,14]],16),40);
      l.forEach((n,i)=>pn(id+'.'+n,g([-28,u+(i?-2:2),z]),'PI',[g([-38,u*.8+(i?-2:2),z*.8])]))}
    emenda('PI',[['e_painel_vd',[1090,950+(dF+dP)/2,-16]]])}
  /* setas */
  for(const s of LD){const l=s>0?'dir':'esq',k=s>0?'d':'e';for(const q of ['diant','tras']){pega(`r_pisca_lente_${q}_${k}`,`seta_${q}_${l}`,'ambar');pega(`r_pisca_corpo_${q}_${k}`,`seta_${q}_${l}__corpo`,'preto_fosco');pega(`r_pisca_haste_${q}_${k}`,`seta_${q}_${l}__haste`,'preto_fosco');pega(`r_pisca_lampada_${q}_${k}`,`seta_${q}_${l}__lampada`,'vidro')}
    ch.no('SD'+l,[1080,856,80*s]);ch.liga('con_setas_diant.c','SD'+l,s>0?[[1080,846,-44],[1076,842,0],[1078,846,54]]:[]);for(const [n,v] of [['mais',2.4],['terra',-2.4]])pn(`seta_diant_${l}.${n}`,[1142,852+v,146*s],'SD'+l,[[1084,854+v,98*s],[1118,853+v,128*s]])}
  /* ================= Peças do motor ================= */
  const mot=motor({estator:['c_alternador','cobre'],sensor_pulso:['c_sensor_pulso','preto'],motor_partida:['c_motor_partida','fundido'],vela:['c_vela','leitoso'],cachimbo:['c_vela__cachimbo','borracha'],interruptor_neutro:['c_interruptor_neutro','preto']});
  /* o estator do 3D traz os fios colados, saindo por outro lugar: fica só o que está em volta do virabrequim */
  for(const p of mot)if(p.id==='c_alternador'){const longe=i=>Math.hypot(p.pos[3*i]-690,p.pos[3*i+1]-351)>49||p.pos[3*i+2]<-106,ix=[];for(let i=0;i<p.idx.length;i+=3)if(![0,1,2].some(k=>longe(p.idx[i+k])))ix.push(p.idx[i],p.idx[i+1],p.idx[i+2]);p.idx=ix}
  const gr=new Set(dados.fios.filter(f=>f.grosso).map(f=>f.id));
  return fecha(mot,f=>f.id==='f_cabo_vela'?3.5:gr.has(f.id)?2.6:1.1);
}
