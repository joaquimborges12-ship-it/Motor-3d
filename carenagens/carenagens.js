/* Tela Carenagens: a moto em 3D, cada carenagem é uma peça que se toca para ver o nome e o código. */
(()=>{'use strict';
const T=window.THREE,$=s=>document.querySelector(s),PECAS=window.PECAS_BROS160_2015,CODIGOS=window.CODIGOS_BROS160_2015||{};
/* ---------- Cores que existiram, conferidas em foto ---------- */
const CORES=[
 {id:'vermelha',nome:'Vermelha',bola:'#c8101b',pintura:'#c30b17',pintura2:'#c30b17',bico:'#c30b17',rabeta:'#c30b17',lateral:'#2a2b2c',tanque:'#0b0b0c',alca:'#333435',letra:'#e8eaeb',risco:null},
 {id:'preta',nome:'Preta',bola:'#141416',pintura:'#0c0c0e',pintura2:'#0c0c0e',bico:'#0c0c0e',rabeta:'#0c0c0e',lateral:'#2a2b2c',tanque:'#0b0b0c',alca:'#333435',letra:'#e8eaeb',risco:null},
 {id:'branca',nome:'Branca',bola:'#f4f4f2',pintura:'#eeeeec',pintura2:'#eeeeec',bico:'#eeeeec',rabeta:'#eeeeec',lateral:'#2a2b2c',tanque:'#0b0b0c',alca:'#333435',letra:'#e8eaeb',risco:null},
 {id:'laranja',nome:'Laranja e branca',bola:'#ee6a12',pintura:'#eeeeec',pintura2:'#ec640c',bico:'#eeeeec',rabeta:'#ec640c',lateral:'#ec640c',tanque:'#eeeeec',alca:'#eeeeec',letra:'#f6f6f4',risco:'#1b1c1e'}];
const tela=$('#tela'),palco=$('#palco');
const render=new T.WebGLRenderer({canvas:tela,antialias:true,alpha:true});
render.setPixelRatio(Math.min(devicePixelRatio||1,2));render.toneMapping=T.NeutralToneMapping;render.toneMappingExposure=1;render.shadowMap.enabled=true;render.shadowMap.type=T.PCFSoftShadowMap;render.shadowMap.autoUpdate=false;render.shadowMap.needsUpdate=true;
const cena=new T.Scene(),cam=new T.PerspectiveCamera(26,1,.05,60);
/* Estúdio fotográfico: teto de luz, painéis compridos dos lados e faixas escuras, que é o que desenha o brilho da pintura */
cena.environment=(()=>{const c=new T.Scene(),q=(l,a,x,y,z,f,cor='#ffffff')=>{const m=new T.Mesh(new T.PlaneGeometry(l,a),new T.MeshBasicMaterial({color:new T.Color(cor).multiplyScalar(f),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);c.add(m)};
  c.add(new T.Mesh(new T.SphereGeometry(24,32,16),new T.MeshBasicMaterial({color:new T.Color(.40,.40,.40),side:T.BackSide})));
  q(11,3.4,0,8,0,9);q(13,1.1,0,5.2,8.5,9);q(13,1.1,0,5.2,-8.5,9);q(3,7,10,3,3.5,4.5,'#fff8ee');q(3,7,10,3,-3.5,3,'#f1f6ff');q(3,6,-10,3,3,3.4,'#f1f6ff');q(3,6,-10,3,-3,3.4);
  q(22,1.6,0,1.2,11,.05);q(22,1.6,0,1.2,-11,.05);q(3.4,12,11,1,0,.06);
  const p=new T.Mesh(new T.PlaneGeometry(60,60),new T.MeshBasicMaterial({color:new T.Color(.40,.40,.40),side:T.DoubleSide}));p.rotation.x=-Math.PI/2;p.position.y=-3;c.add(p);
  return new T.PMREMGenerator(render).fromScene(c,.008,.1,60,{size:512}).texture})();
cena.environmentIntensity=.95;
const sol=new T.DirectionalLight('#fffaf2',1.35);sol.position.set(1.7,4.2,2.6);sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);Object.assign(sol.shadow.camera,{left:-1.3,right:1.3,top:1.3,bottom:-1.3,near:.5,far:9});sol.shadow.bias=-.0003;sol.shadow.normalBias=.004;sol.shadow.radius=6;cena.add(sol,sol.target);

/* ---------- Dados: um bloco só, comprimido, com cada valor guardado como diferença para o anterior ---------- */
const DADOS=window.CARENAGEM_BROS160_2015,bruto=(()=>{const s=atob(DADOS.bin),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);return T.inflateSync(b)})();delete DADOS.bin;
function le(onde,q,n,Tipo){const L=Tipo.BYTES_PER_ELEMENT,tot=q*n,u=new Uint8Array(tot*L);for(let k=0;k<L;k++)for(let i=0;i<tot;i++)u[i*L+k]=bruto[onde+k*tot+i];const d=new Tipo(u.buffer),o=new Tipo(tot);for(let k=0;k<n;k++){let a=0;for(let i=0;i<q;i++){a+=d[k*q+i];o[i*n+k]=a;a=o[i*n+k]}}return o}
/* Sombra da moto no chão, já calculada */
const chao=(()=>{const c=DADOS.chao,s=le(c.d,c.w*c.h,1,Uint8Array),d=new Uint8Array(s.length*4);for(let i=0;i<s.length;i++)d[i*4+3]=s[i];
  const t=new T.DataTexture(d,c.w,c.h);t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;const m=new T.Mesh(new T.PlaneGeometry((c.x1-c.x0)/1000,(c.z1-c.z0)/1000),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));
  const uv=m.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,1-uv.getY(i));m.rotation.x=-Math.PI/2;m.position.set((c.x0+c.x1)/2000-.678,-.001,(c.z0+c.z1)/2000);m.renderOrder=-1;cena.add(m);return m})();

