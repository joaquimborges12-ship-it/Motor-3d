// Freios da Biz 125. Frente a tambor (KS e ES): o tambor de 130 da Titan KS, mais para dentro. Frente a disco: na esquerda, com a pinça da Titan virada no espelho.
// Trás: o tambor de 110 com vareta da Pop. Lugar da pinça, do braço e dos cabos: fotos das motos de 2008, 2010 e 2025; ordem das peças: manual de 2009, 15-2 a 15-24.
import {chapa,circulo,tubo,cil,torno,placa,contorno,parafuso,allen,soma,sub,uni} from '../../carenagens/gerador/geo.mjs';
import {J,olhal,dg,linhaDoMeio,lm,Zd} from './comum.mjs';
import {freiosPop} from './freios-pop.mjs';
import {freiosTitanKS} from './tambor-dianteiro-titan.mjs';
import {freiosTitan150} from './titan150-freios.mjs';
import {LZ} from './resto-biz.mjs';
import {freioDianteiro,GUIA1,GUIA2} from './freio-dianteiro.mjs';
import {CD as CB,er,es} from './comum.mjs';
const r1=p=>p.map(x=>Math.round(x*10)/10),G=Math.PI/180,polar=(D,r,q,a)=>[D[0]+Math.cos(a)*r-Math.sin(a)*q,D[1]+Math.sin(a)*r+Math.cos(a)*q];
/* pedal: alavanca de aço que passa por baixo do motor, com a sapata ranhurada na frente do estribo direito */
const PED=[457,140],ZV=100,pedal={pivo:PED,ponta:z=>[tubo([[457,140,z+20],[500,137,z+24],[600,137,z+34],[672,138,z+40],[694,144,z+42],[702,160,z+42],[708,200,z+42]],7.5,{lados:18,passo:6}),placa(contorno([[690,204],[694,212],[735,216],[738,208],[720,198],[698,198]],4),z+20,z+76,{ch:2.5}),...Array.from({length:4},(_,i)=>placa([[698+i*9,211.6+i*.9,1],[702+i*9,212+i*.9,1],[702+i*9,216+i*.9,1],[698+i*9,215.6+i*.9,1]],z+24,z+72,{ch:.6}))]};
const CABO=[[1130,218,-66],[1064,268,-84],[1024,352,-88],[1006,470,-78],[992,590,-66],[968,700,-52],[936,790,-24],[908,860,30],[890,915,95],[876,960,150]],VELOC=[[1088,259,-66],[1050,278,-73],[1022,322,-80],[1008,400,-83],[996,520,-76],[980,640,-64],[950,750,-50],[916,840,-30],[886,920,-14],[868,980,-6]];
const NAO=/_diant|cabo_|engrenagem_veloc|arruela_veloc|retentor_espelho|^r_(cubo|tambor)_/;
export function tras(c){const p=freiosPop({D:c.D,T:c.T,maos:{pivo:[884,985,205],entra:[890,975,197]},cabo:CABO,pedal,vareta:[446,182,ZV-48],fendas:true});
  return {...p,pecas:p.pecas.filter(([id])=>!NAO.test(id))}}
/* tambor na frente */
export function freiosBizTambor({D,T}){
  const t=tras({D,T}),maos={pivo:[884,985,205],entra:[888,972,196]},f=freiosTitanKS({D,T,F:(x,y)=>[x,y],fixa:[[D[0]-60,D[1]+50],[D[0]-60,D[1]-50]],maos,caminho:[...CABO,[874,966,176]],veloc:VELOC,des:-17,pino:[84,-74],bat:[-40,-70]});
  const fr=f.pecas.filter(([id])=>/_diant(\d|_|$)|cabo_|veloc|retentor_espelho/.test(id)&&!/cubo|cbs|vareta/.test(id)),freio={dianteiro:f.freioD,traseiro:t.freio.traseiro,manete:f.manete,pedal:t.freio.pedal};
  return {pecas:[...fr,...t.pecas],td:f.td,tt:t.tt,caminho:f.caminho,freio,tamborD:true}}
