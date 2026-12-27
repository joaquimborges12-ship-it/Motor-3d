// Visor e farol das duas Pop 100, em mm na moto montada, medidos nas fotos das peças soltas (visor 61300 e farol, de frente e de três quartos).
import {tubo,torno,grade,curva,mix,lim,Malha} from './geo.mjs';
import {vidro,espelho} from './farol.mjs';
const J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m};
/* ---------- Visor: cúpula suave, larga em cima, ombro em bico dos lados e a beira de baixo em V aberto, com um chanfro em toda a volta ---------- */
/* A peça vista de frente fica no plano que vai do alto (C0) até o bico de baixo; v anda nesse plano, w para o lado e h é quanto a face sobe dele. */
const C0=[998,989],D=[.717,-.697],N=[.697,.717];
/* contorno medido: [v, meia largura] de cima para baixo, com o canto redondo */
const BEIRA=[[0,0],[1.5,24],[6,48],[13,68],[24,83],[42,90],[62,96],[80.5,101],[106,96],[130,89],[152,82.5],[176,77],[184,62],[193,38],[200,16],[202,0]];
const meio=curva([[-6,-3],[0,0],[25,8],[51,13],[80,15.5],[111,15.5],[140,13.5],[166,10],[185,5.5],[202,0]]),queda=curva([[0,22],[24,29],[80,37],[130,35],[176,31],[202,26]]),larg=curva([[0,78],[24,89],[80,101],[130,91],[176,79],[202,74]]);
const alto=(v,w)=>{const a=Math.abs(w)/larg(v);return meio(v)-queda(v)*(.5*a*a+.5*a**6)};
const poePlano=(v,w,h)=>[C0[0]+D[0]*v+N[0]*h,C0[1]+D[1]*v+N[1]*h,w];
export function visor100(){
  /* anéis do meio até a quina do chanfro, o chanfro e a aba virada para dentro; o contorno dá a volta inteira */
  const n=BEIRA.length-1,a=[0];BEIRA.forEach((q,i)=>{if(i)a.push(a[i-1]+Math.hypot(q[0]-BEIRA[i-1][0],q[1]-BEIRA[i-1][1]))});
  const V=curva(BEIRA.map((q,i)=>[a[i]/a[n],q[0]])),W=curva(BEIRA.map((q,i)=>[a[i]/a[n],q[1]])),cv=92,R=[0,.08,.16,.24,.32,.4,.48,.56,.64,.72,.79,.85,.9,.94,.97,.99,1],nr=R.length;
  const m=grade((s,t)=>{const u=1-Math.abs(1-2*t),lado=t<.5?1:-1,v0=V(u),w0=W(u),L=Math.hypot(v0-cv,w0),ch=mix(5.5,9,lim((v0-150)/30)),k=1-ch/L,i=Math.round(s*(nr+3)),P=(r,d)=>{const v=cv+(v0-cv)*r,w=w0*r;return poePlano(v*1.09,w*lado,alto(v,w)-d)};
    if(i<nr)return P(R[i]*k,0);const e=i-nr;return e===0?P(1-ch*.25/L,ch*.42):e===1?P(1,ch*.62):e===2?P(1-.5/L,ch*.62+3):P(1-1.5/L,ch*.62+8)},nr+3,160);
  m.uv=m.v.map(([x,y,z])=>[z,1100-y]);return m;
}
/* ---------- Farol: vidro largo em cima, estreito embaixo e com a beira de baixo em arco; espelho com facetas em pé e triângulos nos cantos ---------- */
export function farol100(poe){
  const c=[[1150,840],[1168,809],[1179,781],[1185,752],[1183,727],[1172,702]],e=[[1086,845,85],[1104,812,80],[1117,784,75],[1128,754,70],[1132,731,66],[1131,713,61]],fila=(q,fx,b)=>c.map((p,i)=>[mix(p[0],e[i][0],fx),mix(p[1],e[i][1],fx),e[i][2]*q]),y=766,x=1150;
  const V=vidro({c:c.map(p=>[...p,0]),a:fila(.36,.08),b:fila(.72,.37),e},{cantos:{e0:1.6,e5:1.6},aba:8});
  poe('farol_lente','vidro',V.lente(),60);
  poe('farol_refletor','visor_farol100',espelho(V.na,{y,raio:[62,80],funda:46,cols:[-1,-.86,-.71,-.56,-.42,-.29,-.17,-.06,.06,.17,.29,.42,.56,.71,.86,1],uv:p=>[(p[2]+110)/220,(p[1]-680)/190]}),42);
  /* capa redonda da lâmpada com o aro em volta */
  poe('farol_lampada','prata',torno([x-3,y,0],[1,0,0],[[19,-26],[19,-3],[17.5,0],[14.5,.6],[13.4,-1.6],[13,-6]],48),40);
  poe('farol_soquete','inox',torno([x-3,y,0],[1,0,0],[[13,-20],[12.8,-2],[11.5,-.6],[0,0]],40),40);
  /* borracha preta em volta da lente */
  const l=[...e,[1158,703.5,31],[1172,700,0]],volta=[...l,...l.slice(0,-1).reverse().map(p=>[p[0],p[1],-p[2]])];
  poe('farol_guarnicao','preto',J(tubo(volta.map(p=>[p[0]-4,p[1]-(p[1]<720?2:0),p[2]+Math.sign(p[2])*1]),2.6,{lados:10,passo:5})),36);
}