/* ---------- Materiais ---------- */
const P=(cor,aspereza,o={},s)=>veste(new T.MeshPhysicalMaterial({color:cor,roughness:aspereza,metalness:0,side:T.DoubleSide,...o}),s);
/* Acabamento calculado no desenho: sombra de contato (atributo luz), grão do plástico, trama e risco do metal. s = {grao, trama, escova, avesso} */
const RUIDO=`varying float vLuz;varying vec3 vPe;varying vec3 vNe;uniform mat3 normalMatrix;
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float rui(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float relevo(vec3 p){vec3 n=abs(normalize(vNe));vec2 q=n.z>.6?p.xy:n.y>.55?p.xz:p.zy;
#if TRAMA==1
 vec2 k=vec2(q.x+q.y,q.x-q.y)*1.15;return .5+.5*sin(k.x)*sin(k.y);
#elif TRAMA==2
 float a=(q.x*.62+q.y*.78)*1.9;return .5+.5*sin(a)+.25*sin((q.x*.78-q.y*.62)*1.9);
#else
 return rui(p*1.7)*.65+rui(p*.7)*.5;
#endif
}`;
function veste(m,s={}){m.userData.s=s;m.defines={...m.defines,TRAMA:s.trama||0};m.customProgramCacheKey=()=>JSON.stringify(s);
  m.onBeforeCompile=c=>{c.vertexShader=c.vertexShader.replace('#include <common>','#include <common>\nattribute float luz;varying float vLuz;varying vec3 vPe;varying vec3 vNe;').replace('#include <begin_vertex>','#include <begin_vertex>\nvPe=position*1000.;vNe=normal;vLuz=luz;');
    let f=c.fragmentShader.replace('#include <common>','#include <common>\n'+RUIDO);
    /* por dentro a peça não tem pintura nem adesivo */
    if(s.avesso)f=f.replace('#include <map_fragment>','#include <map_fragment>\nif(!gl_FrontFacing)diffuseColor.rgb=vec3(.02);');
    if(s.grao||s.trama||s.escova)f=f.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      float px=length(fwidth(vPe));float mancha=rui(vPe*.05)*.6+rui(vPe*.35)*.4;roughnessFactor=clamp(roughnessFactor*(.88+.24*mancha)+${(+(s.escova||0)).toFixed(3)}*(rui(vPe*vec3(2.,2.,2.))-.5)*(1.-smoothstep(.2,1.2,px)),.05,1.);`)
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      {float g=${(+(s.grao||0)).toFixed(3)}*(1.-smoothstep(${s.trama?'.5,1.5':'.25,1.1'},px));if(g>0.){const float e=.25;float r0=relevo(vPe);vec3 dn=(vec3(relevo(vPe+vec3(e,0,0)),relevo(vPe+vec3(0,e,0)),relevo(vPe+vec3(0,0,e)))-r0)/e*g;vec3 nv=normalize(vNe);dn-=nv*dot(nv,dn);normal=normalize(normal-normalMatrix*dn*faceDirection);}}`);
    c.fragmentShader=f.replace('#include <aomap_fragment>',`float som=vLuz*(1.6-.6*vLuz);reflectedLight.indirectDiffuse*=som;reflectedLight.indirectSpecular*=mix(vLuz,1.,.12);reflectedLight.directDiffuse*=mix(som,1.,.45);reflectedLight.directSpecular*=mix(som,1.,.3);
      #ifdef USE_CLEARCOAT
      clearcoatSpecularIndirect*=mix(som,1.,.12);
      #endif
      `)};return m}
