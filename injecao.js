/* Aba "Injeção eletrônica": corpo do acelerador com os sensores e o bico.
   As formas ficam em injecao-modelo.js e os textos em textos-injecao.js. */
window.criaInjecao=function(app){
'use strict';
const {T,motor,P,S,cam,tela,limita,cria,abre,ACAB,parado}=app,$=id=>document.getElementById(id),GR=Math.PI/180;
const D=window.INJ3D;

/* ---------- Monta as peças ---------- */
const bruto=(()=>{const s=atob(D.bin),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);return T.inflateSync(b)})();delete D.bin;
function geo(f){const g=new T.BufferGeometry(),q=abre(bruto,f.p,f.v,3,2,Int16Array),p=new Float32Array(f.v*3);for(let i=0;i<p.length;i++)p[i]=(q[i]+32767)*f.e+f.m[i%3];
  g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(abre(bruto,f.n,f.v,3,1,Int8Array),3,true));
  g.setIndex(new T.BufferAttribute(abre(bruto,f.i,f.t,1,f.w,f.w===4?Uint32Array:Uint16Array),1));return g}
// O corpo do acelerador fica no lugar dele no motor, inclinado com o cilindro.
const gCorpo=new T.Group(),gMotor=new T.Group();motor.add(gCorpo,gMotor);
// Na Bros 160 o cabeçote fica mais alto: tudo sobe na direção do cilindro, que é inclinado 15 graus.
const SOBE=window.MOTO.sobe,sobeY=-SOBE*.2588190,sobeZ=SOBE*.9659258;gMotor.position.set(0,sobeY,sobeZ);
const INCL=17.3*GR;gCorpo.position.set(0,79.75+sobeY,185.35+sobeZ);gCorpo.rotation.x=INCL;
const ACA={...ACAB,t:[.1,.3],l:[0,.2],v:[0,.25],m:[0,.4]},Q={};
for(const d of D.pecas){const fora=new T.Group();(d.conj==='moto'?gMotor:gCorpo).add(fora);const q={d,fora,ps:[]};Q[d.id]=q;
  d.corpos.forEach((c,i)=>{const [me,ro]=ACA[c.a],cor=D.cores[c.c],mat=new T.MeshStandardMaterial({color:cor,metalness:me,roughness:ro}),o=new T.Mesh(geo(c.g),mat);
    const id=d.id+'.'+i,p={id,n:'',c:0,g:''};o.userData.peca=p;fora.add(o);
    const r={p,o,mat,op:0,alvo:0,face:null,base:1,inj:q,int:o.geometry};o.geometry.computeBoundingBox();r.fora=o.geometry.boundingBox.min.x>=-.02;
    if(c.k){r.cort=geo(c.k);const n=c.k.t-c.k.s;r.cort.setDrawRange(0,c.k.s);
      if(n){const f=new T.BufferGeometry();f.setAttribute('position',r.cort.attributes.position);f.setAttribute('normal',r.cort.attributes.normal);f.setIndex(r.cort.index);f.setDrawRange(c.k.s,n);
        r.face=new T.Mesh(f,new T.MeshStandardMaterial({color:c.a==='a'?new T.Color('#9db0c2'):new T.Color(cor).lerp(new T.Color('#ffffff'),c.a==='p'||c.a==='b'?.22:.04),metalness:0,roughness:.9,side:T.DoubleSide}));r.face.userData.peca=p;r.face.visible=false;fora.add(r.face)}}
    P[id]=r;q.ps.push(r)})}
for(const r of Q.tb_borboleta.ps)for(const o of [r.o,r.face])if(o)o.rotation.x=-5*GR;   // borboleta fechada

