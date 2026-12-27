'use strict';
/* O 3D da área Elétrica: a moto de vidro, os componentes e os fios. Não conhece textos nem telas; quem manda é eletrica.js.
   Peças do modelo: f_ = fundo (vira vidro; f_linha_ = contornos e f_vinco_ = vincos, em linha fina), c_ = componente, x_ = conector. Tudo antes de "__" é o nome da peça.
   Os fios chegam só como uma linha de pontos; o tubo, o friso e a corrente andando são desenhados aqui. */
window.criaCena=({tela,palco,aoTocar})=>{
const T=window.THREE,V=T.Vector3,menosMovimento=matchMedia('(prefers-reduced-motion:reduce)');
const render=new T.WebGLRenderer({canvas:tela,antialias:true,alpha:true});
render.setPixelRatio(Math.min(devicePixelRatio||1,2));render.toneMapping=T.NeutralToneMapping;
const cena=new T.Scene(),cam=new T.PerspectiveCamera(26,1,.05,60),moto=new T.Group();cena.add(moto);
const fazLuz=()=>{const c=new T.Scene(),luz=(l,a,x,y,z,f)=>{const m=new T.Mesh(new T.PlaneGeometry(l,a),new T.MeshBasicMaterial({color:new T.Color(f,f,f),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);c.add(m)};
  c.add(new T.Mesh(new T.SphereGeometry(24,32,16),new T.MeshBasicMaterial({color:new T.Color(.6,.6,.6),side:T.BackSide})));
  luz(11,4,0,8,0,8);luz(13,1.5,0,5,8.5,7);luz(13,1.5,0,5,-8.5,7);luz(3,7,10,3,3,3.5);luz(3,7,-10,3,-3,3.5);
  return new T.PMREMGenerator(render).fromScene(c,.01).texture};cena.environment=fazLuz();
/* O celular descarta o 3D para poupar memória, por exemplo ao trocar de aplicativo. Na volta, a biblioteca reenvia as peças, e a luz é refeita aqui */
tela.addEventListener('webglcontextrestored',()=>{cena.environment=fazLuz();pede=true});
const orb=new T.OrbitControls(cam,tela);orb.enableDamping=true;orb.dampingFactor=.09;orb.minDistance=.12;orb.maxDistance=9;orb.maxPolarAngle=2.2;orb.zoomToCursor=true;orb.screenSpacePanning=true;

/* ---------- Cores dos fios e materiais ---------- */
const CORES={preto:'#1c1d1f',branco:'#f7f7f4',vermelho:'#d8201a',verde:'#12803c',azul:'#1c49b8',azul_claro:'#57b4ea',verde_claro:'#7fd13b',amarelo:'#f6cf1b',laranja:'#f07d1a',marrom:'#7a4a24',rosa:'#ee7fae',cinza:'#8b9095',violeta:'#7b3fa8'};
/* [cor, aspereza, metal]; os nomes são os mesmos de carenagens.js */
const MAT={aco:['#9b9ea1',.35,1],prata:['#c9cccf',.35,.8],fundido_liso:['#c2c4c5',.36,.9],preto_brilho:['#17181a',.2,0],leitoso:['#e6e4da',.45,0],ambar:['#f07a14',.2,0,.8],lente:['#b8101a',.2,0,.85],plastico:['#26282b',.48,0],preto:['#1d1f21',.44,0],preto_fosco:['#222426',.6,0],borracha:['#1a1b1c',.75,0],metal:['#c3c6c9',.25,1],inox:['#cfd3d6',.24,1],zinco:['#c9c6b8',.3,1],fundido:['#b9bbbc',.48,.9],aco_escuro:['#6d6a66',.42,.9],cromado:['#e6e9eb',.08,1],polido:['#dcdfe1',.2,1],bateria:['#3b3e42',.5,0],vermelho:['#c4201c',.45,0],verde:['#1b7d45',.45,0],azul:['#2456b8',.45,0],branco:['#eceeee',.45,0],natural:['#e4dfcf',.5,0],cinza:['#84898d',.5,0],amarelo:['#e8bd1c',.45,0],marrom:['#6b4326',.55,0],cobre:['#b8632f',.35,.9],fusivel:['#3f7fc4',.3,0],fusivel2:['#c8362c',.3,0],lente_ambar:['#f07a14',.2,0],lente_vermelha:['#b8101a',.2,0],visor:['#e9ebec',.3,0],lampada:['#fbf7e6',.2,0],vidro:['#dfe7ea',.1,0,.4],cristal:['#eef3f5',.1,0]};
/* o quarto valor é a opacidade: lentes deixam ver a lâmpada */
const material=n=>{const [cor,roughness,metalness,opacity=1]=MAT[n]||MAT.plastico;return new T.MeshPhysicalMaterial({color:cor,roughness,metalness,opacity,transparent:opacity<1,side:T.DoubleSide,envMapIntensity:1.1})};
/* Vidro: quase nada de frente e mais forte na beirada, para a moto se ler pelo contorno */
const vidro=(forca,cor='#5f6a72',meio='.05',beira='.6')=>new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{f:{value:forca},c:{value:new T.Color(cor)}},
  vertexShader:'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-p.xyz;gl_Position=projectionMatrix*p;}',
  fragmentShader:'uniform float f;uniform vec3 c;varying vec3 n,v;void main(){float k=1.-abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c,f*('+meio+'+'+beira+'*k*k*k));\n#include <colorspace_fragment>\n}'});
let forcaFundo=.5;const FUNDO=vidro(.5),APAGADA=new T.MeshPhysicalMaterial({color:'#c4c9ce',roughness:.8,transparent:true,opacity:.55,side:T.DoubleSide});
/* Contornos e vincos da moto: linhas finas; as do lado de lá ficam mais claras, para não embaralhar */
const linhaMoto=forca=>new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{f:FUNDO.uniforms.f,c:{value:new T.Color('#46515a')}},
  vertexShader:'varying float a;void main(){a=mix(.3,1.,smoothstep(-.09,.03,position.z*normalize(cameraPosition).z+.02));gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform float f;uniform vec3 c;varying float a;void main(){gl_FragColor=vec4(c,min(1.,f*a*'+forca+'));\n#include <colorspace_fragment>\n}'}),TRACO=linhaMoto('1.0'),VINCO=linhaMoto('.4');
