'use strict';
/* O 3D da Moto completa. Não conhece textos nem telas; quem manda é completa.js.
   A moto por fora é a das Carenagens, montada pelo mesmo abreMoto (carenagens.js). O resto chega quando a pessoa abre o sistema:
   freios = o 3D detalhado de Freios e rodas, que toma o lugar das mesmas peças; motor = o motor inteiro, no lugar da casca; extras = peças que só a Elétrica tem. */
window.criaCompleta=({tela,palco,dados:D,caminhos,aoTocar,aoMexer})=>{
const T=window.THREE,V=T.Vector3,calmo=matchMedia('(prefers-reduced-motion:reduce)');
const render=new T.WebGLRenderer({canvas:tela,antialias:true,alpha:true});render.setPixelRatio(Math.min(devicePixelRatio||1,2));render.autoClear=false;
/* As partes que carenagens.js espera encontrar na página. Aqui ninguém as vê */
const bastidor=()=>{const d=document.createElement('div');d.innerHTML='<canvas id="tela"></canvas><div id="palco"><div id="etiqueta"><svg><line/><circle/></svg><span></span></div><p id="espera"></p></div><div id="cores"></div><div id="cor-anos"></div><div id="vistas"></div><button id="so"></button><button id="abrir"></button><aside><section id="ficha"></section><nav id="lista"></nav></aside>';return d};
window.VERSAO_MODELO=()=>caminhos.moto;
const eu=abreMoto({raiz:bastidor(),render,moto:D.moto,soContorno:true}),{cena,M,SOLTA,veste}=eu,cam=new T.PerspectiveCamera(26,1,.05,60);
const orb=new T.OrbitControls(cam,tela);Object.assign(orb,{enableDamping:true,dampingFactor:.09,enablePan:false,minDistance:.15,maxDistance:9,maxPolarAngle:1.7});
const moto=new T.Group();cena.add(moto);

/* ---------- As malhas: nome -> malha. origem: c = moto por fora, f = freios, e = extras, m = motor ---------- */
const malhas=new Map(),pecaDe=new Map(D.pecas.map(p=>[p.id,p])),sisDe=new Map(D.sistemas.map(s=>[s.id,s])),dono=new Map(),donos=new Map(),tem={};
/* na moto inteira, a peça tocada é a do sistema a que ela pertence; a Elétrica repete várias, por isso fica por último */
for(const p of [...D.pecas].sort((a,b)=>(a.sis==='eletrica')-(b.sis==='eletrica')))for(const n in p.malhas){if(!dono.has(n))dono.set(n,p.id);donos.has(n)?donos.get(n).push(p):donos.set(n,[p])}
const cascas=new Map();for(const [n,id] of Object.entries(D.casca))if(!dono.has(n)){dono.set(n,id);donos.set(n,[pecaDe.get(id)]);cascas.set(id,[...(cascas.get(id)||[]),n])}
const poeMalha=(m,origem)=>{const era=malhas.get(m.name);if(era){era.parent.remove(era);era.geometry.dispose()}m.userData.origem=origem;m.geometry.computeBoundingSphere();malhas.set(m.name,m);if(!m.parent||era)moto.add(m)};
const tinta=new Map(),NOVOS={lona:['#5b4a42',.92,0],mola_amarela:['#d8a312',.38,0],zinco_amarelo:['#c9b04a',.45,.5],plastico_claro:['#d9d6c8',.5,0],aco:['#c9ccd0',.25,1],papel_filtro:['#efc95a',.85,0],vedacao_laranja:['#d9531e',.6,0],marrom:['#5a4632',.5,0]};
const material=n=>M[n]||(M[n]=veste(new T.MeshPhysicalMaterial({color:(NOVOS[n]||['#1d1f21'])[0],roughness:(NOVOS[n]||[0,.45])[1],metalness:(NOVOS[n]||[0,0,0])[2],side:T.DoubleSide})));
/* freios e extras: o mesmo formato das Carenagens */
function poeBloco(d,origem,quais){eu.leBloco(d,le=>{for(const p of d.pecas){if(!quais(p.id))continue;
  const g=new T.BufferGeometry(),q=le(p.p,p.n,3,Int16Array),o=new Float32Array(q.length);for(let i=0;i<q.length;i+=3){o[i]=(q[i]/20+660-678)/1000;o[i+1]=(q[i+1]/20+560)/1000;o[i+2]=q[i+2]/20000}
  const lim=(D.estreita||{})[p.id];/* meia largura máxima, em mm */if(lim)for(let i=2;i<o.length;i+=3)o[i]=Math.max(-lim/1000,Math.min(lim/1000,o[i]));
  g.setAttribute('position',new T.BufferAttribute(o,3));g.setAttribute('normal',new T.BufferAttribute(p.nf?Float32Array.from(le(p.q,p.n,3,Int16Array),x=>x/16000):le(p.q,p.n,3,Int8Array),3,!p.nf));g.setAttribute('luz',new T.BufferAttribute(le(p.a,p.n,1,Uint8Array),1,true));
  if(p.u!==undefined)g.setAttribute('uv',new T.BufferAttribute(Float32Array.from(le(p.u,p.n,2,Int16Array),x=>x/(p.eu||20)),2));g.setIndex(new T.BufferAttribute(le(p.i,p.t,1,p.w===2?Uint16Array:Uint32Array),1));
  const m=new T.Mesh(g,tinta.get(p.id)||material(p.mat));m.name=p.id;m.castShadow=!m.material.transparent;m.receiveShadow=!/faixa/.test(p.mat)&&p.id!=='r_banco';/* sombra serrilhada na capa lisa, como nas Carenagens */poeMalha(m,origem)}})}
/* ---------- Motor: a cor e o acabamento (metal, aspereza, grão, risco de usinagem) vêm em cada ponto, como na área Motor (realismo.js) ---------- */
const RUIDO=`varying float vAo;varying vec3 vPm;varying vec3 vNm;varying vec4 vAc;uniform float eixoZ;uniform mat3 normalMatrix;uniform float solta;
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float rui(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
`;
const doMotor=z=>{const m=new T.MeshPhysicalMaterial({color:'#ffffff',vertexColors:true,metalness:1,roughness:1,side:T.DoubleSide});m.customProgramCacheKey=()=>'motor';m.onBeforeCompile=c=>{c.uniforms.eixoZ={value:z};c.uniforms.solta=SOLTA;
  c.vertexShader=c.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 acab;attribute float luz;varying float vAo;varying vec3 vPm;varying vec3 vNm;varying vec4 vAc;').replace('#include <begin_vertex>','#include <begin_vertex>\nvPm=position;vNm=normal;vAc=acab;vAo=luz;');
  c.fragmentShader=c.fragmentShader.replace('#include <common>','#include <common>\n'+RUIDO).replace('#include <roughnessmap_fragment>',`
    float roughnessFactor=vAc.y;vec3 pe=eixoZ>.5?vPm.zxy:vPm,ne=normalize(eixoZ>.5?vNm.zxy:vNm);float px=length(fwidth(vPm));
    float mancha=rui(vPm*.35)*.6+rui(vPm*1.3)*.4;roughnessFactor*=.86+.3*mancha;diffuseColor.rgb*=.93+.12*mancha;
    float topo=smoothstep(.6,.95,abs(ne.x)),raio=length(pe.yz),lin=mix(pe.x,raio,topo),risco=0.;
    if(vAc.w>0.){float a=1.-smoothstep(.05,.22,px),b=1.-smoothstep(.2,.8,px);risco=(rui(vec3(lin*9.,topo*7.,1.))-.5)*a+(rui(vec3(lin*2.3,topo*3.,5.))-.5)*b*.7;risco*=vAc.w;roughnessFactor+=risco*.16;}
    roughnessFactor=clamp(roughnessFactor,.045,1.);`).replace('#include <metalnessmap_fragment>','float metalnessFactor=vAc.x;')
  .replace('#include <normal_fragment_maps>',`{float g=vAc.z;vec3 dn=vec3(0.);
    if(g>0.){float f1=1.-smoothstep(.1,.5,px),f2=1.-smoothstep(.35,1.4,px);const float e=.12;vec3 q=vPm*2.6,k=vPm*.9;float r0=rui(q),r1=rui(k);
      dn+=(vec3(rui(q+vec3(e,0,0)),rui(q+vec3(0,e,0)),rui(q+vec3(0,0,e)))-r0)/e*.1*f1+(vec3(rui(k+vec3(e,0,0)),rui(k+vec3(0,e,0)),rui(k+vec3(0,0,e)))-r1)/e*.07*f2;dn*=g;}
    if(vAc.w>0.){vec3 d=topo>.5?vec3(0.,pe.yz/max(raio,.01)):vec3(1.,0.,0.);d*=risco*.1;dn+=eixoZ>.5?d.yzx:d;}
    vec3 nv=normalize(vNm);dn-=nv*dot(nv,dn);normal=normalize(normal-normalize(normalMatrix*dn+vec3(1e-9))*length(dn)*faceDirection);}`)
  .replace('#include <aomap_fragment>','float som=mix(1.,vAo,.85);som*=som;reflectedLight.indirectDiffuse*=som;reflectedLight.indirectSpecular*=mix(som,1.,.12);reflectedLight.directSpecular*=mix(som,1.,.4);reflectedLight.directDiffuse*=mix(som,1.,.4);')};return m};
let feitoMotor=null;
function poeMotor(D){feitoMotor||=[doMotor(0),doMotor(1)];const P=D.paleta,cor=new Float32Array(P.flatMap(c=>c.slice(0,3))),ac=new Uint8Array(P.flatMap(c=>c.slice(3).map(x=>Math.round(x*255))));
  eu.leBloco(D,le=>{const G=D.formas.map(f=>{const g=new T.BufferGeometry(),q=le(f.p,f.n,3,Int16Array),o=new Float32Array(q.length),c=le(f.c,f.n,1,Uint8Array),C=new Float32Array(f.n*3),A=new Uint8Array(f.n*4);for(let i=0;i<q.length;i++)o[i]=(q[i]+32767)*f.e+f.m[i%3];
      for(let i=0;i<f.n;i++){for(let e=0;e<3;e++)C[i*3+e]=cor[c[i]*3+e];for(let e=0;e<4;e++)A[i*4+e]=ac[c[i]*4+e]}
      for(const [k,a] of [['position',new T.BufferAttribute(o,3)],['normal',new T.BufferAttribute(le(f.q,f.n,3,Int8Array),3,true)],['color',new T.BufferAttribute(C,3)],['acab',new T.BufferAttribute(A,4,true)],['luz',new T.BufferAttribute(le(f.a,f.n,1,Uint8Array),1,true)]])g.setAttribute(k,a);
      g.setIndex(new T.BufferAttribute(le(f.i,f.t,1,f.w===2?Uint16Array:Uint32Array),1));return g});
    for(const p of D.pecas){const m=new T.Mesh(G[p.f],feitoMotor[D.formas[p.f].z]),e=p.m;m.name=p.id;m.matrixAutoUpdate=false;/* as peças vêm em mm, com o lugar delas na moto */const k=.001;m.matrix.set(e[0]*k,e[3]*k,e[6]*k,(e[9]-678)*k,e[1]*k,e[4]*k,e[7]*k,e[10]*k,e[2]*k,e[5]*k,e[8]*k,e[11]*k,0,0,0,1);m.userData.lugar=m.matrix.clone();m.castShadow=m.receiveShadow=true;poeMalha(m,'m')}})}

/* ---------- Fios: um tubo por fio, na cor do diagrama, com a listra da segunda cor; os da mesma peça viram uma malha só ---------- */
const CORES={preto:'#1c1d1f',branco:'#ecece8',vermelho:'#c81d18',verde:'#12803c',azul:'#1c49b8',azul_claro:'#57b4ea',verde_claro:'#7fd13b',amarelo:'#f0c61a',laranja:'#ee7a18',marrom:'#6f4320',rosa:'#ea7aaa',cinza:'#85898e',capa:'#17181a'};
function poeFios(X){feitoMotor||=[doMotor(0),doMotor(1)];const grupo={},cor=c=>new T.Color(CORES[c]||'#888').toArray();
  const tubo=(nome,cores,raio,q,L)=>{const g=grupo[nome]||={p:[],n:[],c:[],i:[]},A=[];for(let i=0;i<q.length;i+=3)A.push(new V(q[i]/10,q[i+1]/10,q[i+2]/10));
    const P=[A[0]];for(let i=0;i<A.length-1;i++){const a=A[i-1]||A[i],b=A[i],c=A[i+1],d=A[i+2]||c,n=Math.max(1,Math.round(b.distanceTo(c)/7));for(let k=1;k<=n;k++){const t=k/n,f=e=>.5*(2*b[e]+(c[e]-a[e])*t+(2*a[e]-5*b[e]+4*c[e]-d[e])*t*t+(3*b[e]-a[e]-3*c[e]+d[e])*t*t*t);P.push(new V(f('x'),f('y'),f('z')))}}
    const c0=cor(cores[0]),c1=cor(cores[1]||cores[0]),t=new V(),u=new V(0,1,0),w=new V(),base=g.p.length/3;t.subVectors(P[1],P[0]).normalize();if(Math.abs(t.y)>.9)u.set(1,0,0);
    P.forEach((o,i)=>{t.subVectors(P[Math.min(P.length-1,i+1)],P[Math.max(0,i-1)]).normalize();u.addScaledVector(t,-u.dot(t)).normalize();w.crossVectors(t,u);for(let j=0;j<L;j++){const a=j/L*Math.PI*2,c=Math.cos(a),s=Math.sin(a),n=[u.x*c+w.x*s,u.y*c+w.y*s,u.z*c+w.z*s];g.n.push(...n);g.p.push((o.x+n[0]*raio-678)/1000,(o.y+n[1]*raio)/1000,(o.z+n[2]*raio)/1000);g.c.push(...(j%4===0?c1:c0));if(i<P.length-1){const x=base+i*L+j,y=base+i*L+(j+1)%L;g.i.push(x,y,x+L,x+L,y,y+L)}}});/* a boca da capa é fechada por uma pontinha arredondada: uma tampa plana, vista bem de lado, aparece como pontinhos através da lateral */
    if(cores[0]==='capa')for(const [o,b,k] of [[P[0],P[1],base],[P[P.length-1],P[P.length-2],g.p.length/3-L]]){t.subVectors(o,b).normalize();const m=g.p.length/3;g.p.push((o.x+t.x*raio*.45-678)/1000,(o.y+t.y*raio*.45)/1000,(o.z+t.z*raio*.45)/1000);g.n.push(t.x,t.y,t.z);g.c.push(...c0);for(let j=0;j<L;j++)g.i.push(m,k+j,k+(j+1)%L)}};
  for(const [n,c,r,q] of X.fios)tubo(n,c,r,q,8);for(const [r,q,n] of X.capas)tubo(n||'e_fios',['capa'],r,q,r<3?8:12);
  for(const [n,x] of Object.entries(grupo)){const g=new T.BufferGeometry(),q=x.p.length/3;for(const [k,a] of [['position',new T.BufferAttribute(new Float32Array(x.p),3)],['normal',new T.BufferAttribute(new Float32Array(x.n),3)],['color',new T.BufferAttribute(new Float32Array(x.c),3)],['acab',new T.BufferAttribute(new Uint8Array(q*4).map((_,i)=>[0,125,0,0][i%4]),4,true)],['luz',new T.BufferAttribute(new Uint8Array(q).fill(255),1,true)]])g.setAttribute(k,a);g.setIndex(x.i);const m=new T.Mesh(g,feitoMotor[0]);m.name=n;m.castShadow=m.receiveShadow=true;poeMalha(m,'e')}}

/* ---------- Carga ---------- */
const pega=src=>new Promise((ok,erro)=>{const s=document.createElement('script');s.src=src;s.onload=()=>{s.remove();ok()};s.onerror=()=>{s.remove();erro(Error(src))};document.head.append(s)}),vindo={};
const foraF=D.foraDosFreios&&RegExp(D.foraDosFreios),CHEGA={freios(){poeBloco(CARENAGENS[D.freio+'-freios'],'f',n=>!/^base|__/.test(n)&&!foraF?.test(n));leva('f');delete CARENAGENS[D.freio+'-freios'];for(const n of D.simples){const m=malhas.get(n);if(m){m.parent.remove(m);m.geometry.dispose();malhas.delete(n)}}},
  motor(){poeMotor(COMPLETA_MOTOR);delete window.COMPLETA_MOTOR},filtro(){poeBloco(COMPLETA_FILTRO,'c',()=>true);delete window.COMPLETA_FILTRO},extras(){poeBloco(COMPLETA_EXTRAS,'e',()=>true);poeFios(COMPLETA_EXTRAS);leva('e');const fora=RegExp(D.saem);for(const [n,m] of malhas)if(fora.test(n)&&m.userData.origem!=='f'){m.parent.remove(m);m.geometry.dispose();malhas.delete(n)}delete window.COMPLETA_EXTRAS}};
const precisa=l=>Promise.all([l||[]].flat().map(umDeles)),umDeles=k=>tem[k]?0:!caminhos[k]?(tem[k]=true,0):vindo[k]||=pega(caminhos[k]).then(()=>{CHEGA[k]();tem[k]=true}).catch(e=>{delete vindo[k];throw e});
/* cada parafuso vai inteiro para o furo dele; a placa acompanha, e estica se os furos dela andaram diferente */
function encaixa(){for(const {parafusos,placas,furos} of D.encaixe){const de=(n,f)=>{const m=malhas.get(n);if(!m)return false;const a=m.geometry.attributes.position;let mexeu=false;for(let i=0;i<a.count;i++){const d=f(a.getX(i),a.getY(i),a.getZ(i)<0?4:5);if(d){a.setXYZ(i,a.getX(i)+d[0],a.getY(i)+d[1],a.getZ(i)+d[2]);mexeu=true}}a.needsUpdate=true;m.geometry.computeBoundingSphere();return mexeu};
  const foi=de(parafusos,(x,y,l)=>{const f=furos.find(f=>Math.hypot(x-f[0],y-f[1])<.016);return f&&[f[2]-f[0],f[3]-f[1],f[l]||0]});if(!foi)continue;const [A,B=A]=furos,dx=B[0]-A[0],dy=B[1]-A[1],q=dx*dx+dy*dy||1;
  for(const n of placas)de(n,(x,y,l)=>{const t=Math.max(0,Math.min(1,((x-A[0])*dx+(y-A[1])*dy)/q));return [...[0,1].map(e=>(A[e+2]-A[e])*(1-t)+(B[e+2]-B[e])*t),(A[l]||0)*(1-suave(t))]})}}
/* malhas que nas Carenagens trazem os dois lados juntos e aqui são duas peças: separa pelo lado de cada pedaço */
function reparte(n){const m=malhas.get(n);if(!m)return;malhas.delete(n);m.parent.remove(m);const g=m.geometry,I=g.index.array,z=g.attributes.position;for(const [l,s] of [['_d',1],['_e',-1]]){const q=g.clone(),J=[];for(let i=0;i<I.length;i+=3)if((z.getZ(I[i])+z.getZ(I[i+1])+z.getZ(I[i+2]))*s>0)J.push(I[i],I[i+1],I[i+2]);q.setIndex(J);const x=new T.Mesh(q,m.material);x.name=n+l;x.castShadow=m.castShadow;x.receiveShadow=m.receiveShadow;q.attributes.position=compacta(q);poeMalha(x,'c')}}
/* só os pontos usados: sem isso o enquadramento conta os dois lados */
function compacta(q){const v=new Map(),I=q.index.array,A=q.attributes,novo=[];for(const i of I)if(!v.has(i)){v.set(i,novo.length);novo.push(i)}q.setIndex(Array.from(I,i=>v.get(i)));for(const k in A){const a=A[k],L=a.itemSize,o=new a.array.constructor(novo.length*L);novo.forEach((i,j)=>{for(let e=0;e<L;e++)o[j*L+e]=a.array[i*L+e]});q.setAttribute(k,new T.BufferAttribute(o,L,a.normalized))}return q.attributes.position}
/* peças que nesta tela ficam noutro lugar (o motor da Pop, medido na foto sem carenagem) */
function leva(o){for(const [re,d] of D.desloca||[]){const f=RegExp(re);for(const [n,m] of malhas)if(m.userData.origem===o&&!m.userData.andou&&f.test(n)){m.geometry.translate(d[0]/1000,d[1]/1000,d[2]/1000);m.userData.andou=true}}}
/* o que esta moto não usa das Carenagens (outros anos, peças refeitas) sai, e entram as malhas feitas só para esta tela */
function ajusta(){if(D.fora){const f=RegExp(D.fora);for(const [n,m] of malhas)if(f.test(n)){m.parent.remove(m);m.geometry.dispose();malhas.delete(n)}}leva('c');
  if(window.COMPLETA_NOVAS){poeBloco(COMPLETA_NOVAS,'c',()=>true);delete window.COMPLETA_NOVAS}for(const n of D.partidas||[])reparte(n)}
/* avessos: peças injetadas na cor, iguais por dentro e por fora (sem isso, a beira virada aparece como risco preto) */
function avessa(){const re=D.avessos&&RegExp(D.avessos);if(re)for(const [n,m] of malhas)if(re.test(n))m.material=veste(m.material.clone(),{...m.material.userData.s,avesso:2})}
const pronta=Promise.all([eu.pronta,caminhos.novas&&pega(caminhos.novas)]).then(()=>{if(!Object.keys(eu.malhas).length)throw Error('moto');eu.pinta(D.cor);for(const [re,[x,y,z,r],m] of D.clareia||[])for(const [n,v] of Object.entries(eu.malhas))if(new RegExp(re).test(n)){const p=v.geometry.attributes.position,l=v.geometry.attributes.luz;for(let i=0;i<p.count;i++)if(Math.hypot(p.getX(i)*1000+678-x,p.getY(i)*1000-y,Math.abs(p.getZ(i)*1000)-z)<r)l.setX(i,Math.max(l.getX(i),m));l.needsUpdate=true}/* peças que nesta moto têm outra cor que nas Carenagens */for(const {malhas:l,cor,aspero,metal} of D.pintar){const m=veste(new T.MeshPhysicalMaterial({color:cor,roughness:aspero,metalness:metal,side:T.DoubleSide}));for(const n of l){if(eu.malhas[n])eu.malhas[n].material=m;const v=malhas.get(n);if(v)v.material=m;tinta.set(n,m)}/* chega depois, com outro arquivo */}for(const m of Object.values(eu.malhas)){poeMalha(m,'c')}ajusta();encaixa();avessa();delete CARENAGENS[D.moto];if(eu.chao)eu.chao.layers.set(0)});
/* ---------- O que aparece ---------- */
const est={sis:null,peca:null,grupo:null,abre:0,modo:false},ocultas=new Set();/* a caixa do filtro de ar está no sistema Motor, mas não faz parte dele: fica quando o motor sai */const doMotorMesmo=new Set(D.pecas.filter(p=>p.sis==='motor'&&!p.fora).map(p=>p.id));let pede=true,sombra=true,anda=null,quieto=0,comMotor=false;
const oculta=n=>donos.get(n)?.some(p=>ocultas.has(p.id)),repetida=new Set(D.repetidas),some=new Set(D.escondeComMotor),soEle=new Set(D.soEletrica);
/* na moto inteira o motor é a casca, leve; quando se tira uma peça dele, entra o motor de verdade */
function poe(){const S=est.sis,P=pecaDe.get(est.peca),G=est.grupo&&new Set(est.grupo.flatMap(id=>Object.keys(pecaDe.get(id).malhas)));comMotor=!!tem.motor&&[...ocultas].some(id=>doMotorMesmo.has(id))&&![...doMotorMesmo].every(id=>ocultas.has(id));
  const doSis=S&&new Set(sisDe.get(S).grupos.flatMap(g=>g.pecas).flatMap(id=>Object.keys(pecaDe.get(id).malhas)));
  prepara2();encurta();recolhe();for(const [n,m] of malhas){const o=m.userData.origem,casca=/^r_motor_/.test(n)||some.has(n);let v=!oculta(n),cor=true;
    if(S){const d=doSis.has(n);cor=d&&(P?n in P.malhas:!G||G.has(n));if(!d&&(o==='e'&&soEle.has(n)||o==='m'||casca&&S==='motor'))v=false;if(P&&n in P.malhas)v=true;m.userData.doSis=d;/* desmontando um sistema, só ele fica à vista */if(est.modo){v=d&&!oculta(n);cor=true}}
    else if(o==='e')v=v&&!soEle.has(n)&&!(D.rabichos[n]&&oculta(D.rabichos[n]));else if(o==='m')v=v&&comMotor&&dono.has(n)&&!repetida.has(n);else if(casca&&comMotor||some.has(n)&&ocultas.size/* o miolo só tapa os vãos da moto montada */)v=false;
    m.visible=v;m.userData.cor=cor;m.layers.set(cor?0:1)}
  SOLTA.value=S?(P?.9:.75):0;desloca();pinta()}
/* Montado / Aberto: cada peça do sistema sai para o seu lado */
const suave=k=>k*k*(3-2*k);
function desloca(){const k=suave(est.abre),S=est.sis;
  for(const [n,m] of malhas){if(!m.visible)continue;const p=S&&donos.get(n)?.find(p=>p.sis===S&&n in p.malhas),s=p&&k?p.malhas[n]:null,x=s?s[0]*k/1000:0,y=s?s[1]*k/1000:0,z=s?s[2]*k/1000:0;
    if(m.userData.lugar){const e=m.userData.lugar.elements,f=m.matrix.elements;f[12]=e[12]+x;f[13]=e[13]+y;f[14]=e[14]+z;m.matrixWorldNeedsUpdate=true}else m.position.set(x,y,z);
    if(p?.pontas||m.userData.reta)estica(m,p,k)}
  /* transparente, a moto não faz sombra no chão *//* e a mancha no chão é a da moto com as rodas */if(eu.chao)eu.chao.visible=!S&&![...malhas.keys()].some(n=>/^r_pneu_/.test(n)&&oculta(n));
  moto.updateMatrixWorld(true);eu.moto.updateMatrixWorld(true);sombra=pede=true}
/* mangueira: cada ponta vai com a peça em que prende, e o meio acompanha */
function estica(m,p,k){const a=m.geometry.attributes.position,u=m.userData;if(!p?.pontas){if(u.reta&&u.torta){a.array.set(u.reta);a.needsUpdate=true;u.torta=false}return}
  prepara(m,p);
  const [A,B]=p.pontas;for(let i=0;i<a.count;i++){const w=suave(u.peso[i]);for(let e=0;e<3;e++)a.array[i*3+e]=u.reta[i*3+e]+(A[e]*(1-w)+B[e]*w)*k/1000}a.needsUpdate=true;u.torta=k>0;m.geometry.computeBoundingSphere()}
function prepara(m,p){const a=m.geometry.attributes.position,u=m.userData;if(!u.reta){u.reta=a.array.slice();const C=p.caminho,L=[0];for(let i=1;i<C.length;i++)L.push(L[i-1]+Math.hypot(...C[i].map((v,e)=>v-C[i-1][e])));u.peso=new Float32Array(a.count);
    for(let i=0;i<a.count;i++){const q=[u.reta[i*3]*1000+678,u.reta[i*3+1]*1000,u.reta[i*3+2]*1000];let d=1e9;for(let j=1;j<C.length;j++){const s=C[j].map((v,e)=>v-C[j-1][e]),t=Math.max(0,Math.min(1,s.reduce((x,v,e)=>x+v*(q[e]-C[j-1][e]),0)/(s.reduce((x,v)=>x+v*v,0)||1))),r=Math.hypot(...s.map((v,e)=>C[j-1][e]+v*t-q[e]));if(r<d){d=r;u.peso[i]=(L[j-1]+(L[j]-L[j-1])*t)/L.at(-1)}}}}}

/* ---------- Enquadramento ---------- */
const amostra=m=>{const u=m.userData;if(!u.pts){const a=u.reta?new T.BufferAttribute(u.reta,3):m.geometry.attributes.position,q=Math.max(1,Math.floor(a.count/60)),l=[],x=new Array(6).fill(0);for(let i=0;i<a.count;i++)for(let e=0;e<3;e++){const v=a.getComponent(i,e);if(v<a.getComponent(x[e*2],e))x[e*2]=i;if(v>a.getComponent(x[e*2+1],e))x[e*2+1]=i}for(let i=0;i<a.count;i+=q)l.push(i);u.pts=[...new Set([...l,...x])].map(i=>new V().fromBufferAttribute(a,i).applyMatrix4(u.lugar||m.matrixWorld.clone().identity()))}return u.pts};
const sai=(n,k)=>{const p=k&&donos.get(n)?.find(p=>p.sis===est.sis&&n in p.malhas);if(!p)return null;const s=p.malhas[n];return new V(...s).multiplyScalar(k/1000)};
const pontos=(l,k)=>l.flatMap(m=>{const p=k&&donos.get(m.name)?.find(p=>p.sis===est.sis&&p.pontas&&m.name in p.malhas);
  if(p){prepara(m,p);const u=m.userData,o=[],q=Math.max(1,Math.floor(u.peso.length/60));for(let i=0;i<u.peso.length;i+=q){const w=suave(u.peso[i]);o.push(new V(...[0,1,2].map(e=>u.reta[i*3+e]+(p.pontas[0][e]*(1-w)+p.pontas[1][e]*w)*k/1000)))}return o}
  const s=sai(m.name,k);return s?amostra(m).map(q=>q.clone().add(s)):amostra(m)});
let margens=[24,24,24,24];
/* de onde a câmera olha, na direção d, para os pontos P caberem na área livre */
function quadroDe(P,d){const W=palco.clientWidth,H=palco.clientHeight,[c,r,b,l]=margens,z=d.clone().normalize(),x=new V(0,1,0).cross(z).normalize(),y=z.clone().cross(x),tv=Math.tan(cam.fov*Math.PI/360),th=tv*W/H,L=-1+2*l/W,R=1-2*r/W,B=-1+2*b/H,C=1-2*c/H,alvo=new T.Box3().setFromPoints(P).getCenter(new V());let dist=3;
  for(let k=0;k<14;k++){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const p of P){const q=p.clone().sub(alvo),w=Math.max(.05,dist-q.dot(z)),u=q.dot(x)/w/th,v=q.dot(y)/w/tv;x0=Math.min(x0,u);x1=Math.max(x1,u);y0=Math.min(y0,v);y1=Math.max(y1,v)}
    alvo.addScaledVector(x,((x0+x1)/2-(L+R)/2)*dist*th).addScaledVector(y,((y0+y1)/2-(B+C)/2)*dist*tv);dist*=Math.max((x1-x0)/(R-L),(y1-y0)/(C-B))}return {alvo,dist}}
