/* A queima dentro do motor, na vista "Queima" de Ligar o motor e em Ver os 4 tempos: ar, gasolina, faísca, chama e gases queimados.
   Tudo é desenhado no plano do corte e sai só do ângulo do virabrequim (0 a 720): serve parado, em câmera lenta e de trás para a frente.
   Os números de cada moto ficam no bloco "queima" de moto.js: avanço da faísca na lenta (manual), ponta da vela, bico ou saída da gasolina,
   e os caminhos do ar e dos gases, em [y, z] do motor. */
window.criaQueima=function(app){
'use strict';
const {T,motor,MOTO,DIM,le,limita,mod,alturaPino,ct,st}=app,C=MOTO.queima;
const grupo=new T.Group();motor.add(grupo);grupo.visible=false;
const suave=(a,b,x)=>{x=limita((x-a)/(b-a),0,1);return x*x*(3-2*x)},mistura=(p,q,e)=>[p[0]+(q[0]-p[0])*e,p[1]+(q[1]-p[1])*e];
// Do quadro do cilindro para o do motor, e de volta. O cilindro é inclinado.
const noMotor=([y,z])=>[ct*y-st*z,st*y+ct*z],noCilindro=([y,z])=>[ct*y+st*z,-st*y+ct*z];
const RAIO=DIM.BORE/2,VELA=C.vela.slice(1);

/* ---------- Os momentos do ciclo ---------- */
// Quando cada válvula sai da sede e volta, direto das curvas do motor. Partem de um ângulo em que ela está aberta.
const janela=(curva,aberta)=>{let a=aberta,b=aberta;while(le(curva,a)>.25)a--;while(le(curva,b)>.25)b++;return[a,b]};
const ADM=janela('LA',110),ESC=janela('LE',610);
/* Graus deste instante. Só o avanço na lenta é do manual; o resto é estimativa, conferida pelo técnico.
   carga: quanto do acelerador está aberto (0 a 1). fogo: ângulo da faísca. dura: quanto a queima leva. injeta: começo e fim do jato.
   corta: sem gasolina, com o motor desligado ou com o acelerador solto em rotação alta (só na injeção). */
const FIM_JATO=725,E={carga:0,corta:false,fogo:350,dura:60,injeta:[708,FIM_JATO]};
function conta(rpm,carga,ligado){const x=limita((rpm-1400)/2600,0,1),ms=2+2*carga+2*carga*carga;
  E.carga=carga;E.fogo=360-(C.lenta+(28-C.lenta)*x);E.dura=60-15*x;
  E.injeta[0]=FIM_JATO-Math.min(400,ms*rpm*.006);E.corta=!ligado||!!C.bico&&carga===0&&rpm>2300}

/* ---------- Câmara: a área cortada entre o cabeçote e o pistão ---------- */
const ARCO=32,pontos=new Float32Array((ARCO+4)*3),planos=new Float32Array((ARCO+4)*2),leque=[];for(let i=1;i<ARCO+3;i++)leque.push(0,i,i+1);
const forma=new T.BufferGeometry();forma.setAttribute('position',new T.BufferAttribute(pontos,3));forma.setAttribute('q',new T.BufferAttribute(planos,2));forma.setIndex(leque);
const U={};for(const k of ['raio','calor','mist','fum','t','real'])U[k]={value:0};U.vela={value:new T.Vector2(...noCilindro(VELA))};
const camara=new T.Mesh(forma,new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:T.DoubleSide,toneMapped:false,
  vertexShader:'attribute vec2 q;varying vec2 p;void main(){p=q;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 p;uniform vec2 vela;uniform float raio,calor,mist,fum,t,real;
float acaso(vec2 a){return fract(sin(dot(a,vec2(127.1,311.7)))*43758.5);}
float onda(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(acaso(i),acaso(i+vec2(1,0)),f.x),mix(acaso(i+vec2(0,1)),acaso(i+vec2(1,1)),f.x),f.y);}
float nuvem(vec2 a){return onda(a)*.55+onda(a*2.1+7.)*.3+onda(a*4.3+3.)*.15;}
void main(){
  vec2 d=p-vela;float dist=length(d),grande=nuvem(p*.11+vec2(t*.02,-t*.013)),fina=nuvem(p*.2-vec2(0.,t*.03));
  // Ar com gasolina, em azul. Gases queimados, em cinza.
  vec3 cor=mix(vec3(.10,.12,.15),vec3(.30,.48,.68),mist*(.35+.75*grande));
  cor=mix(cor,vec3(.42,.42,.44),fum*(.3+.6*grande));
  // A chama: uma bola que nasce na vela, com a frente azul enrugada e o miolo claro, que fica laranja ao esfriar.
  float frente=raio*(1.+.34*(nuvem(vec2(atan(d.y,d.x)*2.2,raio*.09+t*.01))-.5));
  float dentro=1.-smoothstep(frente-3.,frente+.6,dist),borda=exp(-pow((dist-frente)/2.6,2.))*step(.5,raio);
  float q=calor*(1.16-.62*smoothstep(0.,max(frente,30.),dist)+.22*(grande-.5)+.10*(fina-.5));
  vec3 fogo=mix(vec3(.55,.2,.1),vec3(.98,.55,.2),smoothstep(.12,.5,q));
  fogo=mix(fogo,vec3(1.,.84,.52),smoothstep(.45,.8,q));fogo=mix(fogo,vec3(1.,.97,.9),smoothstep(.75,1.1,q));
  cor=mix(cor,fogo,dentro*smoothstep(0.,.25,calor));cor=mix(cor,vec3(.30,.60,1.),borda*min(1.,calor*1.1));
  // Em tempo real as queimas se juntam num brilho parado.
  cor=mix(cor,vec3(1.,.62,.22),real*(.75-.5*smoothstep(10.,60.,dist)));
  gl_FragColor=vec4(cor,.88+.1*dentro*step(.1,calor));}`}));
camara.frustumCulled=false;camara.renderOrder=4;grupo.add(camara);
let coroa=0;   // altura do topo do pistão
const ANG0=Math.asin((DIM.DECK-DIM.ZS)/DIM.RS);
function poeCamara(){let i=0;const ponto=(y,z)=>{const [a,b]=noMotor([y,z]);pontos.set([-.25,a,b],i*3);planos.set([y,z],i*2);i++};
  ponto(-RAIO,coroa);ponto(RAIO,coroa);for(let k=0;k<=ARCO;k++){const a=ANG0+(Math.PI-2*ANG0)*k/ARCO;ponto(DIM.RS*Math.cos(a),DIM.ZS+DIM.RS*Math.sin(a))}ponto(-RAIO,coroa);
  forma.attributes.position.needsUpdate=forma.attributes.q.needsUpdate=true}

/* ---------- Nuvens de pontos macios ----------
   poe(i, lugar, tamanho, cor, força, risco, rumo): risco maior que zero estica o ponto na direção do movimento. */
function criaNuvem(n,ordem){const g=new T.BufferGeometry(),dados={},indices=[];
  for(const [nome,q] of [['position',3],['cor',4],['canto',2],['tam',1],['rumo',2]]){dados[nome]=new Float32Array(n*4*q);g.setAttribute(nome,new T.BufferAttribute(dados[nome],q))}
  for(let i=0;i<n;i++){dados.canto.set([-1,-1,1,-1,1,1,-1,1],i*8);const j=i*4;indices.push(j,j+1,j+2,j,j+2,j+3)}g.setIndex(indices);
  // corte: abaixo desta linha (a coroa do pistão) nada aparece. Só o clarão usa.
  const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{corte:{value:new T.Vector3(0,0,-1e9)}},transparent:true,depthWrite:false,depthTest:false,toneMapped:false,
    vertexShader:`uniform vec3 corte;attribute vec4 cor;attribute vec2 canto,rumo;attribute float tam;varying vec4 k;varying vec2 c,lugar;
void main(){lugar=position.yz+canto*tam;k=cor;c=canto;vec4 v=modelViewMatrix*vec4(position,1.);float risco=length(rumo);
  if(risco>0.){vec2 r=rumo/risco;v=modelViewMatrix*vec4(position+vec3(0.,(r*canto.x*(1.+risco)+vec2(-r.y,r.x)*canto.y)*tam),1.);}
  else if(corte.z>-1e8)v=modelViewMatrix*vec4(position+vec3(0.,canto*tam),1.);
  else v.xy+=canto*tam;
  gl_Position=projectionMatrix*v;}`,
    fragmentShader:`uniform vec3 corte;varying vec4 k;varying vec2 c,lugar;
void main(){if(dot(lugar,corte.xy)<corte.z)discard;float a=k.a*pow(max(0.,1.-length(c)),.8);if(a<.01)discard;gl_FragColor=vec4(k.rgb,a);}`}));
  m.frustumCulled=false;m.renderOrder=ordem;grupo.add(m);
  return{m,n,
    esconde(i){dados.tam.fill(0,i*4,i*4+4)},
    poe(i,[y,z],tam,[r,g,b],forca,risco=0,rumo){const h=risco&&Math.hypot(...rumo)||1,ry=risco?rumo[0]/h*risco:0,rz=risco?rumo[1]/h*risco:0;
      for(let j=i*4;j<i*4+4;j++){dados.position[j*3]=.6;dados.position[j*3+1]=y;dados.position[j*3+2]=z;dados.cor[j*4]=r;dados.cor[j*4+1]=g;dados.cor[j*4+2]=b;dados.cor[j*4+3]=forca;
        dados.tam[j]=forca>0?tam:0;dados.rumo[j*2]=ry;dados.rumo[j*2+1]=rz}},
    pronto(){for(const q of ['position','cor','tam','rumo'])g.attributes[q].needsUpdate=true}}}

/* ---------- O caminho de cada ponto, em função do ângulo ---------- */
const sorte=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};   // sempre a mesma para o mesmo ponto
// Um caminho vira uma tabela, para não refazer a curva a cada imagem. Devolve o lugar e o rumo, com um desvio para o lado.
const PASSOS=80;
function caminho(l){const curva=new T.CatmullRomCurve3(l.map(([y,z])=>new T.Vector3(0,y,z))),tab=[...Array(PASSOS+1).keys()].map(i=>{const p=curva.getPoint(i/PASSOS);return[p.y,p.z]});
  return(u,lado=0)=>{const x=limita(u,0,1)*PASSOS,i=Math.min(PASSOS-1,Math.floor(x)),p=mistura(tab[i],tab[i+1],x-i);if(!lado)return{p,rumo:null};
    const a=tab[Math.max(0,Math.min(PASSOS-3,i-1))],b=tab[Math.min(PASSOS,Math.max(3,i+2))],rumo=[b[0]-a[0],b[1]-a[1]],h=Math.hypot(...rumo)||1;return{p:[p[0]-rumo[1]/h*lado,p[1]+rumo[0]/h*lado],rumo}}}
const entra=caminho(C.entra),sai=caminho(C.sai),jato=caminho(C.bico||C.nevoa);
const V_ADM=noCilindro(C.entra.at(-1)),V_ESC=noCilindro(C.sai[0]);   // as válvulas, no quadro do cilindro
const contorna=(i,v)=>[v[0]+(sorte(i,3)<.5?-1:1)*C.cabeca,v[1]];   // passa por um dos lados da cabeça da válvula
// Um lugar qualquer dentro do cilindro, entre o cabeçote e o pistão.
const lugar=(i,k)=>{const y=(sorte(i,k)*2-1)*(RAIO-4),topo=DIM.ZS+Math.sqrt(Math.max(0,DIM.RS**2-y*y))-4;return[y,topo-(topo-coroa-3)*Math.pow(sorte(i,k+1),.8)]};
const acimaDoPistao=([y,z])=>noMotor([y,Math.max(coroa+2,z)]);

const AR=criaNuvem(170,5),GAS=criaNuvem(260,5),FUM=criaNuvem(240,5),AZUL=[.16,.47,.84],AMBAR=[.9,.52,.02];
// Ar: entra enquanto a válvula de admissão está aberta.
function poeAr(a){for(let i=0;i<AR.n;i++){
  const nasce=ADM[0]+(ADM[1]-ADM[0]-30)*sorte(i,1),u=(mod(a-nasce+360,720)-360)/70;if(u<0||u>1.5||sorte(i,8)>=.4+.6*E.carga){AR.esconde(i);continue}
  const valvula=contorna(i,V_ADM),forca=.8*suave(0,.12,u)*(1-suave(1.15,1.5,u));
  if(u<1){const {p,rumo}=entra(u,(sorte(i,2)*2-1)*C.tubo);AR.poe(i,mistura(p,noMotor(valvula),suave(.82,1,u)),1.17,AZUL,forca,u<.9?5:0,rumo)}
  else AR.poe(i,acimaDoPistao(mistura(valvula,lugar(i,4),suave(0,.5,u-1))),2.22,AZUL,forca)}}
/* Gasolina: sai do bico em cone, vai até a válvula e entra com o ar. O jato é um pulso, e o que chega antes espera atrás da válvula fechada.
   No carburador não há pulso: o ar puxa uma névoa contínua enquanto passa. */
const INJETA=!!C.bico;
function poeGasolina(a){const ini=INJETA?E.injeta[0]:0,dura=INJETA?FIM_JATO-ini:205,quantas=E.corta?0:INJETA?.5+.5*E.carga:.65+.35*E.carga;
  for(let i=0;i<GAS.n;i++){
    const nasce=ini+dura*(INJETA?sorte(i,1):.5+.45*Math.cbrt(sorte(i,1)*2-1)),voo=C.voo*(.8+.4*sorte(i,2)),idade=mod(a-nasce,720),u=idade/voo;
    const abre=mod(ADM[0]+22+70*sorte(i,5)-nasce,720),espera=INJETA&&abre<450?Math.max(voo,abre):voo,w=(idade-espera)/50;   // w: de quando passa pela válvula em diante
    if(w>1.3||sorte(i,9)>quantas){GAS.esconde(i);continue}
    const k=Math.min(u,1),abertura=INJETA?Math.min(C.tubo*.95,.7+k*C.tubo*1.5*sorte(i,10)+k*2):C.tubo*(.25+.7*k);
    let {p}=jato(k,(sorte(i,3)*2-1)*abertura||1e-6),forca=.8,tam=((INJETA?430:380)+260*sorte(i,6))/360;
    if(u>1&&w<=0){p=[p[0]+3*Math.sin(a*.05+i),p[1]+3*Math.cos(a*.043+i*2)];forca=.55}   // evapora no metal quente
    if(w>0){const valvula=contorna(i,V_ADM),longe=suave(.35,1.1,w);
      p=longe?acimaDoPistao(mistura(valvula,lugar(i,7),longe)):mistura(p,noMotor(valvula),suave(0,.35,w));forca*=1-suave(.8,1.3,w);tam*=1-.35*w}
    GAS.poe(i,p,tam,AMBAR,forca)}}
// Gases queimados: metade sai num sopro, quente e depressa, quando o escape abre. O pistão empurra o resto.
function poeGases(a){for(let i=0;i<FUM.n;i++){
  const sopro=i<FUM.n/2,nasce=sopro?ESC[0]+12+30*sorte(i,1):545+165*sorte(i,1),u=mod(a-nasce,720)/(sopro?34:95);if(u>1.4||E.corta||sorte(i,8)>=.45+.55*E.carga){FUM.esconde(i);continue}
  const valvula=contorna(i,V_ESC),quente=sopro?1-.7*u:0;let p;
  if(u<.4)p=noMotor(mistura(lugar(i,4),valvula,suave(0,.4,u)));
  else p=mistura(noMotor(valvula),sai(u-.4,(sorte(i,2)*2-1)*C.tubo*.9||1e-6).p,suave(0,.18,u-.4));
  FUM.poe(i,p,(2100+900*sorte(i,6))/360,[.40+.16*quente,.385+.09*quente,.38+.03*quente],(sopro?.42:.3)*(.25+.75*suave(.25,.45,u))*suave(0,.15,u)*(1-suave(1.1,1.4,u)))}}

/* ---------- Faísca e clarão ---------- */
const DOBRAS=7,FOLGA=2.2,fio=new Float32Array(DOBRAS*18),fioG=new T.BufferGeometry();fioG.setAttribute('position',new T.BufferAttribute(fio,3));
const risco=new T.Mesh(fioG,new T.MeshBasicMaterial({color:0xffffff,transparent:true,depthTest:false,depthWrite:false,toneMapped:false,side:T.DoubleSide}));risco.frustumCulled=false;risco.renderOrder=8;grupo.add(risco);
const brilho=criaNuvem(2,7),clarao=criaNuvem(2,3.5);
// Um risco quebrado entre os dois eletrodos. A cada pouco mais de um grau ele muda de desenho.
function poeFaisca(passou){const p=passou/8,viva=!E.corta&&p>=0&&p<=1;risco.visible=brilho.m.visible=viva;if(!viva)return;
  const vez=Math.floor(passou/1.2),s=(1-.4*p)*(.85+.3*sorte(vez,9));brilho.poe(0,VELA,s*9,[.35,.58,1],.5);brilho.poe(1,VELA,s*3.6,[.85,.93,1],.9);brilho.pronto();
  let k=0,y0=0,z0=-FOLGA;for(let i=0;i<DOBRAS;i++){const y=i===DOBRAS-1?0:(sorte(i,vez)-.5)*2,z=-FOLGA+2*FOLGA*(i+1)/DOBRAS,w=.35;
    for(const [a,b] of [[y0-w,z0],[y0+w,z0],[y+w,z],[y0-w,z0],[y+w,z],[y-w,z]]){const q=noMotor([a,b]);fio[k++]=C.vela[0];fio[k++]=VELA[0]+q[0];fio[k++]=VELA[1]+q[1]}y0=y;z0=z}
  fioG.attributes.position.needsUpdate=true}
// A luz da chama escapa um pouco para as peças em volta.
function poeClarao(luz){clarao.m.visible=luz>0;if(!luz)return;const meio=noMotor([0,(DIM.DECK+Math.min(coroa,DIM.DECK-6))/2]);
  clarao.poe(0,meio,RAIO*2,[1,.55,.16],luz);clarao.poe(1,meio,RAIO*1.2,[1,.8,.45],luz*.6);clarao.m.material.uniforms.corte.value.set(-st,ct,coroa);clarao.pronto()}

/* ---------- Tudo no ângulo certo ----------
   corrido: o motor está rápido demais para se ver cada queima. Aí nada se move nem pisca. */
function poe(giro,{rpm,carga,corrido=false,ligado=true}){
  const a=mod(giro,720);conta(rpm,carga,ligado);coroa=alturaPino(corrido?75:giro)+DIM.CH;poeCamara();
  // Fração já queimada (curva de Wiebe). O brilho some bem antes de o escape abrir.
  const passou=a-E.fogo,x=passou>0?1-Math.exp(-5*Math.pow(Math.min(passou/E.dura,1.3),3)):0,fogo=passou>0&&a<450&&!E.corta&&!corrido;
  U.t.value=corrido?0:mod(giro,7200);U.real.value=corrido&&!E.corta?.45+.55*carga:0;
  U.raio.value=fogo?Math.sqrt(x)*(RAIO*2+14):0;U.calor.value=fogo?(.78+.42*carga)*(1-suave(385,440,a)):0;
  U.mist.value=E.corta?0:corrido?.3:a<ADM[1]?suave(ADM[0]+30,ADM[1]-60,a)*.7:passou<0?.7+.4*suave(ADM[1],E.fogo,a):fogo?.9*(1-x):0;
  U.fum.value=corrido||E.corta?0:passou>0?suave(390,450,a)*(1-.75*suave(ESC[0]+30,ESC[1],a)):.2*(1-suave(0,60,a));
  poeFaisca(corrido?-1:passou);poeClarao(corrido?U.real.value*.35:U.calor.value*Math.sqrt(x)*.36);
  const move=!corrido&&rpm>60;   // com o motor parado, nada passa
  for(const n of [AR,GAS,FUM])n.m.visible=move;
  if(move){poeAr(a);poeGasolina(a);poeGases(a);for(const n of [AR,GAS,FUM])n.pronto()}}
/* ---------- Dentro do motor em 3D, em Ligar o motor ----------
   A mesma queima, agora com volume: a chama enche a câmara entre o pistão e o cabeçote e pode ser vista de qualquer lado.
   Em cada ponto da tela o desenho anda pela câmara, de fora para dentro, somando chama, mistura e fumaça. */
const TETO=DIM.ZS+DIM.RS,vol=new T.Group();vol.visible=false;motor.add(vol);
const W={olho:{value:new T.Vector3()},vela:{value:new T.Vector3(C.vela[0],...noCilindro(VELA))},cam:{value:new T.Vector3(RAIO,DIM.DECK,DIM.ZS)},rs:{value:DIM.RS},coroa:{value:0},ceu:{value:TETO}};
for(const k of ['raio','calor','mist','fum','t','real'])W[k]={value:0};
const LADOS=40,caixa=new T.BufferGeometry(),cx=[],ci=[];
for(let i=0;i<LADOS;i++){const a=i/LADOS*2*Math.PI;cx.push(RAIO*Math.cos(a),RAIO*Math.sin(a),0,RAIO*Math.cos(a),RAIO*Math.sin(a),1);const j=2*i,k=2*((i+1)%LADOS),b=2*LADOS;ci.push(j,k,k+1,j,k+1,j+1,b,k,j,b+1,j+1,k+1)}
cx.push(0,0,0,0,0,1);caixa.setAttribute('position',new T.BufferAttribute(new Float32Array(cx),3));caixa.setIndex(ci);
const chama=new T.Mesh(caixa,new T.ShaderMaterial({uniforms:W,transparent:true,premultipliedAlpha:true,depthWrite:false,side:T.FrontSide,toneMapped:false,
  vertexShader:'uniform float coroa,ceu;varying vec3 p;void main(){p=vec3(position.xy,mix(coroa,ceu,position.z));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
  fragmentShader:`varying vec3 p;uniform vec3 olho,vela,cam;uniform float rs,coroa,ceu,raio,calor,mist,fum,t,real;
float acaso(vec3 a){return fract(sin(dot(a,vec3(127.1,311.7,74.7)))*43758.5);}
float onda(vec3 a){vec3 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);vec2 e=vec2(0,1);
  return mix(mix(mix(acaso(i),acaso(i+e.yxx),f.x),mix(acaso(i+e.xyx),acaso(i+e.yyx),f.x),f.y),mix(mix(acaso(i+e.xxy),acaso(i+e.yxy),f.x),mix(acaso(i+e.xyy),acaso(i+e.yyy),f.x),f.y),f.z);}