const CONTORNO=new T.ShaderMaterial({side:T.BackSide,uniforms:{c:{value:new T.Color('#1273e6')},px:{value:.001}},vertexShader:'uniform float px;void main(){vec4 p=modelViewMatrix*vec4(position,1.);p.xyz+=normalize(normalMatrix*normal)*px*2.5*-p.z;gl_Position=projectionMatrix*p;}',fragmentShader:'uniform vec3 c;void main(){gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}'});

/* ---------- Leitura do modelo: um bloco comprimido, cada valor guardado como diferença para o anterior (gravado por carenagens/gerador/base.mjs) ---------- */
let bruto;
const abreBloco=t=>{const s=atob(t),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);return T.inflateSync(b)};
const le=(onde,q,n,Tipo)=>{const L=Tipo.BYTES_PER_ELEMENT,tot=q*n,u=new Uint8Array(tot*L);for(let k=0;k<L;k++)for(let i=0;i<tot;i++)u[i*L+k]=bruto[onde+k*tot+i];const d=new Tipo(u.buffer),o=new Tipo(tot);for(let k=0;k<n;k++){let a=0;for(let i=0;i<q;i++){a+=d[k*q+i];o[i*n+k]=a;a=o[i*n+k]}}return o};
const mm=([x,y,z])=>new V((x-678)/1000,y/1000,z/1000);

const pecas=new Map(),fios=new Map(),pinos=new Map();let toque=[];
const px={value:.001},tempo={value:0};

