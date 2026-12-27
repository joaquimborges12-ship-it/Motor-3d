// Para-lama dianteiro pintado das Biz de 2018 em diante: uma pele só, lisa, puxada por três linhas medidas nas fotos (meio, vinco e beirada de baixo).
// Tudo em mm: x para a frente a partir do eixo traseiro, y para cima, z para a direita.
import {Malha,curva,mix,suave,soma,sub,uni,cruz} from './geo.mjs';
const L=s=>s.replace(/[!~]/g,'').trim().split(/\s*;\s*/).map(x=>x.split(/[\s,]+/).map(Number));
/* Linha lisa por pontos "x,y,z", andando de 0 (atrás) a 1 (ponta) pelo comprimento */
const reta=(s,liso=.09)=>{const p=L(s),o=[0];for(let i=1;i<p.length;i++)o.push(o[i-1]+Math.hypot(...sub(p[i],p[i-1])));const f=[0,1,2].map(e=>{
    /* Catmull-Rom com o comprimento de cada trecho: passa pelos pontos sem formar barriga */
    const t=o.map(v=>v/o.at(-1)),y=p.map(q=>q[e]),n=p.length,m=y.map((_,i)=>{if(!i)return (y[1]-y[0])/(t[1]-t[0]);if(i===n-1)return (y[i]-y[i-1])/(t[i]-t[i-1]);const a=t[i]-t[i-1],b=t[i+1]-t[i];return ((y[i]-y[i-1])/a*b+(y[i+1]-y[i])/b*a)/(a+b)});
    return s=>{s=Math.max(0,Math.min(1,s));let i=1;while(i<n-1&&t[i]<s)i++;const h=t[i]-t[i-1],k=(s-t[i-1])/h,k2=k*k,k3=k2*k;return y[i-1]*(2*k3-3*k2+1)+h*m[i-1]*(k3-2*k2+k)+y[i]*(3*k2-2*k3)+h*m[i]*(k3-k2)}});
  /* alisa: tira as ondas que sobram de cada ponto lido, sem mexer nas duas pontas */
  const N=400,q=Array.from({length:N+1},(_,i)=>f.map(g=>g(i/N))),r=q.map((_,i)=>{const w=Math.min(liso*N,i,N-i);if(w<1)return q[i];let k=0,o=[0,0,0];for(let j=-Math.floor(w);j<=w;j++){const c=1+Math.cos(j/w*Math.PI);k+=c;o=soma(o,q[i+j],c)}return o.map(v=>v/k)});
  return s=>{const u=Math.max(0,Math.min(1,s))*N,i=Math.min(N-1,Math.floor(u));return r[i].map((v,e)=>mix(v,r[i+1][e],u-i))}};
/* Dobra da aba: o ponto marcado cai sempre em u=DOBRA, para a dobra descer reta do vinco até a beirada.
   "!" quebra a linha ali (aba plana de um lado, corpo do outro), "~" só acerta o passo */
const DOBRA=.24;
const linha=(s,liso=.09,raio=.022)=>{const l=s.split(';'),k=l.findIndex(x=>/[!~]/.test(x));if(k<0)return reta(s,liso);
  let f;if(l[k].includes('!')){const A=reta(l.slice(0,k+1).join(';'),liso),B=reta(l.slice(k).join(';'),liso);f=u=>u<DOBRA?A(u/DOBRA):B((u-DOBRA)/(1-DOBRA))}
  else{const p=L(s),o=[0];for(let i=1;i<p.length;i++)o.push(o[i-1]+Math.hypot(...sub(p[i],p[i-1])));const m=o[k]/o.at(-1),g=reta(s,liso);f=u=>g(u<DOBRA?u/DOBRA*m:m+(u-DOBRA)/(1-DOBRA)*(1-m))}
  /* dobra com raio pequeno, como no plástico */
  return u=>{const w=raio*Math.max(0,1-Math.abs(u-DOBRA)/(raio*2.7));if(w<1e-4)return f(u);let r=[0,0,0];for(let i=-4;i<=4;i++)r=soma(r,f(u+i/4*w),1/9);return r}};
