/* As motos da área Freios e rodas. Cada uma tem uma pasta com modelo.js (o 3D) e pecas.js (peças, textos e medidas). carenagem = o id dela na área Carenagens. v e vp são escritos por ferramentas/junta.mjs. */
window.MOTOS_FREIOS=[
  {id:'bros160',nome:'Bros 160',anos:'2015 a 2021',carenagem:'bros160-2015',v:'684b22c2',vp:'a464a37a',vm:'8783e0e6'}];
/* A mesma ordem das Carenagens: linha (CG, Bros, Pop, Biz), cilindrada, versão e, dentro do modelo, do ano mais antigo ao mais novo. Moto nova entra sozinha no lugar */
window.freiosEmOrdem=()=>{const LINHAS=['CG','Bros','Pop','Biz'],VERSOES=['Titan','Fan','Start'],lugar=(lista,x)=>lista.includes(x)?lista.indexOf(x):lista.length,
  chave=m=>{const [linha,cc,versao]=m.nome.split(' ');return [lugar(LINHAS,linha),parseInt(cc),lugar(VERSOES,versao),parseInt(m.anos)]};
  return MOTOS_FREIOS.map(m=>[chave(m),m]).sort(([a],[b])=>{const i=a.findIndex((v,k)=>v!==b[k]);return i<0?0:a[i]-b[i]}).map(([,m])=>m)};
/* Os cartões com foto, na escolha da área e na janela Trocar moto. A foto sai de ferramentas/foto.mjs. raiz = caminho até a pasta freios; atual = a moto aberta */
window.cartoesDosFreios=(caixa,{raiz='',atual}={})=>{caixa.innerHTML=freiosEmOrdem().map(m=>`<a href="${raiz}index.html?moto=${m.id}"${m===atual?' aria-current="true"':''}><span class="foto"><img src="${raiz}fotos/${m.id}.webp" alt=""${atual?' loading="lazy"':''}></span><strong>${m.nome}</strong><small>${m.anos}${m===atual?'<i>Aberta agora</i>':''}</small></a>`).join('')};
