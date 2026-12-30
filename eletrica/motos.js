/* As motos da área Elétrica. Cada uma tem uma pasta com modelo.js (o 3D) e dados.js (textos, fios e testes). v e vd são escritos por ferramentas/junta.mjs. */
/* Na janela Trocar moto: curto é o nome quando ele se repete, tipo diz o que muda; cor e pintada são da foto (ferramentas/foto.mjs), nas cores da área Carenagens. */
window.MOTOS_ELETRICA=[
  {id:'titan160_2016',nome:'CG 160 Titan e Fan',modelo:'CG 160 Titan e Fan',topo:'Titan e Fan',anos:'2016 e 2017',cor:'#ae0a12',pintada:'tanque aba_d aba_e paralama_dianteiro lateral_farol_d lateral_farol_e rabeta_d rabeta_e',preta:'aranha bolha tampa_lateral_b_d tampa_lateral_b_e',v:'958cb029',vd:'82136596'},
  {id:'titan160',nome:'CG 160 Titan e Fan',modelo:'CG 160 Titan e Fan',topo:'Titan e Fan',anos:'2018 a 2021',cor:'#24418f',pintada:'tanque aba_d aba_e paralama_dianteiro lateral_farol_d lateral_farol_e rabeta_d rabeta_e',preta:'aranha bolha tampa_lateral_b_d tampa_lateral_b_e',v:'cb1d7fb1',vd:'c55f759c'},
  {id:'start160',nome:'CG 160 Start',anos:'2018 a 2021',cor:'#4a4f54',pintada:'tanque',preta:'paralama_dianteiro lateral_farol_d lateral_farol_e bolha rabeta_d rabeta_e rabeta_central tampa_lateral_d tampa_lateral_e',v:'8d10d3b5',vd:'d218dca9'},
  {id:'fan2008',nome:'CG 125 Fan',anos:'2006 a 2008',cor:'#6b7175',pintada:'tanque',preta:'paralama_dianteiro rabeta_d rabeta_e tampa_lateral_d tampa_lateral_e tampa_ponta_d tampa_ponta_e tampa_baixo_d tampa_baixo_e',v:'8ebae8c8',vd:'4f539ce3'},
  {id:'fan2009',nome:'CG 125 Fan ES',anos:'2009 a 2011',cor:'#1b2fc4',pintada:'tanque rabeta_d rabeta_e rabeta_central',preta:'paralama_dianteiro tampa_lateral_d tampa_lateral_e tampa_ponta_d tampa_ponta_e tampa_baixo_d tampa_baixo_e',v:'63457bad',vd:'9790d692'},
  {id:'pop110',nome:'Pop 110i',anos:'2016 a 2024',cor:'#c1121c',pintada:'lateral_d lateral_e paralama_dianteiro',v:'36047afe',vd:'6b6f2ef4'},
  {id:'biz125',nome:'Biz 125 ES',anos:'2009 e 2010',cor:'#c1121c',pintada:'escudo tampa_lateral_d tampa_lateral_e rabeta paralama_dianteiro capa_farol_es capa_tras',v:'d7fa58d3',vd:'cc3ad7c6'},
  {id:'bros150carb',nome:'Bros 150 ESD carburador',curto:'Bros 150 ESD',anos:'2003 a 2005',tipo:'Carburador',cor:'#c1121c',pintada:'aba_d aba_e bico paralama_dianteiro rabeta tampa_lateral_d tampa_lateral_e',v:'9dccf5dc',vd:'d574cb88'},
  {id:'bros150',nome:'Bros 150 ESD',anos:'2009 e 2010',tipo:'Injeção eletrônica',cor:'#f0b400',pintada:'aba_d aba_e bico paralama_dianteiro',v:'c1681241',vd:'d2ff2abf'},
  {id:'bros160_2015',nome:'Bros 160 ESD e ESDD',topo:'Bros 160',anos:'2015 a 2017',cor:'#c30b17',pintada:'aba_d aba_e bico paralama_dianteiro rabeta',preta:'tanque aba_inferior_d aba_inferior_e tampa_lateral_d tampa_lateral_e paralama_traseiro',previa:1,v:'05e0a162',vd:'c33d73c4'},
  {id:'bros160',nome:'Bros 160 CBS',anos:'2025',cor:'#3b4248',pintada:'tanque cobertura_tanque_d cobertura_tanque_e cobertura_central bico paralama_dianteiro tampa_dianteira_d tampa_dianteira_e aba_d aba_e',v:'7a8516d9',vd:'64627167'}];
/* previa:1 = ainda em conferência: abre só no computador de quem programa. modelo = o título do grupo, quando não é o nome sem a versão; topo = o nome no alto, no celular */
if(location.hostname!=='localhost')MOTOS_ELETRICA=MOTOS_ELETRICA.filter(m=>!m.previa);
/* A mesma ordem das Carenagens: linha (CG, Bros, Pop, Biz), cilindrada, versão e, dentro do modelo, do ano mais antigo ao mais novo. Moto nova entra sozinha no lugar */
window.eletricasEmOrdem=()=>{const LINHAS=['CG','Bros','Pop','Biz'],VERSOES=['Titan','Fan','Start'],lugar=(lista,x)=>lista.includes(x)?lista.indexOf(x):lista.length,
  chave=m=>{const [linha,cc,versao]=m.nome.split(' ');return [lugar(LINHAS,linha),parseInt(cc),lugar(VERSOES,versao),parseInt(m.anos)]};
  return MOTOS_ELETRICA.map(m=>[chave(m),m]).sort(([a],[b])=>{const i=a.findIndex((v,k)=>v!==b[k]);return i<0?0:a[i]-b[i]}).map(([,m])=>m)};
/* O nome sem a versão: "CG 125 Fan ES" vira "CG 125 Fan" */
window.modeloDaEletrica=m=>m.modelo||m.nome.split(' ').slice(0,/^CG /.test(m.nome)?3:2).join(' ');
/* A escolha em dois passos (../escolha.js), na escolha da área (index.html do site) e na janela Trocar moto. raiz = caminho até a pasta eletrica; titulo = o h2 que muda com o passo; atual = a moto aberta */
window.cartoesDaEletrica=(caixa,{raiz='',titulo,atual}={})=>{const dizeres=m=>{const v=(m.curto||m.nome).slice(modeloDaEletrica(m).length+1);return [v,v&&m.tipo?m.tipo.toLowerCase():m.tipo].filter(Boolean).join(', ')};
  escolhaPorModelo(caixa,{lista:eletricasEmOrdem(),modelo:modeloDaEletrica,area:'eletrica',titulo,atual,escolha:(atual?'../':'')+'index.html?area=eletrica',versao:dizeres,detalhe:m=>/^Pop /.test(m.nome)?m.nome:dizeres(m),endereco:m=>raiz+'index.html?moto='+m.id,foto:m=>raiz+'fotos/'+m.id+'.webp'})};
