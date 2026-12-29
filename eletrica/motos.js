/* As motos da área Elétrica. Cada uma tem uma pasta com modelo.js (o 3D) e dados.js (textos, fios e testes). v e vd são escritos por ferramentas/junta.mjs. */
/* Na janela Trocar moto: curto é o nome quando ele se repete, tipo diz o que muda; cor e pintada são da foto (ferramentas/foto.mjs), nas cores da área Carenagens. */
window.MOTOS_ELETRICA=[
  {id:'fan2008',nome:'CG 125 Fan',anos:'2006 a 2008',cor:'#6b7175',pintada:'tanque',preta:'paralama_dianteiro rabeta_d rabeta_e tampa_lateral_d tampa_lateral_e tampa_ponta_d tampa_ponta_e tampa_baixo_d tampa_baixo_e',v:'8ebae8c8',vd:'4f539ce3'},
  {id:'fan2009',nome:'CG 125 Fan ES',anos:'2009 a 2011',cor:'#1b2fc4',pintada:'tanque rabeta_d rabeta_e rabeta_central',preta:'paralama_dianteiro tampa_lateral_d tampa_lateral_e tampa_ponta_d tampa_ponta_e tampa_baixo_d tampa_baixo_e',v:'63457bad',vd:'9790d692'},
  {id:'pop110',nome:'Pop 110i',anos:'2016 a 2024',cor:'#c1121c',pintada:'lateral_d lateral_e paralama_dianteiro',v:'36047afe',vd:'6b6f2ef4'},
  {id:'biz125',nome:'Biz 125 ES',anos:'2009 e 2010',cor:'#c1121c',pintada:'escudo tampa_lateral_d tampa_lateral_e rabeta paralama_dianteiro capa_farol_es capa_tras',v:'d7fa58d3',vd:'cc3ad7c6'},
  {id:'bros150carb',nome:'Bros 150 ESD carburador',curto:'Bros 150 ESD',anos:'2003 a 2005',tipo:'Carburador',cor:'#c1121c',pintada:'aba_d aba_e bico paralama_dianteiro rabeta tampa_lateral_d tampa_lateral_e',v:'9dccf5dc',vd:'d574cb88'},
  {id:'bros150',nome:'Bros 150 ESD',anos:'2009 e 2010',tipo:'Injeção eletrônica',cor:'#f0b400',pintada:'aba_d aba_e bico paralama_dianteiro',v:'c1681241',vd:'d2ff2abf'},
  {id:'bros160',nome:'Bros 160 CBS',anos:'2025',cor:'#3b4248',pintada:'tanque cobertura_tanque_d cobertura_tanque_e cobertura_central bico paralama_dianteiro tampa_dianteira_d tampa_dianteira_e aba_d aba_e',v:'7a8516d9',vd:'64627167'}];
/* A mesma ordem das Carenagens: linha (CG, Bros, Pop, Biz), cilindrada, versão e, dentro do modelo, do ano mais antigo ao mais novo. Moto nova entra sozinha no lugar */
window.eletricasEmOrdem=()=>{const LINHAS=['CG','Bros','Pop','Biz'],VERSOES=['Titan','Fan','Start'],lugar=(lista,x)=>lista.includes(x)?lista.indexOf(x):lista.length,
  chave=m=>{const [linha,cc,versao]=m.nome.split(' ');return [lugar(LINHAS,linha),parseInt(cc),lugar(VERSOES,versao),parseInt(m.anos)]};
  return MOTOS_ELETRICA.map(m=>[chave(m),m]).sort(([a],[b])=>{const i=a.findIndex((v,k)=>v!==b[k]);return i<0?0:a[i]-b[i]}).map(([,m])=>m)};
/* Os cartões com foto, na escolha da área (index.html do site) e na janela Trocar moto. raiz = caminho até a pasta eletrica; atual = a moto aberta */
window.cartoesDaEletrica=(caixa,{raiz='',atual})=>{const lista=eletricasEmOrdem();
  /* com dez motos ou mais, separadas por modelo, como em Freios e rodas (../escolha.js) */
  if(lista.length>=10){const modelo=m=>/^Pop /.test(m.nome)?'Pop':m.nome.split(' ').slice(0,/^CG /.test(m.nome)?3:2).join(' ');return escolhaPorModelo(caixa,{lista,modelo,atual,quadro:m=>[m.anos,[m.nome===modelo(m)?'':modelo(m)==='Pop'?m.nome:(m.curto||m.nome).slice(modelo(m).length+1),m.tipo].filter(Boolean).join(', ')],endereco:m=>raiz+'index.html?moto='+m.id,foto:m=>raiz+'fotos/'+m.id+'.webp'})}
  caixa.innerHTML=eletricasEmOrdem().map(m=>`<a href="${raiz}index.html?moto=${m.id}"${m===atual?' aria-current="true"':''}><span class="foto"><img src="${raiz}fotos/${m.id}.webp" alt=""${atual?' loading="lazy"':''}></span><strong>${m.curto||m.nome}</strong><small>${m.tipo?`<b>${m.tipo}</b>`:''}${m.anos}${m===atual?'<i>Aberta agora</i>':''}</small></a>`).join('')};
