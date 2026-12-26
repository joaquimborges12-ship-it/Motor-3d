/* A vista "Queima" de Ligar o motor: jato de gasolina, mistura, faísca, chama e gases, por cima do cilindro em corte.
   Tudo sai do ângulo do virabrequim (0 a 720), sem guardar nada: serve parado, em câmera lenta e de trás para a frente. */
window.criaQueima=function(app){
'use strict';
const {T,motor,MOTO,DIM,TAB,le,limita,mod,alturaPino,ct,st,cam,tela,borboleta}=app;
const C=MOTO.queima;if(!C)return null;
const grupo=new T.Group();motor.add(grupo);grupo.visible=false;
const suave=(a,b,x)=>{x=limita((x-a)/(b-a),0,1);return x*x*(3-2*x)};
// Quando cada válvula sai da sede, direto das curvas do motor.
const janela=(t,meio)=>{let a=meio,b=meio;while(le(t,a)>.25)a--;while(le(t,b)>.25)b++;return[a,b]};
const ADM=janela('LA',110),ESC=janela('LE',610);
// Do quadro do cilindro (y, z) para o do motor.
const pt=(y,z)=>[ct*y-st*z,st*y+ct*z],volta=(y,z)=>[ct*y+st*z,-st*y+ct*z];
const VELA=volta(C.vela[1],C.vela[2]),b=DIM.BORE/2;

/* ---------- Câmara: um corte pintado por conta própria ---------- */
const N=32,cg=new T.BufferGeometry(),cv=new Float32Array((N+4)*3),cu=new Float32Array((N+4)*2),ix=[];for(let i=1;i<N+3;i++)ix.push(0,i,i+1);
cg.setAttribute('position',new T.BufferAttribute(cv,3));cg.setAttribute('q',new T.BufferAttribute(cu,2));cg.setIndex(ix);
const U={vela:{value:new T.Vector2(...VELA)},raio:{value:0},calor:{value:0},mist:{value:0},fum:{value:0},t:{value:0},aperto:{value:0},real:{value:0}};
const camara=new T.Mesh(cg,new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:T.DoubleSide,toneMapped:false,
  vertexShader:'attribute vec2 q;varying vec2 p;void main(){p=q;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 p;uniform vec2 vela;uniform float raio,calor,mist,fum,t,aperto,real;
float h(vec2 a){return fract(sin(dot(a,vec2(127.1,311.7)))*43758.5);}
float r(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float n(vec2 a){return r(a)*.55+r(a*2.1+7.)*.3+r(a*4.3+3.)*.15;}
void main(){
  vec2 d=p-vela;float ang=atan(d.y,d.x),dist=length(d);
  float g=n(p*.11+vec2(t*.02,-t*.013)),g2=n(p*.2-vec2(0.,t*.03));
  vec3 cor=mix(vec3(.10,.12,.15),vec3(.30,.48,.68),mist*(.35+.75*g));          // ar com gasolina
  cor=mix(cor,vec3(.42,.42,.44),fum*(.3+.6*g));                                   // gases queimados
  float R=raio*(1.+.34*(n(vec2(ang*2.2,raio*.09+t*.01))-.5));                      // frente enrugada pela turbulência
  float dentro=1.-smoothstep(R-3.,R+.6,dist),borda=exp(-pow((dist-R)/2.6,2.))*step(.5,raio);
  float q=calor*(1.16-.62*smoothstep(0.,max(R,30.),dist)+.22*(g-.5)+.10*(g2-.5));vec3 fogo=mix(vec3(.55,.2,.1),vec3(.98,.55,.2),smoothstep(.12,.5,q));fogo=mix(fogo,vec3(1.,.84,.52),smoothstep(.45,.8,q));fogo=mix(fogo,vec3(1.,.97,.9),smoothstep(.75,1.1,q));
  cor=mix(cor,fogo,dentro*smoothstep(0.,.25,calor));cor=mix(cor,vec3(.30,.60,1.),borda*min(1.,calor*1.1));
  cor=mix(cor,vec3(1.,.62,.22),real*(.75-.5*smoothstep(10.,60.,dist)));
  gl_FragColor=vec4(cor,.88+.1*dentro*step(.1,calor));}`}));
camara.frustumCulled=false;camara.renderOrder=4;grupo.add(camara);

/* ---------- Partículas: caminho em função do ângulo ---------- */
const sorte=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const linha=l=>{const c=new T.CatmullRomCurve3(l.map(([y,z])=>new T.Vector3(0,y,z)));return u=>c.getPoint(limita(u,0,1))};
function nuvem(n){const g=new T.BufferGeometry(),K=[-1,-1,1,-1,1,1,-1,1],c=new Float32Array(n*12),k=new Float32Array(n*16),l=new Float32Array(n*8),s=new Float32Array(n*4),d=new Float32Array(n*8),ant=new Float32Array(n*2),ix=[];
  for(let i=0;i<n;i++){l.set(K,i*8);const j=i*4;ix.push(j,j+1,j+2,j,j+2,j+3)}
  const p={position:[c,3],cor:[k,4],canto:[l,2],tam:[s,1],rumo:[d,2]};for(const q in p)g.setAttribute(q,new T.BufferAttribute(...p[q]));g.setIndex(ix);
  const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{corte:{value:new T.Vector3(0,0,-1e9)}},transparent:true,depthWrite:false,depthTest:false,toneMapped:false,
    vertexShader:'uniform vec3 corte;attribute vec4 cor;attribute vec2 canto;attribute float tam;attribute vec2 rumo;varying vec4 k;varying vec2 c,l;void main(){l=position.yz+canto*tam;k=cor;c=canto;vec4 v=modelViewMatrix*vec4(position,1.);float e=length(rumo);if(e>0.){vec2 r=rumo/e;v=modelViewMatrix*vec4(position+vec3(0.,(r*canto.x*(1.+e)+vec2(-r.y,r.x)*canto.y)*tam),1.);}else if(corte.z>-1e8)v=modelViewMatrix*vec4(position+vec3(0.,canto*tam),1.);else v.xy+=canto*tam;gl_Position=projectionMatrix*v;}',
    fragmentShader:'uniform vec3 corte;varying vec4 k;varying vec2 c,l;void main(){if(dot(l,corte.xy)<corte.z)discard;float a=k.a*pow(max(0.,1.-length(c)),.8);if(a<.01)discard;gl_FragColor=vec4(k.rgb,a);}'}));
  m.frustumCulled=false;m.renderOrder=5;grupo.add(m);
  return{m,n,poe(i,y,z,t,r,g,b,a,e=0,ry=0,rz=0){const h=Math.hypot(ry,rz);for(let j=0;j<4;j++){const q=(i*4+j);d[q*2]=h?ry/h*e:0;d[q*2+1]=h?rz/h*e:0;c[q*3]=.6;c[q*3+1]=y;c[q*3+2]=z;k[q*4]=r;k[q*4+1]=g;k[q*4+2]=b;k[q*4+3]=a;s[q]=a>0?t/360:0}},pronto(){for(const q of ['position','cor','tam','rumo'])g.attributes[q].needsUpdate=true}}}
const AR=nuvem(170),GAS=nuvem(260),FUM=nuvem(240);
const entra=linha(C.entra),sai=linha(C.sai),jato=C.bico&&linha(C.bico),nevoa=C.nevoa&&linha(C.nevoa);
const vAdm=volta(...C.entra.at(-1)),vEsc=volta(...C.sai[0]);
let coroa=0;
// Um ponto qualquer dentro do cilindro, entre o cabeçote e o pistão.
/* Os números de cada instante. c = quanto do acelerador está aberto, de 0 a 1. Avanço na lenta: manual. O resto é estimado (design/queima/tecnico.md). */
const E={c:0,corta:false,f:350,dura:60,ini:0,inj:17};
function conta(rpm,c){E.c=c;E.f=360-(C.lenta+(28-C.lenta)*limita((rpm-1400)/2600,0,1));E.dura=60-15*limita((rpm-1400)/2600,0,1);
  E.inj=Math.min(400,(2+2*c+2*c*c)*rpm*.006);E.ini=725-E.inj;E.corta=!!C.bico&&c===0&&rpm>2300}
const lugar=(i,k)=>{const y=(sorte(i,k)*2-1)*(b-4),topo=DIM.ZS+Math.sqrt(Math.max(0,DIM.RS**2-y*y))-4;return[y,topo-(topo-coroa-3)*Math.pow(sorte(i,k+1),.8)]};
const contorna=(i,v,k)=>{const l=sorte(i,k)<.5?-1:1;return[v[0]+l*C.cabeca,v[1]]};   // passa por um dos lados da cabeça da válvula
function move(g){
  const a=mod(g,720);
  // Ar: entra enquanto a válvula de admissão está aberta.
  for(let i=0;i<AR.n;i++){const n=ADM[0]+(ADM[1]-ADM[0]-30)*sorte(i,1),u=(mod(a-n+360,720)-360)/70;
    if(u<0||u>1.5){AR.poe(i,0,0,0,0,0,0,0);continue}
    const j=(sorte(i,2)*2-1)*C.tubo;let y,z,ry=0,rz=0;
    if(u<1){const p=entra(u),q=entra(u+.02),l=Math.hypot(q.y-p.y,q.z-p.z)||1;y=p.y-(q.z-p.z)/l*j;z=p.z+(q.y-p.y)/l*j;ry=q.y-p.y;rz=q.z-p.z;
      const e=suave(.82,1,u);if(e){const c=pt(...contorna(i,vAdm,3));y+=(c[0]-y)*e;z+=(c[1]-z)*e}}
    else{const c=contorna(i,vAdm,3),d=lugar(i,4),e=suave(0,.5,u-1),p=pt(c[0]+(d[0]-c[0])*e,Math.max(coroa+2,c[1]+(d[1]-c[1])*e));y=p[0];z=p[1]}
    AR.poe(i,y,z,u<1?420:800,.16,.47,.84,(sorte(i,8)<.4+.6*E.c?.8:0)*suave(0,.12,u)*(1-suave(1.15,1.5,u)),u<.9?5:0,ry,rz)}
  // Gasolina: sai do bico em cone, vai até a válvula e entra com o ar.
  // Com bico, o jato pulsa e parte dele espera atrás da válvula fechada. No carburador, o ar puxa uma névoa contínua enquanto passa.
  const ini=C.bico?E.ini:0,dur=C.bico?E.inj:205,rota=C.bico?jato:nevoa,quantas=E.corta?0:C.bico?.5+.5*E.c:.65+.35*E.c;
  for(let i=0;i<GAS.n;i++){const n=ini+dur*(C.bico?sorte(i,1):.5+.5*Math.cbrt(sorte(i,1)*2-1)*.9),v=C.voo*(.8+.4*sorte(i,2)),d=mod(a-n,720),u=d/v,j=sorte(i,3)*2-1;
    const abre=mod(ADM[0]+22+70*sorte(i,5)-n,720),espera=C.bico&&abre<450?Math.max(v,abre):v,w=(d-espera)/50;
    if(w>1.3||sorte(i,9)>quantas){GAS.poe(i,0,0,0,0,0,0,0);continue}
    let al=.8,t=(C.bico?430:380)+260*sorte(i,6);const k=Math.min(u,1),p=rota(k),q=rota(k+(k>.97?-.03:.03)),l=(Math.hypot(q.y-p.y,q.z-p.z)||1)*(k>.97?-1:1),ab=j*(C.bico?Math.min(C.tubo*.95,.7+k*C.tubo*1.5*sorte(i,10)+k*2):C.tubo*(.25+.7*k));
    let y=p.y-(q.z-p.z)/l*ab,z=p.z+(q.y-p.y)/l*ab;
    if(u>1&&w<=0){y+=3*Math.sin(a*.05+i);z+=3*Math.cos(a*.043+i*2);al=.55}   // evapora no metal quente
    if(w>0){const c=contorna(i,vAdm,3),e=suave(0,.35,w),c1=pt(...c),dd=lugar(i,7),f=suave(.35,1.1,w),c2=pt(c[0]+(dd[0]-c[0])*f,Math.max(coroa+2,c[1]+(dd[1]-c[1])*f));
      y+=(c1[0]-y)*e;z+=(c1[1]-z)*e;if(f){y=c2[0];z=c2[1]}al*=1-suave(.8,1.3,w);t*=1-.35*w}
    GAS.poe(i,y,z,t,.9,.52,.02,al)}
  // Gases queimados: saem quando o escape abre. No começo saem quentes e depressa, pela pressão que sobrou.
  for(let i=0;i<FUM.n;i++){const sopro=i<FUM.n*.5,n=sopro?ESC[0]+12+30*sorte(i,1):545+165*sorte(i,1),u=mod(a-n,720)/(sopro?34:95);
    if(u>1.4){FUM.poe(i,0,0,0,0,0,0,0);continue}
    const c=contorna(i,vEsc,3);let y,z;
    if(u<.4){const d=lugar(i,4),e=suave(0,.4,u),p=pt(d[0]+(c[0]-d[0])*e,d[1]+(c[1]-d[1])*e);y=p[0];z=p[1]}
    else{const s=u-.4,p=sai(s),q=sai(s+.02),l=Math.hypot(q.y-p.y,q.z-p.z)||1,j=(sorte(i,2)*2-1)*C.tubo*.9,e=suave(0,.18,s),c1=pt(...c);y=p.y-(q.z-p.z)/l*j;z=p.z+(q.y-p.y)/l*j;y=c1[0]+(y-c1[0])*e;z=c1[1]+(z-c1[1])*e}
    const h=sopro?1-.7*u:0,dentro=suave(.25,.45,u);
    FUM.poe(i,y,z,2100+900*sorte(i,6),.40+.16*h,.385+.09*h,.38+.03*h,(sopro?.42:.3)*(.25+.75*dentro)*(!E.corta&&sorte(i,8)<.45+.55*E.c?1:0)*suave(0,.15,u)*(1-suave(1.1,1.4,u)))}
  AR.pronto();GAS.pronto();FUM.pronto()}

/* ---------- Faísca ---------- */
const RN=7,rv=new Float32Array(RN*18),raioG=new T.BufferGeometry();raioG.setAttribute('position',new T.BufferAttribute(rv,3));
const risco=new T.Mesh(raioG,new T.MeshBasicMaterial({color:0xffffff,transparent:true,depthTest:false,depthWrite:false,toneMapped:false,side:T.DoubleSide}));risco.frustumCulled=false;risco.renderOrder=8;grupo.add(risco);
function rabisca(s){let k=0,ay=0,az=-2.2;for(let i=0;i<RN;i++){const u=(i+1)/RN,y=i===RN-1?0:(sorte(i,s)-.5)*2,z=-2.2+4.4*u,w=.35;
  for(const [a,b] of [[ay-w,az],[ay+w,az],[y+w,z],[ay-w,az],[y+w,z],[y-w,z]]){const p=[C.vela[1]+ct*a-st*b,C.vela[2]+st*a+ct*b];rv[k++]=C.vela[0];rv[k++]=p[0];rv[k++]=p[1]}ay=y;az=z}
  raioG.attributes.position.needsUpdate=true}
const brilho=nuvem(2),halo=nuvem(2);brilho.m.renderOrder=7;halo.m.renderOrder=3.5;
/* ---------- Tudo no ângulo certo ---------- */
function poe(g,rpm,corrido,c){
  const a=mod(g,720);conta(rpm,c);const q=a-E.f,v=camara.geometry.attributes;let k=0,m=0;
  coroa=alturaPino(corrido?75:g)+DIM.CH;const t0=Math.asin((DIM.DECK-DIM.ZS)/DIM.RS),ponto=(y,z)=>{const p=pt(y,z);cv[k++]=-.25;cv[k++]=p[0];cv[k++]=p[1];cu[m++]=y;cu[m++]=z};
  ponto(-b,coroa);ponto(b,coroa);for(let i=0;i<=N;i++){const t=t0+(Math.PI-2*t0)*i/N;ponto(DIM.RS*Math.cos(t),DIM.ZS+DIM.RS*Math.sin(t))}ponto(-b,coroa);v.position.needsUpdate=v.q.needsUpdate=true;
  // Fração queimada (curva de Wiebe). A chama nasce na vela e o brilho some bem antes de o escape abrir.
  const x=q>0?1-Math.exp(-5*Math.pow(Math.min(q/E.dura,1.3),3)):0,fogo=q>0&&a<450&&!E.corta,forca=.78+.42*c;
  U.t.value=g;U.real.value=corrido&&!E.corta?.45+.55*c:0;
  U.raio.value=fogo&&!corrido?Math.sqrt(x)*(b*2+14):0;
  U.calor.value=fogo?forca*(1-suave(385,440,a)):0;
  U.mist.value=E.corta?0:corrido?.3:a<ADM[1]?suave(ADM[0]+30,ADM[1]-60,a)*.7:q<0?.7+.4*suave(ADM[1],E.f,a):fogo?.9*(1-x):0;
  U.fum.value=corrido?0:E.corta?0:q>0?suave(390,450,a)*(1-.75*suave(ESC[0]+30,ESC[1],a)):.2*(1-suave(0,60,a));
  const p=q/8,on=!corrido&&!E.corta&&p>=0&&p<=1;risco.visible=on;if(on){const n=Math.floor(q/1.2),s=360*(1-.4*p)*(.85+.3*sorte(n,9));brilho.poe(0,C.vela[1],C.vela[2],s*9,.35,.58,1,.5);brilho.poe(1,C.vela[1],C.vela[2],s*3.6,.85,.93,1,.9);brilho.pronto();rabisca(n)}
  for(const n of [AR,GAS,FUM]){n.m.visible=!corrido}
  // A luz da chama escapa um pouco para as peças em volta.
  const luz=corrido?U.real.value*.35:U.calor.value*Math.sqrt(x)*.36,meio=pt(0,(DIM.DECK+Math.min(coroa,DIM.DECK-6))/2);
  halo.poe(0,meio[0],meio[1],360*b*2,1,.55,.16,luz);halo.poe(1,meio[0],meio[1],360*b*1.2,1,.8,.45,luz*.6);halo.m.material.uniforms.corte.value.set(-st,ct,coroa);halo.m.visible=luz>0;halo.pronto();brilho.m.visible=on;
  borboleta(c);if(!corrido)move(g)}
/* O nome do momento, para a linha do ciclo. */
const marcos=()=>({faisca:E.f,injeta:C.bico&&!E.corta?[E.ini,725]:null,adm:ADM,esc:ESC,corta:E.corta});
return{grupo,poe,marcos}};