/* ---------- Itens da lista ---------- */
const ITENS=window.INJ_ITENS,porId={},itemDaPeca={};
for(const x of ITENS){x.lista=x.ids.split(' ');porId[x.id]=x}
// A peça tocada abre o item mais específico (o que tem menos peças).
for(const x of [...ITENS].sort((a,b)=>b.lista.length-a.lista.length))for(const k of x.lista)for(const r of Q[k].ps){itemDaPeca[r.p.id]=x;r.p.n=x.n}
for(const r of Q.tb_sensores.ps){itemDaPeca[r.p.id]=porId.sensores;r.p.n=porId.sensores.n}
for(const k in window.INJ_OUTRAS)for(const r of Q[k].ps)r.p.n=window.INJ_OUTRAS[k];

/* ---------- O que aparece ---------- */
const J={modo:'inteiro',item:null,explode:0};
const SEN_LADO=new Set('tb_sensores tb_iat tb_map tb_anel_sensores tb_paraf_sensores'.split(' '));
const aceita=q=>q.d.conj!=='moto'&&!(q.d.so&&J.modo!=='solto')&&!(J.modo==='corte'&&SEN_LADO.has(q.d.id));
function alvos(){const sel=J.item&&new Set(J.item.lista),cor=J.modo==='corte';
  for(const id in P){const r=P[id],q=r.inj,ok=!!q&&aceita(q),aceso=ok&&!!sel&&sel.has(q.d.id);r.alvo=ok?1:0;
    const usa=!!q&&cor&&!!r.cort;if(q){r.o.geometry=usa?r.cort:r.int;if(cor&&q.d.corta&&!r.cort)r.alvo=0}
    if(r.face)r.face.visible=usa&&ok;r.mat.clippingPlanes=[];r.mat.side=usa?T.DoubleSide:T.FrontSide;
    for(const m of [r.mat,q&&r.face&&r.face.material])if(m){m.emissive.set(aceso?'#ff9500':0);m.emissiveIntensity=aceso?.3:0}
    r.mat.needsUpdate=true}
  arruma()}
// O corpo do acelerador fica reto quando está sozinho na tela, e volta ao lugar nas outras abas.
function arruma(){const aqui=S.tela==='injecao';gCorpo.rotation.x=aqui?0:INCL;if(aqui)return;J.explode=0;
  for(const k in Q){Q[k].fora.position.set(0,0,0);for(const r of Q[k].ps){r.o.geometry=S.tela==='tempos'&&r.cort?r.cort:r.int;if(r.face)r.face.visible=S.tela==='tempos'&&r.alvo>0}}}
function passo(dt){const ex=J.modo==='solto'?1:0;J.explode=parado?ex:J.explode+limita(ex-J.explode,-dt*2.2,dt*2.2);const s=J.explode*J.explode*(3-2*J.explode);
  for(const k in Q)if(Q[k].d.conj!=='moto')Q[k].fora.position.fromArray(Q[k].d.sai).multiplyScalar(s)}

/* ---------- Câmera ---------- */
const VISTA={inteiro:{de:[.75,.35,.8],r:92,c:[2,2,14]},solto:{de:[-.5,-.75,.75],r:152,c:[-10,6,29]},corte:{de:[1,-.28,.22],r:58,c:[0,-2,16]}};
function vista(){motor.updateMatrixWorld(true);const v=VISTA[J.modo];return{...v,mundo:new T.Vector3(...v.c).applyMatrix4(gCorpo.matrixWorld)}}

/* ---------- Nomes sobre o 3D ---------- */
const caixaN=cria('div',$('cena').parentElement,null,'rotulos'),NOMES=[],_v=new T.Vector3();
// Quando falta espaço, os primeiros da lista têm preferência.
for(const [id,texto,k,corpo,modos] of [['tp','Sensor TP','tb_sensores',2,'solto'],['injetor','Bico injetor','bi_corpo',0,'inteiro solto corte'],['iacv','IACV','tb_iacv',0,'inteiro solto corte'],
  ['map','Sensor MAP','tb_map',0,'solto'],['iat','Sensor IAT','tb_iat',0,'solto'],['corpo','Corpo do acelerador','tb_corpo',0,'inteiro solto'],['sensores','Sensores MAP, TP e IAT','tb_sensores',0,'inteiro']]){
  const b=cria('button',caixaN,texto);b.type='button';b.tabIndex=-1;b.onclick=()=>escolhe(porId[id]);NOMES.push({b,id,modos:modos.split(' '),fora:Q[k].fora,p:Q[k].ps[corpo].int.boundingBox.getCenter(new T.Vector3())})}
