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
/* motos: {id da moto: {ano:'160|2019',cor:'Vermelha',freio:'disco'}}, perguntados uma vez só por orçamento */
const novo=()=>({id:Date.now(),cliente:'',prazo:'',tipo:'original',motos:{},itens:[]});
const le=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
let todos=le(CHAVE);
if(!Array.isArray(todos)||!todos.length){todos=[novo()];
  /* O orçamento único de antes vira o primeiro da lista. O código dele já veio pronto */
  const v=le(ANTIGA);if(Array.isArray(v))todos[0].itens=v.map(i=>({nome:[i.moto,i.ano].filter(Boolean).join(', '),peca:i.peca+(i.cor?', '+i.cor:''),fixo:i.codigo||(i.possiveis?i.possiveis+' (conferir pelo ano)':''),q:i.q,preco:i.preco}))}
/* O primeiro da lista é o que está aberto */
let orc=todos[0];
function guarda(){try{localStorage.setItem(CHAVE,JSON.stringify(todos))}catch(e){}conta()}
const plural=n=>n===1?'1 peça':n+' peças',pecas=o=>o.itens.reduce((n,i)=>n+i.q,0);
function conta(){const n=pecas(orc);$('#conta').textContent=n;$('#conta').hidden=!n;
  document.querySelectorAll('#lista .mais').forEach(b=>{const tem=!!acha(carenagens.id,b.dataset.mais);b.setAttribute('aria-pressed',tem)})}
/* Peça que tem os dois lados guarda os dois em "lados"; o "lado" dela é d, e, ou par */
const partes=i=>i.lados?(i.lado==='par'?[i.lados.d,i.lados.e]:[i.lados[i.lado]]):i.chave?[i]:[],nome=i=>i.lado==='par'?i.peca+', par':i.lados?i.lados[i.lado].peca:i.peca;
const acha=(moto,chave,tipo=orc.tipo)=>orc.itens.find(i=>i.moto===moto&&i.tipo===tipo&&partes(i).some(p=>p.chave===chave));
/* ---------- Código Honda, pelo ano da moto ---------- */
/* "2015 a 2019", "2020 e 2021" ou "2019" */
function anosDe(txt){const n=txt.match(/\d{4}/g).map(Number);return / a /.test(txt)?Array.from({length:n[1]-n[0]+1},(_,i)=>n[0]+i):n}
const modeloDe=id=>MODELOS.find(m=>m.id===id),/* fora = moto que só existe na área Freios e rodas: vieram de lá o nome e os anos */grupoDe=id=>GRUPOS_BROS.find(g=>g.id===id)||(orc.motos?.[id]?.nome?{nome:orc.motos[id].nome,periodo:orc.motos[id].anos,id,fora:1}:undefined),nomeDe=q=>/^\d/.test(q)?'Bros '+q:q;
window.motoFora=id=>{const g=grupoDe(id);return g?.fora?g:null};
/* As motos e os anos que cabem naquela carenagem: "160|2019" */
const opcoes=id=>{const g=grupoDe(id);if(g?.fora)return anosDe(g.periodo).map(ano=>({v:'|'+ano,q:'',ano,texto:String(ano)}));const a=modeloDe(id)?.anos||{},mais=orc.motos?.[id]?.mais;/* mais = anos em que só os freios são os mesmos (freios/motos.js) */return Object.keys(a).flatMap((q,k)=>[...a[q],...(mais&&!k?anosDe(mais).filter(x=>!a[q].includes(x)):[])].map(ano=>({v:q+'|'+ano,q,ano,texto:Object.keys(a).length>1?nomeDe(q)+', '+ano:String(ano)})))};
const soVersao=x=>(x.versao.includes(' e ')?'só nas versões ':'só na versão ')+x.versao;
const linhas=(codigos,id)=>{const dela=Object.keys(modeloDe(id)?.anos||{})[0];return codigos.map(c=>({q:String(c.moto||dela),anos:anosDe(c.anos),periodo:c.anos,freio:c.freio,cor:c.cor,diz:c.diz,versao:c.versao,menos:c.menos,cods:c.codigo.split('<br>')}))};
/* Na Biz a capa do farol muda com o freio da frente. Em modelos.js: freio:{capa_farol:[anos em que muda]}, e o código diz de qual freio ele é.
   O freio é perguntado uma vez por moto, e só com uma peça dessas no orçamento */
