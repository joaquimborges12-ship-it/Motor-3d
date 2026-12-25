/* Ficha técnica na aba Peças: medidas, apertos, cuidados e código Honda de cada peça.
   Os valores ficam em ficha-100.js, ficha-110.js, ficha-125.js, ficha-150.js e ficha-160.js. */
(function(){
'use strict';
const F=window.FICHA||{pecas:{}},moto=window.MOTO.nome,$=id=>document.getElementById(id);
const cria=(tag,pai,txt,cl)=>{const e=document.createElement(tag);if(txt!=null)e.textContent=txt;if(cl)e.className=cl;if(pai)pai.append(e);return e};
const junta=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' e '+l[l.length-1];

/* Pares de nome e valor, como nas outras telas. */
function pares(pai,linhas){const d=cria('dl',pai,null,'leituras');for(const [n,v] of linhas){const l=cria('div',d);cria('dt',l,n);cria('dd',l,v)}return d}

function medidas(pai,m){
  cria('h4',pai,'Medidas');const limite=m.some(x=>x[2]),t=cria('table',pai,null,'ft-medidas'),h=cria('tr',cria('thead',t));
  for(const n of ['Medida','Padrão'].concat(limite?'Limite de uso':[]))cria('th',h,n).scope='col';
  const b=cria('tbody',t);for(const x of m){const l=cria('tr',b);cria('th',l,x[0]).scope='row';cria('td',l,x[1]||'–');if(limite)cria('td',l,x[2]||'–',x[2]?'ft-limite':null)}}

function padrao(pai){for(const [grupo,linhas] of F.padrao||[]){cria('h5',pai,grupo);pares(pai,linhas)}}

function codigos(pai,c){
  cria('h4',pai,c.length>1?'Códigos Honda':'Código Honda');const u=cria('ul',pai,null,'ft-codigos');
  for(const [codigo,nota,motos] of c){const l=cria('li',u),b=cria('button',l,codigo);b.type='button';b.title='Copiar o código';b.onclick=()=>copia(b,codigo);
    if(nota)cria('span',l,nota,'ft-nota');
    const outras=motos.filter(m=>!m.startsWith(moto));cria('small',l,outras.length?'O mesmo código serve em: '+junta(outras)+'.':'Entre as cinco motos, este código só aparece nesta.')}
  // Dois códigos com a mesma explicação: o catálogo muda a peça conforme o lote da moto.
  const n=c.filter(y=>!y[1].includes('sobremedida')).map(y=>y[1].replace(/,? ?substitui.*/,''));
  if(new Set(n).size<n.length)cria('p',pai,'O catálogo traz mais de um código para esta peça. Confirme pelo número do chassi antes de comprar.','nota')}

function copia(b,codigo){const fim=t=>{b.textContent=t;setTimeout(()=>{b.textContent=codigo},1400)};
  if(navigator.clipboard)navigator.clipboard.writeText(codigo).then(()=>fim('Copiado'),()=>{});}

/* A ficha da peça escolhida, logo abaixo de "Todas as partes". */
const caixa=cria('section',null,null,'ft');caixa.id='p-tecnica';caixa.setAttribute('aria-label','Ficha técnica da peça');$('p-volta').after(caixa);
function mostra(x){
  const f=F.pecas[x.id]||{};caixa.replaceChildren();cria('h3',caixa,'Ficha técnica');
  if(f.m)medidas(caixa,f.m);
  if(f.a){cria('h4',caixa,f.a.length>1?'Apertos':'Aperto');pares(caixa,f.a).classList.add('ft-apertos')}
  else if(/^(Parafuso|Porca)/.test(x.original)){const d=cria('details',caixa);cria('summary',d,'Sem aperto especial no manual. Ver o aperto-padrão');padrao(d)}
  if(f.o){const p=cria('div',caixa,null,'cuidado');for(const t of f.o)cria('p',p,t)}
  if(!f.m&&!f.a&&!/^(Parafuso|Porca)/.test(x.original))cria('p',caixa,'O manual não traz medida nem aperto para esta peça.','nota');
  if(f.c)codigos(caixa,f.c);else{cria('h4',caixa,'Código Honda');cria('p',caixa,'Ainda não confirmado no catálogo.','nota')}
  if(f.c||f.m||f.a)cria('p',caixa,F.fonte+' Antes de comprar, confira pelo número do chassi.','nota ft-fonte')}

/* Os números gerais do motor, na lista de partes. */
if(F.geral){const d=cria('details',null,null,'ft ft-geral');d.id='p-geral';const s=cria('summary',d);cria('strong',s,'Dados do motor');cria('span',s,'Óleo, vela, folga das válvulas e aperto-padrão');
  pares(d,F.geral);cria('h4',d,'Aperto-padrão');cria('p',d,'Para parafusos e porcas que não têm aperto especial na ficha da peça.','nota');const g=cria('div',d,null,'ft-padrao');for(const x of F.padrao||[]){const c=cria('div',g);cria('h5',c,x[0]);pares(c,x[1])}
  cria('p',d,F.fonte,'nota ft-fonte');$('p-conta').before(d)}

/* Leva a tela até a ficha: no computador rola só o painel; no celular, a página, com o 3D parado em cima. */
function rola(){const p=document.querySelector('.painel');
  if(getComputedStyle(p).overflowY==='auto'){p.scrollTop=0;return}
  scrollBy(0,caixa.getBoundingClientRect().top-document.querySelector('.palco').getBoundingClientRect().height-10)}

window.FICHAS={mostra,rola,busca:x=>{const c=(F.pecas[x.id]||{}).c;return c?c.map(y=>y[0]+' '+y[0].replace(/-/g,'')).join(' '):''}};
})();