/* meio, vinco e beira: linhas de trás (0) até a ponta (1); tras: três pontos da borda de trás (meio, canto, pé), depois da dobra;
   some: onde o vinco começa a sumir e onde acaba; bojo: quanto o lado estufa */
/* aresta (só na de 2025): a quina viva no meio do lado, que desce até sumir na beirada perto da ponta */
export function paralamaLiso({meio,vinco,aresta,beira,tras,some=[.55,.8],bojo=.5,quina=1,canto=.5,esp=2.6,raioQuina=3,raioDobra=.022,nu=100,nt=14,ns=36,nd=6}){
  const C=linha(meio),V=linha(vinco),E=linha(beira,.09,raioDobra),R=aresta&&linha(aresta,.09,raioDobra),T=L(tras),nv=nt+ns,
    J=nt+ns/2,
    /* com aresta: um arco só do meio até ela e o lado reto dali para baixo; a quina é arredondada depois, no raio do plástico */
    corteR=(u,j)=>{const c=C(u),r=R(u),e=E(u),d=sub(r,c);if(j>J){const k=j-J-1,q=(k+1)/(nv-J);return [0,1,2].map(x=>mix(r[x],e[x],q))}
      const t=j/J,w=1-t,p=[c[0],c[1],r[2]*.55],b=[r[0]-d[0]*.32,r[1]-d[1]*.42,r[2]*.86];return [0,1,2].map(x=>3*w*w*t*p[x]+3*w*t*t*b[x]+t*t*t*r[x]+w*w*w*c[x])},
    corte=(u,j)=>{if(R)return corteR(u,j);const c=C(u),v=V(u),e=E(u);if(j<=nt){const t=j/nt;return [mix(c[0],v[0],t*t),mix(c[1],v[1],t*t),v[2]*t]}
      const t=(j-nt)/ns,d=sub(e,v),k=quina*(1-suave(some[0],some[1],u)),bo=bojo*suave(DOBRA,DOBRA+.3,u),
        /* saída lisa: continua a inclinação do topo; com vinco: já desce mais inclinada */
        topo=[2*(v[0]-c[0]),2*(v[1]-c[1]),v[2]],g=Math.hypot(...d)*.36/(Math.hypot(...topo)||1),liso=soma(v,topo,Math.min(g,.9)),duro=[v[0]+d[0]*.3,v[1]+d[1]*.27,v[2]+d[2]*(.33+bo*.55)],
        a=[0,1,2].map(q=>mix(liso[q],duro[q],k)),b=[e[0]-d[0]*.3,e[1]-d[1]*.36,e[2]-d[2]*(.3-bo*.4)],s=1-t;
      return [0,1,2].map(q=>s*s*s*v[q]+3*s*s*t*a[q]+3*s*t*t*b[q]+t*t*t*e[q])},
    fimR=j=>{if(j<=J){const t=j/J;return [mix(T[0][0],T[1][0],t*t),mix(T[0][1],T[1][1],t*t),T[1][2]*t]}const t=(j-J)/(nv-J),q=T.slice(1);return [0,1,2].map(e=>mix(mix(q[0][e],q[1][e],t),mix(q[1][e],q[2][e],t),t))},
    fim=j=>R?fimR(j):j<=nt?[mix(T[0][0],T[1][0],(j/nt)**2),mix(T[0][1],T[1][1],(j/nt)**2),T[1][2]*j/nt]:(()=>{const t=(j-nt)/ns,q=T.slice(1);return [0,1,2].map(e=>mix(mix(q[0][e],q[1][e],t),mix(q[1][e],q[2][e],t),t))})(),
    /* cantos da aba arredondados: a borda de trás recua perto do canto de cima e do pé */
    redondo=a=>{const t=R?(a-J)/(nv-J):(a-nt)/ns,q=canto*Math.max(0,1-Math.abs(t)/.22)**2,r=canto*Math.max(0,(t-.78)/.22)**2;return Math.max(q,r)},
    P=(i,j)=>{const a=Math.abs(j),p=i<nd?(()=>{const x=fim(a),y=corte(0,a),c=redondo(a),k=c+(1-c)*i/nd;return x.map((v,q)=>mix(v,y[q],k))})():corte((i-nd)/nu,a);return j<0?[p[0],p[1],-p[2]]:p};
  const ni=nd+nu,nj=2*nv+1,F=[];for(let i=0;i<=ni;i++)for(let j=-nv;j<=nv;j++)F.push(P(i,j));
  /* na ponta os vincos se desfazem: cada corte vai virando um arco só */
  if(!R)for(let i=nd;i<=ni;i++){const k=suave(.42,.9,(i-nd)/nu),v=Math.round(k*260);for(let r=0;r<v;r++){const o=F.slice(i*nj,i*nj+nj);for(let j=1;j<nj-1;j++)F[i*nj+j]=o[j].map((c,e)=>c*.5+(o[j-1][e]+o[j+1][e])*.25)}}
  /* na de 2025 a quina do lado tem raio: a aba é a continuação da mesma pele, não uma chapa colada */
  if(R)for(let i=0;i<=ni;i++)for(let r=0;r<raioQuina;r++){const o=F.slice(i*nj,i*nj+nj);for(const s of [-1,1])for(let q=J-7;q<=J+7;q++){const j=nv+s*q,k=.25*Math.min(1,(8-Math.abs(q-J))/4);F[i*nj+j]=o[j].map((c,e)=>c*(1-2*k)+(o[j-1][e]+o[j+1][e])*k)}}
  /* o mesmo na quina em pé de trás da aba */
  if(R)for(let r=0;r<raioQuina+1;r++){const o=F.slice(0,(nd+8)*nj);for(let i=nd-6;i<=nd+6;i++){const k=.25*Math.min(1,(7-Math.abs(i-nd))/4);for(let j=1;j<nj-1;j++)F[i*nj+j]=o[i*nj+j].map((c,e)=>c*(1-2*k)+(o[(i-1)*nj+j][e]+o[(i+1)*nj+j][e])*k)}}
  /* na de 2025 a última fileira é um arco só, que continua a beirada de baixo; a correção some aos poucos para trás */
  if(R){const c=C(1),e=E(1),a=E(.97),h=Math.hypot(...sub(e,a)),l=e[2]*.3,g=[c,[c[0],c[1],e[2]*.5],[0,1,2].map(x=>e[x]+(e[x]-a[x])/h*l),e],
      B=t=>{const w=1-t;return [0,1,2].map(x=>w*w*w*g[0][x]+3*w*w*t*g[1][x]+3*w*t*t*g[2][x]+t*t*t*g[3][x])},passo=q=>{const o=[0];for(let i=1;i<q.length;i++)o.push(o[i-1]+Math.hypot(...sub(q[i],q[i-1])));return o.map(v=>v/o.at(-1))},
      fila=Array.from({length:nv+1},(_,j)=>F[ni*nj+nv+j]),f=passo(fila),b=Array.from({length:401},(_,i)=>B(i/400)),fb=passo(b),
      desvio=fila.map((q,j)=>{let i=1;while(i<400&&fb[i]<f[j])i++;const k=(f[j]-fb[i-1])/(fb[i]-fb[i-1]);return sub([0,1,2].map(x=>mix(b[i-1][x],b[i][x],k)),q)});
    for(let i=nd;i<=ni;i++){const k=suave(.82,1,(i-nd)/nu);if(k)for(let j=-nv;j<=nv;j++){const d=desvio[Math.abs(j)],q=F[i*nj+nv+j];F[i*nj+nv+j]=[q[0]+d[0]*k,q[1]+d[1]*k,q[2]+(j<0?-d[2]:d[2])*k]}}}
  const at=(i,j)=>F[Math.max(0,Math.min(ni,i))*nj+Math.max(0,Math.min(nj-1,j))],
    normal=(i,j)=>{const n=cruz(sub(at(i,j+1),at(i,j-1)),sub(at(i+1,j),at(i-1,j)));return uni(n)},
    fora=new Malha(),m=new Malha();for(const p of F)fora.ponto(p);
  for(let i=0;i<ni;i++)for(let j=0;j<nj-1;j++){const a=i*nj+j,b=a+nj;fora.t.push([a,b+1,b],[a,a+1,b+1])}
  const sinal=normal(nd+(nu>>1),nv)[1]>0?1:-1;if(sinal<0)fora.t=fora.t.map(([a,b,c])=>[a,c,b]);
  /* a mesma pele por dentro e a borda redonda que fecha as duas: 2,6 mm atrás, bem mais cheia na ponta */
  /* nas últimas fileiras da de 2025 as linhas da malha ficam quase paralelas: vale a direção de uma fileira antes */
  m.junta(fora);const gr=i=>esp+3.4*suave(.72,.95,(i-nd)/nu),D=F.map((p,k)=>soma(p,normal(R?Math.min(ni-12,Math.floor(k/nj)):Math.floor(k/nj),k%nj),-gr(Math.floor(k/nj))*sinal)),b0=m.v.length;for(const p of D)m.ponto(p);for(const [a,b,c] of fora.t)m.t.push([a+b0,c+b0,b+b0]);
  const volta=[];for(let j=0;j<nj;j++)volta.push(j);for(let i=1;i<=ni;i++)volta.push(i*nj+nj-1);for(let j=nj-2;j>=0;j--)volta.push(ni*nj+j);for(let i=ni-1;i>0;i--)volta.push(i*nj);
  const nb=16,n0=volta.length,b1=m.v.length,dir=[];
  volta.forEach((a,k)=>{const p=F[a],i=Math.floor(a/nj),j=a%nj,pt=R&&i>ni-9,longe=s=>{let q=k;do q=(q+s+n0)%n0;while(pt&&Math.hypot(...sub(F[volta[q]],p))<5);return F[volta[q]]},e=sub(longe(1),longe(-1));let d=uni(cruz(e,sub(D[a],p)));
    const den=pt?C(.8):F[Math.max(0,Math.min(ni,i+(i===ni?-1:i===0?1:0)))*nj+Math.max(0,Math.min(nj-1,j+(j===nj-1?-1:j===0?1:0)))];if(d[0]*(den[0]-p[0])+d[1]*(den[1]-p[1])+d[2]*(den[2]-p[2])>0)d=d.map(v=>-v);dir.push(d)});
  /* nos dois cantos da ponta a direção da borda vira aos poucos, senão fica um dente */
  const viz=k=>Math.floor(volta[k]/nj)>ni-9?(R?120:9):0,med=(l,k)=>{const w=viz(k);if(!w)return l[k];let r=[0,0,0];for(let h=-w;h<=w;h++){const q=(k+h+n0)%n0,m=(q+1)%n0,o=(q+n0-1)%n0,D2=Math.hypot(...sub(F[volta[q]],F[volta[k]]));
      /* na de 2025 os pontos são desiguais: o peso é o comprimento de borda de cada um, até 16 mm */
      r=soma(r,l[q],R?(D2<16?1+Math.cos(D2/16*Math.PI):0)*Math.hypot(...sub(F[volta[m]],F[volta[o]])):1+Math.cos(h/(w+1)*Math.PI))}return r},
    esps=volta.map(a=>sub(D[a],F[a])),En=esps.map((e,k)=>{const g=Math.hypot(...e);return uni(med(esps,k)).map(v=>v*g)});
  volta.forEach((a,k)=>{D[a]=soma(F[a],En[k]);m.v[b0+a]=D[a];const p=F[a],n=En[k],g=Math.hypot(...n),d=uni(med(dir,k)),c=soma(p,n,.5);
    for(let h=0;h<=nb;h++){const t=h/nb*Math.PI;m.ponto([0,1,2].map(x=>c[x]-n[x]/2*Math.cos(t)+d[x]*g/2*Math.sin(t)))}});
  volta.forEach((_,k)=>{const l=(k+1)%n0;for(let h=0;h<nb;h++){const a=b1+k*(nb+1)+h,b=b1+l*(nb+1)+h;m.t.push(...(sinal<0?[[a,b,b+1],[a,b+1,a+1]]:[[a,b+1,b],[a,a+1,b+1]]))}});
  m.fora=fora;return m}

