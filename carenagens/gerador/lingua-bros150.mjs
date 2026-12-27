// Para-lama traseiro das Bros 150: a língua abaulada de trás, com as laterais dobradas para dentro e a ponta redonda.
import {casco} from './casco.mjs';
import {mix} from './geo.mjs';
/* topo e pe: [x,y] do começo e da ponta; w0 e w1: meia largura em cima e embaixo; d0 e d1: altura da dobra dos lados; barriga: quanto a face é abaulada */
export function lingua({topo,pe,w0,w1,d0=34,d1=13,barriga=5,arco=4,sobe=0,gola}){
  const ex=[pe[0]-topo[0],pe[1]-topo[1]],L=Math.hypot(...ex),a=ex.map(x=>x/L),n=[a[1],-a[0]],P={},F=[],S=[-sobe,0,.3,.65,.88];
  const q=(s,z,d)=>{const e=-d+arco*Math.sin(Math.PI*Math.min(1,Math.max(0,s)));return [topo[0]+a[0]*L*s+n[0]*e,topo[1]+a[1]*L*s+n[1]*e,z]};
  S.forEach((s,i)=>{const w=mix(w0,w1,s),d=mix(d0,d1,Math.max(0,s));P['c'+i]=q(s,0,-barriga*.4);P['m'+i]=q(s,w*.62,0);P['e'+i]=q(s,w,barriga);P['f'+i]=q(s,w+5,barriga+d)});
  /* gola: por onde a língua emenda embaixo da lanterna: [x,y,meia largura] */
  if(gola){const [x,y,w]=gola;Object.assign(P,{c0:[x,y,0],m0:[x,y,w*.62],e0:[x+4,y-3,w],f0:[x+30,y-6,w+4]})}
  Object.assign(P,{c5:q(1,0,2),m5:q(.995,w1*.55,3),e5:q(.965,w1*.88,6),f5:q(.975,w1*.96,d1+7),g5:q(1.02,w1*.56,d1+5),h5:q(1.025,0,d1+4)});
  for(let i=0;i<5;i++)for(const [x,y] of ['cm','me','ef'])F.push([x+i,x+(i+1),y+(i+1),y+i]);
  F.push(['c5','m5','g5','h5'],['m5','e5','f5','g5']);
  return casco({pontos:P,faces:F,espelha:true,nivel:4,aba:2,fio:.6,fora:()=>[n[0],n[1],0],uv:p=>p.slice(0,2),
    vincos:[[['e0','e1','e2','e3','e4','e5','m5','c5'],.9]]});
}