/* cilindro mestre da Biz: reservatório estreito e alto, que sai por uma abertura na capa do guidão, ao lado do pé do espelho (foto da peça 45510-KSS-951 e do painel da "+" de 2006). leva() põe o quadro do punho no lugar da moto */
const RZ=-41;
function mestreBiz(leva,alto,rx=0){const o=[],n=m=>m.move(p=>leva(lm(p))),add=(id,mat,m,a=34)=>o.push(['r_'+id,mat,m,a]),
  ret=(a,b,c,d,r=7)=>[[b-r,d-r,0],[a+r,d-r,1],[a+r,c+r,2],[b-r,c+r,3]].flatMap(([x,z,q])=>Array.from({length:6},(_,i)=>[x+r*Math.cos((q+i/5)*Math.PI/2),z+r*Math.sin((q+i/5)*Math.PI/2)])),
  deita=(pts,y0,y1,ch)=>placa(pts.map(([x,z])=>[x,-z]).reverse(),y0,y1,{ch}).move(([x,z,y])=>[x,y,-z]);
  const furo=torno([26,-6,0],[0,0,1],[[0,-44],[5.6,-44],[5.6,33],[9.6,33],[11,31.6],[11,-56.6],[9.6,-58],[0,-58]].reverse(),32);
  add('cilindro_mestre','preto',n(J(placa(contorno([[4,-17],[17,-12],[17,12],[2,17],[11.6,0]],4),-15,11,{ch:1.6}),furo,...(rx?[deita(ret(8,27,RZ-25,RZ+25),-4,14,1.6),deita(ret(13+rx,46+rx,RZ-25,RZ+25),12,alto,1.6)]:[deita(ret(13,46,RZ-25,RZ+25),-4,alto,1.6)]),placa(contorno([[28,-16],[48,-19],[50,-1],[30,-1]],5),-3,11,{ch:2}),torno([19,6,-9],[0,1,0],rx?[[0,-8],[8,-8],[8,6],[7,7],[0,7]]:[[0,-8],[9,-8],[9,24],[8,25],[5,25],[5,12],[0,12]],28))),30);
  /* o parafuso oco entra na ponta de dentro do cilindro */
  add('arruela_oco_mestre','polido',n(J(...[-59.6,-72.4].map(z=>torno([26,-6,z],[0,0,1],[[5,-.8],[8.6,-.8],[8.6,.8],[5,.8],[5,-.8]],32)))));
  add('paraf_oco_mestre','zinco',n(J(parafuso([26,-6,-73.4],[0,0,-1],6,7),cil([26,-6,-73],[26,-6,-48],4.6,20))));
  add('visor_mestre','cristal',n(torno([13+rx,alto-24,RZ],[-1,0,0],[[9,-2],[9,1],[7.4,1.8],[0,2]],28)));
  add('diafragma_mestre','borracha',n(J(deita(ret(15+rx,44+rx,RZ-23,RZ+23),alto-.4,alto+.6,.3),deita(ret(18+rx,41+rx,RZ-20,RZ+20),alto-9,alto+.4,2))));
  add('placa_diafragma_mestre','leitoso',n(deita(ret(15+rx,44+rx,RZ-23,RZ+23),alto+.7,alto+1.6,.3)));
  add('tampa_mestre','plastico',n(deita(ret(12.4+rx,46.6+rx,RZ-25.6,RZ+25.6),alto+.2,alto+6,1.8)),36);
  add('paraf_mestre','zinco',n(J(...[RZ-19,RZ+19].map(z=>J(allen([29.5+rx,alto+5.2,z],[0,1,0],3),cil([29.5+rx,alto+5,z],[29.5+rx,alto-8,z],2,10))))));
  add('suporte_mestre','preto',n(placa(contorno([[-17,-15],[3,-17.4],[-11.6,0],[1,17.4],[-15,14]],3),-13,9,{ch:1.6})),36);
  add('paraf_suporte_mestre','zinco',n(J(...[15,-15].map(y=>parafuso([-15,y*.86,-2],[-1,0,0],5,6)))));
  return o}
