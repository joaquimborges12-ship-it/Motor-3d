'use strict';
/* A aba Funcionando: a parte montada, em movimento. Quem mostra e desenha é cena.js; aqui fica só o que cada malha faz a cada instante.
   Medidas em mm, como em pecas.json: parte.funciona diz o que aparece e onde; dados.movimento tem centros, eixos e cursos. */
window.criaMovimento=({T,malhas,poeTubo,fluido})=>{
/* a biblioteca reduzida não exporta estas duas pelo nome */
const V=T.Vector3,M=new T.Group().matrix.constructor,Q=new T.Group().quaternion.constructor,Z=new V(0,0,1),Y=new V(0,1,0),ponto=p=>new V(p[0]-678,p[1],p[2]).divideScalar(1000),vetor=p=>new V(...p).divideScalar(1000);
/* gira a em volta do ponto c */
const giraEm=(c,eixo,a)=>new M().makeTranslation(c.x,c.y,c.z).multiply(new M().makeRotationAxis(eixo,a)).multiply(new M().makeTranslation(-c.x,-c.y,-c.z)),anda=v=>new M().makeTranslation(v.x,v.y,v.z);
/* encolhe k vezes ao longo de um eixo, com o ponto c parado */
const encolhe=(c,eixo,k)=>{const q=new Q().setFromUnitVectors(Y,eixo),r=new M().makeRotationFromQuaternion(q);return anda(c).multiply(r).multiply(new M().makeScale(1,k,1)).multiply(r.clone().invert()).multiply(anda(c.clone().negate()))};
let f=null,mv=null,parte=null,base=new Map(),e=null,corr=null;
/* Junta: listas de malhas por movimento */
const esta=(l,n)=>!!l&&l.includes(n);

/* ---------- Corrente: cada ponto da malha anda pelo caminho em volta do pinhão e da coroa ---------- */
function preparaCorrente(m){const {pinhao,coroa,corrente}=mv,r=c=>corrente.passo/2/Math.sin(Math.PI/c.dentes),A=ponto(coroa.centro),B=ponto(pinhao.centro),Ra=r(coroa)/1000,Rb=r(pinhao)/1000,dx=B.x-A.x,dy=B.y-A.y,D=Math.hypot(dx,dy),dir=Math.atan2(dy,dx),b=Math.asin((Ra-Rb)/D);
  /* reta de cima (coroa para pinhão), volta do pinhão, reta de baixo, volta da coroa; sempre no sentido do relógio visto do lado direito da moto */
  const cima=dir+Math.PI/2-b,baixo=dir-Math.PI/2+b,reta=D*Math.cos(b),vP=Rb*(Math.PI-2*b),vC=Ra*(Math.PI+2*b),tot=2*reta+vP+vC,p=(c,R,a)=>[c.x+R*Math.cos(a),c.y+R*Math.sin(a)];
  const em=s=>{s=((s%tot)+tot)%tot;if(s<reta){const [x,y]=p(A,Ra,cima),k=dir-b;return [x+Math.cos(k)*s,y+Math.sin(k)*s,cima]}s-=reta;if(s<vP){const a=cima-s/Rb;return [...p(B,Rb,a),a]}s-=vP;if(s<reta){const [x,y]=p(B,Rb,baixo),k=dir+b+Math.PI;return [x+Math.cos(k)*s,y+Math.sin(k)*s,baixo]}s-=reta;const a=baixo-s/Ra;return [...p(A,Ra,a),a]};
  const pos=m.geometry.attributes.position,nor=m.geometry.attributes.normal,n=pos.count,s=new Float32Array(n),h=new Float32Array(n),P0=pos.array.slice(),N0=nor.array.slice(),ang=new Float32Array(n),passos=900,L=Array.from({length:passos},(_,i)=>em(i*tot/passos));
  for(let i=0;i<n;i++){const x=P0[i*3],y=P0[i*3+1];let mel=0,q=1e9;for(let k=0;k<passos;k++){const d=(L[k][0]-x)**2+(L[k][1]-y)**2;if(d<q){q=d;mel=k}}
    /* acerta entre os dois passos */
    const [cx,cy,a]=L[mel],t=(x-cx)*Math.sin(a)-(y-cy)*Math.cos(a);s[i]=mel*tot/passos+t;const c=em(s[i]);h[i]=(x-c[0])*Math.cos(c[2])+(y-c[1])*Math.sin(c[2]);ang[i]=c[2]}
  const nx=nor.array.constructor===Float32Array?1:127;
  return {m,passo:corrente.passo*2/1000,poe(d){const a=pos.array,b=nor.array;for(let i=0;i<n;i++){const c=em(s[i]+d);a[i*3]=c[0]+h[i]*Math.cos(c[2]);a[i*3+1]=c[1]+h[i]*Math.sin(c[2]);const g=c[2]-ang[i],co=Math.cos(g),se=Math.sin(g),u=N0[i*3],v=N0[i*3+1];b[i*3]=u*co-v*se;b[i*3+1]=u*se+v*co}pos.needsUpdate=nor.needsUpdate=true},volta(){pos.array.set(P0);nor.array.set(N0);pos.needsUpdate=nor.needsUpdate=true}}}

/* ---------- Entrar e sair ---------- */
/* o mesmo comando pode puxar uma peça em cada freio: a chave com o nome da parte vale primeiro */const doComando=q=>mv.comando?.[parte.id+'/'+q]||mv.comando?.[q];
function entra(p,movimento){parte=p;f=p.funciona;mv=movimento;base=new Map();e={vira:0,viraAlvo:0,giro:0,vel:0,quer:f.tipo==='gira'?1:f.tipo==='freio'?1:0,aperta:0,alvo:0,qual:null,qual0:p.funciona.comandos?.[0],t:null,sobe:0};
  const pecaDe=n=>p.pecas.find(x=>x.malhas.includes(n));
  for(const n of [...f.malhas,...(f.fantasma||[])]){const m=malhas.get(n);if(!m)continue;m.matrixAutoUpdate=false;const l=f.lugar?.[pecaDe(n)?.id],b=new M();
    if(l){const c=l.centro?ponto(l.centro):malhas.get(pecaDe(n).malhas[0]).geometry.boundingBox.getCenter(new V());b.copy(anda(vetor(l.sai))).multiply(giraEm(c,Y,(l.vira||0)*Math.PI/180))}base.set(n,b)}
  corr=null;const c=(mv.corrente?.malhas||[]).filter(n=>f.malhas.includes(n)).map(n=>malhas.get(n)).filter(Boolean);if(c.length&&f.tipo==='gira')corr=c.map(m=>m.userData.corr||(m.userData.corr=preparaCorrente(m)));
  poe()}
function sai(){if(!f)return;for(const n of [...f.malhas,...(f.fantasma||[])]){const m=malhas.get(n);if(m)m.matrixAutoUpdate=true}corr?.forEach(c=>c.volta());f=null}

/* ---------- Um instante ---------- */
/* Passar no buraco: sobe depressa, volta devagar e passa um pouco do ponto */
const k0=()=>e.aperta;
const buraco=t=>t<.9?Math.sin(t/.9*Math.PI/2)**2:Math.exp(-(t-.9)*2.1)*Math.cos((t-.9)*3.1);
function poe(){if(!f)return;const G=mv.grupos,r=e.giro,sobe=e.sobe,trecho=(a,b)=>{const t=Math.min(1,Math.max(0,(e.aperta-a)/(b-a)));return t*t*(3-2*t)},
    /* primeiro o comando, depois o fluido corre, e por fim as pastilhas fecham. Apertadas, elas só encostam no disco */
    mao=trecho(0,.35),/* o comando que não mexe neste freio */nada=f.nada?.includes(e.qual||e.qual0),k=nada?0:trecho(.62,1);
  let U=null,bal=null,tras=null,am=null;
  if(mv.bengala){const u=new V(...mv.bengala.eixo,0).normalize();U={u,v:u.clone().multiplyScalar(sobe*mv.bengala.mostra/1000)}}
  if(mv.balanca){bal=giraEm(ponto(mv.balanca.pivo),Z,-sobe*mv.balanca.graus*Math.PI/180);const a=mv.amortecedor;if(a){const c=ponto(a.cima),b=ponto(a.baixo),b2=b.clone().applyMatrix4(bal),de=b.clone().sub(c),para=b2.clone().sub(c),L=de.length(),L2=para.length(),d=de.clone().normalize(),q=new M().makeRotationFromQuaternion(new Q().setFromUnitVectors(d,para.clone().normalize())),gira=anda(c).multiply(q).multiply(anda(c.clone().negate()));
    const mc=ponto(a.mola[0]),mb=ponto(a.mola[1]),Lm=mc.distanceTo(mb);am={corpo:gira,haste:gira.clone().multiply(anda(d.clone().multiplyScalar(L2-L))),mola:gira.clone().multiply(encolhe(mc,d,(Lm-(L-L2))/Lm))}}}
  for(const [n,b] of base){const m=malhas.get(n),x=new M();
    if(esta(G.sobe_diant,n)&&U)x.premultiply(anda(U.v));
    if(esta(G.mola_diant,n)&&U)x.premultiply(encolhe(ponto(mv.bengala.mola[0]),U.u,1-sobe*mv.bengala.mostra/mv.bengala.compr));
    if(esta(G.sobe_tras,n)&&bal)x.premultiply(bal);
    for(const q of ['corpo','haste','mola'])if(am&&esta(G['amort_'+q],n))x.premultiply(am[q]);
    for(const [g,c,v] of [['gira_diant',mv.rodas.diant,1],['gira_tras',mv.rodas.tras,1],['gira_pinhao',mv.pinhao?.centro,mv.coroa?mv.coroa.dentes/mv.pinhao.dentes:1]])if(c&&esta(G[g],n))x.multiply(giraEm(ponto(c),Z,-r*v));
    /* direção: guidão, mesas, bengalas e roda viram juntos; as esferas rolam entre as duas pistas e andam a metade */
    if(f.tipo==='direcao'&&mv.direcao){const d=mv.direcao,k=esta(d.gira,n)?1:esta(d.esferas,n)?.5:0;if(k&&e.vira){const a=ponto(d.eixo[0]);x.premultiply(giraEm(a,ponto(d.eixo[1]).sub(a).normalize(),-e.vira*k*d.graus*Math.PI/180))}}
    /* freio a tambor: tudo é puxado por cabo ou vareta, sem fluido. Comando, came e sapatas andam juntos. exagero = quanto a folga parada das sapatas aumenta, para dar para ver; o braço não, porque está preso no cabo */
    if(f.tambor){const t=f.tambor,q=e.qual||e.qual0,c=doComando(q),/* dois tempos no pedal do freio combinado */d2=c?.dois,k=nada?0:d2&&c.ate>1?trecho(0,.5):trecho(0,1),k2=d2&&c.ate>1?trecho(.5,.8):0,gira=(o,x=0)=>giraEm(ponto(o.pivo),new V(...o.eixo),(o.graus*k+o.graus*x*(k-1))*Math.PI/180);
      if(esta(t.came.malhas,n))x.multiply(gira(t.came));const s=t.sapatas.find(s=>esta(s.malhas,n));if(s)x.premultiply(gira(s,t.exagero));
      if(d2){const d=c.dois.find(d=>d.malhas.includes(n)),vai=(a,b)=>a*k+(b-a)*k2;if(d){if(d.anda)x.premultiply(anda(vetor(d.anda[0].map((v,i)=>vai(v,d.anda[1][i])))));if(d.graus)x.multiply(giraEm(ponto(d.pivo),new V(...d.eixo),vai(...d.graus)*Math.PI/180))}}
      if(c?.malhas.includes(n))x.multiply(giraEm(ponto(c.pivo),new V(...c.eixo),c.graus*k*Math.PI/180));else{/* dois cabos no mesmo braço: o que não foi puxado também acompanha o braço */const ex=[q,...f.comandos].map(q=>doComando(q)?.extra).find((x,i)=>x?.malhas.includes(n)&&(!i||x.pino));if(ex){const {pino,apoio,anda:ate}=ex,o=ex.came;if(!pino)x.premultiply(anda(vetor(ate).multiplyScalar(k)));else{const p=ponto(pino),a=ponto(apoio),b=p.clone().applyMatrix4(giraEm(ponto(o.pivo),new V(...o.eixo),o.graus*k*Math.PI/180)),q=new Q().setFromUnitVectors(p.clone().sub(a).normalize(),b.clone().sub(a).normalize());x.premultiply(anda(b).multiply(new M().makeRotationFromQuaternion(q)).multiply(anda(p.negate())))}}}}
    else if(f.tipo==='freio'){const {fora,folga}=f;/* a pastilha de fora vem do lado dos êmbolos; a pinça corre e puxa a de dentro */
      /* êmbolo sem fluido acompanha a pinça */const parado=f.empurra&&/^r_embolo_pinca\d/.test(n)&&!f.empurra[e.qual||e.qual0]?.includes(n);if(esta(f.pastilha_fora,n)&&!parado)x.premultiply(anda(new V(0,0,fora*(folga*(1-k)-f.curso*k)/1000)));if(esta(f.puxada,n)||parado)x.premultiply(anda(new V(0,0,-fora*(folga*(1-k)-f.curso*k)/1000)));
      const q=e.qual||e.qual0,c=doComando(q);if(c?.malhas.includes(n))x.multiply(giraEm(ponto(c.pivo),new V(...c.eixo),c.graus*mao*Math.PI/180));else if(c?.extra?.malhas.includes(n))x.premultiply(anda(vetor(c.extra.anda).multiplyScalar(mao)))}
    m.matrix.copy(b).multiply(x);m.matrixWorldNeedsUpdate=true}
  corr?.forEach(c=>{const R=mv.corrente.passo/2/Math.sin(Math.PI/mv.coroa.dentes)/1000;c.poe((r*R)%c.passo)});
  if(f.tambor)fluido?.encosta?.(!nada&&k0()>.97);
  if(f.tambor||f.puxa)fluido?.tinge((f.tambor?.puxa||f.puxa)?.[e.qual||e.qual0]||[],e.aperta>.03);if(f.tambor?f.fluido:fluido&&f.tipo==='freio')fluido.cheio(f.tambor?(doComando(e.qual||e.qual0)?.ate>1?trecho(.6,1):0):nada?0:trecho(.12,.66),e.qual||e.qual0,f.tambor?0:-f.fora*(f.folga*(1-k)-f.curso*k))}
function comanda(qual){if(!f)return;if(f.tipo==='freio'){if(e.qual===qual){e.qual0=qual;e.qual=null;e.alvo=0}else{e.qual=e.qual0=qual;e.alvo=1}e.quer=e.alvo&&!f.nada?.includes(qual)?0:1}else if(f.tipo==='buraco'){e.t=0}else e.quer=e.quer?0:1;return e}
/* Devolve se alguma coisa ainda se mexe */
function passo(dt,calmo){if(!f)return false;let mexe=false;
  if(calmo){/* quem pede menos movimento vê só o antes e o depois */if(f.tipo==='freio'&&e.aperta!==e.alvo){e.aperta=e.alvo;mexe=true}if(f.tipo==='buraco'&&e.t===0){e.sobe=e.sobe?0:1;e.t=null;mexe=true}if(e.vira!==e.viraAlvo){e.vira=e.viraAlvo;mexe=true}if(mexe)poe();return mexe}
  if(e.aperta!==e.alvo){const v=dt/(e.alvo?3.2:.9);e.aperta=Math.abs(e.alvo-e.aperta)<=v?e.alvo:e.aperta+Math.sign(e.alvo-e.aperta)*v;mexe=true}
  /* a roda só começa a parar quando a pastilha encosta */
  const quer=f.tipo==='freio'&&e.alvo&&e.aperta<.95?1:e.quer,av=dt/(quer?.9:1.3);if(e.vel!==quer)e.vel=Math.abs(quer-e.vel)<=av?quer:e.vel+Math.sign(quer-e.vel)*av;
  /* a Direção abre mostrando o guidão virar uma vez para cada lado */
  if(e.mostra!=null){e.mostra+=dt;const t=e.mostra-.5;e.vira=e.viraAlvo=t>0?Math.sin(Math.min(1,t/4)*Math.PI*2):0;mexe=true;if(t>=4){e.vira=e.viraAlvo=0;const a=e.fim;e.mostra=null;a?.()}}
  if(e.vira!==e.viraAlvo){const v=dt*2.6;e.vira=Math.abs(e.viraAlvo-e.vira)<=v?e.viraAlvo:e.vira+Math.sign(e.viraAlvo-e.vira)*v;mexe=true}
  if(e.vel>0){e.giro+=dt*e.vel*(f.veloz||1.1);mexe=true}
  if(e.t!==null){e.t+=dt;e.sobe=buraco(e.t);if(e.t>3.4){e.sobe=0;e.t=null}mexe=true}
  if(mexe)poe();return mexe}
return {vira(k){if(!f)return;const a=e.mostra!=null&&e.fim;e.mostra=null;e.viraAlvo=k;if(a)a()},mostra(fim){e.mostra=0;e.fim=fim},entra,sai,passo,poe,comanda,get est(){return e},get ligado(){return !!f}}};