/* Na Pop (deLoja em modelos.js) e em toda a Biz os códigos vieram de lojas, e não do catálogo Honda */
const deLoja=id=>!!modeloDe(id)?.deLoja||id.startsWith('biz')||!!grupoDe(id)?.fora;
const FREIO={tambor:'freio a tambor',disco:'freio a disco'},anoDe=id=>+(orc.motos[id]?.ano||'').split('|')[1]||0;
const pedeFreio=i=>{const l=!i.avulsa&&modeloDe(i.moto)?.freio?.[i.id],a=anoDe(i.moto);return !!l&&(!a||l.includes(a))};
/* O que o distribuidor precisa saber da peça daquele ano, em modelos.js: avisos:{protetor:[{anos,texto}]} */
const avisoDe=i=>i.aviso||modeloDe(i.moto)?.avisos?.[i.id]?.find(x=>anosDe(x.anos).includes(anoDe(i.moto)))?.texto;
/* Um código pode ser só de algumas cores (cor, com o texto em diz) ou de todas menos uma (menos), pelo nome da cor sem os anos. versao = só da KS, da ES ou da ESD: o orçamento não pergunta a versão, então ela vai sempre escrita */
/* {cods} quando se sabe o código; {ano:true} quando falta escolher o ano; {} quando o código ainda não foi conferido */
function codigo(codigos,id,ano){const freio=orc.motos[id]?.freio,cor=orc.motos[id]?.cor,l=linhas(codigos,id).filter(x=>(!x.freio||!freio||x.freio===freio)&&(!x.cor||!cor||x.cor.includes(cor))&&(!x.menos||x.menos!==cor)),todas=opcoes(id),serve=o=>{const s=l.filter(x=>x.q===o.q&&x.anos.includes(o.ano)),junta=x=>x.cods.join(' ou ');return s[0]?.freio&&!freio?s.map(x=>junta(x)+' ('+FREIO[x.freio]+')').join(' ou '):s.some(x=>x.cor&&!cor||x.versao)?s.map(x=>{const t=[x.cor&&!cor&&x.diz,x.versao&&soVersao(x)].filter(Boolean).join(', ');return junta(x)+(t?' ('+t+')':'')}).join(' ou '):s[0]&&junta(s[0])};if(!l.length)return {};
  const o=todas.find(o=>o.v===ano);if(o){const c=serve(o);return c?{cods:c}:{}}
  const c=new Set(todas.map(serve));return c.size===1&&!c.has(undefined)?{cods:[...c][0]}:{ano:true}}
/* Vale o código que está no site agora, e não o do dia em que a peça entrou: um código corrigido corrige também os orçamentos guardados */
const codigosDe=(moto,id,lado)=>(modeloDe(moto)?.codigos[id]||[]).filter(c=>!c.lado||c.lado===lado);
/* Freios, relação, suspensão e rodas: "X" vale de 2018 a 2021; "X (2018 e 2019); Y (2020 e 2021)" muda com o ano */
function codigoMec(i){if(!i.codigo)return {};const a=anoDe(i.moto);if(!a)return {ano:true};if(!anosDe(i.anos||'2018 a 2021').includes(a))return {};const c=i.codigo.split('; ').map(t=>{const m=t.match(/^(.*) \((\d{4}[^)]*)\)$/);return m?{c:m[1],anos:anosDe(m[2])}:{c:t}}).filter(x=>!x.anos||x.anos.includes(a));return c.length?{cods:c.map(x=>x.c).join(' e ')}:{}}
/* No par são dois códigos, um de cada lado */
function doItem(i){if(!i.moto)return {cods:i.fixo};/* peça da área Freios e rodas */if(i.avulsa)return {};if(i.mec)return codigoMec(i);const l=partes(i).map(p=>codigo(codigosDe(i.moto,i.id,p.lado),i.moto,orc.motos[i.moto]?.ano));if(l.length<2)return l[0];if(l.some(c=>c.ano))return {ano:true};
  /* Com o código de um lado só, ele aparece, e o outro fica como não conferido */
  const par=l.map(c=>c.cods?c:{cods:'não conferida'});return l.some(c=>c.cods)?{cods:par[0].cods+' e '+par[1].cods,par}:{}}
