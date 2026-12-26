/* Aba do carburador (Pop 100) e da injeção eletrônica (Pop 110i e Biz 125).
   Usa as peças do próprio motor, que estão em motor-modelo-100.js, motor-modelo-110.js e motor-modelo-125.js.
   Os textos ficam em textos-injecao-100.js, textos-injecao-110.js e textos-injecao-125.js. Nas Bros quem cuida dessa aba é o injecao.js. */
window.criaInjecao=function(app){
'use strict';
const {T,motor,P,S,cam,tela,limita,cria,parado}=app,$=id=>document.getElementById(id);
const CARB=window.MOTO.id==='100', BIZ=window.MOTO.id==='125';

/* ---------- Para onde cada peça vai quando o conjunto é desmontado, em mm: [esquerda, para trás, para cima] ---------- */
const SAI=CARB?{
  oring_coletor:[0,-46,-26],isolador:[0,-40,-14],oring_coletor2:[0,-34,-3],coletor:[0,-26,10],parafusos_coletor:[0,-26,62],
  junta_carburador:[0,2,10],parafusos_carb:[0,-52,30],carburador:[0,34,10],afogador:[0,78,10],
  junta_cuba:[0,34,-12],valvula_boia:[0,34,-20],gicleur_lenta:[0,34,-24],gicleur_agulha:[0,34,-17],pulverizador:[0,34,-24],gicleur_principal:[0,34,-32],parafuso_dreno_cuba:[36,34,-62],oring_dreno_cuba:[22,34,-62],boia:[0,34,-42],cuba:[0,34,-62],
  parafusos_ar:[88,34,10],tampa_ar:[74,34,10],mola_ar:[62,34,10],diafragma_ar:[50,34,10],
  parafuso_lenta:[34,34,10],parafuso_mistura:[52,34,10],mola_mistura:[38,34,10],arruela_mistura:[30,34,10],oring_mistura:[22,34,10],agulha_carb:[0,34,48],pistonete:[0,34,62],mola_carb:[0,34,80],tampa_carb:[0,34,100]
}:BIZ?{
  oring_coletor:[0,-14,-42],parafusos_coletor:[0,-34,16],coletor:[0,-8,-18],abracadeira:[0,2,4],corpo_acelerador:[0,14,28],parafuso_ar_lenta:[-62,14,28],mola_ar_lenta:[-46,14,28],oring_ar_lenta:[-28,14,28],
  borboleta:[36,14,28],mola_borboleta:[62,14,28],suporte_cabo_acel:[40,0,58],parafuso_sup_cabo:[40,-6,80],
  unidade_sensores:[-40,14,28],parafusos_unidade:[-66,14,28],
  anel_injetor:[0,30,36],injetor:[0,46,44],anel_injetor2:[0,60,51],junta_injetor:[0,74,58],parafusos_injetor:[0,92,68]
}:{
  oring_coletor:[0,-14,-40],isolador:[0,-8,-28],oring_coletor2:[0,-3,-16],coletor:[0,4,-4],parafusos_coletor:[0,20,48],
  parafusos_injetor:[18,-62,52],junta_injetor:[0,-52,44],anel_injetor2:[0,-38,32],injetor:[0,-28,24],anel_injetor:[0,-16,14],
  oring_corpo:[0,22,6],corpo_acelerador:[0,44,8],parafusos_corpo:[0,2,40],borboleta:[-34,44,8],tampa_acelerador:[-74,44,8],
  sensor_tp:[34,44,8],oring_mistura:[0,46,34],mola_mistura:[0,48,46],parafuso_mistura:[0,50,62],suporte_cabo_acel:[-22,34,46],parafuso_sup_cabo:[-22,30,68]};

/* ---------- Itens da lista ---------- */
const ITENS=window.INJ_ITENS,porId={},itemDaPeca={};
for(const x of ITENS){x.lista=x.ids.split(' ');porId[x.id]=x}
// A peça tocada abre o item mais específico (o que tem menos peças).
for(const x of [...ITENS].sort((a,b)=>b.lista.length-a.lista.length))if(!x.motor)for(const k of x.lista)itemDaPeca[k]=x;

/* ---------- O que aparece ---------- */
const J={modo:'inteiro',item:null,explode:0};
const corte=[new T.Plane(new T.Vector3(-1,0,0),-.005)],nada=[];
const noMotor=()=>!!J.item&&!!J.item.motor;   // sensores que ficam longe do corpo do acelerador aparecem no motor inteiro
function alvos(){const sel=J.item&&new Set(J.item.lista),cor=J.modo==='corte'&&!noMotor();
  for(const id in P){const r=P[id],aceso=!!sel&&sel.has(id);r.alvo=noMotor()?(aceso?1:.09):id in SAI?1:0;
    r.mat.clippingPlanes=cor?corte:nada;r.mat.side=cor?T.DoubleSide:T.FrontSide;if(cor&&r.fora)r.alvo=0;
    if(r.face)r.face.visible=cor&&id in SAI;
    for(const m of [r.mat,r.face&&r.face.material])if(m){m.emissive.set(aceso?'#ff9500':0);m.emissiveIntensity=aceso?.4:0}
    r.mat.needsUpdate=true}}
const base={};for(const id in SAI)base[id]=[...P[id].p.m.slice(12,15)];
function separa(k){for(const id in SAI){const m=P[id].o.matrix.elements;for(let i=0;i<3;i++)m[12+i]=base[id][i]+SAI[id][i]*k;P[id].o.matrixWorldNeedsUpdate=true}}
// Fora desta aba, tudo volta para o lugar.
function arruma(){if(S.tela==='injecao')return;if(J.explode){J.explode=0;separa(0)}}
function passo(dt){const ex=J.modo==='solto'&&!noMotor()?1:0;if(J.explode===ex)return;J.explode=parado?ex:J.explode+limita(ex-J.explode,-dt*2.2,dt*2.2);separa(J.explode*J.explode*(3-2*J.explode))}

/* ---------- Câmera ---------- */
const VISTA=BIZ?{inteiro:{de:[.45,1,.4],r:78,c:[4,-112,148]},solto:{de:[1,1,.12],r:138,c:[0,-86,160]},corte:{de:[1,.06,.08],r:64,c:[0,-118,136]}}:CARB?{inteiro:{de:[.8,.75,.45],r:97,c:[0,-98,140]},solto:{de:[1,.42,.25],r:158,c:[0,-68,146]},corte:{de:[1,.06,.08],r:74,c:[0,-98,140]}}
  :{inteiro:{de:[.8,-.55,.5],r:98,c:[0,-138,145]},solto:{de:[.85,-.62,.4],r:138,c:[-6,-118,152]},corte:{de:[1,.06,.08],r:76,c:[0,-138,142]}};
const vista=()=>noMotor()?{de:J.item.motor,r:215,c:window.MOTO.vistas.motor.c}:VISTA[J.modo];

/* ---------- Nomes sobre o 3D ---------- */
const caixaN=cria('div',$('cena').parentElement,null,'rotulos'),_v=new T.Vector3();
// Quando falta espaço, os primeiros da lista têm preferência.
const NOMES=(CARB?[['cuba','Cuba','cuba','inteiro solto corte'],['pistonete','Pistão de aceleração','pistonete','solto corte'],['boia','Boia','boia','solto corte'],['agulha','Agulha','agulha_carb','solto'],
    ['principal','Giclê principal','gicleur_principal','solto corte'],['pulverizador','Pulverizador','pulverizador','solto corte'],['parafusos','Parafuso de mistura','parafuso_mistura','inteiro solto'],['lenta','Giclê de marcha lenta','gicleur_lenta','solto'],['carburador','Carburador','carburador','inteiro solto'],['afogador','Afogador','afogador','inteiro solto'],['coletor','Coletor','coletor','inteiro solto corte']]
  :BIZ?[['injetor','Bico injetor','injetor','inteiro solto corte'],['unidade','Unidade de sensores','unidade_sensores','inteiro solto'],['corpo','Corpo do acelerador','corpo_acelerador','inteiro solto corte'],['borboleta','Borboleta','borboleta','inteiro solto corte'],
    ['conexao','Conexão da gasolina','junta_injetor','inteiro solto'],['lenta','Parafuso da marcha lenta','parafuso_ar_lenta','inteiro solto'],['coletor','Coletor','coletor','inteiro solto corte']]
  :[['injetor','Bico injetor','injetor','inteiro solto corte'],['tp','Sensor TP','sensor_tp','inteiro solto'],['corpo','Corpo do acelerador','corpo_acelerador','inteiro solto corte'],['borboleta','Borboleta','borboleta','solto corte'],
    ['mistura','Parafuso de mistura','parafuso_mistura','inteiro solto'],['conexao','Conexão da gasolina','junta_injetor','solto'],['coletor','Coletor','coletor','inteiro solto corte']])
  .map(([id,texto,k,modos])=>{const b=cria('button',caixaN,texto);b.type='button';b.tabIndex=-1;b.onclick=()=>escolhe(porId[id]);const o=P[k].o;o.geometry.computeBoundingBox();
    return{b,id,modos:modos.split(' '),o,p:o.geometry.boundingBox.getCenter(new T.Vector3())}});
function nomes(){caixaN.hidden=S.tela!=='injecao'||noMotor();if(caixaN.hidden)return;const L=tela.clientWidth,H=tela.clientHeight,us=[],x=J.item;
  for(const n of [...NOMES].sort((a,b)=>(x&&b.id===x.id)-(x&&a.id===x.id))){let ok=n.modos.includes(J.modo);
    if(ok){n.o.localToWorld(_v.copy(n.p));_v.project(cam);const w=n.w||(n.b.hidden=false,n.w=n.b.offsetWidth),X=(_v.x+1)/2*L,Y=(1-_v.y)/2*H,a=[limita(X+10,6,L-w-6),Y-13,w,26];
      ok=X>0&&X<L&&Y>64&&Y<H-60&&_v.z<1;
      if(ok){let t=0;while(t<3&&us.some(u=>a[0]<u[0]+u[2]+4&&a[0]+a[2]+4>u[0]&&a[1]<u[1]+u[3]+3&&a[1]+a[3]+3>u[1])){t++;a[1]=Y-13+[0,30,-30,58][t]}ok=t<3;if(ok){us.push(a);n.b.style.transform=`translate(${a[0].toFixed(1)}px,${a[1].toFixed(1)}px)`}}}
    n.b.hidden=!ok;n.b.setAttribute('aria-pressed',!!x&&x.id===n.id)}}

/* ---------- Painel ---------- */
const TITULO=CARB?'Carburador':'Corpo do acelerador',botoes=[...$('i-modos').children];
for(const b of botoes)b.onclick=()=>{J.modo=b.dataset.m;J.item=null;atualiza(true)};
const caixaL=$('i-lista');for(const x of ITENS){const li=cria('li',caixaL),b=cria('button',li,x.n);b.type='button';b.onclick=()=>escolhe(J.item===x?null:x);x.li=li;x.b=b}
const ficha=cria('div',null,null,'ficha');
function atualiza(camera){for(const b of botoes)b.setAttribute('aria-pressed',b.dataset.m===J.modo);
  $('aviso').textContent=J.item?J.item.n:TITULO;mostraFicha();alvos();app.aplicaOp();if(camera)app.enquadra(true)}
function mostraFicha(){const x=J.item;for(const i of ITENS)i.b.setAttribute('aria-expanded',i===x);ficha.remove();if(!x)return;ficha.replaceChildren();cria('p',ficha,x.t);
  if(x.dados){const d=cria('dl',ficha,null,'leituras');for(const [a,b] of x.dados){const l=cria('div',d);cria('dt',l,a);cria('dd',l,b)}}
  const par=(t,v,c)=>{if(!v)return;const p=cria('p',ficha,null,c||'');cria('b',p,t+' ');p.append(v)};
  par('Se falhar:',x.falha);par('Cuidado:',x.cuidado,'cuidado');x.li.append(ficha)}
function escolhe(x){const antes=J.modo,longe=noMotor();J.item=x;
  if(x&&J.modo==='corte'&&x.lista.every(k=>P[k].fora))J.modo='inteiro';   // no corte, o que fica do outro lado não aparece
  atualiza(J.modo!==antes||longe!==noMotor());
  if(x)requestAnimationFrame(()=>{const palco=document.querySelector('.palco'),painel=document.querySelector('.painel'),cel=getComputedStyle(palco).position==='sticky',topo=cel?palco.offsetHeight+8:painel.getBoundingClientRect().top+8;
    (cel?window:painel).scrollBy({top:x.li.getBoundingClientRect().top-topo,behavior:parado?'auto':'smooth'})})}

return{J,Q:{},alvos,arruma,escolhe,vista,nomes,passo,
  entra(){atualiza(false)},
  toca(p){const x=p&&itemDaPeca[p.id];if(x)escolhe(x);else if(p&&p.n&&p.id in SAI)$('aviso').textContent=p.n;else if(J.item)escolhe(null)}}};
