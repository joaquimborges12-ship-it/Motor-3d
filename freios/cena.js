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
const MAT={canela:['#a9adb0',.36,.85],cristal:['#c9d3d8',.15,0],roda:['#17191b',.26,0],corte_tambor:['#2e3134',.9,0],borracha:['#1b1c1d',.7,0],pneu:['#28292a',.8,0],camara:['#303234',.6,0],preto:['#1d1f21',.42,0],preto_fosco:['#1f2022',.56,0],preto_brilho:['#121314',.24,0],plastico:['#1f2123',.46,0],metal:['#c3c6c9',.22,1],inox:['#cfd3d6',.22,1],disco:['#c4c4c2',.3,1],lona:['#5b4a42',.92,0],aluminio_cubo:['#b4b7b9',.4,.8],canela_pop:['#b4b8bb',.36,.85],mola_preta:['#141516',.28,0],mola_amarela:['#d8a312',.38,0],fosco:['#1f2123',.58,0],plastico_claro:['#d9d6c8',.5,0],polido:['#dcdfe1',.17,1],aco_escovado:['#c9cbcc',.36,1],aco_escuro:['#77736e',.42,.9],zinco:['#c9c6b8',.28,1],zinco_amarelo:['#c9b04a',.45,.5],fundido:['#b9bbbc',.47,.9],fundido_liso:['#c2c5c7',.38,.9],mesa:['#2f3133',.42,.3],balanca:['#b9bcbe',.4,.9],cromado:['#e6e9eb',.06,1],prata:['#c6c9cb',.33,.85],pastilha:['#66615c',.9,0],mola_aco:['#a9adb0',.3,1],mola:['#2a2c2e',.3,.2],leitoso:['#e9e6d8',.35,0]};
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
let movimento={};
const leitor=modelo=>{const bruto=abreBloco(modelo.bin);return (onde,q,n,Tipo)=>{const L=Tipo.BYTES_PER_ELEMENT,tot=q*n,u=new Uint8Array(tot*L);for(let k=0;k<L;k++)for(let i=0;i<tot;i++)u[i*L+k]=bruto[onde+k*tot+i];const d=new Tipo(u.buffer),o=new Tipo(tot);for(let k=0;k<n;k++){let a=0;for(let i=0;i<q;i++){a+=d[k*q+i];o[i*n+k]=a;a=o[i*n+k]}}return o}};
const geometria=(d,le)=>{const g=new T.BufferGeometry(),q=le(d.p,d.n,3,Int16Array),p=new Float32Array(q.length);
    for(let i=0;i<q.length;i+=3){p[i]=(q[i]/20+660-678)/1000;p[i+1]=(q[i+1]/20+560)/1000;p[i+2]=q[i+2]/20000}
    g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(d.nf?Float32Array.from(le(d.q,d.n,3,Int16Array),x=>x/16000):le(d.q,d.n,3,Int8Array),3,!d.nf));g.setAttribute('luz',new T.BufferAttribute(le(d.a,d.n,1,Uint8Array),1,true));
    if(d.u!==undefined)g.setAttribute('uv',new T.BufferAttribute(Float32Array.from(le(d.u,d.n,2,Int16Array),x=>x/(d.eu||20)),2));
    g.setIndex(new T.BufferAttribute(le(d.i,d.t,1,d.w===2?Uint16Array:Uint32Array),1));g.computeBoundingBox();g.computeBoundingSphere();return g};
