/* Orçamento da área Carenagens, em três momentos: escolher as peças na moto, pedir o preço ao distribuidor e enviar ao cliente.
   Fica no painel ao lado da moto, na aba "Orçamento". Cada orçamento guarda o nome do cliente e espera pelo preço; tudo só neste aparelho. */
(()=>{'use strict';
const $=s=>document.querySelector(s);
/* Só as motos liberadas em grupos.js */
window.MODELOS=MODELOS.filter(m=>GRUPOS_BROS.some(g=>g.id===m.id&&(g.pronta||new URLSearchParams(location.search).get('moto')===g.id)));
const cria=(tag,pai,texto,classe)=>{const e=document.createElement(tag);if(texto!=null)e.textContent=texto;if(classe)e.className=classe;if(pai)pai.append(e);return e};
const botao=(pai,texto,classe,faz)=>{const b=cria('button',pai,texto,classe);b.type='button';b.onclick=faz;return b};
/* ---------- O que fica guardado ---------- */
const CHAVE='motor3d-orcamentos',ANTIGA='motor3d-orcamento';
/* motos: {id da moto: {ano:'160|2019',cor:'vermelha'}}, perguntados uma vez só por orçamento */
const novo=()=>({id:Date.now(),cliente:'',prazo:'',motos:{},itens:[]});
const le=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
let todos=le(CHAVE);
if(!Array.isArray(todos)||!todos.length){todos=[novo()];
  /* O orçamento único de antes vira o primeiro da lista. O código dele já veio pronto */
  const v=le(ANTIGA);if(Array.isArray(v))todos[0].itens=v.map(i=>({nome:[i.moto,i.ano].filter(Boolean).join(', '),peca:i.peca+(i.cor?', '+i.cor:''),fixo:i.codigo||i.possiveis||'',q:i.q,preco:i.preco}))}
/* O primeiro da lista é o que está aberto */
let orc=todos[0];
function guarda(){try{localStorage.setItem(CHAVE,JSON.stringify(todos))}catch(e){}conta()}
const plural=n=>n===1?'1 peça':n+' peças',pecas=o=>o.itens.reduce((n,i)=>n+i.q,0);
function conta(){const n=pecas(orc);$('#conta').textContent=n;$('#conta').hidden=!n;
  document.querySelectorAll('#lista .mais').forEach(b=>{const tem=!!acha(carenagens.id,b.dataset.mais);b.setAttribute('aria-pressed',tem)})}
const acha=(moto,chave)=>orc.itens.find(i=>i.moto===moto&&i.chave===chave);
/* ---------- Código Honda, pelo ano da moto ---------- */
/* "2015 a 2019", "2020 e 2021" ou "2019" */
function anosDe(txt){const n=txt.match(/\d{4}/g).map(Number);return / a /.test(txt)?Array.from({length:n[1]-n[0]+1},(_,i)=>n[0]+i):n}
const modeloDe=id=>MODELOS.find(m=>m.id===id),grupoDe=id=>GRUPOS_BROS.find(g=>g.id===id),nomeDe=q=>/^\d/.test(q)?'Bros '+q:q;
/* As motos e os anos que cabem naquela carenagem: "160|2019" */
const opcoes=id=>{const a=modeloDe(id)?.anos||{};return Object.keys(a).flatMap(q=>a[q].map(ano=>({v:q+'|'+ano,q,ano,texto:Object.keys(a).length>1?nomeDe(q)+', '+ano:String(ano)})))};
const linhas=(codigos,id)=>{const dela=Object.keys(modeloDe(id)?.anos||{})[0];return codigos.map(c=>({q:String(c.moto||dela),anos:anosDe(c.anos),periodo:c.anos,cods:c.codigo.split('<br>')}))};
/* {cods} quando se sabe o código; {ano:true} quando falta escolher o ano; {} quando o código ainda não foi conferido */
function codigo(codigos,id,ano){const l=linhas(codigos,id),todas=opcoes(id),serve=o=>l.find(x=>x.q===o.q&&x.anos.includes(o.ano))?.cods.join(' ou ');if(!l.length)return {};
  const o=todas.find(o=>o.v===ano);if(o){const c=serve(o);return c?{cods:c}:{}}
  const c=new Set(todas.map(serve));return c.size===1&&!c.has(undefined)?{cods:[...c][0]}:{ano:true}}
/* Vale o código que está no site agora, e não o do dia em que a peça entrou: um código corrigido corrige também os orçamentos guardados */
const codigosDe=(moto,id,lado)=>(modeloDe(moto)?.codigos[id]||[]).filter(c=>!c.lado||c.lado===lado),doItem=i=>i.moto?codigo(codigosDe(i.moto,i.id,i.lado),i.moto,orc.motos[i.moto]?.ano):{cods:i.fixo};
/* ---------- Colocar e tirar ---------- */
/* O nome da cor, sem os anos: "Vermelha, 2015 a 2019" vira "Vermelha". Quando a mesma cor tem adesivo diferente em outro ano, o ano fica */
const cores=id=>{const l=(modeloDe(id)?.cores||[]).map(c=>{const [,nome,ano]=/^(.*?)(?:, (\d{4}.*))?$/.exec(c.nome);return {id:c.id,nome,ano}});return l.map(c=>({...c,ano:l.filter(x=>x.nome===c.nome).length>1?c.ano:''}))};
const corDe=(o,id)=>{const c=cores(id).find(c=>c.id===o.motos[id]?.cor);return c?c.nome.toLowerCase()+(c.ano?' com adesivo de '+c.ano:''):''};
const daMoto=id=>orc.motos[id]||={ano:'',cor:carenagens.est.cor};
function poe(it){const id=carenagens.id;if(acha(id,it.chave))return;daMoto(id);
  entra({moto:id,id:it.id,chave:it.chave,peca:it.nomeLado,lado:it.lado||'',pintada:!!it.cor})}
/* Com peça nova, falta pedir o preço dela, mesmo num orçamento já pedido ou enviado */
function entra(i){orc.itens.push({...i,q:1,preco:''});delete orc.pedido;delete orc.enviado;guarda()}
function tira(i){orc.itens.splice(orc.itens.indexOf(i),1);guarda()}
const peca=chave=>carenagens.itens.find(i=>i.chave===chave);
$('#lista').addEventListener('click',e=>{const b=e.target.closest('.mais');if(!b)return;const i=acha(carenagens.id,b.dataset.mais);if(i)tira(i);else poe(peca(b.dataset.mais));if(carenagens.est.sel)acao()});
/* ---------- Na ficha da peça ---------- */
let naFicha=null;
function acao(){const c=$('#ficha .orcar');if(!c||!naFicha)return;const {it,codigos,id}=naFicha,i=acha(id,it.chave);c.replaceChildren();
  if(i){const l=cria('p',c,null,'colocada');cria('strong',l,'Está no orçamento');botao(l,'Tirar','tira',()=>{tira(i);acao()});
    const perto=(window.JUNTOS?.[it.id]||[]).flatMap(j=>carenagens.itens.filter(x=>x.id===j&&(!x.lado||!it.lado||x.lado===it.lado))).slice(0,3),par=it.lado&&carenagens.itens.find(x=>x.id===it.id&&x.lado&&x.lado!==it.lado);
    const juntos=[par,...perto].filter(x=>x&&!acha(id,x.chave));
    if(juntos.length){cria('h3',c,'Confira também');const u=cria('div',c,null,'juntos');for(const j of juntos){const b=botao(u,j.nomeLado,'',()=>{poe(j);acao()});b.setAttribute('aria-label','Colocar no orçamento: '+j.nomeLado)}}}
  else botao(c,'Colocar no orçamento','principal',()=>{poe(it);acao()});
  if(it.lado)cria('p',c,'Direita e esquerda são de quem está sentado na moto.','fraco');
  const ano=orc.motos[id]?.ano,r=codigo(codigos,id,ano),l=linhas(codigos,id),motos=new Set(opcoes(id).map(o=>o.q)).size>1;
  if(r.cods||!l.length||ano){const o=opcoes(id).find(o=>o.v===ano),p=cria('p',c,null,'codigo');cria('span',p,'Código Honda'+(o?', '+o.texto:''));cria('b',p,r.cods||'Ainda não conferido')}
  else{const g=cria('dl',c,null,'codigos');cria('dt',g,'Código Honda');for(const x of l){const d=cria('dd',g);cria('span',d,(motos?nomeDe(x.q)+', ':'')+x.periodo);const b=cria('b',d);for(const k of x.cods)cria('i',b,k)}}}
document.addEventListener('ficha',({detail:{peca:it,codigos,moto}})=>{
  const a=+new URLSearchParams(location.search).get('ano'),o=a&&!orc.motos[moto.id]?.ano&&opcoes(moto.id).find(o=>o.ano===a);if(o)daMoto(moto.id).ano=o.v;
  $('#volta-pecas').hidden=!it;naFicha=it&&{it,codigos,id:moto.id};conta();acao();
  /* Tocar numa peça da moto com o orçamento aberto leva para a ficha dela */
  if(aberto())if(it&&!daLinha)fecha();else if(naTela!==moto.id)tela();else marcas()});
/* Com o orçamento aberto, a cor escolhida embaixo da moto também é a do orçamento */
$('.barra').addEventListener('click',e=>{if(aberto()&&orc.motos[carenagens.id]&&e.target.closest('[data-cor]')){orc.motos[carenagens.id].cor=carenagens.est.cor;guarda();pinta()}});
$('#volta-pecas').onclick=()=>carenagens.escolhe(null);
/* ---------- A aba do orçamento ---------- */
const valor=t=>{const n=parseFloat(String(t).replace(/[^\d.,]/g,'').replace(/\.(?=\d{3}(\D|$))/g,'').replace(',','.'));return n>=0?n:null};
const reais=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
/* Linha escrita à mão que ficou em branco não conta nem vai nas mensagens */
const cheia=i=>!i.avulsa||!!i.peca.trim()||valor(i.preco)!==null;
const faltam=o=>o.itens.filter(i=>cheia(i)&&valor(i.preco)===null).length,soma=o=>o.itens.reduce((s,i)=>s+(valor(i.preco)||0)*i.q,0);
const dia=t=>new Date(t).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'});
const situacao=o=>!o.itens.length?'Sem peças':o.enviado?'Enviado ao cliente em '+dia(o.enviado):!faltam(o)?'Pronto para enviar':o.pedido?'Esperando preço desde '+dia(o.pedido):'Falta pedir o preço';
/* As peças juntas por moto, na ordem em que entraram */
const porMoto=o=>[...Map.groupBy?Map.groupBy(o.itens,i=>i.moto||i.nome):o.itens.reduce((m,i)=>m.set(i.moto||i.nome,[...m.get(i.moto||i.nome)||[],i]),new Map())];
function motoEscrita(o,id){const g=grupoDe(id);if(!g)return id;const a=opcoes(id).find(x=>x.v===o.motos[id]?.ano),nome=a&&Object.keys(modeloDe(id).anos).length>1?nomeDe(a.q):g.nome;return [nome,a?a.ano:g.periodo,corDe(o,id)].filter(Boolean).join(', ')}
const TIPO={original:'original',paralela:'paralela'},ADESIVO={com:'com adesivo',sem:'sem adesivo'},escolhas=(i,semTipo)=>[TIPO[i.tipo]||(i.avulsa?'':semTipo),ADESIVO[i.adesivo],i.nota].filter(Boolean).join(', ');
/* Ao distribuidor vão o código e o lado bem visível. Ao cliente vão os preços, sem código */
const cheias=()=>porMoto(orc).map(([id,l])=>[id,l.filter(cheia)]).filter(([,l])=>l.length);
function paraLoja(){let t='Olá! Preciso de preço e prazo:';
  for(const [id,l] of cheias()){t+='\n\n*'+motoEscrita(orc,id)+'*'+(orc.motos[id]?.ano||!grupoDe(id)?'':'\n(ano a confirmar)');
    for(const i of l){const e=escolhas(i,'original ou paralela'),c=doItem(i).cods;t+='\n\n'+i.q+'x '+(i.lado?i.peca.replace(/ \S+$/,m=>m.toUpperCase()):i.peca||'Peça')+(e?', '+e:'')+'\n'+(c?'Código '+c+(i.pintada?' (final da cor a confirmar)':''):'Código: não tenho, confirmar pela moto e ano')}}
  return t+'\n\nTem para pronta entrega?'}
function paraCliente(){let t='*Orçamento Radical Moto Peças*'+(orc.cliente?'\n'+orc.cliente:'');
  for(const [id,l] of cheias()){t+='\n\n*'+motoEscrita(orc,id)+'*';for(const i of l){const e=escolhas(i),v=valor(i.preco);t+='\n'+i.q+'x '+(i.peca||'Peça')+(e?', '+e:'')+': '+(v===null?'a confirmar':reais(v*i.q))}}
  return t+'\n'+(faltam(orc)?'':'\n*Total: '+reais(soma(orc))+'*')+(orc.prazo?'\nPrazo: '+orc.prazo:'')}
const zap=t=>'https://wa.me/?text='+encodeURIComponent(t);
let daLinha=false;
function mostra(i){if(!i.chave||i.moto!==carenagens.id)return;daLinha=true;const a=$('aside'),y=a.scrollTop;carenagens.escolhe(peca(i.chave),true);a.scrollTop=y;daLinha=false;marcas()}
const marcas=()=>carenagens.marca(orc.itens.filter(i=>i.chave&&i.moto===carenagens.id).map(i=>i.chave));
function pe(){const f=$('#orc-pe');if(!f)return;f.replaceChildren();if(!orc.itens.some(cheia))return;const n=faltam(orc),pronto=!n;
  const t=cria('p',f,null,'total');cria('span',t,pronto?'Total':n===orc.itens.filter(cheia).length?situacao(orc):n===1?'Falta 1 preço':'Faltam '+n+' preços');if(n<orc.itens.filter(cheia).length)cria('strong',t,reais(soma(orc)));
  const manda=(quem,texto)=>{const a=cria('a',f,texto);a.href=zap(quem==='loja'?paraLoja():paraCliente());a.target='_blank';a.rel='noopener';a.onclick=()=>{orc[quem==='loja'?'pedido':'enviado']=Date.now();guarda();setTimeout(pinta)};return a};
  const a=manda('loja','Pedir preço ao distribuidor'),b=manda('cliente',pronto?'Enviar ao cliente':'Enviar ao cliente sem todos os preços');(pronto?b:a).className='principal';if(pronto)f.append(a)}
const campo=(pai,nome,dica,valor,faz)=>{const l=cria('label',pai,null,'campo');cria('span',l,nome);const n=cria('input',l);n.value=valor||'';n.placeholder=dica;n.autocomplete='off';n.oninput=()=>{faz(n.value.trim());guarda();pe()};return n};
const escolher=(pai,nome,lista,valor,faz)=>{const e=cria('select',pai);e.setAttribute('aria-label',nome);for(const [v,texto] of lista)cria('option',e,texto).value=v;e.value=valor||'';e.classList.toggle('falta',!e.value);e.onchange=()=>{faz(e.value);guarda();pinta()};return e};
let detalhe=null,naTela='';
/* Uma linha do orçamento. Tocar no nome acende a peça na moto e abre os detalhes, que ficam recolhidos */
function linhaDe(i,pai){const r=cria('div',pai,null,'item');
  if(i.avulsa){const n=cria('input',r,null,'nome');n.value=i.peca;n.placeholder='Nome da peça';n.setAttribute('aria-label','Nome da peça');n.oninput=()=>{i.peca=n.value;guarda();pe()}}
  else{const n=botao(r,'','nome',()=>{detalhe=detalhe===i?null:i;mostra(i);pinta()});n.setAttribute('aria-expanded',detalhe===i);const k=doItem(i);cria('span',n,i.peca);cria('small',n,[k.cods||(k.ano?'Falta o ano':codigosDe(i.moto,i.id,i.lado).length?'Código não conferido para este ano':'Código não conferido'),ADESIVO[i.adesivo],i.nota].filter(Boolean).join(', '))}
  const p=cria('label',r,null,'preco');cria('span',p,'R$');const v=cria('input',p);v.inputMode='decimal';v.autocomplete='off';v.placeholder='preço';v.value=i.preco;v.setAttribute('aria-label','Preço de cada: '+i.peca);v.oninput=()=>{i.preco=v.value;guarda();pe()};v.onchange=()=>{const n=valor(v.value);if(n!==null){v.value=i.preco=n.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});guarda()}};
  /* Tocar de novo na escolhida desmarca */
  const c=cria('div',r,null,'tipo');if(!i.avulsa)for(const [v,texto] of [['original','Original'],['paralela','Paralela']]){const b=botao(c,texto,'',()=>{i.tipo=i.tipo===v?'':v;guarda();pinta()});b.setAttribute('aria-pressed',i.tipo===v)}
  /* Com uma peça só, o − vira o botão de tirar */
  const q=cria('div',r,null,'quantos'),sai=()=>{tira(i);if(detalhe===i)detalhe=null;pinta();marcas()},muda=d=>{i.q+=d;guarda();mostraQ();pe()};
  const m=botao(q,'','',()=>i.q<2?sai():muda(-1)),o=cria('output',q);botao(q,'+','',()=>muda(1)).setAttribute('aria-label','Mais uma: '+i.peca);
  const mostraQ=()=>{o.textContent=i.q;m.textContent=i.q<2?'Tirar':'−';m.className=i.q<2?'tira':'';m.setAttribute('aria-label',(i.q<2?'Tirar ':'Menos uma: ')+i.peca)};mostraQ();
  if(detalhe===i){const d=cria('div',r,null,'detalhes');if(i.pintada)escolher(d,'Adesivo',[['','Com ou sem adesivo'],['com','Com adesivo'],['sem','Sem adesivo']],i.adesivo,x=>i.adesivo=x).classList.remove('falta');
    campo(d,'Observação','opcional',i.nota,x=>i.nota=x)}}