/* disco na frente. O desenho da Titan é feito na direita: z vira 17 - z. BOLT: os dois parafusos da pinça, a partir do eixo */
export const ANGP=176,BOLT=[[-90,56],[-80,-46]];
const espelho=m=>{m.move(([x,y,z])=>[x,y,17-z]);m.t=m.t.map(([a,b,c])=>[a,c,b]);return m},V=p=>[p[0],p[1],17-p[2]];
const LOCAL=/^r_(pinca_diant|sangrador2?|tampa_sangrador2?|embolo_pinca\d|vedador_embolo\d|guarda_po_embolo\d|mola_pastilha|pino_pastilha|anel_pino_pastilha|coifa_pinca|pastilha_.*|paraf_oco_diant|arruela_oco_diant|suporte_pinca|paraf_pinca_diant|(miolo_)?disco_diant(__gasta)?|paraf_disco_diant)$/;
const GUIDAO=/_mestre$|^r_(manete_freio|pivo_manete_d)$/,MEU=/^r_(cilindro|suporte|paraf_suporte|visor|diafragma|placa_diafragma|tampa|paraf|paraf_oco|arruela_oco)_mestre$/;
export function freiosBizDisco({D,T,DG=[-12,-55,8],alto=46,rx=0,corManete='preto_brilho'}){
  const t=tras({D,T}),a=ANGP*G,Dp=[D[0]-10*Math.cos(a),D[1]-10*Math.sin(a),0],f=freiosTitan150({D:Dp,T,F:(x,y)=>[x,y],fixa:BOLT.map(b=>[D[0]+b[0],D[1]+b[1]]),ang:ANGP,emb:[[104,-15.5,13.5],[104,14.5,13.5]],forma:'sem',lona:6,chapaP:3.8}),out=[],k=110/120;
  /* miolo do disco: oito janelas inclinadas, como no disco da foto */
  const TAU=Math.PI*2,pb=f.pecas.find(p=>p[0]==='r_paraf_disco_diant')[2].v,nb=pb.length/5,ga=Math.atan2(...[1,0].map(e=>{let s=0;for(let i=0;i<nb;i++)s+=pb[i][e]-Dp[e];return s})),pol=(r,a)=>[D[0]+r*Math.cos(a),D[1]+r*Math.sin(a)];
  const janela=g=>contorno([[73,-.27],[74,-.1],[73,.09],[67,.2],[57,.25],[50,.27],[49,.15],[54,.02],[60,-.15],[67,-.29]].map(([r,a])=>pol(r,g+a)),2.2);
  for(let [id,mat,m,x] of f.pecas){
    if(id==='r_miolo_disco_diant'){let a=1e9,b=-1e9;for(const p of m.v){a=Math.min(a,p[2]);b=Math.max(b,p[2])}out.push([id,mat,espelho(chapa(circulo(D[0],D[1],78,100),[circulo(D[0],D[1],27,48),...Array.from({length:5},(_,i)=>circulo(...pol(39*k,ga+i/5*TAU),3.9,16)),...Array.from({length:8},(_,i)=>janela(ga+.42+i/8*TAU))],a,b)),x]);continue}
    if(id==='r_paraf_disco_diant'){/* sextavado com flange, manual 13-16 */
      const zp=17-Math.max(...f.pecas.find(p=>p[0]==='r_miolo_disco_diant')[2].v.map(p=>p[2]));out.push([id,mat,J(...Array.from({length:5},(_,i)=>{const p=pol(39*k,ga+i/5*TAU);return J(parafuso([...p,zp],[0,0,-1],5.2,5.6),cil([...p,zp],[...p,zp+22],3.8,14))})),34]);continue}
    if(/disco_diant/.test(id)){m.move(p=>[D[0]+(p[0]-Dp[0])*k,D[1]+(p[1]-Dp[1])*k,p[2]]);out.push([id,mat,espelho(m),x])}
    else if(LOCAL.test(id))out.push([id,mat,espelho(m),x]);else if(GUIDAO.test(id)&&!MEU.test(id))out.push([id,id==='r_manete_freio'?corManete:mat,m.move(p=>soma(p,DG)),x])}

  /* mangueira: sobe por trás da bengala esquerda e passa para o cilindro, no punho direito */
  const ob=V(f.linhas.c1.at(-1)),ex=uni([f.ex[0],f.ex[1],-f.ex[2]]),leva=p=>soma(soma(p,f.OFF),DG),mz=leva(lm([26,-6,-66])),s1=(()=>{const u=[-.2,1,-.05],q=u.reduce((s,x,i)=>s+x*ex[i],0);return uni(soma(u,ex,-q))})(),c1=[soma(ob,s1,34),[1108,418,-84],[1076,500,-78],[1036,600,-66],[992,706,-50],[952,800,-24],[926,868,20],[924,910,70],[916,938,104],soma(mz,[11,-20,0],1)],add=(id,mat,m,x=34)=>out.push(['r_'+id,mat,m,x]);
  out.push(...mestreBiz(leva,alto,rx));add('flexivel_diant','borracha',tubo(c1,4.8,{lados:12}),70);add('flexivel_ponta','zinco',J(olhal(ob,ex,s1,24),olhal(mz,dg.map(x=>-x),[.55,-1,0],20)));
  add('presilha_mangueira','borracha',J([1,3].map(i=>{const d=uni([0,1,2].map(q=>c1[i+1][q]-c1[i-1][q]));return cil(soma(c1[i],d,-9),soma(c1[i],d,9),8,18)})),40);
  const manda=l=>l.map(b=>({...b,pontos:b.pontos.map(p=>r1(V(p)))}));
  return {...f,pecas:[...out,...t.pecas],tt:t.tt,mz,ex,linhas:{c1:[mz,...[...c1].reverse(),ob]},dentroPinca:manda(f.dentroPinca),K:(r,q,z)=>V(f.K(r,q,z)),DG,pinosG:{...f.pinos,pivo:r1(soma(f.pinos.pivo,DG))},freio:t.freio,freioT:t.freio.traseiro,pedal:t.freio.pedal,tamborD:false}}

