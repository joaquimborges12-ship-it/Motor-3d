// Peça de plástico pintado feita como na indústria: uma gaiola de poucos pontos, com vincos marcados, que o computador alisa (Catmull-Clark com vincos).
// Assim as quinas da peça ficam vivas onde a foto mostra quina e o resto fica liso, sem ondulação.
import {Malha,sub,soma,cruz,uni,dot,norma,mix} from './geo.mjs';
/* pontos: {nome:[x,y,z]}; faces: listas de nomes (3 ou 4 lados); vincos: [[lista de nomes, força]]; cantos: {nome:força}. Força 0 = liso, 1 a 2 = quina macia, 9 = quina viva.
   nivel: quantas vezes divide. espelha: junta a outra metade em z=0; `meio` é a força do vinco do meio. */
/* Vira as faces para todas rodarem no mesmo sentido: quem escreve a gaiola não precisa se preocupar com a ordem */
function mesmaVolta(faces){
  const f=faces.map(x=>[...x]),mapa=new Map(),feita=f.map(()=>0);f.forEach((x,q)=>x.forEach((a,i)=>{const b=x[(i+1)%x.length],k=a<b?a+'|'+b:b+'|'+a;if(!mapa.has(k))mapa.set(k,[]);mapa.get(k).push(q)}));
  for(const [k,l] of mapa)if(l.length>2)throw new Error('aresta com mais de duas faces: '+k);
  const tem=(x,a,b)=>x.some((n,i)=>n===a&&x[(i+1)%x.length]===b);let grupos=0;
  for(let s=0;s<f.length;s++){if(feita[s])continue;grupos++;feita[s]=1;const fila=[s];while(fila.length){const q=fila.pop();f[q].forEach((a,i)=>{const b=f[q][(i+1)%f[q].length];for(const r of mapa.get(a<b?a+'|'+b:b+'|'+a))if(!feita[r]){if(tem(f[r],a,b))f[r].reverse();feita[r]=1;fila.push(r)}})}}
  if(grupos>1)console.warn('casco com',grupos,'pedaços soltos');return f;
}
/* dobra: direção em que a borda vira para dentro; sem ela, a borda segue a face de cada lugar */
export function casco({pontos,faces,vincos=[],cantos={},nivel=3,espelha=false,meio=0,aba=6,fio=.9,fora,uv,dobra}){
  faces=mesmaVolta(faces);let P=[],F=[],S=new Map(),C=[];const id={};const K=(a,b)=>a<b?a+'_'+b:b+'_'+a;
  const poe=(n,p)=>{id[n]=P.length;P.push(p);C.push(cantos[n]||0)};
  for(const n in pontos)poe(n,pontos[n].slice(0,3));const N0=P.length,esp={};
  if(espelha)for(const n in pontos){const p=pontos[n];if(Math.abs(p[2])<1e-6)esp[n]=id[n];else{esp[n]=P.length;P.push([p[0],p[1],-p[2]]);C.push(cantos[n]||0)}}
  const usa=f=>f.map(n=>{if(!(n in id))throw new Error('ponto '+n);return id[n]});
  for(const f of faces){F.push(usa(f));if(espelha)F.push([...f].reverse().map(n=>esp[n]))}
  for(const [l,w] of vincos)for(let i=0;i<l.length-1;i++){usa([l[i],l[i+1]]);S.set(K(id[l[i]],id[l[i+1]]),w);if(espelha)S.set(K(esp[l[i]],esp[l[i+1]]),w)}
  if(espelha&&meio)for(const f of faces)for(let i=0;i<f.length;i++){const a=f[i],b=f[(i+1)%f.length];if(Math.abs(pontos[a][2])<1e-6&&Math.abs(pontos[b][2])<1e-6)S.set(K(id[a],id[b]),meio)}
  for(let nv=0;nv<nivel;nv++){
    const E=new Map(),viz=P.map(()=>[]),vf=P.map(()=>[]),fp=F.map(f=>f.reduce((s,i)=>soma(s,P[i],1/f.length),[0,0,0]));
    F.forEach((f,q)=>f.forEach((a,i)=>{vf[a].push(q);const b=f[(i+1)%f.length],k=K(a,b);if(!E.has(k))E.set(k,{a,b,f:[]});E.get(k).f.push(q)}));
    const NP=[],NC=[],NS=new Map();
    for(const [k,e] of E){e.s=e.f.length<2?99:(S.get(k)||0);viz[e.a].push(e);viz[e.b].push(e)}
    P.forEach((p,i)=>{const es=viz[i],n=es.length;if(!n){NP.push(p);NC.push(0);return}
      const dura=es.filter(e=>e.s>0),out=e=>P[e.a===i?e.b:e.a];let Q=[0,0,0],R=[0,0,0];vf[i].forEach(q=>Q=soma(Q,fp[q],1/vf[i].length));es.forEach(e=>R=soma(R,soma(P[e.a],P[e.b]).map(x=>x/2),1/n));
      const lisa=[0,1,2].map(c=>(Q[c]+2*R[c]+(n-3)*p[c])/n);let r=lisa,vin=dura.length>=2?(()=>{const h=[...dura].sort((x,y)=>y.s-x.s).slice(0,2);return [0,1,2].map(c=>.75*p[c]+.125*(out(h[0])[c]+out(h[1])[c]))})():lisa;
      if(dura.length===2){const s=(dura[0].s+dura[1].s)/2;r=s>=1?vin:[0,1,2].map(c=>mix(lisa[c],vin[c],s))}
      else if(dura.length>2){const s=dura.reduce((a,e)=>a+e.s,0)/dura.length;const b=dura.filter(e=>e.s>=99).length;r=s>=1||b?p:[0,1,2].map(c=>mix(lisa[c],p[c],s));if(b===2&&dura.length>2)r=[0,1,2].map(c=>.75*p[c]+.125*dura.filter(e=>e.s>=99).reduce((a,e)=>a+out(e)[c],0))}
      if(C[i]>0)r=C[i]>=1?p:[0,1,2].map(c=>mix(r[c],p[c],C[i]));NP.push(r);NC.push(Math.max(0,C[i]>=99?99:C[i]-1))});
    F.forEach((f,q)=>{NP.push(fp[q]);NC.push(0)});const f0=P.length;
    for(const e of E.values()){const m=soma(P[e.a],P[e.b]).map(x=>x/2);let r=m;if(e.f.length===2){const l=[0,1,2].map(c=>(P[e.a][c]+P[e.b][c]+fp[e.f[0]][c]+fp[e.f[1]][c])/4);r=e.s>=1?m:[0,1,2].map(c=>mix(l[c],m[c],e.s))}
      e.i=NP.length;NP.push(r);NC.push(0);const ns=e.s>=99?99:Math.max(0,e.s-1);if(ns>0&&e.f.length===2){NS.set(K(e.a,e.i),ns);NS.set(K(e.i,e.b),ns)}}
    const NF=[];F.forEach((f,q)=>f.forEach((a,i)=>{const b=f[(i+1)%f.length],z=f[(i-1+f.length)%f.length];NF.push([a,E.get(K(a,b)).i,f0+q,E.get(K(z,a)).i])}));
    P=NP;F=NF;S=NS;C=NC;
  }
  /* normais, borda e aba virada para dentro */
  const nr=P.map(()=>[0,0,0]);for(const f of F){const n=cruz(sub(P[f[2]],P[f[0]]),sub(P[f[3]],P[f[1]]));for(const i of f)nr[i]=soma(nr[i],n)}
  const inv=fora?(()=>{let s=0;P.forEach((p,i)=>s+=dot(nr[i],fora(p)));return s<0})():false;const nn=nr.map(n=>uni(inv?n.map(x=>-x):n));
  const cont=new Map();for(const f of F)f.forEach((a,i)=>{const b=f[(i+1)%4],k=K(a,b);cont.set(k,cont.has(k)?null:[a,b])});
  const bordas=[...cont.values()].filter(Boolean),naB=new Set(bordas.flat());
  const m=new Malha(),U=uv||(()=>[0,0]);P.forEach((p,i)=>m.ponto(naB.has(i)?soma(p,nn[i],-fio):p,U(p)));
  for(const f of F){const [a,b,c,d]=inv?[...f].reverse():f;m.t.push([a,b,c],[a,c,d])}
  const fundo=new Map();for(const i of naB)fundo.set(i,m.ponto(dobra?soma(P[i],dobra,aba):soma(P[i],nn[i],-fio-(aba.call?aba(P[i]):aba)),U(P[i])));
  for(const [a,b] of bordas){const A=fundo.get(a),B=fundo.get(b);m.t.push(...(inv?[[a,b,B],[a,B,A]]:[[b,a,A],[b,A,B]]))}
  m.base=P;return m;
}
