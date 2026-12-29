'use strict';
/* O 3D da área Freios e rodas. Não conhece textos nem telas; quem manda é freios.js.
   O modelo traz uma malha "base" (o resto da moto, sempre branca) e as malhas das partes. pecas.json diz de que parte e de que peça é cada malha e para onde ela sai. */
window.criaCena=({tela,palco,aoTocar,aoMexer})=>{
const T=window.THREE,V=T.Vector3,menosMovimento=matchMedia('(prefers-reduced-motion:reduce)');
const render=new T.WebGLRenderer({canvas:tela,antialias:true,alpha:true});
render.setPixelRatio(Math.min(devicePixelRatio||1,2));render.toneMapping=T.NeutralToneMapping;
const cena=new T.Scene(),cam=new T.PerspectiveCamera(26,1,.02,60),moto=new T.Group();cena.add(moto);
/* O mesmo estúdio das Carenagens: teto de luz, painéis dos lados e faixas escuras, que desenham o brilho do metal */
const fazLuz=()=>{const c=new T.Scene(),luz=(l,a,x,y,z,f)=>{const m=new T.Mesh(new T.PlaneGeometry(l,a),new T.MeshBasicMaterial({color:new T.Color(f,f,f),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);c.add(m)};
  c.add(new T.Mesh(new T.SphereGeometry(24,32,16),new T.MeshBasicMaterial({color:new T.Color(.42,.42,.42),side:T.BackSide})));
  luz(11,3.4,0,8,0,9);luz(13,1.1,0,5.2,8.5,9);luz(13,1.1,0,5.2,-8.5,9);luz(3,7,10,3,3.5,4.2);luz(3,7,10,3,-3.5,3.2);luz(3,6,-10,3,3,3.4);luz(3,6,-10,3,-3,3.4);
  luz(22,1.6,0,1.2,11,.05);luz(22,1.6,0,1.2,-11,.05);
  return new T.PMREMGenerator(render).fromScene(c,.008,.1,60,{size:512}).texture};
cena.environment=fazLuz();cena.environmentIntensity=.95;
const sol=new T.DirectionalLight('#fffaf2',1.2);cena.add(sol,sol.target);
/* O celular descarta o 3D para poupar memória, por exemplo ao trocar de aplicativo. Na volta, a biblioteca reenvia as peças, e a luz é refeita aqui */
tela.addEventListener('webglcontextrestored',()=>{cena.environment=fazLuz();pede=true});
const orb=new T.OrbitControls(cam,tela);orb.enableDamping=true;orb.dampingFactor=.09;orb.enablePan=false;orb.minDistance=.15;orb.maxDistance=9;orb.maxPolarAngle=1.9;

/* ---------- Materiais: [cor, aspereza, metal, outros]; os nomes são os mesmos de carenagens.js ---------- */
const MAT={borracha:['#1b1c1d',.7,0],pneu:['#28292a',.8,0],camara:['#303234',.6,0],preto:['#1d1f21',.42,0],preto_fosco:['#1f2022',.56,0],preto_brilho:['#121314',.24,0],plastico:['#1f2123',.46,0],metal:['#c3c6c9',.22,1],inox:['#cfd3d6',.22,1],disco:['#c4c4c2',.3,1],polido:['#dcdfe1',.17,1],aco_escovado:['#c9cbcc',.36,1],aco_escuro:['#77736e',.42,.9],zinco:['#c9c6b8',.28,1],fundido:['#b9bbbc',.47,.9],fundido_liso:['#c2c5c7',.38,.9],mesa:['#2f3133',.42,.3],balanca:['#b9bcbe',.4,.9],cromado:['#e6e9eb',.06,1],prata:['#c6c9cb',.33,.85],pastilha:['#4a4038',.9,0],mola_aco:['#a9adb0',.3,1],mola:['#2a2c2e',.3,.2],leitoso:['#e9e6d8',.35,0]};
/* luz = quanto cada ponto recebe com a moto montada (calculado no gerador); solta = 1 quando a peça está longe das vizinhas que faziam sombra nela */
const SOLTA={value:0};
const veste=m=>{m.onBeforeCompile=c=>{c.uniforms.solta=SOLTA;c.vertexShader=c.vertexShader.replace('#include <common>','#include <common>\nattribute float luz;varying float vLuz;').replace('#include <begin_vertex>','#include <begin_vertex>\nvLuz=luz;');
  c.fragmentShader=c.fragmentShader.replace('#include <common>','#include <common>\nvarying float vLuz;uniform float solta;').replace('#include <aomap_fragment>','float som=mix(vLuz*(1.6-.6*vLuz),1.,solta);reflectedLight.indirectDiffuse*=som;reflectedLight.indirectSpecular*=som;reflectedLight.directDiffuse*=mix(som,1.,.4);reflectedLight.directSpecular*=mix(som,1.,.3);')};return m};
const feitos=new Map(),material=n=>{if(!feitos.has(n)){const [color,roughness,metalness]=MAT[n]||MAT.preto;feitos.set(n,veste(new T.MeshPhysicalMaterial({color,roughness,metalness,side:T.DoubleSide})))}return feitos.get(n)};
const BRANCO=veste(new T.MeshPhysicalMaterial({color:'#e3e5e7',roughness:.8,metalness:0,side:T.DoubleSide})),VERMELHO=veste(new T.MeshPhysicalMaterial({color:'#cf2e26',roughness:.42,metalness:.1,side:T.DoubleSide}));
/* A lateral do pneu, com a medida em relevo */
const faixa=t=>{const c=document.createElement('canvas');c.width=2048;c.height=64;const x=c.getContext('2d');x.fillStyle='#28292a';x.fillRect(0,0,2048,64);x.fillStyle='#46494b';x.textBaseline='middle';x.font='700 34px Archivo,Arial';for(let i=0;i<2;i++)x.fillText(t,2048*(i*.5+.04),34);const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;m.anisotropy=8;return m};

/* ---------- Leitura do modelo: um bloco comprimido, cada valor guardado como diferença para o anterior ---------- */
const abreBloco=t=>{const s=atob(t),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);return T.inflateSync(b)};
const malhas=new Map(),base=[];let partes=[],deQuem=new Map(),pneus={};
function monta(modelo,dados){
  const bruto=abreBloco(modelo.bin),le=(onde,q,n,Tipo)=>{const L=Tipo.BYTES_PER_ELEMENT,tot=q*n,u=new Uint8Array(tot*L);for(let k=0;k<L;k++)for(let i=0;i<tot;i++)u[i*L+k]=bruto[onde+k*tot+i];const d=new Tipo(u.buffer),o=new Tipo(tot);for(let k=0;k<n;k++){let a=0;for(let i=0;i<q;i++){a+=d[k*q+i];o[i*n+k]=a;a=o[i*n+k]}}return o};
  pneus=dados.pneus||{};
  for(const d of modelo.pecas){const g=new T.BufferGeometry(),q=le(d.p,d.n,3,Int16Array),p=new Float32Array(q.length);
    for(let i=0;i<q.length;i+=3){p[i]=(q[i]/20+660-678)/1000;p[i+1]=(q[i+1]/20+560)/1000;p[i+2]=q[i+2]/20000}
    g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(d.nf?Float32Array.from(le(d.q,d.n,3,Int16Array),x=>x/16000):le(d.q,d.n,3,Int8Array),3,!d.nf));g.setAttribute('luz',new T.BufferAttribute(le(d.a,d.n,1,Uint8Array),1,true));
    if(d.u!==undefined)g.setAttribute('uv',new T.BufferAttribute(Float32Array.from(le(d.u,d.n,2,Int16Array),x=>x/(d.eu||20)),2));
    g.setIndex(new T.BufferAttribute(le(d.i,d.t,1,d.w===2?Uint16Array:Uint32Array),1));g.computeBoundingBox();g.computeBoundingSphere();
    const m=new T.Mesh(g,/^base/.test(d.id)?BRANCO:material(d.mat));m.name=d.id;
    if(/^faixa_/.test(d.mat)){const k=/tras$/.test(d.mat)?'tras':'diant';m.material=veste(new T.MeshPhysicalMaterial({map:faixa(pneus[k]||''),roughness:.8,side:T.DoubleSide}))}
    m.userData={cor:m.material,gasta:/__gasta$/.test(d.id)};m.visible=!m.userData.gasta;moto.add(m);if(/^base/.test(d.id))base.push(m);else malhas.set(d.id,m)}
  partes=dados.partes;for(const p of partes)for(const n of p.malhas)if(!deQuem.has(n))deQuem.set(n,p.id);
  /* o que não é de nenhuma parte também é resto da moto */
  for(const [n,m] of malhas)if(!deQuem.has(n)&&!m.userData.gasta){m.userData.cor=BRANCO;base.push(m);malhas.delete(n)}
  if(modelo.chao)poeChao(modelo.chao,le);moto.updateMatrixWorld(true)}
let chao=null;
/* Sombra da moto no chão, já calculada */
function poeChao(c,le){const s=le(c.d,c.w*c.h,1,Uint8Array),d=new Uint8Array(s.length*4);for(let i=0;i<s.length;i++)d[i*4+3]=s[i];const t=new T.DataTexture(d,c.w,c.h);t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;
  chao=new T.Mesh(new T.PlaneGeometry((c.x1-c.x0)/1000,(c.z1-c.z0)/1000),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));const uv=chao.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,1-uv.getY(i));
  chao.rotation.x=-Math.PI/2;chao.position.set((c.x0+c.x1)/2000-.678,-.001,(c.z0+c.z1)/2000);chao.renderOrder=-1;cena.add(chao)}

