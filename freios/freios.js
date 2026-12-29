'use strict';
/* Área Freios e rodas: a lista das partes, a parte aberta com as peças e a ficha de cada uma. O 3D fica em cena.js.
   Endereços: #parte e #parte/peca. */
(()=>{
const $=s=>document.querySelector(s),id=new URLSearchParams(location.search).get('moto'),moto=MOTOS_FREIOS.find(m=>m.id===id);
if(!moto)return location.replace('../index.html?area=freios');
const painel=$('#painel'),palco=$('#palco'),regua=$('#regua'),puxa=regua.querySelector('input'),numeros=$('#numeros'),riscos=numeros.querySelector('svg'),pequena=matchMedia('(max-width:860px) and (min-height:481px),(max-width:559px)');
const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
$('#nome-moto').textContent='Freios e rodas da '+moto.nome+', '+moto.anos;document.title='Freios e rodas da '+moto.nome;
{const e=$('#moto-aberta'),n=document.createElement('span'),v=document.createElement('i'),a=document.createElement('small');v.textContent=', ';a.textContent=moto.anos;n.append(moto.nome,v,a);e.append(n)}
const cena=criaCena({tela:$('#tela'),palco,aoTocar:k=>{if(!k)return;const [p,q]=alvo();vai(p?p+(q===k?'':'/'+k):k)},aoMexer:parou=>parou?poeNumeros():numeros.classList.add('some')});
window.freios=cena;
let D=null,anterior=null;
const alvo=()=>decodeURIComponent(location.hash.slice(1)).split('/'),parteDe=k=>D.partes.find(p=>p.id===k);
function vai(h){if('#'+h===location.hash)return;/* escolher outra peça da mesma parte não enche o botão de voltar do navegador */const troca=alvo()[1]&&h.includes('/');history[troca?'replaceState':'pushState'](null,'',h?'#'+h:location.pathname+location.search);tela()}

/* ---------- O painel ---------- */
const SETA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
const FATOS=[['medida','Medida'],['limite','Limite'],['aperto','Aperto'],['qtd','Quantidade'],['codigo','Código Honda']];
/* Valor com * no fim: só existe no manual de outro ano. A nota fica embaixo do último número marcado */
const ficha=x=>{const l=FATOS.filter(([k])=>x[k]&&!(k==='qtd'&&x[k]<2)),ult=l.findLast(([k])=>/\*$/.test(x[k]));return `<div class="ficha">${x.texto?`<p>${esc(x.texto)}</p>`:''}${l.length?`<dl>${l.map(f=>`<dt>${f[1]}</dt><dd>${esc(x[f[0]]).replace(/\*$/,'')}${f===ult?`<small>${esc(D.nota)}</small>`:''}</dd>`).join('')}</dl>`:''}</div>`};
const versao=abre=>!D.versao?'':abre&&D.outras?`<details class="versao"><summary>${esc(D.versao)}</summary>${D.outras.map(t=>`<p>${esc(t)}</p>`).join('')}</details>`:`<p class="versao">${esc(D.versao)}</p>`;
function telaMoto(){painel.innerHTML=`<h2>Freios e rodas da ${esc(moto.nome)}</h2>${versao()}<p>Escolha uma parte, ou toque nela na moto.</p><nav class="partes" aria-label="Partes">${D.partes.map(p=>`<a href="#${p.id}" class="seta-vai"><span><strong>${esc(p.nome)}</strong><small>${esc(p.resumo)}</small></span></a>`).join('')}</nav>`}
function telaParte(p,peca){painel.innerHTML=`<button type="button" class="volta">${SETA}Moto inteira</button><h2>${esc(p.nome)}</h2>${/^freio/.test(p.id)?versao(true):''}<ol class="pecas">${p.pecas.map((x,i)=>{const este=x.id===peca;return `<li${este?' class="este"':''}><button type="button" data-peca="${x.id}" aria-expanded="${este}"><i>${i+1}</i><strong>${esc(x.nome)}</strong>${x.dado?`<small>${esc(x.dado)}</small>`:''}</button>${este?ficha(x):''}</li>`}).join('')}</ol>${/^freio/.test(p.id)&&D.seguranca?`<p class="seguranca">${esc(D.seguranca)}</p>`:''}`}

/* ---------- Números em cima das peças ---------- */
function poeNumeros(){const parte=D&&parteDe(alvo()[0]);riscos.innerHTML='';numeros.querySelectorAll('button').forEach(b=>b.remove());if(!parte||cena.est.abre<.98)return numeros.classList.add('some');
  const W=palco.clientWidth,H=palco.clientHeight,l=cena.numeros().map(n=>({...n,X:n.x,Y:n.y})),D0=29;
  /* dois números não se cobrem: os que estão perto demais se afastam, e uma linha fina leva até a peça */
  for(let k=0;k<60;k++){let mexeu=false;for(let i=0;i<l.length;i++)for(let j=i+1;j<l.length;j++){const a=l[i],b=l[j];let dx=b.X-a.X,dy=b.Y-a.Y,d=Math.hypot(dx,dy);if(d>=D0)continue;if(d<.5){dx=0;dy=1;d=1}const f=(D0-d)/2+.2;a.X-=dx/d*f;a.Y-=dy/d*f;b.X+=dx/d*f;b.Y+=dy/d*f;mexeu=true}for(const n of l){n.X=Math.min(W-18,Math.max(18,n.X));n.Y=Math.min(H-64,Math.max(18,n.Y))}if(!mexeu)break}
  riscos.innerHTML=l.filter(n=>Math.hypot(n.X-n.x,n.Y-n.y)>13).map(n=>`<line x1="${n.x}" y1="${n.y}" x2="${n.X}" y2="${n.Y}"/>`).join('');
  for(const n of l){const b=document.createElement('button');b.type='button';b.tabIndex=-1;b.textContent=parte.pecas.findIndex(p=>p.id===n.id)+1;b.style.transform=`translate(${n.X-12}px,${n.Y-12}px)`;b.className=n.id===alvo()[1]?'forte':'';b.onclick=()=>vai(parte.id+(alvo()[1]===n.id?'':'/'+n.id));numeros.append(b)}
  numeros.classList.remove('some')}

/* ---------- Telas ---------- */
/* O que fica por cima do 3D: cima, direita, baixo, esquerda */
const margens=parte=>pequena.matches?[parte?28:20,24,parte?64:14,24]:[parte?64:36,56,parte?92:40,56];
let lugar=0;
function tela(){const [a,b]=alvo(),p=parteDe(a),peca=p?.pecas.some(x=>x.id===b)?b:null,nova=anterior!==(p?.id||'');
  if(nova&&anterior==='')lugar=pequena.matches?scrollY:painel.scrollTop;const foco=document.activeElement?.closest?.('[data-peca]')?.dataset.peca;
  p?telaParte(p,peca):telaMoto();regua.hidden=!p;cena.mostra(p?.id||null,peca);
  if(foco)painel.querySelector(`[data-peca="${foco}"]`)?.focus({preventScroll:true});
  if(nova){const primeira=anterior===null;anterior=p?.id||'';const y=p?0:lugar;painel.scrollTop=y;if(pequena.matches&&!primeira)scrollTo(0,y);
    cena.enquadra({rapido:primeira||!!p,margens:margens(p)});if(p){puxa.value=0;cena.abre(1);segue()}}
  if(peca)aVista();poeNumeros()}
/* A peça escolhida fica à vista, sem passar por baixo do 3D, que no celular fica preso no alto */
function aVista(){const e=painel.querySelector('.este');if(!e)return;const r=e.getBoundingClientRect(),cel=pequena.matches,alto=(cel?palco.offsetHeight:painel.getBoundingClientRect().top)+8,baixo=cel?innerHeight:painel.getBoundingClientRect().bottom,anda=r.top<alto?r.top-alto:Math.max(0,Math.min(r.top-alto,r.bottom+12-baixo));if(anda)(cel?window:painel).scrollBy(0,anda)}
/* A bolinha da régua acompanha a parte enquanto ela abre sozinha */
function segue(){puxa.value=cena.est.abre*1000;if(cena.est.abre!==cena.est.alvo)requestAnimationFrame(segue)}
puxa.oninput=()=>cena.abre(puxa.value/1000,true);
painel.onclick=e=>{if(e.target.closest('.volta'))return vai('');const b=e.target.closest('[data-peca]');if(b){const [p,q]=alvo();return vai(p+(q===b.dataset.peca?'':'/'+b.dataset.peca))}
  const a=e.target.closest('.partes a');if(a&&!(e.ctrlKey||e.metaKey||e.shiftKey)){e.preventDefault();vai(a.hash.slice(1))}};
if(matchMedia('(hover:hover)').matches){painel.onpointerover=e=>{if(!alvo()[0])cena.realca(e.target.closest('.partes a')?.hash.slice(1)||null)};painel.onpointerleave=()=>cena.realca(null)}
$('#recentrar').onclick=()=>cena.enquadra({margens:margens(parteDe(alvo()[0]))});
addEventListener('popstate',tela);addEventListener('hashchange',tela);
let largura=0;new ResizeObserver(()=>{if(D&&largura&&Math.abs(palco.clientWidth-largura)>2)cena.enquadra({rapido:true,margens:margens(parteDe(alvo()[0]))});largura=palco.clientWidth}).observe(palco);

/* ---------- Carga ---------- */
const pega=(f,v)=>new Promise((ok,erro)=>{const s=document.createElement('script');s.src=`${moto.id}/${f}.js?v=${v}`;s.onload=ok;s.onerror=erro;document.head.append(s)});
Promise.all([pega('modelo',moto.v),pega('pecas',moto.vp)]).then(()=>{D=FREIOS[moto.id];cena.monta(CARENAGENS[moto.id+'-freios'],D);delete CARENAGENS[moto.id+'-freios'];$('#espera').hidden=true;tela()}).catch(e=>{console.error(e);$('#espera').textContent='Não carregou. Confira a internet e abra a página outra vez.'});
})();