const emCor=()=>[...malhas.values()].filter(m=>m.visible&&(est.sis&&!est.grupo?m.userData.doSis:m.userData.cor||est.peca&&m.userData.doSis));
let Q0=null,Q1=null;
/* op: dir = de onde olha; rapido; margens */
function enquadra(op={}){margens=op.margens||margens;if(!palco.clientWidth||!malhas.size)return;const d=op.dir?new V(...op.dir):cam.position.clone().sub(orb.target);if(d.length()<1e-6)d.set(.72,.3,.8);d.normalize();let l=emCor();if(!l.length)l=[...malhas.values()].filter(m=>m.userData.origem==='c');
  Q0=quadroDe(pontos(l,0),d);Q1=est.sis?quadroDe(pontos(l,1),d):Q0;const k=suave(est.abre);let q={alvo:Q0.alvo.clone().lerp(Q1.alvo,k),dist:Q0.dist+(Q1.dist-Q0.dist)*k};orb.maxDistance=Math.max(1.6,Math.max(Q0.dist,Q1.dist)*1.8);
  const P=pecaDe.get(est.peca);if(P){const ms=Object.keys(P.malhas).map(n=>malhas.get(n)).filter(Boolean);if(ms.length){const p=quadroDe(pontos(ms,k),d);/* de perto, mas com o lugar dela à vista */q={alvo:p.alvo,dist:Math.min(q.dist,Math.max(p.dist*2.6,q.dist*.3,.42))}}}
  const para=q.alvo.clone().addScaledVector(d,q.dist);if(op.rapido||calmo.matches){cam.position.copy(para);orb.target.copy(q.alvo);anda=null}else anda={t:0,p0:cam.position.clone().sub(orb.target),p1:para.sub(q.alvo),c0:orb.target.clone(),c1:q.alvo};pede=true}
