/* Os nomes das peças em volta do 3D, na injeção (injecao.js) e no carburador (alimentacao.js).
   Palco largo: duas colunas ao lado do conjunto, cada nome ligado à peça por uma linha fina.
   Palco estreito: um círculo com o número da peça na lista. */
window.criaNomes=function(app,opcoes){
'use strict';
const {T,P,S,cena,render,cam,tela,cria,parado,limita}=app,{itens,nomes,ancoras,estado,escolhe,titulo}=opcoes;
const $=id=>document.getElementById(id),SVG='http://www.w3.org/2000/svg';
const ESTREITO=620,BORDA=20,COLUNA=160,FOLGA=12,TROCA=40,RAIO=12;
const caixa=cria('div',$('cena').parentElement,null,'nomes3d'),linhas=caixa.appendChild(document.createElementNS(SVG,'svg')),tocado=cria('p',caixa,null,'nome-tocado');
linhas.setAttribute('aria-hidden','true');tocado.setAttribute('role','status');
const traco=t=>linhas.appendChild(document.createElementNS(SVG,t));
const curtos=new Map(nomes.map(n=>[n[0],n]));
/* Toda peça da lista tem nome. As de "nomes" aparecem nos modos delas; as outras, só quando escolhidas. */
const L=itens.map((x,i)=>{const [,texto,a,modos]=curtos.get(x.id)||[0,x.n.split(',')[0],null,''],b=cria('button',caixa);b.type='button';b.tabIndex=-1;b.setAttribute('aria-label',x.n);
  cria('span',b,texto,'texto-nome');cria('span',b,i+1,'numero');b.onclick=()=>escolhe(x);
  return{item:x,b,modos:modos.split(' '),ancoras:(a?[a]:[]).concat(ancoras(x)),linha:traco('line'),ponto:traco('circle'),lado:0,px:0,py:0,novo:true}});
for(const n of L)n.ponto.setAttribute('r',2.5);

const estreito=()=>tela.clientWidth<ESTREITO;
let foi=null,dito='';const v=new T.Vector3();
// O nome da peça tocada: no palco largo toma o lugar do título; no estreito fica embaixo do 3D, no lugar da dica.
function diz(t){dito=t;$('aviso').textContent=t&&!estreito()?t:titulo;tocado.textContent=estreito()?t:'';tocado.hidden=!tocado.textContent}
// Os números do celular são os da lista de peças. No caminho da gasolina, que tem os números dos passos, eles não aparecem.
const daVez=()=>{const e=estado();if(e.aba==='caminho'&&estreito())return[];return L.filter(n=>{const sel=e.item===n.item;n.a=(sel||n.modos.includes(e.modo))&&(n.mira&&n.mira.r.alvo>.01?n.mira:n.ancoras.find(a=>a.r.alvo>.01));return n.a})};
const larguraDe=l=>{let w=0;for(const n of l){n.b.hidden=false;w=Math.max(w,n.b.offsetWidth)}return w};
const cel=()=>matchMedia(MOTO.EM_PE).matches||matchMedia(MOTO.DEITADO).matches;
const alturas=()=>cel()?{alto:10,baixo:42}:({alto:$('aviso').offsetTop+$('aviso').offsetHeight+(estreito()?8:16),baixo:estreito()?66:76});
/* Espaço que sobra para o conjunto. app.js usa para afastar a câmera. */
function livre(){caixa.hidden=false;tamanho();return{...alturas(),lados:estreito()?20:BORDA+larguraDe(daVez())+44,cheio:.96}}
function tamanho(){const e=estreito();if(e===foi)return;foi=e;caixa.classList.toggle('estreito',e);$('i-lista').classList.toggle('numerada',e);for(const n of L){n.novo=true;n.lado=0}diz(dito)}

/* ---------- Para onde cada nome aponta ----------
   O centro de uma peça pode cair no vazio ou atrás de outra. Por isso a vista de chegada é desenhada uma vez, pequena, com uma cor lisa
   para cada malha, e cada nome aponta para o ponto da peça dele que se vê e que fica mais longe das bordas. */
const quadro=new T.WebGLRenderTarget(1,1),olho=cam.clone(),fundo=new T.Color(),raio=new T.Raycaster(),MARGEM=6;olho.layers.set(1);
function lisa(o,i,de){const m=o.userData.lisa||(o.userData.lisa=new T.MeshBasicMaterial({toneMapped:false,fog:false}));m.color.setRGB((i&15)/15,(i>>4)/15,1);m.clippingPlanes=de.clippingPlanes;m.side=de.side;return m}
function mira(posicao,alvo){const W=Math.min(700,tela.clientWidth),H=Math.round(W*tela.clientHeight/tela.clientWidth),px=new Uint8Array(W*H*4),malhas=[];if(!W||!H)return;
  olho.copy(cam,false);olho.layers.set(1);olho.position.copy(posicao);olho.lookAt(alvo);olho.updateMatrixWorld();
  for(const id in P){const r=P[id];if(r.alvo>.5)for(const o of [r.face,r.o])if(o&&(o===r.o||o.visible)){malhas.push({r,o,mat:o.material,via:o.visible,d:0});o.visible=true;o.layers.enable(1);o.material=lisa(o,malhas.length,o.material)}}
  const claro=render.getClearAlpha();render.getClearColor(fundo);quadro.setSize(W,H);render.setClearColor(0,1);render.setRenderTarget(quadro);render.render(cena,olho);render.readRenderTargetPixels(quadro,0,0,W,H,px);
  render.setRenderTarget(null);render.setClearColor(fundo,claro);for(const q of malhas){q.o.material=q.mat;q.o.visible=q.via;q.o.layers.disable(1)}
  // Distância de cada ponto até a borda da própria malha, em duas passadas.
  const de=new Int16Array(W*H),d=new Int16Array(W*H);for(let i=0;i<de.length;i++)de[i]=px[i*4+2]?Math.round(px[i*4]/17)+Math.round(px[i*4+1]/17)*16:0;
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;if(de[i])d[i]=1+Math.min(de[i-1]===de[i]?d[i-1]:0,de[i-W]===de[i]?d[i-W]:0)}
  for(let y=H-2;y>0;y--)for(let x=W-2;x>0;x--){const i=y*W+x;if(!de[i])continue;d[i]=Math.min(d[i],1+Math.min(de[i+1]===de[i]?d[i+1]:0,de[i+W]===de[i]?d[i+W]:0));const q=malhas[de[i]-1];if(d[i]>q.d){q.d=d[i];q.x=x;q.y=y}}
  // Primeiro a peça que dá o nome, depois as outras do item. No corte, a parede cortada vem antes do fundo.
  for(const n of L){let m=null;n.mira=null;for(const a of n.ancoras)for(const q of malhas)if(q.r===a.r&&q.d>(m?m.d<MARGEM?m.d:1e9:0))m=q;if(!m)continue;
    raio.setFromCamera(new T.Vector2((m.x+.5)/W*2-1,(m.y+.5)/H*2-1),olho);const h=raio.intersectObject(m.o,false).find(h=>(m.mat.clippingPlanes||[]).every(c=>c.distanceToPoint(h.point)>-1e-3));
    if(h)n.mira={r:m.r,o:m.o,p:m.o.worldToLocal(h.point)}}}

