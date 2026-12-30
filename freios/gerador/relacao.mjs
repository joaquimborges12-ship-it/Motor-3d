// Relação: pinhão, coroa e corrente 428, novos e gastos. Sem nada, faz a da Bros 160 (16, 48 e 128 elos); as outras motos passam as medidas delas.
import {cil,torno,contorno,chapa,circulo,parafuso,allen,mix} from '../../carenagens/gerador/geo.mjs';
import {TAU,LD,Zd,Ze,J,CT as cT,PIN as pIN,CZ as cZ,DC as dC,DP as dP,PASSO,ELOS as eLOS} from './comum.mjs';
export function fabrica(o={}){const {CT,PIN,CZ,DC,DP,ELOS}={CT:cT,PIN:pIN,CZ:cZ,DC:dC,DP:dP,ELOS:eLOS,...o},rc=DC*PASSO/TAU,rp=DP*PASSO/TAU;
const pol=(r,g,z)=>[r*Math.cos(g),CT[1]+r*Math.sin(g),z],g6=i=>.35+i/6*TAU;
/* Dente novo é igual dos dois lados. O gasto afina, encurta e pende para o lado em que a corrente puxa. */
const DENTE=[[-.5,-4.2],[-.36,-3.6],[-.17,3.4],[-.07,5],[.07,5],[.17,3.4],[.36,-3.6]],GASTO=p=>[[-.5,-5.4],[-.3,-5],[-.02+.0*p,1.6],[.13*p,4.1],[.2*p,3.6],[.19*p,.4],[.3*p,-5.2]].sort((a,b)=>a[0]-b[0]);
const dentes=(c,n,r,d)=>{const l=[];for(let i=0;i<n;i++)for(const [o,h] of d){const g=(i+o)/n*TAU;l.push([c[0]+(r+h)*Math.cos(g),c[1]+(r+h)*Math.sin(g)])}return l};
function caminho(folga=0){const dx=PIN[0],dy=PIN[1]-CT[1],D=Math.hypot(dx,dy),th=Math.atan2(dy,dx),al=Math.acos((rc-rp)/D),cam=[],arco=(o,r,a,b)=>{const n=Math.ceil(Math.abs(b-a)*r/3);for(let i=0;i<=n;i++){const g=mix(a,b,i/n);cam.push([o[0]+r*Math.cos(g),o[1]+r*Math.sin(g)])}};
  arco(CT,rc,th+al,th+TAU-al);const a=cam.at(-1),b=[PIN[0]+rp*Math.cos(th-al),PIN[1]+rp*Math.sin(th-al)];for(let i=1;i<60;i++){const k=i/60;cam.push([mix(a[0],b[0],k),mix(a[1],b[1],k)-folga*4*k*(1-k)])}
  arco(PIN,rp,th-al,th+al);cam.push(cam[0]);const ac=[0];for(let i=1;i<cam.length;i++)ac.push(ac[i-1]+Math.hypot(cam[i][0]-cam[i-1][0],cam[i][1]-cam[i-1][1]));
  const tot=ac.at(-1);return {tot,elos:tot/PASSO,pt:k=>{const d=((k%ELOS)+ELOS)%ELOS/ELOS*tot;let i=0;while(ac[i+1]<d)i++;const t=(d-ac[i])/(ac[i+1]-ac[i]);return [mix(cam[i][0],cam[i+1][0],t),mix(cam[i][1],cam[i+1][1],t)]}}}
function corrente(folga,fino=0){const {pt}=caminho(folga);let em0=1;for(let i=1;i<ELOS;i+=2){const f=x=>Math.hypot(x[0]-300,x[1]-290);if(f(pt(i))<f(pt(em0)))em0=i}
  const co=J(),ei=J(),rebite=(p,z,s)=>torno([p[0],p[1],z],[0,0,s],[[2.6,-.4],[2.6,.2],[1.8,.4],[0,.4]],10);
  for(let i=0;i<ELOS;i++){const a=pt(i),b=pt(i+1),g=Math.atan2(b[1]-a[1],b[0]-a[0]),c=Math.cos(g),s=Math.sin(g),me=[(a[0]+b[0])/2,(a[1]+b[1])/2];
    const el=[[-6.4,5.4],[-3.4,4.9],[0,3.7],[3.4,4.9],[6.4,5.4],[10,4],[11.6,0],[10,-4],[6.4,-5.4],[3.4,-4.9],[0,-3.7],[-3.4,-4.9],[-6.4,-5.4],[-10,-4],[-11.6,0],[-10,4]].map(([x,y])=>[me[0]+x*c-y*s*(1-fino),me[1]+x*s+y*c*(1-fino)]);
    const z=i%2?6.3:4.3,d=i===em0?ei:co;d.junta(chapa(el,[],CZ-z-1.5,CZ-z)).junta(chapa(el,[],CZ+z,CZ+z+1.5));
    co.junta(cil([a[0],a[1],CZ-4.2],[a[0],a[1],CZ+4.2],4.25-fino,10));const e=i===em0||i===(em0+1)%ELOS?ei:co;e.junta(cil([a[0],a[1],CZ-7.8],[a[0],a[1],CZ+7.8],2.2,8)).junta(rebite(a,CZ-7.8,-1)).junta(rebite(a,CZ+7.8,1))}
  if(o.trava){/* trava da emenda: chapinha com a ponta fechada para o lado em que a corrente anda */const a=pt(em0),b=pt(em0+1),g=Math.atan2(b[1]-a[1],b[0]-a[0]),q=(x,y)=>[(a[0]+b[0])/2+x*Math.cos(g)-y*Math.sin(g),(a[1]+b[1])/2+x*Math.sin(g)+y*Math.cos(g)],z=CZ-7.8,s=o.trava*Math.sign(Math.cos(g)||1);
    ei.junta(chapa(contorno([[11,0],[9.6,3.6],[5.6,4.6],[0,3.4],[-5.6,4.5],[-11.4,5.6],[-11.8,2.6],[-9.4,1.3],[-7.8,2.2],[-6.2,2.5],[-4,1],[3.2,1],[4.4,2.3],[6.4,2.5],[8.4,1],[8.4,-1],[6.4,-2.5],[4.4,-2.3],[3.2,-1],[-4,-1],[-6.2,-2.5],[-7.8,-2.2],[-9.4,-1.3],[-11.8,-2.6],[-11.4,-5.6],[-5.6,-4.5],[0,-3.4],[5.6,-4.6],[9.6,-3.6]],1).map(([x,y])=>q(x*s,y)),[],z-1.6,z-.5))}
  return [co,ei]}
function relacao(){
  const out=[],add=(id,mat,m,a)=>out.push(['r_'+id,mat,m,a]);
  const rasgo=i=>{const g0=g6(i)+TAU/12,a=.21,l=[],q=(r,e)=>l.push([r*Math.cos(g0+e),CT[1]+r*Math.sin(g0+e)]);for(let k=0;k<=16;k++)q(77,mix(-a,a,k/16));for(let k=1;k<5;k++)q(mix(77,66,k/5),a);for(let k=0;k<=16;k++)q(66,mix(a,-a,k/16));for(let k=1;k<5;k++)q(mix(66,77,k/5),-a);return l};
  const furC=()=>[...(o.furos?.()||[circulo(0,CT[1],56,84),...Array.from({length:6},(_,i)=>rasgo(i)),...Array.from({length:6},(_,i)=>circulo(70*Math.cos(g6(i)),CT[1]+70*Math.sin(g6(i)),4.3,18))])];
  const est=()=>{const e=[];for(let i=0;i<6;i++)for(const [o,r] of [[-.42,8.6],[-.2,8.6],[-.18,10.4],[0,10.5],[.18,10.4],[.2,8.6]]){const g=(i+o)/6*TAU;e.push([PIN[0]+r*Math.cos(g),PIN[1]+r*Math.sin(g)])}return e},miolo=()=>torno([...PIN,CZ],Zd,[[11,3],[17,3],[17,7],[15.5,8],[11,8]],40);
  /* A roda gira para a frente: de lado esquerdo, com x para a frente, o ângulo diminui. A corrente puxa a coroa para um lado do dente e o pinhão empurra pelo outro. */
  add('coroa','aco_escovado',chapa(dentes(CT,DC,rc,DENTE),furC(),CZ-3,CZ+3),28);add('coroa__gasta','aco_escovado',chapa(dentes(CT,DC,rc,GASTO(1)),furC(),CZ-2.7,CZ+2.7),28);
  add('pinhao','aco_escovado',J(chapa(dentes(PIN,DP,rp,DENTE),[est()],CZ-3.2,CZ+3.2),miolo()),28);add('pinhao__gasta','aco_escovado',J(chapa(dentes(PIN,DP,rp,GASTO(1)),[est()],CZ-2.8,CZ+2.8),miolo()),28);
  const parP=LD.map(q=>[PIN[0],PIN[1]+13.4*q]);
  add('placa_pinhao','zinco',chapa(contorno([[-14,-12],[-6,-17],[6,-17],[14,-12],[17,0],[14,12],[6,17],[-6,17],[-14,12],[-17,0]],4).map(p=>[p[0]+PIN[0],p[1]+PIN[1]]),[est().map(p=>[PIN[0]+(p[0]-PIN[0])*1.02,PIN[1]+(p[1]-PIN[1])*1.02])],CZ-6.2,CZ-3.6),30);
  add('paraf_placa_pinhao','zinco',J(parP.map(p=>J(parafuso([...p,CZ-6.2],Ze,4.2,o.cabeca||5),cil([...p,CZ-6.6],[...p,CZ+6],2.9,12)))),34);
  if(o.parafusos)o.parafusos(add);else{
  add('paraf_coroa','zinco',J(Array.from({length:6},(_,i)=>J(allen(pol(70,g6(i),CZ-3.4),Ze,6.4),cil(pol(70,g6(i),CZ-3),pol(70,g6(i),-35.8),4,14)))),34);
  add('porca_coroa','zinco',J(Array.from({length:6},(_,i)=>J(torno(pol(70,g6(i),-44.4),Zd,[[4.1,0],[8.6,0],[8.6,1.2],[7,1.9]],24),torno(pol(70,g6(i),-44.4),Zd,[[7,1.2],[7,7],[6,8.2],[4.1,8.2]],6)))),34);
  }
  const [a,b]=corrente(0);add('corrente','aco_escuro',a,30);add('emenda_corrente','zinco',b,30);
  const [c,d]=corrente(o.folga||34,.12);add('corrente__gasta','aco_escuro',J(c,d),30);
  return out;
}
return {caminho,relacao}}
export const {caminho,relacao}=fabrica({cabeca:2.6});