const copia=m=>veste(m.clone(),m.userData.s);
const tinta=()=>P('#c30b17',.42,{clearcoat:1,clearcoatRoughness:.03,specularIntensity:.25},{avesso:1});
const M={pintura:tinta(),pintura2:tinta(),bico:tinta(),rabeta:tinta(),tanque:tinta(),
  lateral:P('#2a2b2c',.52,{clearcoat:.2,clearcoatRoughness:.45},{grao:.05}),alca:P('#323334',.5,{clearcoat:.15,clearcoatRoughness:.45},{grao:.05}),fosco:P('#1f2123',.58,{},{grao:.1}),textura:P('#2d2e2f',.5,{},{grao:.16,trama:2}),plastico:P('#1c1e20',.46,{},{grao:.05}),
  preto_fosco:P('#1a1b1d',.56,{},{grao:.09}),banco:P('#151617',.66,{sheen:.25,sheenRoughness:.5,sheenColor:'#8a8d90'},{grao:.15,trama:1}),borracha:P('#141516',.7,{},{grao:.05}),pneu:P('#28292a',.8,{},{grao:.1}),preto:P('#191b1c',.44,{},{grao:.05}),preto_brilho:P('#0d0e0f',.24,{clearcoat:.8,clearcoatRoughness:.08}),
  metal:P('#c3c6c9',.22,{metalness:1}),inox:P('#cfd3d6',.22,{metalness:1}),disco:P('#c4c4c2',.3,{metalness:1},{escova:.25}),polido:P('#dcdfe1',.17,{metalness:1},{escova:.08}),aco_escovado:P('#c9cbcc',.36,{metalness:1},{escova:.2}),aco_escuro:P('#6d6a66',.42,{metalness:.9}),zinco:P('#c9c6b8',.28,{metalness:1}),
  fundido:P('#b9bbbc',.47,{metalness:.9},{grao:.12}),fundido_liso:P('#c2c5c7',.38,{metalness:.9},{grao:.03}),mesa:P('#2a2c2e',.42,{metalness:.3},{grao:.05}),balanca:P('#b9bcbe',.4,{metalness:.9},{grao:.03}),
  cromado:P('#e6e9eb',.05,{metalness:1}),cromo:P('#eef1f3',.1,{metalness:1}),espelho:P('#9fb0ba',.02,{metalness:1}),visor:P('#ffffff',.08,{clearcoat:1}),furo:P('#050505',.9),leitoso:P('#e9e6d8',.35,{clearcoat:.3}),
  vidro:P('#ffffff',.02,{transparent:true,opacity:.16,clearcoat:1,clearcoatRoughness:.01,depthWrite:false}),cristal:P('#f4f8fa',.04,{transparent:true,opacity:.3,clearcoat:1,clearcoatRoughness:.02,depthWrite:false}),ambar:P('#f08a1a',.22,{clearcoat:1,emissive:'#7a3300',emissiveIntensity:.5}),lampada:P('#f6f7f2',.12,{emissive:'#fff6df',emissiveIntensity:.5}),
  botao:P('#4a4d4f',.5),botao_vermelho:P('#d01820',.4),faixa_diant:P('#1f2021',.72),faixa_tras:P('#1f2021',.72),
  lente_vermelha:P('#b00812',.06,{transparent:true,opacity:.72,clearcoat:1,clearcoatRoughness:.02}),fundo_vermelho:P('#e0202c',.2,{metalness:.5}),mola:P('#2a2c2e',.3,{clearcoat:.6}),placa:P('#e9eaea',.4)};
const NEUTROS=new Set(['ambar','lampada']);
/* Lateral do pneu com a medida, e o mostrador digital */
function pintaTela(w,h,f,cor=true){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);if(cor)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
for(const [k,med,ic] of [['diant','90/90-19 M/C','52P'],['tras','110/90-17 M/C','60P']]){const des=(fundo,letra,risco)=>(x,w,h)=>{x.fillStyle=fundo;x.fillRect(0,0,w,h);x.fillStyle=risco;for(const y of [.06,.12,.93])x.fillRect(0,h*y,w,h*.018);x.fillStyle=letra;x.textBaseline='middle';
    for(let i=0;i<2;i++){x.save();x.translate(w*(i*.5+.03),h*.52);x.font=`700 ${h*.5}px Oswald,Arial`;x.fillText(med,0,0);x.font=`600 ${h*.26}px Inter,Arial`;x.fillText(ic+'   FRONT/REAR   TUBE TYPE'.replace('FRONT/REAR',k==='diant'?'FRONT':'REAR'),w*.17,0);x.restore();for(let j=0;j<26;j++)x.fillRect(w*(i*.5+.36+j*.0045),h*.3,w*.0016,h*.42)}};
  M['faixa_'+k].map=pintaTela(4096,96,des('#28292a','#3d3f40','#333536'));M['faixa_'+k].bumpMap=pintaTela(4096,96,des('#000','#fff','#999'),false);M['faixa_'+k].bumpScale=3;M['faixa_'+k].color.set('#ffffff')}
