/* As motos da área Freios e rodas. Cada uma tem uma pasta com modelo.js (o 3D) e pecas.js (peças, textos e medidas). carenagem = o id dela na área Carenagens; sem isso, a moto só existe aqui. previa:1 = ainda em conferência: abre só em localhost e não aparece na escolha. v e vp são escritos por ferramentas/junta.mjs. */
window.MOTOS_FREIOS=[
  {id:'cg125-titan-2000',nome:'CG 125 Titan',versao:'ES',frente:'disco',anos:'2000 a 2004',v:'4e60a69d',vp:'1f9ad0e7',vm:'685f6e39'},
  {id:'cg125-titan-2000-ks',nome:'CG 125 Titan',versao:'KS',frente:'tambor',anos:'2000 a 2004',v:'6cece30b',vp:'c93452b3'},
  {id:'cg125-fan-2008',nome:'CG 125 Fan',anos:'2008',carenagem:'cg125-fan-2008',v:'e7712081',vp:'ab1f3846'},
  {id:'cg125-fan-2009',nome:'CG 125 Fan',anos:'2009',carenagem:'cg125-fan-2009',v:'50a766dc',vp:'0da609d0'},
  {id:'cg150-titan-2004',nome:'CG 150 Titan',versao:'ESD',frente:'disco',anos:'2004 a 2010',v:'242b5729',vp:'a5823efa',vm:'ac5540c7'},
  {id:'cg150-titan-2004-ks',nome:'CG 150 Titan',versao:'KS e ES',frente:'tambor',anos:'2004 a 2010',v:'f8851cf3',vp:'b94da9bd'},
  {id:'cg150-titan-2011',nome:'CG 150 Titan',anos:'2011 a 2014',v:'4e35bf6b',vp:'ac9d297f',vm:'90acd185'},
  {id:'cg150-titan-2015',nome:'CG 150 Titan',anos:'2015',v:'cda41c52',vp:'c34dd829',vm:'5166b60b'},
  {id:'cg160-titan-2016',nome:'CG 160 Titan',anos:'2016 a 2021',carenagem:'cg160-titan-2016',v:'07bd4fcd',vp:'3cd40bf0',vm:'02dad9f0'},
  {id:'cg160-titan-2022',nome:'CG 160 Titan',anos:'2022 a 2024',carenagem:'cg160-titan-2022',v:'857c6880',vp:'a9b18c24',vm:'71b608b2'},
  {id:'cg160-titan-2025',nome:'CG 160 Titan',anos:'2025 e 2026',carenagem:'cg160-titan-2025',v:'7fe9c129',vp:'1280d7ac',vm:'76eebb57'},
  {id:'cg160-fan-2016-semcbs',nome:'CG 160 Fan',frente:'disco',anos:'2016 e 2017',carenagem:'cg160-fan-2016',v:'e2fa165d',vp:'9d9b0632',vm:'b0a57df5'},
  {id:'cg160-fan-2016',nome:'CG 160 Fan',frente:'disco',anos:'2018 a 2021',carenagem:'cg160-fan-2016',v:'a797c1d9',vp:'7ef1e723',vm:'012420a6'},
  {id:'cg160-fan-2022',nome:'CG 160 Fan',frente:'disco',anos:'2022 a 2024',carenagem:'cg160-fan-2022',v:'40dde06e',vp:'be963e9e',vm:'8ebedbb2'},
  {id:'cg160-fan-2025',nome:'CG 160 Fan',frente:'disco',anos:'2025 e 2026',carenagem:'cg160-fan-2025',v:'6b9cfc2d',vp:'40b7fe8a',vm:'1b281229'},
  {id:'cg160-start-2016-semcbs',nome:'CG 160 Start',frente:'tambor',anos:'2016 e 2017',carenagem:'cg160-start-2016',v:'87d4b52b',vp:'3361134f'},
  {id:'cg160-start-2016',nome:'CG 160 Start',frente:'tambor',anos:'2018 a 2021',carenagem:'cg160-start-2016',v:'573a0b94',vp:'2ba66e1b'},
  {id:'cg160-start-2022',nome:'CG 160 Start',frente:'tambor',anos:'2022 a 2024',carenagem:'cg160-start-2022',v:'e4357f5d',vp:'578af80d'},
  {id:'cg160-start-2025',nome:'CG 160 Start',frente:'disco',anos:'2025 e 2026',carenagem:'cg160-start-2025',v:'232500b4',vp:'e0632814',vm:'f3340107'},
  {id:'biz125-2006-ks',nome:'Biz 125',versao:'KS e ES',frente:'tambor',anos:'2006 a 2010',carenagem:'biz125-2006',v:'3c3340a2',vp:'cce29485'},
  {id:'biz125-2006',nome:'Biz 125',versao:'+',frente:'disco',anos:'2006 a 2010',carenagem:'biz125-2006',v:'7100fe3f',vp:'08b839e4',vm:'d0801173'},
  {id:'biz125-2011-ks',nome:'Biz 125',versao:'KS e ES',frente:'tambor',anos:'2011 a 2015',carenagem:'biz125-2011',v:'674ac6c9',vp:'4497aa20'},
  {id:'biz125-2011',nome:'Biz 125',versao:'EX',frente:'disco',anos:'2011 a 2017',carenagem:'biz125-2011',v:'be7f53f7',vp:'741f38c4',vm:'35157b57'},
  {id:'biz125-2018',nome:'Biz 125',frente:'disco',anos:'2018 a 2024',carenagem:'biz125-2018',v:'d4a4ab8f',vp:'ef1d6305',vm:'c196029e'},
  {id:'biz125-2025-es',nome:'Biz 125',versao:'ES',frente:'tambor',anos:'2025 e 2026',carenagem:'biz125-2025',v:'4b0f43d4',vp:'5ad8884e'},
  {id:'biz125-2025',nome:'Biz 125',versao:'EX',frente:'disco',anos:'2025 e 2026',carenagem:'biz125-2025',v:'c6a5310a',vp:'4d3730fc',vm:'b7bd857d'},
  {id:'pop110-2016',nome:'Pop 110i',anos:'2016 a 2025',carenagem:'pop110-2016',v:'f256f4b9',vp:'d7e17693'},
  {id:'pop100-2013',nome:'Pop 100',anos:'2013 a 2015',carenagem:'pop100-2013',v:'285ef0a4',vp:'c12a6143'},
  {id:'pop100-2007',nome:'Pop 100',anos:'2007 a 2012',carenagem:'pop100-2007',v:'cd4d3b8e',vp:'62228012'},
  {id:'bros150-2003',nome:'Bros 150',versao:'ESD',frente:'disco',anos:'2003 a 2008',carenagem:'bros150-2003',v:'2d6c1f52',vp:'c320e7de',vm:'6ed1ac09'},
  {id:'bros150-2003-ks',nome:'Bros 150',versao:'KS e ES',frente:'tambor',anos:'2006 a 2008',carenagem:'bros150-2003',v:'9f8808ff',vp:'18718929'},
  {id:'bros150-2009',nome:'Bros 150',versao:'ESD',frente:'disco',anos:'2009 a 2012',carenagem:'bros150-2009',v:'36612886',vp:'c7bf8fba',vm:'aec30351'},
  {id:'bros150-2009-ks',nome:'Bros 150',versao:'KS e ES',frente:'tambor',anos:'2009 a 2012',carenagem:'bros150-2009',v:'e9c006ec',vp:'8fcb9e43'},
  {id:'bros150-2013',nome:'Bros 150',versao:'ESD',frente:'disco',anos:'2013 e 2014',carenagem:'bros150-2013',v:'cdbdd0c0',vp:'feabf22a',vm:'67116c02'},
  {id:'bros150-2013-es',nome:'Bros 150',versao:'ES',frente:'tambor',anos:'2013 e 2014',carenagem:'bros150-2013',v:'26e7fea7',vp:'cf648df9'},
  {id:'bros160-2015-semcbs',nome:'Bros 160',versao:'ESDD',tras:'disco',diz:'Sem freio combinado',anos:'2015 a 2017',carenagem:'bros160-2015',previa:1,v:'42db58cf',vp:'d8768ed1',vm:'13445d03'},
  {id:'bros160-2015-esd',nome:'Bros 160',versao:'ESD',tras:'tambor',diz:'Sem freio combinado',anos:'2015 a 2017',carenagem:'bros160-2015',previa:1,v:'51e4d4e3',vp:'831a0ff6',vm:'fcaa9746'},
  {id:'bros160',nome:'Bros 160',diz:'Com freio combinado',anos:'2018 a 2024',carenagem:'bros160-2015',mais:'2022 a 2024',v:'0f3cffda',vp:'4ef65fd1',vm:'f513afc3'}];
