/* As motos da área Freios e rodas. Cada uma tem uma pasta com modelo.js (o 3D) e pecas.js (peças, textos e medidas). carenagem = o id dela na área Carenagens; sem isso, a moto só existe aqui. previa:1 = ainda em conferência: abre só em localhost e não aparece na escolha. v e vp são escritos por ferramentas/junta.mjs. */
window.MOTOS_FREIOS=[
  {id:'cg125-titan-2000',nome:'CG 125 Titan',versao:'ES',frente:'disco',anos:'2000 a 2004',v:'4e60a69d',vp:'74768c77',vm:'685f6e39'},
  {id:'cg125-titan-2000-ks',nome:'CG 125 Titan',versao:'KS',frente:'tambor',anos:'2000 a 2004',v:'6cece30b',vp:'dff66179'},
  {id:'cg150-titan-2004',nome:'CG 150 Titan',versao:'ESD',frente:'disco',anos:'2004 a 2010',v:'242b5729',vp:'8bdd629b',vm:'ac5540c7'},
  {id:'cg150-titan-2004-ks',nome:'CG 150 Titan',versao:'KS e ES',frente:'tambor',anos:'2004 a 2010',v:'f8851cf3',vp:'d46cc3ee'},
  {id:'cg150-titan-2011',nome:'CG 150 Titan',anos:'2011 a 2014',v:'4e35bf6b',vp:'c7fd46c3',vm:'90acd185'},
  {id:'cg150-titan-2015',nome:'CG 150 Titan',anos:'2015',v:'cda41c52',vp:'fb2591f6',vm:'5166b60b'},
  {id:'cg160-titan-2016',nome:'CG 160 Titan',anos:'2016 a 2021',carenagem:'cg160-titan-2016',v:'07bd4fcd',vp:'c6f69fc2',vm:'02dad9f0'},
  {id:'cg160-titan-2022',nome:'CG 160 Titan',anos:'2022 a 2024',carenagem:'cg160-titan-2022',v:'857c6880',vp:'bf94613a',vm:'71b608b2'},
  {id:'cg160-titan-2025',nome:'CG 160 Titan',anos:'2025 e 2026',carenagem:'cg160-titan-2025',v:'7fe9c129',vp:'e945c883',vm:'76eebb57'},
  {id:'biz125-2006-ks',nome:'Biz 125',versao:'KS e ES',frente:'tambor',anos:'2006 a 2010',carenagem:'biz125-2006',previa:1,v:'3c3340a2',vp:'ea0f7c5a'},
  {id:'biz125-2006',nome:'Biz 125',versao:'+',frente:'disco',anos:'2006 a 2010',carenagem:'biz125-2006',previa:1,v:'7100fe3f',vp:'1856f102',vm:'d0801173'},
  {id:'biz125-2011-ks',nome:'Biz 125',versao:'KS e ES',frente:'tambor',anos:'2011 a 2015',carenagem:'biz125-2011',previa:1,v:'674ac6c9',vp:'4a47f5ec'},
  {id:'biz125-2011',nome:'Biz 125',versao:'EX',frente:'disco',anos:'2011 a 2017',carenagem:'biz125-2011',previa:1,v:'be7f53f7',vp:'00ad2de6',vm:'35157b57'},
  {id:'biz125-2018',nome:'Biz 125',frente:'disco',anos:'2018 a 2024',carenagem:'biz125-2018',previa:1,v:'d4a4ab8f',vp:'1e7bed95',vm:'c196029e'},
  {id:'biz125-2025-es',nome:'Biz 125',versao:'ES',frente:'tambor',anos:'2025 e 2026',carenagem:'biz125-2025',previa:1,v:'4b0f43d4',vp:'072631d6'},
  {id:'biz125-2025',nome:'Biz 125',versao:'EX',frente:'disco',anos:'2025 e 2026',carenagem:'biz125-2025',previa:1,v:'c6a5310a',vp:'80c130c1',vm:'b7bd857d'},
  {id:'pop110-2016',nome:'Pop 110i',anos:'2016 a 2025',carenagem:'pop110-2016',v:'f256f4b9',vp:'124c7265'},
  {id:'pop100-2013',nome:'Pop 100',anos:'2013 a 2015',carenagem:'pop100-2013',v:'285ef0a4',vp:'530e2bd5'},
  {id:'pop100-2007',nome:'Pop 100',anos:'2007 a 2012',carenagem:'pop100-2007',v:'cd4d3b8e',vp:'a70316f5'},
  {id:'bros160',nome:'Bros 160',anos:'2015 a 2021',carenagem:'bros160-2015',v:'0f3cffda',vp:'eb422fa7',vm:'f513afc3'}];
/* a que ainda está em conferência só abre no computador de quem programa */
if(location.hostname!=='localhost')MOTOS_FREIOS=MOTOS_FREIOS.filter(m=>!m.previa);
/* A mesma ordem das Carenagens: linha (CG, Bros, Pop, Biz), cilindrada, versão e, dentro do modelo, do ano mais antigo ao mais novo. Moto nova entra sozinha no lugar */
window.freiosEmOrdem=()=>{const LINHAS=['CG','Bros','Pop','Biz'],VERSOES=['Titan','Fan','Start'],lugar=(lista,x)=>lista.includes(x)?lista.indexOf(x):lista.length,
  chave=m=>{const [linha,cc,versao]=m.nome.split(' ');return [lugar(LINHAS,linha),parseInt(cc),lugar(VERSOES,versao),parseInt(m.anos)]};
  return MOTOS_FREIOS.map(m=>[chave(m),m]).sort(([a],[b])=>{const i=a.findIndex((v,k)=>v!==b[k]);return i<0?0:a[i]-b[i]}).map(([,m])=>m)};
/* versao = quando duas motos têm o mesmo nome e os mesmos anos, e muda o freio */
/* frente = o freio da frente, dito no quadro quando duas motos do mesmo modelo têm anos em comum */
window.nomeDosFreios=m=>m.nome+(m.versao?' '+m.versao:'');
/* Os cartões com foto, por modelo (../escolha.js), na escolha da área e na janela Trocar moto. A foto sai de ferramentas/foto.mjs. raiz = caminho até a pasta freios; atual = a moto aberta */
window.cartoesDosFreios=(caixa,{raiz='',atual}={})=>{const modelo=m=>/^Pop /.test(m.nome)?'Pop':m.nome,lista=freiosEmOrdem(),/* anos iguais, ou que se cruzam: o quadro diz a versão e o freio da frente */faixa=m=>{const a=m.anos.match(/\d{4}/g).map(Number);return [a[0],a[a.length-1]]},igual=m=>lista.some(o=>o!==m&&o.nome===m.nome&&faixa(o)[0]<=faixa(m)[1]&&faixa(m)[0]<=faixa(o)[1]);
  escolhaPorModelo(caixa,{lista,modelo,atual,quadro:m=>[m.anos,modelo(m)!==m.nome?m.nome:igual(m)&&m.versao?m.versao+(m.frente?', '+m.frente+' na frente':''):''],endereco:m=>raiz+'index.html?moto='+m.id,foto:m=>raiz+'fotos/'+m.id+'.webp'})};
