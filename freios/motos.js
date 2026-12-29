/* As motos da área Freios e rodas. Cada uma tem uma pasta com modelo.js (o 3D) e pecas.js (peças, textos e medidas). carenagem = o id dela na área Carenagens; sem isso, a moto só existe aqui. previa:1 = ainda em conferência: abre só em localhost e não aparece na escolha. v e vp são escritos por ferramentas/junta.mjs. */
window.MOTOS_FREIOS=[
  {id:'cg150-titan-2004',nome:'CG 150 Titan',versao:'ESD',anos:'2004 a 2010',previa:1,v:'df611c47',vp:'a1bbaba4',vm:'ac5540c7'},
  {id:'cg150-titan-2004-ks',nome:'CG 150 Titan',versao:'KS e ES',anos:'2004 a 2010',previa:1,v:'248a56e9',vp:'86727281'},
  {id:'cg150-titan-2011',nome:'CG 150 Titan',anos:'2011 a 2014',v:'db8c201b',vp:'2c5e968e',vm:'90acd185'},
  {id:'cg150-titan-2015',nome:'CG 150 Titan',anos:'2015',v:'39192840',vp:'13067086',vm:'5166b60b'},
  {id:'cg160-titan-2016',nome:'CG 160 Titan',anos:'2016 a 2021',carenagem:'cg160-titan-2016',v:'48422e7a',vp:'8e896b22',vm:'02dad9f0'},
  {id:'cg160-titan-2022',nome:'CG 160 Titan',anos:'2022 a 2024',carenagem:'cg160-titan-2022',v:'4595c1c1',vp:'1726fc1c',vm:'71b608b2'},
  {id:'cg160-titan-2025',nome:'CG 160 Titan',anos:'2025 e 2026',carenagem:'cg160-titan-2025',v:'664a1ded',vp:'7a9f6fdd',vm:'76eebb57'},
  {id:'pop110-2016',nome:'Pop 110i',anos:'2016 a 2025',carenagem:'pop110-2016',v:'4fb4973e',vp:'f3b3a6e7'},
  {id:'pop100-2013',nome:'Pop 100',anos:'2013 a 2015',carenagem:'pop100-2013',v:'b9a71cc5',vp:'2cd40850'},
  {id:'pop100-2007',nome:'Pop 100',anos:'2007 a 2012',carenagem:'pop100-2007',v:'427023ee',vp:'d67c4a6d'},
  {id:'bros160',nome:'Bros 160',anos:'2015 a 2021',carenagem:'bros160-2015',v:'90834264',vp:'767f4d8f',vm:'8783e0e6'}];
/* a que ainda está em conferência só abre no computador de quem programa */
if(location.hostname!=='localhost')MOTOS_FREIOS=MOTOS_FREIOS.filter(m=>!m.previa);
/* A mesma ordem das Carenagens: linha (CG, Bros, Pop, Biz), cilindrada, versão e, dentro do modelo, do ano mais antigo ao mais novo. Moto nova entra sozinha no lugar */
window.freiosEmOrdem=()=>{const LINHAS=['CG','Bros','Pop','Biz'],VERSOES=['Titan','Fan','Start'],lugar=(lista,x)=>lista.includes(x)?lista.indexOf(x):lista.length,
  chave=m=>{const [linha,cc,versao]=m.nome.split(' ');return [lugar(LINHAS,linha),parseInt(cc),lugar(VERSOES,versao),parseInt(m.anos)]};
  return MOTOS_FREIOS.map(m=>[chave(m),m]).sort(([a],[b])=>{const i=a.findIndex((v,k)=>v!==b[k]);return i<0?0:a[i]-b[i]}).map(([,m])=>m)};
/* versao = quando duas motos têm o mesmo nome e os mesmos anos, e muda o freio */
window.nomeDosFreios=m=>m.nome+(m.versao?' '+m.versao:'');
/* Os cartões com foto, na escolha da área e na janela Trocar moto. A foto sai de ferramentas/foto.mjs. raiz = caminho até a pasta freios; atual = a moto aberta */
window.cartoesDosFreios=(caixa,{raiz='',atual}={})=>{caixa.innerHTML=freiosEmOrdem().map(m=>`<a href="${raiz}index.html?moto=${m.id}"${m===atual?' aria-current="true"':''}><span class="foto"><img src="${raiz}fotos/${m.id}.webp" alt=""${atual?' loading="lazy"':''}></span><strong>${m.nome}</strong><small>${m.anos}${m.versao?', '+m.versao:''}${m===atual?'<i>Aberta agora</i>':''}</small></a>`).join('')};
