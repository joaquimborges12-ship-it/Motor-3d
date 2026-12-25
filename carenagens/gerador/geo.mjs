// Ferramentas de geometria das carenagens. Medidas em milímetros: X para a frente, Y para cima, Z para a direita da moto.
import Delaunator from 'delaunator';
export const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],soma=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k];
export const cruz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
export const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],norma=a=>Math.hypot(...a),uni=a=>{const n=norma(a)||1;return a.map(x=>x/n)};
export const mix=(a,b,t)=>a+(b-a)*t,lim=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),suave=(a,b,x)=>{const t=lim((x-a)/(b-a));return t*t*(3-2*t)};

/* Curva monótona por pontos [x,y]: não passa dos valores dados. */
export function curva(pts){
  const p=[...pts].sort((a,b)=>a[0]-b[0]),n=p.length,h=[],d=[],m=[];
  for(let i=0;i<n-1;i++){h[i]=p[i+1][0]-p[i][0];d[i]=(p[i+1][1]-p[i][1])/h[i]}
  m[0]=d[0];m[n-1]=d[n-2];
  for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:(3*(h[i-1]+h[i]))/((2*h[i]+h[i-1])/d[i-1]+(h[i]+2*h[i-1])/d[i]);
  return x=>{
    if(x<=p[0][0])return p[0][1];if(x>=p[n-1][0])return p[n-1][1];
    let i=0;while(x>p[i+1][0])i++;const t=(x-p[i][0])/h[i],t2=t*t,t3=t2*t;
    return (2*t3-3*t2+1)*p[i][1]+(t3-2*t2+t)*h[i]*m[i]+(-2*t3+3*t2)*p[i+1][1]+(t3-t2)*h[i]*m[i+1];
  };
}
/* Superfície lisa (thin plate) por pontos [u,v,valor]. `liso`: quanto pode se afastar dos pontos para não ondular. */
export function campo(pts,liso=0){
  const n=pts.length,N=n+3,A=Array.from({length:N},()=>new Float64Array(N+1)),k=(a,b,c,d)=>{const r=(a-c)**2+(b-d)**2;return r<1e-9?0:r*Math.log(r)/2};
  const s=100,q=pts.map(p=>[p[0]/s,p[1]/s,p[2]]);
  for(let i=0;i<n;i++){for(let j=0;j<n;j++)A[i][j]=k(q[i][0],q[i][1],q[j][0],q[j][1]);
    A[i][i]-=liso;A[i][n]=1;A[i][n+1]=q[i][0];A[i][n+2]=q[i][1];A[n][i]=1;A[n+1][i]=q[i][0];A[n+2][i]=q[i][1];A[i][N]=q[i][2]}
  for(let c=0;c<N;c++){let b=c;for(let r=c+1;r<N;r++)if(Math.abs(A[r][c])>Math.abs(A[b][c]))b=r;[A[c],A[b]]=[A[b],A[c]];
    for(let r=0;r<N;r++)if(r!==c){const f=A[r][c]/A[c][c];if(f)for(let j=c;j<=N;j++)A[r][j]-=f*A[c][j]}}
  const w=A.map((r,i)=>r[N]/r[i]);
  return (u,v)=>{u/=s;v/=s;let z=w[n]+w[n+1]*u+w[n+2]*v;for(let i=0;i<n;i++)z+=w[i]*k(u,v,q[i][0],q[i][1]);return z};
}
/* Contorno: [u,v] passa liso, [u,v,1] é canto vivo. Devolve pontos a cada `passo`. */
export function contorno(pts,passo,fecha=true){
  const n=pts.length,out=[],m=fecha?n:n-1;
  for(let i=0;i<m;i++){
    const p1=pts[i],p2=pts[(i+1)%n],p0=p1[2]||(!fecha&&i===0)?p1:pts[(i-1+n)%n],p3=p2[2]||(!fecha&&i===m-1)?p2:pts[(i+2)%n];
    const L=Math.hypot(p2[0]-p1[0],p2[1]-p1[1]),k=Math.max(1,Math.round(L/passo));
    const d=(a,b)=>Math.sqrt(Math.hypot(a[0]-b[0],a[1]-b[1]))||1e-3,t1=d(p0,p1),t2=t1+d(p1,p2),t3=t2+d(p2,p3);
    for(let j=0;j<k;j++){
      const t=mix(t1,t2,j/k),c=e=>{const A1=t1<2e-3?p1[e]:(t1-t)/t1*p0[e]+t/t1*p1[e],A2=(t2-t)/(t2-t1)*p1[e]+(t-t1)/(t2-t1)*p2[e],A3=t3-t2<2e-3?p2[e]:(t3-t)/(t3-t2)*p2[e]+(t-t2)/(t3-t2)*p3[e];
        const B1=(t2-t)/t2*A1+t/t2*A2,B2=(t3-t)/(t3-t1)*A2+(t-t1)/(t3-t1)*A3;return (t2-t)/(t2-t1)*B1+(t-t1)/(t2-t1)*B2};
      out.push([c(0),c(1)]);
    }
  }
  if(!fecha)out.push(pts[n-1].slice(0,2));
  return out;
}
export const dentro=(p,poly)=>{let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
export function distancia(p,linha,fecha=true){
  let m=1e9,s=1;const n=linha.length;
  for(let i=0;i<(fecha?n:n-1);i++){const a=linha[i],b=linha[(i+1)%n],x=b[0]-a[0],y=b[1]-a[1],L=x*x+y*y||1e-9,t=lim(((p[0]-a[0])*x+(p[1]-a[1])*y)/L),d=Math.hypot(p[0]-a[0]-t*x,p[1]-a[1]-t*y);
    if(d<m){m=d;s=Math.sign(x*(p[1]-a[1])-y*(p[0]-a[0]))||1}}
  return [m,s];
}

export class Malha{
  constructor(){this.v=[];this.uv=[];this.t=[];this.n=[]}   // n: normal exata da superfície, quando se conhece
  ponto(p,uv=[0,0]){this.v.push(p);this.uv.push(uv);return this.v.length-1}
  junta(m,espelha=false){const b=this.v.length;for(let i=0;i<m.v.length;i++){const k=this.ponto(espelha?[m.v[i][0],m.v[i][1],-m.v[i][2]]:m.v[i],m.uv[i]),q=m.n[i];if(q)this.n[k]=espelha?[q[0],q[1],-q[2]]:q}
    for(const [a,c,d] of m.t)this.t.push(espelha?[b+a,b+d,b+c]:[b+a,b+c,b+d]);return this}
  espelhada(){return new Malha().junta(this,true)}
  move(f){this.v=this.v.map(f);this.n=[];return this}
}
/* Peça de chapa ou plástico injetado: contorno recortado numa superfície P(u,v), com borda virada e furos. */
export function painel({borda,furos=[],P,fora=[0,0,1],h=5,dobra=1.6,mm=2.262,aba=7,uv=(u,v)=>[u,v],linhas=[]}){
  const m=new Malha(),B=contorno(borda,h*.55),F=furos.map(f=>contorno(f,h*.55)),aneis=[B,...F],e=.4;
  const N=(u,v)=>{let n=uni(cruz(sub(P(u+e,v),P(u-e,v)),sub(P(u,v+e),P(u,v-e))));return dot(n,typeof fora==='function'?fora(u,v):fora)<0?n.map(x=>-x):n};
  const ok=p=>dentro(p,B)&&!F.some(f=>dentro(p,f)),dist=p=>Math.min(...aneis.map(a=>distancia(p,a)[0]));
  const pts=[],d=[];for(const a of aneis)for(const p of a){pts.push(p);d.push(0)}
  const r=dobra;
  for(const k of [.3,.65,1])for(const a of aneis)for(let i=0;i<a.length;i++){
    const A=a[(i-1+a.length)%a.length],C=a[(i+1)%a.length],L=Math.hypot(C[0]-A[0],C[1]-A[1])||1;
    for(const s of [1,-1]){const p=[a[i][0]-s*(C[1]-A[1])/L*r*k,a[i][1]+s*(C[0]-A[0])/L*r*k];if(ok(p)&&dist(p)>r*k*.93){pts.push(p);d.push(r*k)}}
  }
  /* fileiras de pontos ao longo de cada vinco, para a quina sair reta: linhas = [[pontos, largura]] */
  const jaTem=new Set(),cel=p=>Math.round(p[0]/(h*.3))+','+Math.round(p[1]/(h*.3));
  for(const [l,w] of linhas){const n=l.length;const nk=Math.max(2,Math.round(w/(h*.55)));for(const k of [0,...Array.from({length:nk},(_,i)=>(i+1)/nk).flatMap(x=>[x,-x])])for(let i=0;i<n;i++){const A=l[Math.max(0,i-1)],C=l[Math.min(n-1,i+1)],L=Math.hypot(C[0]-A[0],C[1]-A[1])||1,p=[l[i][0]-(C[1]-A[1])/L*w*k,l[i][1]+(C[0]-A[0])/L*w*k];
    if(!ok(p))continue;const q=dist(p),c=cel(p);if(q>r+h*.12&&(k===0||!jaTem.has(c))){jaTem.add(c);pts.push(p);d.push(q)}}}
  const us=B.map(p=>p[0]),vs=B.map(p=>p[1]);let l=0;
  for(let v=Math.min(...vs);v<Math.max(...vs);v+=h*.866,l++)for(let u=Math.min(...us)+(l%2)*h/2;u<Math.max(...us);u+=h){const p=[u,v];if(ok(p)){const q=dist(p);if(q>r+h*.45&&!linhas.some(([l,w])=>distancia(p,l,false)[0]<w+h*.3)){pts.push(p);d.push(q)}}}
  pts.forEach((p,i)=>{const t=1-lim(d[i]/r),f=r*mm*(1-Math.sqrt(1-t*t*.98));const k=m.ponto(soma(P(...p),N(...p),-f),uv(...p));if(d[i]>=r*.99)m.n[k]=N(...p)});
  const T=Delaunator.from(pts).triangles;
  for(let i=0;i<T.length;i+=3){const [a,b,c]=[T[i],T[i+1],T[i+2]],g=[(pts[a][0]+pts[b][0]+pts[c][0])/3,(pts[a][1]+pts[b][1]+pts[c][1])/3];if(ok(g))orienta(m,[a,b,c],N(...g))}
  let k=0;for(const a of aneis){const n0=m.v.length;for(const p of a)m.ponto(soma(P(...p),N(...p),-r*mm-aba),uv(...p));
    for(let i=0;i<a.length;i++){const j=(i+1)%a.length;m.t.push([k+i,k+j,n0+j],[k+i,n0+j,n0+i])}k+=a.length}
  return m;
}
function orienta(m,t,n){const [a,b,c]=t.map(i=>m.v[i]);m.t.push(dot(cruz(sub(b,a),sub(c,a)),n)<0?[t[0],t[2],t[1]]:t)}
/* Superfície em grade, P(s,t) com s e t de 0 a 1. */
export function grade(P,nu,nv,{fecha=false,tampa=false}={}){
  const m=new Malha();for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++)m.ponto(P(i/nu,j/nv),[i/nu,j/nv]);
  const k=nv+1;for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*k+j;m.t.push([a,a+1,a+k+1],[a,a+k+1,a+k])}
  if(tampa)for(const i of [0,nu]){let c=[0,0,0];for(let j=0;j<nv;j++)c=soma(c,m.v[i*k+j],1/nv);const o=m.ponto(c);for(let j=0;j<nv;j++){const a=m.ponto(m.v[i*k+j]),b=m.ponto(m.v[i*k+j+1]);m.t.push(i?[a,b,o]:[b,a,o])}}
  return m;
}
const base=d=>{d=uni(d);const a=uni(cruz(d,Math.abs(d[1])<.9?[0,1,0]:[1,0,0]));return [a,cruz(d,a),d]};
/* Tubo por pontos 3D. r pode ser número ou função de 0 a 1. */
export function tubo(pts,r,{lados=12,passo=14,fecha=false}={}){
  const c=[];const n=pts.length;
  for(let i=0;i<n-1;i++){const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2,k=n<3?1:Math.max(2,Math.ceil(norma(sub(p2,p1))/passo));
    for(let j=0;j<k;j++){const t=j/k,t2=t*t,t3=t2*t;c.push([0,1,2].map(e=>.5*(2*p1[e]+(p2[e]-p0[e])*t+(2*p0[e]-5*p1[e]+4*p2[e]-p3[e])*t2+(3*p1[e]-p0[e]-3*p2[e]+p3[e])*t3)))}}
  c.push(pts[n-1]);let [a]=base(sub(c[1],c[0]));const q=c.map((p,i)=>{const d=uni(sub(c[Math.min(i+1,c.length-1)],c[Math.max(i-1,0)]));a=uni(soma(a,d,-dot(a,d)));return [p,a,cruz(d,a)]});
  return grade((s,t)=>{const [p,x,y]=q[Math.round(s*(c.length-1))],R=typeof r==='function'?r(s):r,g=t*2*Math.PI;return soma(soma(p,x,R*Math.cos(g)),y,R*Math.sin(g))},c.length-1,lados,{tampa:!fecha});
}
export const cil=(a,b,r,lados=24,r2=r)=>tubo([a,b],s=>mix(r,r2,s),{lados});
/* Torno: perfil [[raio,altura]] girado no eixo d, a partir do ponto o. */
export function torno(o,d,perfil,lados=48){const [x,y,z]=base(d);return grade((s,t)=>{const [r,h]=perfil[Math.round(s*(perfil.length-1))],g=t*2*Math.PI;return soma(soma(soma(o,z,h),x,r*Math.cos(g)),y,r*Math.sin(g))},perfil.length-1,lados)}
/* Placa: polígono em (x,y) com espessura em Z e quina chanfrada. */
export function placa(borda,z0,z1,{passo=8,ch=1.5}={}){
  const B=contorno(borda,passo),m=new Malha(),n=B.length,c=[0,1].map(e=>B.reduce((s,p)=>s+p[e],0)/n);
  const enc=k=>B.map((p,i)=>{const a=B[(i-1+n)%n],b=B[(i+1)%n],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1;let q=[p[0]-(b[1]-a[1])/L*k,p[1]+(b[0]-a[0])/L*k];if(!dentro(q,B))q=[2*p[0]-q[0],2*p[1]-q[1]];return q});
  const I=enc(ch),aneis=[[I,z0],[B,z0+ch],[B,z1-ch],[I,z1]];
  for(const [a,z] of aneis)for(const p of a)m.ponto([p[0],p[1],z]);
  for(let k=0;k<3;k++)for(let i=0;i<n;i++){const j=(i+1)%n,a=k*n;m.t.push([a+i,a+j,a+n+j],[a+i,a+n+j,a+n+i])}
  const T=Delaunator.from(I).triangles;for(let i=0;i<T.length;i+=3){const [a,b,d]=[T[i],T[i+1],T[i+2]],g=[(I[a][0]+I[b][0]+I[d][0])/3,(I[a][1]+I[b][1]+I[d][1])/3];if(dentro(g,I))m.t.push([a,b,d],[3*n+a,3*n+d,3*n+b])}
  return m;
}
export const caixa=(c,[l,a,p],ch=2)=>placa([[c[0]-l/2,c[1]-a/2,1],[c[0]+l/2,c[1]-a/2,1],[c[0]+l/2,c[1]+a/2,1],[c[0]-l/2,c[1]+a/2,1]],c[2]-p/2,c[2]+p/2,{passo:1e4,ch});