/* ---------- Colunas ---------- */
// Alturas mais perto das desejadas, na ordem dada, sem encostar: quem encosta forma um bloco, que fica no meio do que cada um queria.
function espalha(l,de,ate){let soma=0;const d=l.map((n,i)=>{if(i)soma+=(l[i-1].h+n.h)/2+FOLGA;return soma}),blocos=[];
  l.forEach((n,i)=>{let b={t:n.y-d[i],q:1};while(blocos.length&&blocos.at(-1).t>b.t){const a=blocos.pop();b={t:(a.t*a.q+b.t*b.q)/(a.q+b.q),q:a.q+b.q}}blocos.push(b)});
  let i=0;for(const b of blocos)for(let k=0;k<b.q;k++,i++)l[i].vy=limita(b.t,de,Math.max(de,ate-soma))+d[i]}
const cruza=(a,b,x0)=>{const g=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]),A=[x0,a.vy],B=[a.x,a.y],C=[x0,b.vy],D=[b.x,b.y];return g(A,B,C)*g(A,B,D)<0&&g(C,D,A)*g(C,D,B)<0};
let ordem={'-1':[],1:[]};
function colunas(l,W,H){const {alto,baixo}=alturas(),larg=larguraDe(l),x0=BORDA+larg+8;
  for(const n of l){n.h=n.b.offsetHeight-16;const c=n.x-W/2;if(!n.lado||Math.abs(c)>TROCA)n.lado=c<0?-1:1}
  // Coluna cheia: os mais perto do meio vão para o outro lado.
  const cabe=q=>q.reduce((s,n)=>s+n.h+FOLGA,-FOLGA)<=H-alto-baixo;
  for(const s of [-1,1]){const q=l.filter(n=>n.lado===s).sort((a,b)=>Math.abs(a.x-W/2)-Math.abs(b.x-W/2));while(q.length>1&&!cabe(q))q.shift().lado=-s}
  for(const s of [-1,1]){
    // A ordem anterior continua valendo enquanto as linhas não se cruzam. Assim os nomes não ficam trocando de lugar.
    const antes=ordem[s].filter(n=>l.includes(n)&&n.lado===s);for(const n of l)if(n.lado===s&&!antes.includes(n)){const i=antes.findIndex(m=>m.y>n.y);antes.splice(i<0?antes.length:i,0,n)}
    const q=ordem[s]=antes,x=s<0?x0:W-x0;
    for(let vez=0;vez<30;vez++){if(!q.length)break;espalha(q,alto+q[0].h/2,H-baixo-q.at(-1).h/2);let mudou=false;
      for(let i=0;i<q.length&&!mudou;i++)for(let j=i+1;j<q.length;j++)if(cruza(q[i],q[j],x)){[q[i],q[j]]=[q[j],q[i]];mudou=true;break}
      if(!mudou)break}
    for(const n of q){n.vx=s<0?x0-8-n.b.offsetWidth:W-x0+8;n.fio=s<0?n.b.offsetWidth+8:-8}}}

