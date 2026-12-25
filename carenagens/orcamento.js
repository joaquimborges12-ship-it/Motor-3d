/* Ano da moto, código da peça e orçamento da área Carenagens.
   Escuta o aviso "ficha" de carenagens.js, que diz qual peça está escolhida. O orçamento fica guardado só neste aparelho. */
(()=>{'use strict';
const $=s=>document.querySelector(s);
/* Só as motos liberadas em grupos.js */
window.MODELOS=MODELOS.filter(m=>GRUPOS_BROS.some(g=>g.id===m.id&&(g.pronta||new URLSearchParams(location.search).get('moto')===g.id)));
const cria=(tag,pai,texto,classe)=>{const e=document.createElement(tag);if(texto!=null)e.textContent=texto;if(classe)e.className=classe;if(pai)pai.append(e);return e};
const botao=(pai,texto,classe,faz)=>{const b=cria('button',pai,texto,classe);b.type='button';b.onclick=faz;return b};
/* ---------- O que fica guardado ---------- */
const CHAVE='motor3d-orcamento';let itens=[];
try{const v=JSON.parse(localStorage.getItem(CHAVE));if(Array.isArray(v))itens=v}catch(e){}
function guarda(){try{localStorage.setItem(CHAVE,JSON.stringify(itens))}catch(e){}conta()}
const pecas=()=>itens.reduce((n,i)=>n+i.q,0),plural=n=>n===1?'1 peça':n+' peças';
function conta(){const b=$('#ver-orcamento');b.hidden=!itens.length;b.textContent='Ver o orçamento ('+plural(pecas())+')'}
/* ---------- Código e botão na ficha da peça ---------- */
/* "2015 a 2019", "2020 e 2021" ou "2019" */
function vale(anos,a){const n=anos.match(/\d{4}/g).map(Number);return / a /.test(anos)?a>=n[0]&&a<=n[1]:n.includes(a)}
document.addEventListener('ficha',({detail:{peca,codigos,moto}})=>{
  const nome=/^\d/.test(moto.moto)?'Bros '+moto.moto:moto.moto;$('#nome-moto').textContent=nome+', '+moto.ano;document.title='Carenagens da '+nome+', '+moto.ano;
  if(!peca)return;
  const f=$('#ficha'),tabela=f.querySelector('table'),cod=codigos.filter(x=>vale(x.anos,moto.ano)).flatMap(c=>c.codigo.split('<br>'));
  f.prepend(botao(null,'‹ Todas as peças','volta',()=>carenagens.escolhe(null)));
  const c=cria('div',null,null,'orcar'),l=cria('p',c,null,'codigo');cria('span',l,'Código em '+moto.ano);cria('b',l,cod.length?cod.join(' ou '):'Não conferido');
  if(tabela)tabela.before(c);else f.append(c);if(tabela&&codigos.length<2)tabela.hidden=true;
  const b=botao(c,'Colocar no orçamento','principal',()=>{
    const m=MODELOS.find(x=>x.id===moto.id),cor=(m.cores.find(x=>x.id===moto.cor)||{nome:''}).nome.replace(/, \d{4}.*/,'').toLowerCase();
    const novo={moto:nome,ano:moto.ano,cor,peca:peca.nomeLado,codigo:cod.join(' ou ')},igual=itens.find(i=>['moto','ano','cor','peca'].every(k=>i[k]===novo[k]));
    if(igual)igual.q++;else itens.push({...novo,q:1,preco:''});guarda();b.textContent='Colocada no orçamento';setTimeout(()=>{b.textContent='Colocar no orçamento'},1600)})});
/* ---------- A tela do orçamento ---------- */
const valor=t=>{const n=parseFloat(String(t).replace(/[^\d.,]/g,'').replace(/\.(?=\d{3}(\D|$))/g,'').replace(',','.'));return n>=0?n:null};
const reais=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const motoDe=i=>[i.moto,i.ano,i.cor].filter(Boolean).join(', ');
function total(){const v=itens.map(i=>valor(i.preco)===null?null:valor(i.preco)*i.q),falta=v.filter(x=>x===null).length,soma=v.reduce((a,b)=>a+(b||0),0);
  $('#orc-total').textContent=!itens.length?'':falta===itens.length?plural(pecas()):falta?plural(pecas())+', '+reais(soma)+' até agora':plural(pecas())+', total '+reais(soma);
  let texto='*Orçamento Radical Moto Peças*',moto='';
  itens.forEach((i,k)=>{if(motoDe(i)!==moto){moto=motoDe(i);texto+='\n\n'+moto}texto+='\n'+i.q+'x '+i.peca+(v[k]===null?'':': '+reais(v[k]))});
  if(!falta&&itens.length)texto+='\n\n*Total: '+reais(soma)+'*';
  $('#orc-envia').href='https://wa.me/?text='+encodeURIComponent(texto)}
function lista(){const l=$('#orc-lista');l.replaceChildren();$('#orc-envia').hidden=$('#orc-limpa').hidden=!itens.length;
  if(!itens.length)cria('p',l,'Nenhuma peça ainda. Toque em "Mais peças" e escolha na moto.','vazio');
  itens.forEach((i,k)=>{const r=cria('div',l,null,'item'),n=cria('div',r);cria('strong',n,i.peca);cria('small',n,motoDe(i));
    cria('span',r,i.codigo||'Código a conferir','cod');
    const q=cria('div',r,null,'quantos'),muda=d=>{i.q+=d;guarda();o.textContent=i.q;m.disabled=i.q<2;total()};
    const m=botao(q,'−','',()=>muda(-1));m.setAttribute('aria-label','Menos uma: '+i.peca);m.disabled=i.q<2;const o=cria('output',q,i.q);botao(q,'+','',()=>muda(1)).setAttribute('aria-label','Mais uma: '+i.peca);
    const p=cria('label',r,null,'preco');cria('span',p,'R$');const c=cria('input',p);c.inputMode='decimal';c.autocomplete='off';c.value=i.preco;c.setAttribute('aria-label','Preço de cada: '+i.peca);c.oninput=()=>{i.preco=c.value;guarda();total()};
    botao(r,'Tirar','tira',()=>{itens.splice(k,1);guarda();lista()}).setAttribute('aria-label','Tirar '+i.peca)});
  total()}
function tela(){const o=location.hash==='#orcamento';$('#orcamento').hidden=!o;document.body.classList.toggle('orcando',o);if(o){lista();scrollTo(0,0)}}
$('#ver-orcamento').onclick=()=>{location.hash='orcamento'};
$('#orc-mais').onclick=()=>{history.pushState(null,'',location.pathname+location.search);tela()};
$('#orc-limpa').onclick=e=>{const b=e.currentTarget;if(b.dataset.certeza){itens=[];guarda();lista()}
  else{b.dataset.certeza=1;b.textContent='Apagar mesmo?';setTimeout(()=>{delete b.dataset.certeza;b.textContent='Apagar tudo'},4000);return}
  delete b.dataset.certeza;b.textContent='Apagar tudo'};
addEventListener('hashchange',tela);addEventListener('popstate',tela);conta();tela();
})();
