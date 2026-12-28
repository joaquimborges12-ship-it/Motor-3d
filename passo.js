/* Tela "Passo a passo": desmontar e montar em 3D, com ferramentas e apertos.
   Usa o espaço das telas a mais de app.js. Os textos e a ordem ficam em passos-100.js, passos-110.js,
   passos-125.js, passos-150.js, passos-160.js e outros, um arquivo por moto. O formato está explicado em passos-150.js.
   Endereço: #passo, #passo/embreagem ou #passo/embreagem/montar/3 */
(function(){
'use strict';
const D=window.PASSOS;if(!D)return;
(window.TELAS_EXTRA=window.TELAS_EXTRA||[]).push({id:'passo',cria(app){
const {T,P,cria,foto,itemDe,MOTO,num,parado}=app,COR='#d9433a',A={se:null,modo:'',n:0},palco=document.querySelector('.palco');
const NOME_MODO={desmontar:'Desmontar',montar:'Montar',ajustar:'Ajustar'};
const inc=(window.MOTOR.tabelas.dim.TILT||15)*Math.PI/180;
// Para onde a peça sai, nas medidas do modelo: D lado direito, E lado esquerdo, C ao longo do cilindro, B baixo, A alto, T trás, F frente.
const RUMO={D:[-1,0,0],E:[1,0,0],C:[0,-Math.sin(inc),Math.cos(inc)],B:[0,0,-1],A:[0,0,1],T:[0,1,0],F:[0,-1,0],V:D.eixoVela,S:window.MOTOR.grupos.abre_adm.e.map(v=>-v)};
const OLHA={G:[.8,.8,.55],D:[-1,-.62,.42],E:[1,-.62,.42],C:inc>1?[.62,-1,.34]:[.72,-.85,.75],B:[.55,-.75,-.75],I:[-.45,.95,-.6],R:inc>1?[-.7,-1,.34]:[-.75,-.85,.7],T:inc>1?[-.7,.9,1.1]:[-.8,1,.65]};

/* ---------- Dados ---------- */
const existe=id=>!!P[id];
// "a b*" vira a lista de peças. $nome usa um conjunto do arquivo da moto.
function lista(t){return (t||'').split(/\s+/).filter(Boolean).flatMap(x=>{if(x[0]==='$')return lista(D.conjuntos[x.slice(1)]);
  if(x.endsWith('*')){const c=x.slice(0,-1);return Object.keys(P).filter(id=>id.startsWith(c)&&visivel(id))}
  if(!existe(x)){(window.__passoFalta=window.__passoFalta||new Set()).add(x);return []}return [x]})}
const visivel=id=>!P[id].inj||app.NO_MOTOR.has(id), escondidas=()=>new Set(A.se?lista(A.se.esconde):[]);   // esconde = o que só atrapalha a vista neste serviço
// "D>@porca | arruela" vira os grupos, na ordem em que saem. @ marca porca ou parafuso, que gira ao sair.
function grupos(t,padrao){return (t||'').split('|').map(g=>{let r=padrao;g=g.trim().replace(/^([DECBATFVS])>/,(_,a)=>{r=a;return ''}).trim();
  const gira=g.includes('@');return{ids:lista(g.replace(/@/g,'')),r,gira}}).filter(g=>g.ids.length)}
function monta(se,modo){ // lista de passos já na ordem do modo escolhido
  if(se.passos){let l=[];   // na montagem, cuidado, ferramentas e medidas não passam da desmontagem: cada m diz as suas
    if(modo==='montar')l=se.passos.filter(p=>p.m).reverse().map(p=>({...p,c:null,f:null,tab:null,...p.m,poe:'s' in p.m?p.m.s:p.s,montando:true}));
    else l=se.passos.filter(p=>p.t).map(p=>({...p,tira:p.s}));return l}
  return se.linha}
const servico=id=>D.servicos.find(s=>s.id===id), modos=se=>se.linha?['ajustar']:['desmontar','montar'];
const nomeModo=(se,m)=>se.modo||NOME_MODO[m];
// 'corrente 1-7' usa os passos 1 a 7 de outro serviço. {de:'embreagem 1',m:{...}} usa e muda alguma coisa.
const usa=t=>{const [id,faixa]=t.split(' '),[a,b]=faixa.split('-').map(Number);return servico(id).passos.slice(a-1,b||a)};
for(const se of D.servicos)if(se.passos)se.passos=se.passos.flatMap(p=>typeof p==='string'?usa(p):p.de?usa(p.de).map(x=>({...x,...p,m:p.m?{...x.m,...p.m}:x.m})):[p]);
for(const se of D.servicos)if(se.passos)se.passos=se.passos.filter(p=>!p.fora);   // fora = passo que esta versão da moto não tem
const saem=(se,f)=>{for(const p of se.passos)if(!p.banca)for(const g of grupos(p.s,p.d))g.ids.forEach(id=>f.add(id))};
let L=[],fora=[],comeco=new Set(),fim=new Set();   // passos do modo atual, peças que já não estão no motor em cada um, no começo e no fim
function prepara(){L=monta(A.se,A.modo);const f=new Set();
  for(const id of A.se.precisa||[])saem(servico(id),f);
  if(A.modo==='montar')saem(A.se,f);
  comeco=new Set(f);
  fora=L.map(p=>{const antes=new Set(f);if(p.sem!=null){lista(p.sem).forEach(id=>antes.add(id));p.g=grupos(p.tira||p.poe,p.d);return antes}p.g=grupos(p.tira||p.poe,p.d);if(!p.banca)for(const g of p.g)for(const id of g.ids)p.poe!=null?f.delete(id):f.add(id);
    if(p.poe!=null&&p.tira)throw Error('passo com tira e poe');return antes});fim=f}

/* ---------- 3D ---------- */
const base={},cx={};let guardou=false;
function guarda(){if(guardou)return;guardou=true;for(const id in P){base[id]=P[id].o.matrix.clone()}}
function solta(){destinge();if(!guardou)return;for(const id in P){P[id].o.matrix.copy(base[id]);P[id].o.matrixWorldNeedsUpdate=true}guardou=false;for(const m of lamina)m.visible=false;rot.textContent='';tocada.hidden=true}
const motor=(()=>{let o=P.campana.o;while(o.parent&&o.parent.parent)o=o.parent;return o})(),_b=new T.Box3(),_v=new T.Vector3(),_m=new T.Matrix4(),_q=new T.Quaternion();
function caixa(ids){ // tamanho das peças no lugar, nas medidas do motor
  motor.updateMatrixWorld(true);const b=new T.Box3(),inv=new T.Matrix4().copy(motor.matrixWorld).invert();
  for(const id of ids){const o=P[id].o,g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();b.union(_b.copy(g.boundingBox).applyMatrix4(_m.copy(base[id]).premultiply(o.parent.matrixWorld).premultiply(inv)))}
  return b}
const passoAtual=()=>A.se&&A.n>0?L[A.n-1]:null;
let anda=null;   // {g:[{ids,dir,dist,ini,dur,gira,eixo}],t,fim,poe}
function planeja(p){ // distância de cada grupo para as peças ficarem em fila, sem se encostar
  const poe=p.poe!=null,gs=p.g.map(g=>{const d=new T.Vector3(...RUMO[g.r||'D']).normalize(),b=caixa(g.ids),c=b.getCenter(new T.Vector3()),m=b.getSize(new T.Vector3());
    const meio=c.dot(d),h=(Math.abs(m.x*d.x)+Math.abs(m.y*d.y)+Math.abs(m.z*d.z))/2;return{...g,d,b,lo:meio-h,hi:meio+h}});
  for(let i=gs.length-1;i>=0;i--){const g=gs[i],dentro=gs.slice(i+1).filter(o=>o.r===g.r).at(0);let x=p.a||42;if(dentro)x=Math.max(dentro.dist+10,dentro.hi+dentro.dist+9-g.lo);g.dist=i===0&&p.longe||Math.min(x,p.max||230)}
  const n=gs.length,vao=Math.min(.55,2.6/Math.max(1,n));gs.forEach((g,i)=>{g.dur=g.gira?1.25:.95;g.ini=.45+(poe?n-1-i:i)*vao});
  return{g:gs,t:0,fim:Math.max(0,...gs.map(g=>g.ini+g.dur)),poe}}
const suave=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
function desloca(id,g,k){const o=P[id].o,pai=o.parent;pai.getWorldQuaternion(_q).invert();motor.getWorldQuaternion(q2);_v.copy(g.d).applyQuaternion(q2).applyQuaternion(_q);
  _m.makeTranslation(_v.x*g.dist*k,_v.y*g.dist*k,_v.z*g.dist*k);
  if(g.gira&&k>0){const geo=o.geometry;if(!geo.boundingBox)geo.computeBoundingBox();const c=geo.boundingBox.getCenter(new T.Vector3()).applyMatrix4(base[id]);
    _m.multiply(new T.Matrix4().makeTranslation(c.x,c.y,c.z)).multiply(new T.Matrix4().makeRotationAxis(_v.clone().normalize(),k*Math.PI*5)).multiply(new T.Matrix4().makeTranslation(-c.x,-c.y,-c.z))}
  o.matrix.multiplyMatrices(_m,base[id]);o.matrixWorldNeedsUpdate=true}
const q2=new T.Quaternion();
function posiciona(){if(!anda)return;for(const g of anda.g){const e=suave((anda.t-g.ini)/g.dur),k=anda.poe?1-e:e;for(const id of g.ids)desloca(id,g,k)}}

// Caixa fina, feita à mão porque a biblioteca do site só traz as formas que ele usa.
function caixinha(x,y,z){const g=new T.BufferGeometry(),v=[],i=[];
  for(const [a,b,c] of [[0,1,2],[1,2,0],[2,0,1]])for(const s of [1,-1]){const n=v.length/3,m=[x/2,y/2,z/2];for(const [p,q] of [[-1,-1],[1,-1],[1,1],[-1,1]]){const t=[0,0,0];t[a]=p*m[a]*s;t[b]=q*m[b];t[c]=s*m[c];v.push(...t)}i.push(n,n+1,n+2,n,n+2,n+3)}
  g.setAttribute('position',new T.BufferAttribute(new Float32Array(v),3));g.setIndex(i);g.computeVertexNormals();return g}
// Lâmina do calibre de folga, encostada na ponta da haste da válvula.
const novaLamina=esc=>{const m=new T.Mesh(caixinha(12,62,.7),new T.MeshStandardMaterial({color:esc?'#d8573b':'#2a78d6',metalness:.3,roughness:.4,emissive:esc?'#d8573b':'#2a78d6',emissiveIntensity:.35}));m.visible=false;m.matrixAutoUpdate=false;return m};
const lamina=MOTO.cilindros?[]:['adm','esc'].map((q,i)=>{const m=novaLamina(i);
  const o=P['valvula_'+q].o,pos=o.geometry.attributes.position,C=new T.Vector3(...RUMO.C),M=o.matrix;let melhor=-1e9,ponta=new T.Vector3(),meio=new T.Vector3();
  for(let k=0;k<pos.count;k++){_v.fromBufferAttribute(pos,k).applyMatrix4(M);meio.add(_v);const h=_v.dot(C);if(h>melhor){melhor=h;ponta.copy(_v)}}
  meio.multiplyScalar(1/pos.count);const ei=ponta.clone().sub(meio);ei.x=0;ei.normalize();ponta.x=meio.x;
  const fora_=new T.Vector3().crossVectors(new T.Vector3(1,0,0),ei).normalize();if(fora_.dot(ponta.clone().sub(new T.Vector3(0,C.y*ponta.dot(C),C.z*ponta.dot(C))))<0)fora_.negate();
  const x=new T.Vector3().crossVectors(fora_,ei).normalize();m.userData={ponta,fora:fora_,rot:new T.Matrix4().makeBasis(x,fora_,ei)};motor.add(m);return m});
// Na Africa Twin a lâmina entra entre o comando e o tucho (admissão) ou o rolete (escape). O passo diz as peças, e cada uma ganha a sua lâmina.
function laminaNoComando(id){const esc=id.startsWith('rolete'),m=novaLamina(esc),o=P[id].o,pos=o.geometry.attributes.position,eixo=window.MOTOR.grupos.giro_comando.o;
  motor.updateMatrixWorld(true);const M=new T.Matrix4().copy(motor.matrixWorld).invert().multiply(o.matrixWorld),c=o.geometry.boundingBox?o.geometry.boundingBox.getCenter(new T.Vector3()):(o.geometry.computeBoundingBox(),o.geometry.boundingBox.getCenter(new T.Vector3()));c.applyMatrix4(M);
  const ei=new T.Vector3(0,eixo[1]-c.y,eixo[2]-c.z).normalize(),fora_=new T.Vector3().crossVectors(new T.Vector3(1,0,0),ei).normalize();if(fora_.y*(esc?-1:1)<0)fora_.negate();
  let h=-1e9;for(let k=0;k<pos.count;k++)h=Math.max(h,_v.fromBufferAttribute(pos,k).applyMatrix4(M).sub(c).dot(ei));
  m.userData={id,ponta:c.addScaledVector(ei,h+.2),fora:fora_,rot:new T.Matrix4().makeBasis(new T.Vector3().crossVectors(fora_,ei),fora_,ei)};motor.add(m);return m}
let relogio=0;
function calibre(p){const quais=p&&typeof p.calibre==='string'?lista(p.calibre):null;if(quais)for(const id of quais)if(!lamina.some(m=>m.userData.id===id))lamina.push(laminaNoComando(id));
  lamina.forEach((m,i)=>{m.visible=quais?quais.includes(m.userData.id):!!(p&&p.calibre);if(!m.visible)return;const u=m.userData,k=24+(parado?0:7*Math.sin(relogio*2.4+i*1.6));
  m.matrix.copy(u.rot).setPosition(_v.copy(u.ponta).addScaledVector(u.fora,k));m.matrixWorldNeedsUpdate=true})}

// Peça do passo em vermelho: a cor de estudo dela, puxada para o vermelho do site. Volta ao normal em destinge().
const tingidas=new Map(),VERM=new T.Color('#e0242b');
function tinge(id){const m=P[id].mat;if(!tingidas.has(id))tingidas.set(id,m.color.clone());m.color.copy(tingidas.get(id)).lerp(VERM,.72);m.emissiveIntensity=.12}
function destinge(){for(const [id,c] of tingidas)P[id].mat.color.copy(c);tingidas.clear()}

function alvos(){guarda();destinge();for(const id in P)if(!anda||!anda.g.some(g=>g.ids.includes(id))){P[id].o.matrix.copy(base[id]);P[id].o.matrixWorldNeedsUpdate=true}
  const p=passoAtual(),sai=new Set(p?fora[A.n-1]:!A.se?[]:A.n?fim:comeco),ac=new Set(),fr=new Set(),esc=escondidas();
  if(p){for(const g of p.g)for(const id of g.ids)ac.add(id);lista(p.acende).forEach(id=>{ac.add(id);sai.delete(id)});lista(p.fraco).forEach(id=>{if(!sai.has(id)&&!ac.has(id))fr.add(id)})}
  if(p&&p.banca)for(const id in P)if(!lista(p.banca).includes(id)){sai.add(id);fr.delete(id)}else sai.delete(id);   // trabalho na bancada: só essas peças aparecem
  const so=new Set(Object.keys(P).filter(id=>visivel(id)&&!esc.has(id)&&!sai.has(id)&&!fr.has(id)&&!ac.has(id)));
  app.mostra({solidas:so,fracas:fr,acesas:ac,real:true,cor:COR,opaco:.13});
  for(const id of ac)tinge(id);
  for(const id of fr)app.REAL.veste(P[id],false);
  for(const id in P)P[id].op=P[id].alvo;gira(p);calibre(p)}
function gira(p){let g=p&&p.em||A.se&&A.se.em||360;if(p&&p.gira)g=p.gira[1];if(p&&p.gira&&anda){const e=suave((anda.t-.4)/2.6);g=p.gira[0]+(p.gira[1]-p.gira[0])*e}app.poeMotor(g)}

function vista(){const p=passoAtual()||A.se||{};guarda();
  const [q,...f]=(p.v||'E').split(/\s+/),ids=f.length?lista(f.join(' ')):p.g&&p.g.length?p.g.flatMap(g=>g.ids):null;
  if(!ids||!ids.length)return{...app.VISTAS.fechado,de:OLHA[q]};
  if(p.banca==='vela'){const o=P.vela.o;if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();o.updateWorldMatrix(true,false);folgaVela(_v,8).applyMatrix4(o.matrixWorld);return{de:OLHA[q],c:[_v.x,-_v.z,_v.y],r:19}}   // a ponta, de perto
  const b=caixa(ids);if(anda)for(const g of anda.g){b.union(_b.copy(g.b));b.union(_b.copy(g.b).translate(_v.copy(g.d).multiplyScalar(g.dist*(anda.poe?.35:1))))}   // na montagem a peça termina no lugar, por isso o quadro fica mais perto
  const c=b.getCenter(new T.Vector3()),t=b.getSize(new T.Vector3());return{de:OLHA[q],c:[c.x,c.y,c.z],r:Math.max(62,t.length()/2*(p.z||.86))}}

/* ---------- Letreiros sobre o 3D ---------- */
const tocada=cria('div',palco,null,'passo-tocada');tocada.hidden=true;
const rot=cria('div',palco,null,'rotulos passo-rot');let marcas=[];
function poeMarcas(p){rot.textContent='';marcas=[];if(!p)return;for(const q of p.q||[]){if(!q[2])continue;const ids=lista(q[2]);if(!ids.length)continue;const fio=cria('i',rot),e=cria('span',rot,q[0]);marcas.push({e,fio,id:ids[0]})}}
// Onde a medida é feita: na vela, a folga entre os eletrodos; nas outras, o meio da peça.
// A folga dos eletrodos: 2 mm acima da ponta da vela, e mais um tanto se pedir. Nos motores de dois cilindros a vela já vem inclinada no modelo.
const folgaVela=(v,mais=0)=>{const g=P.vela.o.geometry;if(!MOTO.cilindros)return v.set(0,0,g.boundingBox.min.z+2+mais);
  const e=new T.Vector3(...RUMO.V).normalize(),p=g.attributes.position,q=new T.Vector3();let m=1e9;for(let i=0;i<p.count;i++)m=Math.min(m,q.fromBufferAttribute(p,i).dot(e));
  g.boundingBox.getCenter(v);return v.addScaledVector(e,m-v.dot(e)+2+mais)};
// Peça que é um grupo de parafusos: a etiqueta aponta para a cabeça de um deles, o que estiver mais perto de quem olha, e não para o meio do grupo.
const GRUPO=/^(tb_)?(paraf|porca|bujao_dreno|abracadeira|prisioneiro)/,cabecas=new Map();
function cabecasDe(id){if(cabecas.has(id))return cabecas.get(id);
  const g=P[id].o.geometry,p=g.attributes.position,n=p.count,pai=new Int32Array(n).map((_,i)=>i),acha=i=>{while(pai[i]!==i)i=pai[i]=pai[pai[i]];return i},une=(a,b)=>{pai[acha(a)]=acha(b)};
  const igual=new Map();for(let i=0;i<n;i++){const k=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>v.toFixed(2)).join();if(igual.has(k))une(i,igual.get(k));else igual.set(k,i)}
  const ix=g.index,t=ix?ix.count:n,v=i=>ix?ix.getX(i):i;for(let i=0;i+2<t;i+=3){une(v(i),v(i+1));une(v(i),v(i+2))}
  let l=new Map();for(let i=0;i<n;i++){const r=acha(i);if(!l.has(r))l.set(r,{b:new T.Box3(),v:[]});const q=new T.Vector3().fromBufferAttribute(p,i),c=l.get(r);c.b.expandByPoint(q);c.v.push(q)}
  l=[...l.values()];for(let i=0;i<l.length;i++)for(let j=i+1;j<l.length;j++)if(l[i].b.intersectsBox(l[j].b)){l[i].b.union(l[j].b);l[i].v.push(...l[j].v);l.splice(j,1);j=i}   // pedaços do mesmo parafuso
  const r=l.map(({b,v})=>{const c=b.getCenter(new T.Vector3());let m=v[0];for(const q of v)if(q.distanceToSquared(c)>m.distanceToSquared(c))m=q;
    const L=m.distanceTo(c),e=m.clone().sub(c).normalize(),raio=s=>Math.max(0,...v.filter(q=>q.clone().sub(c).dot(e)*s>L*.6).map(q=>{const d=q.clone().sub(c);return d.addScaledVector(e,-d.dot(e)).length()}));
    return /porca/.test(id)?c:c.addScaledVector(e,L*.85*(raio(1)>=raio(-1)?1:-1))});
  cabecas.set(id,r);return r}
function pontoDaMarca(m,o){const g=o.geometry;if(!GRUPO.test(m.id))return g.boundingBox.getCenter(_v);
  const l=cabecasDe(m.id),fundo=MOTO.cilindros&&m.id==='parafusos_cabecote'?-1:1,   // esses ficam dentro da caixa do cabeçote: a parede da frente esconde os mais perto
    longe=q=>fundo*_v.copy(q).applyMatrix4(o.matrixWorld).distanceTo(app.cam.position);let k=0;l.forEach((q,i)=>{if(longe(q)<longe(l[k]))k=i});
  if(m.k==null||longe(l[k])<longe(l[m.k])-15)m.k=k;return _v.copy(l[m.k])}
// A etiqueta fica ao lado, com um traço até o ponto, para não cobrir o que se mede.
function andaMarcas(){if(!marcas.length)return;const l=palco.clientWidth,h=palco.clientHeight,postas=[];for(const m of marcas){const o=P[m.id].o,g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();
  o.updateWorldMatrix(true,false);const ponta=m.id==='vela'&&passoAtual()&&passoAtual().banca==='vela';   // na ponta da vela, embaixo dela
  (ponta?folgaVela(_v):pontoDaMarca(m,o)).applyMatrix4(o.matrixWorld).project(app.cam);
  const w=m.e.offsetWidth,a=m.e.offsetHeight,x=(_v.x+1)/2*l,y=(1-_v.y)/2*h,longe=Math.min(90,l*.16),dir=ponta||x+longe+w+8<=l||x<l/2;
  const ex=Math.min(l-w-8,Math.max(8,ponta?x:dir?x+longe:x-longe-w));let ey=ponta?Math.min(h-a-8,y+48):Math.min(h-a-34,Math.max(52,y-a/2-longe*.45));
  for(const q of postas)if(ex<q.x+q.w&&q.x<ex+w&&Math.abs(ey-q.y)<a+6)ey=Math.min(h-a-8,q.y+a+6);
  for(const q of postas)if(ex-6<q.px&&q.px<ex+w+6&&ey-6<q.py&&q.py<ey+a+6)ey=Math.min(h-a-8,q.py+10);   // não cobre o parafuso da outra etiqueta
  postas.push({x:ex,y:ey,w,px:x,py:y});
  m.e.style.transform=`translate(${ex.toFixed(1)}px,${ey.toFixed(1)}px)`;
  const fx=ponta?ex+16:dir?ex:ex+w,fy=ponta?ey:ey+a/2,d=Math.hypot(fx-x,fy-y);m.fio.style.width=d.toFixed(1)+'px';m.fio.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${Math.atan2(fy-y,fx-x).toFixed(4)}rad)`}}

/* ---------- Painel ---------- */
const painel=cria('div',null,null,'passo');painel.id='painel-passo';
const bot=(pai,txt,cl,f)=>{const b=cria('button',pai,txt,cl);b.type='button';b.onclick=f;return b};
const SETA='<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
const kgf=v=>v.replace(/([\d.,]+) N\.m/g,(t,n)=>`${t} (${num(parseFloat(n.replace(',','.'))/9.80665,1)} kgf.m)`);
const nomePeca=id=>itemDe[id]?itemDe[id].n:'';
function vai(n,foco){A.n=Math.max(0,Math.min(L.length+1,n));app.refaz();if(foco){const h=painel.querySelector('.p-tit');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}}
function entra(se,modo,n){A.se=se;A.modo=modo;prepara();A.n=n||0;app.refaz()}
function servicos(){A.se=null;desenha();app.refaz()}
function repete(){if(anda){anda.t=0;posiciona()}}

function telaLista(){painel.className='passo passo-lista';const c=cria('div',painel,null,'cabeca');cria('h2',c,'Passo a passo da '+MOTO.nome);
  cria('p',painel,'Escolha o serviço. O motor abre em 3D e mostra cada peça saindo e voltando, na ordem, com as ferramentas e os apertos.','p-intro');
  const g=cria('div',painel,null,'cartoes');for(const s of D.servicos){const b=bot(g,null,'',()=>entra(s,modos(s)[0],0));foto(b,s.foto);cria('strong',b,s.nome);modos(s).forEach(m=>cria('small',b,`${nomeModo(s,m)}: ${monta(s,m).length} passos`))}
  cria('p',painel,D.fonte,'nota')}
function blocoFerr(pai,f){if(!f||!f.length)return;cria('h3',pai,'Ferramentas');const u=cria('ul',pai,null,'p-ferr');for(const x of f)cria('li',u,x)}
function blocoAperto(pai,q,tit){if(!q||!q.length)return;cria('h3',pai,tit);const d=cria('dl',pai,null,'p-aperto');for(const x of q){const l=cria('div',d);cria('dt',l,x[1]);cria('dd',l,kgf(x[0]))}}
function antesDepois(pai){const l=A.se.precisa;if(!l)return;const m=A.modo;cria('h3',pai,m==='montar'?'Depois deste serviço, monte':'Faça antes');
  const u=cria('div',pai,null,'p-pecas');for(const id of m==='montar'?[...l].reverse():l)bot(u,servico(id).nome,'',()=>entra(servico(id),m,0))}
function telaServico(){const se=A.se,p=passoAtual(),total=L.length;painel.className='passo';
  const v=bot(painel,null,'volta',servicos);v.innerHTML=SETA;v.append('Todos os serviços');
  cria('h2',painel,se.nome);
  if(!se.linha){const l=cria('div',painel,null,'vistas');for(const m of modos(se)){const b=bot(l,NOME_MODO[m],'',()=>entra(se,m,0));b.setAttribute('aria-pressed',m===A.modo)}}
  const barra=cria('div',painel,null,'p-barra'),dentro=cria('i',barra);dentro.style.width=Math.min(100,A.n/total*100)+'%';
  const corpo=cria('div',painel,null,'p-corpo');
  if(!p&&A.n===0){cria('h3',corpo,'Antes de começar','p-tit');cria('p',corpo,A.modo==='montar'&&se.antesMontar||se.antes);
    if(se.aviso){cria('p',corpo,se.aviso,'p-nc')}
    if(A.modo!=='montar')antesDepois(corpo);
    const fs=[...new Set(L.flatMap(x=>x.f||[]))];blocoFerr(corpo,fs);
    if(se.trocar&&A.modo!=='desmontar'){cria('h3',corpo,'Peças novas na montagem');cria('p',corpo,se.trocar)}}
  else if(!p){cria('h3',corpo,A.modo==='desmontar'?'Desmontado':'Pronto','p-tit');cria('p',corpo,A.modo==='desmontar'?se.fim||'Confira as peças antes de montar.':se.fimMontar||'Confira o funcionamento e se há vazamento de óleo.');
    if(A.modo==='desmontar')bot(corpo,'Começar a montagem','principal p-largo',()=>entra(se,'montar',0));
    if(A.modo!=='desmontar'){const q=L.flatMap(x=>(x.q||[]).filter(y=>/N\.m/.test(y[0])));blocoAperto(corpo,q,'Todos os apertos deste serviço')}
    if(A.modo==='montar')antesDepois(corpo)}
  else{cria('p',corpo,`Passo ${A.n} de ${total}`,'p-conta');const h=cria('h3',corpo,p.t,'p-tit');h.setAttribute('aria-live','polite');cria('p',corpo,p.x);
    if(p.tab){const d=cria('dl',corpo,null,'leituras');for(const [a,b] of p.tab){const l=cria('div',d);cria('dt',l,a);cria('dd',l,b)}}
    blocoAperto(corpo,p.q,p.q&&p.q.every(x=>/N\.m/.test(x[0]))?'Aperto':'Medida certa');
    if(p.c)cria('p',corpo,p.c,'cuidado');if(p.n)cria('p',corpo,'Não confirmado no manual: '+p.n,'p-nc');blocoFerr(corpo,p.f);
    const its=[...new Set(p.g.flatMap(g=>g.ids).concat(lista(p.acende)).map(id=>itemDe[id]).filter(Boolean))];
    if(its.length){cria('h3',corpo,'Peças deste passo');const u=cria('div',corpo,null,'p-pecas');for(const it of its.slice(0,12))bot(u,it.n,'',()=>app.abrePeca(it))}
    if(p.p)cria('p',corpo,`Fonte: manual de serviço da ${MOTO.versao==='ks'?'Bros 150 de 2009 a 2011':MOTO.id==='2008'?'CG 125 Titan (páginas 25: suplemento da Fan 2006)':MOTO.manual||MOTO.nome}, página ${p.p}.`,'nota')}
  const nav=cria('div',painel,null,'p-nav'),ant=bot(nav,'Voltar','',()=>vai(A.n-1,true)),rep=bot(nav,'Repetir','',repete),prox=bot(nav,A.n===0?'Começar':A.n===total?'Concluir':'Próximo','principal',()=>vai(A.n+1,true));
  ant.disabled=A.n===0;rep.hidden=!(p&&anda&&anda.g.length||p&&p.gira);prox.hidden=A.n>total;if(prox.hidden)bot(nav,'Outros serviços','principal',servicos);
  const det=cria('details',painel,null,'p-todos');cria('summary',det,'Ver todos os passos');const ol=cria('ol',det);L.forEach((x,i)=>{const b=bot(cria('li',ol),x.t,'',()=>vai(i+1));if(i+1===A.n)b.setAttribute('aria-current','step')})}
function desenha(){painel.textContent='';A.se?telaServico():telaLista()}

return{painel,
  abre(resto){const [s,m,n]=resto.split('/');A.se=servico(s)||null;if(!A.se)return desenha();A.modo=modos(A.se).includes(m)?m:modos(A.se)[0];prepara();A.n=n==='fim'?L.length+1:Math.max(0,Math.min(L.length+1,parseInt(n)||0))},
  sub:()=>A.se?A.se.id+(A.n||A.modo!==modos(A.se)[0]?'/'+A.modo+(A.n?'/'+(A.n>L.length?'fim':A.n):''):''):'',
  semMotor:()=>!A.se,
  alvos(){const p=passoAtual();guarda();anda=null;if(p)anda=planeja(p);if(anda){if(p.gira)anda.fim=Math.max(anda.fim,3.2);if(parado)anda.t=anda.fim}
    posiciona();alvos();posiciona();desenha();tocada.hidden=true;poeMarcas(p)},
  vista,
  toca(p,item){tocada.hidden=!(p&&item);if(p&&item)tocada.textContent=item.n},
  passo(dt){relogio+=dt;const p=passoAtual();if(anda&&anda.t<anda.fim){anda.t=Math.min(anda.fim,anda.t+dt);posiciona();if(p.gira)gira(p)}calibre(p);andaMarcas()},
  sai(){anda=null;solta()},
  _:{A,L:()=>L,D,fora:()=>fora,anda:()=>anda}};
}});
})();