/* 2018 a 2024: freio combinado. A pinça de três êmbolos é da família da Bros 160 e já nasce na esquerda. Orelhas da canela medidas na foto da canela solta de 2018 a 2020; ângulo, na foto da Honda de 2023.
   As duas mangueiras entram por trás. A do pedal some dentro da carenagem: não há foto do cilindro dela, então ele não foi desenhado */
export const BOLTC=[[-124.7,73],[-53.7,-40]];
export function freiosBizCBS({D,T,DG=[-30,-55,2],alto=66,rx=-34}){
  const d=freiosBizDisco({D,T,DG,alto,rx}),a=184*G,e1=[Math.cos(a),Math.sin(a),0],e2=[-e1[1],e1[0],0],Dp=soma(D,e1,-10),dz=15,out=[],add=(id,mat,m,x=34)=>out.push(['r_'+id,mat,m,x]),
    K=(r,q,z)=>[Dp[0]+e1[0]*r+e2[0]*q,Dp[1]+e1[1]*r+e2[1]*q,z+dz],X=p=>{const x=p[0]-CB[0],y=p[1]-CB[1];return K(x*er[0]+y*er[1],x*es[0]+y*es[1],p[2])},dir=v=>{const r=v[0]*er[0]+v[1]*er[1],q=v[0]*es[0]+v[1]*es[1];return uni([e1[0]*r+e2[0]*q,e1[1]*r+e2[1]*q,v[2]])},naK=m=>m.move(p=>K(...p));
  const B=freioDianteiro({forma:'cbs'}),PIN=/^r_(pinca_diant|sangrador2?|tampa_sangrador2?|embolo_pinca\d|vedador_embolo\d|guarda_po_embolo\d|mola_pastilha|pino_pastilha|anel_pino_pastilha|coifa_pinca|pastilha_.*|paraf_oco_diant|arruela_oco_diant|suporte_pinca|paraf_pinca_diant)$/,FORA=/^r_(flexivel_diant|flexivel_ponta|presilha_mangueira)$/;
  for(const p of d.pecas)if(!PIN.test(p[0])&&!FORA.test(p[0]))out.push(p);
  for(const [id,mat,m,x] of B.pecas)if(PIN.test(id)&&!/suporte_pinca|paraf_pinca/.test(id))out.push([id,mat,m.move(X),x]);
  const [f1,f2]=BOLTC.map(([x,y])=>{const v=[D[0]+x-Dp[0],D[1]+y-Dp[1]];return [v[0]*e1[0]+v[1]*e1[1],v[0]*e2[0]+v[1]*e2[1]]}),c=([x,y],l)=>l.map(([a,b])=>[x+a,y+b]);
  add('suporte_pinca','fundido_liso',J(naK(chapa(contorno([...c(f1,[[-10,-6],[-2,-11],[8,-8],[11,2]]),[135,-62],[132,-51],[126,-45],[112,-46],[96,-44],[86,-36],[80,-20],[78,6],[78,26],...c(f2,[[9,6],[3,11],[-6,10],[-11,2],[-9,-8]]),[59,8],[63,-14],[73,-38],[92,-58]],4),[circulo(...f1,4.3,20),circulo(...f2,4.3,20)],-72,-66)),
    naK(torno([...GUIA2,0],[0,0,-1],[[2.6,41],[2.6,39.4],[5,39.4],[5.8,40.2],[5.8,66],[0,66]],32)),...[[GUIA1,91],[GUIA2,99]].map(([p,z])=>naK(torno([...p,0],[0,0,-1],[[7,64],[7,66],[7,73],[4,74],[4,z],[3,z+1],[0,z+1]],24)))),36);
  add('paraf_pinca_diant','zinco',J([f1,f2].map(([r,q])=>J(parafuso(K(r,q,-92.6),[0,0,-1],6.5,7),cil(K(r,q,-93),K(r,q,-62),4,16)))),34);
  /* mangueiras: saem para trás e sobem juntas por trás da bengala */
  const ex=dir(B.EIXO),o1=X(B.o1),o2=X(B.o2),mz=d.mz,so=k=>{const u=[-.55+k,1,.12],q=u.reduce((s,x,i)=>s+x*ex[i],0);return uni(soma(u,ex,-q))},s1=so(0),s2=so(-.12),
    c1=[soma(o1,s1,34),[1078,420,-82],[1050,500,-76],[1022,600,-66],[986,706,-50],[938,800,-24],[902,862,16],[892,904,66],[890,940,100],soma(mz,[11,-20,0],1)],c2=[soma(o2,s2,34),[1062,412,-80],[1033,500,-75],[1003,600,-64],[966,690,-48],[930,752,-36],[896,800,-28]];
  add('flexivel_diant','borracha',tubo(c1,5,{lados:12}),70);add('flexivel_ponta','zinco',J(olhal(o1,ex,s1,24),olhal(mz,dg.map(x=>-x),[.55,-1,0],20)));
  add('flexivel_cbs','borracha',tubo(c2,5,{lados:12}),70);add('flexivel_cbs_ponta','zinco',olhal(o2,ex,s2,24));
  add('presilha_mangueira','borracha',J([1,2].map(i=>J([c1,c2].map(l=>{const u=uni([0,1,2].map(q=>l[i+1][q]-l[i-1][q]));return cil(soma(l[i],u,-8),soma(l[i],u,8),8,18)}),cil(c1[i],c2[i],5,12)))),40);
  return {...d,pecas:out,mz,ex,K:(r,q,z)=>K(r,q,-39-dz-10),linhas:{c1:[mz,...[...c1].reverse(),o1],c2:[...[...c2].reverse(),o2]},dentroPinca:[],cbs:true}}
