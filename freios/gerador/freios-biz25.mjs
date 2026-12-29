// Freios da Biz 125 de 2025 e 2026, sem pedal: a alavanca esquerda freia as duas rodas. ES: tambor na frente com dois cabos. EX: disco com pinça preta de um êmbolo. Trás: tambor de 130 mm por cabo.
// Formas: fotos da Honda das motos de 2025 e da pastilha original. Não há manual de serviços: por dentro é aproximado, e o divisor do freio combinado não foi desenhado, porque não há foto dele.
import {chapa,circulo,tubo,cil,torno,placa,contorno,parafuso,soma,sub,uni} from '../../carenagens/gerador/geo.mjs';
import {TAU,J,Zd,olhal,dg,linhaDoMeio,lm,pistaGasta} from './comum.mjs';
import {freiosPop} from './freios-pop.mjs';
import {freiosTitanKS} from './tambor-dianteiro-titan.mjs';
import {freiosBizDisco} from './freios-biz.mjs';
import {tambor,certo,giro} from './tambor.mjs';
import {mola} from './titan-freios.mjs';
import {pinca,quadro} from './titan25-freios.mjs';
const G=Math.PI/180,K=65/55,r1=p=>p.map(x=>Math.round(x*10)/10),X=[1,0,0];
const PINO=[-78,-92],LIM=[17,-105],PARA=[45,-58];/* pino do braço, furo do limitador e batente do cabo, a partir do eixo de trás */
export const EIXO_M=[892,990,188];/* eixo dos manetes nas Carenagens, lado direito */
/* tambor de 130 na traseira, puxado por cabo */
export function tras25({D,T}){
  const out=[],add=(id,mat,m,a=34)=>out.push(['r_'+id,mat,m,a]);
  const tt=tambor({centro:[0,0,0],s:1,id:'tras',a:190,hw:55,wCentro:62,garfo:-9,pino:PINO.map(x=>x/K),graus:10.2,seta:98,orelha:LIM.map(x=>x/K)}),poe=p=>[T[0]+p[0]*K,T[1]+p[1]*K,p[2]];
  const pr=[T[0]+PINO[0],T[1]+PINO[1],tt.wp],bc=[T[0]+PARA[0],T[1]+PARA[1],tt.wp],x=uni(sub(pr,bc));
  for(const [id,mat,m,a] of tt.pecas){m.move(poe);if(id==='r_espelho_freio_tras')m.junta(placa(contorno([[PARA[0]-9,PARA[1]-13],[PARA[0]+9,PARA[1]-11],[PARA[0]+10,PARA[1]+12],[PARA[0]-8,PARA[1]+10]],3).map(([a,b])=>[T[0]+a,T[1]+b]),38,tt.wp+7,{ch:2})).junta(torno(soma(bc,x,-9),x,[[3.4,0],[7.4,0],[8.2,.8],[8.2,17.2],[7.4,18],[3.4,18],[3.4,0]],32));out.push([id,mat,m,a])}
  /* braço limitador preto com dois rasgos, e as peças dele: as da Pop, noutro lugar */
  for(const p of freiosPop({D,T,maos:{pivo:[0,0,0],entra:[884,985,205]},cabo:[[1130,218,-66],[876,960,150]],pedal:{pivo:[457,140],ponta:()=>[]},vareta:[446,182,52],fendas:true,limita:LIM,lb:14}).pecas)if(/limitador$/.test(p[0]))out.push([p[0],p[0]==='r_braco_limitador'?'preto':p[1],p[2],p[3]]);
  /* cabo: ponta com rosca atrás, porca de regulagem, mola e a capa que segue por baixo da balança */
  add('ponta_cabo_tras','aco_escovado',J(cil(soma(bc,x,-10),soma(pr,x,-34),1.3,10),cil(soma(pr,x,-36),soma(pr,x,30),2.9,16),...Array.from({length:13},(_,i)=>torno(soma(pr,x,7+i*1.8),x,[[2.7,0],[3.25,.9],[2.7,1.8]],14))),40);
  add('mola_cabo_tras','zinco',mola(soma(bc,x,11),soma(pr,x,-9),5,.95,16),60);
  {const o=soma(pr,x,6.4),n=[-x[1],x[0],0],m=certo(torno(o,x,[[3.1,0],[7.2,0],[7.4,.6],[7.4,8.6],[6,10],[3.1,10],[3.1,0]],28));for(const s of [-1,1])m.junta(placa(contorno([[2,5.4],[9,6],[12,9],[12,14],[9,15],[2,11]],3),-2,2,{ch:.8}).move(([a,b,c])=>[o[0]+x[0]*a+n[0]*s*b,o[1]+x[1]*a+n[1]*s*b,o[2]+c]));add('porca_regulagem_tras','zinco',m)}
  add('terminal_cabo_tras','zinco',torno(soma(bc,x,-9.8),x.map(k=>-k),[[1.5,0],[6.4,0],[6.8,.6],[6.8,7],[5.6,8],[5.6,26],[1.5,26],[1.5,0]],28));
  const l=[soma(bc,x,-32),[T[0]+130,T[1]-24,tt.wp+2],[230,240,64],[330,250,66],[410,268,62],[470,318,48],[520,384,30]];add('cabo_tras','borracha',tubo(l,4.4,{lados:14,passo:6}),60);
  const r=Math.hypot(PINO[0]-tt.cam[0]*K,PINO[1]-tt.cam[1]*K),anda=r*Math.sin(10.2*G),mov={...tt.mov,came:{...tt.mov.came,pivo:r1(poe(tt.mov.came.pivo))},sapatas:tt.mov.sapatas.map(s=>({...s,pivo:r1(poe(s.pivo))}))};
  return {pecas:out,tt:{...tt,cam:tt.cam.map(v=>v*K)},mov,caminhoT:linhaDoMeio([soma(pr,x,-2),bc,...l]),cabo:{malhas:['r_ponta_cabo_tras','r_porca_regulagem_tras','r_pino_conexao_tras'],anda:x.map(k=>+(-anda*k).toFixed(2))}}}