/* ---------- Fios ---------- */
/* Curva lisa pelos pontos, com um ponto novo a cada 5 mm */
function linhaLisa(p){const s=[p[0]];for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],d=p[i+2]||c,n=Math.max(1,Math.round(b.distanceTo(c)/.005));
    for(let k=1;k<=n;k++){const t=k/n,t2=t*t,t3=t2*t;s.push(new V(...['x','y','z'].map(e=>.5*(2*b[e]+(c[e]-a[e])*t+(2*a[e]-5*b[e]+4*c[e]-d[e])*t2+(3*b[e]-a[e]-3*c[e]+d[e])*t3))))}}return s}
function tubo(linha,raio,lados=8){const n=linha.length,pos=[],nor=[],uv=[],idx=[],t=new V(),u=new V(0,1,0),w=new V();let anda=0;
  t.subVectors(linha[1],linha[0]).normalize();if(Math.abs(t.y)>.9)u.set(1,0,0);
  for(let i=0;i<n;i++){t.subVectors(linha[Math.min(n-1,i+1)],linha[Math.max(0,i-1)]).normalize();u.addScaledVector(t,-u.dot(t)).normalize();w.crossVectors(t,u);if(i)anda+=linha[i].distanceTo(linha[i-1]);
    for(let j=0;j<=lados;j++){const a=j/lados*Math.PI*2,c=Math.cos(a),s=Math.sin(a),x=u.x*c+w.x*s,y=u.y*c+w.y*s,z=u.z*c+w.z*s;pos.push(linha[i].x+x*raio,linha[i].y+y*raio,linha[i].z+z*raio);nor.push(x,y,z);uv.push(anda,j/lados)}}
  for(let i=0;i<n-1;i++)for(let j=0;j<lados;j++){const a=i*(lados+1)+j,b=a+lados+1;idx.push(a,a+1,b,b,a+1,b+1)}
  const g=new T.BufferGeometry();for(const [k,l,q] of [['position',pos,3],['normal',nor,3],['uv',uv,2]])g.setAttribute(k,new T.BufferAttribute(new Float32Array(l),q));g.setIndex(idx);g.comprimento=anda;return g}
/* O fio nunca fica mais fino que `min` pontos na tela, para se ver a moto inteira e ainda enxergar o caminho */
const VERT='uniform float px,raio,min_,sobra;varying vec3 n,v;varying vec2 q;varying float r;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);q=uv;r=max(raio,min_*px*-p.z);p.xyz+=n*(r-raio+sobra*px*-p.z);v=-p.xyz;gl_Position=projectionMatrix*p;}';
const FRAG=`uniform vec3 base,friso,luz;uniform float temFriso,tempo,sentido,modo,parada,passo,palido;varying float r;varying vec3 n,v;varying vec2 q;
void main(){float l=.62+.38*dot(normalize(n),normalize(vec3(.2,.8,.6)));vec3 c=base;
  if(temFriso>.5&&abs(fract(q.y*2.)-.5)<.12)c=friso;c=c*l+vec3(.10)*pow(max(0.,dot(normalize(n),normalize(vec3(.1,.7,.7)))),24.);
  /* Corrente: bolinhas redondas, menores que o fio e bem separadas, para o fio liso continuar liso. Alternada: vão e voltam. Sinal: menores. Com menos movimento, param como setas */
  if(modo>.5){float vai=modo>1.5&&modo<2.5?sin(tempo*2.2)*.3:tempo*2.*sentido,s=(fract(q.x/passo-vai)-.5)*passo/r,fr=dot(normalize(n),normalize(v)),lado=sqrt(max(0.,1.-fr*fr)),t=modo>2.5?.4:.58,d;
    if(parada>.5&&modo<1.5){s*=sentido;d=max(lado*1.25+s*.55-.5,-s-.9);}else d=length(vec2(s,lado))-t;
    c=mix(c,luz,1.-smoothstep(-.06,.06,d));}
  c=mix(c,vec3(.80,.82,.84),palido);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
}`;
const BRANCO=new T.Color('#ffffff'),TINTA=new T.Color('#17181a'),GRAFITE=new T.Color('#3a3f45'),CLARAS=new Set(['branco','amarelo','azul_claro','verde_claro','rosa','laranja','cinza']),parada={value:menosMovimento.matches?1:0};
function materialFio(cores,raio){const cor=c=>new T.Color(CORES[c]||'#888');
  return new T.ShaderMaterial({uniforms:{px,tempo,passo:{value:.05},palido:{value:0},raio:{value:raio},min_:{value:1.1},sobra:{value:0},base:{value:cor(cores[0])},friso:{value:cor(cores[1]||cores[0])},temFriso:{value:cores[1]?1:0},luz:{value:CLARAS.has(cores[0])?TINTA:BRANCO},parada,sentido:{value:1},modo:{value:0}},vertexShader:VERT,fragmentShader:FRAG})}