/* ---------- O que aparece ---------- */
const est={parte:null,peca:null,realce:null,abre:0,alvo:0};let pede=true,anda=null,quieto=0;
const parteDe=id=>partes.find(p=>p.id===id),zero=new V();
const saiDe=(p,n)=>{const s=Array.isArray(p.sai)?p.sai:p.sai?.[n];return s?new V(...s).divideScalar(1000):zero};
/* Cada peça sai na sua vez: a de ordem maior começa um pouco depois */
const quanto=(p,parte,t)=>{const o=parte.pecas.map(x=>x.ordem||1),max=Math.max(...o),atraso=max>1?.35*((p.ordem||1)-1)/(max-1):0,k=Math.min(1,Math.max(0,(t-atraso)/(max>1?.65:1)));return k*k*(3-2*k)};
function poe(){const parte=parteDe(est.parte);
  for(const m of base){m.visible=!parte;m.material=BRANCO}if(chao)chao.visible=!parte;SOLTA.value=parte?Math.min(1,.55+est.abre):0;
  for(const [n,m] of malhas){m.position.set(0,0,0);m.visible=!m.userData.gasta&&!parte;m.material=est.realce&&!parteDe(est.realce).malhas.includes(n)?BRANCO:m.userData.cor}
  if(parte)for(const p of parte.pecas)for(const n of p.malhas){const m=malhas.get(n);if(!m)continue;m.visible=!(p.mostra==='aberto'&&est.abre<.02);m.position.copy(saiDe(p,n)).multiplyScalar(quanto(p,parte,est.abre));m.material=est.peca===p.id?VERMELHO:m.userData.cor}
  moto.updateMatrixWorld(true);pede=true}
