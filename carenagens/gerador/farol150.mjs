// Farol das Bros 150: vidro, borda clara em volta, espelho de facetas e capa da lâmpada, tudo das mesmas fileiras de pontos.
import {vidro,espelho,capa,aro} from './farol.mjs';
import {grade,mix} from './geo.mjs';
export function farol150({poe,F,c,a,b,e,lampada,y0,raio=[66,72]}){
  const L=Object.fromEntries(Object.entries({c,a,b,e}).map(([k,l])=>[k,l.map(q=>F(q[0],q[1],q[2]??0))])),V=vidro(L),l=F(...lampada,0),x=l[0]-19;
  poe('farol_lente','vidro',V.lente(),60);
  poe('farol_refletor','visor_farol',espelho(V.na,{y:l[1],raio,uv:p=>[(p[2]+110)/220,(p[1]-y0)/190]}).junta(aro(x,l[1],12.5)),42);
  /* borda clara: uma faixa em volta toda, logo atrás do vidro */
  const w=.075,n=160,v=(s,q)=>{const p=V.na(s,q);return [p[0]-1.1,p[1],p[2]]},anda=(t,k)=>{const g=t*4,i=Math.floor(g)%4,f=g-Math.floor(g),d=k*w,D=k*w*1.15;return i===0?v(D*.8,mix(-1+d,1-d,f)):i===1?v(mix(D*.8,1-D*.8,f),1-d):i===2?v(1-D*.8,mix(1-d,-1+d,f)):v(mix(1-D*.8,D*.8,f),-1+d)};
  poe('farol_borda','friso_vidro',grade((k,t)=>{const p=anda(t,k);return [p[0]-1.6*Math.sin(k*Math.PI),p[1],p[2]]},6,n),60);
  poe('farol_lampada','cromado',capa(x,l[1],12.5));
}