M.visor.map=pintaTela(512,256,(x,w,h)=>{x.fillStyle='#0b0c0d';x.fillRect(0,0,w,h);x.fillStyle='#8e9a92';x.beginPath();x.moveTo(112,52);x.lineTo(400,52);x.lineTo(412,196);x.lineTo(100,196);x.fill();x.fillStyle='#17201b';x.font='700 92px Oswald,Arial';x.textAlign='right';x.textBaseline='alphabetic';x.fillText('0',384,150);x.font='600 20px Inter,Arial';x.fillText('km/h',396,180);x.textAlign='left';x.font='600 34px Oswald,Arial';x.fillText('12:00',186,106);x.fillText('00000',186,166);x.fillRect(180,118,110,3);for(let i=0;i<6;i++)x.fillRect(122,170-i*18,14+i*3,12);
  for(const [u,v,c] of [[62,100,'#1f7a3f'],[62,146,'#7a5a12'],[450,100,'#1d4f9a'],[450,146,'#1f7a3f']]){x.fillStyle=c;x.beginPath();x.arc(u,v,13,0,7);x.fill()}});

/* Adesivos: desenhados na textura, com as mesmas coordenadas da foto lateral. Sem marca registrada da Honda. */
const lonas=[];
function adesivo(id,u0,v0,u1,v1,desenha){
  const e=8,w=(u1-u0)*e,h=(v1-v0)*e,cv=['d','e'].map(()=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c});
  const tx=cv.map(c=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t});
  lonas.push(cor=>cv.forEach((c,i)=>{const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.fillStyle=cor[M_COR[id]];x.fillRect(0,0,w,h);x.setTransform(e,0,0,e,-u0*e,-v0*e);desenha(x,cor,i===1);tx[i].needsUpdate=true}));
  return (malha,lado)=>{const g=malha.geometry,a=g.attributes.uv;for(let i=0;i<a.count;i++)a.setXY(i,(a.getX(i)-u0)/(u1-u0),1-(a.getY(i)-v0)/(v1-v0));const o=malha.material;malha.material=veste(o.clone(),{...o.userData.s,avesso:1});malha.material.color.set('#ffffff');malha.material.map=tx[lado]}}
const M_COR={aba:'pintura',tampa_lateral:'lateral'};
/* Letras largas e chanfradas, no estilo das da moto, feitas de traços; no lado esquerdo saem ao contrário para continuar legíveis */
const LETRAS={1:[[.1,0,.62,0,.62,1]],6:[[1,0,.2,0,0,.2,0,.8,.2,1,.8,1,1,.8,1,.62,.86,.47,.1,.47]],0:[[.2,0,.8,0,1,.2,1,.8,.8,1,.2,1,0,.8,0,.2,.2,0,.4,0]],B:[[-.12,0,.84,0,1,.16,1,.36,.86,.49,1,.64,1,.84,.84,1,0,1],[0,.36,0,1],[.05,.49,.88,.49]],R:[[-.12,0,.84,0,1,.16,1,.42,.84,.56,.05,.56],[0,.36,0,1.13],[.5,.56,1.02,1.13]],O:[[.2,0,.8,0,1,.2,1,.8,.8,1,.2,1,0,.8,0,.2,.2,0,.4,0]],S:[[1.1,0,.16,0,0,.14,0,.34,.14,.47,.86,.47,1,.62,1,.84,.84,1,-.12,1]]};
function letreiro(x,txt,u,v,ang,alt,larg,cor,esq,gr=.24){x.save();x.translate(u,v);x.rotate(ang);if(esq){x.translate(larg,0);x.scale(-1,1)}x.transform(1,0,esq?.42:-.42,1,0,0);x.strokeStyle=cor;x.lineWidth=alt*gr;x.lineJoin='miter';x.miterLimit=6;const n=txt.length,p=larg/n,l=p*.7;
  [...txt].forEach((c,i)=>{for(const t of LETRAS[c]){x.beginPath();for(let k=0;k<t.length;k+=2)x[k?'lineTo':'moveTo'](i*p+t[k]*l,(t[k+1]-1)*alt);x.stroke()}});x.restore()}