void main(){
  vec3 d=normalize(p-olho);float R=cam.x;
  // Onde o olhar sai do cilindro: pela parede, pelo pistão ou pelo teto.
  float a=dot(d.xy,d.xy),b=dot(p.xy,d.xy),c=dot(p.xy,p.xy)-R*R,fim=a>1e-5?(-b+sqrt(max(0.,b*b-a*c)))/a:1e3;
  if(d.z<-1e-4)fim=min(fim,(coroa-p.z)/d.z);if(d.z>1e-4)fim=min(fim,(ceu-p.z)/d.z);
  const int N=16;float passo=max(fim,0.)/float(N),ruido=acaso(vec3(gl_FragCoord.xy,1.));vec4 soma=vec4(0);
  for(int i=0;i<N;i++){vec3 q=p+d*passo*(float(i)+ruido);
    if(q.z>cam.y&&length(vec3(q.xy,q.z-cam.z))>rs)continue;   // o teto da câmara é arredondado
    float n=onda(q*.13+vec3(t*.012,-t*.01,t*.008))*.65+onda(q*.31-vec3(0.,t*.02,t*.015))*.35,dist=length(q-vela);
    float frente=raio*(1.+.5*(n-.5)),dentro=raio>.5?1.-smoothstep(frente-4.,frente+1.,dist):0.;
    float quente=calor*(1.42-.8*smoothstep(0.,max(frente,26.),dist)+.8*(n-.5));
    vec3 fogo=mix(vec3(.80,.20,.04),vec3(1.,.48,.08),smoothstep(.15,.5,quente));fogo=mix(fogo,vec3(1.,.80,.36),smoothstep(.5,.85,quente));fogo=mix(fogo,vec3(1.,.97,.86),smoothstep(.85,1.2,quente));
    float borda=dentro*smoothstep(frente-7.,frente-1.,dist)*step(.3,calor);fogo=mix(fogo,vec3(.35,.55,1.),borda*.55);
    float f=dentro*smoothstep(0.,.3,calor)*(.07+.10*n);
    // Em tempo real as queimas se juntam em um fogo que ondula devagar e não pisca.
    float r=real*(1.-smoothstep(14.,40.,dist+16.*(n-.5)))*.14;vec3 lume=mix(vec3(1.,.45,.06),vec3(1.,.93,.62),smoothstep(30.,8.,dist+22.*(n-.5)));
    float m=(1.-dentro)*mist*.006*(.4+1.2*n),g=fum*.018*(.2+1.6*n);
    float tudo=f+r+m+g,alfa=1.-exp(-tudo*passo);vec3 cor=(fogo*f+lume*r+vec3(.30,.55,.85)*m+vec3(.52,.50,.48)*g)/max(tudo,1e-5);
    soma+=(1.-soma.a)*alfa*vec4(cor,1.);if(soma.a>.98)break;}
  if(soma.a<.004)discard;gl_FragColor=soma;}`}));
// O quadro do cilindro, no lugar dele no motor.
chama.rotation.x=Math.atan2(st,ct);chama.frustumCulled=false;chama.renderOrder=4;vol.add(chama);
const volta3=new T.Matrix4();chama.onBeforeRender=(a,b,cam)=>{W.olho.value.setFromMatrixPosition(cam.matrixWorld).applyMatrix4(volta3.copy(chama.matrixWorld).invert())};

/* Gotas, ar e fumaça com volume: pontos macios, sempre de frente para quem olha, que somem atrás das peças. */
function criaPontos(n,ordem,some=true){const g=new T.BufferGeometry(),dados={},indices=[];
  for(const [nome,q] of [['position',3],['cor',4],['canto',2],['tam',1]]){dados[nome]=new Float32Array(n*4*q);g.setAttribute(nome,new T.BufferAttribute(dados[nome],q))}
  for(let i=0;i<n;i++){dados.canto.set([-1,-1,1,-1,1,1,-1,1],i*8);const j=i*4;indices.push(j,j+1,j+2,j,j+2,j+3)}g.setIndex(indices);
  const m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,depthTest:some,toneMapped:false,
    vertexShader:'attribute vec4 cor;attribute vec2 canto;attribute float tam;varying vec4 k;varying vec2 c;void main(){k=cor;c=canto;vec4 v=modelViewMatrix*vec4(position,1.);v.xy+=canto*tam*length(modelViewMatrix[0].xyz);gl_Position=projectionMatrix*v;}',
    fragmentShader:'varying vec4 k;varying vec2 c;void main(){float a=k.a*pow(max(0.,1.-length(c)),.7);if(a<.01)discard;gl_FragColor=vec4(k.rgb,a);}'}));
  m.frustumCulled=false;m.renderOrder=ordem;vol.add(m);
  return{m,n,esconde(i){dados.tam.fill(0,i*4,i*4+4)},
    poe(i,x,[y,z],tam,[r,g,b],forca){for(let j=i*4;j<i*4+4;j++){dados.position[j*3]=x;dados.position[j*3+1]=y;dados.position[j*3+2]=z;dados.cor[j*4]=r;dados.cor[j*4+1]=g;dados.cor[j*4+2]=b;dados.cor[j*4+3]=forca;dados.tam[j]=tam}},
    pronto(){for(const q of ['position','cor','tam'])g.attributes[q].needsUpdate=true}}}
const AR3=criaPontos(160,5),GAS3=criaPontos(300,5),FUM3=criaPontos(170,5),CENT=criaPontos(3,8,false);
const roda=(i,k)=>{const a=2*Math.PI*sorte(i,k);return[Math.cos(a),Math.sin(a)]};   // para que lado do tubo o ponto vai
const lugar3=(i,k)=>{const l=lugar(i,k),h=Math.sqrt(Math.max(0,(RAIO-4)**2-l[0]**2));return[(sorte(i,k+2)*2-1)*h,l]};
const volta=(i,v)=>{const [c,s]=roda(i,3);return[s*C.cabeca,[v[0]+c*C.cabeca,v[1]]]};
function poeAr3(a){for(let i=0;i<AR3.n;i++){const nasce=ADM[0]+(ADM[1]-ADM[0]-30)*sorte(i,1),u=(mod(a-nasce+360,720)-360)/70;if(u<0||u>1.5||sorte(i,8)>=.5+.5*E.carga){AR3.esconde(i);continue}
  const [c,s]=roda(i,2),r=C.tubo*Math.sqrt(sorte(i,6)),[vx,v]=volta(i,V_ADM),forca=.5*suave(0,.12,u)*(1-suave(1.1,1.5,u));
  if(u<1){const e=suave(.8,1,u);AR3.poe(i,s*r+(vx-s*r)*e,mistura(entra(u,c*r||1e-6).p,noMotor(v),e),2,AZUL,forca*1.3)}
  else{const e=suave(0,.5,u-1),[lx,l]=lugar3(i,4);AR3.poe(i,vx+(lx-vx)*e,acimaDoPistao(mistura(v,l,e)),2.4,AZUL,forca*.8)}}}
function poeGas3(a){const ini=INJETA?E.injeta[0]:0,dura=INJETA?FIM_JATO-ini:205,quantas=E.corta?0:INJETA?.55+.45*E.carga:.65+.35*E.carga;
  for(let i=0;i<GAS3.n;i++){const nasce=ini+dura*(INJETA?sorte(i,1):.5+.45*Math.cbrt(sorte(i,1)*2-1)),voo=C.voo*(.8+.4*sorte(i,2)),idade=mod(a-nasce,720),u=idade/voo;
    const abre=mod(ADM[0]+22+70*sorte(i,5)-nasce,720),espera=INJETA&&abre<450?Math.max(voo,abre):voo,w=(idade-espera)/50;if(w>1.3||sorte(i,9)>quantas){GAS3.esconde(i);continue}
    const k=Math.min(u,1),abertura=INJETA?Math.min(C.tubo*.95,.7+k*C.tubo*1.5*sorte(i,10)+k*2):C.tubo*(.25+.7*k),[c,s]=roda(i,3),r=abertura*Math.sqrt(sorte(i,11));
    let p=jato(k,c*r||1e-6).p,x=s*r,forca=.95,tam=1.1+.8*sorte(i,6);
    if(w>0){const [vx,v]=volta(i,V_ADM),longe=suave(.35,1.1,w),[lx,l]=lugar3(i,7),e=suave(0,.35,w);x+=(vx-x)*e;p=mistura(p,noMotor(v),e);if(longe){x=vx+(lx-vx)*longe;p=acimaDoPistao(mistura(v,l,longe))}forca*=1-suave(.8,1.3,w)}
    GAS3.poe(i,x,p,tam,AMBAR,forca)}}
function poeFum3(a){for(let i=0;i<FUM3.n;i++){const sopro=i<FUM3.n/2,nasce=sopro?ESC[0]+12+30*sorte(i,1):545+165*sorte(i,1),u=mod(a-nasce,720)/(sopro?34:95);if(u>1.4||E.corta||sorte(i,8)>=.5+.5*E.carga){FUM3.esconde(i);continue}
  const [vx,v]=volta(i,V_ESC),[c,s]=roda(i,2),r=C.tubo*.85*Math.sqrt(sorte(i,6)),[lx,l]=lugar3(i,4),quente=sopro?1-.7*u:0;let x,p;
  if(u<.4){const e=suave(0,.4,u);x=lx+(vx-lx)*e;p=noMotor(mistura(l,v,e))}else{const e=suave(0,.18,u-.4);x=vx+(s*r-vx)*e;p=mistura(noMotor(v),sai(u-.4,c*r||1e-6).p,e)}
  FUM3.poe(i,x,p,5+2.5*sorte(i,6),[.5+.2*quente,.48+.1*quente,.47],(sopro?.32:.22)*(.3+.7*suave(.25,.45,u))*suave(0,.15,u)*(1-suave(1.1,1.4,u)))}}
/* tempo: segundos corridos, para o fogo ondular em tempo real. Devolve o quanto a chama ilumina o pistão e as válvulas. */
function poeDentro(giro,{rpm,carga,corrido,ligado,tempo}){const a=mod(giro,720);conta(rpm,carga,ligado);coroa=alturaPino(giro)+DIM.CH;
  const passou=a-E.fogo,x=passou>0?1-Math.exp(-5*Math.pow(Math.min(passou/E.dura,1.3),3)):0,fogo=passou>0&&a<470&&!E.corta&&!corrido;
  W.coroa.value=corrido?Math.min(coroa,DIM.DECK-30):coroa;W.real.value=corrido&&!E.corta?.55+.45*carga:0;W.t.value=corrido?tempo*26:mod(giro,7200);
  W.raio.value=fogo?Math.sqrt(x)*(RAIO*2+16):0;const luz=W.calor.value=fogo?(.82+.38*carga)*(1-suave(395,465,a)):0;
  W.mist.value=E.corta||corrido?0:a<ADM[1]?suave(ADM[0]+30,ADM[1]-60,a)*.7:passou<0?.7+.5*suave(ADM[1],E.fogo,a):fogo?1-x:0;
  W.fum.value=corrido||E.corta?0:passou>0?suave(400,470,a)*(1-.8*suave(ESC[0]+30,ESC[1],a)):.2*(1-suave(0,60,a));
  const move=!corrido&&rpm>60;for(const n of [AR3,GAS3,FUM3])n.m.visible=move;if(move){poeAr3(a);poeGas3(a);poeFum3(a);for(const n of [AR3,GAS3,FUM3])n.pronto()}
  const q=passou/9,viva=!E.corta&&!corrido&&q>=0&&q<=1;CENT.m.visible=viva;
  if(viva){const s=(1-.4*q)*(.85+.3*sorte(Math.floor(passou/1.2),9));CENT.poe(0,C.vela[0],VELA,s*15,[.30,.52,1],.55);CENT.poe(1,C.vela[0],VELA,s*6,[.75,.88,1],.95);CENT.poe(2,C.vela[0],VELA,s*2.6,[1,1,1],1);CENT.pronto()}
  return corrido?W.real.value*.35:luz*Math.sqrt(x)}
/* Para a linha do ciclo (app.js): os ângulos deste instante. */
const marcos=()=>({faisca:E.fogo,gasolina:E.corta?null:INJETA?E.injeta:[0,205],adm:ADM,esc:ESC,corta:E.corta});
return{grupo,vol,poe,poeDentro,marcos}};
