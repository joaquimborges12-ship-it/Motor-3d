/* As motos com a mesma carenagem, por ano. A lista das Bros é do Joaquim; "pronta:1" libera a moto no site: na tela "Qual é a moto?" (index.html do site) e na janela "Trocar moto".
   A família é o começo do nome ("CG 160") e a versão é o resto ("Titan"): moto nova entra sozinha na família dela. */
window.GRUPOS_BROS=[
 {id:'cg160-titan-2022',nome:'CG 160 Titan',periodo:'2022 a 2024',pronta:1},
<<<<<<< HEAD
 {id:'cg160-titan-2016',nome:'CG 160 Titan',periodo:'2016 a 2021'},
 {id:'cg160-fan-2022',nome:'CG 160 Fan',periodo:'2022 a 2024'},
 {id:'cg160-start-2022',nome:'CG 160 Start',periodo:'2022 a 2024'},
=======
 {id:'cg160-titan-2016',nome:'CG 160 Titan',periodo:'2016 a 2021',pronta:1},
>>>>>>> origin/claude/project-thread-n0w1pb
 {id:'bros160-2025',nome:'Bros 160',periodo:'2025 e 2026',pronta:1},
 {id:'bros160-2022',nome:'Bros 160',periodo:'2022 a 2024',pronta:1},
 {id:'bros160-2015',nome:'Bros 160',periodo:'2015 a 2021',pronta:1},
 {id:'bros150-2013',nome:'Bros 150',periodo:'2013 e 2014',pronta:1},
 {id:'bros150-2009',nome:'Bros 150',periodo:'2009 a 2012',tambem:'Serve também na Bros 125 de 2013 a 2015',pronta:1},
 {id:'bros150-2003',nome:'Bros 150',periodo:'2003 a 2008',tambem:'Serve também na Bros 125 de 2003 a 2005',pronta:1}
];
/* Os cartões com foto, separados por família, na ordem da lista. raiz = caminho até a pasta carenagens; atual = a moto aberta; todas = mostra também as que ainda não têm 3D */
window.cartoesDeMotos=(caixa,{raiz='',atual,todas})=>{
  const cria=(tag,pai,texto,classe)=>{const e=document.createElement(tag);if(texto)e.textContent=texto;if(classe)e.className=classe;pai.append(e);return e},filas={};caixa.replaceChildren();
  for(const g of GRUPOS_BROS){if(!g.pronta&&!todas)continue;const [familia]=g.nome.match(/^\S+ \d+/)||[g.nome],versao=g.nome.slice(familia.length).trim();
    if(!filas[familia]){const s=cria('section',caixa);cria('h3',s,familia);filas[familia]=cria('div',s,null,'fila')}
    const a=cria(g.pronta?'a':'div',filas[familia]),f=cria('span',a,g.pronta?'':'3D em preparo','foto');
    if(g.pronta){a.href=raiz+'index.html?moto='+g.id;a.dataset.moto=g.id;const i=cria('img',f);i.src=raiz+'fotos/'+g.id+'.webp';i.alt='';if(g.id===atual)a.setAttribute('aria-current','true')}
    cria('strong',a,g.periodo);if(versao||g.tambem)cria('small',a,[versao,g.tambem].filter(Boolean).join('. '))}};