/* ---------- Colocar e tirar ---------- */
/* O nome da cor, sem os anos: "Vermelha, 2015 a 2019" vira "Vermelha" */
const semAnos=n=>n.replace(/, \d{4}.*/,''),cores=id=>[...new Set([...(modeloDe(id)?.cores||[]).map(c=>semAnos(c.nome)),.../* cores que existiram e ainda não têm desenho */modeloDe(id)?.coresSem3D||[]])],corDe=(o,id)=>(o.motos[id]?.cor||'').toLowerCase();
const daMoto=id=>orc.motos[id]||={ano:'',cor:''};
/* A mesma cor pode ter um desenho por ano: vale a do ano escolhido, se houver */
function pintaMoto(id){const m=orc.motos[id];if(!m?.cor||id!==carenagens.id)return;const l=modeloDe(id).cores.filter(c=>semAnos(c.nome)===m.cor),ano=m.ano.split('|')[1],c=l.find(c=>ano&&/\d{4}/.test(c.nome)&&anosDe(c.nome.replace(/^[^,]*,/,'')).includes(+ano))||l[0];if(c&&c.id!==carenagens.est.cor)carenagens.pinta(c.id)}
/* A original é vendida por unidade, cada lado é uma linha. Na paralela, a carenagem de dois lados só vem em par: uma linha e um preço para os dois */
const outroLado=it=>it.lado&&carenagens.itens.find(x=>x.id===it.id&&x.lado&&x.lado!==it.lado),emPar=it=>orc.tipo==='paralela'&&!PARALELA_POR_LADO.includes(it.id)&&carenagens.carenagem(it)&&!!outroLado(it);
const nomeNovo=it=>emPar(it)?it.nome+', par':it.nomeLado;
function poe(it){const id=carenagens.id;if(acha(id,it.chave))return;daMoto(id);const dados=x=>({chave:x.chave,peca:x.nomeLado,lado:x.lado||''}),outro=carenagens.carenagem(it)&&outroLado(it),i={moto:id,id:it.id,tipo:orc.tipo,toque:it.lado||'',...dados(it),pintada:!!it.cor};
  if(outro)Object.assign(i,{peca:it.nome,lado:emPar(it)?'par':it.lado,lados:{[it.lado]:dados(it),[outro.lado]:dados(outro)}});
  entra(i)}
/* Com peça nova, falta pedir o preço dela, mesmo num orçamento já pedido ou enviado */
function entra(i){orc.itens.push({...i,q:1,preco:''});delete orc.pedido;delete orc.enviado;guarda()}
/* Trocar o tipo na linha junta os dois lados no par, ou devolve o lado que foi tocado. O preço é outro, por isso fica em branco. Não fica peça repetida do mesmo tipo */
function trocaTipo(i,tipo){if(i.tipo===tipo)return;delete orc.pedido;delete orc.enviado;Object.assign(i,{tipo,preco:''});
  if(i.lados)i.lado=tipo==='paralela'&&!PARALELA_POR_LADO.includes(i.id)?'par':i.toque;
  const dele=partes(i).map(p=>p.chave);orc.itens=orc.itens.filter(x=>x===i||x.moto!==i.moto||x.tipo!==tipo||!partes(x).some(p=>dele.includes(p.chave)));guarda()}
