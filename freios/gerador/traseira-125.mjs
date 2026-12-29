// Titan 125 de 2000 a 2004: o que só ela tem atrás. Cubo com quatro borrachas redondas, coroa presa por anel elástico e braço limitador do espelho.
// Forma: fotos do cubo e do espelho de reposição e desenhos do manual (13-0, 13-5 e 13-8). As medidas do cubo por dentro são aproximadas.
import {Malha,cil,torno,placa,chapa,contorno,circulo,parafuso,soma,uni} from '../../carenagens/gerador/geo.mjs';
import {TAU,Zd,Ze,J,anel} from './comum.mjs';
import {certo,giro} from './tambor.mjs';
import {cupilha} from './freios-pop.mjs';
const RB=54,g4=i=>i/4*TAU+.5;
/* contorno do cubo: tambor na direita, alma no meio e pescoço comprido na esquerda, com o canal do anel elástico */
const PESCOCO=[[40,-33.4],[36.4,-40],[35,-58],[35,-66.8],[33.4,-66.8],[33.4,-68.6],[35,-68.6],[35,-71],[34,-72],[31,-75],[24.2,-75],[24.2,-71],[21.1,-70.4],[21.1,-57.1],[11,-56.4],[11,-11],[21.1,-10.3],[21.1,16.4],[24.4,17.4],[27.4,14],[29,-6],[62,-7],[69.6,-6]];
export const FACE_125=[[69.6,33],[70,34.6],[78,34.4],[82,32],[84,29.8],[95.6,29.8],[96.4,29],[96.4,26],[95.6,25.2],[86,25.2],[83,21],[82,15],[82,-14],[83,-20],[86,-23.6],[95.6,-23.6],[96.4,-24.4],[96.4,-27.4],[95.6,-28.2],[84,-28.2],[79,-31],[70,-33.4],...PESCOCO];
export const CORPO_125=[[69.6,33],[70,34.6],[78,34.4],[82,32],[86.5,29.7],[86.5,25.3],[83,21],[82,15],[82,-14],[83,-20],[86.5,-23.7],[86.5,-28.1],[84,-28.2],[79,-31],[70,-33.4],...PESCOCO];
/* bloco quadrado com os quatro furos das borrachas */
export function bloco125(T){const l=[];for(let i=0;i<4;i++){const c=[T[0]+RB*Math.cos(g4(i)),T[1]+RB*Math.sin(g4(i))];for(let k=-6;k<=6;k++){const g=g4(i)+k/6*TAU/8;l.push([c[0]+16*Math.cos(g),c[1]+16*Math.sin(g)])}}
  const fu=[circulo(T[0],T[1],35.6,60),...[0,1,2,3].map(i=>circulo(T[0]+RB*Math.cos(g4(i)),T[1]+RB*Math.sin(g4(i)),11.6,32))],m=certo(chapa(contorno(l,3.4),fu,-57,-30));
  /* saia que desce do bloco até a aba */return J(m,certo(chapa(contorno(l.map(([x,y])=>[T[0]+(x-T[0])*1.05,T[1]+(y-T[1])*1.05]),3.4),fu,-38,-30)))}
/* Fan 125 de 2009: cubo 42635-KWG-600. A coroa vai direto em quatro orelhas do cubo, com prisioneiro e porca, sem borracha nem anel (fotos do cubo original; corte do manual, 13-9) */
const PESC09=[[46.6,-18],[44,-14.4],[34,-14],[31,-17],[29.4,-57],[28,-59],[28,-73.6],[26.8,-75],[24.2,-75],[24.2,-71],[21.1,-70.4],[21.1,-57.1],[18.4,-56.4],[18.4,-11],[21.1,-10.3],[21.1,16.4],[24.4,17.4],[27.4,14],[29,-6],[62,-7],[69.6,-6]];
const SINO09=[[73,-29],[64,-31.4],[59,-35],[54.4,-46.4],[52.6,-47.4],[50,-46.6]];
export const FACE_F09=[...FACE_125.slice(0,FACE_125.findIndex(p=>p[0]===84&&p[1]===-28.2)+1),...SINO09,...PESC09];
export const CORPO_F09=[...CORPO_125.slice(0,CORPO_125.findIndex(p=>p[0]===84&&p[1]===-28.2)+1),...SINO09,...PESC09];
export function orelhas09(T){const m=J();for(let i=0;i<4;i++){const g=g4(i),c=Math.cos(g),s=Math.sin(g),l=[[25,-10.4],[RB,-10.4]];for(let k=1;k<10;k++){const a=-Math.PI/2+k/10*Math.PI;l.push([RB+10.4*Math.cos(a),10.4*Math.sin(a)])}l.push([RB,10.4],[25,10.4]);
  const gira=x=>x.move(([a,b,z])=>[T[0]+a*c-b*s,T[1]+a*s+b*c,z]);
  /* orelha com o furo do prisioneiro e a janela perto do pescoço; atrás dela, a torre que desce alargando até a aba */
  m.junta(gira(certo(chapa(contorno(l,3),[circulo(RB,0,5,26),contorno([[33,-5],[42,-5],[42,5],[33,5]],2)],CZ09,-50)))).junta(gira(certo(torno([RB,0,0],Zd,[[5,-52],[10.4,-52],[10.8,-44],[13.4,-34],[18,-29],[18,-27],[5,-27],[5,-52]],40))))}return m}
