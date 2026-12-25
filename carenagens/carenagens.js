/* Tela Carenagens: a moto em 3D, cada carenagem é uma peça que se toca para ver o nome e o código. */
(()=>{'use strict';
const T=window.THREE,$=s=>document.querySelector(s),PECAS=window.PECAS_BROS160_2015,CODIGOS=window.CODIGOS_BROS160_2015||{};
/* ---------- Cores que existiram, conferidas em foto ---------- */
const CORES=[
 {id:'vermelha',nome:'Vermelha',bola:'#c8101b',pintura:'#c30b17',pintura2:'#c30b17',bico:'#c30b17',rabeta:'#c30b17',lateral:'#2b2e30',tanque:'#0b0b0c',alca:'#3a3e40',letra:'#e8eaeb',risco:null},
 {id:'preta',nome:'Preta',bola:'#141416',pintura:'#0c0c0e',pintura2:'#0c0c0e',bico:'#0c0c0e',rabeta:'#0c0c0e',lateral:'#2b2e30',tanque:'#0b0b0c',alca:'#3a3e40',letra:'#e8eaeb',risco:null},
 {id:'branca',nome:'Branca',bola:'#f4f4f2',pintura:'#eeeeec',pintura2:'#eeeeec',bico:'#eeeeec',rabeta:'#eeeeec',lateral:'#2b2e30',tanque:'#0b0b0c',alca:'#3a3e40',letra:'#e8eaeb',risco:null},
 {id:'laranja',nome:'Laranja e branca',bola:'#ee6a12',pintura:'#eeeeec',pintura2:'#ec640c',bico:'#eeeeec',rabeta:'#ec640c',lateral:'#ec640c',tanque:'#eeeeec',alca:'#eeeeec',letra:'#f6f6f4',risco:'#1b1c1e'}];
const tela=$('#tela'),palco=$('#palco');
const render=new T.WebGLRenderer({canvas:tela,antialias:true,alpha:true});
render.setPixelRatio(Math.min(devicePixelRatio||1,2));render.toneMapping=T.NeutralToneMapping;render.toneMappingExposure=1.02;render.shadowMap.enabled=true;render.shadowMap.type=T.PCFSoftShadowMap;
const cena=new T.Scene(),cam=new T.PerspectiveCamera(26,1,.05,60);
/* Estúdio: faixas de luz grandes, que desenham o reflexo comprido na pintura */
cena.environment=(()=>{const c=new T.Scene(),q=(l,a,x,y,z,f)=>{const m=new T.Mesh(new T.PlaneGeometry(l,a),new T.MeshBasicMaterial({color:new T.Color(f,f,f),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);c.add(m)};
  c.background=new T.Color(.42,.43,.45);q(9,2.4,0,7,0,5);q(12,1.3,0,3.4,8,5);q(12,1.3,0,3.4,-8,5);q(4,5,9,2,2,2.6);q(4,5,-9,2,-2,2.2);
  const p=new T.Mesh(new T.PlaneGeometry(40,40),new T.MeshBasicMaterial({color:'#7d7f82',side:T.DoubleSide}));p.rotation.x=-Math.PI/2;p.position.y=-3;c.add(p);
  return new T.PMREMGenerator(render).fromScene(c,.015,.1,60).texture})();
cena.environmentIntensity=1;
const sol=new T.DirectionalLight('#ffffff',1.5);sol.position.set(1.4,4,2.2);sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);Object.assign(sol.shadow.camera,{left:-1.4,right:1.4,top:1.4,bottom:-1.4,near:.5,far:9});sol.shadow.bias=-.0004;sol.shadow.normalBias=.006;sol.shadow.radius=5;cena.add(sol,sol.target);
const chao=new T.Mesh(new T.PlaneGeometry(9,9),new T.ShadowMaterial({opacity:.22}));chao.rotation.x=-Math.PI/2;chao.receiveShadow=true;cena.add(chao);

/* ---------- Materiais ---------- */
function ruido(escala,forca){const n=128,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),d=x.createImageData(n,n);let s=7;for(let i=0;i<n*n;i++){s=(s*16807)%2147483647;const v=128+((s/2147483647)-.5)*forca;d.data.set([v,v,v,255],i*4)}x.putImageData(d,0,0);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(escala,escala);return t}
const P=(cor,aspereza,o={})=>new T.MeshPhysicalMaterial({color:cor,roughness:aspereza,metalness:0,side:T.DoubleSide,...o});
const tinta=()=>P('#c30b17',.34,{clearcoat:1,clearcoatRoughness:.045,specularIntensity:.6});
const M={pintura:tinta(),pintura2:tinta(),bico:tinta(),rabeta:tinta(),tanque:tinta(),
  lateral:P('#2b2e30',.5,{clearcoat:.25,clearcoatRoughness:.4}),alca:P('#3a3e40',.46,{clearcoat:.2,clearcoatRoughness:.4}),fosco:P('#26282a',.6),textura:P('#34373a',.66,{bumpMap:ruido(60,170),bumpScale:.5}),preto_fosco:P('#17181a',.55),
  banco:P('#17181a',.78,{bumpMap:ruido(26,150),bumpScale:.35}),borracha:P('#141516',.85),pneu:P('#26272a',.9),preto:P('#222426',.5),
  metal:P('#c3c6c9',.3,{metalness:1}),inox:P('#b8bcc0',.26,{metalness:1}),aluminio:P('#c2c6c9',.36,{metalness:.95}),fundido:P('#c6c9cb',.48,{metalness:.8}),cromo:P('#eef1f3',.24,{metalness:1}),espelho:P('#30363c',.05,{metalness:.9}),
  vidro:P('#ffffff',.02,{transparent:true,opacity:.2,clearcoat:1,clearcoatRoughness:.02,depthWrite:false}),cristal:P('#ffffff',.08,{transparent:true,opacity:.5,clearcoat:1,depthWrite:false}),ambar:P('#e8801c',.3),lampada:P('#f6f7f2',.15,{emissive:'#fff6df',emissiveIntensity:.5}),
  lente_vermelha:P('#8a0810',.1,{transparent:true,opacity:.86,clearcoat:1,clearcoatRoughness:.03}),fundo_vermelho:P('#d8232c',.3,{metalness:.4}),vermelho_mola:P('#a31219',.4),placa:P('#e9eaea',.45)};

/* Adesivos: desenhados na textura, com as mesmas coordenadas da foto lateral. Sem marca registrada da Honda. */
const lonas=[];
function adesivo(id,u0,v0,u1,v1,desenha){
  const e=8,w=(u1-u0)*e,h=(v1-v0)*e,cv=['d','e'].map(()=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c});
  const tx=cv.map(c=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t});
  lonas.push(cor=>cv.forEach((c,i)=>{const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.fillStyle=cor[M_COR[id]];x.fillRect(0,0,w,h);x.setTransform(e,0,0,e,-u0*e,-v0*e);desenha(x,cor,i===1);tx[i].needsUpdate=true}));
  return (malha,lado)=>{const g=malha.geometry,a=g.attributes.uv;for(let i=0;i<a.count;i++)a.setXY(i,(a.getX(i)-u0)/(u1-u0),1-(a.getY(i)-v0)/(v1-v0));malha.material=malha.material.clone();malha.material.color.set('#ffffff');malha.material.map=tx[lado];
    /* por dentro a peça não tem adesivo */malha.material.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nif(!gl_FrontFacing)diffuseColor.rgb=vec3(.018);')}}}
const M_COR={aba:'pintura',tampa_lateral:'lateral'};
/* Texto torto igual ao da moto; no lado esquerdo é desenhado ao contrário para continuar legível */
function letreiro(x,txt,u,v,ang,alt,larg,cor,esq){x.save();x.translate(u,v);x.rotate(ang);if(esq){x.translate(larg,0);x.scale(-1,1)}x.transform(1,0,esq?.35:-.35,1,0,0);x.font=`italic 700 ${alt*1.36}px Oswald,"Arial Narrow",sans-serif`;x.textBaseline='alphabetic';x.fillStyle=cor;const m=x.measureText(txt).width;x.scale(larg/m,1);x.fillText(txt,0,0);x.restore()}
const poeAba=adesivo('aba',508,190,716,282,(x,c)=>{if(c.risco){x.fillStyle='#ec640c';x.beginPath();x.moveTo(560,238);x.lineTo(715,277);x.lineTo(715,270);x.lineTo(585,234);x.fill()}});
const poeLat=adesivo('tampa_lateral',236,254,522,406,(x,c,esq)=>{if(c.risco){x.strokeStyle=c.risco;for(const [d,l] of [[0,5],[8,2.4]]){x.lineWidth=l;x.beginPath();x.moveTo(362,311+d);x.quadraticCurveTo(392,322+d,425,319+d);x.lineTo(520,300+d);x.stroke()}}
  letreiro(x,'160',282,291,.42,17,62,c.letra,esq);letreiro(x,'BROS',312,317,.46,8.5,66,c.letra,esq);});

/* ---------- Monta a moto ---------- */
const by=(s,A)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new A(u.buffer)};
const moto=new T.Group();cena.add(moto);const malhas={},resto=new T.Group(),alvo=[];moto.add(resto);
for(const d of window.CARENAGEM_BROS160_2015){
  const g=new T.BufferGeometry(),q=by(d.p,Int16Array),p=new Float32Array(q.length);for(let i=0;i<q.length;i++)p[i]=(q[i]/20+(i%3===0?660:i%3===1?560:0)-678)/1000;for(let i=0;i<q.length;i+=3){p[i+1]+=.678;p[i+2]+=.678}
  g.setAttribute('position',new T.BufferAttribute(p,3));const nr=by(d.q,Int8Array),nf=new Float32Array(nr.length);for(let i=0;i<nr.length;i++)nf[i]=nr[i]/127;g.setAttribute('normal',new T.BufferAttribute(nf,3));
  if(d.t){const t=by(d.t,Int16Array),f=new Float32Array(t.length);for(let i=0;i<t.length;i++)f[i]=t[i]/20;g.setAttribute('uv',new T.BufferAttribute(f,2))}
  else{const f=new Float32Array(d.n*2);for(let i=0;i<d.n;i++){f[i*2]=p[i*3]*1.2;f[i*2+1]=p[i*3+2]*1.2}g.setAttribute('uv',new T.BufferAttribute(f,2))}
  g.setIndex(new T.BufferAttribute(by(d.i,d.n<65536?Uint16Array:Uint32Array),1));
  const m=new T.Mesh(g,M[d.mat]);m.name=d.id;m.castShadow=!M[d.mat].transparent;m.receiveShadow=true;malhas[d.id]=m;(d.id.startsWith('r_')?resto:moto).add(m);alvo.push(m)}
poeAba(malhas.aba_d,0);poeAba(malhas.aba_e,1);poeLat(malhas.tampa_lateral_d,0);poeLat(malhas.tampa_lateral_e,1);
/* Cada item da lista vira uma ou duas peças (direita e esquerda) */
const itens=[],dono=new Map();
for(const p of PECAS)for(const l of p.par?['d','e']:['']){const it={...p,lado:l,chave:p.id+(l&&'_'+l),nomeLado:p.nome+(l==='d'?' direita':l==='e'?' esquerda':''),ms:p.malhas.map(n=>malhas[n+(l&&'_'+l)])};itens.push(it);it.ms.forEach(m=>dono.set(m,it))}
/* Contorno da peça escolhida: a mesma malha, engordada, desenhada pelo lado de dentro */
const linha=new T.ShaderMaterial({side:T.BackSide,uniforms:{e:{value:.0045},c:{value:new T.Color('#1273e6')}},vertexShader:'uniform float e;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);p.xyz+=n*e*(-p.z)*.42;gl_Position=projectionMatrix*p;}',fragmentShader:'uniform vec3 c;void main(){gl_FragColor=vec4(c,1.);}'});
const orb=new T.OrbitControls(cam,tela);orb.enableDamping=true;orb.dampingFactor=.09;orb.enablePan=false;orb.minDistance=1;orb.maxDistance=9;orb.maxPolarAngle=1.62;
const VISTAS={direita:[0,.06,1],esquerda:[0,.06,-1],frente:[1,.08,0],traseira:[-1,.14,0],tres:[.72,.3,.8]};
const est={sel:null,resto:true,abre:0,abreAlvo:0,cor:'vermelha'};let pede=true,anda=null;
const caixa=ms=>{const b=new T.Box3();ms.forEach(m=>b.expandByObject(m));return b};
function enquadra(ms,dir,folga=1.05,rapido=false){
  const b=caixa(ms),c=b.getCenter(new T.Vector3()),d=(dir?new T.Vector3(...dir):cam.position.clone().sub(orb.target)).normalize(),l=new T.Vector3().crossVectors(new T.Vector3(0,1,0),d).normalize(),a=new T.Vector3().crossVectors(d,l),tg=Math.tan(cam.fov*Math.PI/360);let k=0;
  const p=new T.Vector3();for(const m of ms){m.updateWorldMatrix(true,false);const q=m.geometry.attributes.position;for(let i=0;i<q.count;i+=23){p.fromBufferAttribute(q,i).applyMatrix4(m.matrixWorld).sub(c);k=Math.max(k,Math.abs(p.dot(l))/(tg*cam.aspect)+p.dot(d),Math.abs(p.dot(a))/tg+p.dot(d))}}
  const para=c.clone().addScaledVector(d,k*folga);if(rapido||matchMedia('(prefers-reduced-motion:reduce)').matches){cam.position.copy(para);orb.target.copy(c);anda=null}else anda={t:0,p0:cam.position.clone(),p1:para,c0:orb.target.clone(),c1:c};pede=true}
const tudo=()=>est.resto?[...alvo]:itens.flatMap(i=>i.ms);
/* Abrir: cada peça sai para o seu lado */
const SAI={bico:[.42,.1,0],moldura:[.3,.2,0],farol:[.58,-.04,0],tras_farol:[.1,.26,0],paralama_dianteiro:[.34,-.16,0],aba:[.08,.05,.34],aba_inferior:[.04,-.05,.2],tampa_lateral:[-.05,-.1,.32],rabeta:[-.2,.3,0],coxim:[-.2,.42,0],alca:[-.12,.12,.3],tampa_lanterna:[-.1,-.16,0],lanterna:[-.42,.02,0],paralama_traseiro:[-.3,-.14,0],tanque:[0,.24,0],banco:[-.05,.3,0]};
function abre(){for(const i of itens){const s=SAI[i.id]||[0,0,0],k=est.abre;i.ms.forEach(m=>m.position.set(s[0]*k,s[1]*k,s[2]*k*(i.lado==='e'?-1:1)))}render.shadowMap.needsUpdate=true}
function pinta(id){const c=CORES.find(x=>x.id===id);est.cor=id;for(const k of ['pintura','pintura2','bico','rabeta','tanque','lateral','alca'])M[k].color.set(c[k]);
  for(const n of ['tampa_lateral_d','tampa_lateral_e']){malhas[n].material.clearcoat=c.risco?1:.25;malhas[n].material.clearcoatRoughness=c.risco?.05:.4;malhas[n].material.roughness=c.risco?.34:.5}
  copias.forEach(([o,n])=>n.color.copy(o.color));lonas.forEach(f=>f(c));document.querySelectorAll('#cores button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cor===id));if(est.sel)ficha();pede=true}
/* A peça escolhida ganha um material só dela, para poder brilhar sozinha */
const copias=[];function propria(m){const o=m.material;m.material=o.clone();copias.push([o,m.material])}
function escolhe(it,centra){
  est.sel?.ms.forEach(m=>{m.children.slice().forEach(c=>m.remove(c));m.material.emissive.set(m.material===M.lampada?'#fff6df':'#000000')});est.sel=it||null;
  if(it)it.ms.forEach(m=>{if(m.material.transparent&&it.ms.length>1&&!/lente/.test(m.name))return;if(!m.userData.propria){m.userData.propria=true;if(!m.material.map)propria(m)}m.material.emissive.set('#1273e6');m.material.emissiveIntensity=.16;const c=new T.Mesh(m.geometry,linha);c.raycast=()=>{};m.add(c)});
  document.querySelectorAll('#lista button').forEach(b=>b.setAttribute('aria-current',!!it&&b.dataset.id===it.chave));
  ficha();if(centra&&it){const c=caixa(it.ms).getCenter(new T.Vector3()),d=c.clone().sub(new T.Vector3(0,.75,0));d.y=.25;if(it.lado)d.set(d.x*.4,.22,it.lado==='d'?1:-1);else d.z=.55;if(!it.lado&&Math.abs(d.x)<.3)d.set(.35,.8,.8);enquadra(tudo(),d.toArray())}pede=true}
function ficha(){const i=est.sel,f=$('#ficha'),e=$('#etiqueta');document.body.classList.toggle('com-peca',!!i);
  if(!i){f.innerHTML='<h2>Toque numa carenagem</h2><p class="fraco">O nome, o lado e o código dela aparecem aqui. Arraste para girar a moto.</p>';e.hidden=true;return}
  const cod=(CODIGOS[i.id]||[]).filter(c=>!c.lado||c.lado===i.lado);
  f.innerHTML=`<p class="grupo">${i.grupo}</p><h2>${i.nomeLado}</h2>${i.outros?`<p class="fraco">Outros nomes: ${i.outros}</p>`:''}<p>${i.texto}</p>${cod.length?`<table><caption>Código Honda por ano</caption>${cod.map(c=>`<tr><th scope="row">${c.anos}</th><td>${c.codigo}</td></tr>`).join('')}</table>`:''}${i.pintada||/aba$|tampa_lateral|alca/.test(i.id)?'<p class="fraco">O final do código muda com a cor da moto. Confira a cor antes de pedir.</p>':''}`;
  e.textContent=i.nomeLado;e.hidden=false}
/* ---------- Toque ---------- */
const raio=new T.Raycaster();let desce=null;
tela.addEventListener('pointerdown',e=>desce=[e.clientX,e.clientY]);
tela.addEventListener('pointerup',e=>{if(!desce||Math.hypot(e.clientX-desce[0],e.clientY-desce[1])>7)return;const r=tela.getBoundingClientRect();raio.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),cam);
  const h=raio.intersectObjects(alvo.filter(m=>est.resto||dono.has(m)),false)[0];escolhe(h?dono.get(h.object):null)});
orb.addEventListener('change',()=>pede=true);orb.addEventListener('start',()=>anda=null);
/* ---------- Botões ---------- */
$('#lista').innerHTML=[...new Set(PECAS.map(p=>p.grupo))].map(g=>`<h3>${g}</h3>`+itens.filter(i=>i.grupo===g).map(i=>`<button data-id="${i.chave}">${i.nomeLado}</button>`).join('')).join('');
$('#lista').onclick=e=>{const b=e.target.closest('button');if(b)escolhe(itens.find(i=>i.chave===b.dataset.id),true)};
$('#cores').innerHTML=CORES.map(c=>`<button data-cor="${c.id}" title="${c.nome}" aria-label="${c.nome}"><i style="background:${c.id==='laranja'?'linear-gradient(135deg,#ee6a12 50%,#f4f4f2 50%)':c.bola}"></i></button>`).join('');
$('#cores').onclick=e=>{const b=e.target.closest('button');if(b)pinta(b.dataset.cor)};
$('#vistas').onclick=e=>{const b=e.target.closest('button');if(b)enquadra(tudo(),VISTAS[b.dataset.vista])};
$('#so').onclick=e=>{est.resto=!est.resto;resto.visible=est.resto;e.currentTarget.setAttribute('aria-pressed',!est.resto);enquadra(tudo())};
$('#abrir').onclick=e=>{est.abreAlvo=est.abreAlvo?0:1;e.currentTarget.setAttribute('aria-pressed',!!est.abreAlvo);const v=est.abre;est.abre=est.abreAlvo;abre();moto.updateMatrixWorld(true);enquadra(tudo());est.abre=v;abre()};
/* ---------- Quadro a quadro ---------- */
function tamanho(){const w=palco.clientWidth,h=palco.clientHeight;if(!w||!h)return;const a=cam.aspect;render.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();if(Math.abs(a-cam.aspect)>.01)enquadra(tudo(),null,1.05,true);pede=true}
new ResizeObserver(tamanho).observe(palco);
const v=new T.Vector3();
function etiqueta(){const e=$('#etiqueta');if(!est.sel)return;const b=caixa(est.sel.ms);b.getCenter(v);v.y=b.max.y;v.project(cam);const w=palco.clientWidth,h=palco.clientHeight,l=e.offsetWidth/2+8;e.style.transform=`translate(${Math.max(l,Math.min(w-l,(v.x+1)/2*w))}px,${Math.max(44,Math.min(h-10,(1-v.y)/2*h-14))}px) translate(-50%,-100%)`}
let ant=0;function quadro(t){const dt=Math.min(.05,(t-ant)/1000);ant=t;
  if(anda){anda.t=Math.min(1,anda.t+dt/.6);const k=anda.t,s=k*k*(3-2*k);orb.target.lerpVectors(anda.c0,anda.c1,s);const r0=anda.p0.clone().sub(anda.c0),r1=anda.p1.clone().sub(anda.c1),r=r0.clone().normalize().lerp(r1.clone().normalize(),s);if(r.length()<.05)r.set(.1,.1,1);r.normalize().multiplyScalar(r0.length()+(r1.length()-r0.length())*s);cam.position.copy(orb.target).add(r);if(k>=1)anda=null;pede=true}
  if(est.abre!==est.abreAlvo){const d=dt/.6;est.abre=est.abreAlvo?Math.min(1,est.abre+d):Math.max(0,est.abre-d);abre();pede=true}
  orb.update();if(pede){pede=false;render.render(cena,cam);etiqueta()}requestAnimationFrame(quadro)}
pinta('vermelha');ficha();moto.updateMatrixWorld(true);tamanho();enquadra(tudo(),VISTAS.tres,1.05,true);
document.fonts?.ready.then(()=>{pinta(est.cor)});
window.carenagens={est,itens,escolhe,pinta,enquadra,tudo,VISTAS,cam,orb,cena,render,malhas,desenha:()=>{orb.update();render.render(cena,cam);etiqueta()},abreTudo(k){est.abre=est.abreAlvo=k;abre();moto.updateMatrixWorld(true)},resto};
if(!window.PARADO)requestAnimationFrame(quadro);
})();