/* O seletor fica na lista e na ficha da peça, e vale para as próximas que entrarem */
function seletor(pai){const g=cria('div',pai,null,'tipo');g.setAttribute('role','group');g.setAttribute('aria-label','Original ou paralela');
  for(const [v,texto] of [['original','Original'],['paralela','Paralela']]){const b=botao(g,texto,'',()=>{orc.tipo=v;guarda();lista();acao();marcas()});b.setAttribute('aria-pressed',orc.tipo===v)}}
/* Na paralela, os dois lados ocupam uma linha só da lista */
function lista(){const c=$('#tipo');c.replaceChildren();seletor(c);cria('p',c,orc.tipo==='paralela'?'As carenagens de dois lados entram em par.':'Cada lado entra separado.','fraco');
  for(const b of document.querySelectorAll('#lista [data-id]')){const it=peca(b.dataset.id);if(!it)continue;b.textContent=nomeNovo(it);b.nextElementSibling.setAttribute('aria-label','Colocar no orçamento: '+nomeNovo(it));b.parentNode.hidden=emPar(it)&&it.lado==='e'}
  for(const d of document.querySelectorAll('#lista details'))d.querySelector('summary span').textContent=plural(d.querySelectorAll('.linha:not([hidden])').length);
  conta()}
function tira(i){orc.itens.splice(orc.itens.indexOf(i),1);guarda()}
const peca=chave=>carenagens.itens.find(i=>i.chave===chave);
$('#lista').addEventListener('click',e=>{const b=e.target.closest('.mais');if(!b)return;const i=acha(carenagens.id,b.dataset.mais);if(i)tira(i);else poe(peca(b.dataset.mais));if(carenagens.est.sel)acao()});
/* ---------- Na ficha da peça ---------- */
let naFicha=null;
function acao(){const c=$('#ficha .orcar');if(!c||!naFicha)return;const {it,codigos,id}=naFicha,i=acha(id,it.chave);c.replaceChildren();seletor(c);
  if(i){const l=cria('p',c,null,'colocada');cria('strong',l,(i.lado==='par'?'O par está':'Está')+' no orçamento');botao(l,'Tirar','tira',()=>{tira(i);acao()});
    const perto=juntosDe(id,it.id).flatMap(j=>carenagens.itens.filter(x=>x.id===j&&(!x.lado||(it.lado?x.lado===it.lado:!emPar(x)||x.lado==='d')))).slice(0,3),par=!emPar(it)&&outroLado(it);
    const juntos=[par,...perto].filter(x=>x&&!acha(id,x.chave));
    if(juntos.length){cria('h3',c,'Confira também');const u=cria('div',c,null,'juntos');for(const j of juntos){const b=botao(u,nomeNovo(j),'',()=>{poe(j);acao()});b.setAttribute('aria-label','Colocar no orçamento: '+nomeNovo(j))}}}
  else botao(c,emPar(it)?'Colocar o par no orçamento':'Colocar no orçamento','principal',()=>{poe(it);acao()});
  if(it.lado&&!emPar(it))cria('p',c,'Direita e esquerda são de quem está sentado na moto.','fraco');
  const ano=orc.motos[id]?.ano,r=codigo(codigos,id,ano),l=linhas(codigos,id),motos=new Set(opcoes(id).map(o=>o.q)).size>1;
  if(r.cods||!l.length||ano){const o=opcoes(id).find(o=>o.v===ano),p=cria('p',c,null,'codigo');cria('span',p,'Código Honda'+(o?', '+o.texto:''));cria('b',p,r.cods||'Ainda não conferido')}
  else{const g=cria('dl',c,null,'codigos');cria('dt',g,'Código Honda');for(const x of l){const d=cria('dd',g);cria('span',d,(motos?nomeDe(x.q)+', ':'')+x.periodo+(x.freio?', '+FREIO[x.freio]:'')+(x.cor?', '+x.diz:'')+(x.versao?', '+soVersao(x):''));const b=cria('b',d);for(const k of x.cods)cria('i',b,k)}}
  if((r.cods||l.length&&!ano)&&deLoja(id))cria('p',c,'Código visto em loja. Confirme com o distribuidor.','fraco')}