/* a que ainda está em conferência só abre no computador de quem programa */
if(location.hostname!=='localhost')MOTOS_FREIOS=MOTOS_FREIOS.filter(m=>!m.previa);
/* A mesma ordem das Carenagens: linha (CG, Bros, Pop, Biz), cilindrada, versão e, dentro do modelo, do ano mais antigo ao mais novo. Moto nova entra sozinha no lugar */
window.freiosEmOrdem=()=>{const LINHAS=['CG','Bros','Pop','Biz'],VERSOES=['Titan','Fan','Start'],lugar=(lista,x)=>lista.includes(x)?lista.indexOf(x):lista.length,
  chave=m=>{const [linha,cc,versao]=m.nome.split(' ');return [lugar(LINHAS,linha),parseInt(cc),lugar(VERSOES,versao),parseInt(m.anos)]};
  return MOTOS_FREIOS.map(m=>[chave(m),m]).sort(([a],[b])=>{const i=a.findIndex((v,k)=>v!==b[k]);return i<0?0:a[i]-b[i]}).map(([,m])=>m)};
/* versao = quando duas motos têm o mesmo nome e os mesmos anos, e muda o freio */
/* frente = o freio da frente, dito no quadro quando duas motos do mesmo modelo têm anos em comum */
/* tras = o freio de trás, quando é ele que muda; diz = o que distingue a moto das outras do mesmo modelo, embaixo dos anos; mais = anos que a moto da área Carenagens não tem, para o orçamento aceitar */
window.nomeDosFreios=m=>m.nome+(m.versao?' '+m.versao:'');
/* A escolha em dois passos (../escolha.js), na escolha da área e na janela Trocar moto. A foto sai de ferramentas/foto.mjs. raiz = caminho até a pasta freios; titulo = o h2 que muda com o passo; atual = a moto aberta */
window.cartoesDosFreios=(caixa,{raiz='',titulo,atual}={})=>escolhaPorModelo(caixa,{lista:freiosEmOrdem(),area:'freios',titulo,atual,escolha:(atual?'../':'')+'index.html?area=freios',
  versao:m=>(m.versao==='+'?m.nome.split(' ')[0]+' +':m.versao)+(m.frente?', '+m.frente+' na frente':'')+(m.tras?', '+m.tras+' atrás':''),junto:m=>m.diz||'',detalhe:m=>/^Pop /.test(m.nome)?m.nome:m.diz||'',endereco:m=>raiz+'index.html?moto='+m.id,foto:m=>raiz+'fotos/'+m.id+'.webp'});