/* Contorno do fio aceso: branco nos escuros, grafite e fino nos claros. É ele que separa o fio preto e o branco do fundo */
const beirada=(raio,cores)=>new T.ShaderMaterial({side:T.BackSide,uniforms:{px,raio:{value:raio},min_:{value:2.8},sobra:{value:1.3},c:{value:GRAFITE}},vertexShader:VERT,fragmentShader:'uniform vec3 c;void main(){gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}'});
const FIO_APAGADO=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{px,forca:{value:.5},raio:{value:.001},min_:{value:.6},sobra:{value:0}},vertexShader:VERT,fragmentShader:'uniform float forca;void main(){gl_FragColor=vec4(.55,.6,.64,forca);\n#include <colorspace_fragment>\n}'});

/* ---------- Montagem ---------- */
function monta(modelo,traco,listaFios){
  bruto=abreBloco(modelo.bin);
  for(const d of modelo.pecas){const g=new T.BufferGeometry(),q=le(d.p,d.n,3,Int16Array),p=new Float32Array(q.length);
    for(let i=0;i<q.length;i+=3){p[i]=(q[i]/20+660-678)/1000;p[i+1]=(q[i+1]/20+560)/1000;p[i+2]=q[i+2]/20000}
    g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(d.nf?Float32Array.from(le(d.q,d.n,3,Int16Array),x=>x/16000):le(d.q,d.n,3,Int8Array),3,!d.nf));
    g.setIndex(new T.BufferAttribute(le(d.i,d.t,1,d.w===2?Uint16Array:Uint32Array),1));
    const tipo=d.id[0],m=new T.Mesh(g,tipo==='c'||tipo==='x'?material(d.mat):/^f_linha_/.test(d.id)?TRACO:/^f_vinco_/.test(d.id)?VINCO:FUNDO);moto.add(m);
    if(d.id[0]==='f'){m.name=d.id.slice(2);m.renderOrder=5;continue}
    const nome=d.id.slice(2).split('__')[0];if(!pecas.has(nome))pecas.set(nome,{nome,tipo,ms:[],acesa:true});m.userData={nome,material:m.material};pecas.get(nome).ms.push(m)}
  bruto=null;
  for(const f of listaFios){const t=traco.fios?.[f.id];if(!t)continue;const raio=Math.max(t.raio||1,f.grosso?3:0)/1000,grosso=f.grosso?1.7:1,linha=linhaLisa(t.pontos.map(mm)),g=tubo(linha,raio),m=new T.Mesh(g,materialFio(f.cores,raio)),b=new T.Mesh(g,beirada(raio)),clara=CLARAS.has(f.cores[0]);
    b.visible=false;m.userData={fio:f.id,material:m.material};moto.add(m,b);fios.set(f.id,{id:f.id,m,b,linha,clara,grosso,estado:'solto'})}
  for(const c of traco.capas||[]){const m=new T.Mesh(tubo(linhaLisa(c.pontos.map(mm)),(c.raio||5)/1000,12),FUNDO);m.renderOrder=5;moto.add(m)}
  for(const [k,p] of [...Object.entries(traco.pinos||{}),...Object.entries(traco.emendas||{})])pinos.set(k,mm(p));
  toque=[...pecas.values()].flatMap(p=>p.ms);moto.updateMatrixWorld(true)}