function monta(modelo,dados){movimento=dados.movimento||{};const le=leitor(modelo);pneus=dados.pneus||{};
  for(const d of modelo.pecas){if(dados.esconde?.includes(d.id))continue;const g=geometria(d,le),m=new T.Mesh(g,/^base/.test(d.id)?BRANCO:material(d.mat));m.name=d.id;
    if(/^faixa_/.test(d.mat)){const k=/tras$/.test(d.mat)?'tras':'diant';m.material=veste(new T.MeshPhysicalMaterial({map:faixa(pneus[k]||''),roughness:.8,side:T.DoubleSide}))}
    m.userData={cor:m.material,gasta:/__(gasta|corte|fatia\w*)$/.test(d.id)};m.visible=!m.userData.gasta;moto.add(m);if(/^base/.test(d.id))base.push(m);else malhas.set(d.id,m)}
  /* tambor de freio cortado ao meio, para Quando trocar: o novo e o gasto, com o degrau onde a lona encosta */
  for(const t of dados.troca||[])if(t.meio)[t.boa[0],t.gasta[0]].forEach((nome,k)=>{const {centro:c,raio:R,boca,lado:l,fundo:F,lona:[a,b],mostra:e}=t.meio,P=[[R,0],...k?[[R,a],[R+e,a],[R+e,b],[R,b]]:[],[R,F-5],[R-9,F-5],[R-9,F],[R+9,F],[R+9,0]],pos=[],idx=[],N=90,po=(r,z,g)=>pos.push((c[0]+Math.cos(g)*r-678)/1000,(c[1]+Math.sin(g)*r)/1000,(boca-l*z)/1000);
    for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length],o=pos.length/3;for(let j=0;j<=N;j++){const g=-Math.PI*j/N;po(...p,g);po(...q,g);if(j)idx.push(o+j*2-2,o+j*2-1,o+j*2,o+j*2,o+j*2-1,o+j*2+1)}}
    const poe=(nome,cor)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(pos),3));g.setAttribute('luz',new T.BufferAttribute(new Float32Array(pos.length/3).fill(1),1));g.setIndex([...idx]);g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();const m=new T.Mesh(g,material(cor));m.name=nome;m.userData={cor:m.material,gasta:true};m.visible=false;moto.add(m);malhas.set(nome,m);pos.length=idx.length=0};
    poe(nome,'aco_escovado');
    /* as duas faces do corte, mais escuras: a parede e o fundo */for(const g of [0,-Math.PI]){const u=[[R,0],[R+9,0],...k?[[R,a],[R+9,a],[R+e,a],[R+9,a],[R+e,b],[R+9,b],[R,b],[R+9,b]]:[],[R,F-5],[R+9,F-5]],o=pos.length/3;u.forEach(p=>po(...p,g));for(let i=0;i<u.length-2;i+=2)idx.push(o+i,o+i+1,o+i+2,o+i+2,o+i+1,o+i+3);const v=pos.length/3;for(const p of [[R-9,F-5],[R+9,F-5],[R-9,F],[R+9,F]])po(...p,g);idx.push(v,v+1,v+2,v+2,v+1,v+3)}
    poe(t[k?'gasta':'boa'][1],'corte_tambor')});
  partes=dados.partes;
  /* Mangueira: com a parte montada vale a malha do modelo; ao abrir, um tubo que vai do caminho de verdade até a curva entre as duas fileiras */
  for(const p of partes)for(const x of p.pecas)if(x.caminho){const n='tubo_'+p.id+'_'+x.id,m=new T.Mesh(new T.BufferGeometry(),material('borracha'));m.name=n;m.userData={cor:m.material,tubo:x};m.visible=false;poeTubo(m,1);moto.add(m);malhas.set(n,m);x.malhas.push(n);p.malhas.push(n)}
  for(const p of partes)for(const n of p.malhas)if(!deQuem.has(n))deQuem.set(n,p.id);
  /* o que não é de nenhuma parte também é resto da moto */
  for(const [n,m] of malhas)if(!deQuem.has(n)&&!m.userData.gasta){m.userData.cor=BRANCO;base.push(m);malhas.delete(n)}
  /* guidão, farol e para-lama: resto da moto, mas viram na aba Funcionando da Direção */
  const vira=base.find(m=>m.name==='base_gira');if(vira){vira.userData.cor=BRANCO;malhas.set(vira.name,vira)}
  if(modelo.chao)poeChao(modelo.chao,le);moto.updateMatrixWorld(true)}
/* t: 0 = no lugar, 1 = aberta */
const LADOS=18;
function poeTubo(m,t,outro){const {caminho:a,aberto,raio:R}=m.userData.tubo,b=outro||aberto,C=a.map((p,i)=>new V((p[0]+(b[i][0]-p[0])*t-678)/1000,(p[1]+(b[i][1]-p[1])*t)/1000,(p[2]+(b[i][2]-p[2])*t)/1000));
  /* curva suave pelos pontos */
  const L=[];for(let i=0;i<C.length-1;i++){const p0=C[i-1]||C[i],p1=C[i],p2=C[i+1],p3=C[i+2]||p2;for(let k=0;k<4;k++){const u=k/4,f=(q,w,e,r)=>.5*(2*w+(e-q)*u+(2*q-5*w+4*e-r)*u*u+(3*w-q-3*e+r)*u**3);L.push(new V(f(p0.x,p1.x,p2.x,p3.x),f(p0.y,p1.y,p2.y,p3.y),f(p0.z,p1.z,p2.z,p3.z)))}}L.push(C.at(-1));
  const n=L.length,pos=new Float32Array(n*LADOS*3),nor=new Float32Array(n*LADOS*3),luz=new Float32Array(n*LADOS).fill(1),x=new V(),y=new V(),d=new V();let lado=null;
  L.forEach((p,i)=>{d.copy(L[Math.min(n-1,i+1)]).sub(L[Math.max(0,i-1)]).normalize();if(!lado)lado=Math.hypot(d.x,d.y)<.01?new V(1,0,0):new V(d.y,-d.x,.01).normalize();x.copy(lado).addScaledVector(d,-lado.dot(d)).normalize();lado.copy(x);y.crossVectors(d,x);/* a ponta de metal: um degrau suave, fechado no fim */const f=Math.min(i,n-1-i),r=R/1000*(m.userData.tubo.banho?(f?1:0):f===0?0:f<4?1.38:f===4?1.2:1);
    for(let k=0;k<LADOS;k++){const a=k/LADOS*Math.PI*2,c=Math.cos(a),s=Math.sin(a),o=(i*LADOS+k)*3;for(const [e,q] of [[0,'x'],[1,'y'],[2,'z']]){nor[o+e]=x[q]*c+y[q]*s;pos[o+e]=p[q]+nor[o+e]*r}}});
  const g=m.geometry;if(!g.index){const I=[];for(let i=0;i<n-1;i++)for(let k=0;k<LADOS;k++){const a=i*LADOS+k,b=i*LADOS+(k+1)%LADOS;I.push(a,b,a+LADOS,b,b+LADOS,a+LADOS)}g.setIndex(I);g.setAttribute('luz',new T.BufferAttribute(luz,1))}
  g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('normal',new T.BufferAttribute(nor,3));g.computeBoundingBox();g.computeBoundingSphere()}