const CZ09=-58.8;
export function coroa09(CZ){return ad=>{const T=[0,303],pr=(i,z)=>[T[0]+RB*Math.cos(g4(i)),T[1]+RB*Math.sin(g4(i)),z],q=f=>J([0,1,2,3].map(f));
  ad('prisioneiro_coroa','zinco',q(i=>torno(pr(i,-30),Ze,[[0,0],[4.8,0],[4.8,CZ09<0?44:0],[4,45],[0,45]],24)),34);
  ad('porca_coroa','zinco',q(i=>J(torno(pr(i,CZ-3.2),Ze,[[4.9,0],[10.4,0],[10.4,1.6],[8,2.2]],28),torno(pr(i,CZ-3.2),Ze,[[8,1.2],[8,7],[7,8],[4.9,8]],6))),34)}}
export function coroa125(CZ){return ad=>{const T=[0,303],pr=(i,z)=>[T[0]+RB*Math.cos(g4(i)),T[1]+RB*Math.sin(g4(i)),z],q=f=>J([0,1,2,3].map(f));
  ad('prisioneiro_coroa','zinco',q(i=>J(torno(pr(i,-37),Ze,[[0,0],[5,0],[5.8,.8],[5.8,20.6],[9.6,20.8],[9.6,21.8],[4.6,21.8],[4.6,34],[3.8,35],[0,35]],26))),34);
  ad('porca_coroa','zinco',q(i=>J(torno(pr(i,CZ-3.2),Ze,[[4.7,0],[10,0],[10,1.4],[8,2]],26),torno(pr(i,CZ-3.2),Ze,[[8,1.2],[8,5.8],[7,6.8],[4.7,6.8]],6))),34);
  ad('coxim_coroa','borracha',q(i=>giro(pr(i,0),[[7.6,-34],[11,-34],[11.6,-35],[11.6,-56],[11,-57.4],[7.6,-57.4],[7.6,-34]],36)),40);
  ad('bucha_coxim_coroa','zinco',q(i=>giro(pr(i,0),[[6,-33.6],[7.5,-33.6],[7.5,-57.6],[6,-57.6],[6,-33.6]],30)),34);
  ad('arruela_coroa','polido',anel([T[0],T[1],-65.9],Zd,35.2,44,-.7,.7,.2,72),34);
  /* anel elástico aberto, com as duas orelhas furadas */
  const l=[],a0=.09;for(let i=0;i<=60;i++){const g=a0+(TAU-2*a0)*i/60;l.push([39.4*Math.cos(g),39.4*Math.sin(g)])}for(let i=60;i>=0;i--){const g=a0+(TAU-2*a0)*i/60;l.push([33.8*Math.cos(g),33.8*Math.sin(g)])}
  const gi=2.2,c=Math.cos(gi),s=Math.sin(gi),m=certo(chapa(l,[],-68.4,-67)).junta(J([-1,1].map(k=>certo(chapa(contorno([[34.6,k*3],[34.6,k*9],[43,k*9.4],[45,k*6.6],[43,k*3.4]],2),[circulo(40.4,k*6.4,1.3,14)],-68.4,-67)))));
  ad('trava_coroa','aco_escuro',m.move(([x,y,z])=>[T[0]+x*c-y*s,T[1]+x*s+y*c,z]),34)}}