/* ---------- O que aparece aceso ---------- */
/* foco = os fios que continuam fortes quando uma peça ou um fio foi tocado; os outros do circuito clareiam.
   aceso = null (tudo na cor de verdade) ou {pecas:Set, fios:Map(id → {sentido,sinal,alternada,parado})}. escolhido = peça (contorno azul) ou fio (mais grosso, com o contorno de sempre: azul pareceria cor do fio) */
let anima=false;
function pinta(aceso,escolhido,foco){anima=false;const marcados=new Set([].concat(escolhido||[]));
  for(const p of pecas.values()){const on=!aceso||aceso.pecas.has(p.nome)||marcados.has(p.nome);p.acesa=on;for(const m of p.ms){m.material=on?m.userData.material:APAGADA;m.renderOrder=on?0:4;m.children.slice().forEach(c=>m.remove(c));if(marcados.has(p.nome)){const c=new T.Mesh(m.geometry,CONTORNO);c.raycast=()=>{};m.add(c)}}}
  for(const f of fios.values()){const a=aceso?.fios.get(f.id),eu=marcados.has(f.id),u=f.m.userData.material.uniforms;
    const fraco=a&&foco&&!foco.has(f.id);u.palido.value=fraco?.72:0;f.estado=a||eu?'aceso':aceso?'apagado':'solto';f.m.material=f.estado==='apagado'?FIO_APAGADO:f.m.userData.material;f.m.renderOrder=f.estado==='apagado'?4:0;f.b.visible=f.estado==='aceso'&&!fraco;
    const w=f.b.material.uniforms;w.c.value=f.clara?GRAFITE:BRANCO;w.sobra.value=f.clara?.8:eu?2:1.8;u.min_.value=w.min_.value=(eu?3.2:fraco?1.4:f.estado==='aceso'?2.5:1.1)*f.grosso;
    u.modo.value=a&&!a.parado&&!fraco?a.sinal?3:a.alternada?2:1:0;u.sentido.value=a?.sentido||1;if(u.modo.value)anima=true}
  pede=true}

const mostraFundo=v=>{for(const m of moto.children)if(m.renderOrder===5)m.visible=v;pede=true};

/* ---------- Câmera ---------- */
let pede=true,anda=null;
function pontosDe({nomes=[],ids=[],pontas=[]}){const l=[];for(const n of nomes)for(const m of pecas.get(n)?.ms||[]){const a=m.geometry.attributes.position;for(let i=0;i<a.count;i+=Math.max(1,a.count>>8))l.push(new V().fromBufferAttribute(a,i))}
  for(const i of ids)l.push(...(fios.get(i)?.linha||[]));for(const p of pontas)if(pinos.has(p))l.push(pinos.get(p));return l}
let tudo=[];
function enquadra(alvo,{dir,folga=1.15,min=.16,rapido}={}){
  if(!tudo.length)for(const m of moto.children)if(m.isMesh&&!m.userData.fio){const a=m.geometry.attributes.position;for(let i=0;i<a.count;i+=Math.max(1,a.count>>7))tudo.push(new V().fromBufferAttribute(a,i))}
  let l=alvo?pontosDe(alvo):tudo;if(!l.length)l=tudo;if(!l.length)return;
  const b=new T.Box3().setFromPoints(l),c=b.getCenter(new V()),d=(dir?new V(...dir):cam.position.clone().sub(orb.target)).normalize(),e=new V().crossVectors(new V(0,1,0),d).normalize(),a=new V().crossVectors(d,e),tg=Math.tan(cam.fov*Math.PI/360),p=new V();let k=0;
  for(const q of l){p.subVectors(q,c);k=Math.max(k,Math.abs(p.dot(e))/(tg*cam.aspect)+p.dot(d),Math.abs(p.dot(a))/tg+p.dot(d))}
  const para=c.clone().addScaledVector(d,Math.max(k*folga,min/tg));
  if(rapido||menosMovimento.matches){cam.position.copy(para);orb.target.copy(c);anda=null}else anda={t:0,p0:cam.position.clone(),p1:para,c0:orb.target.clone(),c1:c};pede=true}

