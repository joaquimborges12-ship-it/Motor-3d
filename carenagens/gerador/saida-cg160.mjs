// Saída do escape no cabeçote da CG 160: a ponta do cano, a flange com os dois prisioneiros, a junta e as porcas.
// Medida no motor da área Motor, com o virabrequim em (659, 370) como em resto-cg.mjs. É a mesma saída da Bros 160 (escape160.mjs).
import {torno,contorno,chapa,circulo,Malha} from './geo.mjs';
import {anel} from './escape160.mjs';
const J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m};
/* centro da junta, para onde ela olha (15 graus para baixo) e os prisioneiros [altura, lado]. S(n,y,z): n para fora do motor */
const so=[781.4,511.2,0],sd=[Math.cos(Math.PI/12),-Math.sin(Math.PI/12),0],PRIS=[[14.55,19.95],[-7.96,-21.05]];
const S=(n,y=0,z=0)=>[so[0]+sd[0]*n-sd[1]*y,so[1]+sd[1]*n+sd[0]*y,so[2]+z];
/* do cano que sobe pela frente até a junta: [x, y, z]. Quem chama traz o cano até perto de (890, 432, 92) */
export const PONTA=[[884,468,85],[863,491,73],[838,499,57],[815,500,37],[798,503,18],[789,507.6,5],S(1.4)];
const orelha=([y,z],r=8.6)=>{const g=Math.atan2(y,z);return [-1.45,-.8,0,.8,1.45].map(k=>[z+r*Math.cos(g+k),y+r*Math.sin(g+k)])};
export function saida160(add,mat='preto'){
  const fl=contorno([...orelha(PRIS[0]),[0,19.5],[-12,15.5],...orelha(PRIS[1]),[0,-19.5],[12,-15.5]],2.5);
  add('flange_escape',mat,J(chapa(fl,[circulo(0,0,14.6,40),...PRIS.map(q=>circulo(q[1],q[0],4.5,18))],3.4,9).move(p=>S(p[2],p[1],p[0])),anel(so,sd,14.4,16.6,1.4,4,.5,44)),40);
  add('junta_escape','metal',anel(so,sd,13.6,16.5,-1.4,1.4,.5,44));
  add('porcas_escape','zinco',J(...PRIS.map(([y,z])=>J(anel(S(0,y,z),sd,4,7.4,10,11.4,.4,24),torno(S(0,y,z),sd,[[3.9,11.4],[6.9,11.4],[6.9,18],[6,19],[3.9,19]],6)))),36);
}