/* ---------- Funcionando ---------- */
/* vidro = transparente, para ver dentro; corte = sem o pedaço que tapa o miolo da roda */
/* a biblioteca reduzida não traz T.Plane; basta o que o desenhista usa: normal, constante e a passagem para a câmera */
class Plano{constructor(){this.isPlane=true;this.normal=new V();this.constant=0}copy(p){this.normal.copy(p.normal);this.constant=p.constant;return this}applyMatrix4(m,nm){const p=this.normal.clone().multiplyScalar(-this.constant).applyMatrix4(m),n=this.normal.applyMatrix3(nm).normalize();this.constant=-p.dot(n);return this}}
const planos=[new Plano(),new Plano()],especiais=new Map();
const especial=(cor,tipo)=>{const k=cor.uuid+tipo;if(!especiais.has(k)){const m=veste(cor.clone());if(tipo.startsWith('fantasma'))Object.assign(m,{...tipo.endsWith('_corte')?{clippingPlanes:planos,clipIntersection:true}:{},transparent:true,opacity:tipo==='fantasma_leve'?.08:.2,depthWrite:false,color:new T.Color('#dfe3e6'),metalness:0,roughness:.9});else if(tipo==='vidro')Object.assign(m,{transparent:true,opacity:.14,depthWrite:false});else if(tipo==='vidro_escuro')Object.assign(m,{transparent:true,opacity:.3,depthWrite:false,color:new T.Color('#4d5358'),metalness:0});else Object.assign(m,{clippingPlanes:planos,clipIntersection:true});especiais.set(k,m)}return especiais.get(k)};
/* O fluido: um tubo vermelho por cima da mangueira, que enche do cilindro mestre até a pinça */
const tuboFluido=new T.Mesh(new T.BufferGeometry(),null);tuboFluido.visible=false;moto.add(tuboFluido);
let doFluido=null,banhos=[];
/* o caminho pode ter mais de uma mangueira, uma depois da outra */
const fluido={/* cabo ou vareta em vermelho enquanto puxa */tinge:(l,liga)=>{for(const n of l){const m=malhas.get(n)||malhas.get('tubo_'+est.parte+'_'+n);if(m)m.material=liga?VERMELHO:parteDe(est.parte).funciona.fantasma?.includes(n)?especial(BRANCO,'fantasma'):m.userData.cor}},cheio:(k,qual,puxa=0)=>{const f=parteDe(est.parte)?.funciona,x=f?.fluido?.[qual]&&[].concat(f.fluido[qual]),p=x&&parteDe(est.parte).pecas.find(p=>p.id===x[0]);if(p&&doFluido!==est.parte+x){doFluido=est.parte+x;tuboFluido.material=VERMELHO;const c=x.flatMap(q=>f.tubos[q]);tuboFluido.userData={tubo:{caminho:c,aberto:c,raio:p.raio*1.35}};banhos.forEach(b=>moto.remove(b));banhos=(f.banho||[]).map(b=>{const m=new T.Mesh(new T.BufferGeometry(),VERMELHO);m.userData={so:b.so,tubo:{caminho:b.pontos,aberto:b.pontos,raio:b.raio,banho:1}};poeTubo(m,0);moto.add(m);return m})}/* a ponta da mangueira acompanha a pinça, que corre */if(x&&fluido.antes!==puxa+x){fluido.antes=puxa+x;const novos={};for(const [q,l] of Object.entries(f.tubos)){const t=parteDe(est.parte).pecas.find(p=>p.id===q),m=malhas.get(t.malhas.find(n=>malhas.get(n)?.userData.tubo)),n=l.length,novo=/^mangueira(-cbs)?$/.test(q)?l.map((p,i)=>[p[0],p[1],p[2]+puxa*Math.max(0,1-(n-1-i)/5)]):l;poeTubo(m,1,novo);novos[q]=novo}poeTubo(tuboFluido,1,x.flatMap(q=>novos[q]))}
  for(const b of banhos){b.visible=est.modo==='funciona'&&(!b.userData.so||b.userData.so===qual)&&doFluido?.startsWith(est.parte)&&k>.97;b.position.z=puxa/1000}const g=tuboFluido.geometry;tuboFluido.visible=!!g.index&&k>0&&est.modo==='funciona';if(g.index)g.setDrawRange(0,Math.round(g.index.count/6/LADOS*Math.min(1,k))*6*LADOS)}};
/* Freio a tambor: o trecho do tambor em que a lona encosta fica vermelho. Um arco para cada lona, no lugar do anel do tambor */
let arcos=[],doArco=null;
fluido.encosta=liga=>{const f=parteDe(est.parte)?.funciona,c=f?.contato;if(!c)return;
  if(doArco!==est.parte){doArco=est.parte;arcos.forEach(a=>moto.remove(a));const eixo=movimento.rodas[c.roda],cx=(eixo[0]-678)/1000,cy=eixo[1]/1000,tb=malhas.get(c.tambor).geometry,tz=tb.boundingBox,lado=c.lado,fora=(tz.max.y-tz.min.y)/2+.0003,face=(lado>0?tz.max.z:tz.min.z)+lado*.0004;
    arcos=c.lonas.map(n=>{const g=malhas.get(n).geometry,p=g.attributes.position,A=[];let r=0;for(let i=0;i<p.count;i++)r=Math.max(r,Math.hypot(p.getX(i)-cx,p.getY(i)-cy));g.boundingBox.getCenter(tmpA);const m0=Math.atan2(tmpA.y-cy,tmpA.x-cx);let a0=9,a1=-9;for(let i=0;i<p.count;i++){let a=Math.atan2(p.getY(i)-cy,p.getX(i)-cx)-m0;a-=Math.PI*2*Math.round(a/Math.PI/2);a0=Math.min(a0,a);a1=Math.max(a1,a)}
      const N=40,pos=[],idx=[],ri=r-.0002,z1=lado>0?g.boundingBox.min.z:g.boundingBox.max.z;for(let i=0;i<=N;i++){const a=m0+a0+(a1-a0)*i/N,x=Math.cos(a),y=Math.sin(a);for(const [q,z] of [[ri,z1],[ri,face],[fora,face],[fora,z1]])pos.push(cx+x*q,cy+y*q,z);if(i)for(let k=0;k<3;k++){const o=i*4+k;idx.push(o-4,o,o-3,o,o+1,o-3)}}
      const b=new T.BufferGeometry();b.setAttribute('position',new T.BufferAttribute(new Float32Array(pos),3));b.setAttribute('luz',new T.BufferAttribute(new Float32Array(pos.length/3).fill(1),1));b.setIndex(idx);b.computeVertexNormals();const m=new T.Mesh(b,VERMELHO);m.name='arco';moto.add(m);return m})}
  for(const a of arcos)a.visible=liga&&est.modo==='funciona'};
