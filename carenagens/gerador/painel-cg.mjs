// Painel da CG 160 visto por quem pilota: moldura de quinas que fecha até a beirada da bolha, janelinha de um botão de cada lado e o mostrador digital.
// Três formas: 'quinas' (janela grande com conta-giros: Titan 2016 a 2024, Fan 2018 a 2024), 'duas' (visor estreito e a janela das luzes em cima: Start 2016 a 2024, Fan 2016 e 2017)
// e 'largo' (vidro de cantos cortados, todas de 2025 e 2026). Medidas em mm no plano do painel, tiradas das fotos de frente da Start 2023, da Titan 2024 e da Titan 2025.
import {casco} from './casco.mjs';
import {Malha,chapa,contorno,placa,tubo,uni,mix} from './geo.mjs';
const linhas=g=>{const pontos={},faces=[],n=Object.keys(g);n.forEach(k=>g[k].forEach((p,i)=>pontos[k+i]=p));for(let a=0;a<n.length-1;a++)for(let i=0;i<g[n[a]].length-1;i++)faces.push([n[a]+i,n[a]+(i+1),n[a+1]+(i+1),n[a+1]+i]);return {pontos,faces}},seq=(k,a,b)=>Array.from({length:b-a+1},(_,i)=>k+(a+i));
/* Beirada de trás da bolha, do lado de quem pilota: para cada distância do meio, o ponto da borda mais para trás */
export function beirada(m,zs,alto=960){
  const chave=p=>p.map(x=>Math.round(x*50)).join(),conta=new Map(),onde=new Map();
  for(const t of m.t)for(let i=0;i<3;i++){const a=m.v[t[i]],b=m.v[t[(i+1)%3]],A=chave(a),B=chave(b),k=A<B?A+'|'+B:B+'|'+A;conta.set(k,(conta.get(k)||0)+1);onde.set(k,[a,b])}
  const borda=[...conta].filter(([,n])=>n===1).flatMap(([k])=>onde.get(k)).filter(p=>p[1]>alto&&p[2]>-.5);
  return zs.map(z=>borda.filter(p=>Math.abs(p[2]-z)<5).sort((a,b)=>a[0]-b[0])[0]).filter(Boolean);
}
export function painelCG(add,{bolha,centro=[1003,1010],n=[-.74,.67],forma='quinas',zs=[0,24,48,68,88,102,114],desce=3}){
  const N=uni([...n,0]),b=[N[1],-N[0],0],sobe=forma==='largo'?0:5,c=[centro[0]+b[0]*sobe,centro[1]+b[1]*sobe,0],P=(x,y,z)=>[c[0]+b[0]*y+N[0]*z,c[1]+b[1]*y+N[1]*z,x],Q=p=>{const d=[p[0]-c[0],p[1]-c[1]];return [p[2],d[0]*b[0]+d[1]*b[1],d[0]*N[0]+d[1]*N[1]]};
  /* a moldura entra um pouco por baixo da bolha, para não sobrar fresta */
  const aro=beirada(bolha,zs).map(Q).map(([x,y,z],i)=>[i?x*1.01:0,y-1.5,z-desce]),pt=l=>l.map(p=>P(...p)),largo=forma==='largo',duas=forma==='duas',[a0,,a1,,a2,,a3]=aro,meia=l=>l.flatMap((p,i)=>i<3?[p,p.map((x,k)=>(x+l[i+1][k])/2)]:[p]),I=[2,4,6,7,8];
  if(process.env.VE)console.log(JSON.stringify(aro.map(p=>p.map(Math.round))));
  const J=duas?[[0,14,0],[56,14,0],[66,12,0],[64,-8,0],[60,-28,0],[36,-28,0],[0,-28,0]]:largo?[[0,37,0],[60,37,0],[82,20,0],[82,0,0],[79,-22,0],[62,-31,0],[0,-31,0]]:[[0,38,0],[43,38,0],[63,24,0],[69,0,0],[67,-28,0],[36,-28,0],[0,-28,0]],
    F=duas?[[0,21,8],[60,21,8],[75,17,9],[74,-9,10],[69,-37,10],[38,-37,9],[0,-37,9]]:largo?[[0,43,6],[63,43,6],[89,23,6],[89,-1,6],[86,-27,6],[65,-38,6],[0,-38,6]]:[[0,46,9],[46,46,9],[72,28,10],[79,1,10],[75,-37,10],[38,-37,9],[0,-37,9]];
  const G=largo?[a0,a1,a2,a3,[a3[0]*.93,-52,-16],[66,-66,-18],[0,-62,-16]]:[a0,a1,a2,a3,[95,-55,-7],[54,-64,-14],[0,-47,1]];
  const g=linhas({d:pt(meia(J.map(([x,y])=>[x,y,-1]))),f:pt(meia(F)),g:pt([...aro.slice(0,7),...G.slice(4)])});
  const m=casco({...g,vincos:[[seq('f',0,9),4],...seq('',1,8).map(i=>[['f'+i,'g'+i],4]),...I.map(i=>[['d'+i,'f'+i],3])],cantos:Object.fromEntries([1,2,3,4,5,6,7,8].map(i=>['g'+i,3])),nivel:3,espelha:true,aba:14,fio:0,fora:()=>N});
  add('painel',largo?'preto_fosco':'fosco',m,16);
  /* saia: fecha por baixo, para não se ver o farol por dentro */
  const J2=J.concat(J.slice(1,-1).reverse().map(([x,y])=>[-x,y]));
  const v=chapa(J2.map(([x,y])=>[x,y]),[],0,1),X=largo?82:66,y0=largo?-31:duas?-28:-26,H=largo?68:duas?42:62;v.uv=v.v.map(p=>[(p[0]+X)/(2*X),(p[1]-y0)/H]);add('visor_painel',largo?'visor_cg25':duas?'visor_cg_start':'visor_cg',v.move(p=>P(-p[0],p[1],p[2]-2)),40);
  if(largo){const r=new Malha(),A=J2;A.forEach((p,i)=>{const q=A[(i+1)%A.length];r.junta(tubo([P(p[0]*.985,p[1]*.97,.6),P(q[0]*.985,q[1]*.97,.6)],1.3,{lados:8}))});add('aro_visor','inox',r,40)}
  const bt=new Malha(),cova=new Malha(),cx=largo?73:0;
  /* altura da moldura, no plano do painel, embaixo de um ponto */
  const plano=m.v.map(Q),alt=(x,y)=>{let z=-1e9;for(const t of m.t){const [a,b,c]=t.map(i=>plano[i]),d=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);if(Math.abs(d)<1e-6)continue;const u=((x-a[0])*(c[1]-a[1])-(y-a[1])*(c[0]-a[0]))/d,v=((b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]))/d;if(u>-.01&&v>-.01&&u+v<1.01)z=Math.max(z,a[2]+u*(b[2]-a[2])+v*(c[2]-a[2]))}return z};
  for(const s of [1,-1]){if(largo){/* só do lado esquerdo, partido em dois */if(s<0)for(const k of [0,1])bt.junta(placa(contorno(k?[[-7,1],[7,1],[7,7],[4,12],[-4,12],[-7,7]]:[[-7,-1],[-7,-7],[-4,-12],[4,-12],[7,-7],[7,-1]],1),0,3,{ch:1}).move(p=>P(p[0]+cx*s,p[1]-5,p[2]-.5)));continue}
    /* botão em losango no fundo de um rebaixo de quinas, na metade de baixo, junto do canto do visor */
    const bx=mix(F[4][0],G[4][0],.42),by=mix(F[4][1],a3[1],.3)+3,L=[[-6,-17],[6,-18],[12,-6],[9,11],[-3,17],[-10,4]],anel=(k,h)=>L.map(([x,y])=>{const X=bx+x*k,Y=by+y*k;return P(s*X,Y,alt(X,Y)+h)}),A=[anel(1.42,-1.5),anel(1.38,.6),anel(1.2,2.4),anel(.96,-.6)],T=[anel(.88,-1),anel(.88,2.6),anel(.7,3.8)];
    for(const [M,R,tampa] of [[cova,A],[bt,T,1]]){const q=(a,b,c)=>{const n=M.v.length;M.v.push(a,b,c);M.uv.push([0,0],[0,0],[0,0]);M.t.push(s>0?[n,n+1,n+2]:[n,n+2,n+1])};
      for(let i=0;i<R.length-1;i++)for(let k=0;k<6;k++){const d=(k+1)%6;q(R[i][k],R[i][d],R[i+1][d]);q(R[i][k],R[i+1][d],R[i+1][k])}
      if(tampa){const t=R.at(-1);for(let k=1;k<5;k++)q(t[0],t[k],t[k+1])}}}
  if(cova.v.length)add('rebaixo_botao','fosco',cova,5);
  /* janela das luzes, em cima do visor estreito, deitada na face da moldura */
  if(duas){const y=[25,42],zf=v=>8.6-(v-21)*(8-a0[2])/(a0[1]-21),q=chapa([[-55,y[0]],[55,y[0]],[58,y[0]+7],[50,y[1]],[-50,y[1]],[-58,y[0]+7]],[],0,1);q.uv=q.v.map(p=>[(p[0]+58)/116,(p[1]-y[0])/(y[1]-y[0])]);add('luzes_painel','luzes_cg',q.move(p=>P(-p[0],p[1],zf(p[1])+p[2]+1.4)),30);
    add('fundo_luzes','preto_brilho',placa([[-57,y[0]-2],[57,y[0]-2],[61,y[0]+7],[52,y[1]+2],[-52,y[1]+2],[-61,y[0]+7]],-3,1,{ch:1,passo:12}).move(p=>P(p[0],p[1],zf(p[1])+p[2])),30)}
  add('botao_painel',largo?'textura_cg2':'textura_cg2',bt,30);
  if(!largo)add('placa_painel','preto_brilho',placa(contorno([[-12,-8],[12,-8],[13,-6],[11,7],[-11,7],[-13,-6]],1),0,2.4,{ch:.8}).move(p=>P(p[0]*.9,p[1]*.55-42.5,p[2]+4.5)),30);
}
