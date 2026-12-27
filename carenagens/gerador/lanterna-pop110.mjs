// Lanterna de trás da Pop 110i, em mm, e o fim da rabeta que a segura. Medidas na foto oficial de lado (2019), com a câmera achada pelas rodas,
// na traseira exata (2016) e na de três quartos (2025): face quase em pé, lados fundos e chanfrados e o fundo virado para a frente.
import {Malha,grade,mix,lim} from './geo.mjs';
const J=(...l)=>l.reduce((m,x)=>m.junta(x),new Malha());
/* meio contorno, do alto para baixo: a face de trás e a beira que encosta na rabeta */
const FACE=[[-290,762,0],[-287,762,60],[-275,741,86],[-250,694,77],[-246,687,69],[-248,686,0]],
  BEIRA=[[-274,765,0],[-267,764,65],[-181,714,97],[-157,674,96],[-157,668,88],[-164,667,0]];
const T=[0,.24,.42,.68,.74,1],anda=(L,t)=>{let i=0;while(i<T.length-2&&t>T[i+1])i++;const k=(t-T[i])/(T[i+1]-T[i]);return L[i].map((v,e)=>mix(v,L[i+1][e],k))};
const dois=m=>J(m,m.espelhada());
/* t repete os cantos para a quina sair viva */
const passos=[...new Set(T.flatMap((a,i)=>i?Array.from({length:9},(_,k)=>mix(T[i-1],a,k/8)):[0]))];
const faixa=(f,n)=>grade((s,q)=>f(s,passos[Math.round(q*(passos.length-1))]),n,passos.length-1);
export function lanterna110(poe){
  /* A altura manda no x da face, que cai em pé para a frente; o meio sai 4 mm num bojo leve */
  const plano=y=>mix(-248,-290,lim((y-686)/76)),centro=(k,t)=>{const p=anda(FACE,t);return [plano(mix(725,p[1],k))+(p[0]-plano(p[1]))*k**3-(1-k**4)*4,mix(725,p[1],k),p[2]*k]};
  const lente=dois(faixa((s,t)=>centro(mix(.002,1,s),t),14));lente.uv=lente.v.map(([x,y,z])=>[z,770-y]);
  poe('r_lanterna_lente','fundo_lente',lente,20);
  /* chanfro da quina e os lados, até encostar no plástico */
  const lado=dois(faixa((s,t)=>{const a=centro(1,t),b=anda(BEIRA,t),k=s,q=Math.min(1,k/.08);return a.map((v,e)=>mix(v,b[e],k)+(e===2?Math.sign(v||0)*q*1.6*(1-k):0))},12));
  lado.uv=lado.v.map(([x,y,z])=>[-145-x,770-y]);poe('r_lanterna_lado','fundo_lente',lado,24);
  /* plástico preto que fecha embaixo dela, até o para-lama da placa */
  poe('r_lanterna_nicho','preto',dois(grade((s,t)=>{const z=mix(0,95,t);return [mix(-170,-163,s)+t*3,mix(671,612,s),z]},6,12)),34);
}
/* pontos do fim da rabeta no lugar certo (rabeta() e tampaRabeta() em plasticos-pop110.mjs) */
export const FIM_RABETA={t0:[-277,778,62],t1:[-197,777,90],d1:[-197,780,62],k0:[-279,767,67],k1:[-206,755,104],b0:[-262,757,75],m:[-188,718,99],b1:[-163,676,99],g1:[-163,638,97]};
export const FIM_TAMPA={a0:[-282,779,0],a1:[-277,778,62],b0:[-245,784,0],b1:[-243,782,63],c0:[-185,788,0],c1:[-185,784,62],e0:[-281,766,0],e1:[-278,766,63]};