const tmpA=new V();
const mov=criaMovimento({T,malhas,poeTubo,fluido});
/* o braço do freio tapa a sapata: transparente, menos a ponta em que o cabo prende */
const meios=new Map(),meio=(m,ate)=>{if(!meios.has(m)){const g=m.geometry,p=g.attributes.position,c=new Float32Array(p.count*4),q=new V((ate[0]-678)/1000,ate[1]/1000,0);for(let i=0;i<p.count;i++){const d=Math.hypot(p.getX(i)-q.x,p.getY(i)-q.y);c.set([1,1,1,d<.02?1:.3],i*4)}g.setAttribute('color',new T.BufferAttribute(c,4));meios.set(m,veste(Object.assign(m.userData.cor.clone(),{vertexColors:true,transparent:true,depthWrite:false})))}return meios.get(m)};
/* linha clara, em pedaços, no trecho do cabo que a moto esconde */
const TRACO=veste(new T.MeshBasicMaterial({color:'#aeb4ba'}));let tracos=[],doTraco=null;
function poeTracos(id,l){if(doTraco!==id){doTraco=id;for(const m of tracos)moto.remove(m);tracos=l.flatMap(([a,b])=>{const L=Math.hypot(...a.map((v,i)=>v-b[i])),n=Math.max(1,Math.round((L-10)/26)),em=t=>a.map((v,i)=>v+(b[i]-v)*t);return Array.from({length:n},(_,i)=>{const m=new T.Mesh(new T.BufferGeometry(),TRACO),c=[em((10+(L-10)*i/n)/L),em((10+(L-10)*i/n+14)/L)];m.userData={tubo:{caminho:c,aberto:c,raio:2.6,banho:1}};poeTubo(m,1);moto.add(m);return m})})}for(const m of tracos)m.visible=true}
function poeFunciona(parte){fluido.antes=null;const f=parte.funciona,c=movimento.rodas?.[f.roda];render.localClippingEnabled=true;
  /* a fatia aberta da roda fica parada enquanto ela gira */
  if(c&&f.angulos)f.angulos.forEach((a,i)=>{const q=i?-1:1,n=planos[i].normal.set(Math.sin(a)*q,-Math.cos(a)*q,0);planos[i].constant=-(n.x*(c[0]-678)+n.y*c[1])/1000});
  /* moto = o resto da moto em branco transparente, para se ver por onde o cabo passa */for(const m of base){m.visible=!!f.moto;if(f.moto)m.material=especial(BRANCO,'fantasma')}if(chao)chao.visible=false;SOLTA.value=.75;
  for(const [n,m] of malhas){const sopro=!!f.fantasma?.includes(n);m.visible=f.malhas.includes(n)||!!f.faces?.includes(n)||sopro;m.position.set(0,0,0);m.rotation.y=0;m.material=f.leve?.includes(n)?especial(BRANCO,'fantasma_leve'):f.meio?.malha===n?meio(m,f.meio.ate):sopro?especial(BRANCO,f.tipo==='direcao'?'fantasma_leve':'fantasma'):n.startsWith('r_esfera_marca')?VERMELHO:n==='r_caixa_quadro__corte'?BRANCO:f.vidro?.includes(n)?especial(m.userData.cor,'vidro'):f.corte?.includes(n)?especial(m.userData.cor,'corte'):m.userData.cor}
  for(const x of parte.pecas)if(f.tubos?.[x.id]){const m=malhas.get(x.malhas.find(n=>malhas.get(n)?.userData.tubo));m.visible=true;poeTubo(m,1,f.tubos[x.id])}
  if(f.tracejado)poeTracos(parte.id,f.tracejado);
  moto.updateMatrixWorld(true)}