/* Normais com quina viva acima do ângulo dado; junta os pontos iguais. */
export function acabamento(m,angulo=34){
  const chave=new Map(),id=m.v.map(p=>{const k=p.map(x=>Math.round(x*20)).join();if(!chave.has(k))chave.set(k,chave.size);return chave.get(k)});
  const fn=[],viz=Array.from({length:chave.size},()=>[]),cos=Math.cos(angulo*Math.PI/180);
  const t=m.t.filter(([a,b,c])=>id[a]!==id[b]&&id[b]!==id[c]&&id[a]!==id[c]);
  t.forEach((f,i)=>{const n=cruz(sub(m.v[f[1]],m.v[f[0]]),sub(m.v[f[2]],m.v[f[0]]));fn.push([n,uni(n)]);f.forEach(v=>viz[id[v]].push(i))});
  const pos=[],nor=[],uv=[],idx=[],mapa=new Map();
  t.forEach((f,i)=>f.forEach(v=>{let n=[0,0,0];for(const j of viz[id[v]])if(dot(fn[i][1],fn[j][1])>cos)n=soma(n,fn[j][0]);n=uni(n);if(m.n[v])n=dot(n,m.n[v])<0?m.n[v].map(x=>-x):m.n[v];
    const k=id[v]+'|'+n.map(x=>Math.round(x*40)).join()+'|'+m.uv[v].map(x=>Math.round(x*4)).join();if(!mapa.has(k)){mapa.set(k,mapa.size);pos.push(...m.v[v]);nor.push(...n);uv.push(...m.uv[v])}idx.push(mapa.get(k))}));
  return {pos,nor,uv,idx};
}
/* Chapa plana com furos, em (x,y), de z0 a z1. `borda` e `furos` são listas de pontos já prontas. */
export function chapa(borda,furos,z0,z1){
  const m=new Malha(),aneis=[borda,...furos],pts=aneis.flat(),n=pts.length;for(const z of [z0,z1])for(const p of pts)m.ponto([p[0],p[1],z]);
  const T=Delaunator.from(pts).triangles;
  for(let i=0;i<T.length;i+=3){const [a,b,c]=[T[i],T[i+1],T[i+2]],g=[(pts[a][0]+pts[b][0]+pts[c][0])/3,(pts[a][1]+pts[b][1]+pts[c][1])/3];if(!dentro(g,borda)||furos.some(f=>dentro(g,f)))continue;
    const s=(pts[b][0]-pts[a][0])*(pts[c][1]-pts[a][1])-(pts[b][1]-pts[a][1])*(pts[c][0]-pts[a][0])>0;m.t.push(s?[n+a,n+b,n+c]:[n+a,n+c,n+b],s?[a,c,b]:[a,b,c])}
  let k=0;aneis.forEach((a,q)=>{let ar=0;for(let i=0;i<a.length;i++){const p=a[i],r=a[(i+1)%a.length];ar+=p[0]*r[1]-r[0]*p[1]}const inv=(ar>0)===(q===0);
    for(let i=0;i<a.length;i++){const j=(i+1)%a.length,A=k+i,B=k+j;m.t.push(...(inv?[[A,B,n+B],[A,n+B,n+A]]:[[A,n+B,B],[A,n+A,n+B]]))}k+=a.length});
  return m;
}
export const circulo=(x,y,r,n=20,a0=0)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(a0+i/n*2*Math.PI),y+r*Math.sin(a0+i/n*2*Math.PI)]);
/* Parafuso sextavado com flange, no ponto o, apontando para d. */
export function parafuso(o,d,r=6,h=5){const m=torno(o,d,[[r*1.55,-1],[r*1.55,.8],[r*1.4,1.6],[r,1.8]],20);m.junta(torno(o,d,[[r,1.5],[r,h-.8],[r*.84,h],[0,h]],6));return m}
/* Parafuso Allen de cabeça abaulada, dos plásticos. */
export const allen=(o,d,r=6)=>torno(o,d,[[r*1.35,-2],[r*1.35,.6],[r*1.05,2.2],[r*.55,2.9],[r*.5,2.9],[r*.5,.6],[0,.6]],24);
