// Fatia da banda do pneu, cortada reto pelo meio da barrinha de desgaste (TWI). Só para a tela "Quando trocar".
// O sulco tem o dobro da fundura de verdade, para a diferença aparecer; o desenho dos gomos é simplificado.
import {contorno,Malha,mix,uni,dentro} from '../../carenagens/gerador/geo.mjs';
import Delaunator from '../../carenagens/gerador/node_modules/delaunator/index.js';
import {CD,CT} from './comum.mjs';
const COMP=60; // alturas a partir da linha R-7 do pneu inteiro
const RODAS={diant:{c:CD,R:321.5,w:46,aro:247,passo:34},tras:{c:CT,R:315,w:49.4,aro:222,passo:38}};
/* corta um polígono (a,l) em a>=x (s=1) ou a<=x (s=-1) */
const corta=(l,x,s)=>{const r=[];l.forEach((p,i)=>{const q=l[(i+1)%l.length],dp=(p[0]-x)*s,dq=(q[0]-x)*s;if(dp>=0)r.push(p);if(dp*dq<0){const t=dp/(dp-dq);r.push([x,mix(p[1],q[1],t)])}});return r};
const dens=(l,d)=>l.flatMap((a,i)=>{const b=l[(i+1)%l.length],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/d));return Array.from({length:n},(_,k)=>[mix(a[0],b[0],k/n),mix(a[1],b[1],k/n)])});
export function fatia(nome,gasta,medidas){
  const {c,R,w,aro,passo,k:K=1,largo:LARGO=9,fundo:FUNDO=-7,alto:ALTO=7,barra:BARRA=3,grosso:GROSSO=8}=medidas||RODAS[nome],h=R-aro;
  const pf=contorno([[0,R-7],[w*.3,R-8.5],[w*.62,R-7-7.5*K],[w*.86,R-7-18*K],[w*.97,R-7-31*K],[w,aro+h*.5]],1.5,false),ac=[0];for(let i=1;i<pf.length;i++)ac.push(ac[i-1]+Math.hypot(pf[i][0]-pf[i-1][0],pf[i][1]-pf[i-1][1]));
  const corte=pf.findIndex(p=>p[1]<R-7-(nome==='diant'?26:34)*K),L=ac[corte<0?pf.findIndex(p=>p[1]<aro+h*.5+(R-aro)*.12):corte]; // pneu baixo: corta pouco antes do fim do perfil
  const em=(l,alt)=>{const s=Math.sign(l)||1,q=Math.abs(l);let i=0;while(i<ac.length-2&&ac[i+1]<q)i++;const t=(q-ac[i])/(ac[i+1]-ac[i]),a=pf[i],b=pf[i+1],n=uni([a[1]-b[1],b[0]-a[0],0]).map(x=>-x),k=n[1]<0?-1:1;return [s*(mix(a[0],b[0],t)+k*n[0]*alt),mix(a[1],b[1],t)+k*n[1]*alt]};
  const P=(a,l,alt)=>{const [z,r]=em(l,alt),g=a/R;return [c[0]-r*Math.sin(g),c[1]+r*Math.cos(g),z]};
  /* altura da borracha: na gasta o meio desce até a barrinha e o ombro gasta menos */
  const topo=l=>{if(!gasta)return ALTO;let lo=FUNDO,hi=ALTO;const lim=R-7+FUNDO+BARRA;for(let i=0;i<18;i++){const m=(lo+hi)/2,[z,r]=em(l,m);r>lim-(z/60)**2*6?hi=m:lo=m}return Math.max(lo,FUNDO+BARRA)};
  const m=new Malha(),tri=(a,b,d)=>m.t.push([a,b,d]);
  /* carcaça: chão dos sulcos, lado de dentro, as duas beiradas e a ponta de trás */
  const nl=Math.round(2*L/2.5),na=20,folha=(alt,vira)=>{const o=m.v.length;for(let i=0;i<=na;i++)for(let j=0;j<=nl;j++)m.ponto(P(i/na*COMP,mix(-L,L,j/nl),alt));for(let i=0;i<na;i++)for(let j=0;j<nl;j++){const A=o+i*(nl+1)+j,B=A+1,C=A+nl+1,D=C+1;if(vira){tri(A,C,B);tri(B,C,D)}else{tri(A,B,C);tri(B,D,C)}}};
  folha(FUNDO,false);folha(FUNDO-GROSSO,true);
  for(const s of [1,-1]){const o=m.v.length;for(let i=0;i<=na;i++){m.ponto(P(i/na*COMP,s*L,FUNDO));m.ponto(P(i/na*COMP,s*L,FUNDO-GROSSO))}for(let i=0;i<na;i++){const A=o+2*i;s>0?(tri(A,A+1,A+2),tri(A+1,A+3,A+2)):(tri(A,A+2,A+1),tri(A+1,A+2,A+3))}}
  /* gomos: dois do meio em flecha e os dois do ombro, por passo */
  const G=[];for(const s of [1,-1])for(let k=-1;k<4;k++){const a0=k*passo-passo*.36+(s<0?3:-3),u=passo*.74,sk=.42;
    const q=(l0,l1,x0,x1)=>[[a0+x0+l0*sk,l0],[a0+x1+l0*sk,l0],[a0+x1+l1*sk,l1],[a0+x0+l1*sk,l1]].map(([a,l])=>[a,s*l]);
    G.push(q(LARGO,L*.5,0,u),q(L*.5+6,L*.93,-L*.17,u-L*.17))}
  const cortes=[[],[]];
  for(let g of G){g=corta(corta(g,0,1),COMP,-1);if(g.length<3)continue;
    let ar=0;g.forEach((p,i)=>{const q=g[(i+1)%g.length];ar+=p[0]*q[1]-q[0]*p[1]});if(Math.abs(ar)<30)continue;if(ar<0)g.reverse();
    for(const [i,x] of [0,COMP].entries()){const l=g.filter(p=>Math.abs(p[0]-x)<1e-6).map(p=>p[1]);if(l.length>1)cortes[i].push([Math.min(...l),Math.max(...l)])}
    const b=dens(g,3),n=b.length,borda=p=>p[0]<1e-6||p[0]>COMP-1e-6,cx=g.reduce((a,p)=>a+p[0],0)/g.length,cl=g.reduce((a,p)=>a+p[1],0)/g.length;
    const enc=b.map(p=>{const d=Math.hypot(p[0]-cx,p[1]-cl),k=(d-1)/d;return [borda(p)?p[0]:mix(cx,p[0],k),mix(cl,p[1],k)]}),mio=[];
    for(let a=2;a<COMP;a+=4)for(let l=-L;l<L;l+=4)if(dentro([a,l],enc.map(p=>[mix(cx,p[0],.9),mix(cl,p[1],.9)])))mio.push([a,l]);
    const o=m.v.length,top=[...enc,...mio];for(const p of b)m.ponto(P(...p,FUNDO-.3));for(const p of b)m.ponto(P(...p,topo(p[1])-.8));for(const p of top)m.ponto(P(...p,topo(p[1])));
    for(let r=0;r<2;r++)for(let i=0;i<n;i++){const j=(i+1)%n;if((b[i][0]<1e-6&&b[j][0]<1e-6)||(b[i][0]>COMP-1e-6&&b[j][0]>COMP-1e-6))continue;const A=o+r*n+i,B=o+r*n+j;tri(A,B+n,B);tri(A,A+n,B+n)}
    const T=Delaunator.from(top).triangles;for(let i=0;i<T.length;i+=3){const [x,y,z]=[T[i],T[i+1],T[i+2]],M=[0,1].map(e=>(top[x][e]+top[y][e]+top[z][e])/3);if(!dentro(M,enc))continue;const v=(top[y][0]-top[x][0])*(top[z][1]-top[x][1])-(top[y][1]-top[x][1])*(top[z][0]-top[x][0])>0;v?tri(o+2*n+x,o+2*n+z,o+2*n+y):tri(o+2*n+x,o+2*n+y,o+2*n+z)}}
  /* as duas faces cortadas, inteiras de borracha */
  const face=(M,a,l,vira)=>{const o=M.v.length,Q=l.map(([x,alt])=>em(x,alt));l.forEach(p=>M.ponto(P(a,...p)));const T=Delaunator.from(Q).triangles;for(let i=0;i<T.length;i+=3){const t=[T[i],T[i+1],T[i+2]],b=[0,1].map(e=>t.reduce((s,k)=>s+Q[k][e],0)/3);if(!dentro(b,Q))continue;const [x,y,z]=t,v=(Q[y][0]-Q[x][0])*(Q[z][1]-Q[x][1])-(Q[y][1]-Q[x][1])*(Q[z][0]-Q[x][0])>0;M.t.push(v!==vira?[o+x,o+z,o+y]:[o+x,o+y,o+z])}};
  const linha=(a,b,f)=>{const n=Math.max(1,Math.ceil(Math.abs(b-a)/1.5));return Array.from({length:n+1},(_,i)=>{const l=mix(a,b,i/n);return [l,f(l)]})};
  const contornoFace=cs=>{const r=[];let x=-L;for(const [a,b] of [...cs].sort((p,q)=>p[0]-q[0])){r.push(...linha(x,a,()=>FUNDO));r.push([a,topo(a)-.8],...linha(a+1,b-1,topo),[b,topo(b)-.8]);x=b}r.push(...linha(x,L,()=>FUNDO),...linha(L,-L,()=>FUNDO-GROSSO));return r};
  face(m,0,contornoFace(cortes[0]),false);face(m,COMP,contornoFace(cortes[1]),true);
  /* barrinha: atravessa o sulco do meio, cortada ao meio; a outra metade ficou no pedaço que saiu */
  const t=new Malha(),B=6,F=FUNDO-.2,A=FUNDO+BARRA+(gasta?.05:0),l0=-LARGO-.2,l1=LARGO+.2,n=8;
  {const o=t.v.length,anel=[[0,F],[0,A],[B-1.2,A],[B,F]];for(let j=0;j<=n;j++)for(const [a,alt] of anel)t.ponto(P(a-(alt===A&&a===0?.0:0),mix(l0,l1,j/n),alt));
    for(let j=0;j<n;j++)for(let k=1;k<3;k++){const X=o+j*4+k,Y=X+1,Z=X+4,W=Y+4;t.t.push([X,Z,Y],[Y,Z,W])}
    face(t,-.08,[...linha(l0,l1,()=>A),...linha(l1,l0,()=>F)],false)}
  return {pneu:m,barra:t,aponta:P(0,0,FUNDO+BARRA*.6)}}