const comFoco=()=>[...document.querySelectorAll('#orcamento :is(button,select,input,a)')];
function pinta(){const s=$('#orcamento'),y=$('aside').scrollTop,antes=document.activeElement,lugar=comFoco().indexOf(antes);naTela=carenagens.id;s.replaceChildren();
  campo(s,'Cliente','Nome do cliente',orc.cliente,x=>orc.cliente=x).parentNode.classList.add('cliente');
  if(!orc.itens.length){cria('p',s,'Nenhuma peça ainda. Toque na peça da moto, ou no + da lista.','vazio');botao(s,'Escolher as peças','principal',fecha)}
  for(const [id,l] of porMoto(orc)){const g=grupoDe(id),c=cria('div',s,null,'moto'),t=cria('div',c,null,'qual');
    if(g&&id!==carenagens.id)botao(t,g.nome,'abre',()=>vai(id));else cria('h3',t,g?g.nome:id);
    if(g){const m=daMoto(id);escolher(t,'Ano do modelo da '+g.nome,[['','Qual o ano?'],...opcoes(id).map(o=>[o.v,o.texto])],m.ano,x=>m.ano=x);escolher(t,'Cor da '+g.nome,cores(id).map(x=>[x.id,x.nome+(x.ano?', '+x.ano:'')]),m.cor,x=>{m.cor=x;if(id===carenagens.id)carenagens.pinta(x)});
      if(!m.ano)cria('p',c,'É o ano do modelo, no documento da moto.','fraco')}
    for(const i of l)linhaDe(i,c);
    if(g)botao(c,'Outra peça, parafuso ou presilha','avulsa',()=>{entra({moto:id,avulsa:1,peca:''});pinta();const n=[...document.querySelectorAll('.item input.nome')].filter(x=>!x.value).pop();n?.focus()})}
  if(orc.itens.length){campo(s,'Prazo','opcional',orc.prazo,x=>orc.prazo=x);if(orc.itens.some(i=>i.pintada))cria('p',s,'Nas peças pintadas, o final do código depende da cor. O distribuidor confirma.','fraco aviso')}
  const outros=todos.filter(o=>o!==orc);
  if(orc.itens.length||outros.length){const g=cria('div',s,null,'outros');if(outros.length)cria('h3',g,'Outros orçamentos');
    for(const o of outros){const b=botao(g,'','seta-vai',()=>abre(o)),t=cria('span',b);cria('strong',t,o.cliente||'Sem nome');cria('small',t,plural(pecas(o))+'. '+situacao(o))}
    if(orc.itens.length){const l=cria('p',g,null,'fim');botao(l,'Novo orçamento','',()=>abre(novo()));
      const b=botao(l,'Apagar este','tira',()=>{if(!b.dataset.certeza){b.dataset.certeza=1;b.textContent='Apagar mesmo?';setTimeout(()=>{delete b.dataset.certeza;b.textContent='Apagar este'},4000);return}todos=todos.filter(o=>o!==orc);abre(todos[0]||novo())})}}
  cria('p',s,'Fica guardado só neste aparelho.','fraco aviso');cria('div',s).id='orc-pe';pe();$('aside').scrollTop=y;
  /* A tela é refeita a cada escolha: o foco do teclado volta para o mesmo botão ou lista */
  const n=comFoco()[lugar];if(n&&n.tagName===antes.tagName&&n.tagName!=='INPUT')n.focus({preventScroll:true})}
