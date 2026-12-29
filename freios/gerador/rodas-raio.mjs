// Rodas de raio da Titan 150 (ESD), iguais de 2004 a 2015: aro 18, 36 raios, cubo de disco na frente e cubo com tambor atrás. Forma tirada das fotos dos cubos soltos.
// O que é igual ao da roda de liga (pneu, eixo, rolamentos, disco, tambor, suporte da coroa) não se repete aqui.
import {bocas} from './rolamentos.mjs';
import {Malha,cil,torno,placa,chapa,circulo,soma,sub,uni} from '../../carenagens/gerador/geo.mjs';
import {TAU,Zd,Ze,J} from './comum.mjs';
import {certo,giro} from './tambor.mjs';
import {face,dens,ANG} from './corte.mjs';
import {FACE_125,CORPO_125,FACE_F09,CORPO_F09,orelhas09,bloco125} from './traseira-125.mjs';
const PF=l=>{const R=240;return [[R+3,-l+2],[R+4,-l],[R+3,-l-1.6],[R,-l-1.4],[R-4,-l+1],[R-8,-l+2.5],[R-11,-l+6],[R-12,-l+12],[R-16,-l+17],[R-18,-6],[R-18,6],[R-16,l-17],[R-12,l-12],[R-11,l-6],[R-8,l-2.5],[R-4,l-1],[R,l+1.4],[R+3,l+1.6],[R+4,l],[R+3,l-2],[R-3,l-5],[R-7,l-12],[R-11,l-19],[R-13,0],[R-11,-l+19],[R-7,-l+12],[R-3,-l+5]]};
/* contorno inteiro dos cubos (face do corte) */
const CUBO={
 diant:[[18.6,-46],[25,-46],[28,-43],[30,-33],[34,-28.4],[44,-26.8],[71,-26.8],[72,-25.8],[72,-22.8],[71,-21.8],[49,-21.8],[45,-18],[43,-11],[43,14],[45,22],[49,26.2],[71,26.2],[72,27.2],[72,30.2],[71,31.2],[56,31.2],[52.6,33],[51.6,37],[51.2,50.4],[50.2,51.4],[29,51.4],[27.4,52],[26.4,56],[18.6,56],[18.6,38],[10,37],[10,-28],[18.6,-29]],
 tras:[[69.6,33],[70,34.6],[78,34.4],[82,32],[84,29.8],[95.6,29.8],[96.4,29],[96.4,26],[95.6,25.2],[86,25.2],[83,21],[82,15],[82,-14],[83,-20],[86,-23.6],[95.6,-23.6],[96.4,-24.4],[96.4,-27.4],[95.6,-28.2],[84,-28.2],[79,-31],[76,-36],[74.6,-41],[72.6,-43],[66.6,-43],[65.6,-41],[65.6,-16],[63,-14],[27,-14],[24.6,-16],[24.6,-32],[23,-34],[18.6,-34],[18.6,-22],[11,-21],[11,1],[18.6,2],[18.6,16],[22,17],[25,14],[27,-6],[62,-7],[69.6,-6]]};
CUBO.tras=bocas(CUBO.tras);
/* o mesmo sem as abas, que são chapas com os furos dos raios */
const CORPO={
 diant:[[18.6,-46],[25,-46],[28,-43],[30,-33],[34,-28.4],[44,-26.8],[50,-26.7],[50,-21.9],[49,-21.8],[45,-18],[43,-11],[43,14],[45,22],[49,26.2],[50,26.3],[56,31.1],[52.6,33],[51.6,37],[51.2,41],[31,41],[29,51.4],[27.4,52],[26.4,56],[18.6,56],[18.6,38],[10,37],[10,-28],[18.6,-29]],
 tras:CUBO.tras.filter(([r])=>r<95).flatMap(p=>p[0]===84&&p[1]>0?[p,[86.5,29.7]]:p[0]===86&&p[1]<0?[p,[86.5,-28.1]]:[p])};