/* ---------- Quando trocar: a mesma câmera olha a peça boa, à esquerda, e a gasta, à direita ---------- */
let par=null;/* ---------- Modelos de pastilha, lado a lado e na mesma escala: um par por coluna ---------- */
const extras=new Map();
function montaModelos(modelo){if(extras.size)return;const le=leitor(modelo);for(const d of modelo.pecas){const m=new T.Mesh(geometria(d,le),material(d.mat));m.name=d.id;m.visible=false;m.userData={modelo:1};extras.set(d.id,m);moto.add(m)}}
const AFASTA=31,colunas=()=>est.modo==='modelos'?par?.modelos.length||1:dupla()?2:1;
function coluna(k){for(const m of extras.values())m.visible=false;par.modelos[k]?.forEach((l,i)=>l.forEach(n=>{const m=extras.get(n);if(m){m.visible=true;m.position.y=(i?-1:1)*AFASTA/1000}}));moto.updateMatrixWorld(true)}
const dupla=()=>est.modo==='troca'&&!!par?.gasta;
function poeTroca(){for(const m of base)m.visible=false;if(chao)chao.visible=false;SOLTA.value=1;/* abaixo: só o que fica abaixo dessa altura, como o trecho de baixo da corrente */if(par.abaixo){render.localClippingEnabled=true;for(const p of planos){p.normal.set(0,-1,0);p.constant=par.abaixo/1000}}lado(0)}
function lado(k){const l=k?par.gasta:par.boa;for(const [n,m] of malhas){const sombra=!!k&&!!par.sombra?.includes(n);m.visible=l.includes(n)||sombra;m.position.set(0,0,0);m.rotation.y=0;const c=par.abaixo?'_corte':'';m.material=sombra?especial(BRANCO,'fantasma'+c):par.vidro?.includes(n)?especial(m.userData.cor,'vidro_escuro'):c&&m.visible?especial(m.userData.cor,'corte'):/* a barrinha do pneu, em destaque */n.startsWith('r_twi')?VERMELHO:m.userData.cor}moto.updateMatrixWorld(true)}
/* onde a linha aponta, na metade da direita */
function aponta(){if(!dupla()||!par.aponta)return null;const W=palco.clientWidth/2,H=palco.clientHeight,em=([x,y,z])=>{const s=new V((x-678)/1000,y/1000,z/1000).project(cam);return {x:W+(s.x+1)/2*W,y:(1-s.y)/2*H}};cam.aspect=W/H;cam.updateProjectionMatrix();return {...em(par.aponta),mede:par.mede?.map(em)}}
/* medida ao lado da peça, em Quando trocar */
function medida(){if(est.modo!=='troca'||!par?.regua)return null;const W=palco.clientWidth,H=palco.clientHeight,em=([x,y,z])=>{const s=new V((x-678)/1000,y/1000,z/1000).project(cam);return {x:(s.x+1)/2*W,y:(1-s.y)/2*H}};return {a:em(par.regua.de),b:em(par.regua.ate),textos:par.regua.textos}}
/* medida de um lado ao outro, uma em cada metade da tela */
function trena(){if(!dupla()||!par.trena)return null;const W=palco.clientWidth/2,H=palco.clientHeight,em=([x,y,z],k)=>{const s=new V((x-678)/1000,y/1000,z/1000).project(cam);return {x:k*W+(s.x+1)/2*W,y:(1-s.y)/2*H}};cam.aspect=W/H;cam.updateProjectionMatrix();return par.trena.pontas.map((l,k)=>({a:em(l[0],k),b:em(l[1],k),texto:par.trena.textos[k]}))}
let chao=null;
/* Sombra da moto no chão, já calculada */
function poeChao(c,le){const s=le(c.d,c.w*c.h,1,Uint8Array),d=new Uint8Array(s.length*4);for(let i=0;i<s.length;i++)d[i*4+3]=s[i];const t=new T.DataTexture(d,c.w,c.h);t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;
  chao=new T.Mesh(new T.PlaneGeometry((c.x1-c.x0)/1000,(c.z1-c.z0)/1000),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));const uv=chao.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,1-uv.getY(i));
  chao.rotation.x=-Math.PI/2;chao.position.set((c.x0+c.x1)/2000-.678,-.001,(c.z0+c.z1)/2000);chao.renderOrder=-1;cena.add(chao)}

/* ---------- O que aparece ---------- */
const est={modo:'pecas',parte:null,peca:null,realce:null,abre:0,alvo:0};let pede=true,anda=null,quieto=0;
const parteDe=id=>partes.find(p=>p.id===id),zero=new V();
const saiDe=(p,n)=>{const s=Array.isArray(p.sai)?p.sai:p.sai?.[n];return s?new V(...s).divideScalar(1000):zero};
/* A peça que ficaria de ponta para quem olha vira um pouco ao abrir: vira = graus em volta da vertical, no meio da primeira malha dela */
const eixoY=new V(0,1,0),centro=p=>p.centro||(p.centro=malhas.get(p.malhas[0]).geometry.boundingBox.getCenter(new V()));
const virada=(p,q,k)=>{const c=centro(p);return q.clone().sub(c).applyAxisAngle(eixoY,p.vira*k*Math.PI/180).add(c)};
/* Cada peça sai na sua vez: a de ordem maior começa um pouco depois */
const quanto=(p,parte,t)=>{const o=parte.pecas.map(x=>x.ordem||1),max=Math.max(...o),atraso=max>1?.35*((p.ordem||1)-1)/(max-1):0,k=Math.min(1,Math.max(0,(t-atraso)/(max>1?.65:1)));return k*k*(3-2*k)};
function poe(){const parte=parteDe(est.parte);for(const m of tracos)m.visible=false;tuboFluido.visible=false;for(const b of banhos)b.visible=false;for(const a of arcos)a.visible=false;for(const m of extras.values())m.visible=false;if(parte&&est.modo==='modelos'){for(const m of [...base,...malhas.values()])m.visible=false;if(chao)chao.visible=false;SOLTA.value=1;coluna(0);pede=true;return}if(parte&&est.modo==='troca'){poeTroca();pede=true;return}if(parte&&est.modo==='funciona'){poeFunciona(parte);mov.poe();pede=true;return}
  for(const m of base){m.visible=!parte;m.material=BRANCO}if(chao)chao.visible=!parte;SOLTA.value=parte?Math.min(1,.55+est.abre):0;
  for(const [n,m] of malhas){m.position.set(0,0,0);m.rotation.y=0;m.visible=!m.userData.gasta&&!m.userData.tubo&&!parte;m.material=est.realce&&!parteDe(est.realce).malhas.includes(n)?BRANCO:m.userData.cor}
  /* fundo: o que ajuda a entender o lugar, em branco transparente. O tubo do quadro também fica assim na moto inteira, para a caixa de direção aparecer */
  for(const n of parte?.fundo||(parte?[]:['r_caixa_quadro'])){const m=malhas.get(n);if(m){m.visible=true;m.material=especial(BRANCO,'fantasma')}}
  if(parte)for(const p of parte.pecas)for(const n of p.malhas){const m=malhas.get(n);if(!m)continue;m.visible=!(p.mostra==='aberto'&&est.abre<.02);const k=quanto(p,parte,est.abre);if(p.caminho){const t=!!m.userData.tubo;m.visible=t===est.abre>.02;if(t&&m.visible)poeTubo(m,k)}m.position.copy(saiDe(p,n)).multiplyScalar(k);m.rotation.y=0;if(p.vira){m.rotation.y=p.vira*k*Math.PI/180;m.position.add(virada(p,zero,k))}m.material=est.peca===p.id&&!(/* de perto, ele aparece como é, e só o número fica vermelho */p.perto&&!longe)?VERMELHO:m.userData.cor}
  moto.updateMatrixWorld(true);pede=true}
