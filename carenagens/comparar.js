/* Comparar duas motos: um 3D só, dividido em dois. As duas são desenhadas pelo mesmo abreMoto da página da moto (carenagens.js), com o mesmo desenhador, a mesma câmera e a mesma escala.
   Dois 3Ds separados gastariam o dobro da memória do celular */
window.comparar3D=(tela,lados,op)=>{'use strict';const {moto,avisa,muda}=op;
const T=window.THREE,render=new T.WebGLRenderer({canvas:tela,antialias:true,alpha:true});render.setPixelRatio(Math.min(devicePixelRatio||1,2));render.autoClear=false;render.setScissorTest(true);
const VISTAS={direita:[0,.06,1],esquerda:[0,.06,-1],frente:[1,.08,0],traseira:[-1,.14,0],tres:[.72,.3,.8]},parado=matchMedia('(prefers-reduced-motion:reduce)');
/* A câmera de quem arrasta gira em volta do zero. Cada moto soma o ponto que ela está mostrando: o meio dela, ou a peça escolhida */
const mao=new T.PerspectiveCamera(26,1,.05,60),orb=new T.OrbitControls(mao,tela);Object.assign(orb,{enableDamping:true,dampingFactor:.09,enablePan:false,minDistance:1,maxDistance:9,maxPolarAngle:1.62});mao.position.set(...VISTAS.tres).multiplyScalar(5);
const motos=[],olha=[new T.Vector3(0,.55,0),new T.Vector3(0,.55,0)];let caixas=[],pede=true,anda=null,W=0,H=0,peca=null,emPe=false;
const pronta=i=>motos[i]?.itens.length;
function centros(ids){const c=[0,1].map(i=>{if(!pronta(i))return olha[i].clone();const ms=ids?motos[i].itens.filter(p=>ids===p.id).flatMap(p=>p.ms):motos[i].tudo();return motos[i].caixa(ms.length?ms:motos[i].tudo()).getCenter(new T.Vector3())});
  /* o chão das duas fica na mesma altura */
  if(!ids&&pronta(0)&&pronta(1))c[0].y=c[1].y=(c[0].y+c[1].y)/2;return c}
/* A maior das duas manda na distância, para a escala ser a mesma */
function vai(c,dir,folga=1.05,rapido){const d=(dir?new T.Vector3(...dir):mao.position.clone()).normalize();let k=0;for(const i of [0,1])if(pronta(i))k=Math.max(k,motos[i].distancia(motos[i].tudo(),c[i],d));if(k)leva(c,d.multiplyScalar(k*folga),rapido)}
function leva(c,p,rapido){if(rapido||parado.matches){mao.position.copy(p);c.forEach((x,i)=>olha[i].copy(x));anda=null}else anda={t:0,p0:mao.position.clone(),p1:p,c0:olha.map(x=>x.clone()),c1:c};pede=true}
function vista(nome){peca=null;vai(centros(),VISTAS[nome])}
/* Aproxima as duas da mesma peça, pelo lado em que ela fica */
function aproxima(id){peca=id;const c=centros(id),lado=[0,1].flatMap(i=>pronta(i)?motos[i].itens.filter(p=>p.id===id):[]);if(!lado.length)return;
  const m=c[[0,1].find(i=>pronta(i)&&motos[i].itens.some(p=>p.id===id))],d=new T.Vector3(m.x>.25?.8:m.x<-.25?-.75:.35,.3,.85).normalize();
  let k=0;for(const i of [0,1])if(pronta(i)){const ms=motos[i].itens.filter(p=>p.id===id).flatMap(p=>p.ms);if(ms.length)k=Math.max(k,motos[i].distancia(ms,c[i],d))}
  leva(c,d.multiplyScalar(Math.min(5.5,Math.max(1.9,k*1.5))))}
function escolhe(id,ladoDaPeca,perto){for(const m of motos)m?.escolhe(id?m.itens.find(p=>p.id===id&&(!ladoDaPeca||p.lado===ladoDaPeca))||m.itens.find(p=>p.id===id)||null:null);if(perto&&id)aproxima(id);else if(!id&&peca)vista('tres');pede=true}
function abre(i,id){return motos[i].troca(id).then(()=>{vai(centros(),null,1.05,true);pede=true;muda?.(i)})}
/* A primeira moto aparece sozinha; a segunda abre em seguida, com o estúdio de luz já pronto */
const comeco=(async()=>{for(const i of [0,1]){motos[i]=abreMoto({raiz:lados[i],render,luz:motos[0]?.cena.environment,moto:moto[i]});await motos[i].pronta;vai(centros(),VISTAS.tres,1.05,true);pede=true;muda?.(i);await new Promise(ok=>setTimeout(ok,60))}})();
function tamanho(){const w=tela.clientWidth,h=tela.clientHeight;if(!w||!h||w===W&&h===H)return;W=w;H=h;render.setSize(w,h,false);emPe=h>w*.85;
  caixas=emPe?[[0,h/2,w,h/2],[0,0,w,h/2]]:[[0,0,w/2,h],[w/2,0,w/2,h]];ajusta();if(pronta(0))vai(centros(),null,1.05,true);pede=true}
function ajusta(){motos.forEach((m,i)=>{if(!m)return;const a=caixas[i][2]/caixas[i][3];if(m.cam.aspect!==a){m.cam.aspect=a;m.cam.updateProjectionMatrix()}})}
new ResizeObserver(tamanho).observe(tela);
let desce=null;tela.addEventListener('pointerdown',e=>desce=e.isPrimary?[e.clientX,e.clientY]:null);
tela.addEventListener('pointerup',e=>{if(!desce||Math.hypot(e.clientX-desce[0],e.clientY-desce[1])>7)return;const r=tela.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,i=+(emPe?y>H/2:x>W/2),[a,b,l,h]=caixas[i];
  if(!pronta(i))return;const p=motos[i].acerta((x-a)/l*2-1,1-(y-(H-b-h))/h*2);avisa?.(p&&{id:p.id,lado:p.lado,moto:i})});
orb.addEventListener('change',()=>pede=true);orb.addEventListener('start',()=>anda=null);
function desenha(){ajusta();render.setScissorTest(false);render.clear();render.setScissorTest(true);
  motos.forEach((m,i)=>{if(!pronta(i))return;m.cam.position.copy(mao.position).add(olha[i]);m.orb.target.copy(olha[i]);render.setViewport(...caixas[i]);render.setScissor(...caixas[i]);m.desenha()})}
let ant=0;function quadro(t){requestAnimationFrame(quadro);const dt=Math.min(.05,(t-ant)/1000);ant=t;
  if(anda){anda.t=Math.min(1,anda.t+dt/.6);const k=anda.t,s=k*k*(3-2*k),r=anda.p0.clone().normalize().lerp(anda.p1.clone().normalize(),s);if(r.length()<.05)r.set(.1,.1,1);mao.position.copy(r.normalize().multiplyScalar(anda.p0.length()+(anda.p1.length()-anda.p0.length())*s));olha.forEach((o,i)=>o.lerpVectors(anda.c0[i],anda.c1[i],s));if(k>=1)anda=null;pede=true}
  orb.update();if(pede&&W){pede=false;desenha()}}
requestAnimationFrame(quadro);
return {motos,vista,escolhe,abre,desenha,comeco,render,destaca(ids){motos.forEach(m=>m?.destaca(ids));pede=true},repinta(){pede=true},get emPe(){return emPe}}};
