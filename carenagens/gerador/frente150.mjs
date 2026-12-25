// Conjunto da frente das 150 e 125: carenagem do farol de uma peça só, lente, refletor de uma lâmpada e a tampa de trás.
import {curva,painel,grade,torno,allen,Malha,mix,lim,suave} from './geo.mjs';
import {esp,maior} from './base.mjs';
const dif=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],vet=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],un=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)},esc=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
/* Malha com a normal exata da superfície, para duas partes da mesma peça se encontrarem sem emenda. `para`: lado de fora */
const normal=(S,s,t)=>{const e=.004,q=x=>lim(x);return un(vet(dif(S(q(s+e),t),S(q(s-e),t)),dif(S(s,q(t+e)),S(s,q(t-e)))))};
function lisa(S,nu,nv,para){const m=new Malha();for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const p=S(i/nu,j/nv);let n=normal(S,i/nu,j/nv);if(esc(n,para(p))<0)n=n.map(x=>-x);m.n[m.ponto(p)]=n}
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+1,c=a+nv+1,d=c+1;for(const t of [[a,b,c],[b,d,c]]){const [x,y,z]=t.map(k=>m.v[k]);m.t.push(esc(vet(dif(y,x),dif(z,x)),m.n[t[0]])<0?[t[0],t[2],t[1]]:t)}}
  return m}
/* Espessura na beira */
const beira=(S,a,b)=>grade((s,k)=>{const x=mix(a[0],b[0],s),y=mix(a[1],b[1],s),p=S(x,y);let n=normal(S,x,y);if(n[0]*1+Math.sign(p[2])*n[2]<0)n=n.map(q=>-q);return p.map((q,i)=>q-n[i]*5*k)},70,2);
/* F: foto para mm. mm: tamanho do px. meio: u do contorno da frente em cada altura. recuo: quanto a frente recua, em px, a 90 mm do meio.
   larg: meia largura máxima em cada altura. fora: [v,u] da beira de trás, em cima do farol. pernas: pares [ponto de fora, ponto de dentro] descendo pelos lados do farol; dentro com u nulo quer dizer no meio da moto. lente: [z,v]. preto: tampa de trás vista de lado. */
export function frente150({poe,F:F0,mm,meio,recuo,larg,fora,pernas,vincos=[],lente,centro,raio,preto,zPreto,paraf}){
  /* a perspectiva da foto entra aos poucos, para não marcar um vinco no meio da peça */
  const F=(u,v,z)=>{const q=F0(u,v,Math.hypot(z,40)-40);return [q[0],q[1],z]};
  const c=curva(meio),r=curva(recuo),lb=curva(larg),uF=(z,h)=>c(h)-r(h)*(z/90)**2,dF=(z,h,rec=0)=>F(uF(z,h)-rec,h,z);
  const de=(meia,P,o={})=>painel({borda:esp(meia),P,fora:[1,.2,0],h:4,dobra:1.4,mm,aba:8,...o});
  const zL=(u,v)=>{const z=-maior(-90*Math.sqrt(Math.max(0,(c(v)-u)/r(v))),-lb(v),14);return z+suave(18,50,z)*vincos.reduce((a,[f,alt,l])=>a+alt*Math.exp(-((f(u,v)/l)**2)),0)};
  /* Peça única: em cima, uma malha que vai de um lado ao outro; embaixo, uma de cada lado do farol, seguindo os pares [fora, dentro] do contorno */
  const S=(u,v)=>F(u,v,zL(u,v)),uFora=curva(fora),[v0c,v1c]=[fora[0][0],fora.at(-1)[0]];
  const cima=(s,t)=>{const v=mix(v0c,v1c,s),a=mix(-1,1,t),b=Math.abs(a),u=mix(c(v),uFora(v),b*b),p=S(u,v);return [p[0],p[1],Math.sign(a)*p[2]]};
  const pares=(s)=>{const g=s*(pernas.length-1),i=Math.min(pernas.length-2,Math.floor(g)),f=g-i,pt=p=>p[0]===null?[c(p[1]),p[1]]:p,q=(a,b)=>[mix(a[0],b[0],f),mix(a[1],b[1],f)];return [q(pernas[i][0],pernas[i+1][0]),pernas[i][1][0]===null&&pernas[i+1][1][0]===null?pt([null,mix(pernas[i][1][1],pernas[i+1][1][1],f)]):q(pt(pernas[i][1]),pt(pernas[i+1][1]))]};
  const baixo=(s,t)=>{const [o,d]=pares(s),v=mix(o[1],d[1],t);return S(Math.min(c(v),mix(o[0],d[0],t*(2-t))),v)};
  const m=lisa(cima,60,96,p=>[1,.2,Math.sign(p[2])*.6]);for(const b of [[[0,0],[0,1]],[[0,0],[1,0]],[[0,1],[1,1]],[[1,0],[1,1]]])m.junta(beira(cima,...b));
  const l=lisa(baixo,90,34,()=>[.5,0,1]);for(const b of [[[0,0],[1,0]],[[0,1],[1,1]],[[1,0],[1,1]]])l.junta(beira(baixo,...b));
  m.junta(l).junta(l,true);poe('bico','bico',m,60);
  poe('farol_lente','vidro',de(lente,(z,h)=>dF(z,h,.8),{aba:4,dobra:1.2,h:3}));
  poe('farol_refletor','cromo',de(lente.map(p=>[p[0]*.97,mix(p[1],centro,.02),p[2]]),(z,h)=>{const q=dF(z,h,3),k=Math.hypot(z/raio[0],(h-centro)/raio[1]);return [q[0]-52*Math.exp(-1.1*k*k)+1.3*Math.sin(z*.42)*lim(k*1.4-.5),q[1],z]},{aba:1,dobra:.7,h:2.4}),30);
  {const p=F(uF(0,centro),centro);poe('farol_lampada','lampada',torno([p[0]-52,p[1],0],[1,0,0],[[9,-4],[9,10],[11,14],[11,24],[8,30],[0,32]],28))}
  const t=new Malha(),tl=painel({borda:preto,P:(u,v)=>F(u,v,zPreto(u,v)),h:3.6,dobra:1.5,mm,aba:9});t.junta(tl).junta(tl,true);
  const vs=preto.map(p=>p[1]),v0=Math.min(...vs)+2,v1=Math.max(...vs)-2,tras=v=>Math.min(...preto.filter(p=>Math.abs(p[1]-v)<(v1-v0)*.3).map(p=>p[0]));
  const us=curva([0,.25,.5,.75,1].map(k=>{const v=mix(v0,v1,k);return [v,tras(v)]}));
  t.junta(grade((s,q)=>{const v=mix(v0,v1,s),u=us(v)+4,w=zPreto(u,v)-5,a=mix(-1,1,q);return F(u+2+5*(1-a*a),v,w*a)},16,16));
  poe('tras_farol','fosco',t);
  {const pf=new Malha();for(const s of [1,-1]){const p=F(...paraf,0);pf.junta(allen([p[0],p[1],(zPreto(...paraf)+1)*s],[0,0,s],6))}poe('paraf_tras_farol','zinco',pf)}
}