/* cabo do manete esquerdo: do suporte até sumir dentro da capa do guidão. dir=true: o da ES, no manete direito, segue até a roda */
export const CE=[[874,966,-176],[872,956,-150],[882,915,-105],[892,872,-66],[896,826,-40]];
const caboEsq=add=>{const f=[874,966,-176],p=[888,972,-196],d=uni(sub(p,f));add('terminal_cabo_esquerdo','zinco',J(torno(f,d,[[0,-14],[5.6,-14],[6,-13],[6,0],[4.4,1.4],[4.4,12],[0,12]],26),torno(soma(f,d,4),d,[[4.4,0],[8,0],[8,5],[4.4,5]],6)));
  add('cabo_esquerdo','borracha',tubo(CE,4.2,{lados:14,passo:6}),60)};
const esquerda=(t,frente)=>({malhas:['r_manete_e'],pivo:[EIXO_M[0],EIXO_M[1],-EIXO_M[2]],eixo:[0,1,0],graus:12,cabo:t.cabo,...(frente?{haste:frente}:{})});
export function freiosBiz25ES({D,T}){
  const t=tras25({D,T}),CABO=[[1130,218,-66],[1064,268,-84],[1024,352,-88],[1006,470,-78],[992,590,-66],[968,700,-52],[936,790,-24],[908,860,30],[890,915,95],[876,960,150]],DOIS=[[1128,192,-66],[1056,244,-88],[1012,340,-96],[992,470,-88],[976,590,-76],[950,700,-62],[922,770,-46],[896,812,-34]];
  const f=freiosTitanKS({D,T,F:(x,y)=>[x,y],fixa:[[D[0]-60,D[1]+50],[D[0]-60,D[1]-50]],maos:{pivo:EIXO_M,entra:[888,972,196]},caminho:[...CABO,[874,966,176]],veloc:[],des:-17,pino:[84,-74],bat:[-40,-70],semVeloc:true,dois:DOIS});
  const fr=f.pecas.filter(([id])=>/_diant(\d|_|$)|cabo_|retentor_espelho/.test(id)&&!/^r_(cubo|flexivel)|vareta/.test(id)),add=(id,mat,m,a=34)=>fr.push(['r_'+id,mat,m,a]);caboEsq(add);
  return {pecas:[...fr,...t.pecas],td:f.td,tt:t.tt,caminho:f.caminho,caminho2:f.cabo2.caminho,caminhoT:t.caminhoT,tamborD:true,freioT:t.mov,freio:{dianteiro:f.freioD,traseiro:t.mov,manete:{...f.manete,pivo:EIXO_M},esquerda:esquerda(t,{malhas:f.cabo2.malhas,anda:f.cabo2.anda})}}}
