/* Tela "Revisão por km": digita a quilometragem e vê o que trocar, limpar e verificar.
   As tabelas ficam em textos-revisao.js. Entra no site pelo encaixe "Telas a mais" do app.js.
   Endereço: #revisao, #revisao/12000 ou #revisao/12000/2011-disco (km e versão da moto) */
(window.TELAS_EXTRA=window.TELAS_EXTRA||[]).push({id:'revisao',cria(app){
'use strict';
const {MOTO,ITENS,cria}=app,R=window.REVISAO[MOTO.id],NOMES=window.REV_ITENS,NUM=window.DIAG_NUM[MOTO.id],MAX=999999;
const E={km:null,marco:0,versao:R.opcoes.map(o=>o.l[0][0])};
const mil=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'.'),serve=so=>!so||so.split(' ').some(v=>E.versao.includes(v));
// 'oleo/2011' vale mais que 'oleo'.
const daVersao=(l,k)=>{const v=E.versao.find(v=>k+'/'+v in l);return l[v?k+'/'+v:k]};
const servicos=(window.PASSOS?window.PASSOS.servicos:[]).map(s=>s.id);

/* ---------- As contas ---------- */
// As revisões são aos 1.000 km e depois a cada passo da tabela.
const maisPerto=km=>{const m=Math.round(km/R.passo)*R.passo;return km<(1000+R.passo)/2?1000:Math.max(R.passo,Math.min(m,ultima))},ultima=Math.floor(MAX/R.passo)*R.passo;
const depois=m=>m===1000?R.passo:m+R.passo,antes=m=>m===R.passo?1000:m-R.passo;
const vence=(l,m)=>serve(l[4])&&(m===1000?!!l[3]:m%l[2]===0);
function daRevisao(m){const l=R.tabela.filter(x=>vence(x,m));return l.filter(x=>!['limpar','verificar'].includes(x[1])||!l.some(y=>y[0]===x[0]&&y[1]==='trocar'))}
// Trocas e limpezas que não são desta revisão, com o km em que venceram pela última vez.
const jaVencidas=m=>R.tabela.filter(x=>serve(x[4])&&['trocar','limpar','lubrificar'].includes(x[1])&&m>=x[2]&&m%x[2]!==0).map(x=>({x,km:Math.floor(m/x[2])*x[2]}));

/* ---------- Painel ---------- */
const painel=cria('div');painel.id='painel-revisao';
const botao=(pai,t,clique,cl)=>{const b=cria('button',pai,t,cl);b.type='button';b.onclick=clique;return b};
cria('h2',painel,'Revisão por km');
const form=cria('form',painel,null,'r-form'),rotulo=cria('label',form,'Quantos km a moto tem?'),caixa=cria('div',form,null,'r-campo');
rotulo.htmlFor='r-km';const campo=cria('input',caixa);Object.assign(campo,{id:'r-km',type:'text',inputMode:'numeric',autocomplete:'off',placeholder:'12.000',maxLength:7});cria('span',caixa,'km');
const ver=cria('button',caixa,'Ver a revisão','principal');ver.type='submit';
const opcoes=cria('div',painel,null,'r-opcoes'),saida=cria('div',painel,null,'r-saida');
campo.oninput=()=>{const fim=campo.value.length-campo.selectionStart,n=campo.value.replace(/\D/g,'').slice(0,6);campo.value=n?mil(+n):'';const p=Math.max(0,campo.value.length-fim);campo.setSelectionRange(p,p)};
form.onsubmit=e=>{e.preventDefault();const n=campo.value.replace(/\D/g,'');if(!n){campo.focus();return}E.km=+n;E.marco=maisPerto(E.km);campo.blur();refaz();titulo()};
function titulo(){const h=saida.querySelector('h3');if(h){h.tabIndex=-1;h.focus({preventScroll:true});h.scrollIntoView({block:'nearest'})}}
function mostraOpcoes(){opcoes.replaceChildren();R.opcoes.forEach((o,i)=>{const g=cria('div',opcoes,null,'r-opcao');g.setAttribute('role','group');g.setAttribute('aria-label',o.n);cria('span',g,o.n);const l=cria('div',g);
  for(const [id,n] of o.l){const b=botao(l,n,()=>{E.versao[i]=id;refaz();opcoes.children[i].querySelector('[aria-pressed=true]').focus({preventScroll:true})});b.setAttribute('aria-pressed',E.versao[i]===id)}})}

const GRUPOS=[['Trocar',['trocar']],['Limpar e lubrificar',['limpar','lubrificar']],['Verificar e ajustar',['verificar','ajustar']]];
const PADRAO={trocar:'Trocar',limpar:'Limpar',lubrificar:'Lubrificar',verificar:'Verificar',ajustar:'Ajustar'};
function linha(pai,x){const [k,faz,km]=x,i=NOMES[k],li=cria('li',pai),t=cria('div',li,null,'r-texto');cria('strong',t,i.n);
  const padrao=['verificar','ajustar'].includes(faz)&&km===R.passo;   // só diz o intervalo do que não se verifica em toda revisão
  cria('span',t,(i[faz]||PADRAO[faz])+(padrao?'':'. A cada '+mil(km)+' km')+'.');
  const m=faz!=='limpar'&&faz!=='lubrificar'&&daVersao(R.medidas,k);if(m)cria('b',t,m.replace(/\{(\w+)\}/g,(_,q)=>NUM[q]).replace('± ','±\u00a0').replace(/^./,c=>c.toUpperCase()));
  const o=R.notas[k+':'+faz]??daVersao(R.notas,k)??i.o;if(o)cria('small',t,o);
  const peca=i.peca&&ITENS.find(y=>y.ids.split(' ').includes(i.peca)),ser=i.servico&&servicos.includes(i.servico);
  if(peca||ser){const a=cria('div',li,null,'r-links');if(ser){const l=cria('a',a,'Passo a passo');l.href='#passo/'+i.servico}if(peca)botao(a,'Ver a peça',()=>app.abrePeca(peca))}}
function revisao(){const m=E.marco,l=daRevisao(m);
  const topo=cria('div',saida,null,'r-topo'),v=botao(topo,'Anterior',()=>{E.marco=antes(m);refaz();titulo()}),h=cria('h3',topo,'Revisão de '+mil(m)+' km'),p=botao(topo,'Próxima',()=>{E.marco=depois(m);refaz();titulo()});
  v.disabled=m===1000;p.disabled=m>=ultima;h.setAttribute('aria-live','polite');
  const d=m-E.km;cria('p',saida,!d?'É a revisão deste km.':d>0?'Faltam '+mil(d)+' km para esta revisão.':'A moto passou '+mil(-d)+' km desta revisão.','r-falta');
  const velhas=jaVencidas(m),grade=cria('div',saida,null,'r-grade'),esq=cria('div',grade);
  const poe=([n,fazer])=>{const q=l.filter(x=>fazer.includes(x[1]));if(!q.length)return;const s=cria('section',fazer[0]==='verificar'?grade:esq,null,'r-grupo r-'+fazer[0]);const t=cria('h4',s,n);cria('i',t,q.length);const u=cria('ul',s);for(const x of q)linha(u,x)};
  poe(GRUPOS[0]);poe(GRUPOS[1]);
  if(velhas.length){const s=cria('section',esq,null,'r-velhas');cria('h4',s,'Pergunte se já foi feito');cria('p',s,'Não é desta revisão, mas já venceu antes. Se ninguém fez, faça agora.');const u=cria('ul',s);
    for(const {x,km} of velhas){const li=cria('li',u);cria('strong',li,PADRAO[x[1]]+': '+NOMES[x[0]].n.replace(/^./,c=>c.toLowerCase()));cria('span',li,'venceu aos '+mil(km)+' km')}}
  poe(GRUPOS[2]);
  const s=cria('section',saida,null,'r-sempre');cria('h4',s,'Fora da revisão');const u=cria('ul',s);for(const x of R.sempre)if(typeof x==='string'||serve(x[1]))cria('li',u,typeof x==='string'?x:x[0]);
  const f=typeof R.fonte==='string'?R.fonte:R.fonte[E.versao[0]];cria('p',saida,'Fonte: tabela de manutenção do manual de serviço da '+MOTO.nome+', '+f+'. Acima do último km da tabela, os intervalos se repetem.','nota')}
function desenha(){mostraOpcoes();saida.replaceChildren();campo.value=E.km==null?'':mil(E.km);if(E.km!=null)revisao();
  else cria('p',saida,'Digite o km do painel. Aparece a revisão mais perto, com o que trocar, limpar e verificar.','r-falta')}
const refaz=()=>{desenha();app.refaz()};   // o app.js guarda o km no endereço
desenha();

return{painel,semMotor:()=>true,
  // Na volta de outra tela, o endereço traz o km e a versão.
  abre(resto){const [km,v]=resto.split('/'),n=/^\d{1,6}$/.test(km)?+km:null;if(n!==E.km||n===null){E.km=n;E.marco=n===null?0:maisPerto(n)}
    const l=(v||'').split('-');R.opcoes.forEach((o,i)=>{if(o.l.some(x=>x[0]===l[i]))E.versao[i]=l[i]});desenha()},
  sub:()=>E.km==null?'':E.km+(E.versao.length?'/'+E.versao.join('-'):''),
  _:{E,daRevisao,jaVencidas,maisPerto}}}});
