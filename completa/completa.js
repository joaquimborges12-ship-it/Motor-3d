'use strict';
/* Moto completa: a moto inteira, um sistema e uma peça. O 3D fica em cena.js, e a lista de peças em <moto>/pecas.js. A moto vem do endereço (?moto=), e sem isso é a Bros 160.
   Endereços: #sistema e #sistema/peca. #desmontar e #sistema/desmontar: tocar nas peças e tirar uma a uma.
   Peça tirada num lugar está fora em todos: o que saiu fica em `feitos`, e cena.ocultas e cena.meias saem dele. */
(()=>{
const $=s=>document.querySelector(s),D=COMPLETA,painel=$('#painel'),palco=$('#palco'),regua=$('#regua'),puxa=regua.querySelector('input'),numeros=$('#numeros'),riscos=numeros.querySelector('svg'),etiqueta=$('#nome-peca'),pequena=matchMedia('(max-width:860px) and (min-height:481px),(max-width:559px)');
const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),limpo=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const pecaDe=new Map(D.pecas.map(p=>[p.id,p])),sisDe=new Map(D.sistemas.map(s=>[s.id,s])),dele=s=>s.grupos.flatMap(g=>g.pecas);
const SETA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',LUPA='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/></svg>';
const cena=criaCompleta({tela:$('#tela'),palco,dados:D,caminhos:ARQUIVOS,aoTocar:(id,modo)=>{const [s,p]=alvo();if(!pronta)return;if(modo)return toca(id);if(id&&id!==(p&&s+'/'+p))vai(id);else if(!p&&grupo[s])abreGrupo(s,null);else sobe()},aoMexer:parou=>{poeNome();parou?poeNumeros():numeros.classList.add('some')}});
window.completa=cena;document.title='Moto completa em 3D: '+D.nome+', '+D.anos;$('.topo h1').textContent='Moto completa: '+D.nome+', '+D.anos;$('#tela').setAttribute('aria-label',D.nome+' inteira em 3D. Arraste para girar. Toque em uma peça para ver o nome.');
/* o botão da moto e a janela Trocar moto (cartões em motos.js) */
{const b=$('#trocar'),j=$('#troca'),n=document.createElement('span'),v=document.createElement('i'),a=document.createElement('small'),atual=MOTOS_COMPLETA.find(m=>D.nome===m.nome)?.id;v.textContent=', ';a.textContent=D.anos;n.append(D.nome,v,a);b.append(n);b.setAttribute('aria-label','Trocar moto, agora '+D.nome+', '+D.anos);
  cartoesCompletos(j.querySelector('.passos'),{atual});b.onclick=()=>j.showModal();$('#troca-fecha').onclick=()=>j.close();j.onclick=e=>{if(e.target===j)j.close()}}
let pronta=false,busca='';
const alvo=()=>{const [s,...p]=decodeURIComponent(location.hash.slice(1)).split('/'),q=p.join('/');return sisDe.has(s)?[s,pecaDe.has(s+'/'+q)?q:null]:[null,null]},modo=()=>/[#/]desmontar$/.test(decodeURIComponent(location.hash)),nivel=()=>{const [s,p]=alvo();return (s?p?2:1:0)+(modo()?1:0)};
/* O voltar do navegador anda pelos três níveis: descer empilha um endereço por nível, trocar de peça no mesmo nível não */
const url=h=>h?'#'+h:location.pathname+location.search;
function vai(h){const [s,p]=alvo(),n=h.includes('/')?2:1,de=nivel(),sis=h.split('/')[0];if('#'+h===decodeURIComponent(location.hash))return;let d=history.state?.d||0;
  if(de===n)history.replaceState({d},'',url(h));else if(n>de){if(n-de===2)history.pushState({d:++d},'',url(sis));else if(de===1&&s!==sis)history.replaceState({d},'',url(sis));history.pushState({d:++d},'',url(h))}else history.replaceState({d},'',url(h));tela()}
function sobe(){const [s,p]=alvo();if(!s&&!modo())return;const d=history.state?.d||0;if(d>0)return history.back();history.replaceState({d:0},'',url(p||modo()&&s?s:''));tela()}

/* ---------- O painel ---------- */
/* a caixa do filtro de ar está na lista do Motor, mas é presa no quadro: não sai com ele */
const corpo=s=>{const l=dele(s),n=l.filter(id=>!pecaDe.get(id).fora);return n.length?n:l};
/* a mesma peça aparece em dois sistemas (o farol nas Carenagens e na Elétrica): fora num, fora no outro */
const fora=id=>cena.ocultas.has(id)||Object.keys(pecaDe.get(id).malhas).every(n=>cena.oculta(n)),toda=s=>corpo(s).every(fora);
const volta=t=>`<button type="button" class="volta" data-volta>${SETA}${esc(t)}</button>`;
const linha=(p,sub)=>`<li${fora(p.id)?' class="fora"':''}><button type="button" data-peca="${p.id}"><strong>${esc(p.nome)}</strong>${sub?`<small>${esc(sub)}</small>`:p.dado?`<small>${esc(p.dado)}</small>`:''}</button>${fora(p.id)?`<button type="button" class="mostrar" data-mostra="${p.id}" aria-label="Pôr de volta: ${esc(p.nome)}">Pôr de volta</button>`:''}</li>`;
const lista=()=>`<ul class="partes" aria-label="Sistemas">${D.sistemas.map(s=>`<li${toda(s)?' class="fora"':''}><a href="#${s.id}" data-sis="${s.id}" class="seta-vai"><span><strong>${esc(s.nome)}</strong><small>${esc(s.resumo)}</small></span></a>${toda(s)?`<button type="button" class="mostrar" data-mostra="${s.id}" aria-label="Pôr de volta: ${esc(s.nome)}">Pôr de volta</button>`:''}</li>`).join('')}</ul>`;
const ondeFica=p=>{const s=sisDe.get(p.sis),g=s.grupos.find(g=>g.pecas.includes(p.id)).nome;return g===s.nome?g:s.nome+', '+g[0].toLowerCase()+g.slice(1)};
function achadas(){const q=limpo(busca.trim()).split(/\s+/),l=D.pecas.map(p=>{const n=limpo(p.nome),t=n+' '+limpo(NOMES.busca(p)+' '+(p.outros||'')+' '+(p.codigos||[]).map(c=>c[0]).join(' '));return q.every(x=>t.includes(x))?[p,n.startsWith(q[0])?0:q.every(x=>n.includes(x))?1:2]:0}).filter(Boolean).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
  return l.length?`<ul class="pecas achadas" aria-label="Peças encontradas">${l.slice(0,60).map(p=>linha(p,ondeFica(p)+(NOMES.local(p)?'. '+NOMES.local(p):''))).join('')}</ul>`:'<p class="nada">Nenhuma peça com esse nome, código ou localização.</p>'}
function telaMoto(){painel.innerHTML=`<div><h2>${esc(D.nome)}</h2><p class="versao" style="margin:4px 0 0">${esc([D.anos,D.versao].filter(Boolean).join(", "))}</p></div><p>Escolha um sistema, ou toque numa peça.</p><button type="button" class="contorno" data-desmontar="desmontar">Desmontar a moto</button><label class="busca">${LUPA}<input type="search" placeholder="Buscar peça" aria-label="Buscar peça" autocomplete="off" enterkeyhint="search" value="${esc(busca)}"></label><div id="resultado">${busca.trim()?achadas():lista()}</div>${NOMES.copias()}`;
  painel.querySelector('.busca input').oninput=e=>{busca=e.target.value;$('#resultado').innerHTML=busca.trim()?achadas():lista()}}
/* um grupo aberto por vez em cada sistema: a câmera chega nele, e o resto do sistema fica transparente */
const grupo={},idsDe=s=>grupo[s]&&sisDe.get(s).grupos.find(g=>g.nome===grupo[s])?.pecas;
function abreGrupo(s,g){grupo[s]=g;for(const d of painel.querySelectorAll('details'))d.open=d.dataset.grupo===g;
  /* o nome do grupo aberto fica logo abaixo de "Moto inteira" */const d=g&&painel.querySelector('details[open]'),v=painel.querySelector('.volta');if(d){const r=d.getBoundingClientRect().top,alto=pequena.matches?palco.getBoundingClientRect().bottom+v.offsetHeight:painel.getBoundingClientRect().top+(getComputedStyle(v).position==='sticky'?v.offsetHeight:0);if(r<alto||r>innerHeight-120)(pequena.matches?window:painel).scrollBy(0,r-alto)}
  if(pronta&&cena.est.sis===s){cena.mostra(s,null,idsDe(s));cena.enquadra({margens:margens(s)})}}
function telaSistema(s){const n=dele(s).length,pl=g=>`<ul class="pecas">${g.pecas.map(id=>linha(pecaDe.get(id))).join('')}</ul>`,num=n<=15;
  painel.innerHTML=`${volta('Moto inteira')}<h2>${esc(s.nome)}</h2>${s.nota?`<p class="versao">${esc(s.nota)}</p>`:''}<div class="linha-acao">${toda(s)?`<button type="button" data-mostra="${s.id}">Pôr de volta</button>`:`<button type="button" data-oculta="${s.id}">Tirar ${esc(s.nome.toLowerCase())}</button>`}<button type="button" data-desmontar="${s.id}/desmontar">Desmontar</button></div>
  ${n>20?`<div class="grupos">${s.grupos.map(g=>`<details data-grupo="${esc(g.nome)}"${grupo[s.id]===g.nome?' open':''}><summary>${esc(g.nome)}<small>${g.pecas.length}</small></summary>${pl(g)}</details>`).join('')}</div>`:num?`<ol class="pecas">${dele(s).map((id,i)=>linha(pecaDe.get(id)).replace('<strong>',`<i>${i+1}</i><strong>`)).join('')}</ol>`:s.grupos.map(g=>`<div>${s.grupos.length>1?`<h3>${esc(g.nome)}</h3>`:''}${pl(g)}</div>`).join('')}
  ${s.area?`<a class="vai-area seta-vai" href="${s.url}">${esc(s.area)}</a>`:''}`;
  for(const d of painel.querySelectorAll('summary'))d.onclick=e=>{e.preventDefault();const g=d.parentElement.dataset.grupo;abreGrupo(s.id,grupo[s.id]===g?null:g)}}
function telaPeca(p){const s=sisDe.get(p.sis);painel.innerHTML=`${volta(s.nome)}<div class="painel-ficha" style="display:grid;gap:12px">${NOMES.cabeca(p)}${p.texto?`<p class="texto">${esc(p.texto)}</p>`:''}${p.onde||p.dado||p.codigos?`<dl>${p.dado?`<dt>Medida</dt><dd>${esc(p.dado)}</dd>`:''}${p.onde?`<dt>Lugar</dt><dd style="font-weight:400">${esc(p.onde)}</dd>`:''}${p.codigos?`<dt>Código Honda</dt><dd>${p.codigos.map(c=>esc(c[0])+(c[1]?`<small>${esc(c[1])}</small>`:'')).join('<br>')}</dd>`:''}</dl>`:''}
  <div class="linha-acao" style="margin:0">${fora(p.id)?`<button type="button" data-mostra="${p.id}">Pôr de volta</button>`:`<button type="button" data-oculta="${p.id}">Tirar</button>`}</div></div>`}
painel.onclick=e=>{const q=s=>e.target.closest(s);if(q('[data-volta]'))return sobe();
  const d=q('[data-desmontar]');if(d)return vai(d.dataset.desmontar);
  const v=q('[data-devolve]');if(v)return devolve(feitos[+v.dataset.devolve]);
  const j=q('[data-conjunto]');if(j)return tira(...conjuntos(sel)[+j.dataset.conjunto].tira);if(q('[data-tira]'))return sel&&tira([sel]);
  const m=q('[data-mostra]'),o=q('[data-oculta]');if(m){const id=m.dataset.mostra;return poeDeVolta(sisDe.has(id)?corpo(sisDe.get(id)):[id])}
  if(o){const id=o.dataset.oculta,S=sisDe.get(id);tira((S?corpo(S):[id]).map(id=>({id})),S?S.nome:null);if(nivel())sobe();return}
  const p=q('[data-peca]'),s=q('[data-sis]');if(p)return vai(p.dataset.peca);if(s&&!(e.ctrlKey||e.metaKey||e.shiftKey)){e.preventDefault();vai(s.dataset.sis)}};

/* ---------- Tirar e pôr de volta ---------- */
/* feitos: cada vez que algo saiu, {nome, itens:[{id,u}]}. u = um parafuso só da peça */
const linhaOcultas=$('#ocultas'),cima=$('#cima'),pe=$('#pe'),feitos=[];let sel=null;
const um=n=>n.replace(/^Parafusos/,'Parafuso').replace(/^Porcas/,'Porca'),nomeDe=x=>{const n=pecaDe.get(x.id).nome;return x.u===undefined?n:um(n)},igual=(a,b)=>!!a&&!!b&&a.id===b.id&&a.u===b.u;
const fica=x=>!fora(x.id)&&!(x.u!==undefined&&cena.meias.get(x.id)?.has(x.u));
/* junto com a peça saem os parafusos que ainda prendem ela */
const presos=id=>D.pecas.filter(p=>p.prende?.includes(id)&&!fora(p.id)).map(p=>p.id);
function comPresos(itens){const l=[...itens],tem=new Set(itens.filter(x=>x.u===undefined).map(x=>x.id));for(let i=0;i<l.length;i++)if(l[i].u===undefined)for(const id of presos(l[i].id))if(!tem.has(id)){tem.add(id);l.push({id,junto:1})}return l}
function atualiza(){cena.ocultas.clear();cena.meias.clear();for(const f of feitos)for(const {id,u} of f.itens)if(u===undefined)cena.ocultas.add(id);else{if(!cena.meias.has(id))cena.meias.set(id,new Set());cena.meias.get(id).add(u)}
  for(const [id,m] of cena.meias)if(m.size>=(cena.unidades(id)?.length??1))cena.ocultas.add(id);cena.refaz();poeOcultas();painelDe()}
async function tira(itens,nome){itens=comPresos(itens.filter(fica));if(!itens.length)return;sel=null;cena.marca(null);
  /* a moto por fora mostra só a casca do motor: para tirar uma peça dele, chega o motor de verdade */
  if(!cena.tem.motor&&itens.some(x=>cena.doMotor.has(x.id))&&nome!==sisDe.get('motor')?.nome&&!await traz(['motor'],'Carregando o motor por dentro…'))return;
  cena.refaz();poeBarras();cena.some(itens,()=>{feitos.push({nome:nome||nomeDe(itens[0]),quantas:nome?conta(itens):0,itens});atualiza()})}
function desfaz(){if(feitos.pop()){sel=null;cena.marca(null);atualiza()}}
function devolve(f){const i=feitos.indexOf(f);if(i>=0)feitos.splice(i,1);sel=null;cena.marca(null);atualiza()}
function poeDeVolta(ids){const n=new Set(ids.flatMap(id=>Object.keys(pecaDe.get(id).malhas))),volta=new Set(D.pecas.filter(p=>Object.keys(p.malhas).some(x=>n.has(x))).map(p=>p.id));for(const f of feitos)f.itens=f.itens.filter(x=>!volta.has(x.id));for(let i=feitos.length;i--;)if(!feitos[i].itens.length)feitos.splice(i,1);sel=null;cena.marca(null);atualiza()}
function monta(){feitos.length=0;sel=null;cena.marca(null);atualiza()}
async function traz(l,texto){if(l.every(k=>cena.tem[k]))return true;const aviso=$('#carrega');aviso.textContent=texto;aviso.hidden=false;try{await cena.precisa(l);aviso.hidden=true;return true}catch(e){console.error(e);aviso.textContent='Não carregou. Confira a internet e toque outra vez.';return false}}
/* uma peça que está em dois sistemas conta uma vez */
const conta=itens=>{const vistas=new Set();let n=0;for(const x of itens){const k=x.u===undefined?Object.keys(pecaDe.get(x.id).malhas)[0]:x.id+'#'+x.u;if(!vistas.has(k)){vistas.add(k);n++}}return n},quantas=()=>conta(feitos.flatMap(f=>f.itens)),pecas=n=>n===1?'1 peça':n+' peças';
function poeOcultas(){const n=quantas();linhaOcultas.hidden=!n||modo();linhaOcultas.firstElementChild.textContent=n===1?'1 peça fora':n+' peças fora';poeBarras()}
function poeBarras(){cima.hidden=!modo()||!feitos.length;pe.hidden=!modo()||!sel;palco.classList.toggle('escolhida',!pe.hidden);if(sel)pe.lastElementChild.textContent=nomeDe(sel)}
linhaOcultas.lastElementChild.onclick=cima.lastElementChild.onclick=monta;cima.firstElementChild.onclick=desfaz;pe.firstElementChild.onclick=()=>sel&&tira([sel]);

/* ---------- Desmontar: tocar escolhe, tocar outra vez tira ---------- */
function escolhe(x){sel=x;cena.marca(x);poeBarras();painelDe();if(x&&pequena.matches)scrollTo(0,0)}
function toca(x){if(!x)return sel&&escolhe(null);igual(x,sel)?tira([sel]):escolhe(x)}
/* como se diz o conjunto depois de "Tirar" */
const DIZ={'Frente':'as carenagens da frente','Meio':'as carenagens do meio','Traseira':'as carenagens de trás','Tanque e banco':'o tanque e o banco','Filtro de ar':'a caixa do filtro de ar','Alimentação':'a alimentação','Combustível':'o filtro e as mangueiras de combustível','Cabeçote e válvulas':'o cabeçote e as válvulas','Comando de válvulas':'o comando de válvulas','Cilindro, pistão e virabrequim':'o cilindro, o pistão e o virabrequim','Balanceiro':'o balanceiro','Carcaça e tampas':'a carcaça e as tampas','Lubrificação':'a lubrificação','Embreagem':'a embreagem','Câmbio':'o câmbio','Partida e parte elétrica':'a partida e a parte elétrica','Bateria e partida':'a bateria e a partida','Carga e ignição':'a carga e a ignição','Injeção e sensores':'a injeção e os sensores','Luzes e sinais':'as luzes e os sinais','Painel e comandos':'o painel e os comandos','Chicote':'o chicote','Freio dianteiro':'o freio dianteiro','Freio traseiro':'o freio traseiro','Relação':'a relação','Roda dianteira':'a roda dianteira','Roda traseira':'a roda traseira','Bengalas':'as bengalas','Balança e amortecedor':'a balança e o amortecedor','Guidão e comandos':'o guidão e os comandos','Mesas e rolamentos':'as mesas e os rolamentos','Pedaleiras, pedais e cavalete':'as pedaleiras, os pedais e o cavalete','Escapamento':'o escapamento','Chassi':'o chassi'},DIZ_AREA={carenagens:'as carenagens',motor:'o motor',eletrica:'a elétrica',freios:'os freios',relacao:'a relação',rodas:'as rodas',suspensao:'a suspensão',direcao:'a direção',chassi:'o chassi e o escape'},DIZ_SISTEMA={carenagens:'todas as carenagens',motor:'o motor inteiro'};
/* o que dá para tirar de uma vez a partir da peça escolhida: [{texto, tira:[itens,nome]}] */
function conjuntos(x){if(!x)return [];const p=pecaDe.get(x.id),s=sisDe.get(p.sis),g=s.grupos.find(g=>g.pecas.includes(p.id)),l=[],us=cena.unidades(p.id),resta=us?us.map((_,u)=>({id:p.id,u})).filter(fica):[];
  if(x.u!==undefined&&resta.length>1)l.push({texto:/^Porca/.test(p.nome)?`Tirar as ${resta.length} porcas iguais`:`Tirar os ${resta.length} parafusos iguais`,tira:[resta.length===us.length?[{id:p.id}]:resta,p.nome]});
  /* parte que também se troca sozinha: a capa do banco */if(x.u===undefined)for(const q of D.pecas)if(q!==p&&q.sis===p.sis&&Object.keys(q.malhas).length<Object.keys(p.malhas).length&&Object.keys(q.malhas).every(n=>n in p.malhas)&&fica({id:q.id}))l.push({texto:'Tirar só a '+q.nome[0].toLowerCase()+q.nome.slice(1),tira:[[{id:q.id}],undefined]});
  const conj=(ids,nome,diz)=>{const i=comPresos(ids.map(id=>({id})).filter(fica));if(i.length>1)l.push({texto:`Tirar ${diz}, ${pecas(conta(i))}`,tira:[i,nome]})};conj(g.pecas,g.nome,D.diz?.[g.nome]||DIZ[g.nome]||'o grupo '+g.nome);if(DIZ_SISTEMA[s.id]&&!p.fora)conj(corpo(s),s.nome,DIZ_SISTEMA[s.id]);return l}
function telaDesmonta(s){const x=sel,p=x&&pecaDe.get(x.id),j=x&&x.u===undefined?comPresos([{id:x.id}]).slice(1).map(q=>pecaDe.get(q.id)).filter(q=>!q.malhas||fica(q)):[],soltas=j&&j.filter(q=>!/^(Paraf|Porca|Prision)/.test(q.original||q.nome)).map(q=>q.nome);
  painel.innerHTML=`${volta(s?s.nome:'Moto inteira')}<h2>Desmontar ${s?esc(DIZ_AREA[s.id]||s.nome.toLowerCase()):'a moto'}</h2>${x?'':'<p>Toque numa peça ou num parafuso. Toque outra vez para tirar.</p>'}
  ${x?`<div class="escolhida"><h3>${esc(nomeDe(x))}</h3>${p.texto?`<p>${esc(p.texto)}</p>`:''}${j&&j.length?`<p class="versao">${soltas.length?'Saem juntos: '+esc(soltas.join(', '))+(j.length>soltas.length?', e os parafusos.':'.'):'Os parafusos que ainda estão na peça saem juntos.'}</p>`:''}<button type="button" class="principal" data-tira>Tirar</button>${conjuntos(x).map((c,i)=>`<button type="button" class="conjunto" data-conjunto="${i}">${esc(c.texto)}</button>`).join('')}</div>`:''}
  ${feitos.length?`<div><h3>Fora da moto: ${quantas()}</h3><ul class="pecas saiu">${feitos.map((f,i)=>`<li><span>${esc(f.nome)}${f.quantas>1?', '+pecas(f.quantas):''}</span><button type="button" class="mostrar" data-devolve="${i}" aria-label="Pôr de volta: ${esc(f.nome)}">Pôr de volta</button></li>`).reverse().join('')}</ul></div>`:''}`}
addEventListener('keydown',e=>{if(!modo()||/^(INPUT|TEXTAREA)$/.test(e.target.tagName))return;if((e.key==='Delete'||e.key==='Backspace')&&sel){e.preventDefault();tira([sel])}else if(e.key==='Escape'&&sel)escolhe(null);else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();desfaz()}});

/* ---------- Números (até 15 peças) e o nome da escolhida ---------- */
const R=12;
function poeNumeros(){const [s,p]=alvo(),S=sisDe.get(s);riscos.innerHTML='';numeros.querySelectorAll('button').forEach(b=>b.remove());if(!pronta||!S||p||modo()||dele(S).length>15||cena.est.sis!==s)return numeros.classList.add('some');
  const W=palco.clientWidth,H=palco.clientHeight,postos=[],l=dele(S).map((id,i)=>({id,i,pts:fora(id)?[]:cena.naTela(id)})).filter(n=>n.pts.length);
  for(const n of l){/* a corrente passa por trás da capa: o número dela vai no trecho de baixo */if(n.id==='relacao/corrente'){const m=(Math.min(...n.pts.map(q=>q.x))+Math.max(...n.pts.map(q=>q.x)))/2,b=n.pts.filter(q=>Math.abs(q.x-m)<W*.15);n.pts=[(b.length?b:n.pts).reduce((a,q)=>q.y>a.y?q:a)]}
    const cx=n.pts.reduce((a,q)=>a+q.x,0)/n.pts.length,cy=n.pts.reduce((a,q)=>a+q.y,0)/n.pts.length,o=n.pts.reduce((a,q)=>Math.hypot(q.x-cx,q.y-cy)<Math.hypot(a.x-cx,a.y-cy)?q:a);let mel=null,custo=1e9;
    for(let k=0;k<33;k++){const a=k*.785,d=k?18+14*Math.floor((k-1)/8):0,x=Math.max(R+4,Math.min(W-R-4,o.x+d*Math.cos(a))),y=Math.max(R+4,Math.min(H-R-62,o.y+d*Math.sin(a)));let c=d*.1;for(const q of postos)c+=Math.max(0,2*R+6-Math.hypot(q.x-x,q.y-y))*4;if(c<custo){custo=c;mel={x,y}}}
    postos.push(mel);if(Math.hypot(mel.x-o.x,mel.y-o.y)>R)riscos.insertAdjacentHTML('beforeend',`<line x1="${o.x}" y1="${o.y}" x2="${mel.x}" y2="${mel.y}"/>`);
    const b=document.createElement('button');b.type='button';b.tabIndex=-1;b.textContent=n.i+1;b.style.transform=`translate(${mel.x-R}px,${mel.y-R}px)`;b.onclick=()=>vai(n.id);numeros.append(b)}
  numeros.classList.remove('some')}
function poeNome(){const [s,p]=alvo(),q=p&&pronta&&cena.est.peca===s+'/'+p&&cena.naTela(s+'/'+p);etiqueta.hidden=!q||!q.length;if(etiqueta.hidden)return;etiqueta.textContent=pecaDe.get(s+'/'+p).nome;const W=palco.clientWidth,l=etiqueta.offsetWidth,a=etiqueta.offsetHeight,x=(Math.min(...q.map(o=>o.x))+Math.max(...q.map(o=>o.x)))/2,alto=Math.min(...q.map(o=>o.y)),baixo=Math.max(...q.map(o=>o.y));
  const teto=linhaOcultas.hidden?10:56,y=alto-a-12>teto?alto-a-12:Math.min(palco.clientHeight-a-64,baixo+12);etiqueta.style.transform=`translate(${Math.max(8,Math.min(W-l-8,x-l/2))}px,${Math.max(teto,y)}px)`}

/* ---------- Telas ---------- */
/* desmontando, sobra lugar no alto para Desfazer e Montar tudo */const margens=n=>{const m=pequena.matches?[n?28:20,20,n?56:14,20].map((v,i)=>n&&i%2?10:v):[n?56:36,56,n?84:40,56];if(modo())m[0]=64;return m};
function painelDe(){const [s,p]=alvo();if(modo())return telaDesmonta(sisDe.get(s));p?telaPeca(pecaDe.get(s+'/'+p)):s?telaSistema(sisDe.get(s)):telaMoto()}
const rolagem={};let agora='',vez=0;
async function tela(){const [s,p]=alvo(),M=modo(),h=(s?p?s+'/'+p:s:'')+(M?(s?'/':'')+'desmontar':''),era=agora,S=sisDe.get(s),n=++vez;if(era!==h||!painel.firstChild){rolagem[era]=pequena.matches?scrollY:painel.scrollTop;agora=h;if(!M||era!==h)sel=null;if(p&&dele(S).length>20)grupo[s]=S.grupos.find(g=>g.pecas.includes(h)).nome;if(!s)for(const k in grupo)delete grupo[k];painelDe();const y=p?0:nivelDe(era)>nivelDe(h)?rolagem[h]||0:0;if(pequena.matches){if(era!==null)scrollTo(0,y)}else painel.scrollTop=y}
  if(!pronta)return;const aviso=$('#carrega');if(S?.precisa?.some(k=>!cena.tem[k])){aviso.textContent='Carregando '+(s==='motor'?'o motor por dentro…':'as peças…');aviso.hidden=false;try{await cena.precisa(S.precisa)}catch(e){console.error(e);if(n===vez)aviso.textContent='Não carregou. Confira a internet e toque outra vez.';return}if(n!==vez)return}
  aviso.hidden=true;const novo=cena.est.sis!==s;cena.mostra(s,p?h:null,s&&!p&&!M&&idsDe(s),M);regua.hidden=!s||!!p||M;puxa.value=cena.est.abre*1000;etiqueta.hidden=true;cena.enquadra({margens:margens(s),dir:novo?S?.vista||[.72,.3,.8]:undefined});poeOcultas();
  /* na moto inteira, os freios e as rodas detalhados chegam depois, sem travar */if(M&&!s&&!cena.tem.freios&&await traz(['freios'],'Carregando as peças…')&&n===vez){cena.refaz();if(sel)cena.marca(sel)}}
const nivelDe=h=>h?h.includes('/')?2:1:0;
puxa.oninput=()=>{cena.abre(puxa.value/1000)};
$('#recentrar').onclick=()=>{const [s]=alvo();cena.enquadra({margens:margens(s),dir:sisDe.get(s)?.vista||[.72,.3,.8]})};
addEventListener('popstate',tela);addEventListener('hashchange',tela);addEventListener('scroll',()=>document.body.classList.toggle('rolou',scrollY>56),{passive:true});
NOMES.liga(painel,()=>{painelDe();poeNome()});
painelDe();
cena.pronta.then(()=>{pronta=true;$('#espera').hidden=true;cena.mostra(null,null);cena.enquadra({margens:margens(),dir:[.72,.3,.8],rapido:true});if(alvo()[0]||modo())tela();/* a elétrica no lugar certo chega logo depois da moto */return cena.precisa(['filtro','extras']).then(()=>{cena.refaz()},()=>{})}).catch(e=>{console.error(e);$('#espera').textContent='Não carregou. Confira a internet e abra a página outra vez.'});
})();
