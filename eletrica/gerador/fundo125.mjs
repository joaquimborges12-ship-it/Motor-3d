// A Biz 125 ES transparente atrás da parte elétrica: rodas, quadro, plásticos, banco, tanque e motor. É só cenário.
// Contornos: medidos nas fotos (foto125.mjs). O que fica debaixo dos plásticos: a olho, pelas figuras do manual (p. 1-21 a 1-29, 3-5, 6-9 e 16-7).
import {tubo,cil,torno,placa,caixa,grade,contorno,painel,Malha,mix,curva,soma,sub,uni} from '../../carenagens/gerador/geo.mjs';
import {S} from './foto125.mjs';
import {J,LD,TAU,roda,abreMotor} from './comum.mjs';
import {plasticos125} from './plasticos125.mjs';
/* Medidas: distância entre eixos e pneus do manual; virabrequim pelas fotos */
export const E=1261,YT=253,YD=271,VIRA=[650,290],M=(x,y,z=0)=>[VIRA[0]+x,VIRA[1]+y,z];
export const motor=abreMotor('motor-modelo-125.js',VIRA);
const Zd=[0,0,1];
export function fundo125(){
  const out=[],add=(id,mat,m,a)=>out.push(['f_'+id,mat,m,a]);
  roda(add,'tras',[0,YT,0],258,40,180,66,92);roda(add,'diant',[E,YD,0],276,30,219,64,84);
  /* ---------- Garfo, coluna e guidão ---------- */
  const g=(y,z)=>[1248-(y-YD)*.4986,y,z],col=h=>[1006-.4462*h,650+.8949*h,0],coluna=[-.4462,.8949,0];
  for(const s of LD){const n=s>0?'d':'e';
    add('garfo_'+n,'fundido_liso',J(tubo([g(222,92*s),g(250,92*s),g(420,92*s),g(476,92*s)],q=>q<.12?16:q>.86?22:19,{lados:18}),cil(g(465,92*s),g(622,92*s),13,16),cil([E,YD,70*s],[E,YD,112*s],14,18)),40);
    add('guarda_po_'+n,'borracha',tubo([g(456,92*s),g(468,92*s),g(488,92*s),g(496,92*s)],q=>q<.3?24:q<.75?23:16,{lados:20,passo:4}),36)}
  add('mesa','preto',J(cil(g(590,-104),g(590,104),17,16),cil(g(615,-102),g(615,102),12,16),cil(g(600,0),col(-10),22,18)),40);
  add('eixo_diant','zinco',cil([E,YD,-116],[E,YD,116],7.5,14));
  add('coluna','preto_brilho',torno(col(-4),coluna,[[0,0],[28,0],[28,14],[23,17],[23,142],[29,146],[29,162],[20,166],[15,168],[15,262],[0,262]],28),40);
  const bar=[[893,890,0],[885,920,30],[872,965,64],[862,985,100],[842,992,190],[806,990,290],[784,988,352]];
  add('guidao','preto_brilho',tubo([...[...bar].reverse().map(p=>[p[0],p[1],-p[2]]),...bar.slice(1)],11,{lados:14,passo:16}));
  for(const s of LD){const n=s>0?'d':'e',a=[828,991.5,232*s],b=[783,988,357*s];
    add('manopla_'+n,'borracha',J(cil(a,b,16.5,18),cil(soma(b,uni(sub(b,a)),-6),b,19,18)));
    if(s>0)add('manete_'+n,'polido',J(tubo([[866,980,204*s],[892,976,214*s],[902,970,262*s],[884,962,330*s],[876,960,356*s]],q=>q>.96?8:6,{lados:10}),caixa([866,982,206*s],[34,22,24],5)),40);
    /* espelho: concha oval, haste saindo da tampa do guidão */
    const e=[905,1152,290],fo=[-.35,0,.937],ns=[.937,0,.35],co=contorno([[78,10],[60,38],[18,48],[-32,42],[-66,14],[-68,-12],[-46,-36],[0,-46],[46,-38],[72,-16]],9),k=co.length,no=(a,b,c)=>[e[0]+fo[0]*a+ns[0]*c,e[1]+b,(e[2]+fo[2]*a+ns[2]*c)*s];
    add('espelho_'+n,'preto',J(tubo([[884,1018,160],[888,1060,168],[900,1100,200],[912,1135,238],[918,1146,258]].map(p=>[p[0],p[1],p[2]*s]),5,{lados:10,passo:8}),cil([884,1020,160*s],[886,1046,164*s],10,14),
      grade((u,v)=>{const q=co[Math.round(v*k)%k],r=Math.cos(u*Math.PI/2)**.55;return no(q[0]*r,q[1]*r,u?5+30*Math.sin(u*Math.PI/2):0)},9,k),grade((u,v)=>{const q=co[Math.round(v*k)%k];return no(q[0]*u*.95,q[1]*u*.95,-1)},1,k)),50)}
  /* ---------- Quadro ---------- */
  const viga=[[968,718,0],[942,640,0],[896,566,0],[832,508,0],[758,482,0],[700,462,0],[640,456,0],[570,440,0],[500,412,0],[455,365,0]],q=[tubo(viga,s=>mix(27,20,Math.min(1,s*1.5)),{lados:22,passo:30})];
  for(const s of LD)q.push(tubo([[550,436,18*s],[500,448,58*s],[430,482,76*s],[300,540,80*s],[160,586,82*s],[40,606,80*s],[-60,620,64*s],[-104,626,30*s],[-108,627,0]],12,{lados:14,passo:26}),
    tubo([[430,300,64*s],[400,370,72*s],[330,450,78*s],[230,540,82*s]],11,{lados:12,passo:30}),
    placa([[470,400],[500,330],[470,250],[420,240],[398,290],[420,370]],s>0?52:-58,s>0?58:-52,{passo:20,ch:2}),
    placa([[60,596],[100,600],[92,540],[80,532],[66,540]],s>0?92:-97,s>0?97:-92,{ch:1}));
  q.push(cil([423,283,-90],[423,283,90],14,18),cil([80,560,-108],[80,560,108],10,14),cil([300,540,-78],[300,540,78],9,12),tubo([[930,628,0],[960,600,0],[985,575,0]],9,{lados:10}));
  /* suporte da frente: segura bateria, regulador, relé e buzina */
  for(const s of LD)q.push(tubo([[952,680,24*s],[985,700,60*s],[1006,716,72*s],[1000,760,72*s]],5,{lados:8}));
  add('quadro','preto_brilho',J(q),40);
  /* ---------- Balança, amortecedores, corrente ---------- */
  add('balanca','preto',J(...LD.map(s=>tubo([[423,283,64*s],[330,276,74*s],[180,262,78*s],[-34,YT,78*s]],14,{lados:12,passo:40})),cil([350,276,-72],[350,276,72],13,14),cil([0,YT,-106],[0,YT,106],8,14)),40);
  for(const s of LD){const a=[80,560,116*s],b=[13,305,114*s],d=uni(sub(b,a)),mo=[],pa=uni([d[1],-d[0],0]);for(let i=0;i<=108;i++){const k=i/108,t=k*10*TAU,p=soma(a,d,26+k*150);mo.push(soma(soma(p,pa,20*Math.cos(t)),Zd,20*Math.sin(t)))}
    add('amortecedor_'+(s>0?'d':'e'),'preto',J(cil(a,soma(a,d,190),9,12),cil(soma(a,d,178),b,15,16),tubo(mo,4,{lados:6,passo:60}),cil(soma(a,Zd,-12),soma(a,Zd,12),13,16),cil(soma(b,Zd,-12),soma(b,Zd,12),12,16)),40)}
  add('capa_corrente','preto',J(placa([[470,372],[300,356],[120,330],[-20,318],[-66,300],[-60,284],[30,300],[200,318],[470,338]],-100,-80,{passo:14,ch:3})),40);
  add('corrente','inox',tubo([[545,325,-88],[300,318,-86],[0,312,-84],[-40,296,-84],[-58,253,-84],[-40,212,-84],[0,194,-84],[300,234,-86],[545,254,-88],[572,275,-88],[572,305,-88],[545,325,-88]],5.5,{lados:6,passo:40}));
  /* ---------- Escapamento, pedaleiras, cavalete ---------- */
  const la=curva([[150,535],[180,532],[300,554],[400,573],[500,586],[592,602]]),lb=curva([[150,603],[180,605],[300,615],[400,624],[500,631],[592,631]]),ex=(u,z=124)=>S(u,(la(u)+lb(u))/2,z),er=u=>(S(u,la(u),124)[1]-S(u,lb(u),124)[1])/2;
  add('escape','preto',J(tubo([M(172,-8,0),M(190,-34,2),M(188,-72,16),M(140,-108,52),M(60,-120,92),M(-60,-116,112),ex(592,120)],13,{lados:14,passo:22}),
    grade((s,t)=>{const u=mix(152,600,s),c=ex(Math.min(u,592),mix(126,120,s)),g=t*TAU,R=Math.max(14,er(Math.min(u,592)))-4;return [c[0]+R*Math.sin(g)*.13+(u>592?6:0),c[1]+R*Math.sin(g),c[2]+R*Math.cos(g)*.95]},40,26,{tampa:true})),40);
  {const lado=(u,v)=>{const c=ex(u),d=S(u,v,150)[1]-S(u,(la(u)+lb(u))/2,150)[1],R=er(u)+2;return [S(u,v,150)[0],c[1]+d,c[2]+Math.sqrt(Math.max(R*R*.08,R*R-d*d))*.95]};
   add('protetor_escape','cromado',painel({borda:[[182,531],[300,554],[400,573],[500,586],[588,601],[590,630],[500,630],[400,622],[320,612],[260,606],[230,592],[205,566]],furos:[],P:lado,h:9,dobra:2.4,mm:1.6,aba:5}),38);
   add('protetor_escape_parafusos','zinco',J([[290,573],[515,604]].map(([u,v])=>torno(lado(u,v),[0,0,1],[[11,-3],[11,1],[8,3],[5,3],[5,0],[0,0]],20))),36)}
  add('pedaleiras','preto',J(...LD.map(s=>J(tubo([[560,176,0],[570,182,96*s],[582,214,146*s],[584,250,168*s]],9,{lados:10}),cil([584,262,160*s],[584,266,250*s],16,16)))),40);
  add('pedal_freio','zinco',J(tubo([[452,214,100],[520,186,140],[640,184,150],[706,212,152],[722,246,152]],7,{lados:10}),caixa([724,256,152],[46,10,32],3)));
  add('cavalete','preto',J(tubo([[470,200,-92],[466,140,-120],[462,70,-170],[458,40,-196],[448,24,-220],[430,18,-262]],q=>q>.7?8:10,{lados:12}),caixa([470,212,-88],[36,30,28],3)));
  plasticos125(add);
  /* Tanque debaixo do banco e porta-objetos. O módulo e o relé ficam atrás do porta-objetos */
  {const top=curva([[-92,694],[-40,700],[60,692],[150,664],[186,640]]),bx=curva([[-92,640],[-40,622],[60,612],[150,600],[186,612]]),w=x=>72*Math.min(1,Math.sqrt(Math.max(0,Math.min(x+94,188-x))/26)),p=k=>Math.sign(k)*Math.abs(k)**.45;
   add('tanque','preto_brilho',J(grade((s,t)=>{const x=mix(-92,186,s),a=t*TAU,c=Math.cos(a),n=Math.sin(a);return [x,mix(bx(x),top(x),.5+.5*p(n)),w(x)*p(c)]},30,28,{tampa:true}),cil([-28,692,0],[-30,722,0],32,28)),46);
   const T=curva([[236,664],[340,648],[450,620],[560,590]]),B=curva([[236,566],[300,545],[400,532],[500,536],[560,560]]),v=x=>mix(74,86,Math.min(1,(x-236)/90))*(x>500?1-(x-500)/60*.3:1);
   add('porta_objetos','preto_fosco',grade((s,t)=>{const x=mix(238,558,s),a=mix(0,Math.PI,t),c=Math.cos(a),n=Math.sin(a);return [x,mix(T(x),B(x),Math.abs(n)**.4),v(x)*p(c)]},26,26,{tampa:true}),40);
   add('filtro_ar','preto_fosco',J(caixa([905,505,0],[92,118,120],14),tubo([M(190,140,0),[858,452,0],[872,470,0]],20,{lados:16})),40)}
  /* Bandeja da bateria */
  add('caixa_bateria','preto_fosco',J(caixa([1062,651,0],[84,4,124],1),caixa([1022,676,0],[4,54,124],1),...LD.map(s=>caixa([1062,672,62*s],[84,44,3],1))),40);
  /* ---------- Motor ---------- */
  const o='fundido',m={};for(const k of ['carcaca_dir','carcaca_esq','tampa_dir','tampa_esq','cilindro','cabecote'])m[k]=['f_motor_'+k,o];
  for(const k of ['coletor','corpo_acelerador','borboleta','suporte_cabo_acel','tampa_filtro','protetor_eot','rotor','eixo_kick'])m[k]=['f_motor_'+k,'aco'];
  Object.assign(m,{pedal:['f_motor_pedal','zinco'],pedal_partida:['f_motor_pedal_partida','zinco'],tampa_pinhao:['f_motor_tampa_pinhao','preto'],tampa_lateral:['f_motor_tampa_lateral','aco'],medidor_oleo:['f_motor_medidor_oleo','borracha']});
  return {pecas:out,motor:motor(m)};
}