/* ao abrir, a câmera se afasta junto, sem desfazer o giro da pessoa */
function abre(t){const a=suave(est.abre),b=suave(t);est.abre=t;desloca();if(!Q0||est.peca)return;if(anda){cam.position.copy(anda.c1).add(anda.p1);orb.target.copy(anda.c1);anda=null}
  const D=k=>Q0.dist+(Q1.dist-Q0.dist)*k,v=cam.position.clone().sub(orb.target).multiplyScalar(D(b)/D(a));orb.target.addScaledVector(Q1.alvo.clone().sub(Q0.alvo),b-a);cam.position.copy(orb.target).add(v)}

/* ---------- Toque ---------- */
const raio=new T.Raycaster();raio.layers.enable(1);
/* ---------- Desmontar: a peça ou o parafuso escolhido fica vermelho e some quando sai ----------
   Peça que são vários parafusos iguais se divide: cada pedaço solto da malha é um parafuso (unidade). meias: peça -> números dos que já saíram. */
const PARAFUSO=/^(Paraf|Porcas? |Prision|Buj)/,parafusos=D.pecas.filter(p=>PARAFUSO.test(p.original||p.nome)),meias=new Map(),divide=new Map();
function pedacos(m){const g=m.userData.inteira||m.geometry,p=g.attributes.position.array,I=g.index.array,no=new Map(),rep=new Int32Array(p.length/3),pai=[],e=m.userData.lugar?.elements,q=e?64:64000;const raiz=x=>{while(pai[x]!==x)x=pai[x]=pai[pai[x]];return x};
  for(let i=0;i<rep.length;i++){const k=Math.round(p[i*3]*q)+','+Math.round(p[i*3+1]*q)+','+Math.round(p[i*3+2]*q);let n=no.get(k);if(n===undefined){n=pai.length;pai.push(n);no.set(k,n)}rep[i]=n}
  for(let i=0;i<I.length;i+=3)for(const j of [1,2])pai[raiz(rep[I[i+j]])]=raiz(rep[I[i]]);
  const c=new Map(),w=new V();for(let i=0;i<I.length;i+=3){const k=raiz(rep[I[i]]);let u=c.get(k);if(!u)c.set(k,u={caixa:new T.Box3(),tri:new Map([[m,[]]])});u.tri.get(m).push(i);for(let j=0;j<3;j++){w.fromArray(p,I[i+j]*3);if(e)w.applyMatrix4(m.userData.lugar);u.caixa.expandByPoint(w)}}return [...c.values()]}
