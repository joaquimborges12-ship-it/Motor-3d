/* Barra de cima, janela "Trocar moto" e botão de voltar do celular, na área Carenagens. Vem antes de carenagens.js para ouvir os primeiros avisos. */
(()=>{'use strict';
const $=s=>document.querySelector(s),celular=matchMedia('(max-width:860px)');
/* O nome da moto, com o período, é o botão de troca. No celular o período fica embaixo do nome */
const trocar=$('.trocar'),janela=$('#troca');let atual='';
document.addEventListener('moto',({detail:id})=>{const g=GRUPOS_BROS.find(g=>g.id===id),t=g.nome+', '+g.periodo,nome=document.createElement('span'),vir=document.createElement('i'),anos=document.createElement('small');
  atual=id;$('#nome-moto').textContent=t;document.title='Carenagens da '+t;vir.textContent=', ';anos.textContent=g.periodo;nome.append(g.nome,vir,anos);trocar.replaceChildren(nome);trocar.setAttribute('aria-label','Trocar moto, agora '+t)});
const outraAba=e=>e.ctrlKey||e.metaKey||e.shiftKey;
const abreJanela=(titulo,opcoes)=>{$('#troca-titulo').textContent=titulo;cartoesDeMotos(janela.querySelector('.familias'),opcoes);janela.showModal();janela.querySelector('.familias').scrollTop=0;janela.querySelector('[aria-current]')?.scrollIntoView({block:'nearest'})};
trocar.onclick=e=>{if(outraAba(e))return;e.preventDefault();abreJanela('Trocar moto',{atual})};
/* "Comparar com outra moto", na ficha da moto: a mesma janela, com a família dela primeiro, leva para comparar.html */
$('#ficha').addEventListener('click',e=>{if(!e.target.closest('.comparar')||outraAba(e))return;e.preventDefault();const a=carenagens.id;abreJanela('Comparar com qual moto?',{sem:a,marca:a,antes:a,endereco:id=>`comparar.html?a=${a}&b=${id}`})});
$('#troca-fecha').onclick=()=>janela.close();
janela.onclick=e=>{const a=e.target.closest('a');if(e.target===janela)janela.close();else if(a?.getAttribute('href').startsWith('comparar'))janela.close();else if(a&&!outraAba(e)){e.preventDefault();janela.close();if(a.dataset.moto===carenagens.id&&a.dataset.moto===atual)return;history.pushState(null,'','?moto='+a.dataset.moto);carenagens.troca(a.dataset.moto)}};
/* A linha de voltar aparece com a peça escolhida. A página acompanha os 44 px, para a moto não sair de baixo do dedo */
const volta=$('#volta-topo');volta.onclick=()=>carenagens.escolhe(null);
document.addEventListener('ficha',e=>{const some=!e.detail.peca;if(volta.hidden===some)return;volta.hidden=some;if(celular.matches)scrollBy(0,some?-44:44)});
})();