document.addEventListener('ficha',({detail:{peca:it,codigos,moto}})=>{
  const a=+new URLSearchParams(location.search).get('ano'),o=a&&!orc.motos[moto.id]?.ano&&opcoes(moto.id).find(o=>o.ano===a);if(o)daMoto(moto.id).ano=o.v;
  $('#volta-pecas').hidden=!it;$('#tipo').hidden=!!it;naFicha=it&&{it,codigos,id:moto.id};lista();acao();
  /* Tocar numa peça da moto com o orçamento aberto leva para a ficha dela */
  if(aberto()&&it&&!daLinha)fecha();else if(aberto()&&naTela!==moto.id)tela();else marcas()});
/* Com o orçamento aberto, a cor escolhida embaixo da moto também é a do orçamento */
$('.barra').addEventListener('click',e=>{if(aberto()&&orc.motos[carenagens.id]&&e.target.closest('[data-cor]')){Object.assign(orc.motos[carenagens.id],{outra:false,cor:semAnos(modeloDe(carenagens.id).cores.find(c=>c.id===carenagens.est.cor).nome)});guarda();pinta()}});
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
function motoEscrita(o,id,semCor=''){const g=grupoDe(id);if(!g)return id;const a=opcoes(id).find(x=>x.v===o.motos[id]?.ano),nome=a&&!g.fora&&Object.keys(modeloDe(id).anos).length>1?nomeDe(a.q):g.nome;return [nome,a?a.ano:g.periodo,corDe(o,id)||(g.fora?'':semCor)].filter(Boolean).join(', ')}
const ADESIVO={com:'com adesivo',sem:'sem adesivo'},escolhas=i=>[i.tipo,ADESIVO[i.adesivo],i.nota].filter(Boolean).join(', ');
const quantos=i=>i.q+(i.q>1?' pares de ':' par de ');
const cheias=()=>porMoto(orc).map(([id,l])=>[id,l.filter(cheia)]).filter(([,l])=>l.length);
/* Ao distribuidor vão o código e o lado bem visível. Ao cliente vão os preços, sem código */
const vistoEmLoja=(id,l)=>deLoja(id)&&l.some(i=>doItem(i).cods);
function paraLoja(){let t='Olá! Preciso de preço e prazo:';
  for(const [id,l] of cheias()){t+='\n\n*'+motoEscrita(orc,id,'cor a confirmar')+'*'+(orc.motos[id]?.ano||!grupoDe(id)?'':'\n(ano a confirmar)')+(vistoEmLoja(id,l)?'\n(códigos vistos em loja, favor confirmar)':'');
    for(const i of l){const e=escolhas(i),{cods:c,par}=doItem(i),final=i.pintada&&!/Z[A-Z]$/.test(c||'')?' (final da cor a confirmar)':'',ref=i.tipo==='paralela'?' Honda de referência':'';t+='\n\n'+(i.lado==='par'?quantos(i)+i.peca+' (DIREITA e ESQUERDA)':i.q+'x '+(i.lado?nome(i).replace(/ \S+$/,x=>x.toUpperCase()):i.peca||'Peça'))+(e?', '+e:'');
      if(!i.avulsa)t+=(i.semCodigo?'':'\n')+(/* rolamento: a medida já está no nome */i.semCodigo?'':par?'Códigos'+ref+': direita '+par[0].cods+', esquerda '+par[1].cods+final:c?'Código'+ref+' '+c+final:'Código: não tenho, confirmar pela moto e ano')+(avisoDe(i)?'\nAtenção: '+avisoDe(i):'')+(pedeFreio(i)?'\nFreio da frente: '+({tambor:'a tambor',disco:'a disco'}[orc.motos[id]?.freio]||'a confirmar'):'')}}
  return t+'\n\nTem para pronta entrega?'}