/* os parafusos de uma peça, ou null se é um só */
function unidades(id){const P=pecaDe.get(id);if(!PARAFUSO.test(P.original||P.nome))return null;const ms=Object.keys(P.malhas).map(n=>malhas.get(n)).filter(Boolean),d=divide.get(id);if(d&&d.ms.length===ms.length&&d.ms.every((m,i)=>m===ms[i]))return d.l;
  const l=ms.flatMap(pedacos);/* cabeça, haste e arruela do mesmo parafuso se encostam */for(let mudou=true;mudou;){mudou=false;for(let i=0;i<l.length;i++)for(let j=l.length-1;j>i;j--)if(l[i].caixa.clone().expandByScalar(.0003).intersectsBox(l[j].caixa)){l[i].caixa.union(l[j].caixa);for(const [m,t] of l[j].tri)l[i].tri.set(m,(l[i].tri.get(m)||[]).concat(t));l.splice(j,1);mudou=true}}
  const r=ms.length&&l.length>1&&l.length<33?l:null;divide.set(id,{ms,l:r});return r}
const corte=(m,tri)=>{const g=m.userData.inteira||m.geometry,I=g.index.array,n=new T.BufferGeometry();for(const k in g.attributes)n.setAttribute(k,g.attributes[k]);n.setIndex(tri.flatMap(i=>[I[i],I[i+1],I[i+2]]));n.boundingSphere=g.boundingSphere;return n};
/* na moto montada, o rabicho do motor solto some: no lugar dele está o da Elétrica. curtas: malha -> [x, y, raio], em mm, do que fica */
/* recolhe: o prisioneiro gravado na malha, que esta tela já tem noutra peça: malha -> [[x, z, raio, y até onde sobe]] */
function recolhe(){for(const [n,l] of Object.entries(D.recolhe||{})){const m=malhas.get(n);if(!m||m.userData.recolhida)continue;const u=m.userData,p=m.geometry.attributes.position,w=new V(),volta=u.lugar&&u.lugar.clone().invert();u.recolhida=true;
  for(let i=0;i<p.count;i++){w.fromBufferAttribute(p,i);if(u.lugar)w.applyMatrix4(u.lugar);for(const [x,z,raio,y] of l)if(w.y*1000<y&&Math.hypot(w.x*1000+678-x,w.z*1000-z)<raio){w.y=y/1000;if(volta)w.applyMatrix4(volta);p.setXYZ(i,w.x,w.y,w.z);break}}p.needsUpdate=true}}
