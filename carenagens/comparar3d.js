/* O 3D de comparar: um só, dividido em dois, lado a lado ou, no celular em pé, uma moto em cima da outra. As duas motos são montadas pelo mesmo abreMoto da página da moto (carenagens.js), com o mesmo desenhador, a mesma câmera e a mesma escala.
   Dois 3Ds separados gastariam o dobro da memória do celular.
   op: motos e cores (os ids das duas), espera(i,como) com 'carregando', 'pronta' ou 'falhou', toca({id,lado}) e girou() */
window.comparar3D=(tela,op)=>{'use strict';
const T=window.THREE,render=new T.WebGLRenderer({canvas:tela,antialias:true,alpha:true});render.setPixelRatio(Math.min(devicePixelRatio||1,2));render.autoClear=false;
const VISTAS={direita:[0,.06,1],esquerda:[0,.06,-1],frente:[1,.08,0],traseira:[-1,.14,0],tres:[.72,.3,.8]},FOLGA=1.1,empilha=matchMedia('(max-width:559px)'),parado=matchMedia('(prefers-reduced-motion:reduce)');
/* A câmera de quem arrasta gira em volta do zero. Cada moto soma o ponto que ela está mostrando: o meio dela, ou a peça escolhida */
const mao=new T.PerspectiveCamera(26,1,.05,60),orb=new T.OrbitControls(mao,tela);Object.assign(orb,{enableDamping:true,dampingFactor:.09,enablePan:false,minDistance:1,maxDistance:14,maxPolarAngle:1.62});mao.position.set(...VISTAS.tres).multiplyScalar(5);
const motos=[],quer=[...op.motos],montada=[false,false],olha=[new T.Vector3(0,.55,0),new T.Vector3(0,.55,0)];let cor=op.cores,peca=null,lado='',cinza=null,W=0,H=0,pede=true,anda=null;
const prontas=()=>[0,1].filter(i=>montada[i]);
/* As partes que carenagens.js espera encontrar na página. Aqui ninguém as vê: os botões são os desta tela */
function bastidor(){const d=document.createElement('div');d.innerHTML='<canvas id="tela"></canvas><div id="palco"><div id="etiqueta"><svg><line/><circle/></svg><span></span></div><p id="espera"></p></div><div id="cores"></div><div id="cor-anos"></div><div id="vistas"></div><button id="so"></button><button id="abrir"></button><aside><section id="ficha"></section><nav id="lista"></nav></aside>';return d}

/* ---------- Enquadramento ---------- */
const daPeca=i=>{const l=motos[i].itens.filter(p=>p.id===peca);return l.find(p=>p.lado===lado)||l[0]};
const meio=(i,ms)=>motos[i].caixa(ms).getCenter(new T.Vector3());
/* Leva a câmera e o ponto de cada moto. A que precisa de mais distância manda, para a escala ser a mesma nas duas */
function vai(dir,rapido){const l=prontas(),c=olha.map(o=>o.clone());if(!l.length)return;let k=0,d;
  const com=peca?l.filter(i=>daPeca(i)?.ms.length):[];
  if(com.length){for(const i of com)c[i]=meio(i,daPeca(i).ms);
    for(const i of [0,1])if(!com.includes(i))c[i]=c[com[0]].clone(); // na moto que não tem a peça, o mesmo lugar
    const m=c[com[0]],s=daPeca(com[0]).lado==='e'?-1:1;d=dir||new T.Vector3(m.x>.35?.9:m.x<-.35?-.7:.35,.3,.85*s).normalize();for(const i of com)k=Math.max(k,motos[i].distancia(daPeca(i).ms,c[i],d));k=Math.min(6,Math.max(1.9,k*1.5))}
  else{for(const i of l)c[i]=meio(i,motos[i].tudo());if(l.length>1)c[0].y=c[1].y=(c[0].y+c[1].y)/2; // o chão das duas na mesma altura
    d=dir||mao.position.clone().normalize();for(const i of l)k=Math.max(k,motos[i].distancia(motos[i].tudo(),c[i],d));k*=empilha.matches?1.03:FOLGA}
  const p=d.clone().multiplyScalar(k);if(rapido||parado.matches){mao.position.copy(p);olha.forEach((o,i)=>o.copy(c[i]));anda=null}else anda={t:0,p0:mao.position.clone(),p1:p,c0:olha.map(o=>o.clone()),c1:c};pede=true}
const direcao=nome=>new T.Vector3(...VISTAS[nome]).normalize();

/* ---------- As duas motos ---------- */
function marca(i){const it=peca?daPeca(i):null;motos[i].escolhe(it||null);motos[i].destaca(cinza)}
async function troca(i,id){quer[i]=id;montada[i]=false;op.espera(i,'carregando');pede=true;if(!motos[i])return; // ainda na fila do começo
  await motos[i].troca(id);chegou(i,id)}
function chegou(i,id){if(quer[i]!==id)return;const m=motos[i];if(m.id!==id||!m.itens.length||!window.CARENAGENS?.[id]){op.espera(i,'falhou');return}
  /* a moto montada não precisa mais do arquivo de 6 MB; se voltar, ele vem do guardado do navegador */
  delete window.CARENAGENS[id];m.pinta(cor[i]);montada[i]=true;lente(i);const primeira=prontas().length===1;marca(i);op.espera(i,'pronta');vai(primeira?peca?null:direcao('tres'):peca?mao.position.clone().normalize():null,true)}
(async()=>{for(const i of [0,1]){const id=quer[i];motos[i]=abreMoto({raiz:bastidor(),render,luz:motos[0]?.cena.environment,moto:id,soContorno:true});await motos[i].pronta;chegou(i,id);
  await new Promise(ok=>setTimeout(ok,60))}})(); // a primeira aparece antes de a segunda começar

/* ---------- Dedo ---------- */
let desce=null;tela.addEventListener('pointerdown',e=>desce=e.isPrimary?[e.clientX,e.clientY]:null);
tela.addEventListener('pointerup',e=>{if(!desce||Math.hypot(e.clientX-desce[0],e.clientY-desce[1])>7)return;const r=tela.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height,i=+((empilha.matches?y:x)>.5);if(!montada[i])return;
  /* o lugar do dedo dentro do quadro daquela moto */const [u,w]=empilha.matches?[x,y*2-i]:[x*2-i,y],p=motos[i].acerta(u*2-1,1-w*2);op.toca(p&&{id:p.id,lado:p.lado})});
/* cada moto refaz a sua luz e a sua sombra (carenagens.js); a luz é uma só, a da primeira */
tela.addEventListener('webglcontextrestored',()=>{if(motos[1])motos[1].cena.environment=motos[0].cena.environment;pede=true});
orb.addEventListener('change',()=>pede=true);orb.addEventListener('start',()=>anda=null);
let longe=mao.position.clone();tela.addEventListener('pointermove',e=>{if(e.buttons&&mao.position.distanceTo(longe)>.05){longe.copy(mao.position);op.girou()}});

/* ---------- Desenho ---------- */
new ResizeObserver(()=>{const w=tela.clientWidth,h=tela.clientHeight;if(!w||!h)return;W=w;H=h;render.setSize(w,h,false);for(const i of prontas())lente(i);vai(peca?mao.position.clone().normalize():null,true);pede=true}).observe(tela);
const lente=i=>{const c=motos[i].cam,a=empilha.matches?W/(H/2):W/2/H;if(W&&c.aspect!==a){c.aspect=a;c.updateProjectionMatrix()}};
function desenha(){render.setScissorTest(false);render.clear();render.setScissorTest(true);
  for(const i of prontas()){const m=motos[i],caixa=empilha.matches?[0,(1-i)*H/2,W,H/2]:[i*W/2,0,W/2,H];lente(i);m.cam.position.copy(mao.position).add(olha[i]);m.orb.target.copy(olha[i]);render.setViewport(...caixa);render.setScissor(...caixa);m.desenha()}}
let ant=0;function quadro(t){requestAnimationFrame(quadro);const dt=Math.min(.05,(t-ant)/1000);ant=t;
  if(anda){anda.t=Math.min(1,anda.t+dt/.6);const k=anda.t,s=k*k*(3-2*k),de=anda.p0.length(),r=anda.p0.clone().normalize().lerp(anda.p1.clone().normalize(),s);if(r.length()<.05)r.set(.1,.1,1);
    mao.position.copy(r.normalize().multiplyScalar(de+(anda.p1.length()-de)*s));olha.forEach((o,i)=>o.lerpVectors(anda.c0[i],anda.c1[i],s));if(k>=1)anda=null;pede=true}
  orb.update();if(pede&&W){pede=false;desenha()}}
requestAnimationFrame(quadro);
return {troca,cores(c){cor=c;for(const i of prontas())motos[i].pinta(c[i]);pede=true},
  vista(nome){vai(direcao(nome))},
  /* a mesma peça nas duas, bem de perto; sem peça, volta para a moto inteira */
  escolhe(id,l){const tinha=peca;peca=id||null;lado=l||'d';prontas().forEach(marca);if(peca||tinha)vai(peca?null:direcao('tres'));pede=true},
  destaca(ids){cinza=ids;for(const i of prontas())motos[i].destaca(ids);pede=true},get parado(){return !anda&&!pede&&montada[0]&&montada[1]},motos}};