/* duas rodas para a mesma moto: a que não foi escolhida sai da lista de malhas, e volta quando for */
const guardadas=new Map(),versao=fora=>{mov.sai();for(const [n,m] of guardadas)malhas.set(n,m);guardadas.clear();for(const n of fora){const m=malhas.get(n);if(m){m.visible=false;malhas.delete(n);guardadas.set(n,m)}}};
const mostra=(parte,peca=null,modo='pecas',qual=null)=>{if(est.parte!==parte||est.modo!==modo||par!==qual){par=qual;mov.sai();est.parte=parte;est.modo=modo;est.abre=est.alvo=0;est.realce=null;if(modo==='funciona')mov.entra(parteDe(parte),movimento)}est.peca=peca;poe()};
const abre=(t,ja)=>{est.alvo=t;if(ja||menosMovimento.matches){est.abre=t;poe()}pede=true};
const realca=id=>{if(est.realce!==id){est.realce=id;poe()}};

/* ---------- Enquadramento ---------- */
/* Alguns pontos de cada malha bastam para saber o que cabe na tela */
/* a moto branca é uma malha só, grande: precisa de mais pontos para a ponta da rabeta caber na tela */const amostra=m=>{if(!m.userData.pts){const a=m.geometry.attributes.position,n=a.count,q=Math.max(1,Math.floor(n/(base.includes(m)?900:60))),b=m.geometry.boundingBox,l=[];for(let i=0;i<n;i+=q)l.push(new V().fromBufferAttribute(a,i));for(let e=0;e<3;e++)for(const s of ['min','max']){let mel=0,d=1e9;for(let i=0;i<n;i++){const k=Math.abs(a.getComponent(i,e)-b[s].getComponent(e));if(k<d){d=k;mel=i}}l.push(new V().fromBufferAttribute(a,mel))}m.userData.pts=l}return m.userData.pts};
/* Pontos do que vai ficar à vista com a parte toda aberta (ou a moto inteira) */
const pontos=()=>{const parte=parteDe(est.parte);if(!parte)return [...base,...malhas.values()].filter(m=>!m.userData.gasta&&!m.userData.tubo).flatMap(amostra);
  if(est.modo==='troca'){const l=[...new Set([...par.boa,...(par.gasta||[])])].flatMap(n=>{const m=malhas.get(n);if(!par.perto)return amostra(m);const a=m.geometry.attributes.position,c=new V((par.aponta[0]-678)/1000,par.aponta[1]/1000,par.aponta[2]/1000),o=[],q=Math.max(1,Math.floor(a.count/4000)),v=new V();for(let i=0;i<a.count;i+=q)if(v.fromBufferAttribute(a,i).distanceTo(c)<par.perto/1000)o.push(v.clone());return o});return l}
  if(est.modo==='modelos')return par.modelos.flatMap(c=>c.flatMap((l,i)=>l.flatMap(n=>amostra(extras.get(n)).map(q=>q.clone().setY(q.y+(i?-1:1)*AFASTA/1000)))));
  /* foco: a câmera chega perto só destas, e o resto pode passar da tela */
  const passa=new Set(parte.pecas.filter(p=>p.passa).flatMap(p=>p.malhas));if(est.modo==='funciona')return [...malhas.values()].filter(m=>m.visible&&!passa.has(m.name)&&(longe||!parte.funciona.foco||parte.funciona.foco.includes(m.name))&&(longe||parte.funciona.tipo==='buraco'||!parte.funciona.fantasma?.includes(m.name))).flatMap(m=>{if(longe&&movimento.direcao?.gira.includes(m.name)){/* tudo cabe com o guidão virado para os dois lados */const D=movimento.direcao,[a,b]=D.eixo.map(p=>new V((p[0]-678)/1000,p[1]/1000,p[2]/1000)),e=b.clone().sub(a).normalize();return amostra(m).flatMap(q=>[-1,0,1].map(k=>q.clone().sub(a).applyAxisAngle(e,k*D.graus*Math.PI/180).add(a)))}if(!m.userData.tubo)return amostra(m).map(q=>q.clone().applyMatrix4(m.matrixWorld));const a=m.geometry.attributes.position;return Array.from({length:Math.ceil(a.count/40)},(_,i)=>new V().fromBufferAttribute(a,i*40))});
  return parte.pecas.flatMap(p=>p.malhas.flatMap(n=>{const m=malhas.get(n);if(!m||p.passa||p.caminho&&!m.userData.tubo)return [];const s=saiDe(p,n);/* a fileira de cima vem de longe: vale só o lugar em que ela para */return [...(p.fileira?[]:amostra(m)),...amostra(m).map(q=>(p.vira?virada(p,q,1):q.clone()).add(s))]}))};
