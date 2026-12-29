/* Tela "Desmontar": tocar em uma peça pinta ela de vermelho e o botão Ocultar tira ela do motor. Vale para cada parafuso.
   Usa o espaço das telas a mais de app.js. As cores e tamanhos ficam em desmonta.css. Endereço: #desmontar
   No modelo, muitos parafusos vêm presos na tampa ou juntos em uma peça só. separa() acha cada um pela cor e faz dele uma peça à parte. */
(window.TELAS_EXTRA=window.TELAS_EXTRA||[]).push({id:'desmontar',cria(app){
'use strict';
const {T,P,cria,itemDe,cam,orb,render}=app,tela=document.getElementById('cena'),palco=document.querySelector('.palco');
const COR_PARAFUSO='#d9d7cb', OUTRA_COR={bomba_oleo:'#a2abb3'};   // a cor dos parafusos em motor-modelo.js
// Peças em que essa cor não é parafuso, ou é um detalhe que não sai sozinho.
const NAO=/^(carcaca_|cabecote|corpo_acelerador|eixo_|vela|rol_|sensor_|interruptor|comando|coroa|biela|virabrequim|campana|estator|estrela|braco_|balancim|parafuso_lat|gerador|bujao|medidor|garra_)/;
const SO=/paraf|^porcas_|^trava_eixo|^tb_tampa\.1$/;   // aqui a peça inteira é parafuso
// Parafusos que são uma peça à parte e saem junto com o que eles prendem, se ainda estiverem no lugar.
const PRENDE={base:'base_estator',pair:'tubo_pair',lat_dir:'tampa_lateral_dir',ar:'tampa_ar',carb:'carburador',cuba:'cuba',afogador:'placa_afogador',corpo:'corpo_acelerador',injetor:'junta_injetor',pinhao:'tampa_pinhao',filtro:'tampa_filtro',protetor:'protetor_dir',
  acionador:'acionador_tensor',unidade:'unidade_sensores',livre:'roda_livre',separador:'separador_oleo',placa_rol:'placas_rolamento',bomba:'corpo_bomba',carcaca:'carcaca_dir carcaca_esq',tampa:'tampa_cabecote',tampa_lat:'tampa_lateral',tampa_lateral:'tampa_cabecote',conexao:'tb_conexao',sensores:'tb_sensores',tb_tampa:'tb_tampa',suporte:'tb_suporte_cabo',eixo_bal:'suporte_balancins',suporte_bal:'suporte_balancins',cabecote:'cabecote',isolador:'isolador'};
if(window.MOTO.cilindros)Object.assign(PRENDE,{bomba:'corpo_bomba_b',montagem_bomba:'corpo_bomba_b',carcaca:'carcaca_inf',mancal_vira:'carcaca_inf',mancal:'mancal_comando_b1',placa_guia:'placa_guia_corrente',placa_emb:'placa_molas_emb',placa_bal:'placa_rol_bal',suporte_bal:'suporte_balanceiro',placa_rol:'placa_rol1',contato:'capa_sensor_marcha',interruptores:'interruptor_neutro interruptor_eixo',corpo:'placa_corpo',injetor:'linha_combustivel',partida:'motor_partida',biela:'capa_biela',biela_2:'capa_biela_2',eixo_bal:'eixo_bal_esc',eixo_pedal:'suporte_eixo_pedal',galeria:'cabecote',junta_agua:'junta_agua',bomba_agua:'corpo_bomba_agua',capa_traseira:'capa_traseira_dir',fiacao:'tampa_fiacao',termostato:'tampa_termostato',sensor:'sensor_pulso',estator:'estator',tampa_pinhao:'tampa_pinhao',rol_tambor:'rol_tambor',placa_eixo_pedal:'placa_eixo_pedal',pair:'tampa_pair'});   // Africa Twin
if(P.haste_adm)Object.assign(PRENDE,{pinhao:'placa_pinhao',bomba:'bomba_oleo'});   // Fan 2008

/* ---------- Separa os parafusos ---------- */
const inicial=r=>r.padrao?r.padrao.g:r.o.geometry;
// Junta os triângulos que se encostam. so = quais vértices entram. Devolve [{tri,min,max}].
function pedacos(g,so){const p=g.attributes.position.array,I=g.index.array,no=new Map(),rep=new Int32Array(p.length/3).fill(-1),pai=[];
  const raiz=x=>{while(pai[x]!==x)x=pai[x]=pai[pai[x]];return x},q=v=>Math.round(v*64)+32768;
  for(let i=0;i<rep.length;i++)if(so(i)){const k=(q(p[i*3])*65536+q(p[i*3+1]))*65536+q(p[i*3+2]);let n=no.get(k);if(n===undefined){n=pai.length;pai.push(n);no.set(k,n)}rep[i]=n}
  for(let i=0;i<I.length;i+=3){const a=rep[I[i]];if(a<0)continue;for(const j of [1,2]){const b=rep[I[i+j]];if(b>=0)pai[raiz(b)]=raiz(a)}}
  const m=new Map();for(let i=0;i<I.length;i+=3){if(rep[I[i]]<0)continue;const k=raiz(rep[I[i]]);let c=m.get(k);if(!c)m.set(k,c={tri:[],min:[1e9,1e9,1e9],max:[-1e9,-1e9,-1e9]});c.tri.push(i);
    for(let j=0;j<3;j++)for(let e=0;e<3;e++){const v=p[I[i+j]*3+e];if(v<c.min[e])c.min[e]=v;if(v>c.max[e])c.max[e]=v}}
  return[...m.values()]}
const encosta=(a,b,f)=>[0,1,2].every(e=>a.min[e]<=b.max[e]+f&&b.min[e]<=a.max[e]+f);
const dentro=(a,b,f)=>[0,1,2].every(e=>a.min[e]>=b.min[e]-f&&a.max[e]<=b.max[e]+f);
function soma(a,b){a.tri=a.tri.concat(b.tri);for(let e=0;e<3;e++){a.min[e]=Math.min(a.min[e],b.min[e]);a.max[e]=Math.max(a.max[e],b.max[e])}}
const lados=c=>c.max.map((v,e)=>v-c.min[e]).sort((a,b)=>a-b);
function separa(id,r){const g=inicial(r),so=SO.test(id);if(!g.index)return null;
  if(so){ // a peça inteira são parafusos: a cabeça e a haste se juntam de novo
    const l=pedacos(g,()=>true).sort((a,b)=>b.tri.length-a.tri.length);for(let mudou=true;mudou;){mudou=false;for(let i=0;i<l.length;i++)for(let j=l.length-1;j>i;j--)if(encosta(l[i],l[j],.3)){soma(l[i],l[j]);l.splice(j,1);mudou=true}}
    return l.length>1?{l,resto:null}:null}   // um parafuso só já é uma peça
  if(r.inj||NAO.test(id)||!g.attributes.color)return null;
  const c=new T.Color(OUTRA_COR[id]||COR_PARAFUSO),a=g.attributes.color.array,eh=i=>Math.abs(a[i*3]-c.r)+Math.abs(a[i*3+1]-c.g)+Math.abs(a[i*3+2]-c.b)<1e-3;let tem=false;for(let i=0;i<a.length/3&&!tem;i++)tem=eh(i);if(!tem)return null;
  const fino=id==='pedal'?5:/^(tampa_filtro|bomba_oleo)$/.test(id)?.7:1.6;   // altura mínima da cabeça, em mm
  const todos=pedacos(g,eh),l=todos.filter(x=>{const d=lados(x);return x.tri.length>=30&&d[2]<=19&&d[1]>=6&&d[0]>=fino&&d[1]/d[2]>.6});if(!l.length)return null;
  const outros=todos.filter(x=>!l.includes(x)).concat(pedacos(g,i=>!eh(i)));   // o fundo do encaixe da chave tem outra cor
  for(const x of outros){const y=l.find(y=>dentro(x,y,.4));if(y)soma(y,x)}
  const usados=new Set(l.flatMap(x=>x.tri)),resto=[];for(let i=0;i<g.index.count;i+=3)if(!usados.has(i))resto.push(i);return resto.length?{l,resto}:null}   // sem resto, a peça inteira é um parafuso só

// Tampinha no lugar do parafuso: o assento de metal com o furo escuro no meio.
const ASSENTO=[new T.MeshStandardMaterial({color:'#a9acae',metalness:.9,roughness:.42,side:T.DoubleSide}),new T.MeshBasicMaterial({color:'#101112',side:T.DoubleSide})];
function circulo(l,a,b){ // centro do círculo que melhor passa pelos pontos
  if(l.length<5)return null;const M=l.map(q=>[q[a],q[b]]),x0=M[0][0],y0=M[0][1];let A=0,B=0,C=0,D=0,E=0,F=0,G=0,H=0;const n=M.length;
  for(const q of M){const x=q[0]-x0,y=q[1]-y0,z=x*x+y*y;A+=x*x;B+=x*y;C+=y*y;D+=x;E+=y;F+=x*z;G+=y*z;H+=z}
  const p=A-D*D/n,q=B-D*E/n,r=C-E*E/n,s=(F-D*H/n)/2,t=(G-E*H/n)/2,d=p*r-q*q;if(Math.abs(d)<1e-6)return null;const m=[0,0,0];m[a]=x0+(s*r-t*q)/d;m[b]=y0+(p*t-q*s)/d;return m}
function furo(id,g,c){const p=g.attributes.position.array,I=g.index.array,k=i=>[0,1,2].map(e=>Math.round(p[i*3+e]*64)).join(),ar=new Map();
  for(const t of c.tri)for(let j=0;j<3;j++){const a=I[t+j],b=I[t+(j+1)%3],ka=k(a),kb=k(b);if(ka===kb)continue;const v=kb+'|'+ka;if(ar.has(v))ar.delete(v);else ar.set(ka+'|'+kb,[ka,kb,a])}
  const prox=new Map();for(const [a,b,i] of ar.values())prox.set(a,[b,i]);
  const V=[],A=[],B=[];while(prox.size){let n=prox.keys().next().value;const v=[];while(prox.has(n)){const [b,i]=prox.get(n);prox.delete(n);v.push([p[i*3],p[i*3+1],p[i*3+2]]);n=b}if(v.length<5)continue;
    // e = direção do parafuso, a medida mais curta da cabeça. Quando a cabeça entra na parede da tampa, o contorno sobe: a base é a altura em que ele passa mais tempo.
    const e=[0,1,2].sort((x,y)=>(c.max[x]-c.min[x])-(c.max[y]-c.min[y]))[0],[a,b]=[0,1,2].filter(x=>x!==e),alt=v.map(q=>q[e]),sobe=Math.max(...alt)-Math.min(...alt);
    let base=null,m=[0,1,2].map(x=>v.reduce((s,q)=>s+q[x],0)/v.length);
    if(sobe>.5&&/^tampa_/.test(id)){const n={};for(const h of alt){const k=Math.round(h*5);n[k]=(n[k]||0)+1}base=Object.entries(n).sort((x,y)=>y[1]-x[1])[0][0]/5;m=circulo(v.filter(q=>Math.abs(q[e]-base)<.25),a,b)||m;m[e]=base}
    const raio=q=>Math.hypot(q[0]-m[0],q[1]-m[1],q[2]-m[2]),pe=base==null?v:v.map(q=>{const r=[...q];r[e]=base;return r}),R=pe.reduce((s,q)=>s+raio(q),0)/v.length;if(R<2)continue;const r=Math.min(3.1,R*.55),o=V.length/3,N=v.length;
    for(const q of v)V.push(...q);for(const q of pe)V.push(...q);for(const q of pe){const f=Math.min(r,raio(q)*.85)/raio(q);V.push(...q.map((x,i)=>m[i]+(x-m[i])*f))}V.push(...m);
    for(let i=0;i<N;i++){const j=(i+1)%N;for(const d of base==null?[N]:[0,N])A.push(o+d+i,o+d+j,o+d+N+i,o+d+j,o+d+N+j,o+d+N+i);B.push(o+2*N+i,o+2*N+j,o+3*N)}}
  if(!A.length)return null;const h=new T.BufferGeometry();h.setAttribute('position',new T.BufferAttribute(new Float32Array(V),3));h.setIndex(A.concat(B));h.addGroup(0,A.length,0);h.addGroup(A.length,B.length,1);h.computeVertexNormals();return h}

/* ---------- Unidades: cada coisa que se toca e se tira ----------
   {k, n nome, de (o que o parafuso prende), x item da aba Peças, ids, m (malha do parafuso), furo, dono, grupo} */
const U=[],porPeca={},cortes={};let pronto=false;
const visivel=id=>!P[id].inj||app.NO_MOTOR.has(id);
const singular=t=>/^Parafuso/.test(t)?t.replace(/^Parafusos/,'Parafuso'):'Parafuso: '+t;
function nomeDe(id){const k=id.replace(/\.\d+$/,''),x=itemDe[id];return (window.INJ_OUTRAS||{})[k]||(x?x.n:P[id].p.n)}
function malha(r,c){const m=new T.Mesh(new T.BufferGeometry(),r.o.material);m.matrixAutoUpdate=false;m.visible=false;r.o.parent.add(m);
  const I=inicial(r).index.array;m.userData.ix=new T.BufferAttribute(Uint32Array.from(c.tri.flatMap(t=>[I[t],I[t+1],I[t+2]])),1);m.userData.meio=new T.Vector3(...c.min.map((v,e)=>(v+c.max[e])/2));return m}
function prepara(){if(pronto)return;pronto=true;const juntos={};
  for(const id in P){if(!visivel(id))continue;const r=P[id],s=separa(id,r),nome=id.replace(/\.\d+$/,''),so=s&&!s.resto;
    if(!so){const j=r.inj?nome:(id.match(/^(mola_(adm|esc)(_int)?)\d$/)||[])[1];   // cada mola de válvula vem em seis pedaços
      let u=j&&juntos[j];if(u)u.ids.push(id);else{u={k:j||id,ids:[id],x:itemDe[id]||null,id,parafuso:SO.test(id)};U.push(u);if(j)juntos[j]=u}porPeca[id]=u}
    if(s){cortes[id]={resto:s.resto&&new T.BufferAttribute(Uint32Array.from(s.resto.flatMap(t=>[0,1,2].map(j=>inicial(r).index.array[t+j]))),1),us:[]};
      s.l.forEach((c,i)=>{const u={k:id+'#'+i,ids:[],m:malha(r,c),x:itemDe[id]||null,id,grupo:id,dono:so?null:porPeca[id],parafuso:true,de:so?null:id},h=!so&&furo(id,inicial(r),c);
        u.m.userData.peca={id:u.k,n:'',u};if(h){u.furo=new T.Mesh(h,ASSENTO);u.furo.matrixAutoUpdate=false;u.furo.visible=false;r.o.parent.add(u.furo)}U.push(u);cortes[id].us.push(u)})}}
  // Os parafusos que são peça à parte também sabem o que prendem.
  for(const u of U)if(u.parafuso&&!u.dono){const b=u.id.replace(/\.\d+$/,'').replace(/^(tb_)?(paraf(uso)?s?|porcas)_/,''),l=(PRENDE[b]||b).split(' ').map(x=>U.find(y=>!y.parafuso&&y.k===x)).filter(Boolean);if(l.length)u.prende=l}}
const nome=u=>{const n=nomeDe(u.id);return u.de?'Parafuso':u.grupo?singular(n):n};
const nomeInteiro=u=>u.de?'Parafuso: '+nomeDe(u.id):nome(u);

/* ---------- O que está fora e o que está escolhido ---------- */
const fora=new Set(),feitos=[];let sel=null,direto=false;
const VERM=new T.MeshStandardMaterial({color:'#e3141c',metalness:.15,roughness:.42,emissive:'#d1191f',emissiveIntensity:.38});
const materiais=new Map();
function pinta(){for(const [o,m] of materiais)o.material=m;materiais.clear();if(!sel)return;for(const o of sel.m?[sel.m]:sel.ids.map(id=>P[id].o)){materiais.set(o,o.material);o.material=VERM}}
function aplica(){for(const id in P){const u=porPeca[id];P[id].alvo=P[id].op=u&&!fora.has(u)?1:0}
  for(const u of U)if(u.m){const o=fora.has(u);u.m.visible=!o;if(u.furo)u.furo.visible=o&&!fora.has(u.dono)}
  pinta();render.shadowMap.needsUpdate=true}
// Junto com a tampa saem os parafusos dela que ainda estão no lugar.
const levaJunto=u=>U.filter(y=>!fora.has(y)&&y!==u&&(y.dono===u||y.prende&&y.prende.includes(u)));
function tira(us){us=us.filter(u=>!fora.has(u));if(!us.length)return;const l=[...new Set(us.flatMap(u=>[u,...levaJunto(u)]))];l.forEach(u=>fora.add(u));feitos.push(l);sel=null;aplica();desenha()}
function desfaz(){const l=feitos.pop();if(!l)return;l.forEach(u=>fora.delete(u));sel=null;aplica();desenha()}
function poe(u){const l=[u];if(u.dono&&fora.has(u.dono))l.push(u.dono);l.forEach(x=>fora.delete(x));   // o parafuso só volta com a tampa dele no lugar
  for(let i=feitos.length-1;i>=0;i--){feitos[i]=feitos[i].filter(x=>!l.includes(x));if(!feitos[i].length)feitos.splice(i,1)}sel=u;aplica();desenha()}
function tudo(){fora.clear();feitos.length=0;sel=null;aplica();desenha()}
function escolhe(u){sel=u;pinta();desenha()}
const iguais=u=>u.grupo?cortes[u.grupo].us.filter(x=>!fora.has(x)):[];

/* ---------- Toque ---------- */
const raio=new T.Raycaster(),_v=new T.Vector3(),_w=new T.Vector3();
const malhas=()=>U.filter(u=>u.m&&u.m.visible).map(u=>u.m);
// No celular o dedo é maior que o parafuso: vale o parafuso à vista mais perto do toque.
function perto(e){const q=tela.getBoundingClientRect(),x=e.clientX-q.left,y=e.clientY-q.top,l=[];
  for(const m of malhas()){_v.copy(m.userData.meio).applyMatrix4(m.matrixWorld);_w.copy(_v).project(cam);const d=Math.hypot((_w.x+1)/2*q.width-x,(1-_w.y)/2*q.height-y);if(d<14)l.push({m,d,x:_w.x,y:_w.y})}
  l.sort((a,b)=>a.d-b.d);if(!l.length)return null;const todas=malhas();for(const id in P)if(P[id].o.visible)todas.push(P[id].o);
  for(const c of l.slice(0,3)){raio.setFromCamera(new T.Vector2(c.x,c.y),cam);const h=raio.intersectObjects(todas,false)[0];if(h&&h.object===c.m)return c.m.userData.peca.u}return null}
function toca(p,item,e){let u=p?p.u||porPeca[p.id]:null;if(!(u&&u.m)&&e&&e.pointerType==='touch')u=perto(e)||u;
  if(!u){escolhe(null);return}if(direto)tira([u]);else escolhe(u)}

// Sem isto, o mesmo toque também apertaria o botão que acabou de aparecer embaixo do dedo.
tela.addEventListener('touchend',e=>{if(document.body.dataset.tela==='desmontar')e.preventDefault()},{passive:false});

/* ---------- Painel e botões ---------- */
const bot=(pai,txt,cl,f)=>{const b=cria('button',pai,txt,cl);b.type='button';b.onclick=f;return b};
const painel=cria('div',null,null,'desmonta');
cria('h2',painel,'Desmontar o motor');
cria('p',painel,'Toque em uma peça ou em um parafuso. A peça fica vermelha e você pode ocultar.');
const modo=cria('div',painel,null,'vistas');modo.setAttribute('role','group');modo.setAttribute('aria-label','O que o toque faz');
const mEsc=bot(modo,'Tocar e escolher','',()=>{direto=false;desenha()}),mDir=bot(modo,'Tocar e ocultar','',()=>{direto=true;sel=null;pinta();desenha()});
const ficha=cria('div',painel,null,'dz-ficha');ficha.setAttribute('aria-live','polite');
const listaT=cria('h3',painel,''),lista=cria('ul',painel,null,'dz-lista');
// Sobre o 3D: a peça escolhida, com o botão de ocultar, e o desfazer sempre à mão.
const cima=cria('div',palco,null,'dz-cima'),bDes=bot(cima,'Desfazer','',desfaz),bTudo=bot(cima,'Montar tudo','',tudo);
const barra=cria('div',palco,null,'dz-barra'),bNome=cria('strong',barra),bOc=bot(barra,'Ocultar','principal',()=>sel&&tira([sel]));

function desenha(){
  mEsc.setAttribute('aria-pressed',!direto);mDir.setAttribute('aria-pressed',direto);cima.hidden=!fora.size;bDes.disabled=!feitos.length;
  barra.hidden=!sel;if(sel)bNome.textContent=nomeInteiro(sel);palco.classList.toggle('dz-escolhida',!!sel);
  ficha.textContent='';ficha.hidden=!sel;
  if(sel){const u=sel;cria('h3',ficha,nomeInteiro(u));if(u.x&&!u.de&&u.x.t)cria('p',ficha,u.x.t);
    const j=levaJunto(u).length;if(j)cria('p',ficha,j===1?'O parafuso que ainda está nela sai junto.':`Os ${j} parafusos que ainda estão nela saem juntos.`,'nota');
    const b=cria('div',ficha,null,'p-botoes');bot(b,'Ocultar','principal',()=>tira([u]));const ig=iguais(u);if(ig.length>1)bot(b,`Ocultar os ${ig.length} parafusos iguais`,'',()=>tira(ig));
    if(u.x)bot(b,'Ver a peça','',()=>app.abrePeca(u.x))}
  listaT.textContent=fora.size?`Fora do motor: ${fora.size} de ${U.length}`:'Nenhuma peça fora do motor';lista.textContent='';
  // Uma linha por peça, da última que saiu para a primeira. Parafusos iguais ficam na mesma linha.
  const linhas=new Map();for(const l of [...feitos].reverse())for(const u of l){if(!fora.has(u))continue;const k=u.grupo?u.grupo+'#':u.k;if(linhas.has(k))linhas.get(k).push(u);else linhas.set(k,[u])}
  for(const us of linhas.values()){const li=cria('li',lista);cria('span',li,nomeInteiro(us[0])+(us.length>1?` (${us.length})`:''));const b=bot(li,'Pôr de volta','',()=>poe(us[0]));b.setAttribute('aria-label','Pôr de volta: '+nomeInteiro(us[0]))}}

addEventListener('keydown',e=>{if(document.body.dataset.tela!=='desmontar'||/^(INPUT|TEXTAREA)$/.test(e.target.tagName)||document.querySelector('dialog[open]'))return;
  if((e.key==='Delete'||e.key==='Backspace')&&sel){e.preventDefault();tira([sel])}else if(e.key==='Escape'&&sel)escolhe(null);else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();desfaz()}});

function veste(){prepara();materiais.clear();app.mostra({solidas:new Set(Object.keys(porPeca)),real:true});
  // Os parafusos usam os mesmos pontos e o mesmo metal da peça de onde saíram.
  for(const id in cortes){const r=P[id],c=cortes[id],g=r.o.geometry,com=ix=>{const n=new T.BufferGeometry();for(const k in g.attributes)n.setAttribute(k,g.attributes[k]);n.setIndex(ix);n.boundingBox=g.boundingBox;n.boundingSphere=g.boundingSphere;return n};
    if(!c.geo){c.geo=c.resto&&com(c.resto);c.us.forEach(u=>u.m.geometry=com(u.m.userData.ix))}
    if(c.geo)r.o.geometry=c.geo;
    for(const u of c.us){u.m.material=r.o.material;u.m.castShadow=u.m.receiveShadow=true;for(const m of [u.m,u.furo])if(m){m.matrix.copy(r.o.matrix);m.matrixWorldNeedsUpdate=true}}}}

return window.DESMONTA={painel,toca,malhas,
  // A Vista explodida (explode.js) usa as mesmas unidades: o motor inteiro à vista, com cada parafuso já solto da peça dele.
  unidades(){veste();return U},nome:nomeInteiro,
  alvos(){veste();aplica();desenha()},
  vista(){const ids=Object.keys(porPeca).filter(id=>!fora.has(porPeca[id]));if(!ids.length||ids.length>Object.keys(porPeca).length*.8)return app.VISTAS.fechado;return{...app.vistaDe(ids),de:app.VISTAS.fechado.de}},
  passo(){orb.minDistance=30},
  sai(){for(const [o,m] of materiais)o.material=m;materiais.clear();for(const u of U)if(u.m){u.m.visible=false;if(u.furo)u.furo.visible=false}},
  _:{U,fora,tira,desfaz,tudo,escolhe,poe,cortes,nomeInteiro,sel:()=>sel}}}});
