// Relação, garfo, direção, balança, amortecedores e rodas de liga da CG 160 Titan. Por fora, as medidas da área Carenagens e as fotos; por dentro, aproximado.
import {tubo,cil,torno,placa,chapa,contorno,circulo,parafuso,allen,soma,sub,uni,mix} from '../../carenagens/gerador/geo.mjs';
import {TAU,LD,Zd,Ze,J,anel,oring} from './comum.mjs';
import {fabrica} from './relacao.mjs';
import {direcao} from './direcao.mjs';
import {certo,giro} from './tambor.mjs';
import {fatia} from './pneu-fatia.mjs';
import {doisAmortecedores} from './resto-pop.mjs';
import {rodasRaio} from './rodas-raio.mjs';
import {rolamento,bocas,ROLT,TAM} from './rolamentos.mjs';
import {coroa125,coroa09,limitador,articulacao125} from './traseira-125.mjs';
import {face,dens,ANG} from './corte.mjs';
/* Titan 125: pneu da frente mais fino, com o eixo 8 mm mais baixo na linha do garfo */
const E125=/^cg125(?!-fan-2009)/.test(process.argv[2]||'');
export const D=E125?[1318.6,299,0]:[1315,306,0],T=[0,303,0];
/* garfo: t desce pela bengala a partir da mesa de cima, o vai para a frente */
const fa=[985,932],fb=[1312,300];
export const fd=uni([fb[0]-fa[0],fb[1]-fa[1],0]),fn=[-fd[1],fd[0],0],cima=[-fd[0],-fd[1],0],T1=382;
export const F=(t,o=0,z=0)=>[fa[0]+fd[0]*t+fn[0]*o,fa[1]+fd[1]*t+fn[1]*o,z];
export const FIXA=[[573,-27],[656,-41]];/* orelhas da canela onde a pinça prende, de cima e de baixo, tiradas da foto oficial */
export const PNEUS={diant:{R:306,w:41,aro:240,passo:34,k:.8,largo:6.5,fundo:-6,alto:6,barra:2.6,grosso:7},tras:{R:303,w:51,aro:240,passo:36,k:.95,largo:7.5,fundo:-6,alto:6.4,barra:2.8,grosso:7}};
const ab=p=>[p[0],p[1]];
/* perfil do aro de liga sem câmara, fechado: [raio, z] */
export const ARO=l=>[[236,-l+3],[240,-l+1.5],[240,-l-.6],[237,-l-1.2],[231,-l+1],[226,-l+5],[224,-l+10],[221,-l+15],[219,-9],[217,0],[219,9],[221,l-15],[224,l-10],[226,l-5],[231,l-1],[237,l+1.2],[240,l+.6],[240,l-1.5],[236,l-3],[231,l-6],[229,l-11],[226,l-15],[223.6,9],[222,0],[223.6,-9],[226,-l+15],[229,-l+11],[231,-l+6]];
/* cinco raios que se abrem em dois logo depois do cubo; visto do lado direito, o segundo ramo abre no sentido contrário ao relógio */
export function raiosY(c,giroG,r0,zc=0){const m=J(),G=Math.PI/180,li=(l,r)=>{let i=1;while(i<l.length-1&&l[i][0]<r)i++;const [a,b]=[l[i-1],l[i]],t=Math.max(0,Math.min(1,(r-a[0])/(b[0]-a[0])));return mix(a[1],b[1],t)};
  const A=[[40,3],[90,.6],[150,-2],[222,-5]],Aw=[[40,17],[70,13.5],[105,8.6],[150,6.4],[198,6.6],[212,9],[219,15],[222,20]],B=[[40,5],[80,7],[110,11.4],[150,15.6],[200,19.4],[222,20.4]],Bw=[[40,16],[70,12.5],[105,8],[150,5.8],[198,6],[212,9],[219,15],[222,20]];
  const p=(r,a,off)=>{const g=a*G+off/r;return [r*Math.cos(g),r*Math.sin(g)]},sobe=[r0,70,90,105,130,155,180,198,208,215,220,223];
  const forma=(f=0)=>[...sobe.map(r=>p(r,li(A,r),-li(Aw,r)+f)),...[...sobe].reverse().filter(r=>r>120).map(r=>p(r,li(A,r),li(Aw,r)-f)),p(112+f,5.2,-2.4),p(109+f,5.4,0),p(112+f,5.8,2),...sobe.filter(r=>r>120).map(r=>p(r,li(B,r),-li(Bw,r)+f)),...[...sobe].reverse().map(r=>p(r,li(B,r),li(Bw,r)-f))];
  for(let i=0;i<5;i++){const g=(giroG+72*i)*G,cg=Math.cos(g),sg=Math.sin(g);
    m.junta(certo(placa(contorno(forma(),4),-13,13,{ch:3.4,passo:6})).move(([x,y,z])=>{const r=Math.hypot(x,y),k=r<120?mix(1.35,.95,Math.max(0,(r-50)/70)):mix(.95,.86,(r-120)/100);return [c[0]+x*cg-y*sg,c[1]+x*sg+y*cg,z*k+zc]}))}
  return m}
/* 2025 e 2026: cinco pares de raios em V, que se juntam perto do cubo; giro medido nas fotos retas, visto do lado direito */
export function raiosV(c,giroG,r0,zc=0){const m=J(),G=Math.PI/180,li=(l,r)=>{let i=1;while(i<l.length-1&&l[i][0]<r)i++;const [a,b]=[l[i-1],l[i]],t=Math.max(0,Math.min(1,(r-a[0])/(b[0]-a[0])));return mix(a[1],b[1],t)};
  const A=[[40,32],[62,30.4],[90,28.4],[120,27.2],[150,25.6],[180,23.4],[205,22.4],[222,22]],W=[[40,11],[62,8.6],[90,6.6],[120,6],[150,6.2],[180,6.8],[200,8.4],[212,11],[219,15],[222,18]];
  const p=(r,g,off)=>{const a=g*G+off/r;return [r*Math.cos(a),r*Math.sin(a)]},sobe=[r0,62,76,90,105,120,140,160,180,198,208,215,220,223],de=sobe.filter(r=>r>76);
  /* metade de baixo e a de cima, espelhadas em volta de 34 graus */
  const forma=[...sobe.map(r=>p(r,li(A,r),-li(W,r))),...[...de].reverse().map(r=>p(r,li(A,r),li(W,r))),p(76,32.4,0),p(73,34,0),p(76,35.6,0),...de.map(r=>p(r,68-li(A,r),-li(W,r))),...[...sobe].reverse().map(r=>p(r,68-li(A,r),li(W,r)))];
  for(let i=0;i<5;i++){const g=(giroG+72*i)*G,cg=Math.cos(g),sg=Math.sin(g);
    m.junta(certo(placa(contorno(forma,4),-13,13,{ch:3.2,passo:6})).move(([x,y,z])=>{const r=Math.hypot(x,y),k=r<120?mix(1.35,.95,Math.max(0,(r-50)/70)):mix(.95,.86,(r-120)/100);return [c[0]+x*cg-y*sg,c[1]+x*sg+y*cg,z*k+zc]}))}
  return m}