/* margens: o que o palco tem por cima do 3D, em pontos da tela */
/* longe: na Direção, a vista que mostra o guidão e a roda; de perto, só a caixa */
let longe=false;
/* a peça pequena escolhida (perto): ela e um palmo em volta, no lugar em que fica com a parte aberta */
const pertinho=()=>{const parte=parteDe(est.parte),p=est.modo==='pecas'&&parte?.pecas.find(x=>x.id===est.peca);if(!p?.perto)return null;const c=new T.Box3().setFromPoints(p.malhas.flatMap(n=>amostra(malhas.get(n)).map(q=>q.clone().add(saiDe(p,n))))).getCenter(new V()),l=[];for(const x of [-1,1])for(const y of [-1,1])for(const z of [-1,1])l.push(c.clone().add(new V(x,y*.6,z).multiplyScalar(.075)));return l};
function enquadra({rapido=false,margens=[24,24,24,24],dir,so,ate,tudo=false}={}){longe=tudo;const junto=!tudo&&pertinho();if(est.modo==='pecas')poe();
  const parte=parteDe(est.parte),W=palco.clientWidth/colunas(),H=palco.clientHeight,P=so?[...so.flatMap(n=>amostra(malhas.get(n)).map(q=>q.clone().applyMatrix4(malhas.get(n).matrixWorld))),/* pontos a mais que têm de caber */...(ate||[]).map(([x,y,z])=>new V((x-678)/1000,y/1000,z/1000))]:junto||pontos(),d=new V(...(dir||((est.modo==='troca'||est.modo==='modelos')&&par.olha)||(so&&parte.funciona.vistaPerto)||(est.modo==='funciona'?parte.funciona.vista:parte?.vista)||VISTA)).normalize();if(!P.length||!W)return;
  const [cima,lado1,baixo,lado2]=margens,z=d.clone(),x=new V(0,1,0).cross(z).normalize(),y=z.clone().cross(x),tv=Math.tan(cam.fov*Math.PI/360),th=tv*W/H;
  /* a área livre, em -1..1 */
  const L=-1+2*lado2/W,R=1-2*lado1/W,B=-1+2*baixo/H,C=1-2*cima/H,alvo=new T.Box3().setFromPoints(P).getCenter(new V());let dist=3;
  for(let k=0;k<14;k++){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const p of P){const q=p.clone().sub(alvo),w=Math.max(.05,dist-q.dot(z)),u=q.dot(x)/w/th,v=q.dot(y)/w/tv;x0=Math.min(x0,u);x1=Math.max(x1,u);y0=Math.min(y0,v);y1=Math.max(y1,v)}
    alvo.addScaledVector(x,((x0+x1)/2-(L+R)/2)*dist*th).addScaledVector(y,((y0+y1)/2-(B+C)/2)*dist*tv);dist*=Math.max((x1-x0)/(R-L),(y1-y0)/(C-B))}
  const para=alvo.clone().addScaledVector(d,dist);orb.maxDistance=Math.max(1.6,dist*1.8);orb.minDistance=dist*.25;cam.near=dist*.05;cam.far=dist*8;cam.updateProjectionMatrix();
  if(rapido||menosMovimento.matches){cam.position.copy(para);orb.target.copy(alvo);orb.update();anda=null}else anda={t:0,de:cam.position.clone(),para,a:orb.target.clone(),alvo,tempo:so?1:.7,espera:so?.9:0};pede=true}
const VISTA=[2.4,.82,-3];

/* ---------- Números: onde cada peça está na tela ---------- */
const raio=new T.Raycaster(),tmp=new V();raio.firstHitOnly=true;
const visiveis=()=>[...malhas.values()].filter(m=>m.visible);
/* pts = alguns pontos da peça na tela; meio = um ponto dela que se vê, o mais perto possível do centro */
function numeros(){const parte=parteDe(est.parte);if(!parte||est.modo!=='pecas')return [];const W=palco.clientWidth,H=palco.clientHeight,V2=new T.Vector2(),vis=visiveis();
  return parte.pecas.map(p=>{const ms=p.malhas.map(n=>malhas.get(n)).filter(m=>m?.visible);if(!ms.length)return null;
    const ve=l=>l.flatMap(m=>amostra(m).map(q=>{const s=q.clone().applyMatrix4(m.matrixWorld).project(cam);return {x:(s.x+1)/2*W,y:(1-s.y)/2*H,s,m}})),inteira=ve(ms),/* o cabo que passa da tela: o número fica na metade de cima do trecho que se vê, longe da ponta */naTela=p.passa?inteira.filter(q=>q.y>60&&q.y<H):[],fim=naTela.length?Math.min(...naTela.map(q=>q.y))*.5+Math.max(...naTela.map(q=>q.y))*.5:0,todos=naTela.length?naTela.filter(q=>q.y<=fim):inteira,pts=p.dela?ve(ms.filter(m=>p.malhas.indexOf(m.name)<p.dela)):todos,xs=pts.map(p=>p.x),ys=pts.map(p=>p.y),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),cx=(x0+x1)/2,cy=(y0+y1)/2;
    /* na peça em forma de anel, melhor o lado de cima */
    const alvoX=p.numero==='borda'?x1-Math.min(18,(x1-x0)*.12):cx,l=p.numero==='borda'?[...pts].sort((a,b)=>Math.hypot(a.x-alvoX,a.y-cy)-Math.hypot(b.x-alvoX,b.y-cy)):[...pts].sort((a,b)=>Math.hypot(a.x-cx,a.y-cy)+(a.y>cy?120:0)-Math.hypot(b.x-cx,b.y-cy)-(b.y>cy?120:0));let o=l[0];
    if(Math.min(x1-x0,y1-y0)>=48)for(const k of l.slice(0,24)){raio.setFromCamera(V2.set(k.s.x,k.s.y),cam);const h=raio.intersectObjects(vis,false)[0];if(!h||ms.includes(h.object)){o=k;break}}
    return {id:p.id,/* para = o número sai de cima das outras peças, e não só de perto dela */para:p.numero==='para',entre:p.numero==='entre',lado:p.numero==='lado'||/* de perto, o número não tapa o furo das peças pequenas */!!parte.pecas.find(x=>x.id===est.peca)?.perto&&!longe&&Math.max(x1-x0,y1-y0)<Math.min(W,H)*.45,pts,todos,x0,x1,y0,y1,meio:o}}).filter(n=>n&&/* de perto, o que passou da tela fica sem número */n.meio.x>0&&n.meio.x<W&&n.meio.y>0&&n.meio.y<H)}

