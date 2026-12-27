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
/* Para-lama traseiro de 2009 a 2012: pescoço com um V fundo no meio, ombros que alargam na altura da placa e a ponta que afina e arredonda.
   G: px da foto de lado para mm */
export function rabicho09(G){
  const a=G(106,195),b=G(34,274),ex=[b[0]-a[0],b[1]-a[1]],L=Math.hypot(...ex),t=ex.map(x=>x/L),n=[t[1],-t[0]],P={},F=[];
  /* fileiras: distância, meia largura, meia largura do V, fundo do V, dobra dos lados, altura do meio */
  const R=[[0,53,31,20,36,0],[.17,50,26,21,34,1],[.31,57,15,15,32,2],[.41,72,5,0,31,3],[.58,65,8,0,26,4],[.76,56,8,0,20,4],[.9,43,7,0,14,2.5]];
  const q=(s,z,d)=>[a[0]+t[0]*L*s+n[0]*d,a[1]+t[1]*L*s+n[1]*d,z];
  R.forEach(([s,w,v,f,d,h],i)=>{P['c'+i]=q(s,0,h-f);P['r'+i]=q(s,Math.max(2,v-(f?7:3)),h-f);P['v'+i]=q(s,v,h);P['m'+i]=q(s,v+(w-v)*.55,h-1);P['e'+i]=q(s,w,h-5);P['f'+i]=q(s,w+3,h-5-d)});
  Object.assign(P,{c7:q(1,0,0),r7:q(1,5,0),v7:q(.998,10,-.4),m7:q(.985,21,-1),e7:q(.95,32,-3),f7:q(.955,33,-13),k7:q(1.005,22,-9),l7:q(1.018,10,-8.5),o7:q(1.02,5,-8),p7:q(1.02,0,-8)});
  for(let i=0;i<7;i++)for(const [x,y] of ['cr','rv','vm','me','ef'])F.push([x+i,x+(i+1),y+(i+1),y+i]);
  F.push(['c7','r7','o7','p7'],['r7','v7','l7','o7'],['v7','m7','k7','l7'],['m7','e7','f7','k7']);
  return casco({pontos:P,faces:F,espelha:true,nivel:4,aba:2,fio:.6,fora:()=>[n[0],n[1],0],uv:p=>p.slice(0,2),
    vincos:[[['v0','v1','v2','v3'],2],[['r0','r1','r2','r3'],1.4],[['e0','e1','e2','e3','e4','e5','e6','e7','m7','v7','r7','c7'],1.3]],cantos:{e3:3,f3:2}});
}