const poeAba=adesivo('aba',508,190,716,282,(x,c)=>{if(c.risco){x.fillStyle='#ec640c';x.beginPath();x.moveTo(560,238);x.lineTo(715,277);x.lineTo(715,270);x.lineTo(585,234);x.fill()}});
const poeLat=adesivo('tampa_lateral',236,254,522,406,(x,c,esq)=>{if(c.risco){x.strokeStyle=c.risco;for(const [d,l] of [[0,5],[8,2.4]]){x.lineWidth=l;x.beginPath();x.moveTo(362,311+d);x.quadraticCurveTo(392,322+d,425,319+d);x.lineTo(520,300+d);x.stroke()}}
  const pr=x.createLinearGradient(280,290,345,330);if(c.risco){pr.addColorStop(0,c.letra);pr.addColorStop(1,c.letra)}else{pr.addColorStop(0,'#f4f5f6');pr.addColorStop(.45,'#c9cccf');pr.addColorStop(1,'#6d7174')}
  letreiro(x,'160',272,286,.5,14.5,92,pr,esq,.37);letreiro(x,'BROS',324,327.5,.48,6.6,62,c.letra,esq,.38);});

/* ---------- Monta a moto ---------- */
const moto=new T.Group();cena.add(moto);const malhas={},resto=new T.Group(),alvo=[];moto.add(resto);
for(const d of DADOS.pecas){
  const g=new T.BufferGeometry(),q=le(d.p,d.n,3,Int16Array),p=new Float32Array(q.length);for(let i=0;i<q.length;i+=3){p[i]=(q[i]/20+660-678)/1000;p[i+1]=(q[i+1]/20+560)/1000;p[i+2]=q[i+2]/20000}
  g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(le(d.q,d.n,3,Int8Array),3,true));g.setAttribute('luz',new T.BufferAttribute(le(d.a,d.n,1,Uint8Array),1,true));
  if(d.u!==undefined){const t=le(d.u,d.n,2,Int16Array),k=d.eu||20,f=new Float32Array(t.length);for(let i=0;i<t.length;i++)f[i]=t[i]/k;g.setAttribute('uv',new T.BufferAttribute(f,2))}
  g.setIndex(new T.BufferAttribute(le(d.i,d.t,1,d.w===2?Uint16Array:Uint32Array),1));
  const m=new T.Mesh(g,M[d.mat]);m.name=d.id;m.castShadow=!M[d.mat].transparent;m.receiveShadow=!/faixa/.test(d.mat);malhas[d.id]=m;(d.id.startsWith('r_')?resto:moto).add(m);alvo.push(m)}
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
/* A sombra do chão foi calculada com a moto montada; some quando as peças se soltam */
function sombraChao(){chao.material.opacity=(est.resto?1:.35)*(1-.45*est.abre)}
function abre(){sombraChao();for(const i of itens){const s=SAI[i.id]||[0,0,0],k=est.abre;i.ms.forEach(m=>m.position.set(s[0]*k,s[1]*k,s[2]*k*(i.lado==='e'?-1:1)))}render.shadowMap.needsUpdate=true}
function pinta(id){const c=CORES.find(x=>x.id===id);est.cor=id;for(const k of ['pintura','pintura2','bico','rabeta','tanque','lateral','alca'])M[k].color.set(c[k]);
  for(const n of ['tampa_lateral_d','tampa_lateral_e']){malhas[n].material.clearcoat=c.risco?1:.25;malhas[n].material.clearcoatRoughness=c.risco?.05:.4;malhas[n].material.roughness=c.risco?.34:.5}
  copias.forEach(([o,n])=>n.color.copy(o.color));lonas.forEach(f=>f(c));M.balanca.color.set(c.risco?'#17181a':'#b9bcbe');M.balanca.metalness=c.risco?.2:.9;document.querySelectorAll('#cores button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cor===id));if(est.sel)ficha();pede=true}
/* A peça escolhida ganha um material só dela, para poder brilhar sozinha */
const copias=[];function propria(m){const o=m.material;m.material=copia(o);copias.push([o,m.material])}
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
$('#so').onclick=e=>{est.resto=!est.resto;resto.visible=est.resto;render.shadowMap.needsUpdate=true;sombraChao();e.currentTarget.setAttribute('aria-pressed',!est.resto);enquadra(tudo())};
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