/* ---------- EX ---------- */
export const BOLT25=[[-92,57],[-67,-43]];
export function freiosBiz25EX({D,T,DG=[-30,-55,2],alto=40,rx=-34}){
  const d=freiosBizDisco({D,T,DG,alto,rx}),t=tras25({D,T}),ZD=-39,out=[],add=(id,mat,m,x=34)=>out.push(['r_'+id,mat,m,x]),vz=m=>{m.move(([x,y,z])=>[x,y,-z]);m.t=m.t.map(([a,b,c])=>[a,c,b]);return m};
  for(const p of d.pecas)if(/_mestre$/.test(p[0]))out.push(p);
  /* a pinça é desenhada na direita e virada no espelho */
  const A=quadro(D,179*G,-ZD),{K:Kd,V,na}=A,g1=[64,20],g2=[110,-40],pin=[112,34],N={pinca:'pinca_diant',embolo:'embolo_pinca1',vedador:'vedador_embolo1',guarda_po:'guarda_po_embolo1',mola:'mola_pastilha',pino:'pino_pastilha',anel_pino:'anel_pino_pastilha',coifa:'coifa_pinca',sangrador:'sangrador',tampa_sangrador:'tampa_sangrador',paraf_oco:'paraf_oco_diant',arruela_oco:'arruela_oco_diant'};
  const c=pinca(A,{emb:[[92,.5,17]],pin,g1,g2,rd:110,lona:6.2,chapa:3.2,fundo:39,forma:'kvb',saida:[.72,.1,.66],banjo:[113,10,27],dSang:[.45,-.62,.62],sang:[112,-24,34],barril:[g2,26,58],coifa:[[g1,19,46],[g2,18.6,29]]});
  for(const [id,mat,m,a] of c.P)add(N[id]||'pastilha_'+id,mat,vz(m),a);
  const [f1,f2]=BOLT25.map(([x,y])=>A.de([D[0]+x,D[1]+y]));
  add('suporte_pinca','preto',vz(J(na(chapa(contorno([[f1[0]-10,f1[1]+3],[f1[0]-8,f1[1]-9],[f1[0]+4,f1[1]-11],[104,-51],[115,-50],[121,-40],[115,-31],[100,-30],[86,-26],[78,-14],[75,4],[75,16],[f2[0]+10,f2[1]-2],[f2[0]+9,f2[1]+9],[f2[0]-2,f2[1]+11],[f2[0]-11,f2[1]+4],[54,24],[56,8],[62,-12],[72,-32]],4),[circulo(...f1,4.3,20),circulo(...f2,4.3,20)],12,18)),...[f1,f2].map(p=>na(torno([...p,0],Zd,[[4.3,17.6],[8.6,17.6],[8.6,21],[4.3,21],[4.3,17.6]],26))),
    na(torno([...g2,0],Zd,[[2.6,-12.6],[2.6,-13.8],[5,-13.8],[5.8,-13],[5.8,12.4],[0,12.4]],32)),...[[g1,42],[g2,52]].map(([p,z])=>na(torno([...p,0],Zd,[[7,10.4],[7,12.4],[7,19],[4,20],[4,z],[3,z+1],[0,z+1]],24))))),36);
  add('paraf_pinca_diant','zinco',vz(J([f1,f2].map(([r,q])=>J(parafuso(Kd(r,q,38.4),Zd,6.5,7),cil(Kd(r,q,38.4),Kd(r,q,8),4,16))))));
  /* disco inteiro de aço claro: pista com duas fileiras de furos e o meio com rasgos curvos. Forma: foto da moto de 2025 */
  const pol=(r,a)=>[D[0]+r*Math.cos(a),D[1]+r*Math.sin(a)],furos=()=>Array.from({length:14},(_,i)=>[[101,0],[90,.5]].map(([r,k])=>circulo(...pol(r,(i+k)/14*TAU),3.6,14))).flat(),R0=77;
  add('disco_diant','disco',chapa(circulo(D[0],D[1],110,140),[circulo(D[0],D[1],R0,110),...furos()],ZD-2,ZD+2),30);
  add('disco_diant__gasta','disco',pistaGasta([D[0],D[1]],R0,110,furos(),ZD),30);
  const rasgo=g=>{const e=[],n=8,m=k=>[55+17*k,g+.34*k*k],w=3.1;for(let i=0;i<=n;i++){const [r,a]=m(i/n);e.push([r,a])}const o=(s,i)=>{const [r,a]=e[i];return pol(r,a+s*w/r)};return contorno([...e.map((_,i)=>o(1,i)).reverse().reverse(),...e.map((_,i)=>o(-1,i)).reverse()],1.6)};
  add('miolo_disco_diant','disco',chapa(circulo(D[0],D[1],R0,110),[circulo(D[0],D[1],27,48),...Array.from({length:5},(_,i)=>circulo(...pol(39*110/120,i/5*TAU+.2),3.9,16)),...Array.from({length:12},(_,i)=>rasgo(i/12*TAU))],ZD-2,ZD+2),30);
  add('paraf_disco_diant','zinco',J(Array.from({length:5},(_,i)=>{const p=pol(39*110/120,i/5*TAU+.2);return J(parafuso([...p,ZD-2],[0,0,-1],5.2,5.6),cil([...p,ZD-2],[...p,ZD+20],3.8,14))})));
  /* mangueira única: sobe por trás da bengala esquerda e passa para o punho direito */
  const v=p=>[p[0],p[1],-p[2]],ob=v(c.ob),ex=v(c.ex),mz=d.mz,s1=(()=>{const u=[-.05,1,.05],q=u.reduce((s,x,i)=>s+x*ex[i],0);return uni(soma(u,ex,-q))})(),c1=[soma(ob,s1,34),[1112,428,-84],[1078,504,-80],[1038,600,-66],[996,706,-50],[946,800,-24],[908,862,16],[894,904,66],[890,940,100],soma(mz,[11,-20,0],1)];
  add('flexivel_diant','borracha',tubo(c1,5,{lados:12}),70);add('flexivel_ponta','zinco',J(olhal(ob,ex,s1,24),olhal(mz,dg.map(x=>-x),[.55,-1,0],20)));
  add('presilha_mangueira','borracha',J([1,3].map(i=>{const u=uni([0,1,2].map(q=>c1[i+1][q]-c1[i-1][q]));return cil(soma(c1[i],u,-9),soma(c1[i],u,9),8,18)})),40);caboEsq(add);
  const K3=(r,q,w)=>v(Kd(r,q,w));
  return {...d,pecas:[...out,...t.pecas],tt:t.tt,mz,ex,linhas:{c1:[mz,...[...c1].reverse(),ob]},caminhoT:t.caminhoT,dentroPinca:[],umEmbolo:true,K:()=>K3(104,-6,5),freioT:t.mov,esquerda:esquerda(t),pinosG:{...d.pinosG,pivo:EIXO_M},tamborD:false}}
