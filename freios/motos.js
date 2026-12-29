/* As motos da área Freios e rodas. Cada uma tem uma pasta com modelo.js (o 3D) e pecas.js (peças, textos e medidas). carenagem = o id dela na área Carenagens. v e vp são escritos por ferramentas/junta.mjs. */
window.MOTOS_FREIOS=[
  {id:'bros160',nome:'Bros 160',anos:'2015 a 2021',carenagem:'bros160-2015',v:'684b22c2',vp:'cbed0ef4',vm:'8783e0e6'}];
/* Os cartões com foto, na escolha da área. A foto sai de ferramentas/foto.mjs */
window.cartoesDosFreios=(caixa,{raiz=''})=>{caixa.innerHTML=MOTOS_FREIOS.map(m=>`<a href="${raiz}index.html?moto=${m.id}"><span class="foto"><img src="${raiz}fotos/${m.id}.webp" alt=""></span><strong>${m.nome}</strong><small>${m.anos}</small></a>`).join('')};