/* ---------- Números ---------- */
// Cada número fica em cima da peça dele. Se o lugar já tem outro, ou uma linha, ele sai para o lado, ligado à peça pela linha fina.
const GIROS=[...Array(24).keys()].map(k=>k*Math.PI/12).sort((a,b)=>Math.abs(Math.sin(a))-Math.abs(Math.sin(b)));
const perto=(px,py,q)=>{const dx=q.vx-q.x,dy=q.vy-q.y,t=limita(((px-q.x)*dx+(py-q.y)*dy)/(dx*dx+dy*dy||1),0,1);return Math.hypot(px-q.x-dx*t,py-q.y-dy*t)};
function numeros(l,W,H){const {alto,baixo}=alturas(),R=RAIO+2,postos=[];
  // Um lugar serve se não cobre outro número nem o ponto de outra peça. No modo exigente, também nenhuma linha passa por baixo de número.
  const serve=(n,exige)=>n.vx>=RAIO+4&&n.vx<=W-RAIO-4&&n.vy>=alto+RAIO-8&&n.vy<=H-baixo-RAIO+4&&postos.every(q=>Math.hypot(n.vx-q.vx,n.vy-q.vy)>=RAIO*2+2)&&
    (!exige||l.every(q=>q===n||Math.hypot(n.vx-q.x,n.vy-q.y)>=R)&&postos.every(q=>perto(q.vx,q.vy,n)>=R&&perto(n.vx,n.vy,q)>=R));
  const acha=(n,exige)=>{const giros=n.giro!=null?[n.giro,...GIROS]:GIROS;for(let d=28;d<=112;d+=12)for(const g of giros){n.vx=n.x+Math.cos(g)*d;n.vy=n.y+Math.sin(g)*d;if(serve(n,exige)){n.giro=g;return true}}return false};
  // Quem já estava em cima da peça tem preferência: ao girar, os números não ficam trocando de lugar.
  for(const n of [...l].sort((a,b)=>(a.giro!=null)-(b.giro!=null))){n.fio=0;n.vx=n.x;n.vy=n.y;
    if(serve(n,true))n.giro=null;else if(!acha(n,true)&&!acha(n,false)){n.vx=limita(n.x,RAIO+4,W-RAIO-4);n.vy=limita(n.y,alto,H-baixo)}
    postos.push(n)}}

