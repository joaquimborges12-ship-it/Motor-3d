// Freio dianteiro da ESDD com CBS: pinça de três êmbolos, disco, cilindro mestre e as duas mangueiras.
// Divisão das peças: desenho 22-56 do suplemento. Formas de fora: fotos 22-50, 22-53 e 22-55. Folgas de dentro: aproximadas.
import {tubo,cil,torno,placa,caixa,contorno,chapa,circulo,parafuso,allen,soma,sub,uni,mix,grade} from '../../carenagens/gerador/geo.mjs';
import {TAU,Zd,Ze,J,anel,CD,DZ,F,er,es,Q,naQ,lm,naLm,dg,olhal,sangrador,tampaSangrador,oring,pistaGasta} from './comum.mjs';
import {pastilha} from './pastilha.mjs';
/* Lugar do pino, do pino-guia de cima e dos êmbolos: saem do contorno real das pastilhas (garfo no guia, olhal no pino) */
export const EMB=[[102.6,-26.7],[106.2,0],[102.6,26.7]],PINO=[124.4,24.5],GUIA1=[67,20],GUIA2=[120.6,-51.3],FIXA=[[89.6,-72],[59.6,43]];
const men=es.map(x=>-x);
export function freioDianteiro({forma='cbs',meio=1}={}){
  const out=[],add=(id,mat,m,a)=>out.push(['r_'+id,mat,m,a]),polar=(r,g)=>[CD[0]+r*Math.cos(g),CD[1]+r*Math.sin(g)];
  /* ---------- Disco: cinco parafusos e dez braços, como na foto do suplemento ---------- */
  const furos=(n=10)=>{const l=[];for(let i=0;i<n;i++)for(const [r,o] of [[113,0],[103,.3],[92.5,.62]])l.push(circulo(...polar(r,(i+o)/n*TAU),3.4,14));return l};
  add('disco_diant','disco',chapa(circulo(CD[0],CD[1],120,140),[circulo(CD[0],CD[1],85,110),...furos()],DZ-2,DZ+2),30);
  {const m=J(chapa(circulo(CD[0],CD[1],120,140),[circulo(CD[0],CD[1],116.5,130)],DZ-2,DZ+2),chapa(circulo(CD[0],CD[1],88.6,110),[circulo(CD[0],CD[1],85,110)],DZ-2,DZ+2));
    m.junta(pistaGasta(CD,88.6,116.5,furos(),DZ));
    add('disco_diant__gasta','disco',m,38)}
  const jan=[];for(let i=0;i<10;i++){const g=(i+.5)/10*TAU,b=[],p=(r,a)=>[...polar(r,g+a)];const h=i%2?.2:.235;for(let k=0;k<=8;k++)b.push(p(80,mix(-h,h,k/8)));for(let k=1;k<4;k++)b.push(p(mix(80,46,k/4),mix(h,.1,k/4)));for(let k=0;k<=4;k++)b.push(p(46,mix(.1,-.1,k/4)));for(let k=1;k<4;k++)b.push(p(mix(46,80,k/4),mix(-.1,-h,k/4)));jan.push(b)}
  const gp=i=>(i+.5)/5*TAU+.31;
  add('miolo_disco_diant','preto',chapa(circulo(CD[0],CD[1],85.1,110),[circulo(CD[0],CD[1],22,44),...jan,...Array.from({length:5},(_,i)=>circulo(...polar(33,gp(i)),3.3,14))],DZ-1.9,DZ+1.9),30);
  add('paraf_disco_diant','zinco',J(Array.from({length:5},(_,i)=>J(parafuso([...polar(33,gp(i)),DZ-2.2],Ze,5,5),cil([...polar(33,gp(i)),DZ-3],[...polar(33,gp(i)),DZ+15],3,12)))),34);
  /* ---------- Pinça ---------- */
  {const fora=contorno([[84,-40],[94,-45],[114,-44],[127,-40],[136,-31],[138,-16],[138,20],[136,33],[129,42],[114,46],[95,46],[86,40],[83,14],[83,-16]],4),cam=EMB.map(([r,q])=>circulo(r,q,12.1,40)),pf=circulo(...PINO,3.6,16);
    const m=J(naQ(chapa(fora,[...cam,pf],-88,-67.5)),naQ(placa(fora,-93,-87,{ch:3})));
    /* fundo de cada cilindro, a tampa comprida em degrau e a saliência de cima */
    for(const [r,q] of EMB)m.junta(naQ(torno([r,q,0],Ze,[[12.1,87.9],[0,87.9]],36)));
    m.junta(naQ(placa(contorno([[84,-33],[89,-40],[103,-40],[109,-33],[111,0],[109,32],[104,42],[89,42],[84,34]],4),-97,-91,{ch:2.4}))).junta(naQ(placa(contorno([[88,-29],[92,-35],[101,-35],[105,-29],[107,0],[105,28],[101,36],[92,36],[88,30]],4),-101.5,-96,{ch:3})));
    m.junta(torno(Q(102.5,-35,-91),men,[[8.6,-8],[8.6,12],[7.8,14],[4.4,14.5],[4.4,7],[0,7]],28));
    /* entradas das duas mangueiras e, entre elas, o assento do segundo sangrador (fotos 22-48 e 22-55) */
    for(const q of BANJO)m.junta(torno(Q(121,q,-86),EIXO,[[12.5,-8],[11.4,0],[11,9],[10,11],[4,11]],32));
    m.junta(torno(Q(121,(BANJO[0]+BANJO[1])/2,-88),EIXO,[[9.4,-8],[7.6,2],[7.6,10],[6.4,12],[0,12]],26));
    /* orelha dos pinos-guia */
    m.junta(naQ(chapa(contorno([[84,8],[84,32],[70,31],[58,26],[58,14],[70,8]],4),[circulo(...GUIA1,7,24)],-86,-78)));
    m.junta(naQ(placa(contorno([[100,-40],[104,-52],[112,-62],[122,-64],[131,-58],[133,-48],[130,-34],[110,-32]],4),-95,-83,{ch:2}))).junta(naQ(torno([...GUIA2,0],Ze,[[6.4,78],[10.6,78],[11.2,79],[11.2,99],[10,101],[6.4,101]],32)));
    /* ponte por cima do disco: perfil com as duas faixas altas, o rebaixo e a mesa do meio, como na foto de cima */
    const perfil=(l,a,b,ch)=>m.junta(naQ(placa([...l.map(p=>[...p,1])],a,b,{ch,passo:1e4})));
    perfil([[131.6,-37],[134,-37],[138,-31],[138.6,14],[138,33],[133,43],[128,44],[128,36],[131.6,34]],-84,-34,2);
    perfil([[134,15],[139.4,13.5],[141.4,16],[141.4,30],[139,33],[134,34]],-80,-34,1.4);
    perfil([[134,-36],[137.6,-35],[140.4,-31],[140.4,-23],[138,-20.5],[134,-20]],-80,-34,1.4);
    m.junta(naQ(placa([[-46,-13],[-46,4],[-49,7],[-76,7],[-82,2],[-85,-1],[-85,-9],[-82,-12],[-76,-16],[-49,-16]],136,143,{ch:1,passo:3}).move(([z,q,h])=>[h,q,z])));
    /* parede do lado da roda com os três dedos, na altura dos êmbolos, e o furo cego */
    const dedo=[[133,-37],[138,-30],[138.6,0],[138,33],[132,43],[122,46],[106,45],[90,41],[86,39]];
    for(const [i,[r,q]] of [...EMB].reverse().entries()){for(let k=0;k<=10;k++){const g=mix(TAU/4,-TAU/4,k/10);dedo.push([r+2+10.2*Math.cos(g),q+10.2*Math.sin(g)])}const p=r-13;dedo.push(...(i<2?[[p,q-11.6],[p-1,q-13.4],[p,q-15.2]]:[[p,q-12.4]]))}
    dedo.push([88,-41],[104,-44],[122,-42]);m.junta(naQ(chapa(contorno(dedo,2.5),[pf],-43.2,-34.8))).junta(naQ(placa(contorno([[112.5,-34],[122,-37],[134,-34],[136.6,-20],[137,18],[134.6,34],[122,41],[113,38],[118,24],[121,0],[118,-22]],3),-36,-32.6,{ch:1.6})));
    if(meio<1){const [r,q]=EMB[1];m.junta(naQ(torno([r,q,0],Ze,[[12.1*meio,87.9],[12.1*meio,67.5],[12.4,67.5],[12.4,87.9],[12.1*meio,87.9]],40)))}/* na Titan 150 o êmbolo do meio é menor */
    add('pinca_diant','fundido',m,34)}
  const sg=[['',Q(102.5,-49.5,-91),men],['2',soma(Q(121,(BANJO[0]+BANJO[1])/2,-88),EIXO,12),EIXO]];
  for(const [n,o,d] of sg){add('sangrador'+n,'zinco',sangrador(o,d));add('tampa_sangrador'+n,'borracha',tampaSangrador(o,d))}
  EMB.forEach(([r,q],i)=>{const o=Q(r,q,0),n=i+1,k=i===1?meio:1,torno1=(o,d,p,l)=>torno(o,d,p.map(([a,b])=>[a*k,b]),l);
    add('embolo_pinca'+n,'inox',torno1(o,Ze,[[8.6,65],[8.6,83],[0,83],[0,86.6],[10.6,86.6],[11.31,85.8],[11.31,64.5],[10.8,63.9],[9,63.9],[8.6,65]],48),30);
    add('vedador_embolo'+n,'borracha',torno1(o,Ze,[[11.35,78.6],[13,78.6],[13,80.8],[11.35,80.8],[11.35,78.6]],48));
    add('guarda_po_embolo'+n,'borracha',torno1(o,Ze,[[11.35,69.4],[13,69.4],[13,71.6],[12.3,71.6],[12,70.6],[11.35,70.6],[11.35,69.4]],48))});
  /* Mola das pastilhas: chapinha dobrada debaixo da ponte */
  add('mola_pastilha','inox',J(naQ(placa(contorno([[-24,-68],[24,-68],[24,-58],[10,-56],[10,-52],[24,-50],[24,-40],[-24,-40],[-24,-50],[-10,-52],[-10,-56],[-24,-58]],3).map(p=>[...p]),0,.7,{ch:.2}).move(([q,z,h])=>[126-h-.004*q*q,q*.72-3,z]))),30);
  add('pino_pastilha','inox',J(naQ(torno([...PINO,0],Ze,[[0,31],[2.4,31],[3.2,33],[3.2,84],[4.2,85],[4.2,94],[5,94],[5,95]],20)),naQ(torno([...PINO,0],Ze,[[6,95],[6,100],[5,101],[0,101]],6))),34);
  add('anel_pino_pastilha','borracha',naQ(oring([...PINO,-86],Zd,3.3,.8,24)));
  add('coifa_pinca','borracha',J(naQ(torno([...GUIA1,0],Ze,[[4.2,73],[8.4,73],[8.4,76],[7,77],[7,87],[8.8,88],[8.8,92],[6.5,95],[0,95.6]],28)),naQ(torno([...GUIA2,0],Ze,[[4.2,73.6],[8,73.6],[8.2,76],[6.4,77.4],[6.4,99],[7.6,100.4],[7.2,103],[4,104.4],[0,104.4]],28))));
  /* Suporte: chapa presa na canela por dois parafusos, com os dois pinos onde a pinça corre */
  add('suporte_pinca','zinco',J(naQ(chapa(contorno([[80,-82],[96,-82],[110,-73],[125,-64],[131,-55],[128,-46.6],[114,-46.6],[98,-48],[84,-44],[75,-32],[74,4],[76,18],[74,34],[72,46],[66,54],[54,54],[49,44],[53,30],[57,14],[62,-14],[68,-46],[72,-68]],4),FIXA.map(p=>circulo(...p,4.3,20)),-72,-66)),
    naQ(torno([...GUIA2,0],Ze,[[2.6,41],[2.6,39.4],[5,39.4],[5.8,40.2],[5.8,66],[0,66]],32)),...[[GUIA1,91],[GUIA2,99]].map(([p,z])=>naQ(torno([...p,0],Ze,[[7,64],[7,66],[7,73],[4,74],[4,z],[3,z+1],[0,z+1]],24)))),36);
  add('paraf_pinca_diant','zinco',J(FIXA.map(([r,q])=>J(parafuso(Q(r,q,-91),Ze,6.5,7),cil(Q(r,q,-91),Q(r,q,-62),4,16)))),34);
  /* Pastilhas: as duas são diferentes. A de fora termina em ponta, a de dentro em garfo, que abraça o guia de cima */
  for(const [n,id,f] of [['1',forma+'_ponta',([x,y,z])=>Q(PINO[0]+y,PINO[1]-x,-63.9+z)],['2',forma+'_garfo',([x,y,z])=>Q(PINO[0]+y,PINO[1]+x,-44.1-z)]]){const p=pastilha(id);
    add('pastilha_chapa'+n,'preto',p.chapa.move(f),30);add('pastilha_massa'+n,'pastilha',p.lona.move(f),30);add('pastilha_massa'+n+'__gasta','pastilha',p.gasta.move(f),30)}
  /* ---------- Mangueiras: a do manete e a do pedal (CBS) ---------- */
  const o1=soma(Q(121,BANJO[0],-86),EIXO,16.4),o2=soma(Q(121,BANJO[1],-86),EIXO,16.4),sobe=uni(soma(soma([0,0,0],men,.85),[er[0]*.7,er[1]*.7,.72],.5)),s2=uni(soma(soma([0,0,0],men,.7),[er[0]*.7,er[1]*.7,.72],.7));
  const mz=lm([16,4,-32]),p1=soma(o1,sobe,36),p2=soma(o2,s2,36);
  const cam1=[p1,F(505,-66,-112),F(420,-54,-122),F(330,-42,-126),F(150,-34,-130),F(20,-14,-134),[1004,1085,-126],[1006,1172,-84],[1004,1212,-10],[985,1204,80],[945,1170,150],soma(mz,[28,22,-2])];
  const cam2=[p2,F(520,-90,-110),F(425,-68,-122),F(330,-55,-126),F(150,-47,-130),F(20,-27,-134),[991,1088,-126],[994,1182,-84],[992,1224,-10],[973,1216,80],[932,1182,146],[887,1150,160],[874,1105,134],[902,1050,96],[930,980,60],[932,905,46],[912,862,44]];
  add('flexivel_diant','borracha',tubo(cam1,5.2,{lados:12}),70);
  add('flexivel_ponta','zinco',J(olhal(o1,EIXO,sobe,24),olhal(mz,dg.map(x=>-x),[1,.85,0],20)),34);
  add('flexivel_cbs','borracha',tubo(cam2,5.2,{lados:12}),70);
  add('flexivel_cbs_ponta','zinco',J(olhal(o2,EIXO,s2,24),cil([916,868,44],[904,850,44],7,16)),34);
  /* parafusos ocos com as duas arruelas de cada um */
  const oco=(o,d)=>J(torno(soma(o,d,-13),d,[[0,0],[4.4,0],[4.8,1],[4.8,19]],20),parafuso(soma(o,d,7),d,6,7)),arr=(o,d)=>J([-6,6].map(k=>anel(soma(o,d,k),d,5.2,8,-.8,.8,.2,28)));
  add('paraf_oco_diant','zinco',J(oco(o1,EIXO),oco(o2,EIXO)),34);add('arruela_oco_diant','polido',J(arr(o1,EIXO),arr(o2,EIXO)));
  add('paraf_oco_mestre','zinco',oco(mz,dg.map(x=>-x)),34);add('arruela_oco_mestre','polido',arr(mz,dg.map(x=>-x)));
  /* ---------- Cilindro mestre no guidão ---------- */
  const eixoM=soma([0,0,0],dg,-1),em=z=>lm([26,-6,z]);
  {const cx=[[2,8,1],[46,2,1],[50,31,1],[0,31,1]];
    add('cilindro_mestre','preto',J(naLm(placa(contorno([[4,-17],[17,-12],[17,12],[2,17],[11.6,0]],4),-13,13,{ch:1.6})),torno(em(28),eixoM,[[0,48],[5.6,48],[5.6,-6],[10,-6],[11,-4],[11,52],[9.5,55],[0,55]],32),
      naLm(caixa([31,3,2],[24,8,56],2)),naLm(placa(contorno([[28,-16],[48,-19],[50,-1],[30,-1]],5),-3,11,{ch:2})),
      naLm(placa(cx,-34,-31,{ch:.8})),naLm(placa(cx,27,30,{ch:.8})),naLm(placa([[2,8,1],[46,2,1],[46.4,6,1],[1.8,12,1]],-32,28,{ch:.6})),naLm(placa([[46,2,1],[50,31,1],[46.6,31,1],[42.8,3,1]],-34,30,{ch:.8})),naLm(placa([[2,8,1],[5.2,8,1],[3.4,31,1],[0,31,1]],-34,30,{ch:.8}))),34)}
  add('suporte_mestre','preto',naLm(placa(contorno([[-17,-15],[3,-17.4],[-11.6,0],[1,17.4],[-15,14]],3),-11,11,{ch:1.6})),36);
  add('paraf_suporte_mestre','zinco',J([15,-15].map(y=>parafuso(lm([-15,y*.86,0]),[-1,0,0],5,6))));
  add('visor_mestre','cristal',J(torno(lm([.6,19,8]),[-1,-.06,0],[[8,-2],[8,1],[6.6,1.8],[0,2]],28)));
  add('diafragma_mestre','borracha',J(naLm(caixa([25,31.8,-2],[48,1.8,62],.5)),naLm(caixa([25,27,-2],[26,8,38],2))));
  add('placa_diafragma_mestre','leitoso',naLm(caixa([25,33.4,-2],[49,1.4,63],.4)));
  add('tampa_mestre','plastico',naLm(placa([[-2,34.2,1],[52,34.2,1],[51.4,39,1],[-1.4,39,1]],-36,32,{ch:1.6})),36);
  add('paraf_mestre','zinco',J([-26,22].map(z=>J(allen(lm([25,39,z]),[0,1,0],3.4),cil(lm([25,39,z]),lm([25,24,z]),2,10)))));
  add('embolo_mestre','aco_escovado',torno(em(0),dg,[[0,-6],[3,-6],[3,-3.4],[5.3,-3.4],[5.3,-1],[3.4,0],[3.4,11],[5.3,12],[5.3,14],[3.6,14],[3.6,17],[5.3,17],[5.3,25],[4,26],[4,33],[2.6,34.6],[0,35]],32),30);
  add('copo_mestre','borracha',J(...[[-7.2,-3.4],[14,17]].map(([a,b])=>torno(em(0),dg,[[3.1,b],[5,b],[5.45,b-1],[5.55,a-.4],[4.8,a],[3.6,b-1.4],[3.1,b-1.4],[3.1,b]],32))));
  {const l=[];for(let i=0;i<=140;i++){const k=i/140,g=k*6*TAU,r=mix(4.6,3.3,k),x=uni([dg[2],0,-dg[0]]);l.push(soma(soma(soma(em(mix(-19,-7,k)),x,r*Math.cos(g)),[0,1,0],r*Math.sin(g)),dg,0))}add('mola_mestre','mola_aco',tubo(l,.55,{lados:6,passo:60}),60)}
  add('trava_mestre','aco_escuro',torno(em(0),dg,[[4.3,26.2],[5.9,26.2],[5.9,27.2],[4.3,27.2],[4.3,26.2]],28));
  add('coifa_mestre','borracha',torno(em(0),dg,[[5.8,27.6],[8.4,27.6],[8.6,29],[6.6,30],[7.4,31.4],[5.4,32.4],[6,33.4],[4.1,34]],28));
  return {pecas:out,EIXO,cam1:[o1,...cam1,mz],cam2:[o2,...cam2],o1,o2,mz,em};
}
/* os parafusos ocos saem para trás e para fora */
const EIXO=uni([er[0]*.72,er[1]*.72,-.7]);
/* altura das duas conexões na pinça: a de cima é a do manete */
const BANJO=[-31,9];
