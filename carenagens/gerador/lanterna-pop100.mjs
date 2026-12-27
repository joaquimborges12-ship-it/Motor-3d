// Lanterna de trás da Pop 100 (2007 a 2015), em mm: uma lente só, em ferradura, vermelha no meio e âmbar nas pontas que correm ao lado do banco.
// Os cortes foram ajustados pelo contorno da peça solta (duas fotos) e da lanterna montada na moto.
import {Malha,grade,mix,tubo} from './geo.mjs';
const J=(...l)=>l.reduce((m,x)=>m.junta(x),new Malha());
/* cada corte, do meio para a ponta: beira de cima, beira de baixo e quanto a lente estufa para fora */
export const CORTES=[
  [[-260,761,0],[-186,665,0],[-24,-8,0]],
  [[-246,765,56],[-174,664,49],[-24,-5,6]],
  [[-203,756,80],[-155,656,79],[-15,-8,17]],
  [[-143,731,85],[-132,652,98],[-9,-11,17]],
  [[-106,680,90],[-110,681,105],[0,0,0]]];
const US=[0,.3,.55,.78,1];
/* curva suave pelos cortes; o meio é espelhado, para não fazer bico */
const passa=(C,u)=>{let i=0;while(i<US.length-2&&u>US[i+1])i++;const h=US[i+1]-US[i],t=(u-US[i])/h,esp=C[1].map((l,k)=>[l[0],l[1],-l[2]]),em=n=>n<0?[-US[1],esp]:[US[n],C[n]];
  const [ua,A]=em(i-1),[ub,B]=em(i),[uc,D]=em(i+1),[ud,E]=i+2<US.length?em(i+2):[1.2,C[4].map((l,k)=>l.map((v,e)=>2*v-C[3][k][e]))];
  return B.map((l,k)=>l.map((v,e)=>{const m0=(D[k][e]-A[k][e])/(uc-ua)*h,m1=(E[k][e]-B[k][e])/(ud-ub)*h,q=t*t,c=q*t;return (2*c-3*q+1)*v+(c-2*q+t)*m0+(3*q-2*c)*D[k][e]+(c-q)*m1}))};
/* ponta redonda: a altura do corte fecha como num arco */
const PONTA=.74;
export function lente(C=CORTES){
  const S=C.slice(0,4),c3=C[3];
  /* além do quarto corte a altura segue a do quarto e é o arco que fecha */
  const X=[...S,[0,1,2].map(k=>k===2?c3[2].map(v=>v*.5):C[4][k].map((v,e)=>v+(k?-1:1)*(c3[0][e]-c3[1][e])/2*.8))];
  return (u,v,d=0)=>{const [T,B,G]=passa(X,u),q=u<PONTA?1:Math.max(0,1-((u-PONTA)/(1-PONTA))**2.4)**(1/2.4),a=(.08+.92*v)*Math.PI,c=Math.cos(a),s=Math.sin(a)**.8;
    return [0,1,2].map(e=>{const m=(T[e]+B[e])/2,n=Math.hypot(...G)||1;return m+c*(T[e]-B[e])/2*q*(1-d/60)+s*G[e]*(.35+.65*q)-G[e]/n*d})};
}
/* o vinco entre o vermelho e o âmbar: quase reto, 60% da largura em cima e 49% embaixo */
const divisa=v=>mix(.355,.34,v);
/* textura: na ponta, comprimento e altura no plano inclinado dela; no meio, de lado a lado e de cima para baixo */
export const uvPonta=([x,y])=>[(x+250)*.87-(y-764)*.49,(x+250)*-.49-(y-764)*.87];
const uvMeio=([x,y,z])=>[z,Math.max(0,764-y)],comUv=(m,f)=>{m.uv=m.v.map(f);return m};
export function lanterna100(poe){
  const P=lente(),dois=m=>J(m,m.espelhada());
  const tampo=grade((s,k)=>{const p=P(s*.97,0);return [p[0],p[1]-k*(1-k)*8,p[2]*(2*k-1)]},40,8);
  poe('r_lanterna_meio','acrilico',J(comUv(dois(grade((s,t)=>P(s*divisa(t),t),16,32)),uvMeio),comUv(tampo,([x,y,z])=>[z,-4])),60);
  poe('r_lanterna_ponta','acrilico',comUv(dois(grade((s,t)=>P(mix(divisa(t),1,s),t),40,32)),uvPonta),60);
  /* friso fino e baixo na emenda das duas cores */
  poe('r_lanterna_risco','fundo_lente',dois(tubo(Array.from({length:21},(_,i)=>P(divisa(i/20),i/20,.5)),1,{lados:6,passo:9})),40);
  /* a peça é fechada: tampo embaixo do banco (na peça do meio) e a dobra vermelha da beira de baixo */
  poe('r_lanterna_corpo','fundo_lente',dois(grade((s,k)=>{const p=P(s,1);return [p[0]+(1-k)*7,p[1]+(1-k)*3,p[2]*(1-(1-k)*.04)]},50,2)),40);
  /* plástico preto do para-lama: o fundo onde ela assenta e o beiço que acompanha a ponta redonda até encontrar a lateral */
  const beira=t=>{const v=t<.5?0:1,u=.8+.2*Math.sin(Math.PI*Math.min(t,1-t));return P(Math.min(u,.999),v)};
  /* a boca do para-lama, de cima para baixo (pontos t5, h4 e v0 de paralamaTras), um pouco para dentro dele */
  const boca=t=>{const q=2*t-1;return [mix(-88,-92,t)+19*(1-q*q),mix(714,644,t)-(1-q*q)*12,mix(110,97,t)+(1-q*q)*9]};
  poe('r_lanterna_berco','preto',J(grade((s,k)=>{const a=2*s-1,p=P(Math.abs(a)*.99,1),z=Math.sign(a)*p[2];return [p[0]+5+k*55,mix(p[1]+3,642,k),z]},60,4),
    /* aba que sobe por trás dela até embaixo do banco */
    dois(grade((s,k)=>{const p=P(mix(.45,.97,1-s),0);return [p[0]+4+k*16,p[1]-4+k*16,p[2]-2+k*11]},30,3)),
    dois(grade((s,k)=>{const p=beira(s),q=boca(s),f=Math.sin(k*Math.PI/2);return [mix(p[0]-3,q[0],k),mix(p[1],q[1],k),mix(p[2]-2,q[2],f)]},48,8))),40);
}
export const casca=C=>{const P=lente(C),m=grade((s,t)=>P(s,1-t),30,16),t=grade((s,k)=>{const p=P(s*.9,0);return [p[0],p[1],p[2]*(1-2*k)]},24,2);return J(m,m.espelhada(),t)};