function paraCliente(){let t='*Orçamento Radical Moto Peças*'+(orc.cliente?'\n'+orc.cliente:'');
  for(const [id,l] of cheias()){t+='\n\n*'+motoEscrita(orc,id)+'*';for(const i of l){const e=escolhas(i),v=valor(i.preco);t+='\n'+(i.lado==='par'?quantos(i)+i.peca:i.q+'x '+(nome(i)||'Peça'))+(e?', '+e:'')+': '+(v===null?'a confirmar':reais(v*i.q))}}
  return t+'\n'+(faltam(orc)?'':'\n*Total: '+reais(soma(orc))+'*')+(orc.prazo?'\nPrazo: '+orc.prazo:'')}
const zap=t=>'https://wa.me/?text='+encodeURIComponent(t);
let daLinha=false;
function mostra(i){if(!partes(i).length||i.moto!==carenagens.id)return;daLinha=true;const a=$('aside'),y=a.scrollTop;carenagens.escolhe(peca(partes(i)[0].chave),true);a.scrollTop=y;daLinha=false;marcas()}
/* Contorna as peças do orçamento aberto. Na ficha de uma peça que entra em par, contorna o outro lado */
function marcas(){const it=carenagens.est.sel;carenagens.marca(aberto()?orc.itens.filter(i=>i.moto===carenagens.id).flatMap(partes).map(p=>p.chave):it&&emPar(it)?[outroLado(it).chave]:[])}
/* A mesma peça cotada nos dois tipos soma duas vezes no total */
const repetida=()=>{const l=orc.itens.flatMap(i=>partes(i).map(p=>i.moto+p.chave));return new Set(l).size<l.length};
function pe(){const f=$('#orc-pe');if(!f)return;f.replaceChildren();if(!orc.itens.some(cheia))return;const n=faltam(orc),pronto=!n;
  const t=cria('p',f,null,'total');cria('span',t,pronto?'Total':n===orc.itens.filter(cheia).length?situacao(orc):n===1?'Falta 1 preço':'Faltam '+n+' preços');if(n<orc.itens.filter(cheia).length)cria('strong',t,reais(soma(orc)));
  if(repetida())cria('p',f,'Há peça em original e em paralela. Tire uma antes de enviar ao cliente.','fraco');
  const manda=(quem,texto)=>{const a=cria('a',f,texto);a.href=zap(quem==='loja'?paraLoja():paraCliente());a.target='_blank';a.rel='noopener';a.onclick=()=>{orc[quem==='loja'?'pedido':'enviado']=Date.now();guarda();setTimeout(pinta)};return a};
  const a=manda('loja','Pedir preço ao distribuidor'),b=manda('cliente',pronto?'Enviar ao cliente':'Enviar ao cliente sem todos os preços');(pronto?b:a).className='principal';if(pronto)f.append(a)}