/* ---------- Toque ---------- */
function acerta(px,py){const r=tela.getBoundingClientRect(),W=r.width,H=r.height,v=new T.Vector2(),parte=parteDe(est.parte),lista=[...visiveis(),...(parte?[]:base)];
  /* o dedo é grosso: se o ponto exato não pega nada, tenta em volta */
  for(const [dx,dy] of [[0,0],[9,0],[-9,0],[0,9],[0,-9],[16,16],[-16,16],[16,-16],[-16,-16]]){raio.setFromCamera(v.set((px-r.left+dx)/W*2-1,1-(py-r.top+dy)/H*2),cam);const h=raio.intersectObjects(lista,false)[0];if(!h||!malhas.has(h.object.name))continue;
    return parte?parte.pecas.find(p=>p.malhas.includes(h.object.name))?.id:deQuem.get(h.object.name)}return null}
let toca=null;tela.addEventListener('pointerdown',e=>{toca={x:e.clientX,y:e.clientY,id:e.pointerId}});
tela.addEventListener('pointerup',e=>{if(!toca||toca.id!==e.pointerId||Math.hypot(e.clientX-toca.x,e.clientY-toca.y)>6)return;toca=null;aoTocar(acerta(e.clientX,e.clientY))});
orb.addEventListener('change',()=>{pede=true});orb.addEventListener('start',()=>{anda=null;if(mov.est)mov.est.fim=null});

/* ---------- Quadro a quadro: só desenha quando algo muda ---------- */
let antes=0;
function tamanho(){const W=palco.clientWidth,H=palco.clientHeight;if(!W||!H)return;render.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();pede=true}
function desenha(){const W=palco.clientWidth,H=palco.clientHeight,n=colunas(),q=W/n/H;if(cam.aspect!==q){cam.aspect=q;cam.updateProjectionMatrix()}sol.position.copy(cam.position).add(tmp.set(.6,1.8,0));sol.target.position.copy(orb.target);sol.intensity=1.2*(est.modo==='troca'&&par?.luz||1);cena.environmentIntensity=.95*(est.modo==='troca'&&par?.luz||1);sol.target.updateMatrixWorld();if(n<2){render.setScissorTest(false);render.setViewport(0,0,W,H);render.render(cena,cam);return}
  render.setScissorTest(true);for(let k=0;k<n;k++){(est.modo==='modelos'?coluna:lado)(k);render.setViewport(k*W/n,0,W/n,H);render.setScissor(k*W/n,0,W/n,H);render.render(cena,cam)}}
function passo(agora){requestAnimationFrame(passo);const dt=Math.min(.05,(agora-antes)/1000||0);antes=agora;let mexe=false;
  if(est.abre!==est.alvo){const v=dt/1.4;est.abre=Math.abs(est.alvo-est.abre)<=v?est.alvo:est.abre+Math.sign(est.alvo-est.abre)*v;poe();mexe=true}
  if(anda){if(anda.espera>0){anda.espera-=dt;mexe=true}else anda.t=Math.min(1,anda.t+dt/(anda.tempo||.7));const k=1-(1-anda.t)**3;cam.position.lerpVectors(anda.de,anda.para,k);orb.target.lerpVectors(anda.a,anda.alvo,k);if(anda.t===1)anda=null;mexe=true}
  /* o resto da moto fica mais claro quando a câmera chega perto */if(est.modo==='funciona'&&parteDe(est.parte)?.funciona.tipo==='direcao'){const m=especial(BRANCO,'fantasma_leve'),q=longe?.26:.08,d=q-m.opacity;if(Math.abs(d)>.002){m.opacity=menosMovimento.matches?q:m.opacity+d*Math.min(1,dt*4);pede=true}}
  const vivo=mov.passo(dt,menosMovimento.matches);
  if(orb.update())mexe=true;if(vivo)pede=true;
  if(mexe||pede){pede=false;quieto=0;cam.updateMatrixWorld();desenha();aoMexer(false)}else if(quieto<4&&++quieto===4)aoMexer(true)}
new ResizeObserver(()=>{tamanho()}).observe(palco);tamanho();requestAnimationFrame(passo);
return {get longe(){return longe},get calmo(){return menosMovimento.matches},get solto(){return !anda},mov,aponta,medida,trena,monta,montaModelos,get temModelos(){return extras.size>0},mostra,versao,abre,realca,enquadra,numeros,acerta,desenha,est,malhas,cam,orb,render,cena}};
