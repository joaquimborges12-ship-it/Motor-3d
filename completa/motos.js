'use strict';
/* As motos da área Moto completa: os cartões da tela "Qual é a moto?" (index.html do site, ?area=completa) e os da janela Trocar moto. id = a pasta e o ?moto= do endereço. A foto sai de ferramentas/foto.mjs. */
window.MOTOS_COMPLETA=[
  {id:'bros160-2015',nome:'Bros 160',anos:'2015 a 2017',versao:'ESDD'},
  {id:'pop110-2024',nome:'Pop 110i',anos:'2024'}];
/* raiz = caminho até a pasta completa; atual = o id da moto aberta, só na janela */
window.cartoesCompletos=(caixa,{raiz='',atual}={})=>{caixa.replaceChildren();const q=document.createElement('div');q.className='linhas';
  for(const m of MOTOS_COMPLETA){const a=document.createElement('a'),f=document.createElement('span'),i=document.createElement('img'),t=document.createElement('strong'),s=document.createElement('small');
    f.className='foto';i.alt='';i.src=raiz+'fotos/'+m.id+'.webp';f.append(i);t.textContent=m.nome;s.textContent=m.anos+(m.versao?', '+m.versao:'');a.href=raiz+'index.html?moto='+m.id;a.append(f,t,s);
    if(m.id===atual){a.setAttribute('aria-current','true');const g=document.createElement('small');g.className='aberta';g.textContent='Aberta agora';a.append(g);a.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();a.closest('dialog')?.close()}}
    q.append(a)}
  caixa.append(q)};
