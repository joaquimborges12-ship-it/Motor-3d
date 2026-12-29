// Cubos da Biz 125: frente a tambor (130 mm, aberto para a esquerda), frente a disco e o de trás, com tambor na direita e a caixa dos coxins na esquerda.
// Perfis em (raio, z da moto). Por fora, as fotos das motos montadas; por dentro, o desenho do manual de 2009 (13-19 e 14-9). Medidas de dentro aproximadas.
import {J,TAU,Zd} from './comum.mjs';
import {giro} from './tambor.mjs';
import {placa,chapa,circulo} from '../../carenagens/gerador/geo.mjs';
/* aba: abas dos raios {r, z:[[a,b],[a,b]], dentro, rf} */
export const CUBOS={
 tambor:{face:[[69.4,-29],[70.2,-30.4],[76,-30],[79,-28.4],[80,-26.4],[91,-26.4],[92,-25.4],[92,-22.8],[91,-21.8],[80,-21.8],[76,-14],[73.4,-6],[73,4],[74,14],[79,19.8],[91,20.2],[92,21.2],[92,23.8],[91,24.8],[79,25.2],[66,27.6],[57,28.6],[40,31],[31,33],[28,36],[27,40.6],[26,41.4],[18.6,41.4],[18.6,24],[10,23],[10,6],[18.6,5],[18.6,-6],[19.4,-7.2],[23.4,-7.2],[24.6,-5],[26,18],[30,23],[56,23],[62,21],[64.8,17],[65,10],[69.4,9]],
  aba:{r:92,z:[[-26.4,-21.8],[20.2,24.8]],dentro:77,rf:86.4,zf:[-24.1,22.5]}},
 disco:{face:[[18.6,-39.4],[24,-39.4],[24.4,-34.4],[48,-34.4],[48.6,-33.6],[48.6,-29.6],[46,-27],[42,-18],[40.6,-10],[40.6,10],[38,20],[30,30],[28,34],[27,40.8],[26,41.4],[18.6,41.4],[18.6,24],[10,23],[10,-20],[18.6,-21]]},
 tras:{face:[[58.6,33],[59.4,35.6],[66,35.2],[69,33.4],[70,30],[70,-14],[68.6,-34],[67,-42],[65.6,-43.6],[62.4,-43.6],[61.4,-42],[61.4,-20],[59,-17.6],[25,-17.6],[23.6,-19],[23.6,-33],[22.6,-34],[18.6,-34],[18.6,-18],[10,-17],[10,2.6],[18.6,3.6],[18.6,17],[22,18],[23.4,16],[25,-7],[30,-11],[54,-11],[58.4,-8],[58.6,-4]],
  aba:{r:85,z:[[-28,-23.6],[23.6,28]],dentro:68,rf:79.4,zf:[-25.8,25.8]}}};
/* 2025 e 2026: o mesmo cubo de trás com o tambor de 130 mm, dez milímetros maior no raio */
const m130=l=>l.map(([r,z])=>[r>=54?r+10:r,z]);
CUBOS.tras130={face:m130(CUBOS.tras.face),aba:{...CUBOS.tras.aba,r:95,dentro:78,rf:89.4}};
export const FORRO={tambor:[[65,8],[69.4,9],[69.4,-29],[67,-30.4],[65,-29]],tras:[[55,-3.5],[58.6,-4.6],[58.6,33],[56.6,34.4],[55,33]]};
FORRO.tras130=m130(FORRO.tras);
export const FORRO_GASTO={tambor:[[66.2,1],[65,2],[65,8],[69.4,9],[69.4,-29],[67,-30.4],[65,-29],[65,-27],[66.2,-26]],tras:[[56.1,4],[55,3],[55,-3.5],[58.6,-4.6],[58.6,33],[56.6,34.4],[55,33],[55,31],[56.1,30]]};
FORRO_GASTO.tras130=m130(FORRO_GASTO.tras);
const raia=(o,n,r0,r1,w0,w1,e,f=0)=>J(...Array.from({length:n},(_,i)=>{const g=f+i/n*TAU,c=Math.cos(g),s=Math.sin(g);return placa([[r0,-e,1],[r1,-e,1],[r1,e,1],[r0,e,1]],w0,w1,{ch:.8}).move(([x,y,w])=>[o[0]+x*c-y*s,o[1]+x*s+y*c,w])}));
export function cuboBiz(tipo,o,raios){
  const q=CUBOS[tipo],pf=raios?q.face:q.aba?q.face.map(([r,z])=>[r>q.aba.dentro+4?q.aba.dentro+2:r,z]):q.face,m=J();
  if(raios&&q.aba){/* abas são chapas com os furos dos raios; o corpo passa por dentro delas */
    const d=q.aba.dentro+3;m.junta(giro(o,q.face.map(([r,z])=>[Math.min(r,d),z]),120));
    for(const [k,[a,b]] of q.aba.z.entries())m.junta(chapa(circulo(o[0],o[1],q.aba.r,108),[circulo(o[0],o[1],q.aba.dentro,90),...Array.from({length:18},(_,i)=>{const g=(5+10*k+20*i)/360*TAU;return circulo(o[0]+q.aba.rf*Math.cos(g),o[1]+q.aba.rf*Math.sin(g),2.6,14)})],a,b))}
  else m.junta(giro(o,pf,120));
  if(tipo==='tambor')m.junta(raia(o,6,24.8,60,14,23.4,1.8,.4));
  if(/^tras/.test(tipo)){const k=tipo==='tras'?0:10;m.junta(raia(o,5,22,56+k,-12,-4,2,.4)).junta(raia(o,4,23,61.6+k,-40,-17,3.4,.4+TAU/8))}
  return m}