const campo=(pai,nome,dica,valor,faz)=>{const l=cria('label',pai,null,'campo');cria('span',l,nome);const n=cria('input',l);n.value=valor||'';n.placeholder=dica;n.autocomplete='off';n.oninput=()=>{faz(n.value.trim());guarda();pe()};return n};
const escolher=(pai,nome,lista,valor,faz)=>{const e=cria('select',pai);e.setAttribute('aria-label',nome);for(const [v,texto] of lista)cria('option',e,texto).value=v;e.value=valor||'';e.classList.toggle('falta',!e.value);e.onchange=()=>{faz(e.value);guarda();pinta()};return e};
let detalhe=null,naTela='';
/* Uma linha do orçamento. Tocar no nome acende a peça na moto e abre os detalhes, que ficam recolhidos */
function linhaDe(i,pai){const r=cria('div',pai,null,'item');
  if(i.avulsa){const n=cria('input',r,null,'nome');n.value=i.peca;n.placeholder='Nome da peça';n.setAttribute('aria-label','Nome da peça');n.oninput=()=>{i.peca=n.value;guarda();pe()}}
  else{const n=botao(r,'','nome',()=>{detalhe=detalhe===i?null:i;mostra(i);pinta()});n.setAttribute('aria-expanded',detalhe===i);const k=doItem(i);cria('span',n,nome(i));const d=cria('small',n);if(k.par)k.par.forEach((c,x)=>cria('i',d,(x?'Esquerda ':'Direita ')+c.cods));cria('i',d,[k.par||i.semCodigo?'':k.cods||(k.ano?'Falta o ano':partes(i).some(p=>codigosDe(i.moto,i.id,p.lado).length)?'Não conferido para este ano':'Código não conferido'),ADESIVO[i.adesivo],i.nota].filter(Boolean).join(', '));
    for(const x of [avisoDe(i),pedeFreio(i)&&!k.cods&&FREIO[orc.motos[i.moto]?.freio]])if(x)cria('i',d,x[0].toUpperCase()+x.slice(1))}
  const p=cria('label',r,null,'preco');cria('span',p,'R$');const v=cria('input',p);v.inputMode='decimal';v.autocomplete='off';v.placeholder='preço';v.value=i.preco;v.setAttribute('aria-label','Preço de cada: '+nome(i));v.oninput=()=>{i.preco=v.value;guarda();pe()};v.onchange=()=>{const n=valor(v.value);if(n!==null){v.value=i.preco=n.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});guarda()}};
  const c=cria('div',r,null,'tipo');if(!i.avulsa&&i.moto)for(const [v,texto] of [['original','Original'],['paralela','Paralela']]){const b=botao(c,texto,'',()=>{detalhe=null;trocaTipo(i,v);pinta();marcas()});b.setAttribute('aria-pressed',i.tipo===v)}
  /* Com uma peça só, o − vira o botão de tirar */
  const q=cria('div',r,null,'quantos'),sai=()=>{tira(i);if(detalhe===i)detalhe=null;pinta();marcas()},muda=d=>{i.q+=d;guarda();mostraQ();pe()};
  const m=botao(q,'','',()=>i.q<2?sai():muda(-1)),o=cria('output',q);botao(q,'+','',()=>muda(1)).setAttribute('aria-label','Mais uma: '+nome(i));
  const mostraQ=()=>{o.textContent=i.q;m.textContent=i.q<2?'Tirar':'−';m.className=i.q<2?'tira':'';m.setAttribute('aria-label',(i.q<2?'Tirar ':'Menos uma: ')+nome(i))};mostraQ();
  if(detalhe===i){const d=cria('div',r,null,'detalhes');if(i.pintada)escolher(d,'Adesivo',[['','Com ou sem adesivo'],['com','Com adesivo'],['sem','Sem adesivo']],i.adesivo,x=>i.adesivo=x).classList.remove('falta');
    campo(d,'Observação','vai nas duas mensagens',i.nota,x=>i.nota=x)}}