const vai=id=>{history.replaceState(null,'','?moto='+id+location.hash);carenagens.troca(id)};
/* Troca o orçamento aberto: ele passa para o começo da lista, e os vazios sem nome não ficam guardados */
function abre(o){orc=o;detalhe=null;todos=[o,...todos.filter(x=>x!==o&&(x.itens.length||x.cliente))];guarda();pinta();$('aside').scrollTop=0;const id=o.itens.find(i=>i.moto)?.moto;
  if(id&&!o.itens.some(i=>i.moto===carenagens.id))vai(id);else marcas()}
const aberto=()=>location.hash==='#orcamento';
function tela(){const o=aberto();$('#orcamento').hidden=!o;$('#painel-pecas').hidden=o;document.body.classList.toggle('orcando',o);$('#aba-orc').setAttribute('aria-pressed',o);$('#aba-pecas').setAttribute('aria-pressed',!o);
  if(o){pinta();if(carenagens.est.sel)carenagens.escolhe(null);const m=orc.motos[carenagens.id];if(m&&orc.itens.some(i=>i.moto===carenagens.id)&&m.cor!==carenagens.est.cor)carenagens.pinta(m.cor);marcas()}else{carenagens.marca([]);acao()}$('aside').scrollTop=0}
function fecha(){history.pushState(null,'',location.pathname+location.search);tela()}
$('#aba-orc').onclick=()=>{if(!aberto())location.hash='orcamento'};$('#aba-pecas').onclick=()=>{if(aberto())fecha();else carenagens.escolhe(null)};
addEventListener('hashchange',tela);addEventListener('popstate',tela);
/* carenagens.js vem depois deste arquivo: a primeira tela espera a moto */
addEventListener('DOMContentLoaded',()=>carenagens.pronta.then(tela));
})();
