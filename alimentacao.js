/* Aba do carburador (Pop 100 e Bros 150 KS) e da injeção eletrônica (Pop 110i e Biz 125).
   Usa as peças do próprio motor, que estão em motor-modelo-100.js, motor-modelo-110.js e motor-modelo-125.js.
   Os textos ficam em textos-injecao-100.js, textos-injecao-ks.js, textos-injecao-110.js e textos-injecao-125.js. Nas Bros com injeção quem cuida dessa aba é o injecao.js. */
window.criaInjecao=function(app){
'use strict';
const {T,motor,P,S,cam,tela,limita,cria,parado}=app,$=id=>document.getElementById(id);
const CARB=!!window.MOTO.carburador, KS=window.MOTO.versao==='ks', BIZ=window.MOTO.id==='125';

/* ---------- Para onde cada peça vai quando o conjunto é desmontado, em mm: [esquerda, para trás, para cima] ---------- */
// Na KS o carburador é inclinado: as contas são no quadro dele, [esquerda, do motor para o filtro de ar, para cima].
const INC=17.25*Math.PI/180,inclina=l=>Object.fromEntries(Object.entries(l).map(([k,[x,b,c]])=>[k,[x,b*Math.cos(INC)-c*Math.sin(INC),b*Math.sin(INC)+c*Math.cos(INC)]]));
const SAI=KS?inclina({
  oring_isolador:[0,-30,0],isolador:[0,-14,0],bracadeira:[0,2,0],carburador:[0,34,0],afogador:[0,80,0],
  junta_cuba:[0,34,-12],valvula_boia:[0,34,-20],gicleur_lenta:[0,22,-24],gicleur_agulha:[0,34,-17],pulverizador:[0,34,-24],gicleur_principal:[0,34,-32],
  boia:[0,34,-42],pino_boia:[0,50,-42],cuba:[0,34,-62],parafusos_cuba:[0,34,-80],parafuso_dreno_cuba:[36,34,-62],oring_dreno_cuba:[22,34,-62],
  parafuso_mistura:[0,22,-40],mola_mistura:[0,22,-30],arruela_mistura:[0,22,-24],oring_mistura:[0,22,-18],
  parafuso_lenta:[24,108,-34],oring_lenta:[40,108,-34],
  diafragma_ar:[26,34,-6],mola_ar:[40,34,-6],tampa_ar:[54,34,-6],parafusos_ar:[72,34,-6],
  alavanca_afogador:[44,34,40],placa_afogador:[58,34,40],parafuso_afogador:[80,34,40],
  pistonete:[0,34,66],arruela_agulha:[0,68,66],agulha_carb:[0,68,76],retentor_agulha:[0,68,86],mola_carb:[0,34,92],anel_tampa:[0,34,102],tampa_carb:[0,34,110]
}):CARB?{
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
const alvo=()=>J.modo==='solto'&&!noMotor()?1:0,suave=x=>x*x*(3-2*x);
function passo(dt){const ex=alvo();if(J.explode===ex)return;J.explode=parado?ex:J.explode+limita(ex-J.explode,-dt*2.2,dt*2.2);separa(suave(J.explode))}

/* ---------- Câmera ---------- */
// De onde se olha. A distância sai do tamanho do conjunto e do espaço livre (enquadraLivre, em app.js).
const VISTA=BIZ?{inteiro:[.45,1,.4],solto:[1,1,.12],corte:[1,.06,.08]}:CARB?{inteiro:[.8,.75,.45],solto:[1,.42,.25],corte:[1,.06,.08]}:{inteiro:[.8,-.55,.5],solto:[.85,-.62,.4],corte:[1,.06,.08]};
// Quem enquadra precisa das peças onde elas vão parar, e não no meio do caminho.
const vista=()=>({de:noMotor()?J.item.motor:VISTA[J.modo],pronto(mede){separa(alvo());mede();separa(suave(J.explode))}});

/* ---------- Nomes ao lado do 3D (nomes.js) ---------- */
const ancora=k=>{const o=P[k].o;o.geometry.computeBoundingBox();return{r:P[k],o,p:o.geometry.boundingBox.getCenter(new T.Vector3())}};
const TITULO=CARB?'Carburador':'Corpo do acelerador';
const NOMES=window.criaNomes(app,{itens:ITENS,escolhe:x=>escolhe(x),titulo:TITULO,estado:()=>({modo:noMotor()?'motor':J.modo,item:J.item}),ancoras:x=>x.lista.map(ancora),
  nomes:KS?[['cuba','Cuba',ancora('cuba'),'inteiro solto corte'],['pistonete','Pistão de aceleração',ancora('pistonete'),'solto corte'],['boia','Boia',ancora('boia'),'solto corte'],['agulha','Agulha',ancora('agulha_carb'),'solto'],
    ['principal','Giclê principal',ancora('gicleur_principal'),'solto corte'],['pulverizador','Pulverizador',ancora('pulverizador'),'solto corte'],['parafusos','Parafuso de mistura',ancora('parafuso_mistura'),'solto'],['aceleracao','Parafuso de aceleração',ancora('parafuso_lenta'),'solto'],
    ['lenta','Giclê de marcha lenta',ancora('gicleur_lenta'),'solto'],['carburador','Carburador',ancora('carburador'),'inteiro solto'],['afogador','Afogador',ancora('alavanca_afogador'),'inteiro solto'],['corte','Válvula de corte de ar',ancora('tampa_ar'),'inteiro'],['coletor','Isolador',ancora('isolador'),'inteiro solto corte']]
  :CARB?[['cuba','Cuba',ancora('cuba'),'inteiro solto corte'],['pistonete','Pistão de aceleração',ancora('pistonete'),'solto corte'],['boia','Boia',ancora('boia'),'solto corte'],['agulha','Agulha',ancora('agulha_carb'),'solto'],
    ['principal','Giclê principal',ancora('gicleur_principal'),'solto corte'],['pulverizador','Pulverizador',ancora('pulverizador'),'solto corte'],['parafusos','Parafuso de mistura',ancora('parafuso_mistura'),'inteiro solto'],
    ['lenta','Giclê de marcha lenta',ancora('gicleur_lenta'),'solto'],['carburador','Carburador',ancora('carburador'),'inteiro solto'],['afogador','Afogador',ancora('afogador'),'inteiro solto'],['coletor','Coletor',ancora('coletor'),'inteiro solto corte']]
  :BIZ?[['injetor','Bico injetor',ancora('injetor'),'inteiro solto corte'],['unidade','Unidade de sensores',ancora('unidade_sensores'),'inteiro solto'],['corpo','Corpo do acelerador',ancora('corpo_acelerador'),'inteiro solto corte'],['borboleta','Borboleta',ancora('borboleta'),'inteiro solto corte'],
    ['conexao','Conexão da gasolina',ancora('junta_injetor'),'inteiro solto'],['lenta','Parafuso da marcha lenta',ancora('parafuso_ar_lenta'),'inteiro solto'],['coletor','Coletor',ancora('coletor'),'inteiro solto corte']]
  :[['injetor','Bico injetor',ancora('injetor'),'inteiro solto corte'],['tp','Sensor TP',ancora('sensor_tp'),'inteiro solto'],['corpo','Corpo do acelerador',ancora('corpo_acelerador'),'inteiro solto corte'],['borboleta','Borboleta',ancora('borboleta'),'solto corte'],
    ['mistura','Parafuso de mistura',ancora('parafuso_mistura'),'inteiro solto'],['conexao','Conexão da gasolina',ancora('junta_injetor'),'solto'],['coletor','Coletor',ancora('coletor'),'inteiro solto corte']]});

/* ---------- Painel ---------- */
const botoes=[...$('i-modos').children];
for(const b of botoes)b.onclick=()=>{J.modo=b.dataset.m;J.item=null;atualiza(true)};
const caixaL=$('i-lista');for(const x of ITENS){const li=cria('li',caixaL),b=cria('button',li,x.n);b.type='button';b.onclick=()=>escolhe(J.item===x?null:x);x.li=li;x.b=b}
NOMES.numera();
const ficha=cria('div',null,null,'ficha');
function atualiza(camera){for(const b of botoes)b.setAttribute('aria-pressed',b.dataset.m===J.modo);
  NOMES.diz(J.item?J.item.n:'');mostraFicha();alvos();app.aplicaOp();if(camera)app.enquadra(true)}
function mostraFicha(){const x=J.item;for(const i of ITENS)i.b.setAttribute('aria-expanded',i===x);ficha.remove();if(!x)return;ficha.replaceChildren();cria('p',ficha,x.t);
  if(x.dados){const d=cria('dl',ficha,null,'leituras');for(const [a,b] of x.dados){const l=cria('div',d);cria('dt',l,a);cria('dd',l,b)}}
  const par=(t,v,c)=>{if(!v)return;const p=cria('p',ficha,null,c||'');cria('b',p,t+' ');p.append(v)};
  par('Se falhar:',x.falha);par('Cuidado:',x.cuidado,'cuidado');x.li.append(ficha)}
function escolhe(x){const antes=J.modo,longe=noMotor();J.item=x;
  if(x&&J.modo==='corte'&&x.lista.every(k=>P[k].fora))J.modo='inteiro';   // no corte, o que fica do outro lado não aparece
  atualiza(J.modo!==antes||longe!==noMotor());
  if(x)requestAnimationFrame(()=>{const palco=document.querySelector('.palco'),painel=document.querySelector('.painel'),cel=getComputedStyle(palco).position==='sticky',topo=cel?palco.offsetHeight+8:painel.getBoundingClientRect().top+8;
    (cel?window:painel).scrollBy({top:x.li.getBoundingClientRect().top-topo,behavior:parado?'auto':'smooth'})})}

return{J,Q:{},alvos,arruma,escolhe,vista,nomes:NOMES.poe,livre:NOMES.livre,mira:NOMES.mira,passo,
  entra(){atualiza(false)},
  toca(p){const x=p&&itemDaPeca[p.id];if(x)escolhe(x);else if(p&&p.n&&p.id in SAI)NOMES.diz(p.n);else if(J.item)escolhe(null)}}};
