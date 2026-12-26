// Vidro e espelho do farol das Bros, feitos das mesmas fileiras de pontos. O desenho das facetas é a textura visor_farol, em carenagens.js.
import {casco} from './casco.mjs';
import {Malha,torno,curva,mix,lim,grade} from './geo.mjs';
/* L: fileiras c (meio), a, b e e (beirada), de cima para baixo, já em mm */
export function vidro(L,{cantos={},vincos=[],aba=6}={}){
  const n=L.c.length,nomes=['c','a','b','e'],pontos={},faces=[];nomes.forEach(k=>L[k].forEach((p,i)=>pontos[k+i]=p));
  for(let j=0;j<3;j++)for(let i=0;i<n-1;i++)faces.push([nomes[j]+i,nomes[j+1]+i,nomes[j+1]+(i+1),nomes[j]+(i+1)]);
  const lente=()=>casco({pontos,faces,vincos,cantos:{e0:3,['e'+(n-1)]:2,...cantos},nivel:4,espelha:true,aba,fio:.4,fora:()=>[1,0,0]});
  const f=L.c.map((_,i)=>[0,1,2].map(k=>curva([...['e','b','a'].map(r=>[-L[r][i][2],L[r][i][k]*(k===2?-1:1)]),[0,L.c[i][k]],...['a','b','e'].map(r=>[L[r][i][2],L[r][i][k]])])));
  const largura=curva(L.e.map((p,i)=>[i/(n-1),p[2]])),na=(s,q)=>{const w=largura(s)*q;return [0,1,2].map(k=>curva(f.map((g,i)=>[i/(n-1),g[k](w)]))(s))};
  return {lente,na};
}
/* Espelho: centro da lâmpada (y), raios [altura, largura] da bacia, fundura em mm; cols são as colunas das facetas */
export function espelho(na,{y,raio,funda=52,cols=[-1,-.78,-.56,-.36,-.17,.17,.36,.56,.78,1],rec=1.8,pe=.88,uv}){
  const W=Math.max(...[0,.2,.4,.6,.8,1].map(s=>na(s,1)[2])),nu=150,cs=[];cols.slice(0,-1).forEach((a,i)=>{for(let k=0;k<=14;k++)cs.push([mix(a+(k?0:.0006),cols[i+1]-(k===14?.0006:0),k/14),i])});
  const m=grade((s,b)=>{const [q,i]=cs[Math.round(b*(cs.length-1))],p=na(s,q),r=Math.hypot((p[1]-y)/raio[0],p[2]/raio[1]),t=Math.max(0,1-r*r),beira=lim(Math.min(s,1-s,(1-Math.abs(q))*.7)*24),f=(q-cols[i])/(cols[i+1]-cols[i])-.5,L=(cols[i+1]-cols[i])*W;
    const faceta=lim((1-r)*4)*L*(.32*(.25-f*f)+(i%2?.13:-.13)*f),d=funda*t*t/(t+.16)+faceta;return [p[0]-rec-beira*(s>pe?1.5:2+d),p[1],p[2]]},nu,cs.length-1);
  m.uv=m.v.map(p=>uv(p));return m;
}
/* Capa redonda da lâmpada, no centro do espelho */
export const capa=(x,y,r=20)=>new Malha().junta(torno([x,y,0],[1,0,0],[[r*.8,-24],[r*.95,-8],[r,0],[r*.98,3],[r*.62,4],[r*.58,2.2],[r*.5,3.4],[0,4]],40));
/* Aro cromado em volta da capa. Vai junto do espelho, num canto liso da textura */
export const aro=(x,y,r)=>{const m=torno([x,y,0],[1,0,0],[[r+8.5,-14],[r+8,-3],[r+6.6,0],[r+4.6,.6],[r+2.6,-1],[r+1.6,-5],[r+1.4,-14]],56);m.uv=m.v.map(()=>[.5,.5]);return m};
