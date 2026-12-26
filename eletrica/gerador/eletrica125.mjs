// Parte elétrica da Biz 125 ES (2009 e 2010): componentes (c_), conectores (x_) e o caminho de cada fio (fios.json).
// Lugares: figuras do manual, p. 1-19 a 1-31, 6-6, 6-9, 6-45, 6-47, 16-2, 16-7, 16-12, 18-2 e 19-11. Medidas a olho por essas figuras. Quem liga em quem vem do dados.json do eletricista.
import {readFileSync} from 'fs';
import {tubo,cil,torno,placa,caixa,grade,contorno,parafuso,mix,soma,sub,uni} from '../../carenagens/gerador/geo.mjs';
import {J,LD,trilho} from './comum.mjs';
import {motor} from './fundo125.mjs';
import {CANTO} from './plasticos125.mjs';
import {abreKit,eixos,leva,Yc,Zc} from './kit.mjs';
const dados=JSON.parse(readFileSync(new URL('../biz125/dados.json',import.meta.url),'utf8'));
export function eletrica125(){
  const {add,ch,con,pn,sem,emenda,tronco,fusivel,bateria,terra,rele,regulador,modulo,bobina,inclinacao,buzina,freioTras,luz,fecha}=abreKit(dados,['f_o2_sensor','f_freio_tras_a']);
  /* ================= Tronco: da frente, pelo lado direito da viga, até a lanterna ================= */
  const N={F0:[992,726,46],F1:[972,672,48],F2:[940,606,46],F3:[884,540,44],F4:[822,500,42],F5:[758,482,38],F6:[700,462,36],F7:[628,456,38],F8:[560,452,46],F9:[500,484,62],A1:[430,496,102],A2:[350,510,101],A3:[290,530,102],A4:[205,560,102],A5:[140,588,99],T1:[60,620,93],T2:[-30,634,87],T3:[-110,664,40],
    L0:[988,612,0],L1:[994,664,-62]};
  for(const k in N)ch.no(k,N[k]);
  tronco('F0','F1','F2','F3','F4','F5','F6','F7','F8','F9','A1','A2','A3','A4','A5');tronco('T1','T2');ch.liga('T2','T3',[[-84,646,78]]);
  ch.liga('F1','L0',[[972,640,42],[982,618,22]]).liga('L0','L1');
  sem('F1','F2',['e_vm','e_vmbr','e_pt_1','e_pt_2','e_vd_1','e_vd_2']);sem('F2','F3',['e_am','e_ac','e_vcvm']);
  sem('F6','F7',['e_amvm','e_vdbr_1']);sem('F8','F9',['e_vdbr_2','e_ptaz_3']);sem('F9','A1',['e_ptaz_2','e_vdam']);sem('A1','A2',['e_ptaz_1','e_vdpt']);sem('A3','A4',['e_vd_3','e_vd_4']);sem('T1','T2',['e_vd_5']);
  /* ================= Frente: bateria, relé de partida, regulador, chave, fusível, buzina ================= */
  const B=bateria([1062,700,0],[71,92,114],-1,-1);/* positivo no lado esquerdo */
  const RP=[985,772,-74],rp=rele('rele_partida',RP,[0,-1,.1],[1,0,0],[40,32,40]);
  add('c_rele_partida__terminais','metal',J([[14,-10],[14,10]].map(([u,s])=>J(cil(rp([-20,u-6,s]),rp([-31,u-6,s]),4,14),torno(rp([-26,u-6,s]),uni(sub(rp([-1,0,0]),rp([0,0,0]))),[[3,0],[7,0],[7,3],[3,3]],16)))));
  con('con_rele_partida',rp([30,0,0]),[0,1,-.1],{cima:[1,0,0],mat:'vermelho',L:20,h:[990,716,-78],c:rp([12,0,0])});tronco('con_rele_partida.h','L1');
  add('c_fusivel_principal','vermelho',J(caixa(rp([8,19,0]),[8,15,17],1),caixa(rp([8,22,0]),[5,18,19],.6)),36);
  pn('fusivel_principal.entrada',rp([4,14,-4]),'con_rele_partida.c');pn('fusivel_principal.saida_chave',rp([10,14,4]),'con_rele_partida.c');pn('fusivel_principal.saida_carga',rp([10,14,-4]),'con_rele_partida.c');
  pn('rele_partida.bobina_mais',rp([14,-4,4]),'con_rele_partida.c');pn('rele_partida.bobina_comando',rp([14,-4,-4]),'con_rele_partida.c');
  /* cabos grossos: cada um no seu caminho */
  const grosso=(a,b,pa,pb,via)=>{ch.no(a,via[0]).no(b,via[via.length-1]).liga(a,b,via.slice(1,-1));return [a,b]};
  grosso('G1','G2',0,0,[[1012,768,-50],[1002,800,-66]]);pn('bateria.mais',B(1),'G1',[[1024,762,-40]]);pn('rele_partida.bateria',rp([-31,8,-10]),'G2');
  grosso('G3','G4',0,0,[[966,812,-86],[950,770,-80],[948,700,-56],[925,628,-40],[874,562,-36],[826,534,-34],[776,522,-28],[752,526,2],[732,502,36],[722,472,58],[712,452,54]]);pn('rele_partida.motor',rp([-31,8,10]),'G3',[[978,816,-84]]);pn('motor_partida.mais',[700,438,18],'G4',[[704,444,34]]);
  grosso('G5','G6',0,0,[[1012,764,52],[992,744,62],[972,700,62],[948,640,60],[902,570,58],[838,516,56],[774,496,54],[720,482,56],[690,458,60]]);pn('bateria.menos',B(-1),'G5',[[1026,762,42]]);
  {const f=terra('terra_motor',[668,430,56],[0,.15,1],Yc,1,[.9],placa([[656,418],[682,418],[682,444],[656,444]],50,55,{ch:2}));pn('terra_motor.cabo',f(0),'G6',[f(0,10)])}
  {const R=regulador('regulador_retificador',[1000,736,97],[.55,.1,.83],Yc);add('c_regulador_retificador__suporte','preto',placa([[974,704],[992,704],[1006,772],[980,772]],69,73,{ch:1}),36);
    con('con_regulador',R([-4,-46,0]),[0,1,0],{cima:Zc,mat:'leitoso',h:[1000,664,74]});tronco('con_regulador.h','F1')}
  /* chave: o miolo sai no protetor de pernas, do lado direito */
  {const K=[910,807,88],d=uni([-.5,.3,.81]),c=soma(K,d,-26),e=eixos(d),f=leva(c,e);
    add('c_interruptor_ignicao','preto_fosco',torno(c,d,[[0,-46],[13,-46],[16,-44],[16,-6],[18,-4],[18,16],[15,22]],28),36);add('c_interruptor_ignicao__chave','zinco',J(torno(c,d,[[14.6,20],[14.6,24],[0,24]],28),caixa([40,0,0],[32,2.4,14],.8).move(f)),36);
    con('con_ignicao',[1000,786,36],[-.5,.8,.2],{cima:Zc,mat:'leitoso',h:[1000,752,40],c:[978,796,42]});tronco('con_ignicao.h','F0');ch.no('CH',f([-66,0,0]));ch.liga('con_ignicao.c','CH',[[968,800,52],[960,800,58]]);
    [['bat1',4,4],['vo1',4,-4],['bat2',-4,4],['vo2',-4,-4]].forEach(([n,u,s])=>pn('interruptor_ignicao.'+n,f([-46,u,s]),'CH',[f([-56,u,s])]))}
  {const c=[1002,806,2],g=fusivel('fusivel_secundario',c,'fusivel2',Yc,[1,0,0]);add('c_fusivel_secundario__suporte','preto_fosco',caixa([986,806,2],[8,30,24],1.5));ch.no('FS',[998,768,14]);tronco('FS','F0');pn('fusivel_secundario.entrada',g(1),'FS',[[1002,776,8]]);pn('fusivel_secundario.saida',g(-1),'FS',[[1002,776,0]])}
  {const f=buzina([1046,648,104],uni([.75,-.05,.66]));add('c_buzina__suporte','preto',J(tubo([f([-18,0,0]),f([-30,10,0]),[1006,690,80]],4,{lados:8})),36);ch.no('BZ',[1000,668,84]);tronco('BZ','F1');pn('buzina.mais',f([-14,31,9]),'BZ',[f([-18,40,8])]);pn('buzina.menos',f([-14,31,-9]),'BZ',[f([-18,40,-6])])}
  {const f=terra('terra_chassi',[958,742,30],[0,0,1],Yc,4,[.4,0,-.4,-.8].map(a=>a+Math.PI-.4),placa([[944,730],[972,730],[972,756],[944,756]],24,29,{ch:2}));[0,1,2,3].forEach(i=>pn('terra_chassi.t'+(i+1),f(i),'F1',[f(i,8),[962+i*2,702,44]]))}
  /* os dois conectores de 9 vias que sobem para o guidão, do lado esquerdo, abaixo da bateria */
  con('con_guidao_branco',[1004,660,-88],[-.35,1,0],{cima:Zc,mat:'branco',h:[1010,632,-78],c:[986,712,-98]});con('con_guidao_preto',[1026,664,-104],[-.35,1,0],{cima:Zc,h:[1026,634,-86],c:[996,716,-108]});
  tronco('con_guidao_branco.h','L1');tronco('con_guidao_preto.h','L1');
  /* setas da frente: a lente da tampa dianteira */
  for(const s of LD){const l=s>0?'dir':'esq',em=p=>[p[0],p[1],p[2]*s],[a,b,c]=CANTO.seta,P=(u,v)=>{/* u: ao longo da lente; v: da borda de cima à de baixo */const t=a.map((x,i)=>mix(x,b[i],u)),q=(1-u)**2,w=2*u*(1-u),z=u*u,m=a.map((x,i)=>q*x+w*(2*c[i]-.5*(a[i]+b[i]))+z*b[i]);return t.map((x,i)=>mix(x,m[i],v)+(i===2?4*Math.sin(v*Math.PI)*Math.sin(u*Math.PI):0))};
    const F=u=>v=>0;add('c_seta_diant_'+l,'ambar',grade((v,u)=>em(P(u,v)),8,20),40);
    const m=P(.5,.5),d=uni([-.75,-.2,-.6]),lp=soma(m,d,14);add('c_seta_diant_'+l+'__concha','preto_fosco',J(LD.map(()=>grade((v,u)=>{const e=v*2-1,q=P(u,v),k=Math.sin(Math.PI*u)*Math.sin(Math.PI*v);return em(soma(soma(q,[-1.5,0,-1.5]),d,30*Math.sqrt(k)))},8,20)).slice(0,1)),40);
    add('c_seta_diant_'+l+'__lampada','vidro',torno(em(lp),em(uni([.75,.2,.6])),[[6,-18],[6,-4],[8,2],[7,9],[0,12]],16),40);
    const t=em(soma(m,d,28)),S='SD'+l;ch.no(S,em(s>0?[1068,722,88]:[1034,722,84]));for(const [n,k] of [['mais',3],['terra',-3]])pn(`seta_diant_${l}.${n}`,[t[0],t[1]+k,t[2]],S,[[t[0]-8,t[1]+k-2,t[2]-4*s]]);
    if(s>0){con('con_seta_dir',[1068,690,78],[-.1,1,.1],{cima:Zc,mat:'leitoso',L:20,h:[1044,664,70],c:[1068,712,82]});tronco('con_seta_dir.h','F1')}
    else{con('con_seta_esq',[1050,696,-80],[-.1,1,-.1],{cima:Zc,L:20,h:[1048,672,-84],c:[1046,718,-82]});ch.no('SE',[966,734,-110]);tronco('con_seta_esq.h','SE',)}
    tronco(s>0?'con_seta_dir.c':'con_seta_esq.c',S)}
  /* ================= Guidão ================= */
  const H={H0:[950,752,-106],H1:[934,826,-74],H2:[930,884,-46],H3:[922,934,-34],PN:[902,972,-14],HE:[890,968,-96],HD:[886,964,84]};for(const k in H)ch.no(k,H[k]);
  tronco('con_guidao_branco.c','H0');tronco('con_guidao_preto.c','H0');tronco('SE','H0','H1','H2','H3','PN');tronco('PN','HE');tronco('PN','HD');
  const emE=(id,p,mat)=>{con(id,p,[-.75,0,-.66],{cima:Yc,mat,L:18,h:soma(p,[16,-4,16])});tronco(id+'.h','HE')};
  {const D=uni([-133,75,0].map((x,i)=>[-75,133,0][i])),e=eixos(uni([-75,133,0]),[1,0,0]),c=[846,1040,0],f=leva(c,e),bo=contorno([[62,0],[54,-34],[22,-78],[-14,-96],[-44,-58],[-56,0],[-44,58],[-14,96],[22,78],[54,34]],12);
    add('c_painel','preto_fosco',placa(bo,-22,2,{ch:5,passo:12}).move(q=>f([q[2],q[0],q[1]])),38);
    add('c_painel__mostrador','leitoso',placa(bo.map(q=>[q[0]*.86,q[1]*.86]),2,3.2,{ch:.4,passo:12}).move(q=>f([q[2],q[0],q[1]])),38);
    add('c_painel__velocimetro','preto_fosco',torno(f([3.4,2,22]),e[0],[[40,0],[42,0],[42,1.4],[40,1.4],[40,0]],40),30);
    add('c_painel__ponteiro','vermelho',J(caixa([6,14,34],[1.4,2.4,34],.3),torno([5,2,22],[1,0,0],[[0,3],[5,3],[5,0]],16)).move(f),38);
    add('c_medidor_combustivel','preto_fosco',torno(f([-24,-14,-46]),e[0],[[0,0],[17,0],[17,28],[19,28],[19,29.5],[0,29.5]],30),36);add('c_medidor_combustivel__ponteiro','ambar',J(caixa([7,-8,-46],[1.4,20,2.2],.3),torno([6.4,-16,-46],[1,0,0],[[0,2.4],[3.6,2.4],[3.6,0]],14)).move(f),38);
    ch.no('PI',f([-46,2,4]));tronco('PN','PI');
    const pinosDe=(id,l,u,s)=>l.forEach((n,i)=>pn(id+'.'+n,f([-34,u+(i?-2.2:2.2),s]),'PI',[f([-42,u*.8+(i?-2:2),s*.72])]));
    for(const [id,u,s,cor,l,p=''] of [['luz_injecao',32,50,'ambar',['mais','comando']],['luz_seta_esq',8,70,'verde',['mais','terra']],['luz_neutro',34,-42,'verde',['comando','mais']],['luz_farol_alto',12,-68,'azul',['mais','terra']],['luz_seta_dir',-12,-78,'verde',['mais','terra']],['luz_painel',40,8,'vidro',['mais','terra']],['luz_painel',-38,-2,'vidro',['mais2','terra2'],'__2']]){
      luz(id,f,e[0],u,s,cor,p);add('c_'+id+(p||'')+'__soquete','borracha',torno(f([-34,u,s]),e[0],[[0,0],[7,0],[7,12],[5,14]],16),40);pinosDe(id,l,u,s)}
    [['mais',5],['sinal',0],['terra',-5]].forEach(([n,k])=>pn('medidor_combustivel.'+n,f([-25,-14+k,-46]),'PI',[f([-40,-12+k,-34])]));
    emenda('PI',[['e_painel_pt',f([-40,14,14])],['e_painel_vd',f([-41,-10,18])],['e_painel_ac',f([-40,-6,-14])],['e_painel_lr',f([-41,10,30])],['e_painel_am',f([-41,22,-6])],['e_painel_az',f([-41,18,-24])],['e_painel_vcvm',f([-41,2,-30])]]);
    const rs=rele('rele_setas',[902,1010,-44],[-.35,-.9,0],[1,0,0],[30,30,24]);con('con_rele_setas',rs([24,0,0]),[.35,.9,0],{cima:[1,0,0],mat:'leitoso',L:16,h:[902,964,-40]});tronco('con_rele_setas.h','PN')}
  emE('con_comutador',[890,1010,-134],'leitoso');emE('con_int_setas',[886,990,-138],'vermelho');emE('con_int_buzina',[884,970,-136],'preto_fosco');
  /* teclas na tampa de trás do guidão */
  {const tecla=(id,y,z,cor,larg)=>{add('c_'+id,'preto_fosco',caixa([826,y,z],[24,15,26],2),38);add('c_'+id+'__tecla',cor,caixa([809,y,z],[9,9,larg],1.6),40)};
    tecla('comutador_farol',1006,-172,'prata',17);tecla('interruptor_setas',989,-172,'prata',17);tecla('interruptor_buzina',972,-172,'ambar',14);tecla('interruptor_partida',984,172,'ambar',15);
    /* cada interruptor tem o chicote dele até o conector */
    }
  con('con_int_partida',[888,972,136],[-.75,0,.66],{cima:Yc,mat:'leitoso',L:18,h:[904,966,118]});tronco('con_int_partida.h','HD');
  con('con_freio_diant',[894,1008,132],[-.3,0,1],{cima:Yc,mat:'borracha',L:20,h:[900,996,108],c:[888,1006,160]});tronco('con_freio_diant.h','HD');
  add('c_interruptor_freio_diant','preto_fosco',J(caixa([876,968,196],[24,11,15],1.6),cil([888,968,196],[894,968,197],2.4,8)),36);ch.no('FD',[872,992,182]);tronco('con_freio_diant.c','FD');pn('interruptor_freio_diant.entrada',[864,968,193],'FD',[[860,976,190]]);pn('interruptor_freio_diant.saida',[864,968,199],'FD',[[860,976,194]]);
  /* cabos curtos dos interruptores: vêm com eles, do conector até a tecla */
  add('c_comutador_farol__cabo','preto_fosco',tubo([[876,1010,-146],[862,1010,-160],[838,1006,-170]],3.4,{lados:8}),40);add('c_interruptor_setas__cabo','preto_fosco',tubo([[872,990,-150],[858,990,-162],[838,989,-170]],3.4,{lados:8}),40);add('c_interruptor_buzina__cabo','preto_fosco',tubo([[870,970,-148],[858,971,-160],[838,972,-170]],3.4,{lados:8}),40);add('c_interruptor_partida__cabo','preto_fosco',tubo([[874,973,148],[860,980,160],[838,984,170]],3.4,{lados:8}),40);
  /* farol: lente e refletor na tampa da frente */
  {const F=CANTO.farol,lado=trilho([F.l1,[946,1052,70],F.lc,[966,972,114],F.lb]),meio=trilho([F.l1,[975,1024,0],[1006,985,0],[1028,948,0],F.l3]);
    const P=(s,t)=>{const a=mix(-1,1,t),b=Math.abs(a),q=lado(s),m=meio(s);return [mix(m[0],q[0],b**2.4),mix(m[1],q[1],b*b),q[2]*Math.sin(a*1.3)/Math.sin(1.3)]};
    add('c_farol__lente','vidro',grade(P,18,34),60);const bb=[944,980,0],tr=(s,t)=>{const p=P(s,t),k=Math.min(1,4*s*(1-s))*(1-(2*t-1)**2);return [p[0]-4-62*Math.sqrt(k),mix(p[1],980,.35*k),p[2]*.97]};
    add('c_farol__refletor','cromado',grade(tr,18,34),40);add('c_farol','preto_fosco',torno([922,980,0],[1,0,0],[[0,0],[15,0],[22,4],[24,12],[24,16]],30),40);add('c_farol__lampada','vidro',torno(bb,[1,0,0],[[8,0],[8,20],[6,26],[0,28]],20),40);
    con('con_farol',[912,938,30],[.15,1,0],{cima:[1,0,0],mat:'branco',L:20,h:[912,914,14],c:[911,962,28]});tronco('con_farol.h','H3');
    [['alto',5,5],['baixo',5,-5],['terra',-5,0]].forEach(([n,y,z])=>pn('farol.'+n,[922,980+y,z],'con_farol.c',[[912,978+y,z+6]]))}
  /* ================= Módulo, relé de carga e diagnóstico, atrás do porta-objetos ================= */
  modulo('ecm',[246,606,111],[1,-.32,0],Zc);con('con_ecm',[303,588,111],[-1,.32,0],{cima:Zc,passo:3.7,L:24,h:[336,560,106]});tronco('con_ecm.h','A2');
  add('c_ecm__suporte','borracha',caixa([240,608,96],[40,50,8],2),36);
  rele('rele_carga',[152,614,112],[-1,.25,0],Yc,[26,30,24]);con('con_rele_carga',[175,608,112],[-1,.25,0],{cima:Yc,L:18,h:[196,582,107]});tronco('con_rele_carga.h','A4');
  add('c_dlc','vermelho',J(caixa([392,538,108],[24,20,22],2.5),caixa([407,538,108],[8,15,16],2)),36);con('con_dlc',[372,538,108],[1,0,0],{L:18,h:[350,530,107]});tronco('con_dlc.h','A2');
  /* ================= Motor: tudo sobe entre o motor de partida e o cilindro ================= */
  con('con_motor',[742,452,64],[-.1,-1,-.15],{cima:Zc,mat:'leitoso',h:[744,476,58],c:[738,428,54]});tronco('con_motor.h','F5');
  ch.no('MT',[596,398,-84]);ch.liga('con_motor.c','MT',[[734,412,40],[730,404,10],[728,404,-24],[724,412,-60],[704,432,-86],[660,432,-92],[620,416,-90]]);
  pn('alternador.carga',[600,372,-100],'MT',[[600,386,-96]]);pn('alternador.terra',[604,370,-100],'MT',[[604,386,-98]]);pn('sensor_ckp.sinal_a',[630,364,-104],'MT',[[620,384,-104]]);pn('sensor_ckp.sinal_b',[634,363,-103],'MT',[[624,386,-104]]);
  pn('interruptor_neutro.sinal',[570,342,-72],'MT',[[572,360,-80]]);
  con('con_o2',[668,452,66],[.1,-1,0],{cima:Zc,mat:'leitoso',L:20,h:[666,474,54],c:[672,428,72]});tronco('con_o2.h','F7');ch.no('O2',[806,250,82]);ch.liga('con_o2.c','O2',[[694,402,74],[730,372,70],[752,316,66],[764,270,74]]);pn('sensor_oxigenio.sinal',[824,256,72],'O2',[[818,250,78]]);
  {const f=bobina([566,482,0],[1,-.12,0],Zc);add('c_bobina__suporte','preto',J(caixa([570,464,0],[34,8,46],1)),36);pn('bobina.mais',f([-30,0,8]),'F8',[f([-42,2,16]),[528,474,34]]);pn('bobina.comando',f([-30,0,-8]),'F8',[f([-40,4,-2]),[522,478,24]]);
    const a=f([44,0,0]);ch.no('V0',[806,398,88]).no('V1',[656,494,34]);ch.liga('V1','V0',[[700,488,64],[742,470,84],[780,436,92]]);pn('bobina.alta',a,'V1',[f([56,0,0]),[632,488,18]]);pn('vela.terminal',[816,366,84],'V0',[[812,382,88]])}
  con('con_injetor',[754,440,-22],[.55,-.1,.75],{cima:Yc,L:18,h:[740,448,-42]});ch.liga('con_injetor.h','F5',[[728,470,-36],[732,506,-20],[742,518,0],[750,506,24]]);
  con('con_sensores',[806,432,56],[0,.1,-1],{cima:Yc,L:20,h:[802,440,80]});ch.liga('con_sensores.h','F4',[[802,460,82],[810,484,64]]);
  con('con_eot',[742,232,-46],[0,.1,1],{cima:Yc,L:20,h:[738,238,-74]});ch.liga('con_eot.h','F6',[[728,270,-86],[724,330,-86],[722,384,-80],[718,430,-62],[716,480,-38],[712,502,-12],[708,502,12]]);
  inclinacao([486,478,-36],[1,0,0],Yc);add('c_sensor_inclinacao__suporte','zinco',J(caixa([474,476,-36],[3,22,70],.6),caixa([474,464,-10],[3,14,50],.6)),36);con('con_inclinacao',[486,512,-36],[0,-1,0],{cima:[1,0,0],mat:'cinza',L:18,h:[486,530,-18]});ch.liga('con_inclinacao.h','F9',[[492,520,20],[498,494,48]]);
  /* freio de trás */
  con('con_freio_tras',[466,446,92],[-.15,-1,.1],{cima:Zc,mat:'leitoso',L:20,h:[474,468,82],c:[460,424,96]});tronco('con_freio_tras.h','F9');ch.no('FT',[456,406,97]);tronco('con_freio_tras.c','FT');
  freioTras([454,396,98],[462,236,100]);pn('interruptor_freio_tras.entrada',[452.6,396,98],'FT');pn('interruptor_freio_tras.saida',[455.6,396,98],'FT');
  /* bomba e nível, no tanque */
  {const c=[62,694,0],f=leva(c,eixos(Yc,[1,0,0]));add('c_bomba_combustivel','leitoso',J(torno(c,Yc,[[0,8],[30,8],[36,6],[36,0],[20,-2],[20,-66],[17,-70],[0,-70]],36),caixa([12,12,10],[14,20,26],2.5).move(f)),36);add('c_bomba_combustivel__anel','zinco',torno(c,Yc,[[32,5],[32,8],[42,8],[42,2]],36),36);
    add('c_bomba_combustivel__saida','preto_fosco',J(torno(f([6,-12,-10]),Yc,[[0,0],[9,0],[9,8],[0,8]],18),tubo([f([12,-12,-10]),f([14,-6,-26]),f([12,16,-46])],5,{lados:12})),40);
    add('c_sensor_nivel','cobre',J(caixa([-40,-22,6],[22,3,22],.8),tubo([[-42,-24,6],[-46,-52,10],[-54,-86,14]],1.4,{lados:6}),caixa([-56,-98,14],[16,34,24],4)).move(f),36);
    con('con_bomba',f([16,36,14]),[-.9,-.1,-.1],{L:22,cima:Yc,mat:'branco',h:[126,712,30],c:f([12,20,10])});ch.liga('con_bomba.h','A5',[[146,694,62],[140,654,90],[140,614,96]]);
    [['bomba_combustivel.mais',4,3],['bomba_combustivel.comando',4,-3],['sensor_nivel.sinal',-3,3],['sensor_nivel.terra',-3,-3]].forEach(([n,u,v])=>pn(n,f([9,8+u,6+v]),'con_bomba.c'))}
  /* ================= Traseira ================= */
  con('con_traseiro',[104,612,98],[-1,.24,-.06],{cima:Zc,mat:'leitoso',h:[130,602,98],c:[74,618,94]});tronco('con_traseiro.h','A5');tronco('con_traseiro.c','T1');
  {const La=trilho(CANTO.ponta),me=trilho(CANTO.pontaMeio),P=(s,t)=>{const a=mix(-1,1,t),b=Math.abs(a),q=La(s),m=me(s),k=b**2.4;return [mix(m[0],q[0],k),mix(m[1],q[1],k),a*q[2]]};
    add('c_lanterna','lente',grade(P,14,24),40);add('c_lanterna__fundo','preto_fosco',grade((s,t)=>{const p=P(s,t),k=Math.min(1,5*s*(1-s))*(1-(2*t-1)**2);return [p[0]+5+44*Math.sqrt(k),p[1]+8*k,p[2]*.95]},14,24),36);
    const b=[-176,716,0];add('c_lanterna__lampada','vidro',torno(b,[-1,-.1,0],[[7,-12],[7,2],[9,8],[9,16],[6,22],[0,24]],18),40);[['lanterna',5],['terra',0],['freio',-5]].forEach(([n,z])=>pn('lanterna.'+n,[-163,716,z],'T3',[[-150,708,z*1.2+8]]))}
  for(const s of LD){const l=s>0?'dir':'esq',Q=CANTO.setaTras.map(p=>[p[0],p[1],p[2]]),P=(a,b,k=0)=>{const q=[0,1,2].map(i=>mix(mix(Q[0][i],Q[1][i],b),mix(Q[3][i],Q[2][i],b),a));return [q[0],q[1],(q[2]+(3+k)*Math.sin(a*Math.PI)*Math.sin(b*Math.PI))*s]};
    add('c_seta_tras_'+l,'ambar',grade((a,b)=>P(a,b),8,14),40);add('c_seta_tras_'+l+'__concha','preto_fosco',grade((a,b)=>{const p=P(a,b,-26);return [p[0],p[1],p[2]-2*s]},8,14),40);
    const m=P(.5,.5),t=[m[0]+16,m[1]-2,m[2]-24*s];add('c_seta_tras_'+l+'__lampada','vidro',torno([m[0]+8,m[1],m[2]-16*s],uni([-.6,0,.8*s]),[[6,-8],[6,0],[7,5],[5,11],[0,13]],16),40);
    const no='ST'+l;ch.no(no,s>0?[-84,684,64]:[-90,688,-50]);if(s>0)tronco(no,'T2');else ch.liga(no,'T3',[[-104,676,-10]]);pn(`seta_tras_${l}.mais`,[t[0],t[1]+2.5,t[2]],no,[[t[0]+8,t[1],t[2]-6*s]]);pn(`seta_tras_${l}.terra`,[t[0],t[1]-2.5,t[2]],no,[[t[0]+8,t[1]-5,t[2]-6*s]])}
  /* ================= Peças que já existem no modelo do motor ================= */
  const mot=motor({estator:['c_alternador','cobre'],gerador_pulsos:['c_sensor_ckp','preto'],chicote_alternador:['c_alternador__saida','borracha'],motor_partida:['c_motor_partida','fundido'],vela:['c_vela','leitoso'],cachimbo:['c_vela__cachimbo','borracha'],sensor_oxigenio:['c_sensor_oxigenio','aco'],sensor_temperatura:['c_sensor_eot','aco'],interruptor_neutro:['c_interruptor_neutro','preto'],unidade_sensores:['c_unidade_sensores','preto'],injetor:['c_injetor','preto']});
  const gr=new Set(dados.fios.filter(f=>f.grosso).map(f=>f.id));
  return fecha(mot,f=>f.id==='f_cabo_vela'?3.5:gr.has(f.id)?3.1:1.1);
}
