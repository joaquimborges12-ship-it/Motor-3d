/* Fila de anos e botão de voltar do celular, na área Carenagens. Vem antes de carenagens.js para ouvir o primeiro aviso "ficha". */
(()=>{'use strict';
const anos=document.querySelector('#anos'),volta=document.querySelector('#volta-topo'),celular=matchMedia('(max-width:860px)');
/* De que lado ainda há anos escondidos */
function bordas(){const resta=anos.scrollWidth-anos.clientWidth;anos.classList.toggle('antes',anos.scrollLeft>2);anos.classList.toggle('depois',anos.scrollLeft<resta-2)}
function centra(){const b=anos.querySelector('[aria-pressed=true]');if(b){const r=b.getBoundingClientRect(),c=anos.getBoundingClientRect();anos.scrollLeft+=r.left+r.width/2-c.left-c.width/2}bordas()}
anos.addEventListener('scroll',bordas,{passive:true});new MutationObserver(centra).observe(anos,{childList:true});new ResizeObserver(centra).observe(anos);
/* A linha de voltar aparece com a peça escolhida. A página acompanha os 44 px, para a moto não sair de baixo do dedo */
volta.onclick=()=>carenagens.escolhe(null);
/* O nome da moto e o ano são o botão de troca. No celular, nome comprido fica sem o ano, que já aparece logo embaixo */
const nome=document.querySelector('#nome-moto'),trocar=document.querySelector('.trocar');
document.addEventListener('ficha',()=>{const t=nome.textContent;trocar.textContent=celular.matches&&t.length>16?t.replace(/, \d+$/,''):t;trocar.setAttribute('aria-label','Trocar moto, agora '+nome.textContent)});
document.addEventListener('ficha',e=>{const some=!e.detail.peca;if(volta.hidden===some)return;volta.hidden=some;if(celular.matches)scrollBy(0,some?-44:44)});
})();