/* ---------- Toque: o fio é fino, então vale a distância na tela até a linha dele ---------- */
const raio=new T.Raycaster(),v=new V();let desce=null;
const naTela=(p,o={})=>{v.copy(p).project(cam);o.x=(v.x+1)/2*palco.clientWidth;o.y=(1-v.y)/2*palco.clientHeight;o.z=v.z;return o};
function oQueTem(x,y){
  raio.setFromCamera(new T.Vector2(x/palco.clientWidth*2-1,1-y/palco.clientHeight*2),cam);
  const h=raio.intersectObjects(toque.filter(m=>pecas.get(m.userData.nome).acesa),false)[0],perto=[];
  for(const f of fios.values()){if(f.estado==='apagado')continue;let melhor=1e9,longe=0,a=naTela(f.linha[0]),b={};
    for(let i=1;i<f.linha.length;i++){naTela(f.linha[i],b);const dx=b.x-a.x,dy=b.y-a.y,t=Math.max(0,Math.min(1,((x-a.x)*dx+(y-a.y)*dy)/(dx*dx+dy*dy||1))),d=Math.hypot(x-a.x-dx*t,y-a.y-dy*t);if(d<melhor&&a.z<1){melhor=d;longe=f.linha[i].distanceTo(cam.position)}[a,b]=[b,a]}
    if(melhor<16&&!(h&&h.distance<longe-.004))perto.push({id:f.id,d:melhor})}
  perto.sort((p,q)=>p.d-q.d);const n=perto[0];
  if(h&&(!n||n.d>5))return {peca:h.object.userData.nome};
  if(!n)return null;
  /* Vários fios juntos debaixo do dedo: devolve todos, para a pessoa escolher pela cor */
  return {fios:perto.filter(p=>p.d<n.d+5).map(p=>p.id)}}
tela.addEventListener('pointerdown',e=>desce=e.isPrimary?[e.clientX,e.clientY]:null);
tela.addEventListener('pointerup',e=>{if(!desce||Math.hypot(e.clientX-desce[0],e.clientY-desce[1])>7)return;const r=tela.getBoundingClientRect();aoTocar(oQueTem(e.clientX-r.left,e.clientY-r.top))});
orb.addEventListener('change',()=>pede=true);orb.addEventListener('start',()=>anda=null);

/* ---------- Quadro a quadro ---------- */
/* quaseSo: com um conector aberto, a moto em volta quase some */
let aoDesenhar=()=>{},quaseSo=false;
function desenha(){const d=2*Math.tan(cam.fov*Math.PI/360)/Math.max(1,palco.clientHeight);px.value=d;CONTORNO.uniforms.px.value=d;
  /* a distância entre as bolinhas acompanha a grossura do fio na tela */
  const longe=cam.position.distanceTo(orb.target);for(const f of fios.values()){const u=f.m.userData.material.uniforms;u.passo.value=Math.max(u.raio.value,u.min_.value*d*longe)*9}
  /* de perto, o fundo e as peças apagadas ficam mais fracos, para não cobrir o que interessa */
  const k=Math.min(1,Math.max(.33,.33+(longe-1.1)*.5));FUNDO.uniforms.f.value=forcaFundo*(quaseSo?.06:k);FIO_APAGADO.uniforms.forca.value=quaseSo?.12:.5;APAGADA.opacity=quaseSo?.05:.55*(.4+.6*k);
  render.render(cena,cam);aoDesenhar()}
