'use strict';
/* Moto completa: a moto inteira, um sistema e uma peça. O 3D fica em cena.js, e a lista de peças em <moto>/pecas.js. A moto vem do endereço (?moto=), e sem isso é a Bros 160.
   Endereços: #sistema e #sistema/peca. */
(()=>{
const $=s=>document.querySelector(s),D=COMPLETA,painel=$('#painel'),palco=$('#palco'),regua=$('#regua'),puxa=regua.querySelector('input'),numeros=$('#numeros'),riscos=numeros.querySelector('svg'),etiqueta=$('#nome-peca'),pequena=matchMedia('(max-width:860px) and (min-height:481px),(max-width:559px)');
const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),limpo=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const pecaDe=new Map(D.pecas.map(p=>[p.id,p])),sisDe=new Map(D.sistemas.map(s=>[s.id,s])),dele=s=>s.grupos.flatMap(g=>g.pecas);
const SETA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',LUPA='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/></svg>';
const cena=criaCompleta({tela:$('#tela'),palco,dados:D,caminhos:ARQUIVOS,aoTocar:id=>{const [s,p]=alvo();if(!pronta)return;if(id&&id!==(p&&s+'/'+p))vai(id);else if(!p&&grupo[s])abreGrupo(s,null);else sobe()},aoMexer:parou=>{poeNome();parou?poeNumeros():numeros.classList.add('some')}});
window.completa=cena;document.title='Moto completa em 3D: '+D.nome+', '+D.anos;$('.topo h1').textContent='Moto completa: '+D.nome+', '+D.anos;$('#tela').setAttribute('aria-label',D.nome+' inteira em 3D. Arraste para girar. Toque em uma peça para ver o nome.');
let pronta=false,busca='';
const alvo=()=>{const [s,...p]=decodeURIComponent(location.hash.slice(1)).split('/'),q=p.join('/');return sisDe.has(s)?[s,pecaDe.has(s+'/'+q)?q:null]:[null,null]},nivel=()=>{const [s,p]=alvo();return s?p?2:1:0};
/* O voltar do navegador anda pelos três níveis: descer empilha um endereço por nível, trocar de peça no mesmo nível não */
const url=h=>h?'#'+h:location.pathname+location.search;
function vai(h){const [s,p]=alvo(),n=h.includes('/')?2:1,de=nivel(),sis=h.split('/')[0];if('#'+h===decodeURIComponent(location.hash))return;let d=history.state?.d||0;
  if(de===n)history.replaceState({d},'',url(h));else if(n>de){if(n-de===2)history.pushState({d:++d},'',url(sis));else if(de===1&&s!==sis)history.replaceState({d},'',url(sis));history.pushState({d:++d},'',url(h))}else history.replaceState({d},'',url(h));tela()}
function sobe(){const [s,p]=alvo();if(!s)return;const d=history.state?.d||0;if(d>0)return history.back();history.replaceState({d:0},'',url(p?s:''));tela()}

/* ---------- O painel ---------- */
const fora=id=>cena.ocultas.has(id),toda=s=>dele(s).every(fora);
const volta=t=>`<button type="button" class="volta" data-volta>${SETA}${esc(t)}</button>`;
const linha=(p,sub)=>`<li${fora(p.id)?' class="fora"':''}><button type="button" data-peca="${p.id}"><strong>${esc(p.nome)}</strong>${sub?`<small>${esc(sub)}</small>`:p.dado?`<small>${esc(p.dado)}</small>`:''}</button>${fora(p.id)?`<button type="button" class="mostrar" data-mostra="${p.id}" aria-label="Mostrar ${esc(p.nome)}">Mostrar</button>`:''}</li>`;
const lista=()=>`<ul class="partes" aria-label="Sistemas">${D.sistemas.map(s=>`<li${toda(s)?' class="fora"':''}><a href="#${s.id}" data-sis="${s.id}" class="seta-vai"><span><strong>${esc(s.nome)}</strong><small>${esc(s.resumo)}</small></span></a>${toda(s)?`<button type="button" class="mostrar" data-mostra="${s.id}" aria-label="Mostrar ${esc(s.nome)}">Mostrar</button>`:''}</li>`).join('')}</ul>`;
const ondeFica=p=>{const s=sisDe.get(p.sis),g=s.grupos.find(g=>g.pecas.includes(p.id)).nome;return g===s.nome?g:s.nome+', '+g[0].toLowerCase()+g.slice(1)};
function achadas(){const q=limpo(busca.trim()).split(/\s+/),l=D.pecas.map(p=>{const n=limpo(p.nome),t=n+' '+limpo(NOMES.busca(p)+' '+(p.outros||'')+' '+(p.codigos||[]).map(c=>c[0]).join(' '));return q.every(x=>t.includes(x))?[p,n.startsWith(q[0])?0:q.every(x=>n.includes(x))?1:2]:0}).filter(Boolean).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
  return l.length?`<ul class="pecas achadas" aria-label="Peças encontradas">${l.slice(0,60).map(p=>linha(p,ondeFica(p)+(NOMES.local(p)?'. '+NOMES.local(p):''))).join('')}</ul>`:'<p class="nada">Nenhuma peça com esse nome, código ou localização.</p>'}
function telaMoto(){painel.innerHTML=`<div><h2>${esc(D.nome)}</h2><p class="versao" style="margin:4px 0 0">${esc(D.anos)}, ${esc(D.versao)}</p></div><p>Escolha um sistema, ou toque numa peça.</p><label class="busca">${LUPA}<input type="search" placeholder="Buscar peça" aria-label="Buscar peça" autocomplete="off" enterkeyhint="search" value="${esc(busca)}"></label><div id="resultado">${busca.trim()?achadas():lista()}</div>${NOMES.copias()}`;
  painel.querySelector('.busca input').oninput=e=>{busca=e.target.value;$('#resultado').innerHTML=busca.trim()?achadas():lista()}}
/* um grupo aberto por vez em cada sistema: a câmera chega nele, e o resto do sistema fica transparente */
const grupo={},idsDe=s=>grupo[s]&&sisDe.get(s).grupos.find(g=>g.nome===grupo[s])?.pecas;
function abreGrupo(s,g){grupo[s]=g;for(const d of painel.querySelectorAll('details'))d.open=d.dataset.grupo===g;
  /* o nome do grupo aberto fica logo abaixo de "Moto inteira" */const d=g&&painel.querySelector('details[open]'),v=painel.querySelector('.volta');if(d){const r=d.getBoundingClientRect().top,alto=pequena.matches?palco.getBoundingClientRect().bottom+v.offsetHeight:painel.getBoundingClientRect().top+(getComputedStyle(v).position==='sticky'?v.offsetHeight:0);if(r<alto||r>innerHeight-120)(pequena.matches?window:painel).scrollBy(0,r-alto)}
  if(pronta&&cena.est.sis===s){cena.mostra(s,null,idsDe(s));cena.enquadra({margens:margens(s)})}}
function telaSistema(s){const n=dele(s).length,pl=g=>`<ul class="pecas">${g.pecas.map(id=>linha(pecaDe.get(id))).join('')}</ul>`,num=n<=15;
  painel.innerHTML=`${volta('Moto inteira')}<h2>${esc(s.nome)}</h2>${s.nota?`<p class="versao">${esc(s.nota)}</p>`:''}<div class="linha-acao">${toda(s)?`<button type="button" data-mostra="${s.id}">Mostrar</button>`:`<button type="button" data-oculta="${s.id}">Ocultar ${esc(s.nome.toLowerCase())}</button>`}</div>
  ${n>20?`<div class="grupos">${s.grupos.map(g=>`<details data-grupo="${esc(g.nome)}"${grupo[s.id]===g.nome?' open':''}><summary>${esc(g.nome)}<small>${g.pecas.length}</small></summary>${pl(g)}</details>`).join('')}</div>`:num?`<ol class="pecas">${dele(s).map((id,i)=>linha(pecaDe.get(id)).replace('<strong>',`<i>${i+1}</i><strong>`)).join('')}</ol>`:s.grupos.map(g=>`<div>${s.grupos.length>1?`<h3>${esc(g.nome)}</h3>`:''}${pl(g)}</div>`).join('')}
  ${s.area?`<a class="vai-area seta-vai" href="${s.url}">${esc(s.area)}</a>`:''}`;
  for(const d of painel.querySelectorAll('summary'))d.onclick=e=>{e.preventDefault();const g=d.parentElement.dataset.grupo;abreGrupo(s.id,grupo[s.id]===g?null:g)}}
function telaPeca(p){const s=sisDe.get(p.sis);painel.innerHTML=`${volta(s.nome)}<div class="painel-ficha" style="display:grid;gap:12px">${NOMES.cabeca(p)}${p.texto?`<p class="texto">${esc(p.texto)}</p>`:''}${p.onde||p.dado||p.codigos?`<dl>${p.dado?`<dt>Medida</dt><dd>${esc(p.dado)}</dd>`:''}${p.onde?`<dt>Lugar</dt><dd style="font-weight:400">${esc(p.onde)}</dd>`:''}${p.codigos?`<dt>Código Honda</dt><dd>${p.codigos.map(c=>esc(c[0])+(c[1]?`<small>${esc(c[1])}</small>`:'')).join('<br>')}</dd>`:''}</dl>`:''}
  <div class="linha-acao" style="margin:0">${fora(p.id)?`<button type="button" data-mostra="${p.id}">Mostrar</button>`:`<button type="button" data-oculta="${p.id}">Ocultar</button>`}</div></div>`}
painel.onclick=e=>{const q=s=>e.target.closest(s);if(q('[data-volta]'))return sobe();
  const m=q('[data-mostra]'),o=q('[data-oculta]');if(m||o){const id=(m||o).dataset[m?'mostra':'oculta'];oculta(sisDe.has(id)?dele(sisDe.get(id)):[id],!!o);if(o&&nivel())sobe();return}
  const p=q('[data-peca]'),s=q('[data-sis]');if(p)return vai(p.dataset.peca);if(s&&!(e.ctrlKey||e.metaKey||e.shiftKey)){e.preventDefault();vai(s.dataset.sis)}};

/* ---------- Ocultar ---------- */
const linhaOcultas=$('#ocultas');
/* a mesma peça aparece em dois sistemas (o farol nas Carenagens e na Elétrica): mostrar um mostra o outro */
function oculta(ids,sim){const l=new Set(ids);if(!sim){const n=new Set(ids.flatMap(id=>Object.keys(pecaDe.get(id).malhas)));for(const id of cena.ocultas)if(Object.keys(pecaDe.get(id).malhas).some(x=>n.has(x)))l.add(id)}for(const id of l)cena.ocultas[sim?'add':'delete'](id);cena.refaz();poeOcultas();painelDe()}
function poeOcultas(){const n=cena.ocultas.size;linhaOcultas.hidden=!n;linhaOcultas.firstElementChild.textContent=n===1?'1 peça oculta':n+' peças ocultas'}
linhaOcultas.lastElementChild.onclick=()=>{cena.ocultas.clear();cena.refaz();poeOcultas();painelDe()};

/* ---------- Números (até 15 peças) e o nome da escolhida ---------- */
const R=12;
function poeNumeros(){const [s,p]=alvo(),S=sisDe.get(s);riscos.innerHTML='';numeros.querySelectorAll('button').forEach(b=>b.remove());if(!pronta||!S||p||dele(S).length>15||cena.est.sis!==s)return numeros.classList.add('some');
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
const margens=n=>pequena.matches?[n?28:20,20,n?56:14,20].map((v,i)=>n&&i%2?10:v):[n?56:36,56,n?84:40,56];
function painelDe(){const [s,p]=alvo();p?telaPeca(pecaDe.get(s+'/'+p)):s?telaSistema(sisDe.get(s)):telaMoto()}
const rolagem={};let agora='',vez=0;
async function tela(){const [s,p]=alvo(),h=s?p?s+'/'+p:s:'',era=agora,S=sisDe.get(s),n=++vez;if(era!==h||!painel.firstChild){rolagem[era]=pequena.matches?scrollY:painel.scrollTop;agora=h;if(p&&dele(S).length>20)grupo[s]=S.grupos.find(g=>g.pecas.includes(h)).nome;if(!s)for(const k in grupo)delete grupo[k];painelDe();const y=p?0:nivelDe(era)>nivelDe(h)?rolagem[h]||0:0;if(pequena.matches){if(era!==null)scrollTo(0,y)}else painel.scrollTop=y}
  if(!pronta)return;const aviso=$('#carrega');if(S?.precisa?.some(k=>!cena.tem[k])){aviso.textContent='Carregando '+(s==='motor'?'o motor por dentro…':'as peças…');aviso.hidden=false;try{await cena.precisa(S.precisa)}catch(e){console.error(e);if(n===vez)aviso.textContent='Não carregou. Confira a internet e toque outra vez.';return}if(n!==vez)return}
  aviso.hidden=true;const novo=cena.est.sis!==s;cena.mostra(s,p?h:null,s&&!p&&idsDe(s));regua.hidden=!s||!!p;puxa.value=cena.est.abre*1000;etiqueta.hidden=true;cena.enquadra({margens:margens(s),dir:novo?S?.vista||[.72,.3,.8]:undefined});poeOcultas()}
const nivelDe=h=>h?h.includes('/')?2:1:0;
puxa.oninput=()=>{cena.abre(puxa.value/1000)};
$('#recentrar').onclick=()=>{const [s]=alvo();cena.enquadra({margens:margens(s),dir:sisDe.get(s)?.vista||[.72,.3,.8]})};
addEventListener('popstate',tela);addEventListener('hashchange',tela);addEventListener('scroll',()=>document.body.classList.toggle('rolou',scrollY>56),{passive:true});
NOMES.liga(painel,()=>{painelDe();poeNome()});
painelDe();
cena.pronta.then(()=>{pronta=true;$('#espera').hidden=true;cena.mostra(null,null);cena.enquadra({margens:margens(),dir:[.72,.3,.8],rapido:true});if(alvo()[0])tela();/* a elétrica no lugar certo chega logo depois da moto */return cena.precisa(['filtro','extras']).then(()=>{cena.refaz()},()=>{})}).catch(e=>{console.error(e);$('#espera').textContent='Não carregou. Confira a internet e abra a página outra vez.'});
})();
