/* Moto completa: nome e localização de cada peça, mudados neste aparelho (../edicoes.js guarda).
   Troca p.nome pelo nome da pessoa antes de completa.js montar a tela: lista, busca, etiqueta e Desmontar leem p.nome.
   As localizações de cada moto ficam em <moto>/locais.js. */
(()=>{
'use strict';
const D=window.COMPLETA,E=window.EDICOES,mesmas=D.mesmas||{},$=s=>document.querySelector(s);
const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const x=p=>({id:mesmas[p.id]||p.id,original:p.original}),aplica=()=>{for(const p of D.pecas)p.nome=E.nome(x(p))};
for(const p of D.pecas)p.original=p.nome;
/* o que foi mudado antes de uma peça ser separada em dois lados passa para os dois */
{const ids=new Set(D.pecas.map(p=>p.id)),antigas=new Set();for(const p of D.pecas){const v={id:p.id.replace(/_[de]$/,''),original:''};if(ids.has(v.id)||!E.mudou(v))continue;const n=E.nome(v);
  if(!E.mudou(x(p)))E.salva(x(p),n?n+(p.original.match(/, lado (direito|esquerdo)$/)||[''])[0]:p.original,E.local(v));antigas.add(v.id)}for(const id of antigas)E.volta({id})}
aplica();
const NOTA='Os nomes e as localizações que você mudar ficam guardados só neste aparelho. Salve uma cópia para não perder ou para levar para outro aparelho.';
let aberta=null,nota='';
window.NOMES={
  local:p=>E.local(x(p)),
  // o que a busca acha além do nome da pessoa
  busca:p=>(p.nome!==p.original?p.original+' ':'')+E.local(x(p)),
  // o começo da ficha: nome, outros nomes e localização, ou o formulário
  cabeca(p){const l=E.local(x(p)),mudou=p.nome!==p.original;if(aberta&&aberta!==p.id)aberta=null;
    if(aberta)return `<form class="ed-form" data-peca-ed="${esc(p.id)}"><label>Nome da peça<input name="nome" maxlength="90" autocomplete="off" value="${esc(p.nome)}" placeholder="${esc(p.original)}"></label><label>Localização<input name="local" maxlength="60" autocomplete="off" autocapitalize="characters" value="${esc(l)}" placeholder="Em branco"></label><p class="ed-erro" role="alert" hidden>O navegador não deixou guardar. Saia da navegação privada e tente de novo.</p><div class="ed-botoes"><button type="submit" class="principal">Salvar</button><button type="button" data-ed="cancela">Cancelar</button>${E.mudou(x(p))?'<button type="button" data-ed="volta">Voltar ao original</button>':''}</div></form>`;
    return `<h2>${esc(p.nome)}</h2>${mudou||p.outros?`<p class="outros">${[mudou&&'Nome da Honda: '+esc(p.original),p.outros&&'Também: '+esc(p.outros)].filter(Boolean).join('<br>')}</p>`:''}<div class="ed-local"><span>Localização</span><strong${l?'':' class="vazio"'}>${esc(l)||'Em branco'}</strong><button type="button" data-ed="abre" data-peca-ed="${esc(p.id)}" aria-label="Editar nome e localização">Editar</button></div>`},
  copias:()=>`<div class="ed-copias"><p role="status">${esc(nota||NOTA)}</p><div class="ed-botoes"><button type="button" data-ed="copia">Salvar cópia</button><button type="button" data-ed="arquivo">Abrir cópia</button></div><input type="file" accept=".json,application/json" hidden></div>`,
  liga(painel,refaz){
    const peca=()=>D.pecas.find(p=>p.id===aberta),fecha=()=>{aberta=null;aplica();refaz();$('[data-ed=abre]')?.focus()},guarda=ok=>{if(ok)fecha();else painel.querySelector('.ed-erro').hidden=false};
    painel.addEventListener('submit',e=>{const f=e.target.closest('.ed-form');if(!f)return;e.preventDefault();guarda(E.salva(x(peca()),f.elements.nome.value,f.elements.local.value))});
    painel.addEventListener('click',e=>{const b=e.target.closest('[data-ed]');if(!b)return;const q=b.dataset.ed;
      if(q==='abre'){aberta=b.dataset.pecaEd;refaz();painel.querySelector('.ed-form [name=local]').focus()}
      else if(q==='cancela')fecha();
      else if(q==='volta')guarda(E.volta(x(peca())));
      else if(q==='arquivo')painel.querySelector('.ed-copias input').click();
      else if(q==='copia'){const a=document.createElement('a'),u=URL.createObjectURL(new Blob([E.copia()],{type:'application/json'}));a.href=u;a.download='nomes-e-localizacoes.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1e4)}});
    painel.addEventListener('change',async e=>{if(!e.target.matches('.ed-copias input'))return;const f=e.target.files[0];if(!f)return;
      try{const n=E.abre(await f.text());nota='Pronto: '+n+(n===1?' peça atualizada':' peças atualizadas')+' neste aparelho.'}catch(erro){nota='Não consegui abrir esse arquivo. Escolha o nomes-e-localizacoes.json que este site salvou.'}
      aplica();refaz()});
  }};
})();