function encurta(){for(const [n,[x,y,raio]] of Object.entries(D.curtas||{})){const m=malhas.get(n);if(!m)continue;const u=m.userData;if(!u.curta){u.toda=m.geometry;const p=u.toda.attributes.position,I=u.toda.index.array,w=new V(),t=[];for(let i=0;i<I.length;i+=3){let longe=0;for(let j=0;j<3;j++){w.fromBufferAttribute(p,I[i+j]);if(u.lugar)w.applyMatrix4(u.lugar);if(Math.hypot(w.x*1000+678-x,w.y*1000-y)>raio)longe++}if(!longe)t.push(i)}u.curta=corte(m,t)}m.geometry=est.sis?u.toda:u.curta}}
/* tira da malha os parafusos que já saíram */
function prepara2(){for(const p of parafusos){const M=meias.get(p.id);if(!M&&!Object.keys(p.malhas).some(n=>malhas.get(n)?.userData.inteira))continue;const us=M&&unidades(p.id);
  for(const n in p.malhas){const m=malhas.get(n);if(!m)continue;const chave=us?[...M].sort().join():'';if((m.userData.tirados||'')===chave)continue;m.userData.inteira||=m.geometry;m.userData.tirados=chave;if(m.geometry!==m.userData.inteira)m.geometry.setIndex(null);
    m.geometry=us?corte(m,us.flatMap((u,i)=>M.has(i)?[]:u.tri.get(m)||[])):m.userData.inteira}}}