function tamanho(){const w=palco.clientWidth,h=palco.clientHeight;if(!w||!h)return;const a=cam.aspect;render.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();pede=true;if(Math.abs(a-cam.aspect)>.01)aoMudarTamanho()}
let aoMudarTamanho=()=>{};new ResizeObserver(tamanho).observe(palco);tamanho();
let ant=0;function quadro(t){const dt=Math.min(.05,(t-ant)/1000);ant=t;
  if(anda){anda.t=Math.min(1,anda.t+dt/.6);const k=anda.t,s=k*k*(3-2*k),r0=anda.p0.clone().sub(anda.c0),r1=anda.p1.clone().sub(anda.c1),r=r0.clone().normalize().lerp(r1.clone().normalize(),s);
    orb.target.lerpVectors(anda.c0,anda.c1,s);if(r.length()<.05)r.set(.1,.1,1);cam.position.copy(orb.target).add(r.normalize().multiplyScalar(r0.length()+(r1.length()-r0.length())*s));if(k>=1)anda=null;pede=true}
  if(anima&&!menosMovimento.matches){tempo.value+=dt;pede=true}
  orb.update();if(pede){pede=false;desenha()}requestAnimationFrame(quadro)}
if(!window.PARADO)requestAnimationFrame(quadro);
/* De que lado se vê o conector de frente: do componente para ele */
const caixaDe=n=>{const p=pecas.get(n);if(!p)return null;const b=new T.Box3();p.ms.forEach(m=>b.expandByObject(m));return b},centro=n=>caixaDe(n)?.getCenter(new V());
/* Conector que sai claramente por um lado só do componente: a frente é esse lado, mesmo quando ele fica perto de um canto */
function sobraDe(con,comp){const a=caixaDe(con),b=caixaDe(comp),l=[];['x','y','z'].forEach(e=>l.push([a.max[e]-b.max[e],e,1],[b.min[e]-a.min[e],e,-1]));l.sort((p,q)=>q[0]-p[0]);const [[s,e,lado],[outra]]=l;if(s<.012||outra>s/2)return null;const d=new V();d[e]=lado;return d}
/* A face plana do conector que mais olha para esse lado, para os pinos ficarem de frente mesmo quando ele está fora do centro do componente */
function faceDe(con,d){const l=[],a=new V(),b=new V(),c=new V();let total=0;
  for(const m of pecas.get(con).ms){const g=m.geometry,p=g.attributes.position,n=g.index?g.index.count:p.count,q=i=>g.index?g.index.getX(i):i;
    for(let i=0;i<n;i+=3){a.fromBufferAttribute(p,q(i));b.fromBufferAttribute(p,q(i+1)).sub(a);c.fromBufferAttribute(p,q(i+2)).sub(a);b.cross(c);const area=b.length();if(!area)continue;b.divideScalar(area);total+=area;
      const f=l.find(f=>f.n.dot(b)>.97);if(f)f.area+=area;else l.push({n:b.clone(),area})}}
  const f=l.filter(f=>f.area>total*.04).sort((a,b)=>b.n.dot(d)-a.n.dot(d))[0];return f&&f.n.dot(d)>.5?f.n:d}
const frenteDe=(con,comp)=>{const a=centro(con),b=centro(comp);if(!a||!b||a.distanceTo(b)<.004)return null;const d=faceDe(con,sobraDe(con,comp)||a.sub(b).normalize());return [d.x,d.y+.16,d.z]};
const meio=n=>{const p=pecas.get(n);if(!p)return pinos.get(n);const b=new T.Box3();p.ms.forEach(m=>b.expandByObject(m));const c=b.getCenter(new V());c.y=b.max.y;return c};
/* Só para a foto da janela Trocar moto: os plásticos pintados na cor da moto, ainda transparentes */
const pintaPlasticos=(cor,nomes)=>{const t=vidro(1,cor,'.28','.5');for(const n of nomes)for(const m of moto.children)if(m.name===n){m.material=t;m.renderOrder=4}};
return {CORES,monta,pintaPlasticos,set quaseSo(v){quaseSo=v;pede=true},set forcaFundo(v){forcaFundo=v},pinta,mostraFundo,enquadra,naTela,meio,frenteDe,pinos,pecas,fios,oQueTem,desenha,cam,orb,render,avanca:s=>{tempo.value+=s},set aoDesenhar(f){aoDesenhar=f},set aoMudarTamanho(f){aoMudarTamanho=f}}};