const mostra=(parte,peca=null)=>{if(est.parte!==parte){est.parte=parte;est.abre=est.alvo=0;est.realce=null}est.peca=peca;poe()};
const abre=(t,ja)=>{est.alvo=t;if(ja||menosMovimento.matches){est.abre=t;poe()}pede=true};
const realca=id=>{if(est.realce!==id){est.realce=id;poe()}};

/* ---------- Enquadramento ---------- */
/* Alguns pontos de cada malha bastam para saber o que cabe na tela */
const amostra=m=>{if(!m.userData.pts){const a=m.geometry.attributes.position,n=a.count,q=Math.max(1,Math.floor(n/60)),b=m.geometry.boundingBox,l=[];for(let i=0;i<n;i+=q)l.push(new V().fromBufferAttribute(a,i));for(let e=0;e<3;e++)for(const s of ['min','max']){let mel=0,d=1e9;for(let i=0;i<n;i++){const k=Math.abs(a.getComponent(i,e)-b[s].getComponent(e));if(k<d){d=k;mel=i}}l.push(new V().fromBufferAttribute(a,mel))}m.userData.pts=l}return m.userData.pts};
/* Pontos do que vai ficar à vista com a parte toda aberta (ou a moto inteira) */
const pontos=()=>{const parte=parteDe(est.parte);if(!parte)return [...base,...malhas.values()].filter(m=>!m.userData.gasta).flatMap(amostra);
  return parte.pecas.flatMap(p=>p.malhas.flatMap(n=>{const m=malhas.get(n);if(!m)return [];const s=saiDe(p,n);return [...amostra(m),...amostra(m).map(q=>q.clone().add(s))]}))};