/* Titan 150 EX de 2009 a 2013: seis raios quase retos, que alargam para um lado só ao chegar no aro */
export const raiosSeis=(c,giroG,r0,zc=0)=>{const m=J(),A=[[40,14.5],[80,12.4],[130,10.6],[180,11.4],[196,14.6],[208,20],[216,27],[223,38]],B=[[40,-14.5],[80,-12.4],[130,-10.6],[190,-10.6],[212,-12],[223,-16]].reverse(),forma=contorno([...A.filter(p=>p[0]>r0),...B.filter(p=>p[0]>r0)].concat([[r0,-14],[r0,14]]),4);
  for(let i=0;i<6;i++){const g=(giroG+60*i)*Math.PI/180,cg=Math.cos(g),sg=Math.sin(g);m.junta(certo(placa(forma,-14,14,{ch:3.4,passo:6})).move(([x,y,z])=>{const r=Math.hypot(x,y),k=r<120?mix(1.3,.95,Math.max(0,(r-50)/70)):mix(.95,.86,(r-120)/100);return [c[0]+x*cg-y*sg,c[1]+x*sg+y*cg,z*k+zc]}))}
  return m};
/* Titan 150 EX de 2014 e 2015: cinco raios duplos retos, que saem juntos do cubo e se abrem até o aro. r1: onde se separam */
export const raiosDuplos=r1=>(c,giroG,r0,zc=0)=>{const m=J(),G=Math.PI/180,li=(l,r)=>{let i=1;while(i<l.length-1&&l[i][0]<r)i++;const [a,b]=[l[i-1],l[i]],t=Math.max(0,Math.min(1,(r-a[0])/(b[0]-a[0])));return mix(a[1],b[1],t)};
  const A=[[40,7.5],[95,8.2],[150,12.4],[205,17],[223,18.6]],W=[[40,9],[60,7],[80,5.8],[100,5.1],[150,4.8],[188,5],[202,6],[212,8.6],[219,12.4],[223,17]];
  const sobe=[r0,...[56,68,80,92,105,120,140,160,180,196,206,213,218,222].filter(r=>r>r0+4)],de=sobe.filter(r=>r>r1+3),W2=r=>Math.min(li(W,r),li(A,r)-(r>r1?0:1));
  const forma=[...sobe.map(r=>[r,-li(A,r)-li(W,r)]),...[...de].reverse().map(r=>[r,-li(A,r)+Math.min(li(W,r),r>214?9:6.4)]),[r1+1,-2.6],[r1-1,0],[r1+1,2.6],...de.map(r=>[r,li(A,r)-Math.min(li(W,r),r>214?9:6.4)]),...[...sobe].reverse().map(r=>[r,li(A,r)+li(W,r)])];
  for(let i=0;i<5;i++){const g=(giroG+72*i)*G,cg=Math.cos(g),sg=Math.sin(g);
    m.junta(certo(placa(contorno(forma,4),-13,13,{ch:3,passo:6})).move(([x,y,z])=>{const r=Math.hypot(x,y),k=r<120?mix(1.35,.95,Math.max(0,(r-50)/70)):mix(.95,.86,(r-120)/100);return [c[0]+x*cg-y*sg,c[1]+x*sg+y*cg,z*k+zc]}))}
  return m};
/* Velocímetro com cabo, no lado esquerdo do cubo: caixa da engrenagem, retentor com linguetas e cabo até o painel. zf: face da canela */
export const velocimetro=(add,zf,{D:D0=D,cima:ci=cima,fn:f0=fn,cam}={})=>{const D=D0,cima=ci,fn=f0,e=[D[0],D[1],0],P=(a,b,w)=>[D[0]+cima[0]*a+fn[0]*b,D[1]+cima[1]*a+fn[1]*b,w];
  const cx=giro(e,[[6.4,zf],[12.4,zf],[12.4,-65],[24,-63.4],[27.4,-61],[28,-59],[28,-49],[27,-48],[24.4,-48],[24.4,-55],[14,-55],[14,-46],[13,-44.4],[10.4,-44.4],[10.4,-52],[6.4,-52],[6.4,zf]],72);
  for(const q of [-1,1])cx.junta(certo(placa(contorno([[24,q*6.2],[37,q*6.6],[38,q*8],[37,q*12.6],[24,q*14]],3),-62,-50,{ch:1.2}).move(([a,b,w])=>P(a,b,w))));
  /* saída do cabo, para trás */
  const b0=[D[0]+4,D[1]+21,-57],d=uni([-1,.2,-.06]),q=k=>soma(b0,d,k);cx.junta(torno(b0,d,[[0,-4],[7,-4],[8.4,-2],[8.4,40],[9.4,41],[9.4,47],[8.4,48],[4.4,48],[4.4,30],[0,30]],36));
  add('caixa_veloc','aluminio_cubo',certo(cx),34);
  const re=giro(e,[[10.6,-41],[17.8,-41],[17.8,-43.4],[10.6,-43.4],[10.6,-41]],64);for(let i=0;i<2;i++){const g=.6+i*Math.PI,l=(b,z0,z1)=>re.junta(certo(placa(contorno(b,2),z0,z1,{ch:.5}).move(([a,b,w])=>[D[0]+a*Math.cos(g)-b*Math.sin(g),D[1]+a*Math.sin(g)+b*Math.cos(g),w])));l([[16.8,-4],[22.4,-4],[22.4,4],[16.8,4]],-43.4,-41);l([[10.8,-3],[13.4,-3],[13.4,3],[10.8,3]],-46.4,-43)}
  add('retentor_veloc','borracha',re,34);
  const t=q(50);add('cabo_veloc','borracha',J(torno(q(42),d,[[4,0],[4,7],[7.6,7],[7.6,20],[6.4,22],[6.4,30],[5,34],[4,46],[0,46]],28),tubo([q(80),q(100),...(cam||[[1160,360,-68],[1128,420,-78],[1112,500,-82],[1104,600,-82],[1078,690,-80],[1040,745,-76],[1008,790,-64],[1000,830,-56],[1010,885,-52],[1010,930,-50],[1006,975,-46]])],3.1,{lados:14,passo:12})),40)};