/* KS e ES: cubo da frente com o tambor de 130 dentro, aberto para a esquerda */
const KS_R=[[26.4,56],[18.6,56],[18.6,38],[10,37],[10,-9],[18.6,-10],[18.6,-22.8],[19.4,-24],[23.4,-24],[24.6,-22],[26,12],[30,19],[56,20],[62,17],[64.8,8],[65,-7],[69.4,-8]];
export const FACE_KS=[[69.4,-46],[70.2,-47.4],[77,-47],[81,-45],[83,-42],[84,-32.6],[91,-32.6],[92,-31.6],[92,-29],[91,-28],[84,-28],[80,-22],[74,-10],[72,0],[72,10],[75,18],[81,22.6],[91,23],[92,24],[92,26.6],[91,27.6],[82,28],[70,31],[61,32.4],[59.4,34.8],[40,37],[33,39],[30,44],[28,54],...KS_R];
const CORPO_KS=[[69.4,-46],[70.2,-47.4],[77,-47],[81,-45],[83,-42],[84,-32.6],[84.6,-32.5],[84.6,-28.1],[84,-28],[80,-22],[74,-10],[72,0],[72,10],[75,18],[81,22.6],[82.2,22.7],[82.2,27.9],[70,31],[61,32.4],[59.4,34.8],[40,37],[33,39],[30,44],[28,54],...KS_R];
const ABA={diant:{r:72,z:[[-26.8,-21.8],[26.2,31.2]],dentro:47},tras:{r:96.4,z:[[-28.2,-23.6],[25.2,29.8]],dentro:83.4}};
export function rodasRaio({D,T,PN,l:[lD,lT]=[27,31],suf='_raios',parafDisco=.2,frente=true,tamborD=false,c125=false,f09=false}){
  const out=[],add=(id,mat,m,a=34)=>out.push(['r_'+id,mat,m,a]);
  for(const [n,o,l,rf,zf,va] of [['diant',D,lD,tamborD?86.6:65,tamborD?[-30.3,25.3]:[-24.3,28.7],-Math.PI/2],['tras',T,lT,90.6,[-25.9,27.5],-Math.PI/2]]){
    if(n==='diant'&&!frente)continue;const R=240,s=n+suf;
    add('aro_'+s,'polido',giro(o,[...PF(l),PF(l)[0]],150),40);
    const raios=[new Malha(),new Malha()],nip=new Malha(),ks=n==='diant'&&tamborD,dg=n==='diant'&&!ks?TAU/6:TAU/9;/* múltiplo de 20 graus: deixa os furos de cada aba igualmente espaçados */
    for(let i=0;i<36;i++){const g=(i+.5)/36*TAU,la=i%2,cr=i%4<2?1:-1,ga=g+cr*dg,h=[o[0]+rf*Math.cos(ga),o[1]+rf*Math.sin(ga),zf[la]+(la?1:-1)*(cr>0?3.6:-3.6)],r=[o[0]+(R-17)*Math.cos(g),o[1]+(R-17)*Math.sin(g),(la?1:-1)*3],d=uni(sub(r,h)),m=raios[cr>0?0:1];
      m.junta(cil(h,r,1.75,8)).junta(torno(h,[0,0,(la?1:-1)*cr],[[0,3],[3.2,1.8],[3.8,-.4]],8));nip.junta(cil(soma(r,d,-14),soma(r,d,0),2.9,8)).junta(torno(soma(r,d,-3),d,[[2.9,0],[5,2],[5,5]],10))}
    add('raios_fora_'+s,'inox',raios[0],70);add('raios_dentro_'+s,'inox',raios[1],70);add('niples_'+s,'zinco',nip,40);
    const pol=(r,g,z)=>[o[0]+r*Math.cos(g),o[1]+r*Math.sin(g),z],c=J(giro(o,ks?CORPO_KS:c125&&n==='tras'?(f09?CORPO_F09:CORPO_125):CORPO[n],120)),A=ks?{r:92,z:[[-32.6,-28],[23,27.6]],dentro:82.6}:ABA[n];
    for(const [la,[a,b]] of A.z.entries())c.junta(chapa(circulo(o[0],o[1],A.r,108),[circulo(o[0],o[1],A.dentro,90),...Array.from({length:18},(_,i)=>circulo(...pol(rf,(5+10*la+20*i)/360*TAU,0).slice(0,2),2.7,14))],a,b));
    if(ks){for(let i=0;i<6;i++){const g=(i+.5)/6*TAU,cs=Math.cos(g),sn=Math.sin(g);c.junta(placa([[24.8,-1.8,1],[60,-1.8,1],[60,1.8,1],[24.8,1.8,1]],2,20,{ch:.9}).move(([x,y,z])=>[o[0]+x*cs-y*sn,o[1]+x*sn+y*cs,z]))}}
    else if(n==='diant'){/* face do disco: anel com cinco bolsos fundidos e, entre eles, os furos dos parafusos */const h=[circulo(o[0],o[1],28,48)];
      for(let i=0;i<5;i++){const g=i/5*TAU+parafDisco,l=[],k=.36,m=TAU/5-.36;h.push(circulo(...pol(39,g,0).slice(0,2),4.2,18));for(let j=0;j<=12;j++)l.push(pol(46,g+k+(m-k)*j/12,0).slice(0,2));for(let j=10;j>=0;j--)l.push(pol(32.4,g+k+.04+(m-k-.08)*j/10,0).slice(0,2));h.push(l)}
      c.junta(chapa(circulo(o[0],o[1],51.2,96),h,40.5,51.4))}
    else{if(c125)c.junta(f09?orelhas09(o):bloco125(o));const nerv=(m,r0,r1,w0,w1,e,f)=>{for(let i=0;i<m;i++){const g=f+i/m*TAU,cs=Math.cos(g),sn=Math.sin(g);c.junta(placa([[r0,-e,1],[r1,-e,1],[r1,e,1],[r0,e,1]],w0,w1,{ch:.9}).move(([x,y,z])=>[o[0]+x*cs-y*sn,o[1]+x*sn+y*cs,z]))}};nerv(5,24,64,-6.6,4,2.2,.4);if(!c125)nerv(4,25,65,-40,-14,3.6,.5)}
    add('cubo_'+s,'aluminio_cubo',c,34);
    /* câmara, com o bico, e a fita que cobre os niples */
    const {R:RP,w}=PN[n],rc=(RP-10+230)/2,kr=(RP-10-230)/2-1,kz=w-6,el=k=>Array.from({length:36},(_,i)=>[rc+(kr-k)*Math.cos(i/36*TAU),(kz-k)*Math.sin(i/36*TAU)]);
    add('camara_'+s,'camara',giro(o,[...el(0),el(0)[0]],110),34);add('fita_'+s,'borracha',giro(o,[[227.2,-8],[228.4,-8],[228.4,8],[227.2,8],[227.2,-8]],110),34);
    const u=[-Math.cos(va),-Math.sin(va),0];add('valvula_'+s,'metal',J(torno(pol(232,va,0),u,[[0,-2],[4.2,-2],[4.2,44],[3.4,45],[3.4,49],[0,49]],18),torno(pol(221,va,0),u,[[4.2,0],[7.6,0],[7.6,4],[4.2,4]],6),torno(pol(190,va,0),u,[[0,-1],[5,-1],[5,11],[4,12.4],[0,12.4]],18)),34);
    const ad=(id,mat,b,f)=>add(id+'_'+s+'__corte',mat,J(ANG.map(g=>face(o,g,dens(b,2),f?.map(k=>dens(k,2))))),40);ad('aro','polido',PF(l));ad('cubo','aluminio_cubo',ks?FACE_KS:c125&&n==='tras'?(f09?FACE_F09:FACE_125):CUBO[n]);if(ks)ad('tambor','aco_escovado',[[65,-9],[69.4,-8],[69.4,-46],[67,-47.4],[65,-46]]);ad('camara','camara',el(0),[el(2.2)]);
  }
  return out}