function nomes(){caixaN.hidden=S.tela!=='injecao';if(caixaN.hidden)return;const L=tela.clientWidth,H=tela.clientHeight,us=[],x=J.item;
  for(const n of [...NOMES].sort((a,b)=>(x&&b.id===x.id)-(x&&a.id===x.id))){let ok=n.modos.includes(J.modo);
    if(ok){n.fora.localToWorld(_v.copy(n.p));_v.project(cam);const w=n.w||(n.b.hidden=false,n.w=n.b.offsetWidth),X=(_v.x+1)/2*L,Y=(1-_v.y)/2*H,a=[limita(X+10,6,L-w-6),Y-13,w,26];
      ok=X>0&&X<L&&Y>64&&Y<H-60&&_v.z<1;
      if(ok){let t=0;while(t<3&&us.some(u=>a[0]<u[0]+u[2]+4&&a[0]+a[2]+4>u[0]&&a[1]<u[1]+u[3]+3&&a[1]+a[3]+3>u[1])){t++;a[1]=Y-13+[0,30,-30,58][t]}ok=t<3;if(ok){us.push(a);n.b.style.transform=`translate(${a[0].toFixed(1)}px,${a[1].toFixed(1)}px)`}}}
    n.b.hidden=!ok;n.b.setAttribute('aria-pressed',!!x&&x.id===n.id)}}

/* ---------- Painel ---------- */
const botoes=[...$('i-modos').children];
for(const b of botoes)b.onclick=()=>{J.modo=b.dataset.m;J.item=null;atualiza(true)};
const caixaL=$('i-lista');for(const x of ITENS){const li=cria('li',caixaL),b=cria('button',li,x.n);b.type='button';b.onclick=()=>escolhe(J.item===x?null:x);x.li=li;x.b=b}
const ficha=cria('div',null,null,'ficha');
function atualiza(camera){for(const b of botoes)b.setAttribute('aria-pressed',b.dataset.m===J.modo);
  $('aviso').textContent=J.item?J.item.n:'Corpo do acelerador';mostraFicha();alvos();app.aplicaOp();if(camera)app.enquadra(true)}
function mostraFicha(){const x=J.item;for(const i of ITENS)i.b.setAttribute('aria-expanded',i===x);ficha.remove();if(!x)return;ficha.replaceChildren();cria('p',ficha,x.t);
  if(x.dados){const d=cria('dl',ficha,null,'leituras');for(const [a,b] of x.dados){const l=cria('div',d);cria('dt',l,a);cria('dd',l,b)}}
  const par=(t,v,c)=>{if(!v)return;const p=cria('p',ficha,null,c||'');cria('b',p,t+' ');p.append(v)};
  par('Se falhar:',x.falha);par('Cuidado:',x.cuidado,'cuidado');x.li.append(ficha)}
function escolhe(x){const antes=J.modo;J.item=x;
  if(x&&J.modo==='corte'&&x.lista.some(k=>SEN_LADO.has(k)))J.modo='inteiro';   // no corte, o lado dos sensores não aparece
  atualiza(J.modo!==antes);
  if(x)requestAnimationFrame(()=>{const palco=document.querySelector('.palco'),painel=document.querySelector('.painel'),cel=getComputedStyle(palco).position==='sticky',topo=cel?palco.offsetHeight+8:painel.getBoundingClientRect().top+8;
    (cel?window:painel).scrollBy({top:x.li.getBoundingClientRect().top-topo,behavior:parado?'auto':'smooth'})})}

return{J,Q,alvos,arruma,escolhe,vista,nomes,passo,
  entra(){atualiza(false)},
  toca(p){const x=p&&itemDaPeca[p.id];if(x)escolhe(x);else if(p&&p.n)$('aviso').textContent=p.n;else if(J.item)escolhe(null)}}};
