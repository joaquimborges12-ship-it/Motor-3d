// Lanterna de trás da Pop 110i, em mm, e o fim da rabeta que a segura. Medidas na foto oficial de lado (2019), com a câmera achada pelas rodas,
// na traseira exata (2016) e na de três quartos (2025): face quase em pé, lados fundos e chanfrados e o fundo virado para a frente.
import {Malha,grade,mix,lim} from './geo.mjs';
const J=(...l)=>l.reduce((m,x)=>m.junta(x),new Malha());
/* meio contorno, do alto para baixo: a face de trás e a beira que encosta na rabeta */
const FACE=[[-287,762,0],[-284,762,50],[-273,743,74],[-247,694,67],[-243,687,60],[-245,686,0]],
  BEIRA=[[-274,765,0],[-267,764,54],[-181,714,86],[-157,674,85],[-157,668,77],[-164,667,0]];
const T=[0,.24,.42,.68,.74,1],anda=(L,t)=>{let i=0;while(i<T.length-2&&t>T[i+1])i++;const k=(t-T[i])/(T[i+1]-T[i]);return L[i].map((v,e)=>mix(v,L[i+1][e],k))};
const dois=m=>J(m,m.espelhada());
/* t repete os cantos para a quina sair viva */
const passos=[...new Set(T.flatMap((a,i)=>i?Array.from({length:9},(_,k)=>mix(T[i-1],a,k/8)):[0]))];
const faixa=(f,n)=>grade((s,q)=>f(s,passos[Math.round(q*(passos.length-1))]),n,passos.length-1);
export function lanterna110(poe){
  /* A altura manda no x da face, que cai em pé para a frente; o meio sai 4 mm num bojo leve */
  const plano=y=>mix(-245,-287,lim((y-686)/76)),centro=(k,t)=>{const p=anda(FACE,t);return [plano(mix(725,p[1],k))+(p[0]-plano(p[1]))*k**3-(1-k**4)*4,mix(725,p[1],k),p[2]*k]};
  const lente=dois(faixa((s,t)=>centro(mix(.002,1,s),t),14));lente.uv=lente.v.map(([x,y,z])=>[z,770-y]);
  poe('r_lanterna_lente','lanterna_110',lente,20);
  /* chanfro da quina e os lados, até encostar no plástico */
  const lado=dois(faixa((s,t)=>{const a=centro(1,t),b=anda(BEIRA,t),k=s,q=Math.min(1,k/.08);return a.map((v,e)=>mix(v,b[e],k)+(e===2?Math.sign(v||0)*q*1.6*(1-k):0))},12));
  lado.uv=lado.v.map(([x,y,z])=>[-145-x,770-y]);poe('r_lanterna_lado','lanterna_110',lado,24);
  /* a lanterna fica embutida: parede preta entre ela e a beira da rabeta, e o plástico liso embaixo, até o para-lama da placa */
  const R=[[-279,765,56],[-268,757,73],[-189,716,107],[-164,676,107],[-164,640,105]],parede=t=>{const i=Math.min(3,Math.floor(t*4)),k=t*4-i;return R[i].map((v,e)=>mix(v,R[i+1][e],k))};
  poe('r_lanterna_nicho','preto',J(dois(grade((s,k)=>{const p=parede(s);return [p[0]+3+k*14,p[1]+2*(s<.75),p[2]-1.5-k*46]},16,3)),dois(grade((s,t)=>[mix(-277,-188,t),mix(777.5,779,t),mix(50,65,s)],2,4)),dois(grade((s,t)=>[-276,mix(766,777,s),mix(54,60,t)],2,2)),dois(grade((s,t)=>[mix(-168,-162,s)+t*3,mix(671,612,s),t*105],6,12))),34);
}
/* o topo do para-lama da placa para rente ao fundo da lanterna, sem dente */
export const rente=([x,y,z])=>[x,x<-158?Math.min(y,686-19*(x+245)/81-.6):y,z];
/* pontos do fim da rabeta no lugar certo (rabeta() e tampaRabeta() em plasticos-pop110.mjs) */
export const FIM_RABETA={t0:[-280,779,57.5],n0:[-281,765,57.5],t1:[-197,777,94],d1:[-190,781,57.5],k0:[-268,769,80],k1:[-206,750,110],b0:[-268,757,73],m:[-189,716,108],b1:[-164,676,108],g1:[-164,638,106]};
/* o lado da tampa corre reto e na mesma altura da rabeta: a emenda é um fio de 0,8 mm do começo ao fim */
export const FIM_TAMPA={a0:[-283,780,0],a1:[-280,779,56.7],b0:[-245,782,0],b1:[-243,779.8,56.7],c0:[-185,783.5,0],c1:[-190,781,56.7],e0:[-284,765,0],e1:[-281,765,56.7]};