/* margens: o que o palco tem por cima do 3D, em pontos da tela */
function enquadra({rapido=false,margens=[24,24,24,24],dir}={}){
  const parte=parteDe(est.parte),W=palco.clientWidth,H=palco.clientHeight,P=pontos(),d=new V(...(dir||parte?.vista||VISTA)).normalize();if(!P.length||!W)return;
  const [cima,lado1,baixo,lado2]=margens,z=d.clone(),x=new V(0,1,0).cross(z).normalize(),y=z.clone().cross(x),tv=Math.tan(cam.fov*Math.PI/360),th=tv*W/H;
  /* a área livre, em -1..1 */
  const L=-1+2*lado2/W,R=1-2*lado1/W,B=-1+2*baixo/H,C=1-2*cima/H,alvo=new T.Box3().setFromPoints(P).getCenter(new V());let dist=3;
  for(let k=0;k<14;k++){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const p of P){const q=p.clone().sub(alvo),w=Math.max(.05,dist-q.dot(z)),u=q.dot(x)/w/th,v=q.dot(y)/w/tv;x0=Math.min(x0,u);x1=Math.max(x1,u);y0=Math.min(y0,v);y1=Math.max(y1,v)}
    alvo.addScaledVector(x,((x0+x1)/2-(L+R)/2)*dist*th).addScaledVector(y,((y0+y1)/2-(B+C)/2)*dist*tv);dist*=Math.max((x1-x0)/(R-L),(y1-y0)/(C-B))}
  const para=alvo.clone().addScaledVector(d,dist);orb.maxDistance=Math.max(1.6,dist*1.8);orb.minDistance=dist*.25;cam.near=dist*.05;cam.far=dist*8;cam.updateProjectionMatrix();
  if(rapido||menosMovimento.matches){cam.position.copy(para);orb.target.copy(alvo);orb.update();anda=null}else anda={t:0,de:cam.position.clone(),para,a:orb.target.clone(),alvo};pede=true}
const VISTA=[2.4,.82,-3];