/* orelha da balança que entra no canal do espelho do freio */
const orelhaEspelho=()=>{const g=8.2*TAU/360,q=(a,b)=>[T[0]+a*Math.cos(g)-b*Math.sin(g),T[1]+a*Math.sin(g)+b*Math.cos(g)];return placa(contorno([[104,-9],[130,-9],[132,-7],[132,7],[130,9],[104,9],[102,7],[102,-7]].map(p=>q(...p)),3),44,84,{ch:1.6})};
/* 2025 e 2026: balança de perfil retangular, com travessa de caixa e chapas nas pontas; a da direita tem a orelha do suporte da pinça */
export const balanca25=(px,py,ZE,ZD,amort,tambor)=>add=>{const m=J(),top=x=>mix(T[1]+24,py+21,(x-70)/(px-70)),bot=x=>mix(T[1]-13,py-24,(x-70)/(px-70));
  for(const s of LD){const za=s>0?ZD:-ZE,z0=s>0?80:-99,z1=s>0?99:-80,p=[];p.push([64,bot(64),1]);for(const x of [140,240,340,px-30])p.push([x,bot(x)-(x>200&&x<400?2:0)]);for(let i=0;i<=8;i++){const g=mix(-1.2,1.2,i/8);p.push([px+20*Math.cos(g),py+20*Math.sin(g)])}for(const x of [px-30,340,240,140])p.push([x,top(x)]);p.push([64,top(64),1]);
    m.junta(placa(p,z0,z1,{ch:2.6,passo:12}));
    m.junta(giro([px,py,84*s],[[15.2,-20],[20,-20],[20.8,-19],[20.8,19],[20,20],[15.2,20],[15.2,-20]],48));
    /* chapa da ponta, com o rasgo do eixo e a subida para o amortecedor */
    const ras=contorno([[-28,-7.6],[20,-7.6],[25,0],[20,7.6],[-28,7.6],[-33,0]],3).map(([a,b])=>[T[0]+a,T[1]+b]),b=[[-52,-12],[-40,-21],[0,-23],[60,-17],[92,-14],[96,20],[104,58],[108,74],[100,84],[86,84],[76,74],[66,50],[52,34],...(s>0&&!tambor?[[37,40],[36,53],[27,63],[14,60],[11,48],[8,30],[-10,24]]:[[20,25]]),[-42,20],[-52,12]];
    m.junta(chapa(contorno(b,3.5).map(([a,q])=>[T[0]+a,T[1]+q]),[ras,...(s>0&&!tambor?[circulo(T[0]+24,T[1]+51,4.6,18)]:[])],za-2.8,za+2.8));
    m.junta(placa([[66,bot(66)+2,1],[92,bot(92)+2,1],[92,top(92)-2,1],[66,top(66)-2,1]],Math.min(za,81*s),Math.max(za,81*s),{ch:.6,passo:1e4}));
    /* pino do amortecedor e o batente do regulador */m.junta(cil([amort[1][0],amort[1][1],za],[amort[1][0],amort[1][1],(amort[1][2]+22)*s],7.4,24)).junta(torno([amort[1][0],amort[1][1],za+2*s],[0,0,s],[[0,0],[12,0],[12,Math.abs(amort[1][2]-Math.abs(za))-16],[7.4,Math.abs(amort[1][2]-Math.abs(za))-15]],28))}
  if(tambor)m.junta(orelhaEspelho());
  /* travessa de caixa perto do pivô, mais larga onde encosta nos braços */
  {const y0=py-20,y1=py+12,b=contorno([[px-34,-82],[px-34,82],[px-176,82],[px-140,60],[px-122,40],[px-118,0],[px-122,-40],[px-140,-60],[px-176,-82]],6);m.junta(placa(b.map(([x,z])=>[x,-z]),0,1,{ch:.2,passo:9}).move(([x,z,h])=>[x,mix(mix(y0,bot(x)+4,(px-34-x)/150),mix(y1,top(x)-6,(px-34-x)/150),h),z]))}
  add('balanca','preto',certo(m),36)};