const VERM=veste(new T.MeshPhysicalMaterial({color:'#e3141c',metalness:.15,roughness:.42,emissive:'#d1191f',emissiveIntensity:.38,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),era=new Map(),capas=[];let escolha=null,saindo=null;
function despinta(){for(const [m,x] of era)m.material=x;era.clear();for(const c of capas.splice(0))c.parent.remove(c)}
/* itens: [{id,u}], u = número do parafuso, ou nada para a peça inteira */
function pinta(itens=escolha?[escolha]:[]){despinta();for(const {id,u} of itens){const us=u!==undefined&&unidades(id);
    if(us)for(const [m,t] of us[u]?.tri||[]){if(!m.visible)continue;const c=new T.Mesh(corte(m,t),VERM);c.matrixAutoUpdate=false;c.matrix.copy(m.userData.lugar||m.matrix);c.layers.set(0);m.parent.add(c);c.updateMatrixWorld(true);capas.push(c)}
    else for(const n of [...Object.keys(pecaDe.get(id).malhas),.../* a moto por fora mostra a casca do motor no lugar da peça */(cascas.get(id)||[])]){const m=malhas.get(n);if(m?.visible&&!era.has(m)){era.set(m,m.material);m.material=VERM}}}pede=true}
function marca(x){escolha=x;pinta()}
/* o vermelho apaga em 180 ms, e só então a peça sai de vez */
function some180(itens,fim){if(saindo)saindo.fim();escolha=null;if(calmo.matches)return fim();pinta(itens);VERM.transparent=true;VERM.depthWrite=false;VERM.needsUpdate=true;
  for(const [m] of era)m.castShadow=false;const l=[...era.keys()];
  const acaba=()=>{saindo=null;VERM.transparent=false;VERM.depthWrite=true;VERM.opacity=1;VERM.needsUpdate=true;for(const m of l)m.castShadow=true;fim()};saindo={t:0,fim:acaba}}
/* que peça ou parafuso está debaixo do dedo. No toque, o parafuso à vista mais perto do dedo vale mais que a peça grande atrás dele */
function acertaUma(px,py,dedo){const r=tela.getBoundingClientRect(),l=[...malhas.values()].filter(m=>m.visible),idDe=n=>est.sis?donos.get(n)?.find(p=>p.sis===est.sis)?.id:dono.get(n);
  const de=(x,y,semParaf)=>{raio.setFromCamera(new T.Vector2(x/r.width*2-1,1-y/r.height*2),cam);const h=raio.intersectObjects(l,false).find(h=>{const id=idDe(h.object.name);return id&&!(semParaf&&ehParaf(id))});if(!h)return null;const id=idDe(h.object.name),us=unidades(id);if(!us)return {id};
    const v=h.face.a,I=(h.object.userData.inteira||h.object.geometry).index.array,u=us.findIndex(u=>u.tri.get(h.object)?.some(t=>I[t]===v||I[t+1]===v||I[t+2]===v));return u<0?{id}:{id,u}};
  /* tamanho da cabeça na tela: o lado do meio da caixa do parafuso. Com menos de 8 px, o dedo não acerta de propósito, e vale a peça debaixo dele */
  const miudo=(id,u)=>{const us=unidades(id),c=u!==undefined&&us?us[u].caixa:new T.Box3();if(c.isEmpty())for(const n in pecaDe.get(id).malhas){const m=malhas.get(n);if(m)c.expandByObject(m)}const s=c.getSize(new V()).toArray().sort((a,b)=>a-b)[1],d=c.getCenter(new V()).distanceTo(cam.position);return s/d*r.height/2/Math.tan(cam.fov*Math.PI/360)<8},ehParaf=id=>PARAFUSO.test(pecaDe.get(id).original||pecaDe.get(id).nome);
  const x=px-r.left,y=py-r.top;let direto=de(x,y);if(dedo&&direto&&ehParaf(direto.id)&&miudo(direto.id,direto.u))direto=de(x,y,true)||direto;if(!dedo||direto&&ehParaf(direto.id))return direto;
  const perto=[],w=new V(),ve=(c,id,u)=>{c.getCenter(w).project(cam);const X=(w.x+1)/2*r.width,Y=(1-w.y)/2*r.height,d=Math.hypot(X-x,Y-y);if(d<14&&!miudo(id,u))perto.push({X,Y,d,id,u})},vis=new Set(l.map(m=>m.name));
  for(const p of parafusos){if(oculta(Object.keys(p.malhas)[0])||!Object.keys(p.malhas).some(n=>vis.has(n)))continue;const us=unidades(p.id);if(us)us.forEach((u,i)=>{if(!meias.get(p.id)?.has(i))ve(u.caixa,p.id,i)});else{const c=new T.Box3();for(const n in p.malhas){const m=malhas.get(n);if(m)c.expandByObject(m)}ve(c,p.id)}}
  for(const q of perto.sort((a,b)=>a.d-b.d).slice(0,3)){const h=de(q.X,q.Y);if(h&&h.id===q.id&&h.u===q.u)return h}return direto}
function acerta(px,py){const r=tela.getBoundingClientRect(),S=est.sis,l=[...malhas.values()].filter(m=>m.visible&&(!S||m.userData.doSis)),G=est.grupo&&new Set(est.grupo);
  /* o dedo é grosso: se o ponto exato não pega nada, tenta em volta */
  for(const [dx,dy] of S?[[0,0],[8,0],[-8,0],[0,8],[0,-8],[14,14],[-14,14],[14,-14],[-14,-14]]:[[0,0]]){raio.setFromCamera(new T.Vector2((px-r.left+dx)/r.width*2-1,1-(py-r.top+dy)/r.height*2),cam);const h=raio.intersectObjects(G?l.filter(m=>m.userData.cor):l,false)[0];if(!h)continue;const n=h.object.name;return S?donos.get(n).find(p=>p.sis===S)?.id:dono.get(n)}return null}
let desce=null;tela.addEventListener('pointerdown',e=>desce=e.isPrimary?[e.clientX,e.clientY]:null);tela.addEventListener('pointerup',e=>{if(!desce||Math.hypot(e.clientX-desce[0],e.clientY-desce[1])>6)return;desce=null;if(est.modo)return aoTocar(acertaUma(e.clientX,e.clientY,e.pointerType==='touch'),true);aoTocar(acerta(e.clientX,e.clientY))});
orb.addEventListener('change',()=>pede=true);orb.addEventListener('start',()=>anda=null);
/* onde uma peça está na tela: alguns pontos dela */
const v=new V();
function naTela(id){const W=palco.clientWidth,H=palco.clientHeight,k=suave(est.abre);return pontos(Object.keys(pecaDe.get(id).malhas).map(n=>malhas.get(n)).filter(m=>m?.visible),k).map(p=>{v.copy(p).project(cam);return {x:(v.x+1)/2*W,y:(1-v.y)/2*H}})}

/* ---------- Desenho: primeiro o resto da moto em branco transparente (só a face da frente, sem embolar), e por cima o que está em cor ---------- */
const FUNDO=new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:2});
const VIDRO=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{k:{value:1}},vertexShader:'varying vec3 n;varying vec3 o;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;o=-p.xyz;gl_Position=projectionMatrix*p;}',fragmentShader:'uniform float k;varying vec3 n;varying vec3 o;void main(){float f=1.-abs(dot(normalize(n),normalize(o)));gl_FragColor=vec4(mix(vec3(.93,.94,.95),vec3(.55,.58,.61),f*f),k*(.08+.42*f*f));}'});
for(const o of cena.children)if(o.isLight||o.target)o.layers.enableAll();
function desenha(){render.shadowMap.needsUpdate=sombra;sombra=false;render.clear();
  if(est.sis){/* aberto, some o resto da moto; com uma peça escolhida, ficam as vizinhas apagadas */const forca=Math.max(0,1-est.abre*2.2),guarda=[];for(const m of malhas.values())if(m.visible&&!m.userData.cor&&!m.userData.doSis&&!forca){m.visible=false;guarda.push(m)}
    if(forca||est.peca||est.grupo){VIDRO.uniforms.k.value=forca||1;cam.layers.set(1);const faz=render.shadowMap.needsUpdate;render.shadowMap.needsUpdate=false;for(const m of [FUNDO,VIDRO]){cena.overrideMaterial=m;render.render(cena,cam)}cena.overrideMaterial=null;render.shadowMap.needsUpdate=faz;render.clearDepth()}
    for(const m of guarda)m.visible=true}
  cam.layers.set(0);render.render(cena,cam)}
