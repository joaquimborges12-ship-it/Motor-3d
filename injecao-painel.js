/* O painel de Ver a injeção e Ver o carburador, igual nas cinco motos: a lista de peças, que abre em camadas, e o caminho da gasolina em passos.
   Quem mostra as peças no 3D é injecao.js (Bros) ou alimentacao.js (Pop e Biz). Os textos ficam em textos-injecao*.js. */
window.criaPainelInjecao=function(app,opcoes){
'use strict';
/* J = {modo, item, explode, aba}: o que está na tela. item é uma peça da lista ou um passo do caminho; os dois têm lista (ids), n e, se for o caso, motor.
   longe() = a escolha aparece no motor inteiro. ajeita(x) = troca o modo quando a peça não aparece no que está aberto. */
const {S,tela,cria,parado}=app,{J,nomes,alvos,longe,ajeita}=opcoes,$=id=>document.getElementById(id),MOTO=window.MOTO;
const ITENS=window.INJ_ITENS,PASSOS=window.INJ_CAMINHO,rapido={duration:180,easing:'ease-out'};
const botao=(pai,t,clique,cl)=>{const b=cria('button',pai,t,cl);b.type='button';b.onclick=clique;return b};
// Abre ou fecha um bloco em 0,18 s.
function desliza(e,abre,fim){if(parado){if(fim)fim();return}const p=[{height:0,opacity:0},{height:e.offsetHeight+'px',opacity:1}];e.style.overflow='hidden';
  e.animate(abre?p:p.reverse(),rapido).onfinish=()=>{e.style.overflow='';if(fim)fim()}}
const medidas=(pai,l)=>{const d=cria('dl',pai,null,'leituras');for(const [n,v,pag] of l){const q=cria('div',d);cria('dt',q,n);const dd=cria('dd',q,v);if(pag)cria('small',dd,'pág. '+pag)}};
const frase=(pai,t,texto,cl)=>{const p=cria('p',pai,null,cl);cria('b',p,t+' ');p.append(texto);return p};

/* ---------- Peças ---------- */
const temCodigo=n=>(window.DIAG_CODIGOS||[]).some(c=>c.num===n&&(!c.so||c.so.split(' ').includes(MOTO.id)));
for(const x of ITENS){x.li=cria('li',$('i-lista'));x.b=botao(x.li,'',()=>escolhe(J.item===x?null:x));cria('strong',x.b,x.n);cria('span',x.b,x.f)}
nomes.numera();
let aberta=null;   // {x, e}: a peça aberta e o texto dela
function monta(x){const e=cria('div',null,null,'ficha');cria('p',e,x.t);if(x.dados)medidas(e,x.dados);
  if(x.falha){const p=frase(e,'Se falhar:',x.falha);
    for(const n of x.codigos||[]){p.append(' ');if(temCodigo(n))cria('a',p,'Código '+n).href='#diagnostico/luz-injecao/'+n;else p.append('Código '+n+'.')}}
  const cuidado=()=>x.cuidado&&frase(e,'Cuidado:',x.cuidado,'cuidado');
  if(x.teste)botao(e,'Como testar',ev=>{const p=frase(e,'Como testar:',x.teste),c=cuidado();ev.currentTarget.remove();p.tabIndex=-1;p.focus({preventScroll:true});for(const q of [p,c])if(q)desliza(q,true)},'testar');
  else cuidado();
  return e}
function mostraFicha(){const x=J.item&&J.item.b?J.item:null;for(const i of ITENS)i.b.setAttribute('aria-expanded',i===x);if(aberta&&aberta.x===x)return;
  // Ao trocar de peça a anterior sai na hora, para a página não pular. Só o fechar é animado.
  if(aberta){const {e}=aberta;if(x)e.remove();else desliza(e,false,()=>e.remove())}
  aberta=x&&{x,e:monta(x)};if(x){x.li.append(aberta.e);desliza(aberta.e,true)}}

/* ---------- Caminho da gasolina ---------- */
const trilha=cria('ol',$('i-caminho'),null,'trilha');
PASSOS.forEach((x,i)=>{x.lista=x.ids?x.ids.split(' '):[];x.li=cria('li',trilha);const e=x.passo=x.ids?botao(x.li,'',()=>escolhe(J.item===x?null:x)):cria('div',x.li);
  cria('i',e,i+1);cria('strong',e,x.n);cria('span',e,x.f);if(!x.ids)cria('small',e,'fora do motor')});
function fecho(titulo,recheio){const d=cria('details',$('i-caminho')),s=cria('summary',d,titulo),e=cria('div',d);recheio(e);
  s.onclick=ev=>{ev.preventDefault();if(d.open)desliza(e,false,()=>{d.open=false});else{d.open=true;desliza(e,true)}}}
fecho('Números desta moto',e=>medidas(e,window.INJ_NUMEROS));
if(window.INJ_AVISOS.length)fecho('Antes de mexer',e=>{for(const [t,texto,pag] of window.INJ_AVISOS){const p=frase(e,t+'.',texto);if(pag){p.append(' ');cria('small',p,'pág. '+pag)}}});

/* ---------- Escolhas ---------- */
const MODOS=[...$('i-modos').children],ABAS=[...$('i-abas').children];
for(const b of MODOS)b.onclick=()=>{J.modo=b.dataset.m;J.item=null;atualiza(true)};
for(const b of ABAS)b.onclick=()=>{if(J.aba===b.dataset.aba)return;const antes=longe();J.aba=b.dataset.aba;J.item=null;atualiza(antes);if(!parado)$('i-'+J.aba).animate([{opacity:0},{opacity:1}],rapido)};
function atualiza(camera){
  for(const b of MODOS)b.setAttribute('aria-pressed',b.dataset.m===J.modo);
  for(const b of ABAS){b.setAttribute('aria-pressed',b.dataset.aba===J.aba);$('i-'+b.dataset.aba).hidden=b.dataset.aba!==J.aba}
  for(const x of PASSOS)if(x.ids)x.passo.setAttribute('aria-pressed',x===J.item);
  nomes.diz(J.item?J.item.n:'');mostraFicha();alvos();app.aplicaOp();if(camera)app.enquadra(true)}
function escolhe(x){const modo=J.modo,antes=longe();J.item=x;
  if(x){J.aba=x.b?'pecas':'caminho';if(x.modo)J.modo=x.modo;else ajeita(x)}
  atualiza(J.modo!==modo||antes||longe());
  // A linha tocada fica logo abaixo do 3D, com o começo do texto à vista.
  if(x)requestAnimationFrame(()=>{const palco=document.querySelector('.palco'),painel=document.querySelector('.painel'),cel=getComputedStyle(palco).position==='sticky',topo=cel?palco.offsetHeight+8:painel.getBoundingClientRect().top+8;
    (cel?window:painel).scrollBy({top:x.li.getBoundingClientRect().top-topo,behavior:parado?'auto':'smooth'})})}
return{atualiza,escolhe}};