const comFoco=()=>[...document.querySelectorAll('#orcamento :is(button,select,input,a)')];
function pinta(){const s=$('#orcamento'),y=$('aside').scrollTop,antes=document.activeElement,lugar=comFoco().indexOf(antes);naTela=carenagens.id;s.replaceChildren();
  campo(s,'Cliente','Nome do cliente',orc.cliente,x=>orc.cliente=x).parentNode.classList.add('cliente');
  if(!orc.itens.length){cria('p',s,'Nenhuma peça ainda. Toque na peça da moto, ou no + da lista.','vazio');botao(s,'Escolher as peças','principal',()=>grupoDe(carenagens.id)?.fora?location.href='../freios/index.html?moto='+carenagens.id:fecha())}
  for(const [id,l] of porMoto(orc)){const g=grupoDe(id),c=cria('div',s,null,'moto'),t=cria('div',c,null,'qual');
    if(g&&id!==carenagens.id)botao(t,g.nome,'abre',()=>vai(id));else cria('h3',t,g?g.nome:id);
    if(g){const m=daMoto(id);escolher(t,'Ano do modelo da '+g.nome,[['','Qual o ano?'],...opcoes(id).map(o=>[o.v,o.texto])],m.ano,x=>{m.ano=x;pintaMoto(id)});if(!g.fora)escolher(t,'Cor da '+g.nome,[['','Qual a cor?'],...cores(id).map(x=>[x,x]),['outra','Outra cor']],m.outra?'outra':m.cor,x=>{m.outra=x==='outra';m.cor=m.outra?'':x;pintaMoto(id)});
      if(l.some(pedeFreio)){const f=cria('div',c,null,'freio');cria('span',f,'Freio');escolher(f,'Freio da frente da '+g.nome,[['','Qual o freio?'],['tambor','A tambor'],['disco','A disco']],m.freio,x=>m.freio=x)}
      if(m.outra)campo(c,'Cor','Escreva a cor da moto',m.cor,x=>m.cor=x);
      if(!m.ano)cria('p',c,'É o ano do modelo, no documento da moto.','fraco')}
    for(const i of l)linhaDe(i,c);
    if(g)botao(c,'Outra peça, parafuso ou presilha','avulsa',()=>{entra({moto:id,avulsa:1,peca:''});pinta();const n=[...document.querySelectorAll('.item input.nome')].filter(x=>!x.value).pop();n?.focus()})}
  if(orc.itens.length){campo(s,'Prazo','opcional',orc.prazo,x=>orc.prazo=x);if(orc.itens.some(i=>i.pintada))cria('p',s,'Nas peças pintadas, o final do código depende da cor. O distribuidor confirma.','fraco aviso');
    for(const [id,l] of porMoto(orc))if(vistoEmLoja(id,l))cria('p',s,'Os códigos da '+grupoDe(id).nome+' foram vistos em loja, e o distribuidor confirma.','fraco aviso')}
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
  if(id&&grupoDe(id)&&!o.itens.some(i=>i.moto===carenagens.id))vai(id);else marcas()}
const aberto=()=>location.hash==='#orcamento';
const celular=matchMedia('(max-width:860px) and (min-height:481px),(max-width:559px)');
function tela(){const o=aberto(),era=document.body.classList.contains('orcando');$('#orcamento').hidden=!o;$('#painel-pecas').hidden=o;document.body.classList.toggle('orcando',o);$('#aba-orc').setAttribute('aria-pressed',o);$('#aba-pecas').setAttribute('aria-pressed',!o);
  if(o){pinta();if(carenagens.est.sel)carenagens.escolhe(null);pintaMoto(carenagens.id);marcas()}else{lista();acao();marcas()}$('aside').scrollTop=0;
  /* no celular a página toda rola: o orçamento abre do começo, com a moto em cima */
  if(o&&!era&&celular.matches)scrollTo(0,$('main').offsetTop)}
function fecha(){history.pushState(null,'',location.pathname+location.search);tela()}
/* sem location.hash=, que faria o navegador rolar até o meio do painel */
$('#aba-orc').onclick=()=>{if(!aberto()){history.pushState(null,'',location.pathname+location.search+'#orcamento');tela()}};$('#aba-pecas').onclick=()=>{if(aberto())fecha();else carenagens.escolhe(null)};
document.addEventListener('moto',e=>{if(window.carenagens&&aberto()&&motoFora(e.detail))pinta()});
addEventListener('hashchange',tela);addEventListener('popstate',tela);
/* carenagens.js vem depois deste arquivo: a primeira tela espera a moto */
addEventListener('DOMContentLoaded',()=>carenagens.pronta.then(()=>{tela();conta()}));
/* com a foto no lugar do 3D a tela fica pronta antes de a página acabar de carregar, e o navegador rola até o #orcamento: volta ao começo */
addEventListener('load',()=>setTimeout(()=>{if(!document.body.classList.contains('fora')||!aberto())return;$('aside').scrollTop=0;scrollTo(0,celular.matches?$('main').offsetTop:0)}));
})();