render.domElement.addEventListener('webglcontextrestored',()=>sombra=pede=true);
let antes=0;
function quadro(t){requestAnimationFrame(quadro);const dt=Math.min(.05,(t-antes)/1000||0);antes=t;let mexe=false;
  if(anda){anda.t=Math.min(1,anda.t+dt/.7);const k=1-(1-anda.t)**3,r=anda.p0.clone().normalize().lerp(anda.p1.clone().normalize(),k);if(r.length()<.05)r.set(.1,.1,1);const a=anda.p0.length(),b=anda.p1.length();orb.target.lerpVectors(anda.c0,anda.c1,k);cam.position.copy(orb.target).add(r.normalize().multiplyScalar(a+(b-a)*k));if(anda.t===1)anda=null;mexe=true}
  if(saindo){saindo.t+=dt/.18;VERM.opacity=Math.max(0,1-saindo.t);mexe=true;if(saindo.t>=1)saindo.fim()}
  if(orb.update())mexe=true;
  if((mexe||pede)&&palco.clientWidth&&malhas.size){pede=false;quieto=0;const d=cam.position.distanceTo(orb.target);cam.near=Math.max(.01,d*.03);cam.far=d*4+6;cam.updateProjectionMatrix();cam.updateMatrixWorld();desenha();aoMexer(false)}else if(quieto<4&&++quieto===4)aoMexer(true)}
let larga=0;new ResizeObserver(()=>{const W=palco.clientWidth,H=palco.clientHeight;if(!W||!H)return;render.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();if(Math.abs(W-larga)>2)enquadra({rapido:true});larga=W;pede=true}).observe(palco);
requestAnimationFrame(quadro);
return {pronta,precisa,tem,est,ocultas,meias,oculta,unidades,marca,some:some180,doMotor:doMotorMesmo,get escolha(){return escolha},malhas,render,cam,orb,cena,get parado(){return !anda&&!pede},
  mostra(sis,peca,grupo,modo=false){if(est.sis!==sis||modo){est.abre=0}est.modo=modo;if(!modo)escolha=null;est.sis=sis;est.peca=peca;est.grupo=peca?null:grupo||null;poe()},refaz:poe,abre,enquadra,naTela,acerta,foto(){desenha()}}};