/* ---------- A cada imagem ---------- */
function poe(dt=1){caixa.hidden=S.tela!=='injecao';if(caixa.hidden)return;tamanho();
  const W=tela.clientWidth,H=tela.clientHeight,e=estreito(),{alto,baixo}=alturas(),sel=estado().item;let l=daVez();const larg=e?0:larguraDe(l)+BORDA+8;
  for(const n of l){n.a.o.localToWorld(v.copy(n.a.p));v.project(cam);n.x=(v.x+1)/2*W;n.y=(1-v.y)/2*H;n.fora=v.z>=1||n.x<larg||n.x>W-larg||n.y<(e?0:alto-24)||n.y>H-(e?0:baixo-24)}   // aproximou demais: a peça saiu do espaço livre
  l=l.filter(n=>!n.fora);if(e)numeros(l,W,H);else colunas(l,W,H);
  const temSel=!!sel&&l.some(n=>n.item===sel);
  for(const n of L){const ok=l.includes(n);n.b.hidden=!ok;n.linha.style.display=n.ponto.style.display=ok?'':'none';if(!ok){n.novo=true;continue}
    const k=n.novo||parado?1:1-Math.exp(-dt/.06);n.px+=(n.vx-n.px)*k;n.py+=(n.vy-n.py)*k;n.pf=n.novo||parado?n.fio:n.pf+(n.fio-n.pf)*k;n.novo=false;
    n.b.style.transform=e?`translate(${(n.px-RAIO).toFixed(1)}px,${(n.py-RAIO).toFixed(1)}px)`:`translate(${n.px.toFixed(1)}px,${(n.py-n.b.offsetHeight/2).toFixed(1)}px)`;
    const longe=!e||Math.hypot(n.px-n.x,n.py-n.y)>RAIO+2;n.linha.style.display=n.ponto.style.display=longe?'':'none';
    n.linha.setAttribute('x1',(n.px+n.pf).toFixed(1));n.linha.setAttribute('y1',n.py.toFixed(1));n.linha.setAttribute('x2',n.x.toFixed(1));n.linha.setAttribute('y2',n.y.toFixed(1));n.ponto.setAttribute('cx',n.x.toFixed(1));n.ponto.setAttribute('cy',n.y.toFixed(1));
    const este=n.item===sel;for(const q of [n.b,n.linha,n.ponto]){q.classList.toggle('escolhido',!!sel&&este);q.classList.toggle('apagado',temSel&&!este)}n.b.setAttribute('aria-pressed',!!sel&&este)}}
// Quem monta a lista "Peças" chama isto depois: cada linha ganha o número dela.
const numera=()=>itens.forEach((x,i)=>{const s=document.createElement('span');s.className='numero-lista';s.textContent=i+1;x.b.prepend(s)});
return{poe,livre,mira,diz,numera}};
