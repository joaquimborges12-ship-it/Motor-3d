/* Código da peça, com o ano só quando ele muda o código, e orçamento da área Carenagens.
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
function conta(){const b=$('#ver-orcamento');b.hidden=!itens.length;b.textContent='Orçamento, '+plural(pecas())}
/* ---------- Código e botão na ficha da peça ---------- */
/* "2015 a 2019", "2020 e 2021" ou "2019" */
function anosDe(txt){const n=txt.match(/\d{4}/g).map(Number);return / a /.test(txt)?Array.from({length:n[1]-n[0]+1},(_,i)=>n[0]+i):n}
const nomeDa=q=>/^\d/.test(q)?'Bros '+q:q,iguais=(a,b)=>a.join()===b.join();
/* Uma linha por período. "faltam" diz de quais anos ou motos ainda não há código; "um" é verdadeiro quando o código é o mesmo em todos */
function linhas(codigos,anos){const motos=Object.keys(anos),l=codigos.map(c=>{const q=String(c.moto||motos[0]);return{q,anos:anosDe(c.anos),periodo:c.anos,texto:motos.length>1?nomeDa(q)+', '+c.anos:c.anos,cods:c.codigo.split('<br>')}});
  const tem=(q,a)=>l.some(x=>x.q===q&&x.anos.includes(a)),sem=motos.filter(q=>!l.some(x=>x.q===q)),parte=motos.some(q=>!sem.includes(q)&&anos[q].some(a=>!tem(q,a)));
  return{l,faltam:[parte&&'Outros anos',...sem.map(nomeDa)].filter(Boolean).join(' e '),um:!!l.length&&!sem.length&&!parte&&l.every(x=>iguais(x.cods,l[0].cods))}}
/* O período escolhido em uma peça vale para as próximas da mesma moto, quando cabe inteiro em uma linha só. &ano=2018 no endereço já vem escolhido */
let escolha=null,daMoto='';
function doEndereco({id,anos}){const a=+new URLSearchParams(location.search).get('ano'),dela=(id.match(/^bros(\d+)/)||[])[1],q=[dela,...Object.keys(anos)].find(q=>anos[q]?.includes(a));return q?{q,anos:[a],periodo:String(a)}:null}
const serve=l=>{const s=escolha?l.filter(x=>x.q===escolha.q&&escolha.anos.every(a=>x.anos.includes(a))):[];return s.length===1?s[0]:null};
document.addEventListener('ficha',({detail:{peca,codigos,moto}})=>{
  if(daMoto!==moto.id){daMoto=moto.id;escolha=doEndereco(moto)}
  $('#volta-pecas').hidden=!peca;if(!peca)return;
  const f=$('#ficha'),c=f.querySelector('.orcar'),{l,faltam,um}=linhas(codigos,moto.anos);let marcada=um?l[0]:serve(l);
  if(um||!l.length){const p=cria('p',c,null,'codigo');cria('span',p,'Código Honda');cria('b',p,um?l[0].cods.join(' ou '):'Ainda não conferido')}
  else{const g=cria('fieldset',c,null,'codigos');cria('legend',g,'Código Honda');
    for(const x of l){const r=cria('label',g),i=cria('input',r);i.type='radio';i.name='periodo';i.checked=x===marcada;cria('span',r,x.texto);const b=cria('b',r);for(const k of x.cods)cria('i',b,k);
      /* tocar de novo na linha escolhida desmarca */
      i.onclick=()=>{if(marcada===x){i.checked=false;marcada=escolha=null}else{marcada=x;escolha={q:x.q,anos:x.anos,periodo:x.periodo}}}}
    if(faltam)cria('p',c,faltam+': código ainda não conferido.','fraco')}
  const b=botao(c,'Colocar no orçamento','principal',()=>{
    const m=MODELOS.find(x=>x.id===moto.id),g=GRUPOS_BROS.find(g=>g.id===moto.id),cor=(m.cores.find(x=>x.id===moto.cor)||{nome:''}).nome.replace(/, \d{4}.*/,'').toLowerCase();
    const possiveis=marcada?[]:[...new Set(l.filter(x=>!escolha||x.q===escolha.q&&x.anos.some(a=>escolha.anos.includes(a))).flatMap(x=>x.cods))];
    const novo={moto:escolha?nomeDa(escolha.q):g.nome,ano:escolha?escolha.periodo:g.periodo,cor,peca:peca.nomeLado,codigo:marcada?marcada.cods.join(' ou '):'',possiveis:possiveis.join(' ou ')},igual=itens.find(i=>['moto','ano','cor','peca','codigo'].every(k=>i[k]===novo[k]));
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
    const cod=cria('span',r,i.codigo||(i.possiveis?'Código a conferir pelo ano':'Código a conferir'),'cod');if(!i.codigo&&i.possiveis){const s=cria('small',cod);for(const k of i.possiveis.split(' ou '))cria('i',s,k)}
    const q=cria('div',r,null,'quantos'),muda=d=>{i.q+=d;guarda();o.textContent=i.q;m.disabled=i.q<2;total()};
    const m=botao(q,'−','',()=>muda(-1));m.setAttribute('aria-label','Menos uma: '+i.peca);m.disabled=i.q<2;const o=cria('output',q,i.q);botao(q,'+','',()=>muda(1)).setAttribute('aria-label','Mais uma: '+i.peca);
    const p=cria('label',r,null,'preco');cria('span',p,'R$');const c=cria('input',p);c.inputMode='decimal';c.autocomplete='off';c.value=i.preco;c.setAttribute('aria-label','Preço de cada: '+i.peca);c.oninput=()=>{i.preco=c.value;guarda();total()};
    botao(r,'Tirar','tira',()=>{itens.splice(k,1);guarda();lista()}).setAttribute('aria-label','Tirar '+i.peca)});
  total()}
function tela(){const o=location.hash==='#orcamento';$('#orcamento').hidden=!o;document.body.classList.toggle('orcando',o);if(o){lista();scrollTo(0,0)}}
$('#ver-orcamento').onclick=()=>{location.hash='orcamento'};
$('#volta-pecas').onclick=()=>carenagens.escolhe(null);
$('#orc-mais').onclick=$('#orc-volta').onclick=()=>{history.pushState(null,'',location.pathname+location.search);tela()};
$('#orc-limpa').onclick=e=>{const b=e.currentTarget;if(b.dataset.certeza){itens=[];guarda();lista()}
  else{b.dataset.certeza=1;b.textContent='Apagar mesmo?';setTimeout(()=>{delete b.dataset.certeza;b.textContent='Apagar tudo'},4000);return}
  delete b.dataset.certeza;b.textContent='Apagar tudo'};
addEventListener('hashchange',tela);addEventListener('popstate',tela);conta();tela();
})();