/* ---------- Números: um ponto da peça que se vê, o mais perto possível do meio dela ---------- */
const raio=new T.Raycaster(),tmp=new V();raio.firstHitOnly=true;
const visiveis=()=>[...malhas.values()].filter(m=>m.visible);
function numeros(){const parte=parteDe(est.parte);if(!parte)return [];const W=palco.clientWidth,H=palco.clientHeight,V2=new T.Vector2(),vis=visiveis();
  return parte.pecas.map(p=>{const ms=p.malhas.map(n=>malhas.get(n)).filter(m=>m?.visible);if(!ms.length)return null;const c=new T.Box3();ms.forEach(m=>c.expandByObject(m));const meio=c.getCenter(new V()).project(cam);
    const l=ms.flatMap(m=>amostra(m).map(q=>{const w=q.clone().applyMatrix4(m.matrixWorld),s=w.clone().project(cam);return {m,s,d:Math.hypot((s.x-meio.x)*W,(s.y-meio.y)*H)+(s.y<meio.y?120:0)}})).sort((a,b)=>a.d-b.d);let o=l[0];
    for(const k of l.slice(0,24)){raio.setFromCamera(V2.set(k.s.x,k.s.y),cam);const h=raio.intersectObjects(vis,false)[0];if(!h||ms.includes(h.object)){o=k;break}}
    return {id:p.id,x:(o.s.x+1)/2*W,y:(1-o.s.y)/2*H}}).filter(Boolean)}

/* ---------- Toque ---------- */
function acerta(px,py){const r=tela.getBoundingClientRect(),W=r.width,H=r.height,v=new T.Vector2(),parte=parteDe(est.parte),lista=[...visiveis(),...(parte?[]:base)];
  /* o dedo é grosso: se o ponto exato não pega nada, tenta em volta */
  for(const [dx,dy] of [[0,0],[9,0],[-9,0],[0,9],[0,-9],[16,16],[-16,16],[16,-16],[-16,-16]]){raio.setFromCamera(v.set((px-r.left+dx)/W*2-1,1-(py-r.top+dy)/H*2),cam);const h=raio.intersectObjects(lista,false)[0];if(!h||!malhas.has(h.object.name))continue;
    return parte?parte.pecas.find(p=>p.malhas.includes(h.object.name))?.id:deQuem.get(h.object.name)}return null}
let toca=null;tela.addEventListener('pointerdown',e=>{toca={x:e.clientX,y:e.clientY,id:e.pointerId}});
tela.addEventListener('pointerup',e=>{if(!toca||toca.id!==e.pointerId||Math.hypot(e.clientX-toca.x,e.clientY-toca.y)>6)return;toca=null;aoTocar(acerta(e.clientX,e.clientY))});
orb.addEventListener('change',()=>{pede=true});orb.addEventListener('start',()=>{anda=null});

/* ---------- Quadro a quadro: só desenha quando algo muda ---------- */
let antes=0;
function tamanho(){const W=palco.clientWidth,H=palco.clientHeight;if(!W||!H)return;render.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();pede=true}
function desenha(){sol.position.copy(cam.position).add(tmp.set(.6,1.8,0));sol.target.position.copy(orb.target);sol.target.updateMatrixWorld();render.render(cena,cam)}
function passo(agora){requestAnimationFrame(passo);const dt=Math.min(.05,(agora-antes)/1000||0);antes=agora;let mexe=false;
  if(est.abre!==est.alvo){const v=dt/1.4;est.abre=Math.abs(est.alvo-est.abre)<=v?est.alvo:est.abre+Math.sign(est.alvo-est.abre)*v;poe();mexe=true}
  if(anda){anda.t=Math.min(1,anda.t+dt/.7);const k=1-(1-anda.t)**3;cam.position.lerpVectors(anda.de,anda.para,k);orb.target.lerpVectors(anda.a,anda.alvo,k);if(anda.t===1)anda=null;mexe=true}
  if(orb.update())mexe=true;
  if(mexe||pede){pede=false;quieto=0;cam.updateMatrixWorld();desenha();aoMexer(false)}else if(quieto<4&&++quieto===4)aoMexer(true)}
new ResizeObserver(()=>{tamanho()}).observe(palco);tamanho();requestAnimationFrame(passo);
return {monta,mostra,abre,realca,enquadra,numeros,acerta,desenha,est,malhas,cam,orb,render,cena}};