/* Para-lama traseiro das Biz de 2018 em diante: rebaixo no meio que afina para baixo, um degrau de cada lado em V, a quina comprida e a parede do lado.
   costas: linha do meio por cima do relevo; quina e beira: linhas do lado; tudo de cima (0) até a ponta (1) */
export function paralamaTraseiro({costas,quina,beira,esp=3,nu=150}){
  const C=linha(costas,.05),V=linha(quina,.05),E=linha(beira,.05),
    partes=[8,5,5,3,16,12],nv=partes.reduce((a,b)=>a+b),
    corte=(u,j)=>{const c=C(u),v=V(u),e=E(u),d=sub(v,c),h=Math.hypot(d[0],d[1])||1,n=[d[0]/h,d[1]/h],
        cai=1-suave(.66,.8,u),cai1=1-suave(.85,1,u),w=46*(1-suave(-.1,1.12,u/.8))+1,k=Math.max(w+1.5,mix(70,16,suave(.12,.66,u))),
        fundo=(12*(1-suave(.35,.8,u))+2.5)*cai,degrau=9*(1-suave(.35,.66,u)),
        /* z e afundamento em cada quebra do corte */
        q=[[0,fundo+degrau*.5],[w*.62,fundo+degrau*.5],[w,degrau],[Math.max(w+.8,k-6),degrau],[k,0]];
      let i=0,r=j;while(r>partes[i]&&i<5){r-=partes[i];i++}const t=r/partes[i];
      if(i===5)return [mix(v[0],e[0],t),mix(v[1],e[1],t),mix(v[2],e[2],t)-3*4.5*t*(1-t)*cai1];
      let z,a;if(i<4){z=mix(q[i][0],q[i+1][0],t);a=mix(q[i][1],q[i+1][1],t)}else{z=mix(k,v[2],t);a=0}
      const g=Math.min(1,z/v[2])**1.5;return [c[0]+d[0]*g+n[0]*a,c[1]+d[1]*g+n[1]*a,z]},
    P=(i,j)=>{const a=Math.abs(j),p=corte(i/nu,a);return j<0?[p[0],p[1],-p[2]]:p},nj=2*nv+1,F=[],m=new Malha();
  for(let i=0;i<=nu;i++)for(let j=-nv;j<=nv;j++)F.push(P(i,j));
  const at=(i,j)=>F[Math.max(0,Math.min(nu,i))*nj+Math.max(0,Math.min(nj-1,j))],
    normal=(i,j)=>uni(cruz(sub(at(i,j+1),at(i,j-1)),sub(at(i+1,j),at(i-1,j)))),
    s=normal(nu>>1,nv)[0]<0?1:-1,t=[];
  for(let i=0;i<nu;i++)for(let j=0;j<nj-1;j++){const a=i*nj+j,b=a+nj;t.push(...(s>0?[[a,b+1,b],[a,a+1,b+1]]:[[a,b,b+1],[a,b+1,a+1]]))}
  for(const p of F)m.ponto(p);const b0=m.v.length;F.forEach((p,k)=>m.ponto(soma(p,normal(Math.floor(k/nj),k%nj),-esp*s*Math.min(1,.1+(nu-Math.floor(k/nj))/10))));
  m.t.push(...t,...t.map(([a,b,c])=>[a+b0,c+b0,b+b0]));
  const volta=[];for(let j=0;j<nj;j++)volta.push(j);for(let i=1;i<=nu;i++)volta.push(i*nj+nj-1);for(let j=nj-2;j>=0;j--)volta.push(nu*nj+j);for(let i=nu-1;i>0;i--)volta.push(i*nj);
  volta.forEach((a,k)=>{const b=volta[(k+1)%volta.length];m.t.push(...(s>0?[[a,b+b0,b],[a,a+b0,b+b0]]:[[a,b,b+b0],[a,b+b0,a+b0]]))});
  return m}