/* braço limitador: da orelha do espelho (o) até as duas abas soldadas na balança (e) */
export function limitador(add,o,e){const L=Math.hypot(e[0]-o[0],e[1]-o[1]),u=[(e[0]-o[0])/L,(e[1]-o[1])/L];
  add('braco_limitador','zinco',certo(chapa(contorno([[-12,0],[-9,-9],[0,-11.4],[14,-9],[24,-7],[L-24,-7],[L-14,-9],[L,-10.6],[L+8,-8.4],[L+11,0],[L+8,8.4],[L,10.6],[L-14,9],[L-24,7],[24,7],[14,9],[0,11.4],[-9,9]],4),[circulo(0,0,5.2,20),circulo(L,0,5.2,20)],60.5,65).move(([a,b,c])=>[o[0]+u[0]*a-u[1]*b,o[1]+u[1]*a+u[0]*b,c])),34);
  add('paraf_limitador','zinco',J(parafuso([...o,30],Ze,6.4,5),cil([...o,29],[...o,79],4.8,18),torno([...o,65],Zd,[[4.9,0],[11,0],[11,1.8],[4.9,1.8]],28),parafuso([...o,66.8],Zd,6.6,7)),34);
  add('borracha_limitador','borracha',certo(torno([...o,0],Zd,[[5,48],[11,48],[11.6,49],[11.6,59.2],[11,60.2],[5,60.2],[5,48]],32)),34);
  add('cupilha_limitador','zinco',J(cupilha([o[0],o[1],76.8],[0,1,0],13),cupilha([e[0],e[1],79.9],[0,1,0],12)),60);
  add('paraf_limitador_frente','zinco',J(parafuso([...e,55],Ze,6,5),cil([...e,54],[...e,82],4.6,16),torno([...e,70.2],Zd,[[4.7,0],[10,0],[10,1.6],[4.7,1.6]],28),parafuso([...e,71.8],Zd,6,6)),34)}

/* articulação da balança (manual, 13-12 e 13-13): dois espaçadores de aço com graxa, três capas de pó, a guia da corrente na ponta de dentro da esquerda e o deslizador preso na chapa */
export function articulacao125(add,[px,py],yb,CZ,semParaf){const C=z=>[px,py,z],capa=(z,s)=>certo(giro(C(z),[[11.2,.2*s],[11.2,3*s],[20,3*s],[22.6,1.2*s],[22.6,-4*s],[21,-4*s],[21,.2*s],[11.2,.2*s]],44)),esp=(a,b)=>certo(giro(C(0),[[7.3,a],[11,a],[11,b],[7.3,b],[7.3,a]],36));
  add('tubo_bucha_balanca_d','zinco',esp(60.6,107.4),34);add('tubo_bucha_balanca_e','zinco',esp(-107.4,-46.6),34);
  add('capa_balanca_d','borracha',J(capa(104,1),capa(64,-1)),40);add('capa_balanca_e','borracha',capa(-104,-1),40);
  add('guia_corrente','borracha',certo(giro(C(0),[[11.2,-71.8],[18.4,-71.8],[19,-71],[19,-52.6],[20.4,-51],[27,-50.4],[28,-49.4],[28,-47.6],[27,-46.6],[11.2,-46.6],[11.2,-71.8]],48)),40);
  const x0=345,x1=px-31.8,A=13.4,B=17.6,l=[];const P=(x,h)=>l.push([x,yb(x)+h]);
  P(x0,B-1.6);P(x0+20,B-1.6);P(x0+25,B);P(x1-4,B);P(x1+1.6,B-1.4);P(x1+4.2,B-6);P(x1+4.2,-B+6);P(x1+1.6,-B+1.4);P(x1-4,-B);P(x0+25,-B);P(x0+20,-B+1.6);P(x0,-B+1.6);P(x0,-A);P(x1,-A);P(x1,A);P(x0,A);
  add('deslizador_corrente','borracha',chapa(l.reverse(),[],CZ-11,CZ+11),34);
  if(!semParaf)add('paraf_deslizador','zinco',J([1,-1].map(k=>J(parafuso([x0+9,yb(x0+9)+k*(B-1.6),CZ],[0,k,0],4.6,3.6),cil([x0+9,yb(x0+9)+k*8,CZ],[x0+9,yb(x0+9)+k*(B-1.6),CZ],3,12)))),34)}