export function restoTitan(c){
  const {CZ=-62,DC=44,DP=15,ELOS=118,PIN,pivo=[466,370],amort,ZB=88,ZR=ZB,ZG=97,dz=0,corRoda='roda',giros=[-59,212],zr=3}=c,PN={diant:{...PNEUS.diant,...c.pneuD},tras:{...PNEUS.tras,...c.pneuT}},FX=c.fixa||FIXA,out=[],add=(id,mat,m,a=34)=>out.push(['r_'+id,mat,m,a]);
  /* ================= Relação: a coroa prende num suporte que empurra a roda por quatro coxins de borracha ================= */
  const g4=i=>i/4*TAU+.5,pr=(r,g,z)=>[T[0]+r*Math.cos(g),T[1]+r*Math.sin(g),z],jan=i=>{const l=[],g=g4(i)+TAU/8,a=.4;for(let k=0;k<=12;k++)l.push(ab(pr(78,g+mix(-a,a,k/12),0)));for(let k=1;k<4;k++)l.push(ab(pr(mix(78,60,k/4),g+a*mix(1,.72,k/4),0)));for(let k=0;k<=12;k++)l.push(ab(pr(58,g+mix(a*.7,-a*.7,k/12),0)));for(let k=1;k<4;k++)l.push(ab(pr(mix(60,78,k/4),g-a*mix(.72,1,k/4),0)));return contorno(l,2)};
  const rel=fabrica({CT:T,PIN,CZ,DC,DP,ELOS,folga:26,trava:1,furos:()=>[circulo(...ab(T),c.f09?28.3:35.4,72),...[0,1,2,3].flatMap(i=>[circulo(...ab(pr(54,g4(i),0)),5.2,20),jan(i)])],
    parafusos:c.f09?coroa09(CZ):c.c125?coroa125(CZ):ad=>{ad('prisioneiro_coroa','zinco',J([0,1,2,3].map(i=>J(cil(pr(54,g4(i),-46),pr(54,g4(i),CZ-11.5),4.6,16),torno(pr(54,g4(i),CZ-11.5),Ze,[[4.6,0],[3.8,1],[0,1]],16)))),34);
      ad('porca_coroa','zinco',J([0,1,2,3].map(i=>J(torno(pr(54,g4(i),CZ-3.2),Ze,[[4.7,0],[10,0],[10,1.4],[8,2]],26),torno(pr(54,g4(i),CZ-3.2),Ze,[[8,1.2],[8,6.4],[7,7.4],[4.7,7.4]],6)))),34)}});
  for(const p of rel.relacao())out.push(p);console.log('corrente:',rel.caminho().elos.toFixed(2),'elos do desenho para',ELOS);
  const [RT1,RT2,RT3]=c.rolT||ROLT,CB=TAM[RT3][1]+.1,LS=TAM[RT3][2],SUP=[[CB,-72],[30,-72],[31.4,-70.6],[31.4,-66],[34.8,-65.4],[34.8,-59.2],[62,-59],[66,-57.6],[67.4,-55],[67.4,-51],[66,-49],[60,-47.6],[34,-47],[31,-45],[30,-40],[21,-40],[18.6,-42],[18.6,-70+LS],[CB,-70+LS]];
  if(!c.c125){const m=giro(T,SUP,96);for(let i=0;i<4;i++){const g=g4(i)+TAU/8,cs=Math.cos(g),sn=Math.sin(g);m.junta(placa(contorno([[29,-6],[60,-6.6],[60,6.6],[29,6]],4),-49,-19,{ch:1.6}).move(([x,y,z])=>[T[0]+x*cs-y*sn,T[1]+x*sn+y*cs,z]))}add('suporte_coroa','aluminio_cubo',m,34)}
  if(!c.c125){/* coxim: duas almofadas ligadas por cima, com um vão no meio para a nervura do cubo */const m=J();for(let i=0;i<4;i++){const g=g4(i),q=(r,a)=>[T[0]+r*Math.cos(g+a),T[1]+r*Math.sin(g+a)],l=[q(31,-.52),q(45,-.6),q(58,-.62),q(63,-.5),q(63.6,-.3),q(61,-.12),q(61,.12),q(63.6,.3),q(63,.5),q(58,.62),q(45,.6),q(31,.52),q(30,.2),q(38,.13),q(51,.09),q(52.4,0),q(51,-.09),q(38,-.13),q(30,-.2)];m.junta(placa(contorno(l,2.6),-43,-17,{ch:3.6}))}add('coxim_coroa','borracha',m,40)}
  /* ================= Garfo ================= */
  const ACHA=p=>{const d=[p[0]-fa[0],p[1]-fa[1]];return [d[0]*fd[0]+d[1]*fd[1],d[0]*fn[0]+d[1]*fn[1]]},[ta,oa]=ACHA(D),rt=c.rt||15.5,re=rt+5;
  const nav=(pts,z,a,b,ch=1.4,passo=3)=>placa(contorno(pts,passo),Math.min(a,b),Math.max(a,b),{ch}).move(p=>{const u=F(p[0],p[1]);return [u[0],u[1],z+p[2]]});
  for(const q of LD){const z=ZG*q,l=q>0?'_d':'_e',em=t=>F(t,0,z),ad=(id,mat,m,a)=>add(id+l,mat,m,a),mec=!c.sff||(c.sff==='d'?q>0:q<0);/* SFF, 2018 em diante: na moto com disco a mola fica na esquerda e a direita, da pinça, só tem óleo e ar (suplemento 7-7 e 7-17, e catálogo) */
    ad('tubo_bengala','cromado',torno(em(-9),fd,[[rt-2.6,0],[rt-.5,0],[rt,.6],[rt,608],[rt-.9,610],[rt-2.6,610],[rt-2.6,0]],44),30);
    ad('bujao_bengala','zinco',J(torno(em(-9),cima,[[0,-15],[rt-3,-15],[rt-3,-8],[rt-4,-7.6],[rt-4,-5],[rt-2.8,-4.6],[rt-2.8,2],[6,2],[6,6]],36),torno(em(-15.5),cima,[[6,0],[13,0],[13,1.8],[10.6,2.4]],32),torno(em(-17.5),cima,[[10.4,0],[10.4,6.6],[9.4,7.6],[0,7.6]],6)));
    ad('anel_bujao','borracha',oring(em(-2.7),cima,rt-3.5,1,40));
    if(mec){const p=[],n=50;for(let i=0;i<=n*12;i++){const k=i/(n*12),g=k*n*TAU,s=k<.72?k/.72*.82:.82+(k-.72)/.28*.18,t=mix(8,456,s),r=rt-4.7,e=em(t);p.push([e[0]+fn[0]*r*Math.cos(g),e[1]+fn[1]*r*Math.cos(g),z+r*Math.sin(g)])}ad('mola_bengala','mola_aco',tubo(p,1.9,{lados:7,passo:400}),60);
      ad('pistao_bengala','aco_escovado',J(torno(em(458),fd,[[4.4,0],[rt-3,0],[rt-3,4],[rt-3.9,4.4],[rt-3.9,7.6],[rt-3,8],[rt-3,14],[7.6,16],[5.8,18],[5.8,226],[8,227],[8,232],[0,232]],32),torno(em(458),fd,[[4.4,0],[4.4,30],[0,30]],20)),30);
      ad('anel_pistao_bengala','preto_brilho',anel(em(464),fd,rt-3.8,rt-2.65,-1.5,1.5,.2,40));
      {const p=[];for(let i=0;i<=84;i++){const k=i/84,g=k*7*TAU,e=em(mix(477,508,k)),b=(rt-7)*Math.cos(g);p.push([e[0]+fn[0]*b,e[1]+fn[1]*b,z+(rt-7)*Math.sin(g)])}ad('mola_retorno','mola_aco',tubo(p,1.3,{lados:6,passo:400}),60)}
      ad('trava_oleo','aco_escovado',torno(em(656),fd,[[6,0],[8.4,0],[12,12],[12,28],[rt-1,30],[rt-1,34],[6,34],[6,0]],32),30);
      ad('paraf_fundo_bengala','zinco',torno(soma(em(728),fn,-9),fd,[[0,-14],[3.6,-14],[3.6,1],[6.6,1],[6.6,8],[6,8.8],[3.8,8.8],[3.8,3],[0,3]],24));ad('arruela_fundo_bengala','polido',anel(soma(em(728.5),fn,-9),fd,3.8,7,-.6,.6,.2,28))}
    else{ad('bucha_deslizante','aco_escovado',torno(em(570),fd,[[rt+.1,0],[rt+1.3,0],[rt+1.3,18],[rt+.1,18],[rt+.1,0]],44),30)}
    ad('bucha_guia','aco_escovado',torno(em(T1+32),fd,[[rt+.1,0],[rt+2.4,0],[rt+2.4,20],[rt+.1,20],[rt+.1,0]],44),30);
    /* canela: tubo liso que termina num bloco quadrado, por onde passa o eixo */
    const o=em(T1),cn=J(torno(o,cima,[[0,-316],[0,-346],[19,-346],[20.4,-344.6],[20.4,-318],[re+.4,-300],[re,-250],[re,-70],[re+.8,-52],[re+3.4,-44],[re+5,-38],[re+5,-3],[re+4,-1.6],[rt+4.4,-1.6],[rt+4.4,-28],[rt+2.5,-29],[rt+2.5,-56],[rt+1.4,-58],[rt+1.4,-314],[0,-316]],52));
    cn.junta(nav([[ta-31,-19],[ta-25,-21.4],[ta+20,-21.4],[ta+24,-19],[ta+24,19],[ta+20,22],[ta-25,22],[ta-31,20]],z,-19,19,3.4)).junta(certo(torno([D[0],D[1],z+18*q],[0,0,q],[[6.4,0],[14.4,0],[14.4,1.4],[6.4,1.4],[6.4,0]],36)));
    /* apoio do para-lama, atrás e na frente */
    cn.junta(nav([[T1+30,-12],[T1+24,-42],[T1+32,-53],[T1+44,-46],[T1+60,-14]],z,-5,5,1.4)).junta(nav([[T1+8,12],[T1+14,32],[T1+22,36],[T1+30,32],[T1+38,12]],z,-5,5,1.4));
    if(q>0&&!c.semOrelhas)for(const [t,ob] of FX){const p=F(t,ob);cn.junta(torno([p[0],p[1],dz],Zd,[[4.4,74.4],[9.8,74.4],[10.2,75],[10.2,91],[9.6,92],[4.4,92],[4.4,74.4]],28)).junta(nav([[t-8,ob+2],[t-20,-14],[t+20,-14],[t+8,ob+2]],dz,76,90,2.4))}
    if((c.veloc||c.tamborD)&&q<0)/* lingueta que trava a caixa do velocímetro */cn.junta(certo(placa(contorno([[29,-4.4],[41,-5],[41,5],[29,4.4]],3),-79,-60,{ch:1.2}).move(([a,b,w])=>[D[0]+cima[0]*a+fn[0]*b,D[1]+cima[1]*a+fn[1]*b,w])));
    ad('canela',c.corCanela||'canela',cn,34);
    ad('guarda_po','borracha',torno(o,cima,[[re+5.2,-9],[re+6.2,-8],[re+6.2,2],[re+4,6],[rt+5,9.6],[rt+2,13],[rt+.1,13.4],[rt+.1,7],[rt+3,4],[re+4.4,0],[re+5.2,-3],[re+5.2,-9]],48));
    ad('trava_retentor','aco_escuro',anel(em(T1+6),cima,rt+2.4,rt+5.4,-.9,.9,.2,40));
    ad('retentor','borracha',J(anel(em(T1+15),cima,rt+.9,rt+4.4,-5,5,.8,40),torno(em(T1+15),cima,[[rt+1.4,4.6],[rt+.1,6],[rt+.2,2],[rt+1.2,0]],40)));
    ad('arruela_retentor','zinco',anel(em(T1+24),cima,rt+.3,rt+4.3,-1.2,1.2,.2,40))}
  /* ================= Direção: 18 e 18 esferas soltas, duas mesas, um guarda-pó embaixo ================= */
  const TUBO=30,LT=145.6,dir=direcao({o:F(TUBO,-48),cima,frente:fn,L:LT,esferas:[18,18],rp:[18.6,18.6],mesaCima:[19,41],mesaBaixo:-155,fim:-186,topo:56,po:[0,1],batente:42,matQuadro:'preto_brilho'});
  for(const p of dir.pecas)out.push(p);
  /* mesas: z para o lado, o para a frente, t para baixo */
  const deita=m=>m.move(p=>{const q=F(p[2],p[1]);return [q[0],q[1],p[0]]}),laje=(b,t0,t1,fu,ch=2.4)=>deita(placa(contorno(b,4),t0,t1,{ch,passo:7,furos:fu}));
  {const b=[[-122,-13],[-125,4],[-116,20],[-100,24],[-84,20],[-66,8],[-46,6],[-34,18],[-24,28],[0,33],[24,28],[34,18],[46,6],[66,8],[84,20],[100,24],[116,20],[125,4],[122,-13],[108,-22],[88,-24],[62,-34],[40,-58],[22,-72],[0,-77],[-22,-72],[-40,-58],[-62,-34],[-88,-24],[-108,-22]];
    const m=laje(b,-9,10,[circulo(0,-48,13.4,36),circulo(0,8,17,40)],3);
    for(const q of LD){/* tampa redonda da bengala, com o furo do bujão, e a torre do guidão */m.junta(torno(F(0,0,ZG*q),cima,[[rt+.2,-12],[24,-12],[25.4,-10],[25.4,9],[23,13.4],[11,13.4],[11,10],[rt+.2,9],[rt+.2,-12]],48));
      m.junta(deita(placa(contorno([[42*q-13,-48],[42*q+13,-48],[42*q+15,-30],[42*q+13,-12],[42*q-13,-12],[42*q-15,-30]],4),-40,-4,{ch:2,passo:9})))}
    m.junta(torno(F(0,-48),cima,[[13.4,-3],[22,-3],[22,11],[20.6,12],[14,12],[13.4,11],[13.4,-3]],44)).junta(torno(F(0,8),cima,[[17,-6],[22,-6],[22,10],[20,11.4],[17.6,11.4],[17,10.4],[17,-6]],44));
    add('mesa_cima','preto',certo(m),36)}
  {const b=[[-124,-4],[-122,12],[-108,22],[-84,20],[-66,10],[-40,-2],[0,-8],[40,-2],[66,10],[84,20],[108,22],[122,12],[124,-4],[114,-20],[92,-25],[66,-28],[44,-48],[26,-70],[0,-78],[-26,-70],[-44,-48],[-66,-28],[-92,-25],[-114,-20]],m=laje(b,186,206,LD.map(q=>circulo(ZG*q,0,rt+.2,40)),3);
    for(const q of LD){m.junta(torno(F(196,0,ZG*q),cima,[[rt+.2,-24],[24,-24],[25.4,-22.6],[25.4,12],[24,13.4],[rt+.2,13.4],[rt+.2,-24]],48)).junta(J([-1,1].map(s=>nav([[180,22],[180,34],[186,38],[212,38],[218,34],[218,22]],ZG*q,s>0?1.6:-9,s>0?9:-1.6,1.6))))
      .junta(deita(placa(contorno([[30*q-9,-22],[30*q+9,-22],[30*q+7,-2],[30*q-7,-2]],3),168,190,{ch:2})))}
    m.junta(torno(F(185,-48),cima,[[14.2,-31],[21,-31],[22.4,-29.6],[22.4,-2],[20.6,0],[14.2,0],[14.2,-31]],44)).junta(dir.dentes);
    add('mesa_baixo','preto',certo(m),36);
    add('paraf_mesa_baixo','zinco',J(LD.map(q=>J(parafuso(F(199,30,ZG*q+9.4*q),[0,0,q],6.4,6),cil(F(199,30,ZG*q+9*q),F(199,30,ZG*q-10*q),3.8,14)))),34)}
  /* ================= Balança ================= */
  if(c.balanca)c.balanca(add);else{const m=J(),[px,py]=pivo,yb=x=>mix(T[1]+4,py,(x-60)/(px-60)),zt=x=>mix(95,86,x/px);
    for(const s of LD){m.junta(tubo([[54,yb(54),95*s],[150,yb(150),zt(150)*s],[300,yb(300),zt(300)*s],[px-10,yb(px-10),zt(px)*s]],q=>q<.06?12:15.5,{lados:36,passo:20}).move(([x,y,z])=>[x,y,s*(zt(x)+(s*z-zt(x))*.82)]));
      m.junta(giro([px,py,84*s],c.c125?(f=>[[11.3,-20],[20,-20],[20.8,-19],[20.8,f-1],[20,f],[11.3,f],[11.3,-20]])(s<0?12:20):[[15.2,-20],[20,-20],[20.8,-19],[20.8,19],[20,20],[15.2,20],[15.2,-20]],48));
      const za=ZB*s,ras=contorno([[-26,-7.6],[16,-7.6],[20,0],[16,7.6],[-26,7.6],[-30,0]],3).map(([a,b])=>[T[0]+a,T[1]+b]);
      m.junta(chapa(contorno([[-46,16],[-20,22],[20,24],[64,27],[118,30],[150,22],[152,8],[120,-8],[70,-18],[26,-24],[0,-22],[-30,-17],[-46,-14]],4).map(([a,b])=>[T[0]+a,T[1]+b+(a>30?(a-30)*.143:0)]),[ras],Math.min(za-2.6*s,za+2.6*s),Math.max(za-2.6*s,za+2.6*s)));
      m.junta(placa(contorno([[-10.5,-13],[-10.5,15],[2.5,15],[2.5,-13]],2),-1.8,1.8,{ch:.6}).move(([w,b,a])=>[T[0]-46+a,T[1]+b,za+(w+3)*s]));
      /* apoio soldado e pino do amortecedor */m.junta(placa(contorno([[60,330],[74,384],[86,390],[100,390],[112,380],[126,340]],4),Math.min(82*s,104*s),Math.max(82*s,104*s),{ch:2.4})).junta(cil([amort[1][0],amort[1][1],100*s],[amort[1][0],amort[1][1],(amort[1][2]+(c.am?.cega===true?12:22))*s],7.4,24))}
    /* chapa em arco que liga os dois braços, perto do pivô */
    {const b=[[px-34,-84],[px-34,84],[px-150,86]];for(let i=0;i<=14;i++){const g=mix(Math.PI/2,-Math.PI/2,i/14);b.push([px-156+62*Math.cos(g),70*Math.sin(g)])}b.push([px-150,-86]);m.junta(placa(contorno(b,6),-2.2,2.2,{ch:.8,passo:9}).move(([x,z,h])=>[x,yb(x)+11+h,z])).junta(placa(contorno(b,6),-2.2,2.2,{ch:.8,passo:9}).move(([x,z,h])=>[x,yb(x)-11+h,z]));
      m.junta(placa([[-84,-11,1],[84,-11,1],[84,11,1],[-84,11,1]],-2,2,{ch:.6}).move(([z,h,w])=>[px-34+w,yb(px-34)+h,z]))}
    if(c.c125){/* duas abas soldadas embaixo do braço direito, onde prende o limitador */const [ex]=c.limita[1],yt=yb(ex);for(const z of [56,66.4])m.junta(placa(contorno([[ex-22,yt-2],[ex+22,yt-2],[ex+15,c.limita[1][1]-6],[ex,c.limita[1][1]-13],[ex-15,c.limita[1][1]-6]],4),z,z+3.6,{ch:.8}));m.junta(placa([[ex-20,yt-6,1],[ex+20,yt-6,1],[ex+20,yt-1,1],[ex-20,yt-1,1]],56,86,{ch:.6}))}
    else if(!c.disco2)m.junta(orelhaEspelho());
    add('balanca','preto',m,36)}
    {const [px,py]=pivo;if(c.c125)articulacao125(add,pivo,x=>mix(T[1]+4,py,(x-60)/(px-60)),CZ,c.f09);else for(const s of LD){const l=s>0?'_d':'_e';add('bucha_balanca'+l,'borracha',giro([px,py,84*s],[[10,-22],[13.4,-22],[15,-20.6],[15,20.6],[13.4,22],[10,22],[10,-22]],40));add('tubo_bucha_balanca'+l,'zinco',giro([px,py,84*s],[[7.3,-23],[9.9,-23],[9.9,23],[7.3,23],[7.3,-23]],32))}
    add('eixo_balanca','zinco',J(cil([px,py,-112],[px,py,120],7,22),parafuso([px,py,-110],Ze,11,9)));add('porca_balanca','zinco',J(torno([px,py,108],Zd,[[7.1,0],[14,0],[14,1.4],[11,2]],28),torno([px,py,108],Zd,[[11,1.4],[11,11],[9.8,12.2],[7.1,12.2]],6)))}
  for(const s of LD){const l=s>0?'_d':'_e',za=(s>0?ZR:ZB)*s;
    if(c.caracol){/* regulador em caracol: chapa redonda que cresce aos poucos e apoia no pino da balança pelos dentes */
      const zz=za+4.6*s,r=g=>31+7*g/TAU,g0=-.5,b=[];for(let i=0;i<=22;i++){const g=i/23*TAU;for(const [k,q] of [[0,0],[.35,0],[.5,-1.7],[.72,-1.7],[.86,0]]){const a=g+k*TAU/23;if(a<TAU-.05)b.push([T[0]+(r(a)+q)*Math.cos(a+g0),T[1]+(r(a)+q)*Math.sin(a+g0)])}}
      add('esticador'+l,'zinco',J(certo(chapa(b,[circulo(T[0],T[1],7.4,30)],zz-1.6,zz+1.6)),giro([T[0],T[1],zz],[[7.4,1.6*s],[13,1.6*s],[13,2.6*s],[7.4,2.6*s],[7.4,1.6*s]],36)));
      add('pino_esticador'+l,'zinco',J(cil([T[0]+42.5,T[1]-6,za],[T[0]+42.5,T[1]-6,za+10*s],4,18),parafuso([T[0]+42.5,T[1]-6,za+8*s],[0,0,s],4.4,4)));continue}
    add('esticador'+l,'zinco',J(giro([T[0],T[1],za+5.4*s],[[7.4,-2],[15,-2],[15,2],[7.4,2],[7.4,-2]],36),placa(contorno([[-34,-5],[-8,-11],[-8,11],[-34,5]],2.4),za+3.4*s-(s<0?4:0),za+3.4*s+(s>0?4:0),{ch:.8}).move(([a,b,z])=>[T[0]+a,T[1]+b,z]),cil([T[0]-32,T[1],za+5.4*s],[T[0]-74,T[1],za+5.4*s],3.4,14)));
    add('porca_esticador'+l,'zinco',J([-48.6,-56.6].map((x,i)=>torno([T[0]+x,T[1],za+5.4*s],[-1,0,0],[[3.5,0],[6.8,0],[7,.6],[7,i?5:6],[3.5,i?5:6]],6))))}
  if(c.ks){/* KS e ES: pedaleiras de trás dobradas na própria balança, chapa do silencioso na direita e placa lateral na esquerda (manual de 2009, 14-2) */
    const [px,py]=pivo,xb=258,yb=mix(T[1]+4,py,(xb-60)/(px-60)),m=J(),b=J();
    for(const s of LD){/* garra soldada e o pino */const z0=Math.min(98*s,122*s),z1=Math.max(98*s,122*s);for(const o of [0,24])m.junta(placa(contorno([[xb-18+o*.2,yb-14+o],[xb+20,yb-12+o],[xb+18,yb-8+o],[xb-16+o*.2,yb-10+o]],3),z0,z1,{ch:.8}));m.junta(cil([xb,yb-18,112*s],[xb,yb+20,112*s],4,16)).junta(cil([xb,yb+2,112*s],[xb-26,yb+56,120*s],7,20));
      const a=[xb-20,yb+44,119*s],d=uni([-.44,.89,.06*s]);b.junta(torno(a,d,[[0,0],[11,0],[12.4,2],...Array.from({length:9},(_,i)=>[[12.4,6+i*8],[11,8+i*8],[11,10+i*8],[12.4,12+i*8]]).flat(),[12.4,80],[10,84],[0,85]],26))}
    add('pedaleira_garupa','preto',m,34);add('borracha_garupa','borracha',b,34);
    if(c.ks!=='pedal'){add('suporte_silencioso','preto',chapa(contorno([[px-9,py+11],[px+2,py+15],[px+13,py+9],[px+15,py-4],[px+4,py-46],[px+8,py-66],[px+3,py-80],[px-9,py-82],[px-18,py-74],[px-40,py-66],[px-96,py-58],[px-108,py-64],[px-117,py-56],[px-116,py-44],[px-106,py-38],[px-60,py-14]],4),[circulo(px,py,7.3,28),circulo(px-7,py-72,4.4,20),circulo(px-107,py-51,4.4,20),contorno([[px-16,py-16],[px-10,py-44],[px-62,py-38]],3)],103.6,107.8),34);
    add('paraf_suporte_silencioso','zinco',J(parafuso([px-7,py-72,107.8],Zd,6.6,6),cil([px-7,py-72,84],[px-7,py-72,108],4,16)),34);
    add('placa_lateral','preto',chapa(contorno([[px-13,py+24],[px+6,py+26],[px+15,py+14],[px+15,py-12],[px+24,py-46],[px+40,py-66],[px+40,py-78],[px+30,py-84],[px+19,py-78],[px+4,py-52],[px-13,py-14]],4),[circulo(px,py,7.3,28),circulo(px+30,py-73,4.4,20)],-107.8,-104),34);
    add('paraf_placa_lateral','zinco',J(parafuso([px+30,py-73,-107.8],Ze,6.6,6),cil([px+30,py-73,-108],[px+30,py-73,-84],4,16)),34)}}
  if(!c.semAmort)doisAmortecedores((id,mat,m,a)=>add(id,mat,m,a),amort,{corMola:'mola_preta',corCorpo:'cromado',corTopo:'fundido_liso',raio:25,arame:5.2,voltas:16.5,boca:190,...c.am});
  /* ================= Rodas de liga, sem câmara ================= */
  const CUB={diant:c.cuboD||[[18.6,-46],[25,-46],[28,-43],[31,-26],[43,-17],[47,-12],[47,12],[44,21],[42,34],[45,43],[48,46],[48,51.4],[27,51.4],[26.4,56],[18.6,56],[18.6,38],[10,37],[10,-28],[18.6,-29]],
    tras:bocas(c.cuboT||[[69.6,33],[70,34.6],[80,34],[82,32],[82.6,10],[81,-6],[74,-14],[71.6,-40],[70,-43],[66.6,-43],[65.6,-41],[65.6,-16],[63,-14],[27,-14],[24.6,-16],[24.6,-32],[23,-34],[18.6,-34],[18.6,-22],[11,-21],[11,1],[18.6,2],[18.6,16],[22,17],[25,14],[27,-6],[62,-7],[69.6,-6]],[RT1,RT2])};
  const nerv=(o,n,r0,r1,w0,w1,e,f)=>J(Array.from({length:n},(_,i)=>{const g=f+i/n*TAU,cs=Math.cos(g),sn=Math.sin(g);return placa([[r0,-e,1],[r1,-e,1],[r1,e,1],[r0,e,1]],w0,w1,{ch:.9}).move(([x,y,w])=>[o[0]+x*cs-y*sn,o[1]+x*sn+y*cs,w])}));
  const liga=c.raios||raiosY;
  for(const [n,o,l] of [['diant',D,27],['tras',T,c.lT||34]]){const d=n==='diant';add('roda_'+n,corRoda,J(giro(o,ARO(l),150),liga(o,giros[d?0:1],d?42:76,0,d),giro(o,CUB[n],110),...(d?[]:c.disco2?[nerv(o,4,25,65,-40,-14,3.6,.5)]:[nerv(o,5,24,64,-6.6,4,2.2,.4),nerv(o,4,25,65,-40,-14,3.6,.5)])),36);
    const v=c.valvula??-1.62,p=r=>[o[0]+r*Math.cos(v),o[1]+r*Math.sin(v),0],u=[-Math.cos(v),-Math.sin(v),0];add('valvula_'+n,'borracha',J(torno(p(222),u,[[0,-4],[9,-4],[9,-1],[6.4,0],[6.4,3]],24),torno(p(217.4),u,[[8,-1],[8,1.4],[5,3],[4.4,20],[4.4,24],[5.2,24],[5.2,34],[4,36],[0,36]],24)),34)}
  const sela=(o,ri,ra,a,b)=>giro(o,[[ri,a+.4],[ri+.4,a],[ra-.6,a],[ra,a+.6],[ra,b-.6],[ra-.6,b],[ri+.4,b],[ri,b-.4],[ri,a+.4]],44),oco=(ri,a,b,ra)=>[[ri,a],[ra,a],[ra,b],[ri,b],[ri,a]];
  rolamento(add,'diant_d',D,6301,50+dz,1);rolamento(add,'diant_e',D,6301,c.tamborD?-22.4:-41,-1);
  add('retentor_diant_d','borracha',sela(D,10.2,18.4,50.4+dz,55.4+dz));if(!c.tamborD)add('retentor_diant_e','borracha',c.veloc?giro(D,[[14.2,-43.6],[18.4,-43.6],[18.4,-46.3],[23,-46.3],[23,-49.4],[22.4,-50],[15,-50],[14.2,-49],[14.2,-43.6]],56):sela(D,10.2,18.4,-45.6,-41));
  add('espacador_diant','zinco',giro(D,oco(6.3,c.tamborD?-10:-29,38+dz,9),30));add('bucha_diant_d','zinco',giro(D,oco(6.3,50.4+dz,ZG-19.6,10),32));if(c.c125)limitador(add,...c.limita);if(c.tamborD);else if(!c.veloc)add('bucha_diant_e','zinco',giro(D,oco(6.3,19.6-ZG,-41,10),32));else velocimetro(add,19.6-ZG);
  /* na Titan a cabeça do eixo da frente fica do lado direito, como na foto oficial, e a porca do esquerdo */
  add('eixo_diant','zinco',J(cil([D[0],D[1],-ZG-33],[D[0],D[1],ZG+21],6,24),parafuso([D[0],D[1],ZG+20],Zd,10,8)));add('porca_eixo_diant','zinco',J(torno([D[0],D[1],-ZG-19.6],Ze,[[6.1,0],[13,0],[13,1.6],[10,2.2]],28),torno([D[0],D[1],-ZG-19.6],Ze,[[10,1.6],[10,10],[8.8,11.2],[6.1,11.2]],6)));
  c.c125?rolamento(add,'tras_d',T,6302,16,1):rolamento(add,'tras_d',T,RT1,zr+13,1);if(!c.c125)rolamento(add,'tras_d2',T,RT2,-33.4,-1);c.c125?(rolamento(add,'tras_d2',T,6302,-10.2,-1),rolamento(add,'tras_e',T,6302,-70.2,-1)):rolamento(add,'tras_e',T,RT3,-70,-1);
  add('retentor_tras','borracha',c.c125?sela(T,11,24,-75.4,-71.4):sela(T,11,24,-76,-72.2));if(c.disco2)add('retentor_tras_d','borracha',sela(T,11,TAM[RT1][1]-.1,zr+13.2,zr+17));add('espacador_tras','zinco',J(giro(T,c.c125?oco(7.5,-57.2,-10.2,9.8):oco(7.5,-22.4,zr,9.8),30)));if(!c.c125)add('espacador_suporte','zinco',giro(T,[[7.5,-70.2],[TAM[RT3][0],-70.2],[TAM[RT3][0],-70+LS],[12.4,-69.8+LS],[12.4,-33.6],[7.5,-33.6],[7.5,-70.2]],36));
  add('colar_tras_e','zinco',giro(T,oco(7.3,-ZB+2.8,-70.2,10.8),32));add('colar_tras_d','zinco',giro(T,oco(7.3,c.colarD||62.4,c.colarF||ZR-2.8,10.8),32));
  add('eixo_tras','zinco',J(cil([T[0],T[1],-ZB-10],[T[0],T[1],ZR+30],7,24),parafuso([T[0],T[1],-ZB-9],Ze,11.4,8)));add('porca_eixo_tras','zinco',J(torno([T[0],T[1],ZR+7.8],Zd,[[7.1,0],[15,0],[15,1.6],[11.4,2.2]],28),torno([T[0],T[1],ZR+7.8],Zd,[[11.4,1.6],[11.4,12],[10,13.2],[7.1,13.2]],6)));
  const aponta={};for(const [n,o] of [['diant',D],['tras',T]]){const {R,w,aro}=PN[n],h=R-aro,l=n==='diant'?c.lD||27:c.lT||34,ad=(id,mat,b,f)=>add(id+'_'+n+'__corte',mat,J(ANG.map(g=>face(o,g,dens(b,2),f))),40),neg=k=>k.map(([r,z])=>[r,-z]);
    const fo=[[R-2.4,0],[R-4,w*.35],[R-10,w*.66],[R-21,w*.88],[R-33,w*.985],[aro+h*.5,w],[aro+h*.3,w*.96],[aro+h*.12,w*.84],[aro+1,w*.72],[232,l-4]],de=[[232,l-10],[aro+2,w*.72-7],[aro+h*.2,w*.86-6],[aro+h*.5,w-6],[R-30,w*.95-6],[R-20,w*.7-3],[R-13,w*.3],[R-11.6,0]];
    ad('pneu','borracha',[...fo,...de,...neg([...de].reverse()).slice(1),...neg([...fo].reverse()).slice(0,-1)]);ad('aro','polido',ARO(l));ad('cubo','aluminio_cubo',CUB[n]);
    if(n==='tras'){if(!c.disco2)ad('tambor','aco_escovado',[[65,-4],[69.4,-5],[69.4,33],[67,34.4],[65,33]]);if(!c.c125)ad('suporte','aluminio_cubo',SUP)}
    for(const g of [false,true]){const f=fatia(n,g,{c:o,...PN[n]}),x=g?'_gasta':'';add('pneu_'+n+'__fatia'+x,'pneu',f.pneu);add('twi_'+n+'__fatia'+x,'borracha',f.barra);if(g)aponta[n]=f.aponta}}
  if(c.rodasRaio==='so'){/* só raios: saem a roda de liga, a válvula e as faces de corte dela */const fora=/^r_(roda|valvula)_(diant|tras)$|^r_(aro|cubo)_(diant|tras)__corte$/;for(let i=out.length;i--;)if(fora.test(out[i][0]))out.splice(i,1)}
  if(c.rodasRaio)out.push(...rodasRaio({D,T,PN,l:[c.lD||27,c.lT||34],suf:c.rodasRaio==='so'?'':undefined,c125:c.c125,f09:c.f09,tamborD:c.tamborD}));
  return {pecas:out,dir,rel,aponta,v:{PIN,CZ,pivo,amort,Lam:Math.hypot(...sub(amort[1],amort[0])),DC,DP,ELOS}};
}
